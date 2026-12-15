/* Estúdio de Voz — narração com voz gerada pela Gemini (texto para voz).
   Ferramenta exclusiva da Hikari Fafe (tenant hikari-terapias), só para a equipa com sessão iniciada.
   Usa a mesma GEMINI_API_KEY que a cartomancia e as imagens. Cada chamada narra uma frase; o Estúdio junta as frases. */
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
const LIMITE_DIA = parseInt(process.env.ESTUDIO_NARRACOES_POR_DIA || '600', 10); // frases por dia
const TEMPO_MAX_MS = parseInt(process.env.ESTUDIO_NARRACAO_TEMPO_MS || '9000', 10); // o Netlify gratuito corta aos 10 s
const VOZES = ['Orus', 'Charon', 'Alnilam', 'Gacrux', 'Algenib', 'Iapetus', 'Rasalgethi', 'Vindemiatrix', 'Sulafat', 'Achernar', 'Kore'];
const CONHECIDOS = ['gemini-2.5-flash-preview-tts', 'gemini-2.5-pro-preview-tts', 'gemini-3.1-flash-tts-preview'];
const ESTILOS = {
  serena: 'com uma voz calma, serena e ao mesmo tempo firme e forte, num ritmo lento, com pausas naturais',
  meditacao: 'com uma voz muito calma, suave e profunda, num ritmo lento, como numa meditação guiada',
  energica: 'com uma voz clara, forte e confiante, num ritmo natural'
};

let MODELO_TTS = null;

async function exigirEquipa(event) {
  const h = (event.headers && (event.headers.authorization || event.headers.Authorization)) || '';
  const idToken = h.replace(/^Bearer /, '');
  if (!idToken) return { erro: 'Sem sessão.', status: 401 };
  let d; try { d = await admin.auth().verifyIdToken(idToken); } catch (_) { return { erro: 'Sessão inválida.', status: 401 }; }
  if (d.tenantId !== TENANT || d.role === 'staff_bookings') return { erro: 'Sem permissão.', status: 403 };
  return { ok: true };
}

async function dentroDoLimite(db) {
  const dia = new Date().toISOString().slice(0, 10);
  const ref = db.doc('estudio_uso/' + dia);
  try {
    return await db.runTransaction(async (tx) => {
      const s = await tx.get(ref);
      const n = s.exists ? (s.data().narracoes || 0) : 0;
      if (n >= LIMITE_DIA) return false;
      tx.set(ref, { narracoes: n + 1, atualizado: new Date().toISOString() }, { merge: true });
      return true;
    });
  } catch (e) { console.error('limite estudio-narracao', e.message); return true; }
}

async function candidatos(apiKey, sinal) {
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models', { headers: { 'x-goog-api-key': apiKey }, signal: sinal });
    if (!r.ok) throw new Error(String(r.status));
    const lista = (await r.json()).models || [];
    const nomes = lista.filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => (m.name || '').replace(/^models\//, '')).filter(n => /tts/i.test(n));
    const nota = n => (/flash/i.test(n) ? 100 : 0) - (/lite/i.test(n) ? 20 : 0) + (parseFloat((n.match(/-(\d+(?:\.\d+)?)/) || [])[1] || 0) * 5);
    return [...new Set(nomes.sort((a, b) => nota(b) - nota(a)).concat(CONHECIDOS))];
  } catch (e) { return CONHECIDOS; }
}

function corpo(texto, voz) {
  return JSON.stringify({
    contents: [{ parts: [{ text: texto }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voz } } } }
  });
}

async function pedir(modelo, apiKey, texto, voz, sinal) {
  return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
    method: 'POST', headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' }, body: corpo(texto, voz), signal: sinal
  });
}

function extrairAudio(data) {
  const partes = (((data || {}).candidates || [])[0] || {}).content?.parts || [];
  for (const p of partes) {
    const i = p.inlineData || p.inline_data;
    if (i && i.data) return { mime: i.mimeType || i.mime_type || 'audio/L16;codec=pcm;rate=24000', data: i.data };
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
    if (body.action !== 'narrar') return ok({ error: 'Ação desconhecida.' }, 400);

    const frase = String(body.texto || '').replace(/\s+/g, ' ').trim().slice(0, 420);
    if (frase.length < 2) return ok({ ok: false, motivo: 'vazio', mensagem: 'Não há texto para narrar.' });
    const voz = VOZES.includes(body.voz) ? body.voz : 'Orus';
    const estilo = ESTILOS[body.estilo] || ESTILOS.serena;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return ok({ ok: false, motivo: 'semChave', mensagem: 'A chave da Gemini não está configurada no Netlify.' });

    const db = admin.firestore();
    if (!(await dentroDoLimite(db))) return ok({ ok: false, motivo: 'limite', mensagem: `Já foram narradas ${LIMITE_DIA} frases hoje. Volta amanhã, ou sobe o limite ESTUDIO_NARRACOES_POR_DIA no Netlify.` });

    const texto = `Diz em português europeu, de Portugal, ${estilo}: ${frase}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TEMPO_MAX_MS);
    try {
      let res = null;
      if (MODELO_TTS) {
        res = await pedir(MODELO_TTS, apiKey, texto, voz, ctrl.signal);
        if (!res.ok && res.status !== 429) { console.error('modelo de voz', MODELO_TTS, 'falhou:', res.status); MODELO_TTS = null; }
      }
      if (!MODELO_TTS) {
        res = await pedir(CONHECIDOS[0], apiKey, texto, voz, ctrl.signal);
        if (res.ok) MODELO_TTS = CONHECIDOS[0];
        else if (res.status !== 429) {
          console.error('modelo de voz', CONHECIDOS[0], 'não serve (' + res.status + ')');
          const lista = (await candidatos(apiKey, ctrl.signal)).filter(n => n !== CONHECIDOS[0]);
          for (const m of lista.slice(0, 3)) {
            res = await pedir(m, apiKey, texto, voz, ctrl.signal);
            if (res.ok) { MODELO_TTS = m; break; }
            console.error('modelo de voz', m, 'não serve (' + res.status + ')');
            if (res.status === 429) break;
          }
        }
      }
      if (!res || !res.ok) {
        const txt = res ? await res.text() : '';
        console.error('Gemini voz:', res && res.status, txt.slice(0, 400));
        if (res && res.status === 429 || /quota|RESOURCE_EXHAUSTED|billing/i.test(txt)) return ok({ ok: false, motivo: 'quota', mensagem: 'A conta Google do Gemini não tem quota para criar voz agora. Espera um minuto, ou verifica a faturação no Google AI Studio.' });
        return ok({ ok: false, motivo: 'erro', mensagem: 'Não consegui criar a voz agora. Tenta outra vez dentro de instantes.' });
      }
      const data = await res.json();
      const aud = extrairAudio(data);
      if (!aud) {
        console.error('Gemini sem áudio:', JSON.stringify(data).slice(0, 400));
        return ok({ ok: false, motivo: 'semAudio', mensagem: 'A Gemini não devolveu áudio para esta frase. Tenta com outro texto.' });
      }
      const taxa = parseInt(((aud.mime.match(/rate=(\d+)/) || [])[1]) || '24000', 10);
      return ok({ ok: true, mime: aud.mime, taxa, audio: aud.data, modelo: MODELO_TTS });
    } catch (e) {
      if (e && e.name === 'AbortError') return ok({ ok: false, motivo: 'tempo', mensagem: 'A voz demorou demasiado. Tenta outra vez.' });
      throw e;
    } finally { clearTimeout(timer); }
  } catch (err) {
    console.error(err);
    return ok({ error: 'Erro no servidor.' }, 500);
  }
};
