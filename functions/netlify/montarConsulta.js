// Assistente que monta o rascunho de uma consulta guiada a partir do que o
// profissional descreve. Devolve SÓ um rascunho (passos); nunca grava nada:
// o profissional revê, edita e guarda no ecrã de métodos.
const admin = require('firebase-admin');
if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}

const LIMITE_DIARIO = 15; // montagens por conta e por dia (protege o custo da IA)
const TIPOS = ['pergunta', 'escolha', 'instrucao', 'tratamento', 'notas'];

const txt = (v, n) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
const lista = (v, n, m) => (Array.isArray(v) ? v : []).map((x) => txt(x, m)).filter(Boolean).slice(0, n);

function limpar(passos) {
  const out = [];
  for (const p of (Array.isArray(passos) ? passos : []).slice(0, 14)) {
    const type = TIPOS.includes(p && p.type) ? p.type : null;
    const title = txt(p && p.title, 140);
    if (!type || !title) continue;
    const base = { type, title, help: txt(p.help, 300) };
    if (type === 'pergunta') {
      const q = ['text', 'choice', 'multi', 'scale', 'yesno'].includes(p.qtype) ? p.qtype : 'text';
      out.push({ ...base, qtype: q, options: (q === 'choice' || q === 'multi') ? lista(p.options, 8, 80) : [] });
    } else if (type === 'escolha') {
      const options = (Array.isArray(p.options) ? p.options : []).slice(0, 12).map((o) => ({
        label: txt(o && o.label, 80), tema: txt(o && o.tema, 400), pergunta: txt(o && o.pergunta, 300),
        exemplos: lista(o && o.exemplos, 4, 200), extra: ''
      })).filter((o) => o.label);
      if (options.length) out.push({ ...base, multi: p.multi !== false, options });
    } else if (type === 'instrucao') {
      out.push({ ...base, texto: txt(p.texto, 1200) });
    } else if (type === 'tratamento') {
      const passosT = lista(p.passos, 12, 300);
      if (passosT.length) out.push({ ...base, passos: passosT, segundos: Math.max(0, Math.min(3600, parseInt(p.segundos, 10) || 0)) });
    } else {
      out.push(base);
    }
  }
  return out;
}

exports.handler = async function (event) {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
  const resp = (code, obj) => ({ statusCode: code, headers: cors, body: JSON.stringify(obj) });
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: cors, body: '' };
  if (event.httpMethod !== 'POST') return resp(405, { ok: false, error: 'Método não permitido.' });

  let tenantId;
  try {
    const h = (event.headers && (event.headers.authorization || event.headers.Authorization)) || '';
    const d = await admin.auth().verifyIdToken(h.replace(/^Bearer /, ''));
    if (!d.tenantId) throw new Error('sem conta');
    tenantId = d.tenantId;
  } catch (_) {
    return resp(401, { ok: false, error: 'Inicie sessão para usar o assistente.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return resp(200, { ok: false, error: 'O assistente ainda não está configurado (falta a GEMINI_API_KEY no Netlify).' });

  let corpo;
  try { corpo = JSON.parse(event.body || '{}'); } catch (_) { return resp(400, { ok: false, error: 'Pedido inválido.' }); }
  const area = txt(corpo.area, 80);
  const descricao = txt(corpo.descricao, 1500);
  const temas = lista(corpo.temas, 40, 80);
  if (descricao.length < 15) return resp(200, { ok: false, error: 'Descreva um pouco melhor a consulta (o que faz, o que pergunta, o que entrega ao cliente).' });

  // Limite diário por conta
  try {
    const dia = new Date().toISOString().slice(0, 10);
    const ref = admin.firestore().collection('assistente_uso').doc(tenantId + '_' + dia);
    const ok = await admin.firestore().runTransaction(async (t) => {
      const s = await t.get(ref);
      const n = s.exists ? (s.data().n || 0) : 0;
      if (n >= LIMITE_DIARIO) return false;
      t.set(ref, { n: n + 1, tenantId, dia });
      return true;
    });
    if (!ok) return resp(200, { ok: false, error: `Atingiu o limite de ${LIMITE_DIARIO} montagens por dia. Tente amanhã ou edite o que já tem.` });
  } catch (e) {
    console.error('limite', e);
  }

  const prompt = `És um assistente que ajuda um terapeuta/profissional de bem-estar em Portugal a montar o esqueleto de uma consulta guiada, em português europeu.
Área de trabalho: ${area || 'não indicada'}.
O profissional descreve assim a sua consulta: """${descricao}"""
${temas.length ? `Temas que ele já tem na sua biblioteca (usa-os se fizer sentido, sem inventar conteúdo sobre eles): ${temas.join('; ')}.` : ''}

Cria entre 5 e 10 passos úteis, pela ordem do atendimento (acolhimento/motivo, avaliação, trabalho da sessão, plano para casa, notas). Regras:
- NÃO faças diagnósticos, NÃO prometas curas, NÃO dês doses de medicação. Isto é só uma estrutura de perguntas e lembretes para o profissional.
- Usa linguagem simples e acolhedora.
- Responde SÓ com JSON válido, sem markdown, neste formato:
{"nome":"nome curto do método","passos":[
 {"type":"pergunta","title":"...","qtype":"text|choice|multi|scale|yesno","options":["..."]},
 {"type":"escolha","title":"...","multi":true,"options":[{"label":"...","tema":"...","pergunta":"...","exemplos":["..."]}]},
 {"type":"instrucao","title":"...","texto":"..."},
 {"type":"tratamento","title":"...","passos":["..."],"segundos":0},
 {"type":"notas","title":"..."}
]}`;

  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST',
      headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
    });
    if (!r.ok) { console.error('Gemini', await r.text()); return resp(200, { ok: false, error: 'O assistente não respondeu. Tente de novo daqui a pouco.' }); }
    const data = await r.json();
    let t = (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim().replace(/^```json\s*/i, '').replace(/```\s*$/i, '');
    let j;
    try { j = JSON.parse(t); } catch (_) { return resp(200, { ok: false, error: 'A resposta veio num formato inesperado. Tente de novo.' }); }
    const passos = limpar(j.passos);
    if (passos.length < 3) return resp(200, { ok: false, error: 'O assistente não conseguiu montar passos suficientes. Descreva a consulta com mais detalhe.' });
    return resp(200, { ok: true, nome: txt(j.nome, 80) || 'Consulta montada pelo assistente', passos });
  } catch (e) {
    console.error(e);
    return resp(500, { ok: false, error: 'Erro no servidor.' });
  }
};
