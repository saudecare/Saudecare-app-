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

// ═══════════════════════════════════════════════════════════════════════
// BASE CARTOMÂNTICA — MÉTODO HIKARI FAFE — Cartomancia Prática
// ═══════════════════════════════════════════════════════════════════════
// Baralho de 52 cartas, tradição clássica de cartomancia (francesa/cigana):
//   Paus   ♣ — Ação / iniciativa / trabalho prático  → unidade de tempo: DIAS
//   Copas  ♥ — Emoções / relações / desejos           → unidade de tempo: SEMANAS
//   Espadas♠ — Mente / conflitos / decisões            → unidade de tempo: MESES
//   Ouros  ♦ — Matéria / dinheiro / resultados          → unidade de tempo: ANOS
// O naipe dá a natureza da vibração e o valor da carta (Ás=1 … Rei=13)
// dá a sua intensidade: valores baixos, janela curta e a pedir acção
// imediata; valores altos, movimento longo, de maturação. NÃO marcamos
// datas nem prazos — as cartas mostram quando a energia está favorável,
// e o resto faz-se com passos da própria pessoa e atenção aos sinais.
// Esta é uma ferramenta de reflexão espiritual — nunca uma promessa,
// e nunca substitui aconselhamento profissional.
// ═══════════════════════════════════════════════════════════════════════

const NAIPES = {
  paus:    { simbolo: '♣', nome: 'Paus',    tema: 'Ação/Iniciativa', unidade: 'dias' },
  copas:   { simbolo: '♥', nome: 'Copas',   tema: 'Emoções/Relações', unidade: 'semanas' },
  espadas: { simbolo: '♠', nome: 'Espadas', tema: 'Mente/Decisões', unidade: 'meses' },
  ouros:   { simbolo: '♦', nome: 'Ouros',   tema: 'Matéria/Resultados', unidade: 'anos' }
};
const VALORES = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const VALOR_NUM = { A:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,J:11,Q:12,K:13 };

const SIGNIFICADOS = {
  paus: {
    A:'novo projeto ou faísca de iniciativa a nascer', 2:'escolha entre dois caminhos de ação',
    3:'expansão, primeiros resultados de um esforço', 4:'estabilidade conquistada, celebração merecida',
    5:'competição ou tensão que exige ação', 6:'vitória reconhecida publicamente',
    7:'defender uma posição com persistência', 8:'movimento rápido, notícias a caminho',
    9:'resiliência, quase lá apesar do cansaço', 10:'sobrecarga — pedir ajuda ou delegar',
    J:'mensageiro entusiasta, ideia nova a explorar', Q:'pessoa confiante e independente que inspira ação',
    K:'liderança visionária, agir com autoridade'
  },
  copas: {
    A:'novo sentimento a nascer, abertura emocional', 2:'ligação, parceria ou reconciliação',
    3:'celebração em conjunto, amizade que floresce', 4:'apatia ou oportunidade emocional a ser vista',
    5:'perda a lamentar, mas ainda resta algo', 6:'nostalgia, reencontro com o passado',
    7:'escolhas emocionais confusas, ilusões a clarificar', 8:'afastar-se do que já não nutre',
    9:'satisfação e desejo realizado', 10:'harmonia familiar plena',
    J:'mensagem afetuosa ou pessoa sensível a chegar', Q:'pessoa intuitiva e compassiva, cuidado emocional',
    K:'maturidade emocional, equilíbrio entre razão e sentimento'
  },
  espadas: {
    A:'clareza mental repentina, verdade que emerge', 2:'impasse, decisão adiada por medo de escolher',
    3:'dor ou desilusão que precisa de ser sentida', 4:'pausa necessária, descanso da mente',
    5:'conflito com custo maior que o ganho', 6:'transição para águas mais calmas',
    7:'estratégia discreta, cuidado com meias-verdades', 8:'sensação de estar preso — a saída existe',
    9:'ansiedade noturna, medos maiores na mente que na realidade', 10:'fim de um ciclo doloroso, o pior já passou',
    J:'notícia direta ou pessoa muito analítica a chegar', Q:'pessoa clara e independente, corte necessário',
    K:'autoridade racional, decisão justa e fria'
  },
  ouros: {
    A:'nova oportunidade material ou financeira', 2:'equilibrar duas prioridades práticas',
    3:'trabalho em equipa a dar frutos', 4:'segurança conquistada — cuidado para não fechar demasiado a mão',
    5:'dificuldade material passageira, ajuda por perto', 6:'partilha justa de recursos',
    7:'paciência — o investimento ainda está a amadurecer', 8:'dedicação e aperfeiçoamento de uma competência',
    9:'independência conquistada pelo próprio esforço', 10:'estabilidade duradoura, legado a construir',
    J:'proposta prática ou pessoa jovem e trabalhadora', Q:'pessoa prática e generosa, cuidado com o concreto',
    K:'sucesso material consolidado, visão estratégica de longo prazo'
  }
};

