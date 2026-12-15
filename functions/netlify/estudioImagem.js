/* Estúdio de Voz — criar imagens de fundo com a Gemini.
   Ferramenta exclusiva da Hikari Fafe (tenant hikari-terapias), só para a equipa com sessão iniciada.
   Usa a mesma GEMINI_API_KEY que a cartomancia. A criação de imagens costuma exigir faturação ativa na conta Google. */
const admin = require('firebase-admin');

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const TENANT = 'hikari-terapias';
const LIMITE_DIA = parseInt(process.env.ESTUDIO_IMAGENS_POR_DIA || '40', 10);
// O Netlify corta as funções aos 10 s no plano gratuito. Se tiver um plano com mais tempo, suba esta variável.
const TEMPO_MAX_MS = parseInt(process.env.ESTUDIO_IMAGEM_TEMPO_MS || '9000', 10);
const RATIOS = ['9:16', '4:5', '1:1'];
const CONHECIDOS = ['gemini-2.5-flash-image', 'gemini-2.5-flash-image-preview', 'gemini-3-pro-image-preview'];

let MODELO_IMG = null;

async function exigirEquipa(event) {
  const h = (event.headers && (event.headers.authorization || event.headers.Authorization)) || '';
  const idToken = h.replace(/^Bearer /, '');
  if (!idToken) return { erro: 'Sem sessão.', status: 401 };
  let d; try { d = await admin.auth().verifyIdToken(idToken); } catch (_) { return { erro: 'Sessão inválida.', status: 401 }; }
  if (d.tenantId !== TENANT || d.role === 'staff_bookings') return { erro: 'Sem permissão.', status: 403 };
  return { ok: true };
}

// Máximo de imagens por dia, para a fatura não surpreender.
async function dentroDoLimite(db) {
  const dia = new Date().toISOString().slice(0, 10);
  const ref = db.doc('estudio_uso/' + dia);
  try {
    return await db.runTransaction(async (tx) => {
      const s = await tx.get(ref);
      const n = s.exists ? (s.data().imagens || 0) : 0;
      if (n >= LIMITE_DIA) return false;
      tx.set(ref, { imagens: n + 1, atualizado: new Date().toISOString() }, { merge: true });
      return true;
    });
  } catch (e) { console.error('limite estudio-imagem', e.message); return true; }
}

async function candidatos(apiKey, sinal) {
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models', { headers: { 'x-goog-api-key': apiKey }, signal: sinal });
    if (!r.ok) throw new Error(String(r.status));
    const lista = (await r.json()).models || [];
    const nomes = lista
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => (m.name || '').replace(/^models\//, ''))
      .filter(n => /image/i.test(n) && !/embedding|vision|learnlm/i.test(n));
    const nota = n => (/flash/i.test(n) ? 100 : 0) - (/preview|exp/i.test(n) ? 50 : 0) + (parseFloat((n.match(/-(\d+(?:\.\d+)?)/) || [])[1] || 0) * 5);
    return [...new Set(nomes.sort((a, b) => nota(b) - nota(a)).concat(CONHECIDOS))];
  } catch (e) { return CONHECIDOS; }
}

function corpo(prompt, ratio, variante) {
  const cfg = {};
  cfg.responseModalities = variante === 0 ? ['IMAGE'] : ['TEXT', 'IMAGE'];
  if (variante < 2) cfg.imageConfig = { aspectRatio: ratio };
  return JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: cfg });
}

async function pedir(modelo, apiKey, prompt, ratio, sinal) {
  let ultima = null;
  for (let v = 0; v < 3; v++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
      method: 'POST', headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' }, body: corpo(prompt, ratio, v), signal: sinal
    });
    if (r.ok) return r;
    ultima = r;
    if (r.status !== 400) break; // 400 = formato do pedido não aceite por este modelo, tenta a variante seguinte
  }
  return ultima;
}

function extrairImagem(data) {
  const partes = (((data || {}).candidates || [])[0] || {}).content?.parts || [];
  for (const p of partes) {
    const i = p.inlineData || p.inline_data;
    if (i && i.data) return { mime: i.mimeType || i.mime_type || 'image/png', data: i.data };
  }
  return null;
}

