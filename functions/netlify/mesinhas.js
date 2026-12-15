const admin = require('firebase-admin');

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store'
};

// Mesinhas & Receitas — biblioteca exclusiva da Hikari Fafe.
// O conteúdo vive SÓ aqui (repositório privado), nunca nas páginas do site.
// Três tipos de acesso:
//   equipa  — pedido com o login da equipa da Hikari Fafe (biblioteca completa)
//   aluno   — pedido com o código pessoal de um aluno da escola (biblioteca completa
//             + receitas próprias da Hikari Fafe)
//   publico — sem credenciais: só a seleção marcada como pública
const TENANT = 'hikari-terapias';

const BASE = [
  {
    "nome": "Água de arroz",
    "cat": "saude",
    "serve": "Hidratar e acalmar o estômago em caso de diarreia ligeira ou enjoo.",
    "tags": "diarreia barriga solta enjoo estômago hidratação",
    "ingredientes": "½ chávena de arroz branco\n1 litro de água\n1 pitada de sal",
    "preparacao": "Cozer o arroz na água cerca de 20 minutos, até ficar bem macio. Coar e guardar só o líquido.",
    "uso": "Tomar morno, em pequenas porções ao longo do dia.",
    "cuidados": "Se a diarreia durar mais de 48 horas, houver febre ou sangue, ou se for num bebé, numa criança pequena ou num idoso, procurar o médico. Em caso de desidratação, usar soro oral."
  },
  {
    "nome": "Alecrim (infusão)",
    "cat": "saude",
    "serve": "Digestão pesada e sensação de cansaço.",
    "tags": "digestão cansaço estômago pesado memória",
    "ingredientes": "1 colher de chá de folhas de alecrim (secas ou frescas)\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as folhas, tapar e deixar 5 a 10 minutos. Coar.",
    "uso": "Uma chávena depois da refeição, no máximo 2 por dia.",
    "cuidados": "Evitar na gravidez e na amamentação. Quem tem epilepsia ou hipertensão deve falar com o médico antes. Não usar em grandes quantidades."
  },
  {
    "nome": "Alfazema (infusão)",
    "cat": "saude",
    "serve": "Relaxar ao fim do dia e acalmar a mente.",
    "tags": "relaxar calma nervos sono ansiedade lavanda",
    "ingredientes": "1 colher de chá de flores secas de alfazema próprias para consumo\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar e deixar 5 minutos (mais tempo amarga). Coar.",
    "uso": "Uma chávena ao fim do dia ou antes de deitar.",
    "cuidados": "Usar só flores indicadas para consumo, nunca as de decoração. Evitar na gravidez. Pode dar sonolência."
  },
  {
    "nome": "Alho",
    "cat": "saude",
    "serve": "Tradicionalmente usado para reforçar as defesas no tempo frio.",
    "tags": "defesas constipação gripe frio imunidade",
    "ingredientes": "1 dente de alho\nMel (opcional)",
    "preparacao": "Descascar e esmagar o dente de alho. Deixar repousar cerca de 10 minutos.",
    "uso": "Junto de uma refeição, ou misturado com um pouco de mel (só para adultos). No máximo 1 dente por dia.",
    "cuidados": "Pode interferir com anticoagulantes e deve ser suspenso antes de cirurgias: falar com o médico. Pode irritar o estômago. Nunca dar mel a menores de 1 ano."
  },
  {
    "nome": "Aloé vera (gel da folha)",
    "cat": "saude",
    "serve": "Aliviar a pele irritada ou com vermelhidão ligeira, como uma queimadura solar leve.",
    "tags": "pele queimadura sol vermelhidão picada irritação",
    "ingredientes": "1 folha de aloé vera",
    "preparacao": "Lavar a folha, cortá-la e deixar escorrer uns minutos o líquido amarelo da casca. Retirar o gel transparente do interior.",
    "uso": "Aplicar uma camada fina de gel sobre a pele intacta, uma a duas vezes por dia.",
    "cuidados": "Não aplicar em feridas abertas nem em queimaduras com bolhas ou extensas: médico. Não ingerir o líquido amarelo da casca. Testar primeiro numa pequena zona do pulso (alergia)."
  },
  {
    "nome": "Arruda (a evitar)",
    "cat": "saude",
    "serve": "Planta muito presente na tradição portuguesa, mas tóxica: não é recomendada.",
    "tags": "arruda banho amuleto tóxica gravidez planta perigosa evitar",
    "ingredientes": "",
    "preparacao": "",
    "uso": "Não usar em chás, tinturas nem banhos.",
    "cuidados": "O sumo pode causar queimaduras e manchas na pele exposta ao sol, e a ingestão é perigosa, sobretudo na gravidez. Em contacto com a pele, lavar com água abundante e proteger do sol. Em caso de ingestão ou reação forte, ligar ao 112 ou ao Centro de Informação Antivenenos: 800 250 250."
  },
  {
    "nome": "Aveia (banho ou compressa)",
    "cat": "saude",
    "serve": "Acalmar a comichão e a pele seca ou irritada.",
    "tags": "comichão pele seca irritação eczema varicela",
    "ingredientes": "1 chávena de aveia em flocos finos\nÁgua morna do banho",
    "preparacao": "Triturar a aveia até ficar em pó fino. Misturar na água morna do banho (ou numa tigela, para compressas).",
    "uso": "Banho de 10 a 15 minutos. Secar a pele com toques suaves e hidratar.",
    "cuidados": "A água não deve estar quente. Cuidado com o chão escorregadio. Se a pele tiver feridas, sinais de infeção ou piorar, consultar o médico."
  },
  {
    "nome": "Banho de alecrim",
    "cat": "limpeza",
    "serve": "Banho tradicional de ânimo e clareza, para recomeçar.",
    "tags": "banho ânimo clareza recomeço energia cansaço descarrego",
    "ingredientes": "1 mão cheia de alecrim fresco\n2 litros de água",
    "preparacao": "Ferver a água, juntar o alecrim, tapar e deixar arrefecer até ficar morna. Coar.",
    "uso": "Depois do banho de higiene, verter a água do pescoço para baixo, devagar, com a intenção de recomeçar.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Pele sensível: testar primeiro na dobra do braço. Na gravidez, falar com o médico antes de usar ervas em banho.",
    "publica": true
  },
  {
    "nome": "Banho de alfazema",
    "cat": "limpeza",
    "serve": "Banho tradicional de calma e paz, antes de dormir.",
    "tags": "banho calma paz sono relaxar lavanda",
    "ingredientes": "1 punhado de flores secas de alfazema (sem químicos)\n2 litros de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar e deixar arrefecer até ficar morna. Coar.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo e secar-se com calma.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Pele sensível: testar primeiro. Na gravidez, falar com o médico antes de usar ervas em banho.",
    "publica": true
  },
  {
    "nome": "Banho de casca de laranja e canela",
    "cat": "limpeza",
    "serve": "Banho tradicional de alegria e energia para começar bem.",
    "tags": "banho alegria energia ânimo começar",
    "ingredientes": "Cascas de 1 laranja (de preferência biológica)\n1 pau de canela\n2 litros de água",
    "preparacao": "Ferver tudo 10 minutos, tapar e deixar arrefecer até ficar morno. Coar.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Pele sensível: testar primeiro; se arder, lavar com água limpa."
  },
  {
    "nome": "Banho de hortelã",
    "cat": "limpeza",
    "serve": "Banho tradicional de frescura e clareza mental.",
    "tags": "banho frescura clareza mente cansaço",
    "ingredientes": "1 maço de hortelã-comum\n2 litros de água",
    "preparacao": "Verter a água a ferver sobre a hortelã, tapar e deixar arrefecer até ficar morna. Coar.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Evitar o contacto com os olhos. Em crianças pequenas, não usar na cara."
  },
  {
    "nome": "Banho de louro",
    "cat": "limpeza",
    "serve": "Banho tradicional de proteção e confiança.",
    "tags": "banho proteção confiança coragem",
    "ingredientes": "5 folhas de louro\n2 litros de água",
    "preparacao": "Ferver as folhas 5 minutos, tapar e deixar arrefecer até ficar morna. Coar.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Pele sensível: testar primeiro."
  },
  {
    "nome": "Banho de manjericão",
    "cat": "limpeza",
    "serve": "Banho tradicional de proteção e de abertura de caminhos.",
    "tags": "banho proteção caminhos prosperidade",
    "ingredientes": "1 maço de manjericão fresco\n2 litros de água",
    "preparacao": "Amassar levemente as folhas, verter a água a ferver, tapar e deixar arrefecer até ficar morna. Coar.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Pele sensível: testar primeiro."
  },
  {
    "nome": "Banho de rosas brancas",
    "cat": "limpeza",
    "serve": "Banho tradicional de paz e suavidade, em momentos de emoções agitadas.",
    "tags": "banho paz suavidade emoções calma luto mudança",
    "ingredientes": "Pétalas de 3 rosas brancas (sem pesticidas)\n2 litros de água",
    "preparacao": "Verter a água a ferver sobre as pétalas, tapar e deixar arrefecer até ficar morna. Coar.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo, devagar.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Usar só rosas sem pesticidas. Pele sensível: testar primeiro."
  },
  {
    "nome": "Banho de sal grosso (descarrego)",
    "cat": "limpeza",
    "serve": "Banho de descarrego tradicional, para largar o peso e o cansaço do dia.",
    "tags": "descarrego limpeza peso cansaço energia negativa banho sal",
    "ingredientes": "3 a 4 colheres de sopa de sal grosso marinho\n2 litros de água morna",
    "preparacao": "Dissolver o sal na água, num balde, num sítio calmo.",
    "uso": "Depois do banho de higiene, verter do pescoço para baixo, devagar, com a intenção de largar o que pesa. Por tradição, não se molha a cabeça. Secar com uma toalha limpa.",
    "cuidados": "Prática tradicional e simbólica, sem efeito médico comprovado. Evitar com feridas abertas ou pele muito sensível. Se arder, lavar com água limpa.",
    "publica": true
  },
  {
    "nome": "Bochechos de água morna com sal",
    "cat": "saude",
    "serve": "Aliviar a garganta irritada e pequenas aftas na boca.",
    "tags": "garganta afta boca gargarejo",
    "ingredientes": "1 chávena de água morna\n½ colher de chá de sal",
    "preparacao": "Dissolver o sal na água morna.",
    "uso": "Bochechar e gargarejar cerca de 30 segundos e cuspir. 3 a 4 vezes por dia.",
    "cuidados": "Não engolir. Não indicado a crianças pequenas que ainda não sabem cuspir. Dor de garganta com febre alta, dificuldade em engolir ou com mais de 3 dias: médico."
  },
  {
    "nome": "Calêndula (infusão para a pele)",
    "cat": "saude",
    "serve": "Pele irritada, pequenas assaduras e feridas superficiais já limpas.",
    "tags": "pele assadura ferida irritação",
    "ingredientes": "1 colher de sopa de flores de calêndula\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar 10 minutos, coar e deixar arrefecer.",
    "uso": "Lavar a zona ou aplicar com uma compressa limpa, 2 vezes por dia. Usar a infusão fresca (no máximo 24 horas no frigorífico).",
    "cuidados": "Quem é alérgico a plantas da família da margarida pode reagir. Feridas fundas, com pus ou infetadas: médico."
  },
  {
    "nome": "Camomila (infusão)",
    "cat": "saude",
    "serve": "Digestão, gases, nervosismo ligeiro e dificuldade em adormecer.",
    "tags": "digestão gases relaxar sono nervos cólicas estômago insónia",
    "ingredientes": "1 colher de chá de flores de camomila\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar e deixar 5 a 10 minutos. Coar.",
    "uso": "Uma chávena à noite ou depois das refeições, até 3 por dia.",
    "cuidados": "Quem é alérgico a plantas da família da margarida ou da artemísia pode reagir. Falar com o médico se toma anticoagulantes. Na gravidez, usar com moderação.",
    "publica": true
  },
  {
    "nome": "Canela e cravinho (infusão)",
    "cat": "saude",
    "serve": "Aquecer nos dias frios e ajudar na digestão.",
    "tags": "frio digestão aquecer constipação",
    "ingredientes": "1 pau de canela pequeno\n2 cravinhos\n1 chávena de água",
    "preparacao": "Ferver tudo 5 minutos. Coar.",
    "uso": "Uma chávena, no máximo 2 por dia, durante poucos dias.",
    "cuidados": "A canela comum (cássia) em excesso ou por muito tempo pode sobrecarregar o fígado. Evitar na gravidez e em crianças pequenas. Quem toma medicação para a diabetes ou anticoagulantes deve falar com o médico."
  },
  {
    "nome": "Cebola com mel (xarope caseiro)",
    "cat": "saude",
    "serve": "Tradicionalmente usado para a tosse.",
    "tags": "tosse xarope garganta constipação",
    "ingredientes": "1 cebola média\n3 colheres de sopa de mel",
    "preparacao": "Cortar a cebola em rodelas finas e pô-las numa taça, em camadas com o mel. Tapar e deixar repousar 6 a 8 horas. Coar o líquido.",
    "uso": "Adultos e crianças com mais de 1 ano: 1 colher de chá, 3 vezes por dia. Guardar no frio e usar em 2 dias.",
    "cuidados": "Nunca dar mel a crianças com menos de 1 ano (risco de botulismo infantil). Diabéticos devem ter cuidado. Tosse com mais de uma semana, febre alta, falta de ar ou pieira: médico."
  },
  {
    "nome": "Chão lavado com água e sal grosso",
    "cat": "limpeza",
    "serve": "Limpeza tradicional da casa para a deixar mais leve.",
    "tags": "casa limpeza chão ambiente descarrego",
    "ingredientes": "1 balde de água\n1 punhado de sal grosso\nAlguns ramos de alecrim (opcional)",
    "preparacao": "Abrir as janelas. Dissolver o sal na água e juntar o alecrim, se quiser.",
    "uso": "Lavar o chão do fundo da casa para a porta de entrada, com a intenção de levar para fora o que pesa. Deixar as janelas abertas um pouco depois.",
    "cuidados": "O sal pode danificar mármore, madeira e metais: testar num canto. Usar luvas se a pele for sensível. Prática tradicional e simbólica."
  },
  {
    "nome": "Copo de água com sal nos cantos",
    "cat": "limpeza",
    "serve": "Prática popular para \"absorver\" o peso do ambiente.",
    "tags": "casa ambiente cantos descarrego sal copo",
    "ingredientes": "1 copo de água\n1 colher de sopa de sal grosso",
    "preparacao": "Encher o copo com água e dissolver o sal.",
    "uso": "Pôr num canto da divisão, durante 3 dias. Depois deitar para o ralo e lavar o copo.",
    "cuidados": "Manter fora do alcance de crianças e animais. Não beber. Não deitar nas plantas (o sal prejudica-as). Prática popular e simbólica."
  },
  {
    "nome": "Defumação da casa com ervas",
    "cat": "limpeza",
    "serve": "Limpeza tradicional do ambiente, para a casa ficar leve.",
    "tags": "casa defumação fumo ambiente limpeza descarrego ervas",
    "ingredientes": "Alecrim seco, alfazema seca e folhas de louro (ou um molho de ervas atado)\n1 prato ou concha resistente ao calor",
    "preparacao": "Abrir as janelas. Acender a ponta do molho de ervas, apagar a chama e deixar a fumegar sobre o recipiente.",
    "uso": "Percorrer a casa do fundo para a porta de entrada, levando o fumo aos cantos, com intenção. No fim, apagar bem e deixar as janelas abertas cerca de 15 minutos.",
    "cuidados": "Risco de incêndio: nunca deixar sem vigilância, ter água por perto e usar superfície resistente ao calor. Evitar com bebés, grávidas, asmáticos, pessoas com problemas respiratórios e animais. Prática tradicional e simbólica."
  },
  {
    "nome": "Erva-cidreira (infusão)",
    "cat": "saude",
    "serve": "Nervosismo ligeiro, tensão do dia-a-dia e estômago nervoso.",
    "tags": "nervos ansiedade relaxar sono estômago melissa",
    "ingredientes": "1 colher de sopa de folhas frescas (ou 1 colher de chá de secas)\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as folhas, tapar e deixar 10 minutos. Coar.",
    "uso": "Uma chávena ao fim da tarde ou à noite, até 3 por dia.",
    "cuidados": "Quem toma medicação para a tiroide deve falar com o médico. Pode dar sonolência. Na gravidez, evitar.",
    "publica": true
  },
  {
    "nome": "Erva-luísa (infusão)",
    "cat": "saude",
    "serve": "Nervosismo ligeiro, digestão e dificuldade em adormecer; planta de quintal muito comum em Portugal.",
    "tags": "nervos digestão sono relaxar lúcia-lima cidrão",
    "ingredientes": "3 a 4 folhas frescas de erva-luísa (ou 1 colher de chá de secas)\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as folhas, tapar e deixar 5 a 10 minutos. Coar.",
    "uso": "Uma chávena ao fim do dia, até 2 por dia.",
    "cuidados": "Pode dar sonolência. Na gravidez e na amamentação, falar com o médico. Evitar por períodos prolongados."
  },
  {
    "nome": "Eucalipto (inalação de vapor)",
    "cat": "saude",
    "serve": "Aliviar o nariz entupido nas constipações.",
    "tags": "nariz entupido constipação sinusite respirar vapor tosse",
    "ingredientes": "1 mão cheia de folhas de eucalipto\n1 litro de água",
    "preparacao": "Ferver as folhas 5 minutos. Retirar do lume e pousar a taça numa mesa firme.",
    "uso": "Inclinar-se a uma distância segura, com uma toalha sobre a cabeça, e respirar devagar 5 a 10 minutos.",
    "cuidados": "Risco de queimaduras: nunca com crianças pequenas junto ao recipiente quente. Evitar em asmáticos e em crianças com menos de 6 anos. Parar se surgir tosse ou aperto no peito."
  },
  {
    "nome": "Flor de laranjeira (infusão)",
    "cat": "saude",
    "serve": "Acalmar os nervos e ajudar a adormecer.",
    "tags": "nervos calma sono insónia relaxar laranjeira",
    "ingredientes": "1 colher de chá de flores secas de laranjeira (ou 3 a 4 frescas)\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar e deixar 5 a 10 minutos. Coar.",
    "uso": "Uma chávena ao fim do dia ou antes de deitar.",
    "cuidados": "Usar flores sem pesticidas. Pode dar sonolência. Na gravidez, falar com o médico."
  },
  {
    "nome": "Funcho (sementes)",
    "cat": "saude",
    "serve": "Gases, barriga inchada e digestão difícil.",
    "tags": "gases digestão barriga inchada cólicas",
    "ingredientes": "1 colher de chá de sementes de funcho\n1 chávena de água",
    "preparacao": "Esmagar ligeiramente as sementes, verter a água a ferver, tapar 10 minutos e coar.",
    "uso": "Uma chávena depois das refeições, até 3 por dia. Não usar por períodos longos.",
    "cuidados": "Quem é alérgico a aipo, cenoura ou salsa pode reagir. Na gravidez e na amamentação, falar com o médico."
  },
  {
    "nome": "Gengibre (infusão)",
    "cat": "saude",
    "serve": "Enjoos, digestão lenta e garganta no frio.",
    "tags": "enjoo náusea digestão garganta frio",
    "ingredientes": "1 rodela fina de gengibre fresco (cerca de 2 cm)\n1 chávena de água\nMel ou limão (opcionais)",
    "preparacao": "Ferver o gengibre na água 5 a 10 minutos. Coar.",
    "uso": "Uma chávena, até 3 por dia.",
    "cuidados": "Quem toma anticoagulantes, tem problemas da vesícula ou refluxo deve falar com o médico. Na gravidez, só em pequenas quantidades e com indicação médica.",
    "publica": true
  },
  {
    "nome": "Hortelã-pimenta (infusão)",
    "cat": "saude",
    "serve": "Digestão, gases e sensação de estômago pesado.",
    "tags": "digestão gases estômago pesado mau hálito",
    "ingredientes": "1 colher de chá de folhas de hortelã-pimenta\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as folhas, tapar e deixar 5 a 7 minutos. Coar.",
    "uso": "Uma chávena depois das refeições.",
    "cuidados": "Pode agravar o refluxo e a azia. Não dar a bebés nem a crianças muito pequenas."
  },
  {
    "nome": "Incenso de olíbano",
    "cat": "limpeza",
    "serve": "Recolher e elevar o ambiente em oração, meditação ou depois de uma discussão.",
    "tags": "incenso ambiente meditação oração paz casa",
    "ingredientes": "Grãos de olíbano\nCarvão para incenso\nRecipiente resistente ao calor",
    "preparacao": "Acender o carvão junto a uma janela, até ficar cinzento. Pôr poucos grãos por cima.",
    "uso": "Uma pequena quantidade, num espaço ventilado, durante 10 a 15 minutos.",
    "cuidados": "O fumo pode irritar os pulmões: evitar com asmáticos, bebés e grávidas. Nunca deixar sem vigilância. Prática tradicional e simbólica."
  },
  {
    "nome": "Limão com água morna",
    "cat": "saude",
    "serve": "Rotina matinal tradicional para despertar o estômago.",
    "tags": "digestão manhã estômago",
    "ingredientes": "Sumo de ½ limão\n1 copo de água morna",
    "preparacao": "Misturar o sumo na água morna (não a ferver).",
    "uso": "De manhã, bebido devagar, de preferência com uma palhinha.",
    "cuidados": "O ácido gasta o esmalte dos dentes: enxaguar a boca com água e esperar antes de lavar os dentes. Evitar em caso de refluxo, gastrite ou úlcera."
  },
  {
    "nome": "Malva (infusão e gargarejos)",
    "cat": "saude",
    "serve": "Garganta irritada e tosse seca.",
    "tags": "garganta tosse seca irritação gargarejo",
    "ingredientes": "1 colher de sopa de flores ou folhas de malva\n1 chávena de água",
    "preparacao": "Verter a água a ferver, tapar e deixar 10 minutos. Coar. Para gargarejos, deixar arrefecer até ficar morna.",
    "uso": "Beber uma chávena morna, até 3 por dia, ou gargarejar.",
    "cuidados": "Pode reduzir a absorção de medicamentos tomados ao mesmo tempo: deixar 1 a 2 horas de intervalo. Tosse com febre ou com mais de uma semana: médico.",
    "publica": true
  },
  {
    "nome": "Marcela (infusão)",
    "cat": "saude",
    "serve": "Digestão lenta, gases e estômago irritado; muito usada na tradição popular portuguesa.",
    "tags": "digestão gases estômago irritado macela",
    "ingredientes": "1 colher de chá de flores secas de marcela\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar e deixar 5 a 10 minutos. Coar.",
    "uso": "Uma chávena depois das refeições, até 2 por dia.",
    "cuidados": "Quem é alérgico a plantas da família da margarida pode reagir. Evitar na gravidez e na amamentação. Não usar por períodos longos."
  },
  {
    "nome": "Mel com limão (bebida)",
    "cat": "saude",
    "serve": "Garganta irritada e tosse, tradicionalmente.",
    "tags": "garganta tosse constipação rouquidão",
    "ingredientes": "1 colher de sobremesa de mel\nSumo de ¼ de limão\n1 chávena de água morna",
    "preparacao": "Misturar tudo. A água deve estar morna, não a ferver.",
    "uso": "1 a 3 vezes por dia.",
    "cuidados": "Nunca dar mel a bebés com menos de 1 ano. Diabéticos devem ter cuidado. O limão pode agravar o refluxo."
  },
  {
    "nome": "Pés em água morna com sal",
    "cat": "saude",
    "serve": "Pés cansados e relaxar ao fim do dia.",
    "tags": "pés cansados relaxar inchaço dormir",
    "ingredientes": "1 bacia de água morna\n1 punhado de sal grosso",
    "preparacao": "Dissolver o sal na água.",
    "uso": "Mergulhar os pés cerca de 15 minutos. Secar bem, sobretudo entre os dedos.",
    "cuidados": "Quem tem diabetes ou pouca sensibilidade nos pés deve verificar sempre a temperatura da água e não usar com feridas abertas. Evitar água quente."
  },
  {
    "nome": "Poejo (a evitar em excesso)",
    "cat": "saude",
    "serve": "Usado na cozinha e em chás tradicionais, mas o poejo concentrado, sobretudo o óleo, é tóxico.",
    "tags": "poejo chá óleo essencial tóxico gravidez planta perigosa evitar",
    "ingredientes": "",
    "preparacao": "",
    "uso": "Em cozinha, só em pequenas quantidades. Não usar chás concentrados nem óleo essencial por via interna.",
    "cuidados": "Perigoso na gravidez. Em caso de ingestão de óleo ou mal-estar, ligar ao 112 ou ao Centro de Informação Antivenenos: 800 250 250."
  },
  {
    "nome": "Sálvia (infusão e gargarejos)",
    "cat": "saude",
    "serve": "Garganta irritada e, tradicionalmente, transpiração excessiva.",
    "tags": "garganta gargarejo transpiração suores boca",
    "ingredientes": "1 colher de chá de folhas de sálvia\n1 chávena de água",
    "preparacao": "Verter a água a ferver, tapar 5 a 10 minutos e coar.",
    "uso": "Gargarejos mornos 2 a 3 vezes por dia. Se beber, no máximo 2 chávenas por dia, durante poucos dias.",
    "cuidados": "Não usar na gravidez nem na amamentação. Evitar em quem tem epilepsia. Não prolongar o uso por mais de 2 semanas."
  },
  {
    "nome": "Tília (infusão)",
    "cat": "saude",
    "serve": "Relaxar, adormecer e acompanhar a constipação.",
    "tags": "relaxar sono insónia nervos constipação suar",
    "ingredientes": "1 colher de sopa de flores de tília\n1 chávena de água",
    "preparacao": "Verter a água a ferver sobre as flores, tapar e deixar 10 minutos. Coar.",
    "uso": "Uma chávena ao fim do dia, até 3 por dia.",
    "cuidados": "Quem tem problemas de coração deve falar com o médico antes de a usar com regularidade. Pode dar sonolência.",
    "publica": true
  },
  {
    "nome": "Tomilho (infusão)",
    "cat": "saude",
    "serve": "Tosse e garganta; ajuda a descontrair o peito.",
    "tags": "tosse garganta peito constipação",
    "ingredientes": "1 colher de chá de tomilho\n1 chávena de água",
    "preparacao": "Verter a água a ferver, tapar e deixar 10 minutos. Coar.",
    "uso": "Uma chávena morna, até 3 por dia.",
    "cuidados": "Quem é alérgico a ervas aromáticas da família da hortelã pode reagir. Na gravidez, só em quantidades de cozinha."
  },
  {
    "nome": "Valeriana (infusão de raiz)",
    "cat": "saude",
    "serve": "Dificuldade em adormecer e agitação.",
    "tags": "sono insónia nervos ansiedade agitação",
    "ingredientes": "1 colher de chá de raiz seca de valeriana\n1 chávena de água",
    "preparacao": "Ferver a raiz na água 5 minutos, tapar e deixar mais 10 minutos. Coar. O cheiro e o sabor são fortes.",
    "uso": "Uma chávena cerca de 1 hora antes de deitar. Não usar por mais de 4 semanas seguidas.",
    "cuidados": "Pode dar sonolência: não conduzir. Não combinar com sedativos, ansiolíticos ou antidepressivos sem falar com o médico. Evitar na gravidez e na amamentação."
  },
  {
    "nome": "Como fazer uma infusão",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Para flores, folhas e partes tenras das plantas (camomila, hortelã, tília, erva-cidreira).",
    "tags": "infusão chá preparar chávena folhas flores",
    "ingredientes": "1 colher de chá de planta seca (ou 1 colher de sopa se fresca)\n1 chávena de água a ferver",
    "preparacao": "Aquecer a água até ferver, desligar e deitar sobre a planta. Tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "Beber morna, sem pressa. Fazer na hora e não guardar de um dia para o outro.",
    "cuidados": "Usar plantas de boa origem, próprias para consumo, e guardadas ao abrigo da luz e da humidade."
  },
  {
    "nome": "Como fazer uma decocção (cozedura)",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Para raízes, cascas e sementes duras (gengibre, canela, valeriana), que precisam de ferver.",
    "tags": "decocção cozedura raiz casca sementes ferver preparar",
    "ingredientes": "1 colher de sopa de raiz, casca ou sementes\n1 chávena e meia de água fria",
    "preparacao": "Pôr a planta na água fria, levar a ferver e deixar cozer em lume brando 10 a 15 minutos, com tampa. Retirar do lume, deixar repousar uns minutos e coar.",
    "uso": "Beber morno. Fazer na hora.",
    "cuidados": "Uma decocção é mais concentrada do que uma infusão: respeitar as quantidades."
  },
  {
    "nome": "Como fazer uma maceração a frio",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Para plantas delicadas ou com mucilagem (malva, linhaça), que perdem propriedades com o calor.",
    "tags": "maceração frio preparar mucilagem",
    "ingredientes": "1 colher de sopa de planta\n1 chávena de água fria",
    "preparacao": "Deixar a planta na água fria durante 6 a 8 horas (de um dia para o outro, por exemplo), tapada e no frio. Coar.",
    "uso": "Beber ou usar como compressa no próprio dia.",
    "cuidados": "Guardar no frigorífico e não usar ao fim de 24 horas."
  },
  {
    "nome": "Como fazer um cataplasma",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Aplicação tradicional sobre a pele de plantas ou alimentos pisados ou cozidos, em zonas doridas ou inchadas.",
    "tags": "cataplasma emplastro aplicar pele preparar",
    "ingredientes": "Folhas frescas lavadas, ou farinha de linhaça\nÁgua morna\n1 pano de algodão limpo",
    "preparacao": "Pisar ou esmagar as folhas, ou misturar a farinha com água morna até formar uma pasta. Espalhar sobre o pano, dobrar e aplicar morno sobre a zona, nunca quente.",
    "uso": "Deixar atuar 20 a 30 minutos. Retirar e lavar a pele com água morna.",
    "cuidados": "Nunca aplicar em pele aberta, feridas ou irritada. Testar primeiro numa pequena zona. Se houver vermelhidão, comichão ou ardor, retirar de imediato."
  },
  {
    "nome": "Como fazer uma compressa",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Para aliviar zonas irritadas, olhos cansados ou dores, com água morna, fria ou uma infusão.",
    "tags": "compressa pano preparar olhos pele infusão",
    "ingredientes": "1 infusão arrefecida (ou água morna ou fria)\n1 pano ou gaze de algodão limpo",
    "preparacao": "Molhar o pano na infusão, espremer ligeiramente e aplicar sobre a zona.",
    "uso": "Deixar 10 a 15 minutos. Repetir 2 a 3 vezes ao dia, com um pano limpo de cada vez.",
    "cuidados": "Não aplicar em feridas abertas. Para os olhos, usar infusões feitas no momento, bem coadas e já frias, e parar se houver irritação."
  },
  {
    "nome": "Como colher, secar e guardar ervas",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Para ter ervas próprias o ano inteiro, com cuidado e conhecimento da planta.",
    "tags": "colher secar guardar ervas horta frascos conservar",
    "ingredientes": "Ervas colhidas de manhã, depois do orvalho secar\nCordel ou cesto\nFrascos de vidro escuros com tampa",
    "preparacao": "Colher só ervas que se conheçam bem, longe de estradas e de terrenos tratados. Sacudir, sem lavar demasiado, atar em molhos pequenos e pendurar de cabeça para baixo, à sombra, num sítio arejado, durante 1 a 2 semanas. Quando estiverem quebradiças, soltar as folhas e guardar inteiras.",
    "uso": "Guardar em frascos de vidro escuros, ao abrigo da luz, e escrever o nome e a data. Usar no prazo de um ano.",
    "cuidados": "Nunca usar uma planta que não se saiba identificar com certeza. Deitar fora ervas com bolor ou cheiro estranho."
  },
  {
    "nome": "Medidas caseiras",
    "cat": "saude",
    "grupo": "Como preparar e guardar",
    "serve": "Tabela rápida para quem segue as receitas e não tem balança.",
    "tags": "medidas colher chávena grama quantidade",
    "ingredientes": "1 colher de chá = cerca de 5 ml\n1 colher de sobremesa = cerca de 10 ml\n1 colher de sopa = cerca de 15 ml\n1 chávena de chá = cerca de 150 ml\n1 copo de água = cerca de 200 ml",
    "preparacao": "Usar sempre as mesmas colheres rasas, e a mesma chávena, para as receitas saírem iguais.",
    "uso": "Em infusões, uma colher de chá de planta seca pesa cerca de 1 grama.",
    "cuidados": "Em crianças, idosos e pessoas com medicação, as quantidades devem ser sempre as indicadas pelo médico ou farmacêutico."
  },
  {
    "nome": "Xarope de rabanete com mel",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Tradicionalmente usado para a tosse e a garganta irritada.",
    "tags": "rabanete mel xarope tosse garganta",
    "ingredientes": "1 rabanete grande\n3 colheres de sopa de mel",
    "preparacao": "Lavar o rabanete, cortar em rodelas finas e pôr em camadas num frasco, cobrindo cada uma com mel. Deixar repousar 8 a 12 horas, até largar o sumo. Coar.",
    "uso": "Tomar 1 colher de chá, 2 a 3 vezes ao dia, durante poucos dias.",
    "cuidados": "Não dar mel a crianças com menos de 1 ano. Em diabéticos, contar com o açúcar do mel. Se a tosse durar mais de uma semana, houver febre ou falta de ar, procurar o médico."
  },
  {
    "nome": "Leite morno com mel",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Bebida de conforto para a garganta irritada e para acalmar ao fim do dia.",
    "tags": "leite mel garganta noite sono bebida quente",
    "ingredientes": "1 chávena de leite\n1 colher de chá de mel",
    "preparacao": "Aquecer o leite sem deixar ferver. Retirar do lume e adicionar o mel, mexendo até dissolver.",
    "uso": "Beber morno, ao deitar ou quando a garganta estiver irritada.",
    "cuidados": "Não dar mel a crianças com menos de 1 ano. Não é indicado para quem tem intolerância à lactose ou alergia ao leite."
  },
  {
    "nome": "Canja de galinha",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Prato quente e leve, tradicional nos dias de constipação e de pouco apetite.",
    "tags": "canja galinha constipação caldo convalescença sopa",
    "ingredientes": "1 coxa ou peito de galinha\n1 cenoura\n1 cebola pequena\n1 punhado de arroz\n1,5 litros de água\nSal e salsa",
    "preparacao": "Cozer a galinha com a cenoura e a cebola, até ficar bem tenra. Retirar a galinha e desfiar. Juntar o arroz ao caldo e cozer até ficar macio. Voltar a pôr a carne e a salsa picada.",
    "uso": "Comer quente, em pequenas porções.",
    "cuidados": "Moderar o sal em quem tem hipertensão. Não substitui a avaliação médica se houver febre alta ou falta de ar."
  },
  {
    "nome": "Gargarejos de limão",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Aliviar a garganta irritada, de forma passageira.",
    "tags": "limão gargarejo garganta dor irritada",
    "ingredientes": "Sumo de meio limão\n1 chávena de água morna",
    "preparacao": "Misturar o sumo do limão na água morna.",
    "uso": "Fazer gargarejos de 20 a 30 segundos, 2 a 3 vezes ao dia, e cuspir.",
    "cuidados": "Não engolir. Evitar se tiver feridas na boca. Se a garganta doer mais de 3 dias ou houver febre, procurar o médico."
  },
  {
    "nome": "Hissopo (infusão)",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Tosse com expetoração e constipações, na tradição popular.",
    "tags": "hissopo tosse expetoração peito constipação",
    "ingredientes": "1 colher de chá de folhas e flores secas de hissopo\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena, até 2 vezes ao dia, durante poucos dias.",
    "cuidados": "Não usar na gravidez, na amamentação, em crianças pequenas nem em quem tem epilepsia. Não prolongar o uso. O óleo essencial é tóxico: usar só a planta."
  },
  {
    "nome": "Sabugueiro (infusão da flor)",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Constipações e febre ligeira, para ajudar a transpirar, na tradição popular.",
    "tags": "sabugueiro flor constipação febre transpirar",
    "ingredientes": "1 colher de chá de flor de sabugueiro seca\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena quente, 2 vezes ao dia, durante poucos dias.",
    "cuidados": "Usar só as flores. As bagas cruas, as folhas e a casca não devem ser consumidas. Evitar na gravidez e na amamentação. Febre alta ou persistente: procurar o médico."
  },
  {
    "nome": "Chá de tomilho com mel e limão",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Bebida quente para o peito carregado e a garganta.",
    "tags": "tomilho mel limão tosse peito garganta chá",
    "ingredientes": "1 colher de chá de tomilho seco\n1 chávena de água a ferver\n1 colher de chá de mel\nUm fio de sumo de limão",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar. Adoçar com o mel e juntar o limão.",
    "uso": "1 chávena, até 3 vezes ao dia, em dias de constipação.",
    "cuidados": "Não dar mel a crianças com menos de 1 ano. Evitar tomilho em doses altas na gravidez."
  },
  {
    "nome": "Alho assado com mel",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Receita antiga para o tempo frio e a tosse.",
    "tags": "alho assado mel tosse frio defesas",
    "ingredientes": "2 dentes de alho com pele\n1 colher de chá de mel",
    "preparacao": "Assar os dentes de alho em lume brando ou no forno, até ficarem macios. Descascar, esmagar e misturar com o mel.",
    "uso": "1 colher de chá, 1 a 2 vezes ao dia, por poucos dias.",
    "cuidados": "Pode irritar o estômago. Evitar com anticoagulantes, antes de cirurgias ou se tiver o estômago sensível. Sem mel em crianças com menos de 1 ano."
  },
  {
    "nome": "Chá de gengibre, limão e canela",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Bebida quente para os dias de frio e de garganta arranhada.",
    "tags": "gengibre limão canela frio garganta chá",
    "ingredientes": "1 rodela fina de gengibre fresco\n1 pau de canela pequeno\n1 chávena de água\nSumo de um quarto de limão",
    "preparacao": "Ferver o gengibre e a canela na água durante 8 minutos em lume brando. Retirar, deixar repousar 2 minutos, coar e juntar o limão.",
    "uso": "1 chávena, até 2 vezes ao dia.",
    "cuidados": "Cuidado com o gengibre em quem toma anticoagulantes ou tem pedras na vesícula. Evitar em excesso na gravidez."
  },
  {
    "nome": "Erva-doce (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Gases, barriga inchada e digestão lenta, e ainda cólicas ligeiras.",
    "tags": "erva-doce anis gases barriga digestão cólicas",
    "ingredientes": "1 colher de chá de sementes de erva-doce\n1 chávena de água a ferver",
    "preparacao": "Esmagar ligeiramente as sementes, deitar a água a ferver, tapar e deixar repousar 10 minutos. Coar.",
    "uso": "1 chávena depois das refeições.",
    "cuidados": "Evitar na gravidez e na amamentação em doses altas. Quem tem alergia a plantas da família do aipo ou da cenoura deve ter cuidado."
  },
  {
    "nome": "Boldo (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Digestão pesada depois de refeições gordas.",
    "tags": "boldo fígado digestão pesada gordura",
    "ingredientes": "1 colher de chá de folhas secas de boldo\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena depois da refeição, durante poucos dias.",
    "cuidados": "Não usar na gravidez, na amamentação, em doenças do fígado ou das vias biliares nem por longos períodos. Falar com o médico se tomar medicação."
  },
  {
    "nome": "Louro (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Estômago pesado e gases, na tradição popular.",
    "tags": "louro folha digestão gases estômago",
    "ingredientes": "2 folhas secas de louro\n1 chávena de água",
    "preparacao": "Ferver as folhas na água durante 5 minutos, em lume brando. Tapar, deixar repousar 5 minutos e coar.",
    "uso": "1 chávena depois das refeições.",
    "cuidados": "Usar em pequenas quantidades. Evitar na gravidez. Retirar sempre as folhas de louro de pratos e bebidas antes de comer."
  },
  {
    "nome": "Maçã cozida",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Estômago sensível e diarreia ligeira, alimento suave e fácil de digerir.",
    "tags": "maçã cozida diarreia estômago sensível dieta",
    "ingredientes": "1 maçã\nUm pouco de água\nCanela (opcional)",
    "preparacao": "Descascar, tirar o miolo e cortar a maçã. Cozer em pouca água até ficar macia.",
    "uso": "Comer morna, em pequenas porções.",
    "cuidados": "Se a diarreia durar mais de 48 horas, houver febre ou sangue, ou se for num bebé, criança pequena ou idoso, procurar o médico."
  },
  {
    "nome": "Ameixas secas de molho",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Intestino preguiçoso e prisão de ventre ligeira.",
    "tags": "ameixa seca prisão de ventre intestino obstipação",
    "ingredientes": "4 a 5 ameixas secas\n1 chávena de água morna",
    "preparacao": "Deixar as ameixas de molho durante a noite, tapadas.",
    "uso": "Comer as ameixas e beber a água em jejum. Beber bastante água ao longo do dia.",
    "cuidados": "Aumentar a fibra e a água é o primeiro passo. Se a prisão de ventre for persistente ou houver dor, sangue ou perda de peso, consultar o médico."
  },
  {
    "nome": "Linhaça de molho",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Prisão de ventre ligeira e estômago irritado.",
    "tags": "linhaça sementes prisão de ventre intestino fibra mucilagem",
    "ingredientes": "1 colher de sopa de sementes de linhaça\n1 chávena de água",
    "preparacao": "Deixar as sementes na água durante 8 horas, ou de um dia para o outro.",
    "uso": "Beber tudo, com as sementes, em jejum. Acompanhar com muita água ao longo do dia.",
    "cuidados": "Beber água suficiente, senão a linhaça pode agravar a prisão de ventre. Dar um intervalo de 2 horas em relação a outros medicamentos. Evitar se houver obstrução intestinal."
  },
  {
    "nome": "Bicarbonato de sódio em água",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Azia ocasional depois de refeições pesadas.",
    "tags": "bicarbonato azia acidez estômago",
    "ingredientes": "½ colher de chá de bicarbonato de sódio\n1 copo de água",
    "preparacao": "Dissolver bem o bicarbonato na água.",
    "uso": "Beber devagar, só de vez em quando.",
    "cuidados": "Não usar com frequência nem em quem tem hipertensão, problemas renais ou cardíacos, ou dieta com pouco sal. Azia frequente: consultar o médico."
  },
  {
    "nome": "Orégãos (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Digestão lenta e gases, na tradição mediterrânica.",
    "tags": "orégãos orégão digestão gases infusão",
    "ingredientes": "1 colher de chá de orégãos secos\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena depois da refeição, por poucos dias.",
    "cuidados": "Evitar na gravidez e na amamentação em quantidades de uso medicinal. Não usar o óleo essencial por via interna."
  },
  {
    "nome": "Dente-de-leão (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Digestão e apoio ao fígado, na tradição popular. Também usado como diurético suave.",
    "tags": "dente-de-leão fígado digestão diurético",
    "ingredientes": "1 colher de chá de folhas ou raiz secas de dente-de-leão\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena por dia, durante 2 a 3 semanas.",
    "cuidados": "Não usar com pedras na vesícula, obstrução biliar ou problemas renais. Atenção a diuréticos, a lítio e a anticoagulantes. Evitar na gravidez."
  },
  {
    "nome": "Alcachofra (infusão de folhas)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Digestão pesada e gorduras, na tradição popular.",
    "tags": "alcachofra fígado digestão gordura folhas",
    "ingredientes": "1 colher de chá de folhas secas de alcachofra\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena antes ou depois da refeição principal.",
    "cuidados": "Não usar com pedras na vesícula ou obstrução biliar, nem na gravidez ou amamentação. Alergia a plantas da família das margaridas: evitar."
  },
  {
    "nome": "Passiflora (infusão)",
    "cat": "saude",
    "grupo": "Calma e sono",
    "serve": "Nervosismo, agitação e dificuldade em adormecer.",
    "tags": "passiflora maracujá nervos sono ansiedade",
    "ingredientes": "1 colher de chá de folhas secas de passiflora\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena ao fim do dia ou 1 hora antes de deitar.",
    "cuidados": "Pode dar sonolência: não conduzir. Evitar com sedativos, ansiolíticos e antidepressivos, na gravidez e na amamentação."
  },
  {
    "nome": "Almofada de alfazema",
    "cat": "saude",
    "grupo": "Calma e sono",
    "serve": "Perfumar a cama e ajudar a relaxar antes de dormir.",
    "tags": "alfazema almofada saquinho sono cheiro",
    "ingredientes": "2 punhados de flores secas de alfazema\n1 saquinho de pano",
    "preparacao": "Encher o saquinho com as flores e coser ou atar bem.",
    "uso": "Colocar debaixo da almofada ou na mesa de cabeceira. Renovar a cada 6 meses.",
    "cuidados": "Manter longe de crianças pequenas e de animais. Não usar óleo em contacto direto com a pele sem diluir."
  },
  {
    "nome": "Banho de camomila",
    "cat": "limpeza",
    "grupo": "Banhos",
    "serve": "Banho tradicional de calma, para pele sensível e para relaxar.",
    "tags": "banho camomila calma relaxar pele sensível",
    "ingredientes": "1 punhado de flores de camomila\n1 litro de água",
    "preparacao": "Ferver a água, deitar sobre as flores, tapar e deixar repousar 15 minutos. Coar.",
    "uso": "Deitar a infusão na água do banho, ou usar no fim do banho, depois do duche.",
    "cuidados": "Testar numa pequena zona da pele. Evitar se tiver alergia a plantas da família das margaridas."
  },
  {
    "nome": "Banho de erva-cidreira",
    "cat": "limpeza",
    "grupo": "Banhos",
    "serve": "Banho tradicional de suavidade, para acalmar ao fim do dia.",
    "tags": "banho erva-cidreira cidreira calma suavidade",
    "ingredientes": "1 punhado de folhas de erva-cidreira\n1 litro de água",
    "preparacao": "Ferver a água, deitar sobre as folhas, tapar e deixar repousar 15 minutos. Coar.",
    "uso": "Usar na água do banho, morna.",
    "cuidados": "Evitar água muito quente. Se houver irritação na pele, parar."
  },
  {
    "nome": "Banho de eucalipto",
    "cat": "limpeza",
    "grupo": "Banhos",
    "serve": "Banho tradicional de frescura, para tempo frio e peito carregado.",
    "tags": "banho eucalipto frescura frio nariz",
    "ingredientes": "1 punhado de folhas de eucalipto\n1 litro de água",
    "preparacao": "Ferver as folhas na água durante 5 minutos. Tapar e deixar repousar 10 minutos. Coar.",
    "uso": "Juntar à água do banho, que deve estar morna.",
    "cuidados": "Não usar em crianças pequenas nem em quem tem asma sem falar com o médico."
  },
  {
    "nome": "Compressa de camomila para os olhos",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Olhos cansados ou ligeiramente irritados.",
    "tags": "camomila olhos cansados compressa vermelhidão",
    "ingredientes": "1 saquinho ou 1 colher de chá de camomila\n1 chávena de água a ferver\n2 discos de algodão",
    "preparacao": "Fazer a infusão, coar muito bem e deixar arrefecer por completo, até ficar fria.",
    "uso": "Molhar os discos, espremer e pousar sobre os olhos fechados durante 10 minutos.",
    "cuidados": "Usar sempre uma infusão acabada de fazer e bem coada. Parar se houver ardor ou vermelhidão. Olho vermelho, com dor ou com secreção: consultar o médico."
  },
  {
    "nome": "Rodelas de pepino",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Refrescar a pele e os olhos cansados.",
    "tags": "pepino olhos pele frescura inchaço",
    "ingredientes": "1 pepino frio",
    "preparacao": "Lavar e cortar em rodelas finas, depois de ter estado no frigorífico.",
    "uso": "Pousar sobre os olhos fechados durante 10 a 15 minutos.",
    "cuidados": "Lavar bem o pepino. Parar se houver irritação."
  },
  {
    "nome": "Óleo de amêndoas doces",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Hidratar a pele seca depois do banho.",
    "tags": "óleo amêndoas doces pele seca hidratar massagem",
    "ingredientes": "Óleo de amêndoas doces puro, para uso cosmético",
    "preparacao": "Aquecer uma pequena quantidade nas mãos.",
    "uso": "Aplicar sobre a pele ainda ligeiramente húmida, com massagem suave.",
    "cuidados": "Não usar em quem tem alergia a frutos secos."
  },
  {
    "nome": "Máscara de mel e iogurte",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Nutrir e suavizar a pele do rosto.",
    "tags": "mel iogurte máscara rosto pele nutrir",
    "ingredientes": "1 colher de sopa de iogurte natural\n1 colher de chá de mel",
    "preparacao": "Misturar os dois ingredientes até ficar uma pasta lisa.",
    "uso": "Aplicar no rosto limpo durante 10 minutos e enxaguar com água morna. 1 vez por semana.",
    "cuidados": "Testar numa pequena zona antes de usar. Evitar se tiver alergia a produtos lácteos ou ao mel."
  },
  {
    "nome": "Água de rosas (tónico)",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Refrescar e tonificar a pele.",
    "tags": "água de rosas tónico rosto pele fresco",
    "ingredientes": "1 punhado de pétalas de rosa não tratadas\n1 chávena de água",
    "preparacao": "Ferver a água, deitar sobre as pétalas, tapar e deixar arrefecer. Coar e guardar no frigorífico.",
    "uso": "Aplicar com um disco de algodão no rosto limpo. Usar em 2 a 3 dias.",
    "cuidados": "Usar só rosas sem pesticidas. Fazer pequenas quantidades e guardar no frigorífico, por pouco tempo."
  },
  {
    "nome": "Gel de linhaça para o cabelo",
    "cat": "saude",
    "grupo": "Cabelo e cuidados do corpo",
    "serve": "Definir e hidratar o cabelo, de forma natural.",
    "tags": "linhaça gel cabelo cachos hidratar",
    "ingredientes": "2 colheres de sopa de linhaça\n2 chávenas de água",
    "preparacao": "Cozer a linhaça na água em lume brando, mexendo, até ficar com consistência de gel (cerca de 10 minutos). Coar ainda quente e deixar arrefecer.",
    "uso": "Aplicar no cabelo húmido, em pequena quantidade.",
    "cuidados": "Guardar no frigorífico e usar em 5 a 7 dias. Testar antes numa pequena zona."
  },
  {
    "nome": "Enxaguamento de alecrim para o cabelo",
    "cat": "saude",
    "grupo": "Cabelo e cuidados do corpo",
    "serve": "Dar brilho e frescura ao cabelo e ao couro cabeludo.",
    "tags": "alecrim cabelo enxaguar brilho couro cabeludo",
    "ingredientes": "1 punhado de alecrim\n1 litro de água",
    "preparacao": "Ferver a água, deitar sobre o alecrim, tapar e deixar arrefecer. Coar.",
    "uso": "Passar no cabelo depois de lavar e não enxaguar.",
    "cuidados": "Evitar no couro cabeludo se estiver ferido ou irritado."
  },
  {
    "nome": "Compressa quente de sementes",
    "cat": "saude",
    "grupo": "Dores e músculos",
    "serve": "Tensão muscular e dores no pescoço ou nas costas.",
    "tags": "compressa quente dor costas pescoço músculos saquinho",
    "ingredientes": "1 saquinho de pano com arroz ou sementes",
    "preparacao": "Aquecer o saquinho no micro-ondas 1 a 2 minutos. Verificar a temperatura na parte interior do pulso.",
    "uso": "Aplicar sobre a zona, com um pano fino pelo meio, 15 a 20 minutos.",
    "cuidados": "Não aplicar em pele irritada, inchada ou com ferida, nem em pessoas com diminuição de sensibilidade. Se a dor for forte ou persistente, procurar o médico."
  },
  {
    "nome": "Compressa fria",
    "cat": "saude",
    "grupo": "Dores e músculos",
    "serve": "Pancadas recentes e inchaço ligeiro nas primeiras horas.",
    "tags": "frio gelo pancada inchaço compressa entorse",
    "ingredientes": "Gelo ou saco de gelo\n1 pano fino",
    "preparacao": "Envolver o gelo no pano. Nunca pôr o gelo diretamente na pele.",
    "uso": "Aplicar 10 a 15 minutos, com pausas. Pode repetir várias vezes ao dia.",
    "cuidados": "Se houver dor forte, deformação, impossibilidade de mexer o membro ou pancada na cabeça, procurar o médico."
  },
  {
    "nome": "Folha de couve nas articulações",
    "cat": "saude",
    "grupo": "Dores e músculos",
    "serve": "Receita popular para articulações doridas e inchadas.",
    "tags": "couve folha articulação joelho dor inchaço",
    "ingredientes": "2 a 3 folhas de couve galega ou lombarda",
    "preparacao": "Retirar o talo grosso, lavar e passar com um rolo, ou amaciar com as mãos, até largar um pouco de sumo.",
    "uso": "Pôr sobre a zona dorida e prender com uma ligadura leve, durante 1 a 2 horas.",
    "cuidados": "Não usar em pele aberta ou irritada. Se a articulação estiver quente, vermelha ou muito inchada, consultar o médico."
  },
  {
    "nome": "Sais de Epsom (banho de pés ou de corpo)",
    "cat": "saude",
    "grupo": "Dores e músculos",
    "serve": "Relaxar músculos cansados depois de um dia longo.",
    "tags": "sais epsom magnésio banho pés músculos cansaço",
    "ingredientes": "2 colheres de sopa de sulfato de magnésio (sais de Epsom)\n1 bacia ou banheira de água morna",
    "preparacao": "Dissolver os sais na água morna.",
    "uso": "Mergulhar os pés ou o corpo durante 15 a 20 minutos, 1 a 2 vezes por semana.",
    "cuidados": "Evitar em pele com feridas, em problemas renais ou cardíacos, e na gravidez sem autorização do médico."
  },
  {
    "nome": "Arnica (uso externo)",
    "cat": "saude",
    "grupo": "Dores e músculos",
    "serve": "Pequenas pancadas e nódoas negras, na tradição popular.",
    "tags": "arnica nódoa negra pancada dor muscular pomada",
    "ingredientes": "Pomada ou gel de arnica de qualidade, do comércio",
    "preparacao": "Aplicar uma camada fina sobre a pele fechada, com massagem suave.",
    "uso": "1 a 2 vezes ao dia, até 7 dias.",
    "cuidados": "Nunca aplicar em pele aberta ou ferida, nem tomar por via oral. Parar se houver irritação. Não usar na gravidez sem falar com o médico."
  },
  {
    "nome": "Óleo de alecrim para massagem",
    "cat": "saude",
    "grupo": "Dores e músculos",
    "serve": "Músculos cansados e pernas pesadas.",
    "tags": "alecrim óleo massagem músculos pernas cansaço",
    "ingredientes": "2 colheres de sopa de azeite\n1 ramo de alecrim",
    "preparacao": "Aquecer o azeite em lume muito brando com o alecrim durante 10 minutos, sem fritar. Deixar arrefecer e coar.",
    "uso": "Massajar suavemente a zona, evitando o contacto com os olhos.",
    "cuidados": "Fazer só a quantidade que vai usar. Testar na pele antes. Evitar na gravidez e se tiver pele sensível ou eczema."
  },
  {
    "nome": "Vidros brilhantes com vinagre e água",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Limpar vidros e espelhos sem marcas.",
    "tags": "vinagre vidros espelhos janelas limpar",
    "ingredientes": "1 parte de vinagre branco\n1 parte de água\nPano de algodão limpo ou jornal",
    "preparacao": "Misturar o vinagre e a água num pulverizador.",
    "uso": "Pulverizar e limpar com o pano ou com jornal, em movimentos circulares.",
    "cuidados": "Não usar em mármore ou pedras naturais. Nunca misturar o vinagre com lixívia."
  },
  {
    "nome": "Bicarbonato de sódio e limão para tachos",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Tirar nódoas e gordura de tachos e panelas de aço.",
    "tags": "bicarbonato limão tachos panelas gordura limpar",
    "ingredientes": "2 colheres de sopa de bicarbonato de sódio\nSumo de ½ limão",
    "preparacao": "Fazer uma pasta com o bicarbonato e o limão.",
    "uso": "Esfregar com uma esponja macia, deixar atuar 10 minutos e enxaguar.",
    "cuidados": "Não usar em alumínio ou superfícies antiaderentes. Nunca misturar com lixívia."
  },
  {
    "nome": "Limão e sal para tábuas de cozinha",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Limpar e desodorizar tábuas de madeira.",
    "tags": "limão sal tábuas madeira cozinha limpar cheiro",
    "ingredientes": "1 limão\nSal grosso",
    "preparacao": "Polvilhar a tábua com sal e esfregar com meio limão cortado.",
    "uso": "Deixar atuar 5 a 10 minutos, enxaguar e secar bem.",
    "cuidados": "Secar sempre bem a madeira. Não deixar de molho."
  },
  {
    "nome": "Bicarbonato no frigorífico",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Absorver cheiros dentro do frigorífico.",
    "tags": "bicarbonato frigorífico cheiros desodorizar",
    "ingredientes": "1 tigela pequena\n3 colheres de sopa de bicarbonato de sódio",
    "preparacao": "Pôr o bicarbonato na tigela e colocar na prateleira.",
    "uso": "Trocar de 2 em 2 meses.",
    "cuidados": "Manter fora do alcance de crianças."
  },
  {
    "nome": "Borras de café como desodorizante",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Absorver cheiros em armários e frigoríficos.",
    "tags": "café borras desodorizar cheiros armário",
    "ingredientes": "Borras de café secas",
    "preparacao": "Espalhar as borras num tabuleiro e deixar secar bem durante 1 dia.",
    "uso": "Colocar numa tigela dentro do armário ou do frigorífico. Trocar de 2 em 2 semanas.",
    "cuidados": "Usar só borras bem secas, para não criar bolor."
  },
  {
    "nome": "Cobre e latão com limão e sal",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Dar brilho a objetos de cobre e de latão.",
    "tags": "cobre latão limão sal brilho limpar",
    "ingredientes": "½ limão\nSal fino",
    "preparacao": "Polvilhar o sal sobre a meia de limão.",
    "uso": "Esfregar o objeto com o limão, enxaguar e secar bem.",
    "cuidados": "Testar num ponto pequeno. Não usar em peças valiosas ou com verniz."
  },
  {
    "nome": "Vinagre para bolor e humidade",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Limpar manchas de bolor em superfícies duras.",
    "tags": "vinagre bolor humidade manchas casa de banho",
    "ingredientes": "Vinagre branco\nPano ou escova",
    "preparacao": "Pulverizar o vinagre sem diluir sobre a mancha.",
    "uso": "Deixar atuar 1 hora, esfregar e secar bem. Arejar sempre a divisão.",
    "cuidados": "Usar luvas e máscara em manchas grandes. Nunca misturar com lixívia. Bolor extenso: tratar a causa da humidade."
  },
  {
    "nome": "Aviso: nunca misturar produtos de limpeza",
    "cat": "limpeza",
    "grupo": "Limpeza doméstica",
    "serve": "Regra de segurança importante em toda a casa.",
    "tags": "aviso lixívia vinagre amoníaco misturar segurança",
    "ingredientes": "Lixívia\nVinagre\nAmoníaco\nÁlcool",
    "preparacao": "Nunca misturar a lixívia com vinagre, amoníaco, álcool ou outros produtos de limpeza: libertam gases tóxicos.",
    "uso": "Usar um produto de cada vez, com a divisão bem arejada, e enxaguar bem entre eles.",
    "cuidados": "Em caso de inalação de gases, sair para o ar livre e ligar o 112 ou o Centro de Informação Antivenenos (800 250 250)."
  },
  {
    "nome": "Sal grosso à entrada de casa",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Prática popular para proteger a casa e deixar o ambiente mais leve.",
    "tags": "sal grosso porta entrada proteção casa",
    "ingredientes": "1 pires\n1 punhado de sal grosso",
    "preparacao": "Pôr o sal no pires e colocar atrás da porta de entrada.",
    "uso": "Trocar o sal de 7 em 7 dias, ou quando tiver a sensação de que está pesado, e deitar fora com água corrente.",
    "cuidados": "Prática simbólica, sem efeito comprovado. Manter longe de animais e de crianças pequenas."
  },
  {
    "nome": "Pulverizador de alfazema para o ambiente",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Perfumar e refrescar a casa, e criar um ambiente calmo.",
    "tags": "alfazema pulverizador ambiente casa calma cheiro",
    "ingredientes": "1 colher de sopa de flores de alfazema\n1 chávena de água",
    "preparacao": "Fazer uma infusão forte, coar, deixar arrefecer e pôr num pulverizador.",
    "uso": "Pulverizar no ar e nos têxteis, longe de móveis delicados. Usar em 3 a 4 dias.",
    "cuidados": "Guardar no frigorífico. Evitar perto de animais pequenos e de pessoas com asma."
  },
  {
    "nome": "Hipericão ou erva-de-são-joão (atenção)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Muito popular, mas interage com muitos medicamentos: não é recomendada sem acompanhamento médico.",
    "tags": "hipericão erva-de-são-joão interações medicamentos antidepressivos pílula",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar sem indicação médica.",
    "uso": "Evitar.",
    "cuidados": "Reduz o efeito da pílula, de anticoagulantes, de antidepressivos e de muitos outros medicamentos. Pode causar sensibilidade ao sol."
  },
  {
    "nome": "Confrei (atenção)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Usado tradicionalmente em feridas, mas contém substâncias tóxicas para o fígado.",
    "tags": "confrei consolda feridas fígado tóxico",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar por via oral e não aplicar em feridas abertas.",
    "uso": "Evitar.",
    "cuidados": "O uso interno é desaconselhado. Mesmo no exterior, só em pele fechada e por pouco tempo."
  },
  {
    "nome": "Tussilagem (atenção)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Tradicional para a tosse, mas contém substâncias tóxicas para o fígado.",
    "tags": "tussilagem tosse tóxico fígado",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar em infusão.",
    "uso": "Evitar.",
    "cuidados": "Para a tosse, preferir malva, tomilho ou mel (maiores de 1 ano)."
  },
  {
    "nome": "Absinto (atenção)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Planta amarga tradicional, mas tóxica em doses não controladas.",
    "tags": "absinto tóxico amargo",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar em infusões caseiras.",
    "uso": "Evitar.",
    "cuidados": "Pode causar convulsões e danos no sistema nervoso. Não usar na gravidez."
  },
  {
    "nome": "Alcaçuz (uso prolongado, atenção)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Doce e muito usado, mas pode subir a tensão arterial em uso prolongado.",
    "tags": "alcaçuz tensão arterial hipertensão potássio",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar com frequência nem por longos períodos.",
    "uso": "Só ocasionalmente, e em pequenas quantidades.",
    "cuidados": "Evitar com hipertensão, problemas cardíacos ou renais, na gravidez e com diuréticos."
  },
  {
    "nome": "Chás para emagrecer e laxantes (atenção)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Misturas \"milagrosas\" vendidas como chá de emagrecer escondem muitas vezes laxantes fortes.",
    "tags": "emagrecer laxante sene chá dieta",
    "ingredientes": "Não aplicável",
    "preparacao": "Evitar misturas de origem duvidosa.",
    "uso": "Evitar.",
    "cuidados": "O uso prolongado de laxantes irrita o intestino e desequilibra sais minerais. Procurar sempre um profissional de saúde."
  },
  {
    "nome": "Antes de purificar: arejar, arrumar e limpar",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "O primeiro passo de qualquer purificação do ambiente é a limpeza simples e a luz.",
    "tags": "arejar arrumar limpar casa preparar purificação luz",
    "ingredientes": "Janelas abertas\nPano, água e detergente suave\nSacos para o que já não serve",
    "preparacao": "Abrir todas as janelas. Retirar o lixo, a roupa suja e o que está avariado ou já não serve. Limpar o pó e lavar o chão. Só depois fazer a purificação escolhida.",
    "uso": "Fazer de manhã, com luz do dia, e acabar com a casa arrumada e arejada.",
    "cuidados": "Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Limpeza do chão com ervas aromáticas",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Lavar a casa com água perfumada de ervas, ao jeito antigo, para a deixar fresca e leve.",
    "tags": "chão ervas aromáticas alecrim alfazema hortelã lavar casa",
    "ingredientes": "1 punhado de alecrim, alfazema ou hortelã\n2 litros de água\n1 colher de sopa de sal grosso",
    "preparacao": "Ferver a água, deitar sobre as ervas, tapar e deixar arrefecer. Coar, juntar o sal e misturar no balde de lavar o chão.",
    "uso": "Lavar o chão, de dentro para a porta da rua, e deixar secar com as janelas abertas.",
    "cuidados": "Não usar em pedra natural, madeira sem verniz ou mármore, que o sal pode danificar. Nunca misturar com lixívia ou amoníaco. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Defumação com sálvia seca",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Fumo suave de ervas secas para perfumar e acalmar o ambiente.",
    "tags": "sálvia defumação fumo ervas secas casa ambiente",
    "ingredientes": "1 molho de sálvia seca\n1 recipiente resistente ao fogo\n1 pouco de areia ou cinza no fundo",
    "preparacao": "Acender a ponta do molho, deixar arder uns segundos e apagar a chama, deixando só o fumo. Passar devagar pelos cantos e pelas portas, com a janela aberta.",
    "uso": "Apagar sempre bem no fim, na areia, e ter água por perto.",
    "cuidados": "Fogo e fumo: nunca deixar sem vigilância. Evitar com asma, alergias, crianças pequenas, grávidas e animais por perto, e junto de detetores de fumo. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Defumação da casa: por onde começar",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Ordem simples para uma defumação tranquila e segura.",
    "tags": "defumação casa ordem percurso segurança fumo",
    "ingredientes": "Ervas secas (alecrim, alfazema, louro)\nTacho ou barro resistente ao fogo\nCarvão próprio ou brasa pequena",
    "preparacao": "Abrir as janelas. Começar pelo fundo da casa e andar até à porta de entrada, passando por cada divisão, com o fumo a sair pela porta ou pela janela. Terminar à porta.",
    "uso": "Fazer 1 vez por mês ou depois de uma discussão ou visita pesada. Arejar bem no fim.",
    "cuidados": "Pôr o recipiente sobre uma superfície que não queime. Manter longe de cortinas, crianças e animais. Evitar em pessoas com problemas respiratórios. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Banho das sete ervas",
    "cat": "limpeza",
    "grupo": "Banhos",
    "serve": "Banho tradicional de renovação, com ervas de quintal.",
    "tags": "banho sete ervas renovação alecrim alfazema hortelã manjericão louro rosas",
    "ingredientes": "1 ramo de cada: alecrim, alfazema, hortelã, manjericão, louro, erva-cidreira e pétalas de rosa branca\n2 litros de água",
    "preparacao": "Ferver a água, deitar sobre as ervas, tapar e deixar repousar 15 a 20 minutos. Coar.",
    "uso": "Depois do duche habitual, deitar do pescoço para baixo, com calma, e deixar secar sem esfregar. Usar roupa clara e limpa.",
    "cuidados": "Testar primeiro numa pequena zona. Evitar em pele irritada, eczema ou alergia a alguma das plantas. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Como preparar um banho de ervas",
    "cat": "limpeza",
    "grupo": "Banhos",
    "serve": "Passos simples para qualquer banho de ervas da tradição popular.",
    "tags": "banho ervas preparar passos intenção",
    "ingredientes": "Ervas frescas ou secas\nPanela com tampa\nÁgua",
    "preparacao": "Escolher uma intenção simples (calma, ânimo, renovação). Ferver a água, deitar sobre as ervas, tapar e deixar repousar 15 minutos. Coar. Deixar morno.",
    "uso": "Usar depois do duche, do pescoço para baixo. Não usar sabonete a seguir. Deitar as ervas usadas na terra ou no jardim.",
    "cuidados": "Sem água muito quente. Parar se houver ardor ou comichão. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Cor das velas e as suas intenções",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Símbolos populares associados a cada cor de vela, para acompanhar um momento de oração, meditação ou calma.",
    "tags": "velas cores significado intenção branca azul verde",
    "ingredientes": "1 vela da cor escolhida\n1 base resistente ao calor",
    "preparacao": "Branca: paz e purificação. Azul: calma e serenidade. Verde: equilíbrio e esperança. Amarela: clareza e estudo. Rosa: carinho e afetos. Laranja: ânimo. Colocar sobre uma base estável e acender com uma intenção simples.",
    "uso": "Acompanhar com respiração calma, durante 5 a 10 minutos.",
    "cuidados": "Nunca deixar uma vela acesa sem vigilância. Manter longe de cortinas, crianças e animais, e apagar antes de sair ou de dormir. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Sol, ar fresco e movimento",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Os gestos mais simples: abrir janelas, deixar entrar o sol e dar movimento ao que está parado.",
    "tags": "sol ar fresco movimento janelas casa parada",
    "ingredientes": "Janelas abertas\nLuz natural",
    "preparacao": "Abrir janelas e cortinas todos os dias, pelo menos 15 minutos. Mudar um móvel ou um quadro de sítio de vez em quando. Dar lugar ao que está a ser usado.",
    "uso": "Todos os dias, de preferência de manhã.",
    "cuidados": "Para além do significado simbólico, ar fresco e luz natural fazem bem à saúde e ao ânimo."
  },
  {
    "nome": "Palmas e sons nos cantos",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Costume popular de bater palmas ou tocar um sino nos cantos para \"quebrar\" o ambiente parado.",
    "tags": "palmas sino som cantos ambiente parado",
    "ingredientes": "Palmas ou um sino pequeno",
    "preparacao": "Percorrer a casa, de divisão em divisão, batendo palmas ou tocando o sino nos cantos e atrás das portas, com atenção ao som.",
    "uso": "Fazer depois da limpeza, 1 vez por semana ou quando a casa estiver pesada.",
    "cuidados": "Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Plantas amigas da casa",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Plantas tradicionalmente postas à porta e nas janelas para dar vida e frescura.",
    "tags": "plantas casa porta janela alecrim manjericão proteção vaso",
    "ingredientes": "Alecrim, manjericão, alfazema ou hortelã em vaso\nTerra e luz",
    "preparacao": "Pôr um vaso de alecrim ou de manjericão à porta ou na janela. Regar com regularidade e retirar folhas secas.",
    "uso": "Escolher plantas que se consigam manter vivas, com luz adequada.",
    "cuidados": "Algumas plantas de interior são tóxicas para animais e crianças. Confirmar antes de escolher. Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Antes de mudar de casa: limpeza do ambiente",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Passos práticos e simbólicos para entrar numa casa nova com leveza.",
    "tags": "mudar casa nova limpeza mudança ambiente",
    "ingredientes": "Panos e água\nSal grosso\nErvas aromáticas",
    "preparacao": "Antes de arrumar, abrir tudo, limpar bem as paredes, janelas e armários e lavar o chão com água e ervas. Fazer uma defumação suave, de dentro para a porta. Trazer primeiro um objeto querido e uma planta.",
    "uso": "Fazer no primeiro dia, antes de levar os móveis.",
    "cuidados": "Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Limpar o espaço de trabalho",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Rotina simples para o escritório ou a loja ficarem leves e organizados.",
    "tags": "trabalho escritório loja limpar organizar ambiente",
    "ingredientes": "Panos, vinagre branco e água\nUm pouco de alfazema ou alecrim",
    "preparacao": "Limpar a secretária e o balcão. Arrumar papéis e gavetas. Abrir a janela. Passar um pano húmido com um pouco de alfazema ou alecrim.",
    "uso": "Fazer à sexta-feira ao fim do dia ou à segunda de manhã.",
    "cuidados": "Prática simbólica e de bem-estar da tradição popular, sem efeito comprovado cientificamente. Não substitui o acompanhamento médico nem psicológico."
  },
  {
    "nome": "Produtos químicos não são limpeza energética",
    "cat": "limpeza",
    "grupo": "Limpeza da casa e do ambiente",
    "serve": "Aviso importante: certos produtos usados em tradições antigas são perigosos.",
    "tags": "amoníaco creolina lixívia químicos perigo aviso",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar produtos como amoníaco, creolina ou lixívia misturados, nem em contacto com a pele. Para uma limpeza simbólica, bastam água, sal e ervas.",
    "uso": "Evitar sempre misturas de produtos de limpeza e usar a casa bem arejada.",
    "cuidados": "Em caso de inalação ou de ingestão acidental, ligar para o Centro de Informação Antivenenos: 800 250 250, ou para o 112."
  },
  {
    "nome": "Carqueja (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Planta amarga da serra, tradicional para a digestão lenta.",
    "tags": "carqueja digestão amargo serra estômago fígado",
    "ingredientes": "1 colher de chá de ramos secos de carqueja\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena depois da refeição, por poucos dias.",
    "cuidados": "Quem tem diabetes ou toma medicação para a glicemia deve falar com o médico. Evitar na gravidez, na amamentação e em doenças do fígado."
  },
  {
    "nome": "Hortelã-comum (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Digestão lenta e enjoo ligeiro, mais suave do que a hortelã-pimenta.",
    "tags": "hortelã infusão digestão enjoo gases",
    "ingredientes": "1 colher de sopa de folhas frescas de hortelã\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena depois das refeições.",
    "cuidados": "Evitar em quem tem refluxo forte. Em bebés e crianças pequenas, não usar óleos essenciais de hortelã."
  },
  {
    "nome": "Casca de laranja seca (infusão)",
    "cat": "saude",
    "grupo": "Digestão",
    "serve": "Digestão lenta e uma bebida suave e perfumada para o fim do dia.",
    "tags": "laranja casca seca infusão digestão suave",
    "ingredientes": "A casca de 1 laranja biológica, seca\n1 chávena de água a ferver",
    "preparacao": "Secar a casca ao ar, em pedaços pequenos. Deitar a água a ferver, tapar e deixar repousar 10 minutos. Coar.",
    "uso": "1 chávena depois da refeição.",
    "cuidados": "Usar só laranjas sem tratamentos na casca. Evitar no refluxo, se a laranja agravar os sintomas."
  },
  {
    "nome": "Cavalinha (infusão)",
    "cat": "saude",
    "grupo": "Rins, circulação e retenção",
    "serve": "Tradicionalmente usada como diurético suave e para retenção de líquidos ligeira.",
    "tags": "cavalinha diurético retenção líquidos rins",
    "ingredientes": "1 colher de chá de cavalinha seca\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena por dia, durante 2 a 3 semanas, com pausas.",
    "cuidados": "Não usar em doenças do coração ou dos rins, nem com diuréticos ou lítio. Evitar na gravidez, na amamentação e em crianças. Não usar por tempo prolongado."
  },
  {
    "nome": "Urtiga (infusão)",
    "cat": "saude",
    "grupo": "Rins, circulação e retenção",
    "serve": "Tradicional como tónico suave em períodos de cansaço e para a retenção de líquidos.",
    "tags": "urtiga tónico cansaço diurético infusão",
    "ingredientes": "1 colher de chá de folhas secas de urtiga\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena por dia, por 2 a 3 semanas.",
    "cuidados": "Evitar na gravidez, com anticoagulantes, antidiabéticos, diuréticos ou anti-hipertensores sem falar com o médico. Apanhar urtiga fresca só com luvas."
  },
  {
    "nome": "Salsa (infusão)",
    "cat": "saude",
    "grupo": "Rins, circulação e retenção",
    "serve": "Tradicionalmente usada para ajudar a eliminar líquidos, por poucos dias.",
    "tags": "salsa diurético retenção infusão rins",
    "ingredientes": "Um punhado pequeno de salsa fresca\n1 chávena de água a ferver",
    "preparacao": "Deitar a água a ferver sobre a planta, tapar e deixar repousar 5 a 10 minutos. Coar.",
    "uso": "1 chávena, por poucos dias.",
    "cuidados": "Evitar na gravidez, em doenças renais e com diuréticos. Não usar em grandes quantidades."
  },
  {
    "nome": "Malvaísco ou altéia (maceração)",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Suavizar a garganta seca e a tosse irritativa.",
    "tags": "altéia malvaísco maceração garganta seca tosse mucilagem",
    "ingredientes": "1 colher de chá de raiz seca de altéia\n1 chávena de água fria",
    "preparacao": "Deixar a raiz de molho na água fria durante cerca de 2 horas, mexendo algumas vezes. Coar e aquecer ligeiramente, sem ferver.",
    "uso": "1 chávena, 2 a 3 vezes ao dia.",
    "cuidados": "Pode atrasar a absorção de outros medicamentos: tomar com 1 hora de intervalo. Quem tem diabetes deve ter cuidado."
  },
  {
    "nome": "Figos secos em leite",
    "cat": "saude",
    "grupo": "Tosse, garganta e defesas",
    "serve": "Receita antiga para a tosse e para a garganta irritada.",
    "tags": "figos secos leite tosse garganta",
    "ingredientes": "3 figos secos\n1 chávena de leite",
    "preparacao": "Cortar os figos em pedaços e cozer no leite em lume brando durante 10 minutos. Deixar amornar.",
    "uso": "Beber morno, 1 vez ao dia, por poucos dias.",
    "cuidados": "Não é indicado em intolerância à lactose. Cuidado em diabetes, por causa do açúcar dos figos."
  },
  {
    "nome": "Cravinho para dor de dentes",
    "cat": "saude",
    "grupo": "Boca e dentes",
    "serve": "Alívio passageiro, até ir ao dentista, de uma dor de dentes ligeira.",
    "tags": "cravinho cravo dor de dentes dentista boca",
    "ingredientes": "1 cravinho inteiro",
    "preparacao": "Mastigar de leve o cravinho para libertar o aroma e deixar encostado ao dente dorido durante alguns minutos.",
    "uso": "Só para aliviar até à consulta. Cuspir no fim.",
    "cuidados": "Não engolir em excesso e não aplicar nas gengivas feridas. Dor de dentes persistente, inchaço ou febre: ir ao dentista com urgência."
  },
  {
    "nome": "Infusão de camomila para as gengivas",
    "cat": "saude",
    "grupo": "Boca e dentes",
    "serve": "Gengivas irritadas ou sensíveis, em bochechos suaves.",
    "tags": "camomila gengivas bochechos boca irritada",
    "ingredientes": "1 colher de chá de camomila\n1 chávena de água a ferver",
    "preparacao": "Fazer a infusão, coar e deixar arrefecer até ficar morna.",
    "uso": "Bochechar 30 segundos, 2 a 3 vezes ao dia, e cuspir.",
    "cuidados": "Se as gengivas sangrarem com frequência, houver mau cheiro ou dor, consultar o dentista."
  },
  {
    "nome": "Queimadura ligeira: água fria corrente",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Primeiro cuidado numa queimadura pequena e superficial.",
    "tags": "queimadura água fria primeiros socorros pele",
    "ingredientes": "Água fria corrente",
    "preparacao": "Pôr de imediato a zona debaixo de água fria corrente (não gelada) durante 10 a 20 minutos. Retirar anéis ou relógios antes de inchar.",
    "uso": "Depois cobrir sem apertar com gaze limpa.",
    "cuidados": "Não aplicar pasta de dentes, manteiga, óleo ou gelo. Queimaduras maiores do que a palma da mão, na cara, nas mãos, nos genitais, com bolhas grandes, químicas ou elétricas: ir de imediato ao serviço de urgência (112)."
  },
  {
    "nome": "Picada de inseto: gelo e calma",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Aliviar a comichão e o inchaço de uma picada comum.",
    "tags": "picada inseto mosquito comichão gelo vinagre",
    "ingredientes": "Gelo envolvido num pano",
    "preparacao": "Retirar o ferrão, se existir, raspando com a unha ou um cartão. Lavar com água e sabão e aplicar o gelo durante 10 minutos.",
    "uso": "Repetir se necessário. Não coçar.",
    "cuidados": "Se houver falta de ar, inchaço da cara ou da língua, tonturas ou muitas picadas: ligar 112. Picada com vermelhidão que alastra ou com pus: consultar o médico."
  },
  {
    "nome": "Rosa-mosqueta (óleo)",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Hidratar a pele seca, depois do banho.",
    "tags": "rosa mosqueta óleo pele seca hidratar cicatriz",
    "ingredientes": "Óleo de rosa-mosqueta de qualidade",
    "preparacao": "Aquecer 2 a 3 gotas nas palmas das mãos.",
    "uso": "Aplicar em pele limpa e fechada, com massagem suave.",
    "cuidados": "Testar antes numa pequena zona. Não aplicar em feridas abertas."
  },
  {
    "nome": "Compressa de malva",
    "cat": "saude",
    "grupo": "Pele",
    "serve": "Pele irritada ou inchada de forma ligeira.",
    "tags": "malva compressa pele irritada inchaço",
    "ingredientes": "1 colher de sopa de flores ou folhas de malva\n1 chávena de água",
    "preparacao": "Fazer a infusão, coar e deixar arrefecer. Molhar um pano limpo.",
    "uso": "Aplicar 10 a 15 minutos, 2 vezes ao dia.",
    "cuidados": "Parar se houver mais irritação. Não aplicar em feridas abertas."
  },
  {
    "nome": "Loendro (planta tóxica)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Muito comum em jardins e estradas, mas é das plantas mais tóxicas.",
    "tags": "loendro tóxico jardim veneno",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar em infusões, banhos nem fumos, e não queimar.",
    "uso": "Evitar.",
    "cuidados": "Todas as partes são tóxicas, mesmo em pequenas quantidades. Em caso de ingestão ou de contacto, ligar 112 ou o Centro de Informação Antivenenos: 800 250 250."
  },
  {
    "nome": "Dedaleira (planta tóxica)",
    "cat": "saude",
    "grupo": "Plantas a evitar",
    "serve": "Muito bonita nos campos, mas muito perigosa se ingerida.",
    "tags": "dedaleira digitalis tóxico coração veneno",
    "ingredientes": "Não aplicável",
    "preparacao": "Não usar em infusões nem confundir com outras plantas.",
    "uso": "Evitar.",
    "cuidados": "Pode causar arritmias graves e ser fatal. Em caso de ingestão ligar 112 ou o Centro de Informação Antivenenos: 800 250 250."
  }
];