function nomeCarta(valor, naipeKey){
  const nomesEspeciais = { A:'Ás', J:'Valete', Q:'Dama', K:'Rei' };
  return `${nomesEspeciais[valor] || valor} de ${NAIPES[naipeKey].nome}`;
}

function baralhoCompleto(){
  const baralho = [];
  Object.keys(NAIPES).forEach(naipeKey => {
    VALORES.forEach(valor => baralho.push({ naipeKey, valor }));
  });
  return baralho;
}

function tirarCartas(n){
  const baralho = baralhoCompleto();
  const escolhidas = [];
  for (let i = 0; i < n && baralho.length; i++){
    const idx = Math.floor(Math.random() * baralho.length);
    escolhidas.push(baralho.splice(idx, 1)[0]);
  }
  return escolhidas.map(c => detalharCarta(c.valor, c.naipeKey));
}

function detalharCarta(valor, naipeKey){
  const naipe = NAIPES[naipeKey];
  return {
    valor, naipeKey, simbolo: naipe.simbolo, naipeNome: naipe.nome,
    nomeCarta: nomeCarta(valor, naipeKey),
    significado: SIGNIFICADOS[naipeKey][valor],
    valorNum: VALOR_NUM[valor], unidadeTempo: naipe.unidade,
    ehCorte: ['J','Q','K'].includes(valor)
  };
}

// As cartas não marcam datas. O naipe e o número dizem-nos a QUALIDADE
// e a DURAÇÃO da vibração — se é uma janela curta de acção ou um
// movimento longo de maturação. Nunca prometemos "acontece em X dias":
// dizemos quando a energia está favorável, e que é preciso ir atrás.
const JANELA = {
  dias:    { curta: 'uma janela curta, que se abre e fecha depressa — é para agir agora, não para pensar muito',
             longa: 'uma janela de acção que vai durar algum tempo, mas que pede movimento seu desde já' },
  semanas: { curta: 'uma vibração emocional que está a formar-se agora e pede presença sua',
             longa: 'um movimento emocional que precisa de tempo para amadurecer — não force, acompanhe' },
  meses:   { curta: 'um período de clareza mental a aproximar-se: é quando as decisões ficam mais fáceis',
             longa: 'uma fase de decisão que se vai desenrolar aos poucos, com mais do que um momento de escolha' },
  anos:    { curta: 'uma construção material que já começou e vai assentando passo a passo',
             longa: 'uma construção de fundo, que se faz com constância e não com pressa' }
};
function tempoEstimado(carta){
  const j = JANELA[carta.unidadeTempo] || JANELA.semanas;
  const texto = carta.valorNum <= 5 ? j.curta : j.longa;
  if (carta.ehCorte){
    return `Esta carta é de corte — fala mais de uma pessoa ou de uma energia a entrar em cena do que de tempo. A vibração à volta dela é ${texto}. Repare em quem aparece na sua vida nesta fase: é por aí que a coisa se move.`;
  }
  return `Quanto ao tempo: as cartas não marcam datas, mostram quando a vibração está favorável. Aqui a energia é ${texto}. Nada disto acontece só por esperar — é preciso dar os seus passos e estar atenta aos sinais.`;
}

