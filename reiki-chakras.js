/* Guia dos chakras e protocolos de Reiki para a Sala de Estudo.
   Texto escrito de raiz para a Hikari Fafe Escola de Reiki.
   Tudo é complementar e nunca substitui acompanhamento médico. */

export const AVISO = 'Isto é uma leitura da tradição energética e do Reiki. Não é um diagnóstico nem substitui o acompanhamento médico. Se tens um desconforto físico que persiste, fala sempre com o teu médico.';

export const RESPONSABILIDADE = 'O Reiki ajuda, mas não faz milagres. A mudança acontece quando tu fazes a tua parte: voltar à prática, cuidar das emoções, dormir, comer com atenção, pedir ajuda quando precisas. Sem consistência, o velho padrão tende a voltar. Com constância, o corpo e a vida acompanham.';

export const CHAKRAS = [
  {
    id: 'raiz', n: 1, nome: 'Chakra Raiz', sans: 'Muladhara', cor: '#c0182b', ic: '🔴',
    loc: 'Base da coluna, entre o ânus e os órgãos genitais.',
    glandula: 'Suprarrenais (as glândulas da reação ao stress).',
    orgaos: ['Intestino grosso e reto', 'Ossos, coluna lombar e articulações', 'Pernas e pés', 'Bexiga e sistema de eliminação'],
    tema: 'Segurança, sobrevivência, pertença, dinheiro e casa. É o chão onde assentas a vida.',
    equilibrado: ['Sentes-te seguro e com os pés no chão', 'Confias que vais ter o que precisas', 'Tens energia e rotina estável'],
    falta: ['Medo constante, insegurança e ansiedade pelo futuro', 'Pés frios, cansaço, sensação de não pertencer', 'Dificuldade com dinheiro, casa ou trabalho'],
    excesso: ['Apego ao controlo e ao material', 'Resistência a qualquer mudança', 'Teimosia e medo de perder'],
    emocoes: ['Medo de faltar o essencial', 'Sentir-se desprotegido ou sozinho', 'Culpa por ter ou por querer'],
    eventos: ['Infância com instabilidade ou mudanças bruscas', 'Perda de emprego ou de casa', 'Dificuldades financeiras', 'Doença na família ou mudança de país'],
    sentir: 'Mãos pesadas ou muito quentes pedem ancoragem. Frio costuma indicar medo antigo a soltar-se. Se sentires sono, é o corpo a baixar a guarda.',
    maos: 'Mãos na zona do cóccix e do baixo-ventre, ou uma em cada anca. Podes também tratar os pés.',
    minutos: 5, afirm: 'Estou seguro. Tenho o que preciso. Estou no meu lugar.',
    pergunta: 'Sinto-me inseguro com o futuro, o dinheiro ou a minha casa.'
  },
  {
    id: 'sacral', n: 2, nome: 'Chakra Sacral', sans: 'Svadhisthana', cor: '#ee7a14', ic: '🟠',
    loc: 'Quatro dedos abaixo do umbigo.',
    glandula: 'Gónadas (ovários e testículos).',
    orgaos: ['Órgãos reprodutores', 'Bexiga e rins', 'Zona lombar e ancas', 'Fluidos do corpo'],
    tema: 'Emoções, prazer, criatividade, sexualidade e relações próximas.',
    equilibrado: ['Sentes prazer em viver e em criar', 'Expressas o que sentes sem exagero', 'Relações com carinho e limites saudáveis'],
    falta: ['Frieza emocional, falta de desejo ou de criatividade', 'Dificuldade em sentir prazer', 'Medo de intimidade, culpa'],
    excesso: ['Emoções em montanha-russa', 'Dependências e compulsões (comida, álcool, relações)', 'Procurar prazer constantemente'],
    emocoes: ['Culpa e vergonha', 'Mágoas de relações', 'Emoções que não se puderam expressar'],
    eventos: ['Fim de relações ou traições', 'Abusos de confiança', 'Educação muito rígida sobre prazer e corpo', 'Perdas gestacionais ou luto por um filho'],
    sentir: 'Calor e formigueiro costumam acompanhar emoções a mexer. Vontade de chorar é comum e é libertadora. Pulsar mostra que está a reequilibrar-se.',
    maos: 'Uma mão na barriga baixa, outra nas costas, à mesma altura.',
    minutos: 5, afirm: 'Permito-me sentir. Mereço prazer e doçura. Solto o que já não me pertence.',
    pergunta: 'Tenho emoções que não consigo largar, ou sinto-me sem vontade e sem prazer.'
  },
  {
    id: 'solar', n: 3, nome: 'Plexo Solar', sans: 'Manipura', cor: '#e6b800', ic: '🟡',
    loc: 'Boca do estômago, entre o umbigo e o peito.',
    glandula: 'Pâncreas (e, na tradição, também as suprarrenais).',
    orgaos: ['Estômago', 'Fígado e vesícula biliar', 'Baço e pâncreas', 'Intestino delgado e digestão em geral'],
    tema: 'Força pessoal, autoestima, vontade, decisão e controlo.',
    equilibrado: ['Confias em ti e decides com clareza', 'Dizes "não" sem culpa', 'Tens iniciativa e disciplina'],
    falta: ['Baixa autoestima, dificuldade em decidir', 'Deixar os outros mandar em ti', 'Cansaço e falta de vontade'],
    excesso: ['Controlo, perfeccionismo e irritação', 'Querer ter sempre razão', 'Tensão e acelerar demais'],
    emocoes: ['Raiva engolida', 'Sentir-se humilhado ou desvalorizado', 'Pressão para agradar', 'Medo de falhar'],
    eventos: ['Críticas constantes na infância', 'Bullying ou chefias abusivas', 'Fracassos marcantes', 'Relações onde não tinhas voz'],
    sentir: 'Calor forte aqui é muito comum. Frio ou nó no estômago mostra tensão antiga. Pulsar indica que o corpo está a baixar a guarda.',
    maos: 'Mãos sobrepostas na boca do estômago, com respiração lenta.',
    minutos: 5, afirm: 'Confio em mim. Tenho voz e valor. Escolho com calma.',
    pergunta: 'Duvido muito de mim, ou ando irritado e a querer controlar tudo.'
  },
  {
    id: 'coracao', n: 4, nome: 'Chakra do Coração', sans: 'Anahata', cor: '#1fa34a', ic: '🟢',
    loc: 'Centro do peito.',
    glandula: 'Timo (ligado às defesas do corpo).',
    orgaos: ['Coração e circulação', 'Pulmões e respiração', 'Mamas e costelas', 'Ombros, braços e mãos'],
    tema: 'Amor, perdão, compaixão, relações e ligação a si e aos outros.',
    equilibrado: ['Dás e recebes amor com facilidade', 'Perdoas sem te esqueceres de ti', 'Sentes ligação e gratidão'],
    falta: ['Fechar-se, isolar-se, desconfiar', 'Dificuldade em perdoar ou em receber carinho', 'Sensação de vazio no peito'],
    excesso: ['Dar demais e esquecer-se de si', 'Dependência emocional', 'Ciúme e carência'],
    emocoes: ['Tristeza e saudade', 'Rejeição e abandono', 'Mágoas por perdoar', 'Luto não vivido'],
    eventos: ['Morte de alguém querido', 'Separações e traições', 'Infância com pouco colo', 'Rutura com amigos ou família'],
    sentir: 'Muito calor ou peso no peito é comum e bom sinal de abertura. Vontade de chorar é natural. Frio mostra uma mágoa que quer sair devagar.',
    maos: 'Uma mão no centro do peito e a outra por cima, ou na parte de trás, entre as omoplatas.',
    minutos: 7, afirm: 'Abro o meu coração com segurança. Perdoo e liberto-me. Sou digno de amor.',
    pergunta: 'Sinto o peito apertado, mágoas por resolver ou dificuldade em confiar.'
  },
  {
    id: 'garganta', n: 5, nome: 'Chakra da Garganta', sans: 'Vishuddha', cor: '#2a8fd8', ic: '🔵',
    loc: 'Base do pescoço, na garganta.',
    glandula: 'Tiroide e paratiroides.',
    orgaos: ['Garganta e cordas vocais', 'Pescoço e nuca', 'Boca, dentes e maxilar', 'Ouvidos e ombros (parte de cima)'],
    tema: 'Comunicação, verdade, expressão e capacidade de ouvir.',
    equilibrado: ['Dizes o que pensas com calma', 'Sabes ouvir', 'Voz firme e autêntica'],
    falta: ['Dificuldade em falar, medo de julgamento', 'Engolir palavras e opiniões', 'Timidez extrema'],
    excesso: ['Falar demais, interromper', 'Críticas e fofoca', 'Dificuldade em ouvir'],
    emocoes: ['Coisas por dizer', 'Medo de desiludir', 'Sentir que a opinião não conta', 'Mentiras guardadas'],
    eventos: ['Ser calado ou ridicularizado em criança', 'Ambientes de medo de falar', 'Relações onde não podias discordar', 'Segredos de família'],
    sentir: 'Calor leve ou pulsar é comum. Aperto ou vontade de tossir pode surgir quando há palavras presas. Respira fundo e deixa passar.',
    maos: 'Mãos levemente afastadas da garganta, ou uma na garganta e outra na nuca.',
    minutos: 5, afirm: 'Posso dizer a minha verdade com calma. Sou ouvido. Escuto com respeito.',
    pergunta: 'Fico com coisas por dizer ou sinto a garganta presa quando preciso de falar.'
  },
  {
    id: 'terceiro', n: 6, nome: 'Terceira Visão', sans: 'Ajna', cor: '#4b3bc4', ic: '🟣',
    loc: 'Entre as sobrancelhas, um pouco acima.',
    glandula: 'Hipófise (a glândula que orienta todas as outras).',
    orgaos: ['Olhos e visão', 'Cérebro e sistema nervoso', 'Nariz e seios nasais', 'Ouvidos e cabeça em geral'],
    tema: 'Intuição, clareza mental, imaginação e perceção.',
    equilibrado: ['Pensamento claro e boa intuição', 'Imaginação ativa e sonhos vivos', 'Confias na tua perceção'],
    falta: ['Confusão, dúvida e dificuldade em concentrar', 'Desconfiar da própria intuição', 'Viver só no racional'],
    excesso: ['Pensamentos acelerados, ruminar', 'Perder-se em fantasias ou paranoia', 'Dores de cabeça por tensão mental'],
    emocoes: ['Medo de errar', 'Excesso de análise', 'Cansaço mental', 'Não querer ver uma verdade'],
    eventos: ['Períodos de muita pressão mental', 'Estudo ou trabalho em excesso', 'Mudanças de rumo', 'Desilusões onde ignoraste a intuição'],
    sentir: 'Pressão leve na testa, formigueiro ou cores atrás dos olhos são comuns. Sono e bocejos mostram a mente a descansar.',
    maos: 'Uma mão na testa e a outra na nuca, de olhos fechados.',
    minutos: 5, afirm: 'Vejo com clareza. Confio na minha intuição. A minha mente está calma.',
    pergunta: 'Tenho a mente sempre a girar, ou não confio na minha intuição.'
  },
  {
    id: 'coroa', n: 7, nome: 'Chakra da Coroa', sans: 'Sahasrara', cor: '#7a3fd1', ic: '⚪',
    loc: 'Topo da cabeça.',
    glandula: 'Glândula pineal (ligada ao sono e aos ciclos do dia).',
    orgaos: ['Cérebro e sistema nervoso central', 'Topo da cabeça', 'Ciclo de sono e vigília', 'Sensação de equilíbrio do corpo todo'],
    tema: 'Ligação ao espiritual, sentido de vida, paz interior e confiança.',
    equilibrado: ['Paz interior e sentido na vida', 'Gratidão e abertura', 'Boa ligação entre o espiritual e o dia a dia'],
    falta: ['Sensação de vazio e de falta de propósito', 'Desligar-se da fé ou da esperança', 'Cinismo e isolamento'],
    excesso: ['Viver fora da realidade', 'Fugir dos problemas pelo "espiritual"', 'Dificuldade em dormir e aterrar'],
    emocoes: ['Sentir-se abandonado pela vida ou por Deus', 'Crise de sentido', 'Desilusão com crenças'],
    eventos: ['Perdas profundas', 'Crises de fé', 'Mudanças de fase de vida (reforma, divórcio)', 'Burnout'],
    sentir: 'Calor no topo da cabeça, formigueiro ou sensação de leveza são frequentes. Muito sono ou paz profunda indicam relaxamento profundo.',
    maos: 'Mãos no topo da cabeça ou ligeiramente acima, sem tocar se preferires.',
    minutos: 5, afirm: 'Estou ligado ao que é maior que eu. Confio no caminho. Estou em paz.',
    pergunta: 'Sinto-me desligado, sem sentido ou sem paz interior.'
  }
];