function resposta(status, obj) {
  return { statusCode: status, headers: cors, body: JSON.stringify(obj) };
}

function slug(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Grupos para pesquisar por categorias (a Hikari pode escolher outro nas receitas próprias).
const GRUPOS = [
  'Tosse, garganta e defesas', 'Digestão', 'Calma e sono', 'Dores e músculos', 'Rins, circulação e retenção', 'Boca e dentes', 'Pele',
  'Cabelo e cuidados do corpo', 'Banhos', 'Limpeza da casa e do ambiente', 'Limpeza doméstica',
  'Como preparar e guardar', 'Plantas a evitar', 'Outras'
];
function grupoDe(e) {
  if (e.grupo && GRUPOS.indexOf(e.grupo) >= 0) return e.grupo;
  const n = slug(e.nome);
  const tem = (...ws) => ws.some(w => n.indexOf(w) === 0);
  if (tem('arruda', 'poejo')) return 'Plantas a evitar';
  if (tem('aveia', 'aloe', 'calendula')) return 'Pele';
  if (tem('banho')) return 'Banhos';
  if (tem('chao-lavado', 'copo-de-agua', 'defumacao', 'incenso')) return 'Limpeza da casa e do ambiente';
  if (tem('alfazema', 'erva-cidreira', 'flor-de-laranjeira', 'tilia', 'valeriana', 'pes-em-agua')) return 'Calma e sono';
  if (tem('bochecho', 'cebola', 'malva', 'mel-com-limao', 'salvia', 'tomilho', 'eucalipto', 'alho')) return 'Tosse, garganta e defesas';
  if (tem('agua-de-arroz', 'alecrim', 'camomila', 'canela', 'funcho', 'gengibre', 'hortela', 'limao-com', 'marcela', 'erva-luisa')) return 'Digestão';
  return e.cat === 'limpeza' ? 'Limpeza da casa e do ambiente' : 'Outras';
}

function limpo(e, id, propria) {
  const t = (v, n) => String(v == null ? '' : v).slice(0, n);
  return {
    id, propria: !!propria, grupo: grupoDe(e),
    imagem: /^https:\/\//i.test(String(e.imagem || '')) ? String(e.imagem).slice(0, 500) : '',
    nome: t(e.nome, 120), cat: e.cat === 'limpeza' ? 'limpeza' : 'saude',
    serve: t(e.serve, 400), tags: t(e.tags, 300),
    ingredientes: t(e.ingredientes, 1200), preparacao: t(e.preparacao, 2000),
    uso: t(e.uso, 1200), cuidados: t(e.cuidados, 1600)
  };
}

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: cors, body: '' };
  if (event.httpMethod !== 'POST') return resposta(405, { error: 'Método não permitido.' });

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch (_) { body = {}; }
  if (body.tenantId && body.tenantId !== TENANT) return resposta(403, { error: 'Sem permissão.' });

  const db = admin.firestore();
  let modo = 'publico';

  const cab = event.headers['authorization'] || event.headers['Authorization'] || '';
  const token = cab.replace('Bearer ', '').trim();
  try {
    if (token) {
      const decoded = await admin.auth().verifyIdToken(token);
      if (decoded.tenantId !== TENANT) return resposta(403, { error: 'Sem permissão.' });
      modo = 'equipa';
    } else if (body.codigo) {
      const codigo = String(body.codigo).trim().toUpperCase();
      if (!/^[A-Z0-9]{6,40}$/.test(codigo)) return resposta(403, { error: 'Código inválido.' });
      const s = await db.collection('tenants').doc(TENANT).collection('reikiAccess').doc(codigo).get();
      if (!s.exists) return resposta(403, { error: 'Código inválido.' });
      modo = 'aluno';
    }
  } catch (e) {
    return resposta(401, { error: 'Sessão inválida.' });
  }

  try {
    let itens = BASE
      .map(e => limpo(e, 'b-' + slug(e.nome), false));

    // Receitas próprias da Hikari Fafe: a equipa vê-as na app (que as gere); alunos e
    // público só veem as que ela marcou como visíveis.
    if (modo !== 'equipa') {
      const t = await db.collection('tenants').doc(TENANT).get();
      const proprias = Array.isArray(t.exists && t.data().mesinhasCustom) ? t.data().mesinhasCustom : [];
      proprias
        .filter(e => e && e.nome && e.escondida !== true)
        .forEach(e => itens.push(limpo(e, 'c-' + String(e.id || slug(e.nome)).slice(0, 40), true)));
    }

    itens.sort((a, b) => slug(a.nome).localeCompare(slug(b.nome), 'pt'));
    return resposta(200, { ok: true, modo, itens });
  } catch (err) {
    console.error('mesinhas error:', err);
    return resposta(500, { error: 'Erro interno.' });
  }
};
