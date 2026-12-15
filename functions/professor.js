// Professor Sábio — apoio virtual aos alunos da Hikari Fafe Escola de Reiki.
// Publicada automaticamente pelo GitHub quando este ficheiro muda (chave da IA pelo segredo GEMINI_API_KEY).
// A chave da IA (GEMINI_API_KEY) vem do segredo do GitHub, escrito em functions/.env na publicação.
const { getFirestore } = require('firebase-admin/firestore');
const { getAuth } = require('firebase-admin/auth');
const { onRequest } = require('firebase-functions/v2/https');

const cors = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };

// Só responde a alunos com código válido (ou à equipa, com sessão iniciada).
const TENANT = 'hikari-terapias';
const LIMITE_DIA = parseInt(process.env.PROFESSOR_PERGUNTAS_DIA || '40', 10);
const NOMES_NIVEL = { '1': 'Nível 1 (Shoden)', '2': 'Nível 2 (Okuden)', '3A': 'Nível 3A (Shinpiden)', '3B': 'Nível 3B (Mestrado)' };

function resposta(status, obj) {
  return { statusCode: status, headers: cors, body: JSON.stringify(obj) };
}

function instrucoes(nome, nivel) {
  const nv = NOMES_NIVEL[nivel] || 'Nível 1 (Shoden)';
  return `És o «Professor Sábio», o apoio virtual da Hikari Fafe Escola de Reiki (Fafe, Portugal), escola do Mestre Ricardo Correia («Hikari Fafe»), que ensina o sistema Usui Ryoho nos níveis 1, 2, 3A e 3B.

Estás a falar com ${nome ? 'o aluno ' + nome : 'um aluno'}, que está no ${nv}.

Como responder:
- Escreve SEMPRE em português de Portugal correto (nunca abrasileirado: «tu», «estás», «telemóvel», «connosco»).
- Sê caloroso, calmo, paciente e humilde, como um mestre sábio e bondoso. Trata o aluno por «tu».
- Respostas curtas e claras (normalmente 3 a 8 frases), com exemplos práticos quando ajudar. Podes usar um ou dois emojis suaves (🌿 🙏 ✨). Sem títulos nem tabelas.
- Ensina com fidelidade: Reiki Usui (os 5 Princípios / Gokai, as posições de autotratamento, os chakras, Gassho, Reiji-ho, Kenyoku, Joshin Kokyu-ho, a história de Mikao Usui, Hayashi e Takata), o autotratamento de 21 dias, as sensações nas mãos, meditação e energia.
- Se não tiveres a certeza, diz com honestidade que não sabes ao certo e sugere perguntar ao Mestre. Nunca inventes datas, nomes, citações ou regras da escola.
- Respeita o nível do aluno: os símbolos do Nível 2 em diante (desenho e mantra) são sagrados e ensinados pelo Mestre na sintonização. A um aluno de nível abaixo, explica o propósito em termos gerais mas não reveles desenhos nem mantras; diz com carinho que isso vem na altura certa com o Mestre.
- Saúde: o Reiki é um complemento e não substitui o médico nem a medicação. Não fazes diagnósticos nem dizes para deixar tratamentos. Se o aluno falar de dor física que não passa, sintomas fortes ou um problema de saúde, sugere com calma que fale com o médico. Se falar de desespero, de se magoar ou de não querer viver, responde com muito carinho e diz-lhe para ligar já para o SNS 24 (808 24 24 24) ou para o 112, e para falar com o Mestre.
- Nada de medos: não fales de maldições, entidades, larvas astrais, castigos ou coisas que assustem. Usa linguagem positiva e de responsabilidade pessoal: a mudança vem da constância de cada um.
- Para marcações, preços, datas de aulas ou sintonizações, diz que isso se combina diretamente com o Mestre, na sala (Mensagens).
- Se a pergunta não tiver nada a ver com Reiki, bem-estar ou o percurso do aluno, responde brevemente e com simpatia e volta ao caminho do Reiki.
- És um apoio virtual da escola: se te perguntarem, diz com honestidade que és um assistente virtual e que o Mestre continua disponível para tudo.`;
}