function ok(obj, status) { return { statusCode: status || 200, headers: cors, body: JSON.stringify(obj) }; }

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: cors, body: '' };
  if (event.httpMethod !== 'POST') return ok({ error: 'Método não permitido.' }, 405);
  try {
    const body = JSON.parse(event.body || '{}');
    if (body.tenantId !== TENANT) return ok({ error: 'Ferramenta indisponível.' }, 403);
    const aut = await exigirEquipa(event);
    if (!aut.ok) return ok({ error: aut.erro }, aut.status);
    if (body.action !== 'criarImagem') return ok({ error: 'Ação desconhecida.' }, 400);

    const descricao = String(body.prompt || '').replace(/\s+/g, ' ').trim().slice(0, 600);
    if (descricao.length < 4) return ok({ ok: false, motivo: 'vazio', mensagem: 'Descreve a imagem que queres.' });
    const ratio = RATIOS.includes(body.proporcao) ? body.proporcao : '9:16';
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return ok({ ok: false, motivo: 'semChave', mensagem: 'A chave da Gemini não está configurada no Netlify.' });

    const db = admin.firestore();
    if (!(await dentroDoLimite(db))) return ok({ ok: false, motivo: 'limite', mensagem: `Já criaste ${LIMITE_DIA} imagens hoje. Volta amanhã, ou sobe o limite ESTUDIO_IMAGENS_POR_DIA no Netlify.` });

    const prompt = `Cria uma imagem de fundo para uma publicação de redes sociais de uma escola de Reiki em Portugal. Pedido: ${descricao}. ` +
      `Regras: sem texto, sem letras, sem números, sem logótipos nem marcas, sem rostos de pessoas reais. Estilo bonito, calmo e luminoso, com boa qualidade. ` +
      `Deixa a zona do meio e de baixo relativamente limpa, para caberem legendas. Formato ${ratio}.`;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TEMPO_MAX_MS);
    try {
      let res = null;
      if (MODELO_IMG) {
        res = await pedir(MODELO_IMG, apiKey, prompt, ratio, ctrl.signal);
        if (!res.ok && res.status !== 429) { console.error('modelo de imagem', MODELO_IMG, 'falhou:', res.status); MODELO_IMG = null; }
      }
      if (!MODELO_IMG) {
        // Primeiro o modelo habitual (rápido); só se falhar é que se procura outro na lista da Google.
        res = await pedir(CONHECIDOS[0], apiKey, prompt, ratio, ctrl.signal);
        if (res.ok) MODELO_IMG = CONHECIDOS[0];
        else if (res.status !== 429) {
          console.error('modelo de imagem', CONHECIDOS[0], 'não serve (' + res.status + ')');
          const lista = (await candidatos(apiKey, ctrl.signal)).filter(n => n !== CONHECIDOS[0]);
          for (const m of lista.slice(0, 3)) {
            res = await pedir(m, apiKey, prompt, ratio, ctrl.signal);
            if (res.ok) { MODELO_IMG = m; break; }
            console.error('modelo de imagem', m, 'não serve (' + res.status + ')');
            if (res.status === 429) break;
          }
        }
      }
      if (!res || !res.ok) {
        const txt = res ? await res.text() : '';
        console.error('Gemini imagem:', res && res.status, txt.slice(0, 400));
        if (res && res.status === 429 || /quota|RESOURCE_EXHAUSTED|billing/i.test(txt)) return ok({ ok: false, motivo: 'quota', mensagem: 'A conta Google do Gemini não tem quota para criar imagens. Normalmente é preciso ativar a faturação no Google AI Studio.' });
        return ok({ ok: false, motivo: 'erro', mensagem: 'Não consegui criar a imagem agora. Tenta outra vez dentro de instantes.' });
      }
      const data = await res.json();
      const img = extrairImagem(data);
      if (!img) {
        console.error('Gemini sem imagem:', JSON.stringify(data).slice(0, 400));
        return ok({ ok: false, motivo: 'bloqueada', mensagem: 'A Gemini não devolveu imagem. Experimenta descrever de outra maneira, sem pessoas nem marcas.' });
      }
      return ok({ ok: true, mime: img.mime, imagem: img.data, modelo: MODELO_IMG });
    } catch (e) {
      if (e && e.name === 'AbortError') return ok({ ok: false, motivo: 'tempo', mensagem: 'A criação demorou demasiado. Tenta outra vez, com uma descrição mais simples.' });
      throw e;
    } finally { clearTimeout(timer); }
  } catch (err) {
    console.error(err);
    return ok({ error: 'Erro no servidor.' }, 500);
  }
};