// Sinais espirituais detetados no conjunto de cartas — cruza com o mesmo
// serviço de Limpeza Energética já oferecido no Mapa da Alma. Nunca
// afirma nada como certeza ("magia confirmada"), só assinala um padrão
// que vale a pena investigar com mais profundidade (Pêndulo Hebreu).
const CARTAS_BLOQUEIO = ['espadas:5','espadas:7','espadas:8','espadas:9','espadas:10','copas:4','copas:5','copas:8'];
const CARTAS_FAVORAVEIS = ['ouros:A','ouros:3','ouros:6','ouros:8','ouros:9','ouros:10','copas:A','copas:9','copas:10'];
function detetarSinais(cartas){
  const chaves = cartas.map(c => `${c.naipeKey}:${c.valor}`);
  const nBloqueio = chaves.filter(k => CARTAS_BLOQUEIO.includes(k)).length;
  const nFavoravel = chaves.filter(k => CARTAS_FAVORAVEIS.includes(k)).length;
  let avisoBloqueio = null, avisoFavoravel = null;
  if (nBloqueio >= 2){
    avisoBloqueio = 'Esta tiragem mostra uma fase um pouco mais pesada, com várias energias juntas. Não é motivo para te preocupares: é um convite para olhares com mais carinho para o que estás a viver. Se quiseres, podemos aprofundar numa Consulta de Pesquisa Energética.';
  } else if (nBloqueio === 1){
    avisoBloqueio = 'Há uma carta de energia mais densa nesta tiragem — não é motivo de alarme sozinha, mas se sentir que "algo mais" pesa sobre si, vale a pena confirmar com uma avaliação mais profunda.';
  }
  if (nFavoravel >= 2){
    avisoFavoravel = 'Há uma boa concentração de cartas de crescimento e realização — energia favorável para novos projetos, para tudo o que estiver a nascer na sua vida (incluindo, se for o caso, fertilidade/gravidez).';
  }
  return { avisoBloqueio, avisoFavoravel };
}

const FOCO_TEXTO = {
  amor: 'no campo do amor e das relações',
  trabalho: 'no campo do trabalho e do dinheiro',
  saude: 'sobre o seu bem-estar e energia física/emocional',
  decisao: 'sobre a decisão rápida que está a ponderar',
  momento: 'sobre o momento presente da sua vida',
  simnao: 'sobre a pergunta de sim ou não que fez',
  geral: 'de forma geral, sobre a sua vida agora'
};

// Classificação tradicional sim/não/talvez por carta — usada só quando o
// foco escolhido é "Sim ou Não". Cartas de tom claramente positivo (novo
// começo, vitória, harmonia, realização) = sim; cartas de bloqueio, perda,
// conflito ou fim doloroso = não; cartas de transição/escolha = talvez.
const SIM_NAO = {
  paus:    { A:'sim', 2:'talvez', 3:'sim', 4:'sim', 5:'talvez', 6:'sim', 7:'sim', 8:'sim', 9:'sim', 10:'não', J:'talvez', Q:'sim', K:'sim' },
  copas:   { A:'sim', 2:'sim', 3:'sim', 4:'não', 5:'não', 6:'talvez', 7:'talvez', 8:'não', 9:'sim', 10:'sim', J:'talvez', Q:'sim', K:'sim' },
  espadas: { A:'talvez', 2:'não', 3:'não', 4:'talvez', 5:'não', 6:'talvez', 7:'não', 8:'não', 9:'não', 10:'não', J:'talvez', Q:'talvez', K:'talvez' },
  ouros:   { A:'sim', 2:'talvez', 3:'sim', 4:'talvez', 5:'não', 6:'sim', 7:'talvez', 8:'sim', 9:'sim', 10:'sim', J:'talvez', Q:'sim', K:'sim' }
};
function respostaSimNao(carta){
  const resposta = SIM_NAO[carta.naipeKey]?.[carta.valor] || 'talvez';
  const label = { sim: '✅ SIM', não: '❌ NÃO', talvez: '➖ TALVEZ / DEPENDE DE SI' }[resposta];
  return { resposta, texto: `${label} — ${carta.nomeCarta}: ${carta.significado}` };
}