export const SENSACOES_GERAIS = [
  { ic: '🔥', n: 'Calor', t: 'A energia está a ser bem recebida. Pode ser sinal de uma zona que precisava de atenção. É normal e bom.' },
  { ic: '❄️', n: 'Frio ou fresco', t: 'Pode indicar uma zona cansada ou uma emoção antiga a soltar-se. Se ficares mais um pouco, muitas vezes passa a calor.' },
  { ic: '✨', n: 'Formigueiro', t: 'Energia a circular e a desbloquear. É a forma como as mãos sentem o movimento.' },
  { ic: '💓', n: 'Pulsar ou latejar', t: 'A zona está a reequilibrar-se, como se respirasse. Mantém as mãos até acalmar.' },
  { ic: '🌊', n: 'Ondas ou vibração', t: 'Energia a mover-se com força. Respira devagar e deixa trabalhar.' },
  { ic: '🪨', n: 'Peso', t: 'Pode ser algo antigo a vir ao de cima para sair. Imagina esse peso a descer para a terra.' },
  { ic: '🧲', n: 'Mãos a ser puxadas', t: 'O corpo está a absorver. É frequente em zonas com mais necessidade.' },
  { ic: '🕳️', n: 'Vazio ou nada', t: 'Pode ser uma zona em baixa, ou simplesmente as mãos ainda a aprender a sentir. Não compares com ninguém.' },
  { ic: '💧', n: 'Vontade de chorar', t: 'Emoções guardadas a sair. Deixa vir, sem te julgares.' },
  { ic: '🌧️', n: 'Desconforto ou dor', t: 'Uma zona carregada pode ficar sensível ao libertar-se. Alivia a pressão das mãos. Se a dor física persistir, fala com o teu médico.' }
];

