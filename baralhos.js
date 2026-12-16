// Baralhos (Normal e Zen) — exclusivo Hikari Fafe.
// Os textos das cartas Zen e as fotografias NÃO estão neste ficheiro: ficam na base de dados,
// em tenants/hikari-terapias/baralhoZen, que as regras só deixam ler à própria conta.

const NAIPE = { maior:['✨','Cartas maiores'], fogo:['🔥','Fogo'], agua:['💧','Água'], nuvens:['☁️','Nuvens'], arcoiris:['🌈','Arco-íris'] };
const NAIPE_N = { paus:'♣ Paus', copas:'♥ Copas', espadas:'♠ Espadas', ouros:'♦ Ouros' };
const EXPL = {
  maior:'As cartas maiores falam dos grandes momentos e lições da vida. Quando saem, o assunto tem peso.',
  fogo:'Fogo: energia, ação, vontade, trabalho e paixão.', agua:'Água: sentimentos, amor, família e relações.',
  nuvens:'Nuvens: pensamentos, preocupações e conflitos da mente.', arcoiris:'Arco-íris: vida prática, dinheiro, corpo e resultados.',
  paus:'Paus: ação, projetos e trabalho. Contam em dias.', copas:'Copas: sentimentos e relações.',
  espadas:'Espadas: pensamentos, conflitos e decisões.', ouros:'Ouros: dinheiro, bens e vida material. Contam em semanas.'
};
const TEMAS = [
  ['amor','💞 Amor','amor'], ['trabalho','💼 Trabalho','trabalho'], ['dinheiro','💰 Dinheiro','dinheiro'], ['saude','🌿 Saúde','saude'],
  ['familia','🏠 Família','familia'], ['sentir','🫶 Como se sente','essencia'], ['bloqueio','🔒 O que bloqueia','essencia'],
  ['conselho','🧭 Conselho','conselho'], ['futuro','🔮 O que vai acontecer','essencia'], ['simnao','✅ Sim ou não','essencia'], ['geral','🌟 Geral','essencia']
];
const SUGESTAO = { amor:'ambos', trabalho:'normal', dinheiro:'normal', saude:'zen', familia:'ambos', sentir:'zen', bloqueio:'zen', conselho:'zen', futuro:'normal', simnao:'normal', geral:'ambos' };
const PORQUE = { normal:'O baralho normal é mais direto para acontecimentos e respostas concretas.', zen:'O baralho Zen é melhor para sentimentos, bloqueios e conselhos.', ambos:'O normal mostra o que se passa e o Zen mostra como lidar com isso.' };
const TIRAGENS = [
  { id:'uma', nome:'1 carta', ajuda:'Uma resposta rápida a uma pergunta.', pos:['A resposta'] },
  { id:'tres', nome:'3 cartas', ajuda:'Para perceber uma situação: de onde vem, como está e para onde vai.', pos:['O que ficou para trás','Como está agora','Para onde caminha'] },
  { id:'simnao', nome:'Sim ou não', ajuda:'Três cartas. Ganha a resposta que sair mais vezes.', pos:['Primeira','Segunda','Terceira'] },
  { id:'cinco', nome:'5 cartas', ajuda:'Para ver uma situação mais a fundo.', pos:['A situação','O que ajuda','O que dificulta','Conselho','Para onde caminha'] },
  { id:'relacao', nome:'Relação', ajuda:'Para duas pessoas: casal, pais e filhos, sócios.', pos:['Como está o paciente','Como está a outra pessoa','O que os une','O que os separa','Conselho'] },
  { id:'caminhos', nome:'Caminhos', ajuda:'Para saber se os caminhos estão abertos ou fechados.', pos:['Como está o caminho','O que o trava','O que o pode abrir','Resultado provável'] },
  { id:'completa', nome:'Leitura completa', ajuda:'Para uma consulta inteira.', pos:['Momento atual','O que atravessa a situação','Raiz do assunto','Passado recente','O que deseja','O que vem a seguir','Como se sente','O que há à volta','Esperanças e receios','Tendência final'] }
];

// Triagens com cartas: cada posição tem um código, para se poder comparar de consulta para consulta.
const ROT_ESTADO = { ok:'Equilibrado', de:'Em desarmonia', bl:'Bloqueado' };
const GRUPOS = {
  energias: { nome:'Energias', ic:'⚡', rot:{ ok:'Com força', de:'A oscilar', bl:'Em baixo' }, itens:[['en:vital','Energia vital'],['en:emocional','Energia emocional'],['en:mental','Energia mental'],['en:espiritual','Energia espiritual'],['en:casa','Energia da casa']] },
  interf: { nome:'Interferências', ic:'🛡️', rot:{ ok:'Não aparece', de:'Sinais ligeiros', bl:'Há sinais' }, itens:[['in:inveja','Olhares e invejas'],['in:palavras','Más intenções de outros'],['in:presa','Energias presas à pessoa'],['in:casa','Ambiente pesado em casa'],['in:trabalho','Ambiente pesado no trabalho'],['in:proprios','Peso dos próprios pensamentos']] },
  chakras: { nome:'Chakras', ic:'🌀', rot:ROT_ESTADO, itens:['Raiz','Sacro','Plexo Solar','Coração','Garganta','Terceiro Olho','Coroa','Estrela da Alma','Portal Estelar'].map(n => ['chk:' + n, 'Chakra ' + n]) },
  aura: { nome:'Aura (7 corpos)', ic:'🧬', rot:ROT_ESTADO, itens:[['corpo:fisico','Corpo físico'],['corpo:etereo','Corpo etérico'],['corpo:astral','Corpo astral'],['corpo:mental-inf','Mental inferior'],['corpo:mental-sup','Mental superior'],['corpo:budico','Corpo búdico'],['corpo:atmico','Corpo átmico']] },
  caminhos: { nome:'Abertura de caminhos', ic:'🛤️', rot:{ ok:'Aberto', de:'A abrir', bl:'Fechado' }, itens:[['caminhos','Caminhos no geral'],['amor','Caminho no amor','amor'],['trabalho','Caminho no trabalho','trabalho'],['dinheiro','Caminho no dinheiro','dinheiro'],['saude','Caminho na saúde','saude'],['familia','Caminho na família','familia']] },
  momento: { nome:'Momento atual', ic:'🌙', rot:{ ok:'Favorável', de:'A definir', bl:'Pede atenção' }, itens:[['sentir','Como se sente'],['mo:vive','O que está a viver'],['bloqueio','Desbloqueio'],['mo:ajuda','O que o ajuda'],['tendencia','Para onde caminha'],['conselho','Conselho','conselho']] }
};
// Avaliação energética completa: as 40 energias (categorias da pesquisa), agrupadas em 12 famílias.
// Uma carta por família; quando é pesada, é a própria carta que diz qual das energias dessa família aparece.
// [nome no ecrã, nome no relatório, exemplo, família]
const ENERGIAS40 = {"1": ["Miasma", "Peso energético acumulado", "pode sentir cansaço sem razão, como se carregasse um peso", "miasma"],
  "2": ["Olho Gordo / Inveja", "Olho gordo e inveja", "depois de partilhar uma coisa boa, algo emperra ou perde força", "inveja"],
  "3": ["Magia Consciente", "Energia enviada de propósito", "coisas que corriam bem começaram a desandar sem explicação", "magia"],
  "4": ["Magia Inconsciente", "Energia de raiva ou desejo de outra pessoa", "depois de uma zanga, pode ter ficado um mal-estar que não passa", "magia"],
  "5": ["Trabalho Feito / Ritual", "Trabalho feito", "pode notar que há um antes e um depois de certa altura", "magia"],
  "6": ["Bumerangue", "Energia que regressou", "o que foi enviado em momento de zanga pode estar agora a pesar-lhe", "magia"],
  "7": ["Obsessor / Entidade Agarrada", "Encosto", "há mudanças de humor e pensamentos que nem parecem seus", "encosto"],
  "8": ["Possessão Parcial", "Interferência espiritual mais forte", "há momentos em que não se reconhece na forma como reage", "encosto"],
  "9": ["Larva Astral", "Larva astral", "um hábito ou pensamento que volta, por mais que o queira largar", "astral"],
  "10": ["Ataque Psíquico Ativo", "Pensamentos hostis de alguém", "sente mal-estar ao falar ou pensar em certa pessoa", "ataque"],
  "11": ["Implante Energético", "Implante energético", "sente um peso sempre no mesmo ponto do corpo", "ataque"],
  "12": ["Chip Energético", "Influência à distância", "pode sentir-se observado ou influenciado sem saber por quem", "ataque"],
  "13": ["Campo Electromagnético", "Ambiente elétrico carregado", "dorme pior ou cansa-se mais numa certa divisão", "local"],
  "14": ["Geopatia", "Perturbação do local", "há um sítio da casa ou do trabalho onde nunca se sente bem", "local"],
  "15": ["Vínculo/Cordão Kármico Negativo", "Cordão kármico", "fica exausto depois de estar com certa pessoa, mesmo sem discussão", "cordao"],
  "16": ["Amarração", "Amarração", "quer seguir em frente e há algo que o puxa para trás", "amarra"],
  "17": ["Ligação a Pessoa Tóxica", "Ligação que suga energia", "sente-se pior depois de falar com certa pessoa", "cordao"],
  "18": ["Miasma Ancestral", "Herança familiar pesada", "repete dificuldades que já viu nos pais ou avós", "familia"],
  "19": ["Praga/Maldição de Linhagem", "Peso antigo na linhagem", "a mesma contrariedade atravessa várias gerações", "familia"],
  "20": ["Padrão Repetido na Família", "Ciclo de família", "certas histórias repetem-se na família sem se perceber porquê", "familia"],
  "21": ["Karma de Vidas Passadas", "Karma de vidas passadas", "há um bloqueio forte sem explicação nesta vida", "karma"],
  "22": ["Voto de Pobreza", "Voto de pobreza antigo", "trabalha muito e o dinheiro não fica", "karma"],
  "23": ["Voto de Solidão/Castidade", "Voto de solidão antigo", "quando uma relação fica séria, algo a trava", "karma"],
  "24": ["Voto de Silêncio", "Voto de silêncio antigo", "custa fazer-se ouvir, mesmo quando tem razão", "karma"],
  "25": ["Contrato Kármico de Dependência", "Laço antigo de dependência", "custa afastar-se de alguém, mesmo sabendo que lhe faz mal", "karma"],
  "26": ["Bloqueio Emocional Reprimido", "Emoções guardadas", "chora ou irrita-se sem saber bem porquê", "emocional"],
  "27": ["Trauma Não Resolvido", "Ferida antiga por sarar", "há situações que o fazem reviver o que já passou", "emocional"],
  "28": ["Padrão Autossabotador", "Autossabotagem", "quando algo começa a correr bem, acaba por recuar", "emocional"],
  "29": ["Culpa Inconsciente", "Culpa escondida", "custa-lhe aceitar um elogio ou uma ajuda", "emocional"],
  "30": ["Medo Paralisante", "Medo que trava", "sabe o que tem de fazer, mas não avança", "emocional"],
  "31": ["Ansiedade Energética Crónica", "Ansiedade constante", "sente o peito ou o estômago apertado mesmo em momentos calmos", "emocional"],
  "32": ["Memória Celular de Trauma", "Marca guardada no corpo", "uma tensão no corpo volta quando recorda certas coisas", "emocional"],
  "33": ["Egrégora Negativa", "Energia pesada de um grupo", "sente-se mal ao entrar em certo ambiente", "local"],
  "34": ["Fragmentação da Alma", "Desligamento interior", "vive em piloto automático, como se uma parte de si tivesse ficado para trás", "karma"],
  "35": ["Baixo Astral em Sonhos", "Energias pesadas no sono", "acorda mais cansado do que se deitou", "astral"],
  "36": ["Sobrecarga de Empatia", "Absorção das energias dos outros", "vem de sítios com muita gente sem forças", "cordao"],
  "37": ["Fadiga Energética Crónica", "Cansaço energético", "o cansaço mantém-se mesmo depois de descansar", "emocional"],
  "38": ["Abundância bloqueada por crença herdada", "Crença que trava a abundância", "sente desconforto quando começa a ganhar mais", "familia"],
  "39": ["Medo do Sucesso", "Medo do sucesso", "perto de conseguir, adia ou desiste", "emocional"],
  "40": ["Bloqueio de Criatividade/Fertilidade", "Bloqueio criativo", "há um projeto ou desejo que não consegue fazer nascer", "emocional"]};