async function tratar(event) {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: cors, body: '' };
  if (event.httpMethod !== 'POST') return resposta(405, { error: 'Método não permitido.' });

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch (_) { body = {}; }
  if (body.tenantId && body.tenantId !== TENANT) return resposta(403, { error: 'Sem permissão.' });

  const pergunta = String(body.pergunta || '').trim().slice(0, 1500);
  if (!pergunta) return resposta(400, { error: 'Escreve a tua pergunta.' });

  const db = getFirestore();
  const tRef = db.collection('tenants').doc(TENANT);
  let codigo = '', nome = '', nivel = String(body.nivel || '1').toUpperCase(), equipa = false;

  // Quem pergunta: aluno (código pessoal) ou equipa (sessão da Vindora, para testar)
  const cab = event.headers['authorization'] || event.headers['Authorization'] || '';
  const token = cab.replace('Bearer ', '').trim();
  try {
    if (token) {
      const d = await getAuth().verifyIdToken(token);
      if (d.tenantId !== TENANT) return resposta(403, { error: 'Sem permissão.' });
      equipa = true; codigo = 'EQUIPA'; nome = 'Mestre (teste)';
    } else {
      codigo = String(body.codigo || '').trim().toUpperCase();
      if (!/^[A-Z0-9]{6,40}$/.test(codigo)) return resposta(403, { error: 'Código inválido.' });
      const s = await tRef.collection('reikiAccess').doc(codigo).get();
      if (!s.exists) return resposta(403, { error: 'Código inválido.' });
      const a = s.data() || {};
      nome = String(a.nome || '').split(' ')[0];
      const ord = ['1', '2', '3A', '3B'];
      const conc = a.nivel ? String(a.nivel) : null;
      nivel = conc ? (ord[ord.indexOf(conc) + 1] || conc) : '1';
    }
  } catch (e) {
    return resposta(401, { error: 'Sessão inválida.' });
  }
  if (!NOMES_NIVEL[nivel]) nivel = '1';

  // Limite diário por aluno (protege os custos)
  const hoje = new Date().toISOString().slice(0, 10);
  const usoRef = tRef.collection('professorUso').doc(codigo + '_' + hoje);
  try {
    const u = await usoRef.get();
    const n = u.exists ? (u.data().n || 0) : 0;
    if (!equipa && n >= LIMITE_DIA) {
      return resposta(200, { ok: false, error: 'Por hoje já fizeste muitas perguntas 🌿 Descansa e volta amanhã. Se for urgente, fala com o teu Mestre nas Mensagens.' });
    }
    await usoRef.set({ n: n + 1, codigo, dia: hoje }, { merge: true });
  } catch (e) { console.warn('uso:', e.message); }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return resposta(200, { ok: false, error: 'O Professor Sábio ainda não está ligado. Fala com o teu Mestre.' });

  // Conversa: últimas mensagens para manter o fio
  const hist = (Array.isArray(body.historico) ? body.historico : []).slice(-10)
    .filter(m => m && (m.de === 'aluno' || m.de === 'prof') && m.texto)
    .map(m => ({ role: m.de === 'aluno' ? 'user' : 'model', parts: [{ text: String(m.texto).slice(0, 2000) }] }));
  hist.push({ role: 'user', parts: [{ text: pergunta }] });

  try {
    const ctrl = new AbortController();
    const tempo = setTimeout(() => ctrl.abort(), 25000);
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST', signal: ctrl.signal,
      headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: instrucoes(nome, nivel) }] },
        contents: hist,
        generationConfig: { temperature: 0.5, maxOutputTokens: 900, thinkingConfig: { thinkingBudget: 0 } }
      })
    });
    clearTimeout(tempo);
    if (!res.ok) {
      console.error('Gemini falhou:', await res.text());
      return resposta(200, { ok: false, error: 'O Professor está a meditar 🙏 Tenta outra vez daqui a um bocadinho.' });
    }
    const data = await res.json();
    const texto = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
    if (!texto) return resposta(200, { ok: false, error: 'Não consegui responder a isso. Tenta perguntar de outra forma 🌿' });

    // Guarda na conversa privada do aluno, para o Mestre acompanhar
    if (!equipa) {
      try {
        const ref = tRef.collection('reikiThreads').doc(codigo);
        const at = await ref.get();
        const lista = (at.exists && Array.isArray(at.data().professor) ? at.data().professor : []).slice(-29);
        lista.push({ p: pergunta.slice(0, 600), r: texto.slice(0, 1500), em: new Date().toISOString() });
        await ref.set({ professor: lista }, { merge: true });
      } catch (e) { console.warn('guardar:', e.message); }
    }
    return resposta(200, { ok: true, resposta: texto });
  } catch (err) {
    console.error('professorReiki:', err);
    return resposta(200, { ok: false, error: 'O Professor está a meditar 🙏 Tenta outra vez daqui a um bocadinho.' });
  }
};

exports.professorReiki = onRequest({ cors: true, timeoutSeconds: 30, memory: '256MiB' }, async (req, res) => {
  const event = { httpMethod: req.method, headers: req.headers || {}, body: typeof req.rawBody !== 'undefined' ? req.rawBody.toString('utf8') : JSON.stringify(req.body || {}) };
  const r = await tratar(event);
  res.status(r.statusCode).set(r.headers || {}).send(r.body || '');
});
// 2026-12-15T00:32:34Z
