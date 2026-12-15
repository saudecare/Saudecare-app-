// Funções que estavam na Netlify, agora a correr no Firebase (sem custos da Netlify). Rev. 2026-12-15
// Cada ficheiro em functions/netlify/ continua igual ao original; esta ponte
// traduz o pedido do Firebase para o formato que eles esperam.
// As chaves (SumUp, email, Google, IA) vêm dos segredos do GitHub, em functions/.env.
const { onRequest } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');

function ponte(ficheiro, opcoes) {
  const mod = require('./netlify/' + ficheiro);
  return onRequest(Object.assign({ cors: false, timeoutSeconds: 60, memory: '512MiB' }, opcoes || {}), async (req, res) => {
    const headers = {};
    Object.keys(req.headers || {}).forEach(k => { headers[k.toLowerCase()] = req.headers[k]; });
    let body = '';
    if (req.rawBody) body = req.rawBody.toString('utf8');
    else if (req.body && typeof req.body === 'object') body = JSON.stringify(req.body);
    else if (typeof req.body === 'string') body = req.body;
    const event = {
      httpMethod: req.method,
      headers,
      body,
      isBase64Encoded: false,
      queryStringParameters: Object.assign({}, req.query || {}),
      path: req.path,
      rawUrl: 'https://' + (req.get('host') || '') + req.originalUrl
    };
    try {
      const r = (await mod.handler(event, {})) || { statusCode: 204 };
      const h = Object.assign({}, r.headers || {});
      Object.keys(h).forEach(k => res.set(k, String(h[k])));
      res.status(r.statusCode || 200);
      if (r.isBase64Encoded) res.send(Buffer.from(r.body || '', 'base64'));
      else res.send(r.body == null ? '' : r.body);
    } catch (e) {
      console.error(ficheiro, e);
      res.status(500).set('Access-Control-Allow-Origin', '*').json({ error: 'Erro interno.' });
    }
  });
}

exports.activateStaff = ponte('activateStaff');
exports.cartomancia = ponte('cartomancia', { timeoutSeconds: 120 });
exports.estudioImagem = ponte('estudioImagem', { timeoutSeconds: 120 });
exports.estudioNarracao = ponte('estudioNarracao', { timeoutSeconds: 120 });
exports.googleOAuthCallback = ponte('googleOAuthCallback');
exports.knowledgeResearch = ponte('knowledgeResearch', { timeoutSeconds: 120 });
exports.mapaAlma = ponte('mapaAlma', { timeoutSeconds: 120 });
exports.mapaAlmaWebhook = ponte('mapaAlmaWebhook');
exports.mesinhas = ponte('mesinhas');
exports.montarConsulta = ponte('montarConsulta', { timeoutSeconds: 120 });
exports.patientPortal = ponte('patientPortal');
exports.renewTrial = ponte('renewTrial');
exports.selfActivateTrial = ponte('selfActivateTrial');
exports.sendSupportEmail = ponte('sendSupportEmail');
exports.staffJoinRequest = ponte('staffJoinRequest');
exports.suspendStaffMember = ponte('suspendStaffMember');
exports.syncCalendarEvent = ponte('syncCalendarEvent');

// Lembretes por email 24 h antes (era o "sendReminders" de hora a hora na Netlify)
const lembretes = require('./netlify/sendReminders');
exports.sendReminders = onSchedule({ schedule: 'every 60 minutes', timeZone: 'Europe/Lisbon', timeoutSeconds: 300, memory: '512MiB' }, async () => {
  if (!process.env.RESEND_API_KEY) { console.log('sendReminders: falta RESEND_API_KEY, nada a enviar'); return; }
  await lembretes.handler({});
});