const PESQUISA = [
  ['bx:miasma','Miasma','limpeza'], ['bx:inveja','Olho gordo e inveja','protecao'], ['bx:magia','Magia','desfazer'], ['bx:amarra','Amarração','lacos'],
  ['bx:encosto','Encostos e espiritual','espiritual'], ['bx:astral','Larvas e sono','limpeza'], ['bx:ataque','Ataques à distância','protecao'], ['bx:local','Casa, local e ambientes','casa'],
  ['bx:cordao','Cordões e ligações','lacos'], ['bx:karma','Karma e votos','karma'], ['bx:familia','Herança familiar','karma'], ['bx:emocional','Bloqueios emocionais','emocional']
];
const INTERV = {
  limpeza:['Limpeza energética','Limpeza energética com radiestesia e etiquetas de cura.'],
  protecao:['Proteção','Trabalho de proteção, para fechar o campo a invejas e más intenções.'],
  desfazer:['Desfazer trabalhos','Limpeza específica para desfazer o que foi enviado, seguida de proteção.'],
  espiritual:['Limpeza espiritual','Limpeza espiritual para afastar e encaminhar a presença, com oração e proteção.'],
  casa:['Limpeza da casa ou local','Limpeza energética da casa ou do local onde se sente pior.'],
  lacos:['Corte de laços','Corte de laços e ligações que esgotam.'],
  karma:['Limpeza kármica','Trabalho sobre padrões antigos e de família.'],
  chakras:['Reiki aos chakras','Sessões de Reiki para desbloquear e equilibrar os chakras.'],
  aura:['Harmonização da aura','Harmonização das camadas da aura.'],
  emocional:['Cuidado emocional','Acompanhamento para libertar mágoas e medos.']
};
const PERM = { sim:'Tenho permissão para avançar com o tratamento.', esperar:'Por agora é preciso esperar um pouco antes de avançar. Voltarei a confirmar.', nao:'Neste momento não tenho permissão para intervir. Respeito esse sinal e voltamos a ver mais tarde.' };
GRUPOS.baixa = { nome:'Interferências e espiritual', ic:'🔎', rot:{ ok:'Não aparece', de:'A confirmar', bl:'Há sinais' }, itens: PESQUISA.map(x => [x[0], x[1]]) };
GRUPOS.perm = { nome:'Permissão', ic:'🙏', rot:{ ok:'Permitido', de:'Esperar', bl:'Ainda não' }, itens:[['perm','Permissão para intervir']] };
const chavesTudo = ['momento','energias','interf','chakras','aura','caminhos'];
const triagemDe = (id, nome, grupos) => {
  const itens = grupos.flatMap(g => GRUPOS[g].itens.map(x => ({ g, k:x[0], pos:x[1], campo:x[2] || 'essencia' })));
  return { id, nome, tri:true, grupos, itens, pos: itens.map(x => x.pos), campos: itens.map(x => x.campo), ajuda:`Triagem de ${grupos.map(g => GRUPOS[g].nome.toLowerCase()).join(', ')}.` };
};
TIRAGENS.push(...chavesTudo.map(g => triagemDe('tri-' + g, GRUPOS[g].ic + ' ' + GRUPOS[g].nome, [g])), triagemDe('tri-tudo', '✨ Tudo junto', chavesTudo), triagemDe('tri-aval', '🔎 Avaliação energética completa', ['energias','baixa','chakras','aura','caminhos','perm']));
const NOMES_ITEM = Object.fromEntries(Object.values(GRUPOS).flatMap(g => g.itens.map(x => [x[0], x[1]])));

// Exemplos do dia a dia para o resumo: [pesado, pesado (outra forma), quando está bem]
const EXEMPLOS = {"geral": ["anda a fazer o que tem de fazer, mas em esforço, como quem carrega um saco que ninguém vê", "há dias em que só apetece que o deixem em paz e não lhe peçam mais nada", "há mais leveza nos dias e as coisas pequenas voltam a saber bem"],
  "en:vital": ["acorda com a sensação de não ter descansado e a meio do dia já só pensa em sentar-se", "vai adiando coisas simples, como arrumar ou sair, porque o corpo não acompanha", "levanta-se com mais vontade e chega ao fim do dia sem estar de rastos"],
  "en:emocional": ["uma palavra mal dita estraga-lhe o dia, e às vezes vem um nó na garganta sem saber porquê", "responde torto a quem gosta e depois fica a remoer", "consegue ouvir uma crítica sem se desfazer por dentro"],
  "en:mental": ["deita-se e a cabeça não desliga: repete conversas e imagina o que pode correr mal", "lê a mesma coisa duas vezes e custa decidir até o que é simples", "pensa com mais clareza e consegue pôr as preocupações de lado quando quer"],
  "en:espiritual": ["sente um vazio, como se fizesse tudo em piloto automático", "deixou de ter aquela fé de que as coisas se vão compor", "volta a sentir que há um sentido no que faz e que não está só"],
  "en:casa": ["chega a casa e, em vez de descansar, sente o ambiente a pesar", "há discussões por coisas pequenas que antes passavam ao lado", "a casa volta a ser o sítio onde apetece estar"],
  "in:inveja": ["quando algo começa a correr bem, parece que logo aparece um contratempo", "depois de estar com certas pessoas, fica sem energia e sem saber explicar", "pode partilhar as suas alegrias sem sentir que perde força"],
  "in:palavras": ["há comentários de outros que ficam a ecoar e lhe tiram a confiança", "sente que há quem não lhe queira assim tanto bem", "o que os outros dizem pesa muito menos"],
  "in:presa": ["há uma tristeza ou um cansaço que nem parece seu e que não passa com descanso", "o sono anda agitado, com sonhos pesados", "sente-se mais em si, com o sono mais sossegado"],
  "in:casa": ["há um canto ou uma divisão onde não se sente bem", "em casa andam todos mais irritadiços do que o costume", "respira-se melhor em casa"],
  "in:trabalho": ["só de pensar em ir trabalhar já vem o aperto", "sai do trabalho com a cabeça cheia e leva o ambiente para casa", "o trabalho fica no trabalho"],
  "in:proprios": ["é a pessoa que mais se critica: diz a si o que nunca diria a um amigo", "antecipa o pior e acaba por nem tentar", "trata-se com mais paciência"],
  "chk:Raiz": ["o dinheiro e a segurança não saem da cabeça, mesmo quando não há urgência", "custa sentir os pés assentes: tudo parece incerto", "sente mais chão e segurança"],
  "chk:Sacro": ["coisas que davam prazer agora passam sem graça", "há culpa quando tira tempo só para si", "volta a ter gosto e vontade de aproveitar"],
  "chk:Plexo Solar": ["vem o aperto no estômago antes de uma conversa difícil", "diz que sim quando queria dizer que não", "decide com mais firmeza e sabe dizer que não"],
  "chk:Coração": ["dá muito aos outros e fica à espera de um carinho que não chega", "há uma mágoa antiga que, de vez em quando, ainda dói", "consegue dar e receber sem se defender tanto"],
  "chk:Garganta": ["engole o que queria dizer para não haver confusão", "ensaia a conversa na cabeça e, na hora, cala-se", "diz o que sente com calma"],
  "chk:Terceiro Olho": ["sente uma coisa, pensa outra, e acaba por não saber em que acreditar", "tem a cabeça cheia e a intuição não se faz ouvir", "confia mais no que sente"],
  "chk:Coroa": ["pergunta-se muitas vezes para quê tanto esforço", "sente que rezar ou parar já não lhe diz o mesmo", "sente paz e ligação"],
  "chk:Estrela da Alma": ["sente que a vida podia ser outra coisa, mas não sabe qual", "há uma saudade de algo que não consegue nomear", "sente que está no seu caminho"],
  "chk:Portal Estelar": ["anda com a cabeça longe e custa estar no momento", "sente tudo com muita intensidade e sem filtro", "está presente e sereno por dentro"],
  "corpo:fisico": ["o corpo vai dando sinais: tensão nos ombros, peso, cansaço", "só repara que precisa de parar quando já não aguenta", "o corpo responde melhor"],
  "corpo:etereo": ["a energia gasta-se depressa e demora a repor", "depois de sítios com muita gente, precisa de se recolher", "recupera forças com mais facilidade"],
  "corpo:astral": ["as emoções sobem e descem no mesmo dia", "guarda, guarda, e um dia rebenta por uma coisa pequena", "as emoções andam mais assentes"],
  "corpo:mental-inf": ["fica a fazer contas e cenários que não param", "agarra-se a uma preocupação e não larga", "a cabeça está mais arrumada"],
  "corpo:mental-sup": ["custa ver a situação por outro lado", "sente que anda às voltas no mesmo sítio", "vê soluções que antes não via"],
  "corpo:budico": ["a intuição avisa, mas não lhe dá ouvidos", "sente falta de ligação, mesmo acompanhado", "segue a intuição com mais confiança"],
  "corpo:atmico": ["sente que perdeu um pouco o rumo", "custa encontrar um motivo que entusiasme", "sabe melhor o que quer"],
  "caminhos": ["esforça-se, mas parece que tudo encrava à última hora", "as respostas que espera demoram e nada avança", "as coisas começam a desenrolar-se"],
  "amor": ["há alturas em que se sente só, mesmo tendo alguém por perto", "fica à espera de um gesto ou de uma mensagem que tarda", "há mais entendimento e carinho"],
  "trabalho": ["faz muito e sente que pouco reconhecem", "pensa em mudar, mas o medo de falhar trava", "o esforço começa a dar retorno"],
  "dinheiro": ["o dinheiro entra e parece que desaparece", "faz contas antes de dormir", "há mais folga para respirar"],
  "saude": ["vai aguentando e deixa a saúde para depois", "o cansaço anda a falar mais alto", "há mais disposição"],
  "familia": ["quer proteger toda a gente e esquece-se de si", "há uma conversa por ter em família, que vai sendo adiada", "há mais paz entre os seus"],
  "sentir": ["por fora diz que está tudo bem, por dentro sabe que não está", "sente um aperto no peito que não sabe explicar", "sente mais calma por dentro"],
  "mo:vive": ["está numa fase em que parece que vem tudo ao mesmo tempo", "vive um impasse: já não quer como está, mas ainda não sabe como mudar", "a fase é mais favorável"],
  "bloqueio": ["começa com vontade e, a meio, há sempre algo que o faz recuar", "há um receio antigo que ainda decide por si", "o que travava está a soltar"],
  "mo:ajuda": ["custa pedir ajuda e prefere resolver tudo sozinho", "quem podia apoiar não sabe o que se passa", "tem com quem contar e sabe aproveitar"],
  "tendencia": ["se nada mudar, o cansaço tende a arrastar-se", "o caminho pede paciência antes de abrir", "o que vem tem boas perspetivas"]};