function gerarTendenciaGeral(cartas, foco){
  const focoTxt = FOCO_TEXTO[foco] || FOCO_TEXTO.momento;
  if (foco === 'simnao' && cartas.length === 1){
    return respostaSimNao(cartas[0]).texto;
  }
  if (cartas.length === 1){
    return `A carta que saiu, ${cartas[0].nomeCarta}, fala de ${cartas[0].significado} — aplicado ${focoTxt}.`;
  }
  const [passado, presente, futuro] = cartas;
  return `Olhando ${focoTxt}: ${passado.nomeCarta} marca o que já passou — ${passado.significado}. ${presente.nomeCarta} mostra o momento atual — ${presente.significado}. ${futuro.nomeCarta} aponta para onde isto tende a ir — ${futuro.significado}.`;
}

function gerarPrimeiraReflexao(cartas){
  const ultima = cartas[cartas.length - 1];
  return `${tempoEstimado(ultima)} Isto é só a primeira camada — uma leitura completa cruza todas as cartas em conjunto, identifica bloqueios escondidos e dá um conselho prático passo a passo.`;
}

function calcularIdade(dataNascimento){
  if (!dataNascimento) return null;
  const nascimento = new Date(dataNascimento + 'T12:00:00');
  if (isNaN(nascimento)) return null;
  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const aindaNaoFezAnos = (hoje.getMonth() < nascimento.getMonth()) ||
    (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());
  if (aindaNaoFezAnos) idade--;
  return idade;
}

// Escreve a leitura com a Gemini, na voz da Hikari Fafe, respondendo
// diretamente à pergunta da pessoa com base nas cartas reais que saíram
// (nunca inventa cartas novas). Se a GEMINI_API_KEY não estiver
// configurada, ou a chamada falhar por qualquer motivo, devolve null e o
// código chamador usa sempre o texto de regras já calculado como reserva
// — nunca fica sem resposta por causa disto.
/* ─── Escolha do modelo ─────────────────────────────────────────────
   O Google descontinua modelos sem aviso, e pior: continua a listá-los
   como se existissem (foi o caso do gemini-2.5-flash, que a lista dava
   como válido e a chamada recusava). Por isso não acreditamos na lista:
   experimentamos os candidatos um a um e ficamos com o primeiro que
   responder mesmo. O que funcionar fica guardado para as chamadas
   seguintes.                                                          */
let MODELO_GEMINI = null;

function ordenarCandidatos(nomes){
  const nota = n => {
    let p = 0;
    if (/flash/i.test(n)) p += 100;                  // rápido e barato
    if (/lite/i.test(n)) p -= 30;
    if (/preview|exp|thinking/i.test(n)) p -= 50;
    if (/latest/i.test(n)) p += 40;                  // acompanha o Google
    const versao = parseFloat((n.match(/-(\d+(?:\.\d+)?)/) || [])[1] || 0);
    p += versao * 5;                                 // versões mais recentes primeiro
    if (/2\.5/.test(n)) p -= 200;                    // descontinuado, fica no fim
    return p;
  };
  return nomes.sort((x, y) => nota(y) - nota(x));
}