export const ESTADOS = [
  { id: 'eq', nome: 'Equilibrado', cor: '#1fa34a', t: 'O centro funciona com fluidez. Sentes-te inteiro naquele tema, sem exageros nem faltas.' },
  { id: 'bl', nome: 'Bloqueado ou em baixa', cor: '#2a8fd8', t: 'O centro está "fechado" ou com pouca energia. Aparece como falta, medo, evitar o tema, frio ou vazio nas mãos.' },
  { id: 'ex', nome: 'Em excesso', cor: '#ee7a14', t: 'O centro está sobrecarregado. Aparece como exagero, tensão, calor intenso, agitação ou controlo.' },
  { id: 'de', nome: 'Em desarmonia', cor: '#c0182b', t: 'Alterna entre faltas e exageros, conforme os dias. Mostra que precisa de cuidado e de rotina.' }
];

export const PROTOCOLOS = [
  {
    id: 'ansiedade', ic: '🌬️', nome: 'Ansiedade e stress',
    para: 'Para quem vive com a mente acelerada, nervos à flor da pele ou peso no peito.',
    intencao: 'Pedir calma, segurança e capacidade de lidar com o dia.',
    duracao: '21 dias, 15 a 20 minutos por dia, de preferência à mesma hora.',
    passos: [
      { chakra: 'Raiz', min: 4, maos: 'Mãos nas ancas ou nos pés', foco: 'Ancorar. Sentir o corpo pesado e seguro.' },
      { chakra: 'Plexo Solar', min: 5, maos: 'Boca do estômago', foco: 'Soltar o nó do controlo e do medo de falhar.' },
      { chakra: 'Coração', min: 5, maos: 'Centro do peito', foco: 'Respiração lenta, soltar o aperto.' },
      { chakra: 'Terceira Visão', min: 3, maos: 'Testa e nuca', foco: 'Acalmar o pensamento.' },
      { chakra: 'Coroa', min: 3, maos: 'Topo da cabeça', foco: 'Entregar o que não podes controlar.' }
    ],
    afirm: 'Respiro e estou seguro. Faço o que posso e confio no resto.',
    apoio: ['Respirar 4 segundos a entrar e 6 a sair, 5 vezes', 'Desligar ecrãs 30 minutos antes de dormir', 'Caminhar 15 minutos ao ar livre', 'Escrever 3 coisas que correram bem'],
    cuidado: 'Se a ansiedade te limita no dia a dia, fala com o teu médico ou psicólogo. O Reiki acompanha, mas não substitui esse apoio.'
  },
  {
    id: 'insonias', ic: '🌙', nome: 'Insónias e sono leve',
    para: 'Para quem demora a adormecer, acorda a meio da noite ou dorme sem descansar.',
    intencao: 'Pedir descanso profundo e libertar a mente do dia.',
    duracao: '14 a 21 noites, 15 minutos deitado, antes de dormir.',
    passos: [
      { chakra: 'Plexo Solar', min: 4, maos: 'Boca do estômago', foco: 'Largar tensão do dia.' },
      { chakra: 'Coração', min: 4, maos: 'Centro do peito', foco: 'Abrandar a respiração.' },
      { chakra: 'Garganta', min: 3, maos: 'Pescoço', foco: 'Soltar o que ficou por dizer.' },
      { chakra: 'Terceira Visão', min: 4, maos: 'Testa e nuca', foco: 'Parar o filme mental.' },
      { chakra: 'Coroa', min: 3, maos: 'Topo da cabeça', foco: 'Adormecer devagar.' }
    ],
    afirm: 'O dia terminou. Posso descansar. O meu corpo sabe adormecer.',
    apoio: ['Horário de dormir parecido todos os dias', 'Quarto escuro, fresco e sem telemóvel', 'Evitar cafeína depois do almoço', 'Escrever num papel o que te preocupa e deixá-lo fora do quarto'],
    cuidado: 'Se as insónias duram semanas ou vêm com tristeza profunda, procura o teu médico. Pode haver causas que merecem avaliação.'
  },
  {
    id: 'vicios', ic: '🔗', nome: 'Largar vícios e compulsões',
    para: 'Para quem quer apoio emocional ao largar tabaco, açúcar, álcool, telemóvel ou outros hábitos que prendem.',
    intencao: 'Pedir força de vontade, clareza e cuidado contigo, sem culpa.',
    duracao: '21 dias, 20 minutos por dia, mais uma mini-sessão rápida (2 min) quando surgir a vontade forte.',
    passos: [
      { chakra: 'Raiz', min: 4, maos: 'Ancas ou pés', foco: 'Segurança, sem precisar de fugir.' },
      { chakra: 'Sacral', min: 5, maos: 'Barriga baixa', foco: 'Emoções que o hábito tentava acalmar.' },
      { chakra: 'Plexo Solar', min: 6, maos: 'Boca do estômago', foco: 'Vontade e autoestima. Escolher com firmeza e ternura.' },
      { chakra: 'Coração', min: 5, maos: 'Centro do peito', foco: 'Perdoar-te e recomeçar sempre que escorregares.' }
    ],
    afirm: 'Eu escolho. Estou mais forte do que a vontade. Cuido de mim com carinho.',
    apoio: ['Escrever o que sentes antes de ceder à vontade', 'Beber um copo de água e respirar 5 vezes', 'Contar com alguém de confiança que saiba do teu objetivo', 'Planear o que fazer nos momentos de maior risco'],
    cuidado: 'O Reiki não substitui tratamento. Em álcool e outras dependências fortes, deixa sempre acompanhamento médico ou psicológico. Não largues medicação nem tratamento por tua conta. Tu és responsável pelo teu processo e as recaídas fazem parte, não são derrota.'
  },
  {
    id: 'emagrecer', ic: '🍃', nome: 'Emagrecer e relação com a comida',
    para: 'Para quem come por ansiedade, tristeza ou hábito, e quer apoio emocional enquanto cuida da alimentação.',
    intencao: 'Pedir equilíbrio, atenção ao que o corpo precisa e paz com a comida.',
    duracao: '21 a 30 dias, 15 a 20 minutos por dia.',
    passos: [
      { chakra: 'Raiz', min: 4, maos: 'Ancas', foco: 'Sentir o corpo como casa, não como inimigo.' },
      { chakra: 'Sacral', min: 4, maos: 'Barriga baixa', foco: 'Emoções que procuram conforto na comida.' },
      { chakra: 'Plexo Solar', min: 6, maos: 'Boca do estômago', foco: 'Digestão, vontade e autoestima.' },
      { chakra: 'Coração', min: 4, maos: 'Centro do peito', foco: 'Aceitação e carinho por ti.' },
      { chakra: 'Garganta', min: 2, maos: 'Pescoço', foco: 'Dizer "chega" ou "preciso" sem culpa.' }
    ],
    afirm: 'Escuto o meu corpo. Como com atenção e calma. Mereço cuidar de mim.',
    apoio: ['Comer devagar, sem ecrãs', 'Perguntar "tenho fome ou emoção?" antes de comer', 'Dormir bem, porque o cansaço aumenta a fome', 'Combinar com um nutricionista, que é quem adapta a alimentação a ti'],
    cuidado: 'O Reiki não faz perder peso por si só: ajuda a acalmar a ansiedade, a relação com a comida e a manter o plano. Se existir perturbação alimentar, procura sempre ajuda médica e psicológica.'
  }
,
  {
    id: 'criancas', ic: '🧒', nome: 'Crianças e adolescentes',
    para: 'Para pais e cuidadores que querem acalmar uma criança ou jovem com medos, agitação, birras, nervos antes de testes ou sono inquieto.',
    intencao: 'Pedir calma, segurança e conforto, sempre com o consentimento de quem cuida e, se já tiver idade, com o "sim" da própria criança.',
    duracao: 'Crianças pequenas: 5 a 10 minutos. Adolescentes: 10 a 15 minutos. Uns dias seguidos ou quando for preciso, sempre sem forçar.',
    passos: [
      { chakra: 'Raiz', min: 2, maos: 'Mãos leves nos pés ou nas ancas, por cima da roupa', foco: 'Segurança e colo, sentir que está protegido.' },
      { chakra: 'Plexo Solar', min: 2, maos: 'Barriga, com a mão pousada sem pressão', foco: 'Nervos, medos e "borboletas" na barriga.' },
      { chakra: 'Coração', min: 3, maos: 'Peito ou costas, entre as omoplatas', foco: 'Carinho, confiança e sentir-se amado.' },
      { chakra: 'Terceira Visão', min: 2, maos: 'Mão suave na testa ou à volta da cabeça', foco: 'Acalmar a cabeça e os pensamentos.' },
      { chakra: 'Coroa', min: 1, maos: 'Mãos pousadas à volta da cabeça', foco: 'Fechar com paz e sono tranquilo.' }
    ],
    afirm: 'Estás seguro. Estou aqui contigo. Gostamos muito de ti.',
    apoio: ['Fazer com a criança deitada ou sentada, num sítio calmo e com música suave', 'Transformar num momento de colo e história, sem pressa', 'Deixar parar quando ela quiser, sem insistir', 'Rotina de sono e tempo de brincar ao ar livre', 'Falar com ela sobre o que sente, sem julgar'],
    cuidado: 'O Reiki é só um apoio de carinho. Febre, dor que persiste, mudanças bruscas de comportamento ou tristeza prolongada pedem sempre avaliação do pediatra ou do médico. Em menores, é necessária a autorização dos pais ou de quem tem a responsabilidade.'
  },
  {
    id: 'distancia', ic: '🕯️', nome: 'Reiki à distância com vela',
    para: 'Para enviar Reiki a uma pessoa ou a várias ao mesmo tempo, sem estares com elas. É o método da Hikari Fafe: o Reiki é enviado enquanto a vela arde. Faz-se com o que aprendes no Nível 2.',
    intencao: 'Pedir que a energia adequada chegue a cada pessoa, para o seu bem supremo, com a autorização dos seus superiores.',
    duracao: '15 minutos de Reiki com as mãos junto da vela, mais a preparação e o fecho (cerca de 25 minutos no total).',
    passos: [
      { chakra: 'Preparar', min: 3, maos: 'Vela pequena e redonda (de chá) em cima da caixinha de madeira, copo de água ao lado', foco: 'Os testemunhos de cada pessoa (nome completo, fotografia ou papel) ficam dentro da caixinha. Usa um pires ou base que aguente o calor por baixo da vela.' },
      { chakra: 'Procedimentos habituais', min: 3, maos: 'Sentado, mãos no coração', foco: 'Faz a tua abertura habitual e centra-te, como aprendeste.' },
      { chakra: 'O pedido', min: 1, maos: 'Acender a vela e dizer em voz alta', foco: '"Peço que a energia adequada chegue a cada um, para o seu bem supremo, com a autorização dos seus superiores. Enquanto esta vela arder, que a energia de Reiki seja enviada."' },
      { chakra: 'Reiki à distância', min: 15, maos: 'Palmas dos dois lados da vela, perto mas sem tocar na chama', foco: 'Envia Reiki com a respiração calma, sem esperar nada em troca.' },
      { chakra: 'Terminar', min: 2, maos: 'Mãos no coração', foco: 'Agradece, encerra como é teu hábito e deixa o envio entregue.' },
      { chakra: 'A água', min: 1, maos: 'O copo que esteve ao lado da vela', foco: 'No fim, deita a água na terra (num jardim ou numa planta), agradecendo.' }
    ],
    variantes: [
      { nome: 'Individual', texto: 'Um só testemunho, dentro da caixinha ou por baixo da vela. O pedido é dirigido àquela pessoa, pelo nome.' },
      { nome: 'Em grupo', texto: 'Todos os testemunhos dentro da caixinha, com a vela por cima. O pedido é feito para cada um, para que cada pessoa receba a energia certa para si, com a autorização dos seus superiores.' }
    ],
    afirm: 'Peço que a energia adequada chegue a cada um, para o seu bem supremo.',
    apoio: ['Pedir sempre a autorização da pessoa antes de lhe enviar', 'Nunca deixar a chama sozinha: longe de cortinas, papéis, crianças e animais', 'A madeira aquece: pousa a vela numa base própria e não diretamente na caixinha', 'Escrever no caderno quem incluíste, a data e o que sentiste', 'Não prometer resultados a quem recebe'],
    cuidado: 'Só envias a quem pede ou aceita. A vela é um apoio e não substitui nem o médico nem a prudência: em caso de emergência liga ao 112. Em menores, com o consentimento dos pais ou de quem os tem a cargo.'
  }
];

export function resultadoTeste(resp) {
  /* resp: array de 7 valores 0..2 (nunca / às vezes / muitas vezes). Devolve a lista ordenada. */
  return CHAKRAS.map((c, i) => ({ c, v: resp[i] || 0 }))
    .sort((a, b) => b.v - a.v);
}