export async function renderBaralhos(main, ctx){
  const { db, fs, tenantId, escapeHtml: e, toast } = ctx;
  if (tenantId !== 'hikari-terapias'){ main.innerHTML = '<div class="card">Área privada.</div>'; return; }
  const base = ['tenants', tenantId, 'baralhoZen'];
  const D = { cartas: null, fotos: {} };
  main.innerHTML = '<div class="card">A abrir os baralhos…</div>';
  try {
    (await fs.getDocs(fs.collection(db, ...base))).forEach(x => { if (x.id === 'cartas') D.cartas = x.data().cartas; else if (x.id.startsWith('foto_')) D.fotos[x.id.slice(5)] = x.data().img; });
  } catch (err){ main.innerHTML = `<div class="card">Não consegui abrir o baralho (${e(err.code || err.message)}).</div>`; return; }
  const S = { so: ctx.so || '', aba:'leitura', paciente:'', nome:'', tema:'geral', baralho: ctx.so || 'sugerir', tiragem:'tres', pergunta:'', modo:'escolher', escolhidas:{}, res:null, obs:'', hist:null, limpeza:'omitir', nomes:true, pack:'', quem:'', gravado:'', cruzar:false };
  const $ = id => main.querySelector('#' + id);
  const chip = (on, txt, attr) => `<button type="button" ${attr} class="${on ? 'primary' : 'ghost'}" style="width:auto;padding:8px 12px;margin:3px;">${txt}</button>`;
  const qual = () => { const q = S.baralho === 'sugerir' ? SUGESTAO[S.tema] : S.baralho; return D.cartas ? q : 'normal'; };
  const listas = () => qual() === 'ambos' ? ['normal','zen'] : [qual()];
  const normais = () => Object.keys(NAIPE_N).flatMap(n => Object.keys(ctx.normal.SIGNIF[n] || {}).map(v => ({ id:`${n}:${v}`, naipe:n, v })));
  const nomeN = id => { const [n, v] = id.split(':'); const r = { A:'Ás', J:'Valete', Q:'Dama', K:'Rei' }[v] || v; return `${r} de ${NAIPE_N[n].slice(2)}`; };
  const nomeCarta = (b, id) => b === 'normal' ? nomeN(id) : (z => z ? z.nome : '?')(D.cartas.find(c => c.id === id));
  const tiragem = () => TIRAGENS.find(t => t.id === S.tiragem);

  function corpoCarta(b, id, forcado){
    if (b === 'normal'){
      const [n, v] = id.split(':'), r = (ctx.normal.RICO[n] || {})[v] || [];
      return { titulo: nomeN(id), naipe:n, linhas:[['O que quer dizer', ctx.normal.SIGNIF[n][v]], ['Para onde vai', r[1]], ['Conselho', r[2]]].filter(x => x[1]),
        cliente: (forcado === 'conselho' || (!forcado && S.tema === 'conselho')) ? (r[2] || ctx.normal.SIGNIF[n][v]) : (!forcado && S.tema === 'futuro' ? (r[1] || ctx.normal.SIGNIF[n][v]) : ctx.normal.SIGNIF[n][v]), conselho: r[2] };
    }
    const c = D.cartas.find(x => x.id === id), campo = forcado || TEMAS.find(t => t[0] === S.tema)[2];
    const linhas = [['O que quer dizer', c.essencia]]; if (campo !== 'essencia') linhas.push([campo === 'conselho' ? 'Conselho' : 'Neste tema', c[campo]]); if (campo !== 'conselho') linhas.push(['Conselho', c.conselho]);
    return { titulo: c.nome, en: c.en, numero: c.numero, naipe: c.naipe, foto: D.fotos[c.id], linhas, cliente: c[campo], conselho: c.conselho, tom: c.tom };
  }
  function tomDe(b, id){
    if (b === 'zen') return D.cartas.find(c => c.id === id).tom;
    const [n, v] = id.split(':');
    if (ctx.normal.FECHADO.includes(id)) return 'n';
    return ctx.normal.ABERTO.includes(id) || (n === 'ouros' && ['9','10','J','Q','K'].includes(v)) ? 's' : 't';
  }
  function veredicto(res){
    const t = res.flatMap(r => r.cartas.map(c => tomDe(c.b, c.id)));
    const s = t.filter(x => x === 's').length, n = t.filter(x => x === 'n').length;
    if (s > n) return S.tiragem === 'simnao' ? '✅ Sim' : '🟢 Caminho aberto';
    if (n > s) return S.tiragem === 'simnao' ? '❌ Não (por agora)' : '🔴 Caminho difícil, por agora';
    return S.tiragem === 'simnao' ? '🤔 Talvez: ainda não está definido' : '🟡 A meio: depende das escolhas';
  }

  async function tirar(){
    Object.assign(S, { pack:'', quem:'', gravado:'' });
    const pos = tiragem().pos, res = pos.map(p => ({ pos:p, cartas:[] }));
    for (const b of listas()){
      let ids;
      if (S.modo === 'app'){
        const monte = (b === 'normal' ? normais() : D.cartas).map(c => c.id);
        for (let i = monte.length - 1; i > 0; i--){ const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [monte[i], monte[j]] = [monte[j], monte[i]]; }
        ids = monte.slice(0, pos.length);
      } else {
        ids = pos.map((_, i) => S.escolhidas[b + i] || '');
        if (ids.some(x => !x)) return toast('Falta escolher alguma carta.', true);
        if (new Set(ids).size < ids.length) return toast('Há uma carta repetida.', true);
      }
      ids.forEach((id, i) => res[i].cartas.push({ b, id }));
    }
    S.res = res; await lerHistorico(); S.limpeza = sugestaoLimpeza(comparar()); desenhar(); window.scrollTo(0, 0);
  }

  // ── Resumo das cartas, comparação com o anterior e sugestão sobre nova limpeza ──
  const AREA_NOME = { sentir:'Como se sente', bloqueio:'Bloqueios', energia:'Energia à volta', amor:'Amor', familia:'Família', trabalho:'Trabalho', dinheiro:'Dinheiro', saude:'Saúde e bem-estar', caminhos:'Caminhos', tendencia:'Para onde caminha', conselho:'Conselho', futuro:'O que vem aí', simnao:'A pergunta', geral:'No geral' };
  const AREA_CHAKRAS = { sentir:['Coração','Terceiro Olho'], amor:['Coração','Sacro'], familia:['Coração','Garganta'], trabalho:['Plexo Solar'], dinheiro:['Raiz'], saude:['Raiz','Sacro'] };
  const RUMO = { maior:'saíram cartas de peso, o que mostra uma fase importante', fogo:'pede-se ação e vontade', paus:'pede-se ação e vontade', agua:'o centro está nos sentimentos e nas relações', copas:'o centro está nos sentimentos e nas relações', nuvens:'há muito peso de pensamentos e preocupações', espadas:'há muito peso de pensamentos e preocupações', arcoiris:'o foco está na vida prática e material', ouros:'o foco está na vida prática e material' };
  const PONTOS = { s:2, t:1, n:0 };
  const nomeArea = k => AREA_NOME[k] || NOMES_ITEM[k] || k;
  const nivel = v => v >= 1.5 ? 'ok' : (v >= 0.75 ? 'de' : 'bl');
  const media = cs => cs.reduce((a, c) => a + PONTOS[tomDe(c.b, c.id)], 0) / cs.length;
  const dia = r => { const g = r && r.generatedAt; const d = g && g.toDate ? g.toDate() : (g && g.seconds ? new Date(g.seconds * 1000) : null); return d ? d.toLocaleDateString('pt-PT') : ''; };
  const quando = r => { const g = r.generatedAt; return g && g.toMillis ? g.toMillis() : (g && g.seconds ? g.seconds * 1000 : 0); };
  const aval = () => S.res && S.tiragem === 'tri-aval';
  const posDe = k => tiragem().itens.findIndex(x => x.k === k);
  const cartasDe = k => S.res[posDe(k)].cartas;
  const aparece = k => nivel(media(cartasDe(k))) === 'bl';
  const permissao = () => ({ ok:'sim', de:'esperar', bl:'nao' })[nivel(media(S.res[posDe('perm')].cartas))];
  // qual das 40: a carta pesada dessa família decide
  function energiaDe(k){
    const fam = k.slice(3), nums = Object.keys(ENERGIAS40).filter(n => ENERGIAS40[n][3] === fam);
    const semente = cartasDe(k).map(c => c.id).join('+').split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
    const n = nums[semente % nums.length];
    return { n, ecra: ENERGIAS40[n][0], nome: ENERGIAS40[n][1], exemplo: ENERGIAS40[n][2] };
  }
  const detetadas = () => PESQUISA.filter(x => aparece(x[0])).map(x => ({ ...energiaDe(x[0]), k:x[0], iv:x[2] }));
  function intervencoes(){
    const A = areasAgora(), sug = new Set(detetadas().map(x => x.iv));
    if (Object.keys(A).some(k => k.startsWith('chk:') && nivel(A[k]) === 'bl')) sug.add('chakras');
    if (Object.keys(A).some(k => k.startsWith('corpo:') && nivel(A[k]) === 'bl')) sug.add('aura');
    if (Object.keys(A).some(k => (k.startsWith('en:') || GRUPOS.caminhos.itens.some(x => x[0] === k)) && nivel(A[k]) === 'bl')) sug.add('limpeza');
    return Object.keys(INTERV).filter(k => sug.has(k));
  }
  // consultas já pagas, a partir dos pacotes da ficha (o terapeuta pode corrigir)
  function consultas(){
    const pk = (ficha() || {}).packages || [], faltam = pk.reduce((a, p) => a + Math.max(0, (p.totalSessions || 0) - (p.usedSessions || 0)), 0);
    return { faltam, estado: S.pack || (faltam ? 'pagas' : (pk.length ? 'terminado' : 'sem')) };
  }
  // o que os dados das cartas significam no formato da triagem com o pêndulo
  function dadosTriagem(){
    const A = areasAgora(), est = v => ['bloqueado','desarmonia','ok'][['bl','de','ok'].indexOf(nivel(v))];
    const corpos = {}; GRUPOS.aura.itens.forEach(([k]) => { const n = nivel(A[k]); if (n !== 'ok') corpos[k.slice(6)] = n === 'bl' ? 2 : 1; });
    return { causas: detetadas().map(x => Number(x.n)), chakras: GRUPOS.chakras.itens.map(([k]) => ({ nome: k.slice(4), estado: est(A[k]) })), abertura: ['ok','de','bl'].indexOf(nivel(A.caminhos)), corpos };
  }
  const etiquetas = () => ctx.protocolo(dadosTriagem(), (S.hist || {}).todos || []);
  function plano(){
    const iv = intervencoes(), c = consultas(), perm = permissao(), n1 = c.faltam === 1 ? '1 consulta paga' : c.faltam + ' consultas pagas';
    if (!iv.length) return [{ titulo:'🛠️ É preciso fazer alguma coisa?', linhas:['Não. Neste momento não é necessário fazer nada.'].concat(c.estado === 'pagas' && c.faltam ? [`Tem ainda ${n1}: podemos usar para manutenção, se quiser, ou ficam guardadas.`] : c.estado === 'terminado' ? ['As consultas combinadas já terminaram e não vejo necessidade de continuar.'] : []) }];
    const A = areasAgora(), det = detetadas(), mau = g => GRUPOS[g].itens.map(x => x[0]).filter(k => A[k] != null && nivel(A[k]) !== 'ok').map(k => k === 'caminhos' ? 'no geral' : nomeArea(k).replace(/^Chakra /, ''));
    const limpar = [];
    if (det.length) limpar.push('• Limpar: ' + det.map(x => x.nome.toLowerCase()).join(', ') + '.');
    if (mau('energias').length) limpar.push('• Repor a energia: ' + mau('energias').join(', ').toLowerCase() + '.');
    if (mau('chakras').length) limpar.push('• Desbloquear e equilibrar os chakras: ' + mau('chakras').join(', ') + '.');
    if (mau('aura').length) limpar.push('• Limpar e harmonizar a aura: ' + mau('aura').join(', ').toLowerCase() + '.');
    if (mau('caminhos').length) limpar.push('• Abrir os caminhos: ' + mau('caminhos').join(', ').toLowerCase() + '.');
    if (perm !== 'sim') return [{ titulo:'🙏 Permissão', linhas:[PERM[perm]] }, { titulo:'🧹 O que é aconselhável limpar', linhas: limpar }];
    const et = etiquetas().map(x => x.pt);
    const out = [{ titulo:'🙏 Permissão', linhas:[PERM.sim] },
      { titulo:'🧹 O que vai ser limpo', linhas: limpar.concat('A limpeza é feita com pêndulo e etiquetas de cura, acompanhada de salmos e orações.') }];
    if (et.length) out.push({ titulo:'🌿 Protocolo', linhas:[[...new Set(et)].join(' · ') + '.'] });
    out.push({ titulo:'📅 Próximos passos', linhas: c.estado === 'pagas' ? [`Está incluído: tem ainda ${c.faltam ? n1 : 'consultas pagas'}. É o que vou fazer nas próximas.`]
      : [(c.estado === 'terminado' ? 'As consultas combinadas já terminaram. ' : '') + 'Para tratar disto aconselho uma nova consulta. Quer avançar? A decisão é sua.'] });
    return out;
  }
  function htmlPlano(){
    if (!aval()) return '';
    const c = consultas(), precisa = intervencoes().length > 0, et = precisa && permissao() === 'sim' ? etiquetas() : [];
    return `<div class="card" style="border:2px solid var(--primary);"><h3>🌿 Plano de tratamento</h3><p style="margin:0 0 4px;"><b>Consultas deste paciente</b></p><div>${[['pagas', c.faltam ? 'Pagas (faltam ' + c.faltam + ')' : 'Pagas'],['terminado','Já terminaram'],['sem','Nova consulta']].map(x => chip(c.estado === x[0], x[1], `data-pack="${x[0]}"`)).join('')}</div>
      ${et.length ? `<p style="margin:12px 0 4px;"><b>Etiquetas escolhidas (${et.length})</b></p>${et.map(x => `<p style="margin:3px 0;">🏷️ ${x.codigo ? '<b>' + e(x.codigo) + '</b> · ' : ''}${e(x.pt)}</p>`).join('')}` : '<p style="margin:12px 0 0;"><b>' + (precisa ? 'Ainda não há permissão para avançar.' : 'Não é necessário fazer nada.') + '</b></p>'}
      <label style="margin-top:12px;">Vai enviar a outra pessoa? (ex.: a mãe)</label><input id="bzQuem" placeholder="Deixe vazio se for o próprio" value="${e(S.quem)}">
      ${S.gravado && et.length ? `<button type="button" class="primary" id="bzAvancar" style="width:100%;margin-top:10px;padding:13px;">🌿 A pessoa quer avançar: fazer o tratamento</button>` : (et.length ? '<p class="muted">Guarde na ficha para poder avançar depois para o tratamento.</p>' : '')}</div>`;
  }
  function relatorioPesquisa(){
    if (!aval()) return [];
    const A = areasAgora(), paras = [], det = detetadas();
    const sem = det.map(x => x.n).join('') + S.nome, v = [...sem].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
    const maus = ks => ks.filter(k => A[k] != null && nivel(A[k]) !== 'ok').sort((a, b) => A[a] - A[b]);
    const grau = (k, bl, de) => nivel(A[k]) === 'bl' ? bl : de;
    const en = maus(GRUPOS.energias.itens.map(x => x[0])), chk = maus(GRUPOS.chakras.itens.map(x => x[0])), corpo = maus(GRUPOS.aura.itens.map(x => x[0])), cam = maus(GRUPOS.caminhos.itens.map(x => x[0]));
    const junta = (titulo, linhas) => { if (linhas.length) paras.push({ titulo, linhas }); };
    junta('🔎 Energias detetadas', det.map(x => '• ' + x.nome + ': ' + x.exemplo + '.'));
    junta('⚡ A sua energia', en.map(k => '• ' + nomeArea(k) + ': ' + grau(k, 'em baixo', 'a oscilar')));
    junta('🌀 Chakras', chk.map(k => '• ' + nomeArea(k).replace(/^Chakra /, '') + ': ' + grau(k, 'bloqueado', 'em desarmonia')));
    junta('🧬 Camadas da aura', corpo.map(k => '• ' + nomeArea(k) + ': ' + grau(k, 'bloqueado', 'em desarmonia')));
    junta('🛤️ Caminhos', cam.map(k => '• ' + (k === 'caminhos' ? 'No geral' : nomeArea(k)) + ': ' + grau(k, 'fechado', 'ainda a abrir')));
    const sente = [...en, ...chk, ...corpo, ...cam].sort((a, b) => A[a] - A[b]).filter(k => EXEMPLOS[k]).slice(0, 5);
    junta('💬 Como pode andar a sentir-se', sente.map((k, i) => { const t = EXEMPLOS[k][(v + i) % 2]; return '• ' + t.charAt(0).toUpperCase() + t.slice(1) + '.'; }));
    if (!paras.length && !intervencoes().length) return [{ titulo:'✅ Resultado', linhas:['Não foi detetada nenhuma energia, bloqueio ou caminho fechado.'] }, ...plano()];
    paras.push(...plano());
    return paras;
  }
  function areasAgora(){
    const A = {}, t = tiragem();
    if (t.tri) t.itens.forEach((x, i) => { if (x.k === 'conselho' || x.k === 'perm') return; A[x.k] = x.g === 'baixa' ? (aparece(x.k) ? 0 : 2) : media(S.res[i].cartas); });
    else if (S.tema !== 'geral' && S.tema !== 'conselho') A[S.tema] = media(S.res.flatMap(r => r.cartas));
    A.geral = media(S.res.flatMap(r => r.cartas));
    return A;
  }
  async function lerHistorico(){
    const p = ficha(); S.hist = null; if (!p) return;
    try {
      const l = (await ctx.historico(p.id)).sort((a, b) => quando(b) - quando(a));
      const tri = l.filter(r => r.protocolName === 'Triagem de Baixa Vibração' && (r.chakras || r.aberturaCaminhos));
      const leituras = l.filter(r => r.dados && r.dados.baralho && r.dados.areas);
      S.hist = { todos: l, leituras, leitura: leituras[0] || null, limpeza: tri.find(r => (r.etiquetasAplicadas || []).length) || tri[0] || null };
    } catch (err){ console.warn(err); toast('Não consegui ler as consultas anteriores.', true); }
  }
  function comparar(){
    const agora = areasAgora(), out = [], h = S.hist || {};
    const junta = (titulo, antes) => {
      const linhas = Object.keys(agora).filter(k => antes[k] != null).map(k => ({ k, antes: antes[k], agora: agora[k] }));
      if (linhas.length) out.push({ titulo, linhas });
    };
    // cada ponto compara com a leitura mais recente onde foi visto
    const antigas = {}; (h.leituras || []).slice().reverse().forEach(r => Object.assign(antigas, r.dados.areas));
    if (h.leitura) junta(`Desde a última leitura (${dia(h.leitura)})`, antigas);
    if (h.limpeza){
      const t = h.limpeza, antes = {};
      Object.entries(AREA_CHAKRAS).forEach(([k, nomes]) => {
        const c = (t.chakras || []).filter(x => nomes.includes(x.nome) && x.estado !== 'np');
        if (c.length) antes[k] = c.some(x => x.estado === 'bloqueado') ? 0 : (c.some(x => x.estado === 'desarmonia') ? 1 : 2);
      });
      (t.chakras || []).forEach(x => { if (x.estado !== 'np') antes['chk:' + x.nome] = x.estado === 'bloqueado' ? 0 : (x.estado === 'desarmonia' ? 1 : 2); });
      if (t.corposPesquisa && Object.keys(t.corposPesquisa).length) GRUPOS.aura.itens.forEach(([k]) => { const v = t.corposPesquisa[k.slice(6)] || 0; antes[k] = v >= 2 ? 0 : (v === 1 ? 1 : 2); });
      if (t.aberturaCaminhos) antes.caminhos = t.aberturaCaminhos === 'Aberto' ? 2 : (t.aberturaCaminhos === 'Parcialmente Aberto' ? 1 : 0);
      junta(`Desde a última ${(t.etiquetasAplicadas || []).length ? 'limpeza' : 'consulta'} (${dia(t)})`, antes);
    }
    return out;
  }
  const mudanca = l => { const a = ['bl','de','ok'].indexOf(nivel(l.antes)), b = ['bl','de','ok'].indexOf(nivel(l.agora)); return b > a ? 'melhor' : (b < a ? 'pior' : 'igual'); };
  function sugestaoLimpeza(comp){
    const A = areasAgora(), ks = Object.keys(A).filter(k => k !== 'geral');
    const pesadas = ks.filter(k => nivel(A[k]) === 'bl').length, piorou = new Set(comp.flatMap(c => c.linhas.filter(l => l.k !== 'geral' && mudanca(l) === 'pior').map(l => l.k))).size;
    const fechado = A.caminhos != null && nivel(A.caminhos) === 'bl';
    if (!tiragem().tri && !comp.length) return nivel(A.geral) === 'bl' ? 'confirmar' : 'nao';
    const parte = ks.length ? pesadas / ks.length : 0;
    if ((tiragem().tri && parte >= 0.45) || (fechado && piorou >= 2)) return 'sim';
    if ((tiragem().tri && parte >= 0.25) || piorou >= 2 || fechado || (!ks.length && nivel(A.geral) === 'bl')) return 'confirmar';
    return 'nao';
  }
  const LIMPEZA = { sim:'Pelo que vejo, aconselho mais uma consulta de limpeza, para cuidar do que ainda está pesado.', confirmar:'Há pontos que quero confirmar consigo antes de decidirmos se é preciso mais uma limpeza.', nao:'Neste momento não vejo necessidade de uma nova limpeza. Continue a cuidar de si e, se algo mudar, falamos.' };
  function textoMudancas(c){
    const de = q => c.linhas.filter(l => l.k !== 'geral' && mudanca(l) === q).map(l => nomeArea(l.k).toLowerCase());
    const manteve = c.linhas.filter(l => l.k !== 'geral' && mudanca(l) === 'igual' && nivel(l.agora) !== 'ok').map(l => nomeArea(l.k).toLowerCase());
    const g = c.linhas.find(l => l.k === 'geral');
    return [ de('melhor').length ? '🌱 Melhorou: ' + de('melhor').join(', ') + '.' : '', manteve.length ? '🟡 Ainda a cuidar: ' + manteve.join(', ') + '.' : '', de('pior').length ? '🔎 Pede mais atenção do que antes: ' + de('pior').join(', ') + '.' : '',
      g ? ({ melhor:'No geral, está melhor do que estava.', pior:'No geral, está um momento mais exigente do que o anterior.', igual:'No geral, mantém-se parecido.' })[mudanca(g)] : '' ].filter(Boolean);
  }
  function resumo(comNomes){
    const itens = tiragem().itens || [];
    const todas = S.res.flatMap((r, i) => r.cartas.map(c => ({ ...c, item: itens[i] || {}, pos: r.pos, x: corpoCarta(c.b, c.id), tom: tomDe(c.b, c.id) })));
    const n = t => todas.filter(c => c.tom === t).length;
    const conta = {}; todas.forEach(c => conta[c.x.naipe] = (conta[c.x.naipe] || 0) + 1);
    const forte = Object.keys(conta).sort((a, b) => conta[b] - conta[a])[0];
    // na posição «Conselho» lê-se o conselho da carta, não a descrição
    const curto = c => { const [n, v] = c.id.split(':'), aconselha = c.pos === 'Conselho'; return c.b === 'zen' ? D.cartas.find(z => z.id === c.id)[aconselha ? 'conselho' : 'essencia'] : ((aconselha && ((ctx.normal.RICO[n] || {})[v] || [])[2]) || ctx.normal.SIGNIF[n][v]); };
    const lista = todas.map(c => { const t = String(curto(c)).replace(/\.$/, ''); if (c.item.g === 'baixa') return `🔎 ${c.pos}${comNomes ? ' — ' + c.x.titulo : ''}: ${aparece(c.item.k) ? 'aparece (' + energiaDe(c.item.k).nome.toLowerCase() + ')' : 'não aparece'}.`;
      if (c.item.g === 'perm') return `🙏 ${c.pos}${comNomes ? ' — ' + c.x.titulo : ''}.`;
      return `${c.tom === 's' ? '🟢' : (c.tom === 't' ? '🟡' : '🔴')} ${c.pos}${comNomes ? ' — ' + c.x.titulo : ''}: ${t.charAt(0).toLowerCase() + t.slice(1)}.`; });
    const sintese = `Ao todo ${todas.length === 1 ? 'saiu 1 carta' : 'saíram ' + todas.length + ' cartas'}: ${n('s')} favoráveis, ${n('t')} em movimento e ${n('n')} que pedem atenção.` + (todas.length > 2 && conta[forte] > 1 ? ` No conjunto, ${RUMO[forte]}.` : '') +
      (n('s') > n('n') ? ' O balanço é positivo.' : (n('n') > n('s') ? ' É uma fase que pede cuidado e paciência, e que se pode trabalhar.' : ' Há um equilíbrio entre o que ajuda e o que ainda pesa.'));
    return { lista, sintese };
  }

  // Resumo corrido, na linguagem da pessoa: o que sente, como estava, como está e o que fazer
  function retrato(){
    const A = areasAgora(), comp = S.cruzar ? comparar() : [], primeiro = (S.nome.trim() || 'Paciente').split(/\s+/)[0];
    const sem = [...S.res.flatMap(r => r.cartas.map(c => c.id)).join('') + S.nome].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
    const ex = (k, v, i) => { const x = EXEMPLOS[k]; return x ? (nivel(v) === 'ok' ? x[2] : x[(sem + i) % 2]) : ''; };
    const Ma = t => t.charAt(0).toUpperCase() + t.slice(1);
    let ks = Object.keys(A).filter(k => k !== 'geral' && EXEMPLOS[k]); if (!ks.length) ks = ['geral'];
    const pesa = ks.filter(k => nivel(A[k]) !== 'ok').sort((a, b) => A[a] - A[b]).slice(0, 5);
    const bem = ks.filter(k => nivel(A[k]) === 'ok').slice(0, 3);
    const paras = [];
    const bloco = (titulo, linhas) => { if (linhas.length) paras.push({ titulo, linhas }); };
    bloco('💬 Veja se se reconhece', pesa.length ? [`${primeiro}, pelo que vi, é possível que ultimamente se passe isto consigo:`, ...pesa.map((k, i) => (nivel(A[k]) === 'bl' ? '• ' : '• Por vezes, ') + (nivel(A[k]) === 'bl' ? Ma(ex(k, A[k], i)) : ex(k, A[k], i)) + '.')]
      : [`${primeiro}, pelo que vi, está numa fase mais serena: ${ex('geral', 2, 0)}.`]);
    bloco('✨ O que já está bem', bem.map((k, i) => '• ' + Ma(ex(k, A[k], i)) + '.'));
    // como estava e como está (comparação com a limpeza, se houver; senão com a última leitura)
    const c = comp[comp.length - 1];
    if (c){
      const de = q => c.linhas.filter(l => l.k !== 'geral' && EXEMPLOS[l.k] && mudanca(l) === q).slice(0, 3);
      const linhas = [
        ...de('melhor').map((l, i) => `🌱 ${nomeArea(l.k)}: da última vez via-se isto: «${Ma(ex(l.k, l.antes, i))}». Hoje ${nivel(l.agora) === 'ok' ? ex(l.k, l.agora, i) : 'já há sinais de melhoria, embora ainda não esteja resolvido'}.`),
        ...de('igual').filter(l => nivel(l.agora) !== 'ok').map(l => `🟡 ${nomeArea(l.k)}: mantém-se como estava e ainda precisa de cuidado.`),
        ...de('pior').map((l, i) => `🔎 ${nomeArea(l.k)}: pesa mais do que antes. Pode notar que ${ex(l.k, l.agora, i)}.`)];
      const g = c.linhas.find(l => l.k === 'geral');
      if (g) linhas.push({ melhor:'No conjunto, está melhor do que estava. O que fez valeu a pena.', pior:'No conjunto, este momento está mais pesado do que o anterior. Não é voltar ao zero: é sinal de que há coisas a cuidar.', igual:'No conjunto, está parecido com a última vez.' }[mudanca(g)]);
      bloco('🔁 Como estava e como está', linhas);
    } else if (S.cruzar) bloco('🔁 Como estava e como está', ['Ainda não tenho uma consulta anterior para comparar. Na próxima, mostro-lhe o que mudou.']);
    if (!aval() && LIMPEZA[S.limpeza]) bloco('🕊️ Precisa de nova limpeza?', [LIMPEZA[S.limpeza] + (S.limpeza !== 'nao' && pesa.some(k => !['sentir','mo:vive','tendencia','mo:ajuda','geral'].includes(k)) ? ' O que mais pede atenção: ' + pesa.filter(k => !['sentir','mo:vive','tendencia','mo:ajuda','geral'].includes(k)).slice(0, 3).map(k => nomeArea(k).toLowerCase()).join(', ') + '.' : '')]);
    bloco('🤍 E agora diga-me', ['Qual destas frases é mais a sua? Responda-me com sinceridade, mesmo que alguma não lhe diga nada: ajuda-me a cuidar melhor de si.']);
    return paras;
  }

  function modeloAval(){
    const nome = S.nome.trim() || 'Paciente', primeiro = nome.split(/\s+/)[0], blocos = [];
    const t = (titulo, paras) => blocos.push({ tipo:'texto', titulo, paras });
    if (S.quem.trim()) t('✉️ Para ' + S.quem.trim(), [`Este relatório é sobre ${nome}. Onde se lê «si», refere-se a ${primeiro}.`]);
    relatorioPesquisa().forEach(p => t(p.titulo, p.linhas));
    if (S.cruzar) comparar().slice(-1).forEach(c => { const l = textoMudancas(c); if (l.length) t('🔁 ' + c.titulo, l); });
    if (S.obs.trim()) t('✍️ O que quero acrescentar', [S.obs.trim()]);
    t('🌱 A sua parte também conta', ['O resultado depende também das escolhas que fizer e da constância com que cuidar de si.']);
    return { titulo:`Relatório de ${nome}`, nome:'', data: new Date().toLocaleDateString('pt-PT'), blocos, assinatura: ctx.assinatura, semAutonomia: true };
  }
  function modelo(){
    if (aval()) return modeloAval();
    const nome = S.nome.trim() || 'Paciente', primeiro = nome.split(/\s+/)[0];
    const tema = TEMAS.find(t => t[0] === S.tema)[1].replace(/^\S+\s/, '').toLowerCase();
    const frase = t => String(t || '').replace(/\.$/, '') + '.';
    const blocos = [{ tipo:'texto', titulo:'💛 Para começar', paras:[`${primeiro}, olhei com calma para a sua situação${S.tema === 'geral' ? '' : ', com atenção a este assunto: ' + tema}. ${S.pergunta ? 'A pergunta era: «' + S.pergunta.trim() + '». ' : ''}Deixo aqui o que senti.`] }];
    if (S.tiragem === 'simnao' || S.tiragem === 'caminhos') blocos.push({ tipo:'texto', titulo: S.tiragem === 'simnao' ? 'Resposta' : 'Os seus caminhos', paras:[veredicto(S.res)] });
    const T = tiragem();
    if (T.tri) T.grupos.filter(g => g !== 'baixa' && g !== 'perm').forEach(g => {
      const G = GRUPOS[g], itens = T.itens.map((x, i) => ({ ...x, r:S.res[i] })).filter(x => x.g === g);
      const linhas = itens.filter(x => x.k !== 'conselho');
      blocos.push({ tipo:'quadro', titulo: G.ic + ' ' + G.nome, colunas:['Agora'], rotulos: G.rot, semTotais: true, linhas: linhas.map(x => ({ nome: x.pos, estados:[nivel(media(x.r.cartas))] })) });
      const fala = itens.filter(x => x.k === 'conselho' || g === 'momento' || nivel(media(x.r.cartas)) === 'bl');
      if (fala.length) blocos.push({ tipo:'texto', titulo: g === 'momento' ? 'O que se vive' : 'O que pode estar por trás', paras: fala.map(x => x.pos + ': ' + x.r.cartas.map(c => { const t = frase(corpoCarta(c.b, c.id, x.campo).cliente); return t.charAt(0).toLowerCase() + t.slice(1); }).join(' ')) });
    });
    else S.res.forEach((r, i) => blocos.push({ tipo:'texto', titulo: S.tiragem === 'uma' || S.tiragem === 'simnao' ? '🌿 O que se vê' : r.pos.replace('o paciente', primeiro),
      paras: r.cartas.map((c, k) => { const t = frase(corpoCarta(c.b, c.id, (tiragem().campos || [])[i]).cliente); return (r.cartas.length > 1 ? (k ? 'Por dentro, e a forma de lidar com isto: ' : 'O que se passa: ') : '') + (r.cartas.length > 1 ? t.charAt(0).toLowerCase() : t.charAt(0).toUpperCase()) + t.slice(1); }) }));
    const cons = corpoCarta(S.res[S.res.length - 1].cartas.slice(-1)[0].b, S.res[S.res.length - 1].cartas.slice(-1)[0].id).conselho;
    if (cons && !T.tri) blocos.push({ tipo:'texto', titulo:'🧭 O meu conselho', paras:[frase(cons.charAt(0).toUpperCase() + cons.slice(1))] });
    if (S.obs.trim()) blocos.push({ tipo:'texto', titulo:'✍️ O que quero acrescentar', paras:[S.obs.trim()] });
    const comp = S.cruzar ? comparar() : [], ROT = { ok:'Favorável', de:'A definir', bl:'Pede atenção' };
    comp.forEach(c => {
      blocos.push({ tipo:'quadro', titulo:'📊 ' + c.titulo, colunas:['Antes','Agora'], rotulos: ROT, semTotais: true, linhas: c.linhas.map(l => ({ nome: nomeArea(l.k), estados:[nivel(l.antes), nivel(l.agora)] })) });
      const t = textoMudancas(c); if (t.length) blocos.push({ tipo:'texto', titulo:'O que mudou', paras: t });
    });
    const passadas = ((S.cruzar && S.hist || {}).leituras || []).filter(x => x.dados.areas.geral != null).slice(0, 5).reverse();
    if (passadas.length) blocos.push({ tipo:'barras', titulo:'📈 A sua evolução', itens: passadas.map(x => ({ data: dia(x), v: x.dados.areas.geral })).concat({ data:'Hoje', v: areasAgora().geral }).map(x => ({ nome: x.data, valor: x.v * 50, texto: ROT[nivel(x.v)] })) });
    const r = resumo(S.nomes);
    blocos.push({ tipo:'texto', titulo:'🃏 Resumo das cartas que saíram', paras:[...r.lista, r.sintese] });
    if (aval() && S.quem.trim()) blocos.push({ tipo:'texto', titulo:'✉️ Para ' + S.quem.trim(), paras:[`Este relatório é sobre ${nome}. Onde se lê «si», refere-se a ${primeiro}.`] });
    relatorioPesquisa().forEach(p => blocos.push({ tipo:'texto', titulo: p.titulo, paras: p.linhas }));
    retrato().forEach(p => blocos.push({ tipo:'texto', titulo: p.titulo, paras: p.linhas }));
    blocos.push({ tipo:'texto', titulo:'🌱 A sua parte também conta', paras:['Uma leitura mostra tendências, não decide por si. O que mudar depende também das escolhas que fizer e da constância com que cuidar de si.'] });
    return { titulo:`Relatório de ${nome}`, nome:'', data: new Date().toLocaleDateString('pt-PT'), blocos, assinatura: ctx.assinatura, semAutonomia: true };
  }

  // pacientes já criados: aparecem em botões por baixo do nome (ignora acentos e maiúsculas)
  const limpa = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const ficha = () => ctx.pacientes.find(p => limpa(p.fullName) === limpa(S.nome));
  function sugerir(aberto){
    const alvo = $('bzSug'); if (!alvo) return;
    if (ficha()){ alvo.innerHTML = '<p class="muted" style="margin:4px 0;">✔ Paciente com ficha: a leitura pode ser guardada.</p>'; return; }
    if (!aberto){ alvo.innerHTML = ''; return; }
    const q = limpa(S.nome), lista = ctx.pacientes.filter(p => p.fullName && limpa(p.fullName).includes(q));
    alvo.innerHTML = lista.slice(0, 8).map(p => `<button type="button" class="ghost" data-pac="${e(p.id)}" style="display:block;width:100%;text-align:left;margin:4px 0;padding:10px;">👤 ${e(p.fullName)}</button>`).join('') +
      (lista.length > 8 ? `<p class="muted">Há mais ${lista.length - 8}: escreva mais letras.</p>` : '') +
      (!lista.length ? '<p class="muted" style="margin:4px 0;">Não há ficha com este nome. Pode fazer a leitura na mesma.</p>' : '');
    alvo.querySelectorAll('[data-pac]').forEach(b => b.onclick = () => { S.nome = ctx.pacientes.find(p => p.id === b.dataset.pac).fullName; $('bzNome').value = S.nome; sugerir(false); });
  }

  function htmlLeitura(){
    const t = tiragem();
    const escolhas = listas().map(b => `<p style="margin:10px 0 4px;"><b>${b === 'normal' ? '🃏 Baralho normal' : '🧘 Baralho Zen'}</b></p>` + t.pos.map((p, i) => `<label>${i + 1}. ${p}</label><select data-carta="${b + i}"><option value="">Que carta saiu?</option>${
      b === 'normal' ? Object.keys(NAIPE_N).map(n => `<optgroup label="${NAIPE_N[n]}">${normais().filter(c => c.naipe === n).map(c => `<option value="${c.id}" ${S.escolhidas[b + i] === c.id ? 'selected' : ''}>${nomeN(c.id)}</option>`).join('')}</optgroup>`).join('')
      : Object.keys(NAIPE).map(n => `<optgroup label="${NAIPE[n][1]}">${D.cartas.filter(c => c.naipe === n).map(c => `<option value="${c.id}" ${S.escolhidas[b + i] === c.id ? 'selected' : ''}>${c.numero} · ${e(c.nome)} (${e(c.en)})</option>`).join('')}</optgroup>`).join('')}</select>`).join('')).join('');
    return `<div class="card" style="border:2px solid var(--primary);"><h3>⚡ Triagem automática</h3><p class="muted">Escreva o nome em baixo e toque no que quer ver.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">${TIRAGENS.filter(x => x.tri).map(x => `<button type="button" class="${x.id === 'tri-aval' ? 'primary' : 'ghost'}" data-auto="${x.id}" style="padding:11px 4px;${x.id === 'tri-aval' ? 'grid-column:1/-1;order:-1;' : (x.id === 'tri-tudo' ? 'grid-column:1/-1;' : '')}">${x.nome}</button>`).join('')}</div></div><div class="card"><label>Paciente</label><input id="bzNome" autocomplete="off" placeholder="🔍 Toque e escreva o nome" value="${e(S.nome)}"><div id="bzSug"></div>
      <label>Cruzar com relatórios anteriores?</label><div>${chip(!S.cruzar, 'Não', 'data-cruzar="0"')}${chip(S.cruzar, 'Sim', 'data-cruzar="1"')}</div>
      <label>Sobre o que é a pergunta?</label><div>${TEMAS.map(x => chip(S.tema === x[0], x[1], `data-tema="${x[0]}"`)).join('')}</div>
      <label>A pergunta (opcional)</label><textarea id="bzPerg" rows="2">${e(S.pergunta)}</textarea></div>
    <div class="card">${S.so ? '' : `<label>Que baralho?</label><div>${[['sugerir','💡 A app sugere'],['normal','🃏 Normal'],['zen','🧘 Zen'],['ambos','✨ Os dois']].map(x => chip(S.baralho === x[0], x[1], `data-bar="${x[0]}"`)).join('')}</div>
      <p class="muted">${S.baralho === 'sugerir' ? 'Sugestão: ' : ''}${PORQUE[qual()]}</p>`}
      <label>Que leitura?</label><div>${TIRAGENS.map(x => chip(S.tiragem === x.id, x.nome, `data-tir="${x.id}"`)).join('')}</div>
      <p class="muted">${t.ajuda} Tire ${t.pos.length} carta${t.pos.length > 1 ? 's' : ''}${listas().length > 1 ? ' de cada baralho' : ''}: ${t.pos.map((p, i) => `${i + 1}. ${p}`).join(' · ')}.</p></div>
    <div class="card"><div>${chip(S.modo === 'escolher', '✋ Tirei do meu baralho', 'data-modo="escolher"')}${chip(S.modo === 'app', '📱 A app tira', 'data-modo="app"')}</div>
      ${S.modo === 'escolher' ? escolhas : '<p class="muted">Concentre-se na pergunta e carregue no botão.</p>'}
      <button type="button" class="primary" id="bzTirar" style="width:100%;margin-top:12px;padding:13px;">🔮 Ver a leitura</button></div>`;
  }
  const cartaHTML = (c, campo) => { const x = corpoCarta(c.b, c.id, campo); const [ic, nn] = c.b === 'zen' ? NAIPE[x.naipe] : ['🃏', NAIPE_N[x.naipe]];
    return `<div style="border:1px solid #e3dcef;border-radius:12px;padding:12px;margin-top:8px;">${x.foto ? `<img src="${x.foto}" alt="" style="display:block;max-width:150px;width:45%;margin:0 auto 8px;border-radius:8px;">` : ''}<b>${ic} ${e(x.titulo)}</b><div class="muted" style="font-size:.8rem;">${x.en ? e(x.numero + ' · ' + x.en) + ' · ' : ''}${nn}</div>${x.linhas.map(l => `<p style="margin:6px 0 0;"><b>${l[0]}:</b> ${e(l[1])}</p>`).join('')}<p class="muted" style="margin:6px 0 0;font-size:.8rem;">${EXPL[x.naipe]}</p></div>`; };
  function htmlExtra(){
    const comp = comparar(), r = resumo(true), cor = { ok:'#2e7d32', de:'#d68910', bl:'#c0392b' }, rot = { ok:'Favorável', de:'A definir', bl:'Atenção' };
    const bola = v => `<span style="color:${cor[nivel(v)]};font-weight:700;">${rot[nivel(v)]}</span>`;
    const P = relatorioPesquisa();
    if (aval()) return `<div class="card"><label>Cruzar com relatórios anteriores?</label><div>${chip(!S.cruzar, 'Não', 'data-cruzar="0"')}${chip(S.cruzar, 'Sim', 'data-cruzar="1"')}</div></div><div class="card"><h3>📝 O que vai no relatório</h3>${P.map(p => `<p style="font-weight:700;margin:12px 0 4px;">${p.titulo}</p>${p.linhas.map(l => `<p style="margin:5px 0;">${e(l)}</p>`).join('')}`).join('')}</div>${htmlPlano()}`;
    return `${P.length ? `<div class="card"><h3>🔎 Avaliação energética</h3>${P.map(p => `<p style="font-weight:700;margin:12px 0 4px;">${p.titulo}</p>${p.linhas.map(l => `<p style="margin:5px 0;">${e(l)}</p>`).join('')}`).join('')}</div>` : ''}${htmlPlano()}<div class="card" style="border:2px solid var(--primary);"><h3>📝 Resumo completo para o paciente</h3>${retrato().map(p => `<p style="font-weight:700;margin:12px 0 4px;">${p.titulo}</p>${p.linhas.map(l => `<p style="margin:5px 0;">${e(l)}</p>`).join('')}`).join('')}</div>
    <div class="card"><h3>🃏 Resumo das cartas</h3>${r.lista.map(x => `<p style="margin:6px 0;">${e(x)}</p>`).join('')}<p style="margin-top:10px;font-weight:700;">${e(r.sintese)}</p>
      <label style="display:flex;gap:8px;align-items:center;font-weight:400;"><input type="checkbox" id="bzNomes" style="width:auto;" ${S.nomes ? 'checked' : ''}> Mostrar os nomes das cartas no relatório</label></div>
    <div class="card"><label>Cruzar com relatórios anteriores?</label><div>${chip(!S.cruzar, 'Não', 'data-cruzar="0"')}${chip(S.cruzar, 'Sim', 'data-cruzar="1"')}</div></div><div class="card" style="${S.cruzar ? '' : 'display:none;'}"><h3>📊 Comparação</h3>${comp.length ? comp.map(c => `<p style="font-weight:700;margin:10px 0 4px;">${e(c.titulo)}</p>${c.linhas.map(l => `<p style="margin:3px 0;">${nomeArea(l.k)}: ${bola(l.antes)} → ${bola(l.agora)}</p>`).join('')}${textoMudancas(c).map(t => `<p class="muted" style="margin:4px 0;">${e(t)}</p>`).join('')}`).join('') : `<p class="muted">${ficha() ? 'Ainda não há consultas anteriores para comparar. Guarde esta leitura na ficha e a próxima já compara.' : 'Escolha um paciente com ficha para comparar com o anterior.'}</p>`}
      <p class="muted" style="font-size:.8rem;">A comparação é uma indicação dada pelas cartas.</p></div>
    <div class="card" style="${aval() ? 'display:none;' : ''}"><h3>🕊️ Precisa de nova limpeza?</h3><p class="muted">A app sugere, mas quem decide é o terapeuta.</p><div>${[['sim','Sim, precisa'],['confirmar','A confirmar'],['nao','Não precisa'],['omitir','Não escrever']].map(x => chip(S.limpeza === x[0], x[1], `data-limp="${x[0]}"`)).join('')}</div></div>`;
  }
  function htmlGrupos(){
    const t = tiragem(), cor = { ok:'#2e7d32', de:'#d68910', bl:'#c0392b' };
    return t.grupos.map(g => `<h4 style="margin:16px 0 4px;">${GRUPOS[g].ic} ${GRUPOS[g].nome}</h4>` + t.itens.map((x, i) => x.g !== g ? '' : (() => {
      const n = x.g === 'baixa' ? (aparece(x.k) ? 'bl' : 'ok') : nivel(media(S.res[i].cartas)); if (x.k === 'conselho') return `<details style="border-left:6px solid #7a5fb0;padding:8px 10px;margin:4px 0;background:#faf9fc;border-radius:6px;"><summary>🧭 Conselho: <b>toque para ler</b></summary>${S.res[i].cartas.map(c => cartaHTML(c, x.campo)).join('')}</details>`;
      return `<details style="border-left:6px solid ${cor[n]};padding:8px 10px;margin:4px 0;background:#faf9fc;border-radius:6px;"><summary>${e(x.pos)}: <b style="color:${cor[n]};">${x.g === 'baixa' ? (n === 'bl' ? 'Aparece: ' + e(energiaDe(x.k).ecra) : 'Não aparece') : GRUPOS[g].rot[n]}</b></summary>${S.res[i].cartas.map(c => cartaHTML(c, x.campo)).join('')}</details>`;
    })()).join('')).join('') + '<p class="muted" style="font-size:.8rem;">Toque numa linha para ver a carta. É uma indicação das cartas.</p>';
  }
  function htmlResultado(){
    return `<div class="card"><h3>Leitura${S.nome ? ' de ' + e(S.nome) : ''}</h3>${['simnao','caminhos'].includes(S.tiragem) ? `<p style="font-size:1.3rem;font-weight:800;">${veredicto(S.res)}</p>` : ''}
      ${tiragem().tri ? htmlGrupos() : S.res.map((r, i) => `<h4 style="margin:14px 0 0;">${i + 1}. ${r.pos}</h4>${r.cartas.map(c => cartaHTML(c, (tiragem().campos || [])[i])).join('')}`).join('')}</div>
    ${htmlExtra()}
    <div class="card"><label>O que quer acrescentar ao relatório (opcional)</label><textarea id="bzObs" rows="3">${e(S.obs)}</textarea>
      <button type="button" class="primary" id="bzVer" style="width:100%;margin-top:8px;">👁️ Ver o relatório do paciente</button>
      <button type="button" class="primary" id="bzGravar" style="width:100%;margin-top:8px;">💾 Guardar na ficha</button>
      <button type="button" class="ghost" id="bzNova" style="width:100%;margin-top:8px;">↺ Nova leitura</button></div>`;
  }
  function htmlCartas(){
    return `<div class="card"><h3>📖 Como ler</h3><p>1. Escolha o tema da pergunta.<br>2. Escolha a leitura: cada posição diz a que responde a carta.<br>3. Baralhe, pense na pergunta e tire as cartas pela ordem.<br>4. Leia cada carta no seu lugar e junte as ideias.</p>${Object.values(EXPL).map(x => `<p class="muted" style="margin:4px 0;">${x}</p>`).join('')}</div>
    <div class="card"><h3>🧘 Cartas Zen e fotografias</h3><p class="muted">Toque numa carta para ler o significado e juntar a fotografia da sua carta.</p>${Object.keys(NAIPE).map(n => `<h4>${NAIPE[n][0]} ${NAIPE[n][1]}</h4>${D.cartas.filter(c => c.naipe === n).map(c => `<details data-det="${c.id}" style="border-bottom:1px solid #eee;padding:8px 0;"><summary>${c.numero} · <b>${e(c.nome)}</b> <span class="muted">${e(c.en)}</span> ${D.fotos[c.id] ? '📷' : ''}</summary><div></div></details>`).join('')}`).join('')}</div>`;
  }
  function detalhe(d){
    const c = D.cartas.find(x => x.id === d.dataset.det), alvo = d.querySelector('div');
    alvo.innerHTML = (D.fotos[c.id] ? `<img src="${D.fotos[c.id]}" alt="" style="display:block;width:60%;margin:8px auto;border-radius:8px;">` : '') +
      [['O que quer dizer','essencia'],['Conselho','conselho'],['Amor','amor'],['Trabalho','trabalho'],['Dinheiro','dinheiro'],['Saúde','saude'],['Família','familia']].map(x => `<p style="margin:6px 0 0;"><b>${x[0]}:</b> ${e(c[x[1]])}</p>`).join('') +
      `<label style="margin-top:8px;">📷 Fotografar esta carta</label><input type="file" accept="image/*">`;
    alvo.querySelector('input').onchange = ev => guardarFoto(c.id, ev.target.files[0], d);
  }
  async function guardarFoto(id, ficheiro, d){
    if (!ficheiro) return;
    try {
      const img = await createImageBitmap(ficheiro), k = Math.min(1, 520 / img.width);
      const cv = document.createElement('canvas'); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      const url = cv.toDataURL('image/jpeg', 0.8);
      await fs.setDoc(fs.doc(db, ...base, 'foto_' + id), { img: url });
      D.fotos[id] = url; detalhe(d); toast('Fotografia guardada.');
    } catch (err){ toast('Não consegui guardar a fotografia (' + (err.code || err.message) + ').', true); }
  }
  async function carregarFicheiro(f){
    try {
      const j = JSON.parse(await f.text());
      if (j.tipo !== 'baralho-zen' || !Array.isArray(j.cartas) || j.cartas.length !== 79) throw new Error('não é o ficheiro do baralho');
      await fs.setDoc(fs.doc(db, ...base, 'cartas'), { versao: j.versao, cartas: j.cartas });
      D.cartas = j.cartas; toast('Baralho Zen carregado.'); desenhar();
    } catch (err){ toast('Não consegui carregar: ' + (err.code || err.message), true); }
  }

  function desenhar(){
    const carregar = `<div class="card" style="border:2px dashed #7a5fb0;"><h3>🧘 Carregar o baralho Zen (só uma vez)</h3><p class="muted">Escolha o ficheiro «baralho-zen-privado.json». Fica guardado apenas na sua conta.</p><input type="file" id="bzFich" accept=".json,application/json"></div>`;
    main.innerHTML = `<h2>${S.so === 'zen' ? '🧘 Osho Zen' : '🎴 Baralhos'}</h2>${D.cartas ? '' : carregar}${D.cartas ? `<div>${chip(S.aba === 'leitura', '🔮 Leitura', 'data-aba="leitura"')}${chip(S.aba === 'cartas', '📖 Cartas e ajuda', 'data-aba="cartas"')}</div>` : ''}${S.aba === 'cartas' && D.cartas ? htmlCartas() : (S.res ? htmlResultado() : (S.so === 'zen' && !D.cartas ? '' : htmlLeitura()))}`;
    const todos = (sel, fn) => main.querySelectorAll(sel).forEach(fn);
    const liga = (attr, fn) => todos(`[data-${attr}]`, b => b.onclick = () => { fn(b.dataset[attr]); desenhar(); });
    liga('aba', v => S.aba = v); liga('tema', v => S.tema = v); liga('bar', v => S.baralho = v); liga('tir', v => { S.tiragem = v; S.escolhidas = {}; }); liga('modo', v => S.modo = v); liga('limp', v => S.limpeza = v);
    todos('[data-cruzar]', b => b.onclick = () => { const y = window.scrollY; S.cruzar = b.dataset.cruzar === '1'; desenhar(); window.scrollTo(0, y); });
    todos('[data-pack]', b => b.onclick = () => { const y = window.scrollY; S.pack = b.dataset.pack; desenhar(); window.scrollTo(0, y); });
    if ($('bzQuem')) $('bzQuem').oninput = ev => S.quem = ev.target.value;
    if ($('bzAvancar')) $('bzAvancar').onclick = () => ctx.avancar(S.gravado, ficha() ? ficha().fullName : S.nome);
    if ($('bzNomes')) $('bzNomes').onchange = ev => S.nomes = ev.target.checked;
    todos('[data-carta]', s => s.onchange = () => S.escolhidas[s.dataset.carta] = s.value);
    todos('[data-det]', d => d.ontoggle = () => { if (d.open) detalhe(d); });
    if ($('bzFich')) $('bzFich').onchange = ev => ev.target.files[0] && carregarFicheiro(ev.target.files[0]);
    if ($('bzNome')){ $('bzNome').oninput = ev => { S.nome = ev.target.value; sugerir(true); }; $('bzNome').onfocus = () => sugerir(true); sugerir(false); }
    if ($('bzPerg')) $('bzPerg').oninput = ev => S.pergunta = ev.target.value;
    if ($('bzObs')) $('bzObs').oninput = ev => S.obs = ev.target.value;
    if ($('bzTirar')) $('bzTirar').onclick = tirar;
    todos('[data-auto]', b => b.onclick = () => {
      if (!S.nome.trim()){ $('bzNome').scrollIntoView({ block:'center' }); $('bzNome').focus(); return toast('Escreva primeiro o nome do paciente.', true); }
      Object.assign(S, { modo:'app', tiragem: b.dataset.auto, tema:'geral', escolhidas:{} }); tirar();
    });
    if ($('bzNova')) $('bzNova').onclick = () => { S.res = null; S.escolhidas = {}; S.obs = ''; S.pergunta = ''; S.hist = null; S.limpeza = 'omitir'; desenhar(); };
    if ($('bzVer')) $('bzVer').onclick = () => { const m = modelo(); ctx.verRelatorio(m); };
    if ($('bzGravar')) $('bzGravar').onclick = async () => {
      const p = ficha();
      if (!p) return toast('Escolha um paciente que já tenha ficha.', true);
      const m = modelo();
      const registo = S.res.map(r => r.pos + ': ' + r.cartas.map(c => nomeCarta(c.b, c.id)).join(' + ')).join('; ');
      const tri = aval() ? { ...dadosTriagem(), etiquetas: permissao() === 'sim' ? intervencoes().length : 0, pedido: S.pergunta.trim() } : null;
      if (await ctx.guardar(p.id, m, registo, { baralho:true, tiragem:S.tiragem, areas: areasAgora(), cartas: registo }, tri)){
        toast('Guardado na ficha.');
        if (tri){ S.gravado = p.id; const y = window.scrollY; desenhar(); window.scrollTo(0, y); }
      }
    };
  }
  desenhar();
}