async function listarCandidatos(apiKey){
  const conhecidos = ['gemini-flash-latest', 'gemini-2.0-flash', 'gemini-pro-latest'];
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': apiKey }
    });
    if (!r.ok) throw new Error(await r.text());
    const lista = (r && (await r.json()).models) || [];
    const nomes = lista
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => (m.name || '').replace(/^models\//, ''))
      .filter(n => n && !/embedding|aqa|imagen|veo|tts|image|vision|learnlm/i.test(n));
    const todos = [...new Set(nomes.concat(conhecidos))];
    return ordenarCandidatos(todos);
  } catch (e) {
    console.error('Gemini: não consegui listar modelos', e);
    return conhecidos;
  }
}

function pedir(modelo, apiKey, prompt){
  return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
}

async function chamarGemini(apiKey, prompt){
  // Primeiro, o que já funcionou antes.
  if (MODELO_GEMINI){
    const r = await pedir(MODELO_GEMINI, apiKey, prompt);
    if (r.ok) return r;
    console.error('Gemini: o modelo', MODELO_GEMINI, 'deixou de responder — a procurar outro.');
    MODELO_GEMINI = null;
  }
  const candidatos = await listarCandidatos(apiKey);
  let ultima = null;
  for (const modelo of candidatos.slice(0, 6)){
    const r = await pedir(modelo, apiKey, prompt);
    if (r.ok){
      MODELO_GEMINI = modelo;
      console.log('Gemini: a escrever com o modelo', modelo);
      return r;
    }
    console.error('Gemini: o modelo', modelo, 'não serve (' + r.status + ')');
    ultima = r;
  }
  return ultima;
}

async function gerarInterpretacaoIA({ nome, dataNascimento, pergunta, foco, cartas, tipoTiragem, profissional, posicoes }){
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const idade = calcularIdade(dataNascimento);
  const focoTxt = FOCO_TEXTO[foco] || FOCO_TEXTO.momento;
  const cartasTexto = cartas.map((c, i) => `${i+1}. ${c.nomeCarta} — significado tradicional: ${c.significado}`).join('\n');
  const instrucaoFoco = foco === 'simnao'
    ? `\nIMPORTANTE: esta é uma leitura de SIM ou NÃO. Comece a resposta com "SIM", "NÃO" ou "TALVEZ / DEPENDE DE SI" em maiúsculas, com base no tom da carta (positiva=sim, bloqueada/negativa=não, ambígua=talvez), e só depois explique porquê.`
    : foco === 'saude'
      ? `\nNota: mantenha a leitura no plano simbólico/energético (energia, ânimo, autocuidado) — nunca fale de doenças, diagnósticos ou tratamentos médicos específicos, e termine sempre a lembrar que isto não substitui uma consulta médica.`
      : '';

  let prompt = `Você é a Hikari Fafe, terapeuta espiritual e cartomante em Portugal. Escreva a interpretação desta tiragem de cartas em português europeu, na primeira pessoa, como se fosse a própria Hikari a falar diretamente com a pessoa — tom caloroso, direto e prático, sem promessas absolutas (é sempre uma tendência/reflexão, nunca uma certeza).

Cliente: ${nome}${idade != null ? ` (${idade} anos)` : ''}
Pergunta/foco: ${pergunta ? `"${pergunta}"` : `sem pergunta específica, ${focoTxt}`}
Tipo de tiragem: ${tipoTiragem}
${instrucaoFoco}
Cartas que saíram, pela ordem:
${cartasTexto}

Escreva SÓ com base nestas cartas e nos seus significados tradicionais — nunca invente outra carta. Responda diretamente à pergunta da pessoa, ligando as cartas entre si.

REGRAS DE TEMPO (obrigatórias):
- NUNCA diga quando algo vai acontecer. Nada de "dentro de 6 dias", "daqui a 3 semanas", "no próximo ano", nem datas, meses ou estações do ano.
- Fale de janelas de vibração: quando a energia está favorável, quando está densa, quando pede espera.
- Diga sempre que a carta mostra uma tendência e não um destino: o que a pessoa fizer muda o resultado.

COMO TERMINAR (obrigatório):
- Um passo concreto que a pessoa pode dar já, na vida real, e não só "confie".
- Dois ou três sinais a que deve estar atenta para saber que a energia está a mover-se (uma pessoa que reaparece, um convite, uma coincidência repetida, uma vontade súbita).
- Deixe claro que não basta esperar: é preciso ir atrás.

Máximo 200 palavras, sem títulos nem marcadores, só texto corrido.`;

  /* A consulta com a Hikari é outra coisa: é paga, é acompanhada por
     ela, e é onde há tempo para ir ao fundo. Por isso a leitura aqui
     é mais longa, entra nos bloqueios e deixa-lhe material para
     conduzir a conversa. As regras de tempo mantêm-se iguais.        */
  const promptPro = `${prompt.replace('Máximo 200 palavras, sem títulos nem marcadores, só texto corrido.', '')}

ESTA É A CONSULTA COMPLETA, feita com a Hikari presente, e não a tiragem gratuita do site. Escreva com mais profundidade:
- Percorra cada carta na sua posição${posicoes && posicoes.length ? ` (${posicoes.join(', ')})` : ''}, mas ligue-as sempre umas às outras: o que a segunda explica da primeira, o que a última resolve ou agrava.
- Nomeie o bloqueio de fundo — o padrão que se repete e que a pessoa pode não estar a ver. Diga-o com franqueza e sem dramatizar.
- Diga o que depende dela e o que não depende, para não sair da consulta a esperar que a vida se resolva sozinha.
- Dê dois ou três passos concretos, por ordem, do mais imediato ao de fundo.
- Se a tiragem mostrar energia densa, diga-o com cuidado e sem assustar, e explique que se confirma com uma avaliação energética.
- Termine com uma frase de chão, que a pessoa leve consigo.

Entre 350 e 500 palavras, sem títulos nem marcadores, só texto corrido.`;

  if (profissional) prompt = promptPro;

  try {
    const res = await chamarGemini(apiKey, prompt);
    if (!res || !res.ok) { console.error('Gemini falhou em todos os modelos:', res ? await res.text() : 'sem resposta'); return null; }
    const data = await res.json();
    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return texto ? texto.trim() : null;
  } catch (e) {
    console.error('Erro ao chamar a Gemini:', e);
    return null;
  }
}

// ── Segurança e limites ──────────────────────────────────────────────────
const crypto = require('crypto');
async function exigirEquipa(event, tenantId) {
  const h = (event.headers && (event.headers.authorization || event.headers.Authorization)) || '';
  const idToken = h.replace(/^Bearer /, '');
  if (!idToken) return { erro: 'Sem sessão.', status: 401 };
  let d; try { d = await admin.auth().verifyIdToken(idToken); } catch (_) { return { erro: 'Sessão inválida.', status: 401 }; }
  if (d.tenantId !== tenantId || d.role === 'staff_bookings') return { erro: 'Sem permissão.', status: 403 };
  return { ok: true };
}
// Uma leitura grátis por semana por contacto (e no máximo 10 por rede). Mesma regra e mesmos
// registos que a página do Mapa da Alma (função leituraGratis no Firebase). Alunos: código.
const SEMANA = 7 * 864e5;
const hashG = (t) => crypto.createHash('sha256').update('vindora-gratis|' + t).digest('hex').slice(0, 40);
const normContacto = (c) => { const s = String(c || '').trim().toLowerCase(); return s.includes('@') ? s : s.replace(/\D/g, '').replace(/^(00)?351/, ''); };
async function limiteGratis(db, event, contacto, codigo) {
  try {
    const cod = (await db.doc('tenant_secrets/leituraGratis').get()).data();
    if (codigo && cod && cod.codigoAluno && String(codigo) === cod.codigoAluno) return { permitido: true };
    const c = normContacto(contacto);
    if (c.length < 5) return { permitido: true };
    const h = event.headers || {};
    const ip = String(h['x-nf-client-connection-ip'] || h['x-forwarded-for'] || '').split(',')[0].trim();
    const kC = `c_${hashG(c)}`, kI = ip ? `i_${hashG(ip)}` : null, agora = Date.now();
    return await db.runTransaction(async (tx) => {
      const rc = db.doc(`leituras_gratis/${kC}`), ri = kI ? db.doc(`leituras_gratis/${kI}`) : null;
      const sc = await tx.get(rc), si = ri ? await tx.get(ri) : null;
      const tC = sc.exists ? sc.data().ultima || 0 : 0;
      if (tC && agora - tC < SEMANA) return { permitido: false, proxima: tC + SEMANA };
      let n = 0, ini = agora;
      if (si && si.exists && agora - (si.data().inicio || 0) < SEMANA) { n = si.data().n || 0; ini = si.data().inicio; }
      if (n >= 10) return { permitido: false, proxima: ini + SEMANA };
      tx.set(rc, { ultima: agora });
      if (ri) tx.set(ri, { n: n + 1, inicio: ini });
      return { permitido: true };
    });
  } catch (e) { console.error('limiteGratis', e.message); return { permitido: true }; }
}

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: cors, body: '' };
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: cors, body: JSON.stringify({ error: 'Método não permitido.' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { action, tenantId } = body;
    if (!tenantId) {
      return { statusCode: 400, headers: cors, body: JSON.stringify({ error: 'Dados em falta.' }) };
    }
    // Método exclusivo da Hikari Fafe: nenhuma outra conta o pode usar,
    // mesmo que alguém copie a página pública e troque o código da conta.
    if (tenantId !== 'hikari-terapias') {
      return { statusCode: 403, headers: cors, body: JSON.stringify({ error: 'Ferramenta indisponível.' }) };
    }
    const db = admin.firestore();

    if (action === 'criarLeitura') {
      const { leadId, nome, dataNascimento, contacto, foco, pergunta, numCartas, codigoAluno } = body;
      if (!leadId || !nome || !contacto) {
        return { statusCode: 400, headers: cors, body: JSON.stringify({ error: 'Dados em falta.' }) };
      }
      const lim = await limiteGratis(db, event, contacto, codigoAluno);
      if (!lim.permitido) return { statusCode: 200, headers: cors, body: JSON.stringify({ ok: false, limite: true, proxima: lim.proxima }) };
      const n = numCartas === 1 ? 1 : 3;
      const cartas = tirarCartas(n);
      const interpretacaoIA = await gerarInterpretacaoIA({
        nome, dataNascimento, pergunta, foco, cartas, tipoTiragem: n === 1 ? 'resposta rápida (1 carta)' : 'linha temporal (3 cartas)'
      });
      const tendenciaGeral = interpretacaoIA || gerarTendenciaGeral(cartas, foco);
      const primeiraReflexao = interpretacaoIA ? tempoEstimado(cartas[cartas.length - 1]) : gerarPrimeiraReflexao(cartas);
      const sinais = detetarSinais(cartas);

      const tenantSnap = await db.collection('tenants').doc(tenantId).get();
      const tenant = tenantSnap.exists ? tenantSnap.data() : {};
      const whatsapp = tenant?.onlineConsult?.whatsappNumber || null;
      const limpezaTexto = tenant?.mapaAlmaSettings?.limpezaTexto || null;
      const limpezaPrecoConsulta = tenant?.mapaAlmaSettings?.limpezaPrecoConsulta ?? 35;

      await db.collection('tenants').doc(tenantId).collection('cartomanciaLeads').doc(leadId).set({
        nome, dataNascimento: dataNascimento || null, contacto, foco: foco || 'momento', pergunta: pergunta || '',
        numCartas: n, cartas: cartas.map(c => ({ valor: c.valor, naipeKey: c.naipeKey, nomeCarta: c.nomeCarta })),
        tendenciaGeral, primeiraReflexao, sinais, origem: 'publico', geradoComIA: !!interpretacaoIA,
        createdAt: new Date().toISOString()
      });

      return {
        statusCode: 200, headers: cors,
        body: JSON.stringify({ ok: true, leitura: { nome, foco, cartas, tendenciaGeral, primeiraReflexao, sinais, whatsapp, limpezaTexto, limpezaPrecoConsulta } })
      };
    }

    // Usado no painel da Hikari — consulta profissional (presencial, feita
    // com o baralho físico) ou sorteio na app, com 1, 3 ou 5 cartas + uma
    // carta de tempo opcional. Devolve um relatório mais completo.
    if (action === 'gerarConsultaProfissional' || action === 'listarLeituras') {
      const aut = await exigirEquipa(event, tenantId);
      if (!aut.ok) return { statusCode: aut.status, headers: cors, body: JSON.stringify({ error: aut.erro }) };
    }

    if (action === 'gerarConsultaProfissional') {
      const { nome, dataNascimento, foco, pergunta, cartasEscolhidas, cartaTempo, sortear, numCartas } = body;
      let cartas;
      if (sortear) {
        cartas = tirarCartas(numCartas || 3);
      } else {
        cartas = (cartasEscolhidas || []).map(c => detalharCarta(c.valor, c.naipeKey));
      }
      const posicoes = cartas.length === 5
        ? ['Situação atual','Desafio/bloqueio','Passado recente','Futuro próximo','Conselho/resultado provável']
        : cartas.length === 3
          ? ['Passado','Presente','Futuro']
          : ['Resposta'];
      const interpretacaoIA = await gerarInterpretacaoIA({
        nome, dataNascimento, pergunta, foco, cartas,
        tipoTiragem: `${posicoes.join(' / ')}`, posicoes, profissional: true
      });
      const tendenciaGeral = interpretacaoIA || gerarTendenciaGeral(cartas, foco);
      const leituraPorPosicao = cartas.map((c, i) => ({
        posicao: posicoes[i] || `Carta ${i+1}`, carta: c.nomeCarta, simbolo: c.simbolo, significado: c.significado
      }));
      const bloqueios = cartas.filter(c => ['espadas'].includes(c.naipeKey) || ['5','7','9'].includes(c.valor))
        .map(c => `${c.nomeCarta}: ${c.significado}`);
      const sinais = detetarSinais(cartas);
      const conselhoPratico = interpretacaoIA
        ? 'O conselho prático está na leitura acima, no fim.'
        : `Com base no conjunto, o passo mais direto agora é agir sobre a carta "${cartas[cartas.length-1]?.nomeCarta}" — ${cartas[cartas.length-1]?.significado}.`;
      let janelaTemporal = null;
      const cartaDeTempo = cartaTempo ? detalharCarta(cartaTempo.valor, cartaTempo.naipeKey) : null;
      if (cartaDeTempo) janelaTemporal = { carta: cartaDeTempo.nomeCarta, texto: tempoEstimado(cartaDeTempo) };

      return {
        statusCode: 200, headers: cors,
        body: JSON.stringify({
          ok: true,
          relatorio: { nome, foco, pergunta, cartas, leituraPorPosicao, tendenciaGeral, bloqueios, sinais, conselhoPratico, janelaTemporal, geradoComIA: !!interpretacaoIA }
        })
      };
    }

    if (action === 'listarLeituras') {
      const snap = await db.collection('tenants').doc(tenantId).collection('cartomanciaLeads')
        .orderBy('createdAt', 'desc').limit(200).get();
      const leituras = [];
      snap.forEach(d => leituras.push({ id: d.id, ...d.data() }));
      return { statusCode: 200, headers: cors, body: JSON.stringify({ ok: true, leituras }) };
    }

    return { statusCode: 400, headers: cors, body: JSON.stringify({ error: 'Ação desconhecida.' }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, headers: cors, body: JSON.stringify({ error: 'Erro no servidor.' }) };
  }
};
