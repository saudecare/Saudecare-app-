// ╔══════════════════════════════════════════════════════════════════╗
// ║  MÓDULO: PESQUISA EMOCIONAL CLÍNICA                              ║
// ║  Adicionar este bloco ao final do <script> em app.html║
// ║  NOTA: expõe todas as funções via window.X para <script module>  ║
// ╚══════════════════════════════════════════════════════════════════╝

// ─── DADOS BASE ───────────────────────────────────────────────────

const PE_CAT = [
  { id:'vital', name:'Pontos Vitais (7)', cor:'#16a34a', points:[
    {id:'v1',name:'Topo da Cabeça (Coroa)',x:100,y:10,organ:'Pineal',desc:'Vazio existencial, crise de fé.',r:'Tens sentido que a tua vida perdeu o rumo?'},
    {id:'v2',name:'Pescoço',x:100,y:55,organ:'Tiroide',desc:'Silenciamento forçado.',r:'Quantas vezes tens engolido a tua verdade?'},
    {id:'v3',name:'Coração (Centro do peito)',x:100,y:115,organ:'Timo/Coração',desc:'Mágoas e isolamento.',r:'Sentes que fechaste o teu peito para te protegeres?'},
    {id:'v4',name:'Boca do Estômago',x:100,y:140,organ:'Estômago',desc:'Dificuldade de aceitação.',r:'Existe algo recente que não estás a conseguir digerir?'},
    {id:'v5',name:'Plexo Solar',x:100,y:160,organ:'Fígado/Pâncreas',desc:'Perda de poder e controlo.',r:'Tens sentido necessidade de controlar tudo à tua volta?'},
    {id:'v6',name:'Esplénico',x:100,y:185,organ:'Baço/Reprodutor',desc:'Bloqueio de criatividade/prazer.',r:'Permites-te sentir prazer nas pequenas coisas?'},
    {id:'v7',name:'Raiz',x:100,y:215,organ:'Base Pélvica',desc:'Insegurança material e territorial.',r:'Sentes que não tens estabilidade para avançar?'}
  ]},
  { id:'impact', name:'Pontos de Entrada (13)', cor:'#b45309', points:[
    {id:'i1',name:'Topo da Cabeça',x:100,y:10,organ:'Vértice',desc:'Choque existencial.',r:'Houve algum acontecimento súbito que te fez questionar tudo?'},
    {id:'i2',name:'Ombro Direito',x:132,y:70,organ:'Articulação Dir',desc:'Carga exterior.',r:'Estás a carregar responsabilidades de outros nas tuas costas?'},
    {id:'i3',name:'Ombro Esquerdo',x:68,y:70,organ:'Articulação Esq',desc:'Carga afetiva.',r:'Tens tentado salvar toda a tua família?'},
    {id:'i4',name:'Costelas Direitas',x:129,y:140,organ:'Tórax Dir',desc:'Proteção exterior.',r:'De quem é que te estás a tentar proteger?'},
    {id:'i5',name:'Costelas Esquerdas',x:71,y:140,organ:'Tórax Esq',desc:'Proteção íntima.',r:'Que ferida íntima tentas esconder para não voltar a doer?'},
    {id:'i6',name:'Mão Direita',x:165,y:190,organ:'Ext. Dir',desc:'Ação bloqueada.',r:'O que gostarias de fazer no mundo, mas não tens tido força?'},
    {id:'i7',name:'Mão Esquerda',x:35,y:190,organ:'Ext. Esq',desc:'Retenção afetiva.',r:'Existe alguém do passado que ainda não conseguiste largar?'},
    {id:'i8',name:'Anca Direita',x:125,y:195,organ:'Pélvis Dir',desc:'Impasse material.',r:'O que te impede de dar o próximo passo na carreira?'},
    {id:'i9',name:'Anca Esquerda',x:75,y:195,organ:'Pélvis Esq',desc:'Impasse afetivo.',r:'Sentes-te paralisado perante uma decisão familiar?'},
    {id:'i10',name:'Joelho Direito',x:126,y:285,organ:'Joelho Dir',desc:'Resistência.',r:'A que exigência exterior tens resistido em dobrar-te?'},
    {id:'i11',name:'Joelho Esquerdo',x:74,y:285,organ:'Joelho Esq',desc:'Humilhação.',r:'Sentiste-te humilhado por alguém muito próximo?'},
    {id:'i12',name:'Pé Direito',x:122,y:375,organ:'Pé Dir',desc:'Dúvida material.',r:'Sentes-te perdido sem saber que direção profissional tomar?'},
    {id:'i13',name:'Pé Esquerdo',x:78,y:375,organ:'Pé Esq',desc:'Desenraizamento.',r:'Tens a sensação de que não pertences ao teu núcleo?'}
  ]},
  { id:'lateral', name:'Leitura dos Lados', cor:'#b45309', points:[] },
  { id:'superior', name:'Eixo Superior', cor:'#1e3a8a', v:2, points:[
    {id:'N1',name:'Epífise',x:100,y:100,organ:'Pineal',desc:'Distúrbio circadiano.',r:'Como tem sido o teu sono?'},
    {id:'N2',name:'Hipotálamo',x:100,y:118,organ:'SNC',desc:'Alarme e fobias.',r:'Sentes o teu corpo sempre em alerta?'},
    {id:'N3',name:'Hipófise',x:100,y:136,organ:'Pituitária',desc:'Autoimagem fragilizada.',r:'Tens duvidado do teu próprio valor?'},
    {id:'N4',name:'Amígdalas',x:100,y:154,organ:'Garganta',desc:'Incapacidade de engolir.',r:'Existe alguma situação "entalada"?'},
    {id:'N5',name:'Paratiroides',x:100,y:173,organ:'Paratiroides',desc:'Fadiga e urgência.',r:'Vives numa luta constante contra o relógio?'},
    {id:'N6',name:'Timo',x:100,y:191,organ:'Timo',desc:'Carência de reconhecimento.',r:'Sentes que ninguém te valoriza?'},
    {id:'N7',name:'Glândulas Salivares e Lacrimais',x:100,y:209,organ:'G. Salivares',desc:'Choro retido.',r:'Quantas lágrimas já engoliste?'},
    {id:'N8',name:'Tiroide',x:100,y:227,organ:'Tiroide',desc:'Impotência em agir.',r:'As tuas ações parecem lentas?'},
    {id:'N9',name:'Esófago',x:100,y:245,organ:'Esófago',desc:'Engolir calado.',r:'Quantas vezes tens calado a tua própria voz?'}
  ]},
  { id:'central', name:'Eixo Central', cor:'#1e3a8a', v:3, points:[
    {id:'C1',name:'Vasos Linfáticos, Artérias e Veias',x:100,y:49,organ:'Linfáticos',desc:'Sobrecarga familiar.',r:'O sistema familiar pesa sobre ti?'},
    {id:'C2',name:'Intestino Grosso',x:100,y:69,organ:'Int. Grosso',desc:'Apego, culpas.',r:'O que precisas urgentemente de perdoar?'},
    {id:'C3',name:'Coração',x:100,y:92,organ:'Coração',desc:'Autoabandono.',r:'Tens-te abandonado para ser aceite?'},
    {id:'C4',name:'Brônquios',x:100,y:112,organ:'Brônquios',desc:'Invasão territorial.',r:'O teu espaço pessoal é invadido?'},
    {id:'C5',name:'Alvéolos Pulmonares',x:100,y:132,organ:'Pulmão',desc:'Receio de perda.',r:'Qual é o teu maior medo?'},
    {id:'C6',name:'Intestino Delgado',x:100,y:158,organ:'Int. Delgado',desc:'Crença na escassez.',r:'Acreditas que não há amor suficiente para ti?'},
    {id:'C7',name:'Baço',x:100,y:180,organ:'Baço',desc:'Cansaço relacional.',r:'Qual é a relação que te drena a energia?'},
    {id:'C8',name:'Fígado',x:100,y:208,organ:'Fígado',desc:'Raiva e injustiça.',r:'O que te foi tirado injustamente?'},
    {id:'C9',name:'Estômago',x:100,y:236,organ:'Estômago',desc:'Ansiedade mental.',r:'Digeres excessivamente preocupações?'},
    {id:'C10',name:'Duodeno',x:100,y:262,organ:'Duodeno',desc:'Frustração por perdas.',r:'Sentes-te bloqueado após uma frustração?'},
    {id:'C11',name:'Vesícula Biliar',x:100,y:291,organ:'Vesícula',desc:'Decisões adiadas.',r:'Que escolha continuas a adiar?'},
    {id:'C12',name:'Pâncreas',x:100,y:320,organ:'Pâncreas',desc:'Perda de doçura.',r:'Quando é que a vida perdeu a doçura?'}
  ]},
  { id:'inferior', name:'Eixo Inferior', cor:'#1e3a8a', v:3, points:[
    {id:'f1d',name:'Glândulas Mamárias (direita)',x:138,y:153,organ:'Perna direita',desc:'Conflitos no cuidar.',r:'Tens sentido exaustão na tua forma de cuidar?'},
    {id:'f1e',name:'Glândulas Mamárias (esquerda)',x:62,y:153,organ:'Perna esquerda',desc:'Conflitos afetivos.',r:'Sentes falta de carinho da infância?'},
    {id:'f2d',name:'Útero / Próstata (direita)',x:138,y:185,organ:'Perna direita',desc:'Invasão íntima.',r:'O teu espaço sagrado foi invadido?'},
    {id:'f2e',name:'Útero / Próstata (esquerda)',x:62,y:185,organ:'Perna esquerda',desc:'Perda estabilidade.',r:'Alguma separação fez desmoronar o teu lar?'},
    {id:'f3d',name:'Suprarrenais (direita)',x:138,y:216,organ:'Perna direita',desc:'Esgotamento alerta.',r:'O teu corpo já não tem reservas para lutar?'},
    {id:'f3e',name:'Suprarrenais (esquerda)',x:62,y:216,organ:'Perna esquerda',desc:'Exaustão forças.',r:'O que te fez desistir de lutar?'},
    {id:'f4d',name:'Testículos / Ovários (direita)',x:138,y:243,organ:'Perna direita',desc:'Lutos projetos.',r:'Que projeto profundo tiveste de ver morrer?'},
    {id:'f4e',name:'Testículos / Ovários (esquerda)',x:62,y:243,organ:'Perna esquerda',desc:'Perda de linhagem.',r:'Que perda a tua família ainda não curou?'},
    {id:'f5d',name:'Rim (direita)',x:138,y:276,organ:'Perna direita',desc:'Insegurança perdas.',r:'Tens medo de falhar financeiramente?'},
    {id:'f5e',name:'Rim (esquerda)',x:62,y:276,organ:'Perna esquerda',desc:'Quebra confiança.',r:'Foste atraiçoado por alguém?'},
    {id:'f6d',name:'Bexiga (direita)',x:138,y:304,organ:'Perna direita',desc:'Perda de rumo.',r:'Já não sabes que lugar ocupas na sociedade?'},
    {id:'f6e',name:'Bexiga (esquerda)',x:62,y:304,organ:'Perna esquerda',desc:'Espaço territorial.',r:'Sentes que não podes ser quem és?'}
  ]}
];

// Imagem grande do queixo, pescoço e ombros (vista de frente) para o Eixo Superior.
const PE_PESCOCO_SVG = `<defs>
<linearGradient id="pesc" x1="0" x2="1"><stop offset="0" stop-color="#e9c9b0"/><stop offset=".5" stop-color="#f4dcc8"/><stop offset="1" stop-color="#e9c9b0"/></linearGradient>
<linearGradient id="sombra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98f72" stop-opacity=".55"/><stop offset="1" stop-color="#b98f72" stop-opacity="0"/></linearGradient>
</defs>
<g stroke-linejoin="round" stroke-linecap="round">
<!-- pescoço e ombros -->
<path d="M 54 60 C 52 110 50 170 46 214 C 30 222 10 232 0 250 L 0 400 L 200 400 L 200 250 C 190 232 170 222 154 214 C 150 170 148 110 146 60 Z" fill="url(#pesc)" stroke="#c9a68a" stroke-width="1.5"/>
<!-- sombra por baixo do queixo -->
<path d="M 54 70 C 70 112 130 112 146 70 L 146 60 L 54 60 Z" fill="url(#sombra)" stroke="none"/>
<!-- esternocleidomastoideos -->
<path d="M 66 92 C 74 140 88 200 98 244" fill="none" stroke="#c9a68a" stroke-width="1.2" opacity=".7"/>
<path d="M 134 92 C 126 140 112 200 102 244" fill="none" stroke="#c9a68a" stroke-width="1.2" opacity=".7"/>
<!-- maçã de Adão -->
<path d="M 93 146 C 96 140 104 140 107 146 C 106 154 94 154 93 146 Z" fill="none" stroke="#c9a68a" stroke-width="1.1" opacity=".8"/>
<!-- clavículas -->
<path d="M 100 246 C 80 238 56 236 36 242" fill="none" stroke="#c9a68a" stroke-width="1.3" opacity=".8"/>
<path d="M 100 246 C 120 238 144 236 164 242" fill="none" stroke="#c9a68a" stroke-width="1.3" opacity=".8"/>
<!-- maxilar e queixo (parte de baixo do rosto) -->
<path d="M 14 0 C 16 40 34 72 62 86 C 78 94 90 98 100 98 C 110 98 122 94 138 86 C 166 72 184 40 186 0 Z" fill="url(#pesc)" stroke="#c9a68a" stroke-width="1.5"/>
<path d="M 62 86 C 78 94 90 98 100 98 C 110 98 122 94 138 86" fill="none" stroke="#a97f63" stroke-width="2" opacity=".55"/>
<!-- camisola polo -->
<path d="M 0 262 C 30 244 54 238 70 236 L 100 298 L 130 236 C 146 238 170 244 200 262 L 200 400 L 0 400 Z" fill="#8fb0c9" stroke="#6f8fa8" stroke-width="1.5"/>
<path d="M 46 226 L 70 236 L 100 298 L 62 270 Z" fill="#a9c4d8" stroke="#6f8fa8" stroke-width="1.5"/>
<path d="M 154 226 L 130 236 L 100 298 L 138 270 Z" fill="#a9c4d8" stroke="#6f8fa8" stroke-width="1.5"/>
<path d="M 48 230 L 66 241" fill="none" stroke="#1e3a8a" stroke-width="2"/>
<path d="M 152 230 L 134 241" fill="none" stroke="#1e3a8a" stroke-width="2"/>
</g>`;

// Contorno da Leitura dos Lados: percorre o corpo por fora, como se não tivesse braços.
const PE_LATERAL_CONTORNO = `<path d="M 100 9 A 26 26 0 0 1 110 59 L 110 66 L 136 66 C 144 95 138 160 129 185 L 130 285 L 131 376 C 144 376 154 382 154 390 C 154 394 150 395 146 395 L 114 395 C 111 392 111 386 111 380 L 104 285 L 100 196 L 96 285 L 89 380 C 89 386 89 392 86 395 L 54 395 C 50 395 46 394 46 390 C 46 382 56 376 69 376 L 70 285 L 71 185 C 62 160 56 95 64 66 L 90 66 L 90 59 A 26 26 0 0 1 100 9 Z" fill="none" stroke="#dc2626" stroke-width="9" stroke-linejoin="round" opacity=".22"/><path d="M 100 9 A 26 26 0 0 1 110 59 L 110 66 L 136 66 C 144 95 138 160 129 185 L 130 285 L 131 376 C 144 376 154 382 154 390 C 154 394 150 395 146 395 L 114 395 C 111 392 111 386 111 380 L 104 285 L 100 196 L 96 285 L 89 380 C 89 386 89 392 86 395 L 54 395 C 50 395 46 394 46 390 C 46 382 56 376 69 376 L 70 285 L 71 185 C 62 160 56 95 64 66 L 90 66 L 90 59 A 26 26 0 0 1 100 9 Z" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;

// Imagem grande do tronco, da cinta para cima, para o Eixo Central (igual na frente e nas costas).
const PE_CENTRAL_SVG = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="M 82 18 L 82 38 C 72 46 46 58 24 70 C 14 76 10 86 10 100 L 20 372 L 180 372 L 190 100 C 190 86 186 76 176 70 C 154 58 128 46 118 38 L 118 18 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<path d="M 34 170 L 32 368 M 166 170 L 168 368" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
<path d="M 100 40 L 100 368" fill="none" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="20" y="364" width="160" height="14" rx="3" fill="#64748b" stroke="#475569" stroke-width="1"/>
</g>
<text x="100" y="375" text-anchor="middle" font-size="7" font-weight="700" fill="white">CINTA</text>
<text x="100" y="11" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Da cinta para cima</text>`;

// Imagem grande da cinta para baixo (ancas, coxas e joelhos) para o Eixo Inferior (igual na frente e nas costas).
const PE_INFERIOR_SVG = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="M 28 26 C 18 60 16 110 26 170 C 30 220 34 280 38 330 C 40 360 42 385 44 400 L 86 400 C 86 385 86 360 84 330 C 84 280 92 210 99 150 L 100 26 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<path d="M 172 26 C 182 60 184 110 174 170 C 170 220 166 280 162 330 C 160 360 158 385 156 400 L 114 400 C 114 385 114 360 116 330 C 116 280 108 210 101 150 L 100 26 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<circle cx="62" cy="332" r="15" fill="none" stroke="#94a3b8" stroke-width="1" opacity=".8"/>
<circle cx="138" cy="332" r="15" fill="none" stroke="#94a3b8" stroke-width="1" opacity=".8"/>
<rect x="26" y="14" width="148" height="14" rx="3" fill="#64748b" stroke="#475569" stroke-width="1"/>
</g>
<text x="100" y="10" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Da cinta para baixo</text>
<text x="100" y="25" text-anchor="middle" font-size="7" font-weight="700" fill="white">CINTA</text>`;

const PE_MEDOS = [
  {name:"Medo da Pobreza",q:["Já atravessei fases em que o dinheiro foi motivo de grande aflição", "A relação com a figura paterna deixou-me marcas difíceis", "Lembro-me de épocas em que faltou o essencial lá em casa", "Acredito que o meu futuro vai ser de dificuldades", "Mesmo infeliz no trabalho, receio deixá-lo e ficar sem rendimento", "Uma despesa inesperada faz-me logo disparar o coração", "Pensar no futuro deixa-me muito apreensivo/a", "Alguém da minha família perdeu tudo por má gestão do dinheiro", "Não acredito que algum dia vá ter estabilidade financeira", "Em criança vi de perto o que é viver com pouco"]},
  {name:"Medo da Doença",q:["Marcar uma consulta médica deixa-me desconfortável", "Qualquer sinal novo no corpo leva-me logo a pesquisar", "Prefiro tratar-me sozinho/a a esperar por um diagnóstico", "Antes de um exame fico com muita ansiedade", "Só de imaginar uma doença grave sinto sofrimento", "Tenho medo de adoecer e de ter de fazer tratamentos", "Perdi pessoas que amava por causa de doença", "Quando o coração acelera, o meu pensamento vai logo para o pior", "Receio passar mal estando só, sem ninguém dar por isso", "Penso na minha saúde várias vezes ao longo do dia"]},
  {name:"Medo da Crítica",q:["Ser observado/a por outros deixa-me inquieto/a", "Gasto muita energia a imaginar o que pensam de mim", "Dou mais aos outros do que a mim próprio/a", "Neste momento não estou bem com a minha aparência", "Custa-me explicar claramente o que penso", "Cedo e faço o que pedem, mesmo discordando por dentro", "Sinto-me muitas vezes inseguro/a", "A forma como vejo o meu corpo causa-me desconforto", "Em sítios com muita gente sinto-me deslocado/a", "Tenho dificuldade em manter o olhar numa conversa"]},
  {name:"Medo da Morte",q:["Conduzir ou andar sozinho/a na rua dá-me insegurança", "Estar sozinho/a pesa-me", "Imagino com preocupação como será a minha vida na velhice", "Antes de começar algo, penso logo que pode correr mal", "Velórios e funerais custam-me muito", "Sinto-me vulnerável quando saio de casa", "Ficar a pensar em assaltos, agressões ou violência perturba-me", "Vivo com a cabeça no que pode acontecer amanhã", "Situações de perigo deixam-me paralisado/a ou em sobressalto", "A ideia de perder quem amo angustia-me"]},
  {name:"Medo de Relacionamento",q:["Nas relações sinto ciúmes e insegurança", "Preciso de agradar a quem amo para me sentir querido/a", "Duvido do meu próprio valor", "Desconfio das intenções de quem se aproxima de mim", "Uma desilusão amorosa fez-me preferir ficar sozinho/a", "Gestos de carinho muito intensos deixam-me desconfiado/a", "Sinto solidão mesmo rodeado/a de pessoas", "Convivo com um vazio interior que não passa", "Custa-me confiar nos outros", "Digo que sim quando por dentro queria dizer que não"]},
  {name:"Medo de Envelhecer",q:["Não me sinto bem com a minha imagem atual", "Acho que me estou a tornar menos interessante", "Temo esquecer-me de coisas importantes", "Sinto-me cansado/a quase sempre", "Ultimamente a vida parece-me sem brilho", "Tenho cada vez menos vontade de sair", "Sinto que ninguém me compreende", "Faço tudo ao meu alcance para chegar bem à velhice", "Imagino um futuro triste para mim", "Sinto que tenho de vigiar a minha saúde o tempo todo"]},
  {name:"Medo de Perder a Liberdade",q:["A rotina cansa-me depressa", "Pondero muito antes de assumir um compromisso", "Dificilmente aguento muito tempo ao lado da mesma pessoa", "Mudo de planos com facilidade, conforme me apetece", "Sinto-me mal quando me pressionam", "Reajo mal a ordens com que não concordo", "Incomoda-me que invadam a minha privacidade", "Prefiro mandar a ser mandado/a", "Tenho dificuldade em partilhar o que é meu e importante para mim", "Trocava um bom emprego pela minha liberdade sem hesitar"]}
];
const PE_ESCUDOS_Q = [
  {name:"Desvalorização",q:["Sinto que nada do que faço é suficientemente bom", "Comparo-me muito com os outros e saio a perder", "Custa-me reconhecer o que tenho de bom e o que já conquistei", "Tenho vergonha de me mostrar ou de dar a minha opinião", "Evito experimentar coisas novas por medo de falhar", "Críticas que ouvi no passado ainda me fazem duvidar de mim", "Sinto que, para os outros, nunca chego", "Quando erro, culpo-me durante muito tempo", "Esforço-me ao máximo para ser aceite", "Acho que tenho de merecer o carinho e a atenção que recebo"]},
  {name:"Desproteção",q:["Tenho receio de ser magoado/a ou abandonado/a", "Vivo em estado de alerta, à espera de que algo corra mal", "Mesmo ao pé de quem me é próximo, não me sinto seguro/a", "Custa-me confiar totalmente em alguém", "Houve momentos em que me senti sem ninguém", "Evito abrir-me para não me magoarem", "Sinto-me muitas vezes sozinho/a no mundo", "Sinto que ninguém me entende de verdade", "Já tive de me defender sozinho/a em situações difíceis", "Tenho medo de mostrar fragilidade"]},
  {name:"Sobrevivência",q:["Vivo com medo de perder tudo o que construí", "Preocupo-me muito com dinheiro e com a segurança material", "Sinto-me em alerta permanente, como se tudo pudesse desabar", "Mesmo quando está tudo bem, não consigo descontrair", "Preciso de controlar tudo para não me desequilibrar", "Houve momentos em que senti a minha sobrevivência em risco", "Sinto que não posso contar com ninguém", "Sinto-me ameaçado/a com facilidade", "Perante a incerteza fico muito ansioso/a", "Vivo em piloto automático só para dar conta de tudo"]},
  {name:"Impotência",q:["Sinto que não tenho força para mudar a minha vida", "Já me senti preso/a numa situação sem saída", "Quando algo corre mal, fico bloqueado/a", "Por mais que tente, sinto que nada muda", "Tenho dificuldade em tomar decisões importantes", "Já passei por momentos em que me senti totalmente impotente", "Sinto que os outros mandam demais na minha vida", "Desisti de sonhos por achar que não os conseguiria realizar", "O medo paralisa-me muitas vezes", "Fico a pensar no que podia ter feito de outra forma e não consigo agir"]},
  {name:"Perda",q:["Carrego uma dor funda por pessoas ou situações que perdi", "Sinto um vazio que não parece ter fim", "Custa-me largar o passado", "Despedidas são muito difíceis para mim", "Evito criar laços para não sofrer com perdas futuras", "Perdi alguém ou algo que era essencial para mim", "Revivo muitas vezes memórias de quem ou do que já se foi", "Tenho medo de perder quem amo", "Sinto-me rejeitado/a com facilidade, mesmo sem razão aparente", "Vivi experiências marcantes de abandono"]}
];
const PE_MEDOS_PADRAO = JSON.parse(JSON.stringify(PE_MEDOS));
const PE_ESCUDOS_PADRAO = JSON.parse(JSON.stringify(PE_ESCUDOS_Q));
const PE_ESCALA_MEDOS = ['1 😌 Discordo totalmente', '2 🙂 Discordo', '3 😐 Neutro', '4 😟 Concordo', '5 😰 Concordo totalmente'];
const PE_ESCALA_ESCUDOS = ['1 😌 Não me identifico nada', '2 😕 Tenho momentos em que me sinto assim', '3 😢 É exatamente o que sinto agora ou com frequência'];
const PE_EMOJI_BLOCO = { 'Medo da Pobreza':'💰', 'Medo da Doença':'🩺', 'Medo da Crítica':'🗣️', 'Medo da Morte':'🕊️', 'Medo de Relacionamento':'💔', 'Medo de Envelhecer':'⏳', 'Medo de Perder a Liberdade':'🦅', 'Desvalorização':'📉', 'Desproteção':'🛡️', 'Sobrevivência':'🔥', 'Impotência':'⛓️', 'Perda':'🥀' };
const peEmo = (n) => (PE_EMOJI_BLOCO[n] ? PE_EMOJI_BLOCO[n] + ' ' : '');
const peEmoX = (x) => (x.emoji ? x.emoji + ' ' : '');

// Soma por blocos e deteção do(s) mais forte(s). vals[b][q] = número (0 = por responder).
function peRanking(lista, vals, esc) {
  const r = lista.map((b, bi) => ({ nome: b.name, emoji: b.emoji || PE_EMOJI_BLOCO[b.name] || '', bloco: bi + 1, soma: (vals[bi] || []).reduce((a, v) => a + (parseInt(v, 10) || 0), 0), max: (b.q.length || 0) * (esc || 5) }));
  const max = Math.max.apply(null, r.map(x => x.soma));
  r.forEach(x => { x.dominante = max > 0 && x.soma === max; x.perto = max > 0 && !x.dominante && x.soma >= Math.ceil(max * 0.9); });
  return { itens: r, max };
}
function peRankingHtml(rk, maxBloco, rotulo) {
  if (!rk.max) return 'Aguarda preenchimento...';
  const dom = rk.itens.filter(x => x.dominante), perto = rk.itens.filter(x => x.perto);
  let h = `<div style="text-align:left;"><div style="font-weight:800;color:#1e3a8a;margin-bottom:8px;">${dom.length > 1 ? rotulo + ' dominantes (empate)' : rotulo + ' dominante'}: ${dom.map(x => peEmoX(x) + peEsc(x.nome)).join(' + ')} (${rk.max} pontos) 🏆</div>`;
  if (perto.length) h += `<div style="font-size:0.85rem;color:#92400e;margin-bottom:8px;">Também muito presente: ${perto.map(x => peEsc(x.nome) + ' (' + x.soma + ')').join(', ')}</div>`;
  rk.itens.slice().sort((a, b) => b.soma - a.soma).forEach(x => {
    const pct = Math.round(x.soma / (x.max || maxBloco || 1) * 100);
    h += `<div style="margin:5px 0;font-size:0.82rem;"><div style="display:flex;justify-content:space-between;"><span>${x.dominante ? '🏆 ' : ''}${peEmoX(x)}${peEsc(x.nome)}</span><b>${x.soma}/${x.max || maxBloco}</b></div><div style="background:#e2e8f0;border-radius:6px;height:8px;"><div style="width:${pct}%;background:${x.dominante ? '#1e3a8a' : (x.perto ? '#d97706' : '#94a3b8')};height:8px;border-radius:6px;"></div></div></div>`;
  });
  return h + '</div>';
}

const PE_FICHAS = {
  'pre-consulta':[{q:'Nome Completo'},{q:'Idade e Data de Nascimento'},{q:'Trabalha atualmente? Profissão?'},{q:'Estado Civil'},{q:'Tem irmãos?'},{q:'Qual a sua ordem de nascimento?'},{q:'Foi filho planeado?'},{q:'Acompanhamento médico ou terapêutico?'},{q:'Medicamentos para depressão ou ansiedade?'},{q:'Cite 3 dores físicas recorrentes:'},{q:'Sente-se mais ansioso ou desanimado?'},{q:'Quais os seus objetivos com esta consulta?'},{q:'Quais os 3 momentos mais difíceis que viveu?'}],
  'pos-consulta':[{q:'Como te sentiste desde a nossa última sessão?'},{q:'Notaste alterações nos sintomas físicos?'},{q:'Conseguiste realizar os exercícios propostos?'},{q:'Houve algum pico de stress nestes dias?'},{q:'O que gostarias de focar na sessão de hoje?'}],
  'crianca':[{q:'Nome e idade?'},{q:'Brincadeiras preferidas?'},{q:'O que gostas de fazer na escola?'},{q:'Quando te sentes triste ou com raiva, o que fazes?'},{q:'O que te deixa com medo?'},{q:'O que te deixa muito feliz?'}],
  'cuidador':[{q:'Nome do Cuidador e Parentesco'},{q:'Motivo da Consulta'},{q:'Eventos significativos relacionados à queixa?'},{q:'Complicações na gravidez ou parto?'},{q:'Desenvolvimento motor e linguagem?'},{q:'Como é o sono e a alimentação?'}]
};

const PE_ESCUDOS_AFINIDADES = {
  "Desproteção": { libera:"injustiça; insegurança; acusação; dúvida", afi:"«Decido transformar as vezes em que me senti sem proteção em força interior e segurança. Permito que a minha sensação de amparo e bem-estar volte e se fortaleça.»" },
  "Desvalorização": { libera:"inferioridade; baixa estima; incompreensão; insegurança; rejeição", afi:"«Decido transformar as vezes em que me senti menos valioso/a em força e confiança. Permito que a minha autoestima volte e se fortaleça.»" },
  "Impotência": { libera:"incapacidade; medo; insegurança; paralisia; pressão", afi:"«Deixo ir, com suavidade, as vezes em que me senti incapaz. Permito que em mim cresçam força, confiança e autonomia.»" },
  "Sobrevivência": { libera:"escassez; sufoco; indignação; pressão", afi:"«Decido transformar o medo e a insegurança de não conseguir sobreviver em força e resiliência. Permito que a minha sensação de segurança e de sustento volte e se fortaleça.»" },
  "Perda": { libera:"falta; separação; abandono; insegurança; rejeição; medo; incertezas", afi:"«Deixo ir, com suavidade, a dor, a tristeza e a sensação de perda. Permito que em mim entrem paz, amor e aceitação.»" }
};

const PE_CORPO_SVG = `<g fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"><circle cx="100" cy="35" r="22"/><rect x="94" y="56" width="12" height="14" rx="2"/><path d="M 68 70 L 132 70 C 140 95 134 160 125 185 L 75 185 C 66 160 60 95 68 70 Z"/><path d="M 68 70 L 46 135 L 38 190 L 30 190 L 40 130 L 64 70 Z"/><path d="M 132 70 L 154 135 L 162 190 L 170 190 L 160 130 L 136 70 Z"/><path d="M 76 185 L 74 285 L 72 375 L 84 375 L 92 285 L 97 185 Z"/><path d="M 124 185 L 126 285 L 128 375 L 116 375 L 108 285 L 103 185 Z"/><path d="M 162 190 L 170 190 C 175 198 176 212 173 224 C 171 232 164 234 161 227 C 158 216 159 202 162 190 Z"/><path d="M 38 190 L 30 190 C 25 198 24 212 27 224 C 29 232 36 234 39 227 C 42 216 41 202 38 190 Z"/><path d="M 116 375 L 128 375 C 140 375 148 381 148 389 L 118 389 C 116 386 116 381 116 375 Z"/><path d="M 84 375 L 72 375 C 60 375 52 381 52 389 L 82 389 C 84 386 84 381 84 375 Z"/><path d="M 161 200 C 155 204 154 212 158 218 M 39 200 C 45 204 46 212 42 218" fill="none"/></g>`;

// ─── ESTADO ───────────────────────────────────────────────────────

let peState = {};

function peReset() {
  peState = {
    patientId: null, patientName: '', step: '0', path: 2, notasSessao: { relato: '', notas: '' },
    quadrants: [], qIdx: 0, mappingData: {}, catId: 'vital',
    shieldCalc: 'Indefinido', finalShield: 'Não Especificado',
    hasBack: false, editMode: false, editPonto: null, formEditMode: false,
    formId: 'pre-consulta', activePoint: null,
    formsDB: null, appData: null,
  };
}
peReset();

// ─── ACESSO ───────────────────────────────────────────────────────

window.__peAtivo = false;

async function peVerificarAcesso() {
  if (tenantId() === 'hikari-terapias' || String(tenantId()).indexOf('pe-') === 0) { window.__peAtivo = true; return; }
  try {
    const snap = await db().doc(`tenants/${tenantId()}`).get();
    const d = snap.data() || {};
    window.__peAtivo = !!(d.modulos && d.modulos.pesquisaEmocional === true);
  } catch(_) { window.__peAtivo = false; }
}

function temPesquisaEmocional() {
  return tenantId() === 'hikari-terapias' || String(tenantId()).indexOf('pe-') === 0 || window.__peAtivo === true;
}

// ─── CONFIG LOCAL (por tenant) ────────────────────────────────────

// Posições dos pontos do mapa guardadas na conta ({id:[x,y]}), iguais em todos os dispositivos.
window.__pePosicoes = null;

// Chave sob a qual a posição de um ponto fica guardada (muda quando o desenho da categoria muda).
function peChavePos(id) {
  for (const c of PE_CAT) if (c.points.some(p => p.id === id)) return (c.v || 1) > 1 ? `${id}@${c.v}` : id;
  return id;
}

function peAplicarPosicoes(cfg) {
  const m = window.__pePosicoes;
  if (!m) return cfg;
  cfg.categories.forEach(cat => cat.points.forEach(pt => {
    const v = m[peChavePos(pt.id)];
    if (Array.isArray(v) && v.length === 2 && isFinite(v[0]) && isFinite(v[1])) { pt.x = +v[0]; pt.y = +v[1]; }
  }));
  return cfg;
}

function peLerConfig() {
  const c = peAplicarConhecimento(peAplicarPosicoes(peLerConfigBase()));
  const q = window.__peQ;
  if (q && q.forms) Object.keys(q.forms).forEach(k => { if (Array.isArray(q.forms[k])) c.forms[k] = JSON.parse(JSON.stringify(q.forms[k])); });
  return c;
}

// Posições já ajustadas neste dispositivo (diferentes das de origem).
function peMapaLocal() {
  const out = {};
  try {
    const saved = localStorage.getItem(`pe_cfg_${tenantId()}`);
    if (!saved) return out;
    const cfg = JSON.parse(saved);
    (cfg.categories || []).forEach(sc => {
      const def = PE_CAT.find(c => c.id === sc.id);
      if (!def || (sc.v || 1) !== (def.v || 1)) return;   // desenho antigo: não aproveitar
      (sc.points || []).forEach(pt => {
        const o = def.points.find(d => d.id === pt.id);
        if (o && (pt.x !== o.x || pt.y !== o.y)) out[peChavePos(pt.id)] = [pt.x, pt.y];
      });
    });
  } catch(_) {}
  return out;
}

let __peGravTimer = null;
function peGuardarPosicoesRemoto() {
  clearTimeout(__peGravTimer);
  __peGravTimer = setTimeout(async () => {
    try { await db().doc(`tenants/${tenantId()}`).update({ peMapaPosicoes: window.__pePosicoes || {} }); }
    catch(e) { console.warn('Posições do mapa guardadas só neste dispositivo:', e); }
  }, 700);
}

// Lê as posições guardadas na conta; se ainda não existirem, usa as que já foram ajustadas neste dispositivo.
async function peCarregarPosicoes() {
  try { const c = localStorage.getItem('pe_q_' + tenantId()); if (c && !window.__peQ) peAplicarQ(JSON.parse(c)); } catch(_) {}
  let remoto = null, leu = false;
  try {
    const snap = await db().doc(`tenants/${tenantId()}`).get();
    leu = true;
    const d = (snap && snap.data && snap.data()) || {};
    if (d.peAudios21 && typeof d.peAudios21 === 'object') window.__peAud21 = d.peAudios21;
    if (d.peQuestionarios && typeof d.peQuestionarios === 'object') peAplicarQ(d.peQuestionarios);
    if (d.peConhecimento && typeof d.peConhecimento === 'object') { window.__peConh = d.peConhecimento; try { localStorage.setItem('pe_conh_' + tenantId(), JSON.stringify(d.peConhecimento)); } catch(_) {} }
    if (d.peMapaPosicoes && typeof d.peMapaPosicoes === 'object' && Object.keys(d.peMapaPosicoes).length) remoto = d.peMapaPosicoes;
  } catch(_) {}
  if (remoto) { window.__pePosicoes = remoto; return; }
  const local = peMapaLocal();
  if (Object.keys(local).length) {
    window.__pePosicoes = local;
    if (leu) peGuardarPosicoesRemoto();
  }
}

// Se a configuração guardada tiver pontos diferentes dos atuais (ex.: Eixo Superior redesenhado), usa os atuais.
function peSanearConfig(cfg) {
  if (!cfg || !Array.isArray(cfg.categories)) return { categories: JSON.parse(JSON.stringify(PE_CAT)), forms: (cfg && cfg.forms) || JSON.parse(JSON.stringify(PE_FICHAS)) };
  const out = [];
  PE_CAT.forEach(def => {
    const sv = cfg.categories.find(c => c.id === def.id);
    const igual = sv && (sv.v || 1) === (def.v || 1) && Array.isArray(sv.points) && sv.points.length === def.points.length && def.points.every(d => sv.points.some(x => x.id === d.id));
    if (igual) {
      const novo = JSON.parse(JSON.stringify(def));
      novo.points.forEach(np => { const sp = sv.points.find(x => x.id === np.id); if (sp && isFinite(sp.x) && isFinite(sp.y)) { np.x = sp.x; np.y = sp.y; } });
      out.push(novo);
    } else out.push(JSON.parse(JSON.stringify(def)));
  });
  cfg.categories = out;
  return cfg;
}

function peLerConfigBase() {
  const key = `pe_cfg_${tenantId()}`;
  try {
    const saved = localStorage.getItem(key);
    if (saved) return peSanearConfig(JSON.parse(saved));
  } catch(_) {}
  return { categories: JSON.parse(JSON.stringify(PE_CAT)), forms: JSON.parse(JSON.stringify(PE_FICHAS)) };
}

function peGuardarConfig(cfg) {
  try { localStorage.setItem(`pe_cfg_${tenantId()}`, JSON.stringify(cfg)); } catch(_) {}
  if (cfg && cfg.forms) { const d = peQDados(); d.forms = JSON.parse(JSON.stringify(cfg.forms)); peQPersistir(); }
}

// ─── VISTA PRINCIPAL ──────────────────────────────────────────────

async function renderPesquisaEmocional(main) {
  if (!main) main = document.querySelector('main, #main, .main-content') || document.body;
  if (!temPesquisaEmocional()) { renderSolicitarPE(main); return; }
  peReset();
  await peCarregarPosicoes();
  main.innerHTML = `
    <div style="max-width:900px;margin:0 auto;padding:0 4px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:linear-gradient(135deg,#1e3a8a,#0f172a);color:white;padding:18px;border-radius:12px;margin-bottom:16px;">
        <div>
          <div style="font-size:1.3rem;font-weight:700;">🔬 Pesquisa Emocional Clínica</div>
          <div style="font-size:0.85rem;color:#bfdbfe;">Ferramenta de Pesquisa Clínica Avançada</div>
        </div>
        ${tenantId()==='hikari-terapias' ? `<button onclick="window.renderAdminPedidosPE(document.querySelector('main,#main,.main-content')||document.body)" style="background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:white;padding:8px 14px;border-radius:8px;font-size:0.8rem;font-weight:600;cursor:pointer;">⚙️ Pedidos Pendentes</button>` : ''}
        ${tenantId()==='hikari-terapias' ? `<button onclick="import('./pe-pedido.js').then(()=>window.peTermosAdmin())" style="background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:white;padding:8px 12px;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;">📜 Pedidos e termos</button>` : ''}
        ${tenantId()==='hikari-terapias' ? `<button onclick="window.peLicencas()" style="background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:white;padding:8px 12px;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;">🔑 Licenças de teste</button>` : ''}
      </div>

      <div id="pe-step-0" class="pe-step" style="display:block;">
        <div class="card" style="padding:20px;">
          <button id="pe-btn-nova-consulta" onclick="window.peAbrirNovaConsulta()" style="width:100%;background:#1e3a8a;color:white;padding:16px;border:none;border-radius:10px;font-size:1.05rem;font-weight:700;cursor:pointer;">➕ Nova Consulta</button>
          <button onclick="window.peAbrirEnviarQuestionarios()" style="width:100%;margin-top:10px;background:#b45309;border:none;color:white;padding:14px;border-radius:10px;font-size:0.98rem;font-weight:700;cursor:pointer;">📨 Enviar questionários ao paciente</button>
          <button onclick="window.peGQAbrir()" style="width:100%;margin-top:10px;background:white;border:1px solid #b45309;color:#b45309;padding:12px;border-radius:10px;font-size:0.92rem;font-weight:700;cursor:pointer;">📋 Ver e editar os meus questionários</button>
          <button onclick="window.peAbrirEditorConhecimento()" style="width:100%;margin-top:10px;background:white;border:1px solid #1e3a8a;color:#1e3a8a;padding:12px;border-radius:10px;font-size:0.92rem;font-weight:700;cursor:pointer;">📚 Editar conhecimento do método</button>
          <div id="pe-escolher-paciente" style="display:none;margin-top:18px;">
            <div style="font-size:1.05rem;font-weight:700;color:#1e3a8a;margin-bottom:12px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">Escolher paciente</div>
            <div style="position:relative;margin-bottom:12px;">
              <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:1.1rem;pointer-events:none;">🔍</span>
              <input type="search" id="pe-busca-paciente" oninput="window.peFiltrarPacientes()" placeholder="Procurar por nome, telefone ou email..." autocomplete="off" style="width:100%;padding:13px 12px 13px 40px;border:2px solid #bfdbfe;border-radius:10px;font-size:1rem;background:white;">
            </div>
            <button onclick="window.peNovoPaciente((id)=>window.peEscolherPaciente(id))" style="width:100%;background:#16a34a;color:white;border:none;border-radius:10px;padding:11px;font-weight:700;cursor:pointer;margin-bottom:12px;">➕ Paciente novo (ainda não existe)</button>
            <div id="pe-lista-pacientes" style="display:grid;gap:10px;"></div>
          </div>
        </div>
      </div>

      <div id="pe-step-1" class="pe-step" style="display:none;">
        <div class="card" style="padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">
            <div>
              <span style="font-size:1.1rem;font-weight:700;color:#1e3a8a;">Passo 1 — Fichas e Questionários</span>
              <span id="pe-badge-paciente" style="display:inline-block;background:#fef3c7;color:#b45309;padding:4px 12px;border-radius:20px;font-size:0.85rem;font-weight:700;margin-left:10px;"></span>
              <button onclick="window.peIrPasso('0')" style="background:none;border:none;color:#1e3a8a;font-size:0.8rem;font-weight:700;cursor:pointer;text-decoration:underline;margin-left:6px;">⬅ Trocar paciente</button>
            </div>
            <button id="pe-btn-edit-form" onclick="window.peToggleFormEdit()" style="background:#e2e8f0;border:1px solid #cbd5e1;color:#334155;padding:8px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;cursor:pointer;">✏️ Editar Perguntas</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${peListaFichas().map(f=>f.id).map(id=>`<button onclick="window.peMudarFicha('${id}',this)" class="pe-tab-btn ${id==='pre-consulta'?'pe-tab-ativo':''}" style="padding:9px 14px;border:1px solid ${id==='pre-consulta'?'#b45309':'#cbd5e1'};background:${id==='pre-consulta'?'#b45309':'white'};color:${id==='pre-consulta'?'white':'#64748b'};border-radius:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">${peRotuloTab(id)}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button id="pe-btn-copiar" onclick="window.peCopiarFicha()" style="background:#e2e8f0;border:1px solid #cbd5e1;padding:8px 14px;border-radius:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">📋 Copiar para WhatsApp</button>
            <button id="pe-btn-colar" onclick="window.peToggleColarArea()" style="background:#25D366;color:white;border:none;padding:8px 14px;border-radius:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">📥 Colar Respostas</button>
            <button onclick="window.peGerarEnvioOnline()" style="background:#1e3a8a;color:white;border:none;padding:8px 14px;border-radius:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">📤 Enviar Online</button>
          </div>
          <div id="pe-colar-area" style="display:none;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:16px;margin-bottom:10px;">
            <label style="font-size:0.85rem;font-weight:700;color:#166534;display:block;margin-bottom:8px;">Cole aqui as respostas do paciente:</label>
            <textarea id="pe-colar-texto" rows="6" style="width:100%;padding:10px;border:1px solid #86efac;border-radius:8px;font-size:0.9rem;font-family:inherit;" placeholder="Cole o texto com as respostas do paciente..."></textarea>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button onclick="window.peColarRespostasGuardar()" style="background:#16a34a;color:white;border:none;padding:9px 18px;border-radius:8px;font-size:0.85rem;font-weight:700;cursor:pointer;">💾 Guardar no Histórico</button>
              <button onclick="window.peToggleColarArea()" style="background:white;border:1px solid #e2e8f0;padding:9px 14px;border-radius:8px;font-size:0.85rem;font-weight:600;cursor:pointer;">✕ Fechar</button>
            </div>
          </div>
          <div id="pe-link-panel" style="display:none;margin-bottom:10px;"></div>
          <div id="pe-form-wrapper" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:18px;"></div>
          <div id="pe-medos-wrapper" style="display:none;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:18px;"></div>
          <div id="pe-escudos-wrapper" style="display:none;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:18px;"></div>
          <button onclick="window.peGuardarFicha()" style="background:#16a34a;color:white;width:100%;padding:14px;border:none;border-radius:8px;font-size:1rem;font-weight:700;cursor:pointer;margin-top:16px;">💾 Guardar Ficha no Histórico</button>
          <div style="display:flex;justify-content:flex-end;margin-top:16px;padding-top:16px;border-top:1px solid #e2e8f0;">
            <button onclick="window.peIrPasso('2')" style="background:#1e3a8a;color:white;padding:12px 24px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Avançar para Investigação ➔</button>
          </div>
        </div>
      </div>

      <div id="pe-step-2" class="pe-step" style="display:none;">
        <div class="card" style="padding:20px;">
          <div style="font-size:1.1rem;font-weight:700;color:#1e3a8a;margin-bottom:16px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">Passo 2 — Via de Investigação Clínica</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:20px;">
            ${[1,2,3].map(n=>`<div onclick="window.peEscolherVia(${n},this)" id="pe-via-${n}" style="border:2px solid ${n===2?'#1e3a8a':'#e2e8f0'};background:${n===2?'#eff6ff':'white'};border-radius:10px;padding:16px;cursor:pointer;transition:.2s;">
              <div style="font-weight:700;color:#0f172a;margin-bottom:6px;">${n}. ${{1:'Padrões Conscientes',2:'Pesquisa Subconsciente',3:'Estressores Ativos'}[n]}</div>
              <div style="font-size:0.8rem;color:#64748b;">${{1:'Pontuação direta dos Padrões (0 a 10).',2:'Pesquisa visual anatómica.',3:'Avaliação de gatilhos e ciclos.'}[n]}</div>
            </div>`).join('')}
          </div>
          <div id="pe-quadrantes-area">
            <label style="color:#1e3a8a;font-weight:700;display:block;margin-bottom:8px;">Zonas a Mapear:</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
              <button onclick="window.peSelecionarZonas('all')" style="font-size:0.78rem;padding:5px 12px;border:1px solid #bfdbfe;background:#eff6ff;color:#1e3a8a;border-radius:20px;font-weight:700;cursor:pointer;">🔵 Corpo Completo</button>
              <button onclick="window.peSelecionarZonas('frente')" style="font-size:0.78rem;padding:5px 12px;border:1px solid #e2e8f0;background:white;border-radius:20px;font-weight:600;cursor:pointer;">Só Frente</button>
              <button onclick="window.peSelecionarZonas('costas')" style="font-size:0.78rem;padding:5px 12px;border:1px solid #e2e8f0;background:white;border-radius:20px;font-weight:600;cursor:pointer;">Só Costas</button>
              <button onclick="window.peSelecionarZonas('direito')" style="font-size:0.78rem;padding:5px 12px;border:1px solid #e2e8f0;background:white;border-radius:20px;font-weight:600;cursor:pointer;">Lado Direito</button>
              <button onclick="window.peSelecionarZonas('esquerdo')" style="font-size:0.78rem;padding:5px 12px;border:1px solid #e2e8f0;background:white;border-radius:20px;font-weight:600;cursor:pointer;">Lado Esquerdo</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">
              ${[['Frente - Lado Direito','Reação imediata · Conflitos exteriores'],['Frente - Lado Esquerdo','Reação lógica · Conflitos com laços'],['Costas - Lado Direito','Dor internalizada e ruminada'],['Costas - Lado Esquerdo','Somatização crónica analítica']].map(([v,d])=>`
                <div onclick="window.peToggleQuadrante('${v}',this)" id="pe-q-${v.replace(/ /g,'_').replace(/-/g,'_')}" style="border:2px solid #e2e8f0;border-radius:10px;padding:14px;cursor:pointer;transition:.2s;">
                  <div style="font-weight:700;font-size:0.9rem;color:#0f172a;margin-bottom:4px;">${v}</div>
                  <div style="font-size:0.78rem;color:#64748b;">${d}</div>
                </div>`).join('')}
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
            <button onclick="window.peIrPasso('1')" style="background:white;border:1px solid #e2e8f0;padding:12px 20px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Voltar</button>
            <button onclick="window.peIniciarVia()" style="background:#1e3a8a;color:white;padding:12px 24px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Iniciar Pesquisa ➔</button>
          </div>
        </div>
      </div>

      <div id="pe-step-3a" class="pe-step" style="display:none;">
        <div class="card" style="padding:20px;">
          <div style="font-size:1.1rem;font-weight:700;color:#1e3a8a;margin-bottom:20px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">Pesquisa 1 — Mente Consciente / Padrões</div>
          ${['Desproteção','Desvalorização','Impotência','Sobrevivência','Perda'].map((e,i)=>`
            <div style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin-bottom:12px;">
              <div style="font-weight:700;color:#1e3a8a;margin-bottom:8px;">${i+1}. Mecanismo de ${e}</div>
              <select id="pe-sel-${e.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ç]/g,'c')}" onchange="window.peCalcEscudo()" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;">
                ${Array.from({length:11},(_,v)=>`<option value="${v}">${v}${v===0?' — Nulo':v===10?' — Máximo':''}</option>`).join('')}
              </select>
            </div>`).join('')}
          <div id="pe-escudo-resultado" style="background:#eff6ff;border:1px solid #bfdbfe;padding:14px;border-radius:8px;text-align:center;font-weight:700;color:#0f172a;margin-bottom:16px;">Aguarda pontuação...</div>
          <div><label style="font-size:0.85rem;font-weight:700;color:#334155;margin-bottom:6px;display:block;">Notas Clínicas:</label>
            <textarea id="pe-notas-path1" rows="3" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;" placeholder="Dados do paciente que validam a pontuação..."></textarea>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
            <button onclick="window.peIrPasso('2')" style="background:white;border:1px solid #e2e8f0;padding:12px 20px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Voltar</button>
            <button onclick="window.peIrPasso('4')" style="background:#1e3a8a;color:white;padding:12px 24px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Avançar para Fecho ➔</button>
          </div>
        </div>
      </div>

      <div id="pe-step-3b" class="pe-step" style="display:none;">
        <div class="card" style="padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">
            <div id="pe-mapa-titulo" style="font-size:1.05rem;font-weight:700;color:#dc2626;"></div>
            <button onclick="window.peToggleEditMapa()" id="pe-btn-edit-mapa" style="background:#e2e8f0;border:1px solid #cbd5e1;color:#334155;padding:8px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;cursor:pointer;">✏️ Modo Edição</button>
          </div>
          <div id="pe-mapa-corpo" style="display:flex;flex-direction:column;gap:20px;">
            <div style="max-width:560px;margin:0 auto;width:100%;">
              <div id="pe-svg-wrapper" style="background:white;border:1px solid #e2e8f0;border-radius:10px;width:100%;aspect-ratio:360/400;overflow:hidden;touch-action:none;position:relative;">
                <svg id="pe-svg" viewBox="-80 0 360 400" style="width:100%;height:100%;"></svg>
              </div>
              <div id="pe-info-ponto" style="display:none;margin-top:10px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #1e3a8a;border-radius:10px;padding:10px 12px;"></div>
              <div id="pe-edit-painel" style="display:none;margin-top:10px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px;">
                <div style="font-size:0.82rem;color:#1e3a8a;font-weight:700;margin-bottom:6px;">✏️ Mover pontos: arraste o ponto, ou toque num sítio do mapa para o colocar lá</div>
                <div id="pe-edit-ponto" style="font-size:0.9rem;color:#334155;margin-bottom:10px;">Toque num ponto para o escolher.</div>
                <div style="display:grid;grid-template-columns:repeat(3,52px);gap:6px;justify-content:center;margin-bottom:10px;">
                  <span></span><button onpointerdown="window.peNudgeIniciar(0,-1,event)" onpointerup="window.peNudgeParar()" onpointerleave="window.peNudgeParar()" onpointercancel="window.peNudgeParar()" oncontextmenu="return false" style="padding:12px 0;border:1px solid #93c5fd;background:white;border-radius:8px;font-size:1.1rem;cursor:pointer;">▲</button><span></span>
                  <button onpointerdown="window.peNudgeIniciar(-1,0,event)" onpointerup="window.peNudgeParar()" onpointerleave="window.peNudgeParar()" onpointercancel="window.peNudgeParar()" oncontextmenu="return false" style="padding:12px 0;border:1px solid #93c5fd;background:white;border-radius:8px;font-size:1.1rem;cursor:pointer;">◀</button>
                  <span></span>
                  <button onpointerdown="window.peNudgeIniciar(1,0,event)" onpointerup="window.peNudgeParar()" onpointerleave="window.peNudgeParar()" onpointercancel="window.peNudgeParar()" oncontextmenu="return false" style="padding:12px 0;border:1px solid #93c5fd;background:white;border-radius:8px;font-size:1.1rem;cursor:pointer;">▶</button>
                  <span></span><button onpointerdown="window.peNudgeIniciar(0,1,event)" onpointerup="window.peNudgeParar()" onpointerleave="window.peNudgeParar()" onpointercancel="window.peNudgeParar()" oncontextmenu="return false" style="padding:12px 0;border:1px solid #93c5fd;background:white;border-radius:8px;font-size:1.1rem;cursor:pointer;">▼</button><span></span>
                </div>
                <div style="font-size:0.74rem;color:#64748b;text-align:center;margin-bottom:8px;">As setas movem o ponto escolhido (o do anel azul): um toque move pouco; mantenha premida e vai cada vez mais depressa. Toque no ponto ou no nome para escolher outro. As posições ficam guardadas na conta.</div>
                <button onclick="window.peDesfazerMovimento()" style="width:100%;background:#fffbeb;border:1px solid #fde68a;color:#92400e;padding:9px;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;margin-bottom:8px;">↩ Desfazer o último movimento</button>
                <button onclick="window.peReporPosicoes()" style="width:100%;background:white;border:1px solid #cbd5e1;color:#334155;padding:9px;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;">↩ Repor todas as posições originais</button>
              </div>
            </div>
            <div>
              <div id="pe-categorias-tabs" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;margin-bottom:14px;border-bottom:2px solid #e2e8f0;scrollbar-width:none;"></div>
              <p style="font-size:0.82rem;color:#64748b;margin-bottom:10px;">Toque no mapa ou nos botões para selecionar os bloqueios:</p>
              <div id="pe-pontos-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;max-height:40vh;overflow-y:auto;"></div>
              <div id="pe-lateral-area" style="display:none;margin-top:12px;">
                <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-bottom:12px;">
                  <div style="font-size:0.85rem;color:#334155;margin-bottom:8px;">⚫ Toque no mapa, no local onde sente a resistência, para marcar com uma <b>bola preta</b>. Toque numa bola para a retirar.</div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span id="pe-lateral-contador" style="font-size:0.82rem;font-weight:700;color:#0f172a;">Nenhum local marcado</span>
                    <button onclick="window.peLimparMarcas()" style="background:white;border:1px solid #cbd5e1;color:#334155;padding:7px 12px;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;">🧹 Limpar marcas</button>
                  </div>
                </div>
                <label style="color:#b45309;font-weight:700;font-size:0.9rem;display:block;margin-bottom:6px;">Anotações da Varredura Lateral:</label>
                <textarea id="pe-lateral-notas" rows="3" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;" placeholder="Descreva resistências ao longo do percurso lateral..."></textarea>
              </div>
            </div>
          </div>
          <div id="pe-fecho-final" style="display:none;"></div>
          <div id="pe-mapa-rodape" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:20px;border-top:1px solid #e2e8f0;position:sticky;bottom:0;z-index:20;background:white;box-shadow:0 -6px 12px rgba(15,23,42,.08);padding:12px 4px calc(12px + env(safe-area-inset-bottom));">
            <button onclick="window.peMostrarZonas()" style="background:white;border:1px solid #e2e8f0;padding:12px 16px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Zonas</button>
            <button onclick="window.peAbrirFecho()" style="background:#16a34a;color:white;padding:12px 16px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">✅ Terminar Pesquisa</button>
            <button id="pe-btn-seguinte" onclick="window.peSeguinte()" style="background:#1e3a8a;color:white;padding:12px 18px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Seguinte ➔</button>
          </div>
        </div>
      </div>

      <div id="pe-step-3c" class="pe-step" style="display:none;">
        <div class="card" style="padding:20px;">
          <div style="font-size:1.1rem;font-weight:700;color:#1e3a8a;margin-bottom:20px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">Pesquisa 3 — Estressores Ativos e Gatilhos</div>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:20px;display:flex;flex-direction:column;gap:16px;">
            ${[['pe-p3-1','Quem do convívio atual mais altera o seu humor?','text'],['pe-p3-2','O que essa pessoa faz ou diz que desestabiliza?','textarea'],['pe-p3-3','Situações em que perde o foco?','textarea'],['pe-p3-4','Alguém no passado com esse papel?','text'],['pe-p3-5','O que essas pessoas tinham em comum?','textarea']].map(([id,q,t],i)=>`
              <div>
                <label style="font-size:0.85rem;font-weight:700;color:#334155;display:block;margin-bottom:6px;">${i+1}. ${q}</label>
                ${t==='textarea'?`<textarea id="${id}" rows="2" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;"></textarea>`:`<input type="text" id="${id}" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;">`}
              </div>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
            <button onclick="window.peIrPasso('2')" style="background:white;border:1px solid #e2e8f0;padding:12px 20px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Voltar</button>
            <button onclick="window.peIrPasso('4')" style="background:#1e3a8a;color:white;padding:12px 24px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Avançar para Fecho ➔</button>
          </div>
        </div>
      </div>

      <div id="pe-step-4" class="pe-step" style="display:none;">
        <div class="card" style="padding:20px;">
          <div style="font-size:1.1rem;font-weight:700;color:#1e3a8a;margin-bottom:20px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">Passo 4 — Fecho e Plano Terapêutico</div>
          <div id="pe-escudos-resumo-mapa" style="display:none;margin-bottom:20px;"></div>
          <div id="pe-fecho-geral" style="display:none;margin-bottom:20px;background:white;border:1px solid #e2e8f0;border-radius:10px;padding:18px;">
            <div style="font-weight:700;color:#1e3a8a;margin-bottom:12px;">Confirmar Padrão Dominante Final:</div>
            <div id="pe-escudos-final" style="display:flex;gap:8px;flex-wrap:wrap;">
              ${['Desproteção','Desvalorização','Impotência','Sobrevivência','Perda'].map(e=>`
                <div onclick="window.peEscolherEscudoFinal('${e}',this)" style="flex:1;min-width:100px;padding:10px;border:2px solid #e2e8f0;background:white;border-radius:8px;cursor:pointer;text-align:center;font-size:0.82rem;font-weight:600;color:#64748b;transition:.2s;">${e}</div>`).join('')}
            </div>
            <div style="font-weight:700;color:#1e3a8a;margin:18px 0 10px;">Quando se deu (Origem e Tempo):</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div><label style="font-size:0.82rem;font-weight:700;color:#334155;display:block;margin-bottom:6px;">Origem do Gatilho:</label>
                <select id="pe-final-epoca" onchange="window.peAtualizarEpocaFinal()" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;">
                  <option value="Transgeracional">Antes da gravidez (Transgeracional / Herança)</option>
                  <option value="Gestacional">Durante a gravidez (Gestação)</option>
                  <option value="Pós-parto / Biográfico">Depois do parto (Biográfico)</option>
                </select></div>
              <div><label id="pe-final-lbl" style="font-size:0.82rem;font-weight:700;color:#334155;display:block;margin-bottom:6px;">Gerações:</label>
                <input type="text" id="pe-final-tempo" oninput="window.peRenderPrevia()" placeholder="Ex: Há 1 geração..." style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;"></div>
            </div>
          </div>
          <div id="pe-bloco-paciente" style="display:none;margin-bottom:20px;">
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-bottom:14px;">
              <div style="font-weight:700;color:#1e3a8a;margin-bottom:8px;">Decisão do paciente:</div>
              <label style="display:flex;gap:8px;align-items:center;font-size:0.9rem;margin-bottom:6px;"><input type="radio" name="pe-estado" value="tratamento" style="width:18px;height:18px;"> Aceitou — iniciar o tratamento</label>
              <label style="display:flex;gap:8px;align-items:center;font-size:0.9rem;"><input type="radio" name="pe-estado" value="standby" checked style="width:18px;height:18px;"> Fica em stand-by (inicia quando decidir)</label>
            </div>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-bottom:14px;">
              <label style="display:flex;gap:8px;align-items:center;font-weight:700;color:#1e3a8a;"><input type="checkbox" id="pe-incluir-plano" checked onchange="window.peRenderPrevia()" style="width:18px;height:18px;"> 🏠 Enviar plano de tratamento em casa (massagens, afirmações, música)</label>
              <div style="font-size:0.78rem;color:#64748b;margin:4px 0 12px 26px;">Desmarca numa consulta única ou esporádica, se não vais enviar trabalhos de casa: o paciente recebe só o relatório.</div>
              <label style="display:flex;gap:8px;align-items:center;font-weight:700;color:#1e3a8a;margin-bottom:8px;"><input type="checkbox" id="pe-a21-incluir" onchange="window.peRenderPrevia()" style="width:18px;height:18px;"> 🎧 Incluir programa de 21 meditações (3 semanas × 7)</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
                <select id="pe-a21-versao" onchange="window.peRenderPrevia()" style="padding:9px;border:1px solid #e2e8f0;border-radius:8px;"><option value="fem">Versão feminina</option><option value="masc">Versão masculina</option></select>
                <select id="pe-a21-modo" onchange="window.peRenderPrevia()" style="padding:9px;border:1px solid #e2e8f0;border-radius:8px;"><option value="dia">Uma por dia</option><option value="semana">7 de uma vez (semana)</option></select>
                <select id="pe-a21-semana" onchange="window.peRenderPrevia()" style="padding:9px;border:1px solid #e2e8f0;border-radius:8px;"><option value="todas">Semanas 1 a 3</option><option value="1">Semana 1</option><option value="2">Semana 2</option><option value="3">Semana 3</option></select>
              </div>
              <button onclick="window.peAbrirLinks21()" style="margin-top:8px;background:none;border:none;color:#1e3a8a;font-weight:700;text-decoration:underline;cursor:pointer;font-size:0.82rem;">⚙️ Links dos 21 áudios (feminino e masculino)</button>
              <div id="pe-a21-links" style="display:none;margin-top:8px;">
                <div style="font-size:0.78rem;color:#64748b;margin-bottom:6px;">Um link por linha, pela ordem das meditações 1 a 21.</div>
                <textarea id="pe-a21-t-fem" rows="6" placeholder="Versão feminina — 21 links" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;"></textarea>
                <textarea id="pe-a21-t-masc" rows="6" placeholder="Versão masculina — 21 links" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:8px;"></textarea>
                <button onclick="window.peGuardarLinks21()" style="margin-top:6px;background:#1e3a8a;color:white;border:none;padding:9px 16px;border-radius:8px;font-weight:700;cursor:pointer;">Guardar links</button>
              </div>
            </div>
            <div style="font-weight:700;color:#1e3a8a;margin-bottom:8px;">Relatório e plano para o paciente (pré-visualização):</div>
            <div id="pe-previa-paciente" style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:14px;"></div>
          </div>
          <div id="pe-box-receita" style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:20px;">
            <label id="pe-lbl-receita" style="color:#b45309;font-size:1rem;font-weight:700;display:block;margin-bottom:8px;">Plano Terapêutico (Receita Visual):</label>
            <p id="pe-p-receita" style="font-size:0.82rem;color:#64748b;margin-bottom:12px;">Gerado automaticamente cruzando o Padrão, as Massagens e os Pontos. Edite antes de emitir.</p>
            <textarea id="pe-receita" rows="16" style="width:100%;padding:12px;border:1px solid #fde68a;border-radius:8px;font-size:0.9rem;line-height:1.6;"></textarea>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;flex-wrap:wrap;">
            <button onclick="window.peVoltarFecho()" style="background:white;border:1px solid #e2e8f0;padding:12px 20px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Rever</button>
            <button onclick="window.peEmitirRelatorio()" style="background:#16a34a;color:white;padding:14px 28px;border:none;border-radius:8px;font-size:1.05rem;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(22,163,74,.2);">💾 Gravar no Histórico e Emitir ✔</button>
          </div>
        </div>
      </div>

      <div id="pe-step-hub" class="pe-step" style="display:none;"></div>
      <div id="pe-step-trat" class="pe-step" style="display:none;"></div>
      <div id="pe-step-relatorio" class="pe-step" style="display:none;"></div>
    </div>
  `;
  await peLerPacientes();
  peConstruirMedos();
  peConstruirEscudos();
}

// ─── PACIENTES ────────────────────────────────────────────────────

function peEsc(t) {
  return String(t == null ? '' : t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function peNorm(t) {
  return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
}

function peAbrirNovaConsulta() {
  const painel = document.getElementById('pe-escolher-paciente');
  if (!painel) return;
  painel.style.display = 'block';
  const btn = document.getElementById('pe-btn-nova-consulta');
  if (btn) btn.style.display = 'none';
  const inp = document.getElementById('pe-busca-paciente');
  if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 80); }
  peFiltrarPacientes();
}

async function peLerPacientes() {
  const container = document.getElementById('pe-lista-pacientes');
  if (!container) return;
  container.innerHTML = '<div style="text-align:center;padding:20px;color:#64748b;">A carregar...</div>';
  try {
    const snap = await db().collection(`tenants/${tenantId()}/patients`).where('active','!=',false).orderBy('active').orderBy('fullName').limit(1000).get();
    peState.pacientes = [];
    snap.forEach(doc => { peState.pacientes.push({ id: doc.id, ...doc.data() }); });
    peFiltrarPacientes();
  } catch(e) {
    console.error(e);
    container.innerHTML = '<div style="color:#dc2626;padding:16px;">Erro ao carregar pacientes.</div>';
  }
}

function peFiltrarPacientes() {
  const container = document.getElementById('pe-lista-pacientes');
  if (!container) return;
  const lista = peState.pacientes;
  if (!lista) return;
  if (!lista.length) {
    container.innerHTML = '<div style="text-align:center;padding:20px;color:#64748b;">Nenhum paciente ativo. Crie pacientes primeiro.</div>';
    return;
  }
  const q = peNorm(document.getElementById('pe-busca-paciente')?.value);
  const qDig = q.replace(/\D/g,'');
  const filtrados = !q ? lista : lista.filter(p => {
    const nome = peNorm(p.fullName || p.nome);
    const email = peNorm(p.email);
    const tel = String(p.phone || '').replace(/\D/g,'');
    return nome.includes(q) || email.includes(q) || (qDig.length >= 3 && tel.includes(qDig));
  });
  if (!filtrados.length) {
    container.innerHTML = '<div style="text-align:center;padding:20px;color:#64748b;">Nenhum paciente encontrado.</div>';
    return;
  }
  container.innerHTML = '';
  filtrados.slice(0, 60).forEach(p => {
    const div = document.createElement('div');
    div.style.cssText = 'background:white;border:1px solid #e2e8f0;border-radius:10px;padding:14px;cursor:pointer;';
    div.innerHTML = `
      <div style="font-weight:700;color:#0f172a;font-size:1rem;">${peEsc(p.fullName||p.nome||'—')}</div>
      <div style="font-size:0.82rem;color:#64748b;">${peEsc(p.phone||p.email||'')}</div>`;
    div.onclick = () => window.peEscolherPaciente(p.id);
    container.appendChild(div);
  });
  if (filtrados.length > 60) {
    const mais = document.createElement('div');
    mais.style.cssText = 'text-align:center;padding:8px;color:#64748b;font-size:0.82rem;';
    mais.textContent = `A mostrar 60 de ${filtrados.length}. Escreva mais letras para afinar a procura.`;
    container.appendChild(mais);
  }
}

function peEscolherPaciente(id) {
  const p = (peState.pacientes || []).find(x => x.id === id);
  if (!p) return;
  return peIniciarConsulta(id, p.fullName || p.nome || '');
}

async function peIniciarConsulta(patientId, patientName) {
  peState.patientId = patientId;
  peState.patientName = patientName;
  peState.pacienteDados = (peState.pacientes || []).find(x => x.id === patientId) || null;
  peState.fichasAnteriores = [];
  const cfg = peLerConfig();
  peState.formsDB = JSON.parse(JSON.stringify(cfg.forms));
  peState.appData = { categories: JSON.parse(JSON.stringify(cfg.categories)) };
  const badge = document.getElementById('pe-badge-paciente');
  if (badge) badge.textContent = patientName;
  peState.formId = 'pre-consulta';
  await peLerFichasAnteriores(patientId);
  await peLerHistorico(patientId);
  peState.finalShield = 'Não Especificado'; peState.mapId = null; peState.epocaFinal = null;
  peRenderizarFicha('pre-consulta');
  const h = peState.historico;
  if (h.mapeamentos.length || h.tratamentos.length) { peRenderHub(); peIrPasso('hub'); return; }
  peIrPasso('1');
  setTimeout(() => peVerificarQExistente('pre-consulta'), 200);
}

// ─── PREENCHIMENTO AUTOMÁTICO A PARTIR DA FICHA ───────────────────

// Lê, da ficha do paciente, as fichas de Pesquisa Emocional já guardadas (mais recente primeiro).
async function peLerFichasAnteriores(patientId) {
  peState.fichasAnteriores = [];
  try {
    const snap = await db().collection(`tenants/${tenantId()}/patients/${patientId}/reports`).where('tipo','==','pesquisa_emocional_ficha').get();
    const lista = [];
    snap.forEach(d => {
      const r = d.data() || {};
      if (r.tipo !== 'pesquisa_emocional_ficha') return;
      const g = r.generatedAt;
      const t = g && typeof g.toMillis === 'function' ? g.toMillis() : (g && g.seconds ? g.seconds * 1000 : 0);
      lista.push({ t, formId: r.dados && r.dados.formId, respostas: r.dados && r.dados.respostas, texto: r.reportText || '' });
    });
    lista.sort((a, b) => b.t - a.t);
    peState.fichasAnteriores = lista;
  } catch(e) {
    console.error('Não foi possível ler as fichas anteriores:', e);
  }
}

function peRespostasDaFicha(f) {
  if (f.respostas && typeof f.respostas === 'object') return f.respostas;
  const out = {};
  const re = /• ([\s\S]*?):\n  R: ([\s\S]*?)(?=\n\n• |\n*$)/g;
  let m;
  while ((m = re.exec(f.texto)) !== null) out[m[1].trim()] = m[2].trim();
  return out;
}

function peIdadeDe(birthDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(birthDate || '');
  if (!m) return null;
  const nasc = new Date(+m[1], +m[2] - 1, +m[3]);
  const hoje = new Date();
  let idade = hoje.getFullYear() - nasc.getFullYear();
  if (hoje.getMonth() < nasc.getMonth() || (hoje.getMonth() === nasc.getMonth() && hoje.getDate() < nasc.getDate())) idade--;
  return { idade, data: `${m[3]}/${m[2]}/${m[1]}` };
}

// Valor vindo diretamente do cadastro do paciente, conforme a pergunta.
function peValorDoCadastro(pergunta) {
  const p = peState.pacienteDados;
  if (!p) return '';
  const q = peNorm(pergunta);
  const nome = p.fullName || p.nome || peState.patientName || '';
  const nasc = peIdadeDe(p.birthDate);
  if (q === 'nome completo') return nome;
  if (q === 'idade e data de nascimento') return nasc ? `${nasc.idade} anos · ${nasc.data}` : '';
  if (q === 'nome e idade?') return nome ? (nasc ? `${nome}, ${nasc.idade} anos` : nome) : '';
  if (q === 'nome do cuidador e parentesco') {
    const r = p.requester;
    if (r && r.nome) return r.relacao ? `${r.nome} (${r.relacao})` : r.nome;
  }
  return '';
}

// Preenche os campos ainda vazios do questionário aberto. Nunca apaga o que já foi escrito.
function peAutoPreencher(formId) {
  const lista = (peState.formsDB || peLerConfig().forms)[formId] || [];
  const usaAnteriores = formId !== 'pos-consulta';
  const anteriores = usaAnteriores
    ? (peState.fichasAnteriores || []).filter(f => f.formId === formId).map(peRespostasDaFicha)
    : [];
  let n = 0;
  lista.forEach((item, idx) => {
    const el = document.getElementById(`pe-r-${idx}`);
    if (!el || el.value.trim()) return;
    let val = peValorDoCadastro(item.q);
    if (!val) {
      for (const resp of anteriores) {
        if (resp[item.q] && String(resp[item.q]).trim()) { val = String(resp[item.q]).trim(); break; }
      }
    }
    if (!val) return;
    el.value = val;
    el.style.background = '#f0fdf4';
    el.style.borderColor = '#86efac';
    n++;
  });
  const titulo = document.getElementById('pe-form-titulo');
  if (n && titulo) {
    titulo.insertAdjacentHTML('afterend', `<div style="background:#f0fdf4;border:1px solid #86efac;color:#166534;border-radius:8px;padding:10px 12px;font-size:0.82rem;font-weight:600;margin-bottom:12px;">✔ ${n} campo${n>1?'s':''} preenchido${n>1?'s':''} automaticamente com os dados já guardados na ficha. Confirme e corrija se for preciso.</div>`);
  }
}

// ─── NAVEGAÇÃO ────────────────────────────────────────────────────

// ─── NOTAS DA SESSÃO: relato do paciente + notas clínicas (privadas) ───
// Botão flutuante disponível em todos os passos. Ficam sempre nas Notas clínicas da ficha
// e no relatório clínico; só vão para o relatório do paciente se o terapeuta marcar.
function peNotasLer() {
  const r = document.getElementById('pe-ns-relato'), n = document.getElementById('pe-ns-notas');
  if (!peState.notasSessao) peState.notasSessao = { relato: '', notas: '' };
  if (r) peState.notasSessao.relato = r.value;
  if (n) peState.notasSessao.notas = n.value;
  const ri = document.getElementById('pe-ns-relato-inc'), ni = document.getElementById('pe-ns-notas-inc');
  if (ri) peState.notasSessao.relatoInc = ri.checked;
  if (ni) peState.notasSessao.notasInc = ni.checked;
}
function peNotasAbrir() {
  let m = document.getElementById('pe-ns-modal');
  if (!m) {
    m = document.createElement('div'); m.id = 'pe-ns-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9990;display:flex;align-items:flex-end;justify-content:center;';
    m.innerHTML = `<div style="background:#fff;width:100%;max-width:560px;border-radius:16px 16px 0 0;padding:18px;max-height:85vh;overflow:auto;">
      <div style="font-weight:700;color:#1e3a8a;font-size:1.05rem;margin-bottom:4px;">📝 Relato do paciente e notas clínicas</div>
      <div style="font-size:.82rem;color:#64748b;margin-bottom:10px;">Ficam nas Notas clínicas da ficha e no relatório clínico. Só aparecem no relatório do paciente se marcares a caixa de cada campo.</div>
      <label style="font-size:.85rem;font-weight:700;color:#334155;">O que o paciente relatou</label>
      <textarea id="pe-ns-relato" rows="4" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:10px;" placeholder="Palavras do paciente, situações, datas, sintomas…"></textarea>
      <label style="display:flex;gap:8px;align-items:center;font-size:.85rem;margin:-4px 0 10px;"><input type="checkbox" id="pe-ns-relato-inc" style="width:auto;margin:0;"> Incluir no relatório do paciente</label>
      <label style="font-size:.85rem;font-weight:700;color:#334155;">Notas clínicas (só para si)</label>
      <textarea id="pe-ns-notas" rows="4" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;" placeholder="Observações, hipóteses, o que retomar na próxima sessão…"></textarea>
      <label style="display:flex;gap:8px;align-items:center;font-size:.85rem;margin-top:6px;"><input type="checkbox" id="pe-ns-notas-inc" style="width:auto;margin:0;"> Incluir no relatório do paciente</label>
      <button onclick="window.peNotasFechar()" style="width:100%;margin-top:12px;background:#1e3a8a;color:#fff;padding:12px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Guardar e continuar</button></div>`;
    document.body.appendChild(m);
  }
  m.style.display = 'flex';
  document.getElementById('pe-ns-relato').value = (peState.notasSessao || {}).relato || '';
  document.getElementById('pe-ns-notas').value = (peState.notasSessao || {}).notas || '';
  document.getElementById('pe-ns-relato-inc').checked = !!(peState.notasSessao || {}).relatoInc;
  document.getElementById('pe-ns-notas-inc').checked = !!(peState.notasSessao || {}).notasInc;
}
function peNotasFechar() { peNotasLer(); const m = document.getElementById('pe-ns-modal'); if (m) m.style.display = 'none'; peNotasFab(); }
function peNotasFab() {
  const emModulo = !!document.querySelector('[id^="pe-step-"]');
  let f = document.getElementById('pe-ns-fab');
  if (!emModulo) { if (f) f.remove(); const m = document.getElementById('pe-ns-modal'); if (m) m.remove(); return; }
  const tem = peState.notasSessao && (peState.notasSessao.relato || peState.notasSessao.notas);
  if (!f) {
    f = document.createElement('button'); f.id = 'pe-ns-fab'; f.onclick = peNotasAbrir;
    f.style.cssText = 'position:fixed;left:12px;bottom:84px;z-index:9980;background:#1e3a8a;color:#fff;border:none;border-radius:24px;padding:11px 16px;font-weight:700;box-shadow:0 3px 10px rgba(0,0,0,.3);cursor:pointer;';
    document.body.appendChild(f);
  }
  f.textContent = tem ? '📝 Notas ✓' : '📝 Notas';
}
setInterval(() => { try { if (document.getElementById('pe-ns-fab') || document.querySelector('[id^="pe-step-"]')) peNotasFab(); } catch (_) {} }, 1500);
window.peNotasAbrir = peNotasAbrir; window.peNotasFechar = peNotasFechar;

function peIrPasso(s) {
  ['0','1','2','3a','3b','3c','4','hub','trat','relatorio'].forEach(id => {
    const el = document.getElementById(`pe-step-${id}`);
    if (el) el.style.display = 'none';
  });
  const next = document.getElementById(`pe-step-${s}`);
  if (next) { next.style.display = 'block'; window.scrollTo(0,0); }
  peState.step = s;
  if (s === '4') pePreencherReceita();
}

function peVoltarFecho() {
  if (peState.path===1) peIrPasso('3a');
  else if (peState.path===3) peIrPasso('3c');
  else peIrPasso('3b');
}

// ─── FICHAS ───────────────────────────────────────────────────────

function peMudarFicha(id, btn) {
  document.querySelectorAll('.pe-tab-btn').forEach(b => { b.style.background='white'; b.style.color='#64748b'; b.style.borderColor='#cbd5e1'; });
  if (btn) { btn.style.background='#b45309'; btn.style.color='white'; btn.style.borderColor='#b45309'; }
  const especial = id === 'medos' || id === 'escudos';
  const set = (i, v) => { const e = document.getElementById(i); if (e) e.style.display = v; };
  set('pe-medos-wrapper', id === 'medos' ? 'block' : 'none');
  set('pe-escudos-wrapper', id === 'escudos' ? 'block' : 'none');
  set('pe-form-wrapper', especial ? 'none' : 'block');
  set('pe-btn-edit-form', especial ? 'none' : 'inline-block');
  set('pe-btn-copiar', especial ? 'none' : 'inline-block');
  set('pe-btn-colar', especial ? 'none' : 'inline-block');
  set('pe-link-panel', 'none');
  peState.formId = id;
  if (!especial) peRenderizarFicha(id);
  peVerificarQExistente(id);
}

function peToggleFormEdit() {
  peState.formEditMode = !peState.formEditMode;
  const btn = document.getElementById('pe-btn-edit-form');
  if (btn) { btn.textContent = peState.formEditMode ? '✅ Edição Concluída' : '✏️ Editar Perguntas'; btn.style.background = peState.formEditMode ? '#dc2626' : '#e2e8f0'; btn.style.color = peState.formEditMode ? 'white' : '#334155'; }
  const wrapper = document.getElementById('pe-form-wrapper');
  if (wrapper) wrapper.dataset.editMode = peState.formEditMode ? '1' : '0';
  peRenderizarFicha(peState.formId);
}

function peRenderizarFicha(id) {
  const container = document.getElementById('pe-form-wrapper');
  if (!container) return;
  const fichas = peState.formsDB || peLerConfig().forms;
  const lista = fichas[id] || [];
  const tit = peTituloQ(id);
  const TIPOS = { texto:'texto', sim_nao:'sim/não', escala:'escala 1-10', multi:'múltipla escolha' };
  const editMode = container.dataset.editMode === '1';
  let html = `<h4 id="pe-form-titulo" style="color:#1e3a8a;margin-bottom:14px;">${tit}</h4>`;
  lista.forEach((item, idx) => {
    const tipo = item.tipo || 'texto';
    const qEsc = (item.q || '').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    const opcoesVal = (item.opcoes || []).join(', ').replace(/"/g,'&quot;');
    html += `<div id="pe-q-card-${idx}" style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:14px;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px;">
        <div>
          <div style="font-weight:700;font-size:0.9rem;color:#0f172a;">${idx+1}. ${item.q||''}</div>
          ${editMode ? `<span style="font-size:0.72rem;background:#e8f4f8;color:#0369a1;padding:2px 8px;border-radius:10px;margin-top:4px;display:inline-block;">${TIPOS[tipo]||tipo}</span>` : ''}
        </div>
        ${editMode ? `<div style="display:flex;gap:4px;flex-shrink:0;">
          <button onclick="window.peMoverQ(${idx},-1,'${id}')" style="background:#e2e8f0;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:0.75rem;" title="Subir">⬆</button>
          <button onclick="window.peMoverQ(${idx},1,'${id}')" style="background:#e2e8f0;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:0.75rem;" title="Descer">⬇</button>
          <button onclick="window.peToggleEditInline(${idx},'${id}')" style="background:#e2e8f0;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:0.75rem;" title="Editar">✏️</button>
          <button onclick="window.peConfirmarApagar(${idx},'${id}')" style="background:#fee2e2;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:0.75rem;color:#dc2626;" title="Apagar">🗑️</button>
        </div>` : ''}
      </div>
      ${editMode ? `
      <div id="pe-inline-edit-${idx}" style="display:none;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:12px;margin-bottom:8px;">
        <input id="pe-edit-q-${idx}" type="text" value="${qEsc}" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;font-size:0.9rem;margin-bottom:8px;">
        <select id="pe-edit-tipo-${idx}" onchange="window.peToggleOpcoesEQ(${idx})" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;margin-bottom:8px;">
          <option value="texto" ${tipo==='texto'?'selected':''}>Resposta livre (texto)</option>
          <option value="sim_nao" ${tipo==='sim_nao'?'selected':''}>Sim / Não</option>
          <option value="escala" ${tipo==='escala'?'selected':''}>Escala 1–10</option>
          <option value="multi" ${tipo==='multi'?'selected':''}>Múltipla Escolha</option>
        </select>
        <div id="pe-edit-opcoes-area-${idx}" style="display:${tipo==='multi'?'block':'none'};margin-bottom:8px;">
          <input id="pe-edit-opcoes-${idx}" type="text" value="${opcoesVal}" placeholder="Opção 1, Opção 2, Opção 3..." style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;font-size:0.85rem;">
          <div style="font-size:0.74rem;color:#64748b;margin-top:4px;">Separe as opções por vírgula.</div>
        </div>
        <div id="pe-inline-confirm-${idx}" style="display:none;background:#fee2e2;border:1px solid #fca5a5;border-radius:6px;padding:10px;margin-bottom:8px;text-align:center;">
          <span style="font-size:0.85rem;color:#dc2626;font-weight:600;">Confirma que quer apagar esta pergunta?</span>
          <div style="display:flex;gap:8px;justify-content:center;margin-top:8px;">
            <button onclick="window.peApagarQConfirmado(${idx},'${id}')" style="background:#dc2626;color:white;border:none;padding:6px 14px;border-radius:6px;font-size:0.82rem;font-weight:700;cursor:pointer;">Sim, apagar</button>
            <button onclick="document.getElementById('pe-inline-confirm-${idx}').style.display='none'" style="background:white;border:1px solid #e2e8f0;padding:6px 14px;border-radius:6px;font-size:0.82rem;cursor:pointer;">Cancelar</button>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button onclick="window.peGuardarEdicaoQ(${idx},'${id}')" style="background:#1e3a8a;color:white;border:none;padding:7px 14px;border-radius:6px;font-size:0.82rem;font-weight:700;cursor:pointer;">💾 Guardar</button>
          <button onclick="document.getElementById('pe-inline-edit-${idx}').style.display='none'" style="background:white;border:1px solid #e2e8f0;padding:7px 14px;border-radius:6px;font-size:0.82rem;cursor:pointer;">Cancelar</button>
        </div>
      </div>` : ''}
      <textarea id="pe-r-${idx}" rows="2" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;font-size:0.9rem;" placeholder="Resposta..."></textarea>
    </div>`;
  });
  if (editMode) {
    html += `
    <div id="pe-add-q-form-${id}" style="display:none;background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:14px;margin-top:8px;margin-bottom:8px;">
      <div style="font-weight:700;color:#166534;font-size:0.9rem;margin-bottom:10px;">Nova Pergunta</div>
      <input id="pe-nova-q-texto" type="text" placeholder="Texto da pergunta..." style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;font-size:0.9rem;margin-bottom:8px;">
      <select id="pe-nova-q-tipo" onchange="window.peToggleOpcoesNQ()" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;margin-bottom:8px;">
        <option value="texto">Resposta livre (texto)</option>
        <option value="sim_nao">Sim / Não</option>
        <option value="escala">Escala 1–10</option>
        <option value="multi">Múltipla Escolha</option>
      </select>
      <div id="pe-nova-q-opcoes-area" style="display:none;margin-bottom:8px;">
        <input id="pe-nova-q-opcoes" type="text" placeholder="Opção 1, Opção 2, Opção 3..." style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px;font-size:0.85rem;">
        <div style="font-size:0.74rem;color:#64748b;margin-top:4px;">Separe as opções por vírgula.</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button onclick="window.peGuardarNovaQ('${id}')" style="background:#16a34a;color:white;border:none;padding:8px 18px;border-radius:6px;font-size:0.85rem;font-weight:700;cursor:pointer;">+ Adicionar</button>
        <button onclick="document.getElementById('pe-add-q-form-${id}').style.display='none'" style="background:white;border:1px solid #e2e8f0;padding:8px 14px;border-radius:6px;font-size:0.85rem;cursor:pointer;">Cancelar</button>
      </div>
    </div>
    <button onclick="window.peAdicionarQ('${id}')" style="width:100%;padding:12px;border:2px dashed #e2e8f0;background:white;border-radius:8px;color:#64748b;font-size:0.85rem;font-weight:600;cursor:pointer;margin-top:4px;">+ Adicionar Pergunta</button>`;
  }
  container.innerHTML = html;
  if (!editMode) peAutoPreencher(id);
}

function peMoverQ(idx, dir, formId) {
  const cfg = peLerConfig(); const lista = cfg.forms[formId];
  if (!lista || idx+dir < 0 || idx+dir >= lista.length) return;
  [lista[idx], lista[idx+dir]] = [lista[idx+dir], lista[idx]];
  peState.formsDB = cfg.forms; peGuardarConfig(cfg); peRenderizarFicha(formId);
}

function peToggleEditInline(idx, formId) {
  const el = document.getElementById(`pe-inline-edit-${idx}`);
  if (!el) return;
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
  if (el.style.display === 'block') {
    const inp = document.getElementById(`pe-edit-q-${idx}`);
    if (inp) inp.focus();
  }
}

function peConfirmarApagar(idx, formId) {
  const inlineEdit = document.getElementById(`pe-inline-edit-${idx}`);
  if (inlineEdit) inlineEdit.style.display = 'block';
  const confirmEl = document.getElementById(`pe-inline-confirm-${idx}`);
  if (confirmEl) confirmEl.style.display = 'block';
}

function peApagarQConfirmado(idx, formId) {
  const cfg = peLerConfig();
  cfg.forms[formId].splice(idx, 1);
  peState.formsDB = cfg.forms; peGuardarConfig(cfg); peRenderizarFicha(formId);
}

function peApagarQ(idx, formId) { peConfirmarApagar(idx, formId); }
function peEditarQ(idx, formId) { peToggleEditInline(idx, formId); }

function peAdicionarQ(formId) {
  const form = document.getElementById(`pe-add-q-form-${formId}`);
  if (form) {
    form.style.display = 'block';
    const inp = document.getElementById('pe-nova-q-texto');
    if (inp) { inp.value = ''; inp.focus(); }
    const tipoSel = document.getElementById('pe-nova-q-tipo');
    if (tipoSel) tipoSel.value = 'texto';
    const area = document.getElementById('pe-nova-q-opcoes-area');
    if (area) area.style.display = 'none';
  }
}

function peToggleOpcoesNQ() {
  const tipo = document.getElementById('pe-nova-q-tipo')?.value;
  const area = document.getElementById('pe-nova-q-opcoes-area');
  if (area) area.style.display = tipo === 'multi' ? 'block' : 'none';
}

function peGuardarNovaQ(formId) {
  const texto = document.getElementById('pe-nova-q-texto')?.value?.trim();
  if (!texto) return mostrarAviso('⚠️ Escreva o texto da pergunta antes de adicionar.');
  const tipo = document.getElementById('pe-nova-q-tipo')?.value || 'texto';
  const opcoesTxt = document.getElementById('pe-nova-q-opcoes')?.value || '';
  const opcoes = tipo === 'multi' ? opcoesTxt.split(',').map(o => o.trim()).filter(Boolean) : [];
  const cfg = peLerConfig();
  const novaQ = { q: texto, tipo };
  if (opcoes.length) novaQ.opcoes = opcoes;
  cfg.forms[formId].push(novaQ);
  peState.formsDB = cfg.forms; peGuardarConfig(cfg); peRenderizarFicha(formId);
}

function peToggleOpcoesEQ(idx) {
  const tipo = document.getElementById(`pe-edit-tipo-${idx}`)?.value;
  const area = document.getElementById(`pe-edit-opcoes-area-${idx}`);
  if (area) area.style.display = tipo === 'multi' ? 'block' : 'none';
}

function peGuardarEdicaoQ(idx, formId) {
  const texto = document.getElementById(`pe-edit-q-${idx}`)?.value?.trim();
  if (!texto) return mostrarAviso('⚠️ A pergunta não pode estar vazia.');
  const tipo = document.getElementById(`pe-edit-tipo-${idx}`)?.value || 'texto';
  const opcoesTxt = document.getElementById(`pe-edit-opcoes-${idx}`)?.value || '';
  const opcoes = tipo === 'multi' ? opcoesTxt.split(',').map(o => o.trim()).filter(Boolean) : [];
  const cfg = peLerConfig();
  cfg.forms[formId][idx] = { q: texto, tipo, ...(opcoes.length ? { opcoes } : {}) };
  peState.formsDB = cfg.forms; peGuardarConfig(cfg); peRenderizarFicha(formId);
}

function peCopiarFicha() {
  const tit=document.getElementById('pe-form-titulo')?.textContent||'Ficha';
  const fichas=peState.formsDB||peLerConfig().forms;
  let txt=`📝 *${tit}*\n\nPreencha com sinceridade:\n\n`;
  (fichas[peState.formId]||[]).forEach(item=>{ txt+=`Q: ${item.q}\nR: \n\n`; });
  copiarTexto(txt);
}

function peToggleColarArea() {
  const area = document.getElementById('pe-colar-area');
  if (!area) return;
  const isOpen = area.style.display !== 'none';
  area.style.display = isOpen ? 'none' : 'block';
  if (!isOpen) {
    const txt = document.getElementById('pe-colar-texto');
    if (txt) { txt.value = ''; setTimeout(() => txt.focus(), 50); }
  }
}

function peColarRespostasGuardar() {
  const txt = document.getElementById('pe-colar-texto')?.value?.trim();
  if (!txt) return mostrarAviso('⚠️ Nenhum texto para guardar.');
  if (!peState.patientId) return mostrarAviso('⚠️ Selecione primeiro um paciente.');
  const data = new Date().toLocaleDateString('pt-PT');
  guardarNaFicha(peState.patientId, {
    tipo: 'pesquisa_emocional_ficha',
    titulo: 'Respostas do Paciente (Manual)',
    texto: `Respostas recebidas em ${data}:\n\n${txt}`,
    dados: { fonte: 'colar_manual' }
  });
  mostrarAviso('✅ Respostas guardadas no histórico do paciente!');
  peToggleColarArea();
}

function peColarRespostas() { peToggleColarArea(); }

function peGuardarFicha() {
  if (!peState.patientId) return mostrarAviso('⚠️ Selecione um paciente antes de guardar.');
  const medosWrap=document.getElementById('pe-medos-wrapper');
  const isMedos=medosWrap&&medosWrap.style.display!=='none';
  const escWrap=document.getElementById('pe-escudos-wrapper');
  const isEscudos=escWrap&&escWrap.style.display!=='none';
  const data=new Date().toLocaleDateString('pt-PT');
  let texto=''; let hasData=false; const respostasMap={};
  if (isMedos) {
    const res=document.getElementById('pe-medo-resultado');
    if (res&&res.dataset.val) { hasData=true; texto=`AVALIAÇÃO DE MEDOS SUBCONSCIENTES\nData: ${data}\nMedo dominante: ${res.dataset.val}\nTotais por bloco: ${res.dataset.resumo}`; }
  } else if (isEscudos) {
    const res=document.getElementById('pe-escudo-resultado');
    if (res&&res.dataset.val) { hasData=true; texto=`QUESTIONÁRIO DOS ESCUDOS EMOCIONAIS\nData: ${data}\nEscudo dominante: ${res.dataset.val}\nTotais por bloco: ${res.dataset.resumo}`; }
  } else {
    const fichas=peState.formsDB||peLerConfig().forms;
    const tit=document.getElementById('pe-form-titulo')?.textContent||'Ficha';
    texto=`FICHA: ${tit}\nData: ${data}\n\n`;
    (fichas[peState.formId]||[]).forEach((item,idx)=>{ const val=document.getElementById(`pe-r-${idx}`)?.value?.trim()||''; if(val){hasData=true; texto+=`• ${item.q}:\n  R: ${val}\n\n`; respostasMap[item.q]=val;} });
  }
  if (!hasData) return mostrarAviso('⚠️ A ficha está vazia.');
  guardarNaFicha(peState.patientId,{ tipo:'pesquisa_emocional_ficha', titulo:isMedos?'Avaliação de Medos Subconscientes':isEscudos?'Questionário dos Escudos Emocionais':(document.getElementById('pe-form-titulo')?.textContent||'Ficha'), texto, dados:{formId:peState.formId, respostas:respostasMap} });
  mostrarAviso('✅ Ficha guardada no histórico!');
}

// ─── MEDOS ────────────────────────────────────────────────────────

function peTabelaBlocos(lista, prefixo, escala, calc, titulo, intro, idRes) {
  let html = `<h4 style="color:#1e3a8a;margin-bottom:12px;">${titulo}</h4><p style="font-size:0.85rem;color:#64748b;margin-bottom:16px;">${intro}</p>`;
  const cols = escala.length;
  lista.forEach((bloco, bIdx) => {
    html += `<div style="background:#fff1f2;padding:10px 14px;border-radius:6px;font-weight:700;color:#dc2626;margin-top:16px;margin-bottom:10px;">${bloco.emoji ? bloco.emoji + ' ' : peEmo(bloco.name)}Bloco ${bIdx + 1} — ${peEsc(bloco.name)}</div>
      <table style="width:100%;border-collapse:collapse;">
        <tr><th style="text-align:left;padding:8px;font-size:0.82rem;color:#1e3a8a;background:#f8fafc;border:1px solid #e2e8f0;">Afirmação</th>
        ${Array.from({ length: cols }, (_, n) => `<th style="padding:6px;font-size:0.82rem;color:#1e3a8a;background:#f8fafc;border:1px solid #e2e8f0;">${n + 1}<br>${(escala[n].split(' ')[1] || '')}</th>`).join('')}</tr>`;
    bloco.q.forEach((q, qIdx) => {
      html += `<tr><td style="padding:10px 8px;font-size:0.82rem;border:1px solid #e2e8f0;">${peEsc(q)}</td>`;
      for (let i = 1; i <= cols; i++) html += `<td style="text-align:center;border:1px solid #e2e8f0;"><input type="radio" name="${prefixo}_${bIdx}_${qIdx}" value="${i}" onchange="window.${calc}()"></td>`;
      html += `</tr>`;
    });
    html += `</table>`;
  });
  html += `<div id="${idRes}" style="background:#eff6ff;border:1px solid #bfdbfe;padding:14px;border-radius:8px;text-align:center;font-weight:700;color:#0f172a;margin-top:20px;">Aguarda preenchimento...</div>`;
  return html;
}

function peConstruirMedos() {
  const c = document.getElementById('pe-medos-wrapper'); if (!c) return;
  c.innerHTML = peTabelaBlocos(PE_MEDOS, 'pem', PE_ESCALA_MEDOS, 'peCalcMedos', 'Avaliação de Medos Subconscientes', 'Peça ao paciente para avaliar cada afirmação de 1 (discordo totalmente) a 5 (concordo totalmente), respondendo depressa, com a primeira resposta que surgir. A soma de cada bloco é feita sozinha.', 'pe-medo-resultado');
}
function peConstruirEscudos() {
  const c = document.getElementById('pe-escudos-wrapper'); if (!c) return;
  c.innerHTML = peTabelaBlocos(PE_ESCUDOS_Q, 'pes', PE_ESCALA_ESCUDOS, 'peCalcEscudos', 'Escudos Emocionais Ativos', '1 = não me identifico nada · 2 = tenho momentos em que me sinto assim · 3 = é exatamente o que sinto agora ou com frequência. A soma de cada bloco é feita sozinha.', 'pe-escudo-resultado');
}
function peLerValsRadios(lista, prefixo) {
  return lista.map((b, bi) => b.q.map((_, qi) => { const sel = document.querySelector(`input[name="${prefixo}_${bi}_${qi}"]:checked`); return sel ? parseInt(sel.value, 10) : 0; }));
}
function peCalcMedos() {
  const rk = peRanking(PE_MEDOS, peLerValsRadios(PE_MEDOS, 'pem'), 5);
  const el = document.getElementById('pe-medo-resultado'); if (!el) return;
  el.innerHTML = peRankingHtml(rk, 0, 'Medo');
  el.dataset.val = rk.max ? rk.itens.filter(x => x.dominante).map(x => x.nome).join(' e ') : '';
  el.dataset.resumo = rk.max ? rk.itens.slice().sort((a, b) => b.soma - a.soma).map(x => `${x.nome}: ${x.soma}`).join(' | ') : '';
}
function peCalcEscudos() {
  const rk = peRanking(PE_ESCUDOS_Q, peLerValsRadios(PE_ESCUDOS_Q, 'pes'), 3);
  const el = document.getElementById('pe-escudo-resultado'); if (!el) return;
  el.innerHTML = peRankingHtml(rk, 0, 'Escudo');
  el.dataset.val = rk.max ? rk.itens.filter(x => x.dominante).map(x => x.nome).join(' e ') : '';
  el.dataset.resumo = rk.max ? rk.itens.slice().sort((a, b) => b.soma - a.soma).map(x => `${x.nome}: ${x.soma}`).join(' | ') : '';
}

// ─── VIA DE INVESTIGAÇÃO ──────────────────────────────────────────

function peEscolherVia(n,el) {
  peState.path=n;
  [1,2,3].forEach(i=>{ const c=document.getElementById(`pe-via-${i}`); if(c){c.style.borderColor=i===n?'#1e3a8a':'#e2e8f0';c.style.background=i===n?'#eff6ff':'white';} });
  const q=document.getElementById('pe-quadrantes-area'); if(q) q.style.display=n===2?'block':'none';
}

function peToggleQuadrante(val,el) {
  el.dataset.sel=el.dataset.sel==='1'?'':'1';
  el.style.borderColor=el.dataset.sel?'#1e3a8a':'#e2e8f0';
  el.style.background=el.dataset.sel?'#eff6ff':'white';
}

function peSelecionarZonas(preset) {
  const mapa = {
    'all':      ['Frente - Lado Direito','Frente - Lado Esquerdo','Costas - Lado Direito','Costas - Lado Esquerdo'],
    'frente':   ['Frente - Lado Direito','Frente - Lado Esquerdo'],
    'costas':   ['Costas - Lado Direito','Costas - Lado Esquerdo'],
    'direito':  ['Frente - Lado Direito','Costas - Lado Direito'],
    'esquerdo': ['Frente - Lado Esquerdo','Costas - Lado Esquerdo']
  };
  const selecionadas = mapa[preset] || [];
  document.querySelectorAll('#pe-quadrantes-area [id^="pe-q-"]').forEach(el => {
    const label = el.querySelector('div:first-child')?.textContent.trim() || '';
    const ativo = selecionadas.includes(label);
    el.dataset.sel = ativo ? '1' : '';
    el.style.borderColor = ativo ? '#1e3a8a' : '#e2e8f0';
    el.style.background = ativo ? '#eff6ff' : 'white';
  });
}

function peIniciarVia() {
  if (peState.path===1) { peIrPasso('3a'); }
  else if (peState.path===3) { peIrPasso('3c'); }
  else {
    const sel=Array.from(document.querySelectorAll('#pe-quadrantes-area [data-sel="1"]')).map(el=>({ val:el.querySelector('div:first-child').textContent.trim(), desc:el.querySelector('div:last-child').textContent.trim() }));
    if (sel.length===0) return mostrarAviso('⚠️ Selecione pelo menos uma Zona a mapear.');
    peState.quadrants=sel; peState.qIdx=0; peState.mappingData={}; if(!peState.mapId) peState.mapId='m'+Date.now();
    peState.hasBack=sel.some(q=>q.val.includes('Costas'));
    sel.forEach(q=>{ if(!peState.mappingData[q.val]) { const cfg=peLerConfig(); peState.mappingData[q.val]={visitada:false,desc:q.desc,selectedPoints:new Set(),lateralNotes:'',lateralMarks:[],shield:'Não Especificado',epoch:'Transgeracional',epochTime:'',categories:JSON.parse(JSON.stringify(cfg.categories))}; } });
    peIrPasso('3b'); peMostrarZonas();
  }
}

function peCarregarQuadrante() {
  const qName=peState.quadrants[peState.qIdx]?.val;
  if (peState.mappingData[qName]) peState.mappingData[qName].visitada=true;
  const be=document.getElementById('pe-btn-edit-mapa'); if(be) be.style.display='';
  const titulo=document.getElementById('pe-mapa-titulo');
  if (titulo) titulo.textContent=`Pesquisa Visual » ${qName}`;
  const corpo=document.getElementById('pe-mapa-corpo'); if(corpo) corpo.style.display='flex';
  const fin=document.getElementById('pe-fecho-final'); if(fin) fin.style.display='none';
  const rod=document.getElementById('pe-mapa-rodape'); if(rod) rod.style.display='flex';
  peState.catId='vital'; peRenderizarTabs(); peCarregarCategoria('vital');
}

function peRolarTopo() {
  const t=document.getElementById('pe-mapa-titulo');
  try { if (t&&t.scrollIntoView) t.scrollIntoView({block:'start'}); } catch(e){}
  try { window.scrollTo(0,0); } catch(e){}
}

function peGuardarNotasLaterais() {
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (qData && peState.catId==='lateral') qData.lateralNotes=document.getElementById('pe-lateral-notas')?.value||'';
}

function peAtualizarBotaoSeguinte() {
  const btn=document.getElementById('pe-btn-seguinte'); if (!btn) return;
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  const cats=qData?.categories||[];
  const i=cats.findIndex(c=>c.id===peState.catId);
  const ultimaCat=i>=cats.length-1;
  const ultimaZona=peState.qIdx>=peState.quadrants.length-1;
  btn.textContent=!ultimaCat?'Seguinte ➔':'Concluir Zona ➔';
}

// Ordem por zona: Vitais → Entrada → Leitura dos Lados → Superior → Central → Inferior
function peSeguinte() {
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  peGuardarNotasLaterais();
  const cats=qData.categories;
  const i=cats.findIndex(c=>c.id===peState.catId);
  if (i<cats.length-1) { peCarregarCategoria(cats[i+1].id); return; }
  peMostrarZonas();
}

// ─── ESCOLHA DA ZONA A MAPEAR ─────────────────────────────────────
function peMostrarZonas() {
  peGuardarNotasLaterais();
  const box=document.getElementById('pe-fecho-final'); if (!box) return;
  const corpo=document.getElementById('pe-mapa-corpo'); if (corpo) corpo.style.display='none';
  const rod=document.getElementById('pe-mapa-rodape'); if (rod) rod.style.display='none';
  const be=document.getElementById('pe-btn-edit-mapa'); if (be) be.style.display='none';
  const titulo=document.getElementById('pe-mapa-titulo'); if (titulo) titulo.textContent='Pesquisa Visual » Zonas a Mapear';
  const nVis=peState.quadrants.filter(q=>peState.mappingData[q.val]?.visitada).length;
  box.style.display='block';
  box.innerHTML=`<div style="font-size:0.85rem;color:#64748b;margin-bottom:12px;">${nVis} de ${peState.quadrants.length} zona${peState.quadrants.length===1?'':'s'} mapeada${nVis===1?'':'s'}. Escolha a zona a mapear:</div>`+peState.quadrants.map((q,i)=>{
    const d=peState.mappingData[q.val]||{}; const n=d.selectedPoints?d.selectedPoints.size:0;
    const lado=q.val.replace(/^Frente - /,'frente · ').replace(/^Costas - /,'costas · ');
    return `<button onclick="window.peIniciarZona(${i})" style="display:block;width:100%;text-align:left;margin-bottom:10px;padding:16px;border:2px solid ${d.visitada?'#16a34a':'#1e3a8a'};background:${d.visitada?'#f0fdf4':'#eff6ff'};border-radius:10px;cursor:pointer;">
      <div style="font-weight:700;color:#0f172a;font-size:0.95rem;">${d.visitada?'✅ Continuar':'▶ Iniciar'} pesquisa ${q.val.includes('Direito')?'lado direito':'lado esquerdo'} ${q.val.startsWith('Costas')?'costas':'frente'}</div>
      <div style="font-size:0.78rem;color:#64748b;margin-top:4px;">${q.val}${d.visitada?` · ${n} ponto${n===1?'':'s'} marcado${n===1?'':'s'}`:''}</div></button>`;
  }).join('')+
  `<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
    <button onclick="window.peCancelarMapeamento()" style="background:white;border:1px solid #e2e8f0;padding:12px 16px;border-radius:8px;font-weight:600;cursor:pointer;">Cancelar</button>
    <button onclick="window.peAbrirFecho()" style="background:#16a34a;color:white;padding:12px 18px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">✅ Terminar Pesquisa${nVis?` (${nVis})`:''}</button>
  </div>`;
  peRolarTopo();
}

function peIniciarZona(i) {
  peState.qIdx=i;
  const fin=document.getElementById('pe-fecho-final'); if (fin) fin.style.display='none';
  peCarregarQuadrante();
}

function peProximoQuadrante() { peSeguinte(); }

// ─── FECHO (só quando se decide terminar a pesquisa) ────────────

const PE_ESCUDOS=['Desproteção','Desvalorização','Impotência','Sobrevivência','Perda'];

function peCancelarMapeamento() {
  const feito=peState.quadrants.some(q=>peState.mappingData[q.val]?.visitada);
  if (feito && !confirm('Cancelar a pesquisa? O que já marcou será perdido.')) return;
  peIrPasso('2');
}

function peAbrirFecho() {
  peGuardarNotasLaterais();
  if (!peState.quadrants.some(q=>peState.mappingData[q.val]?.visitada)) { mostrarAviso('⚠️ Mapeie pelo menos uma zona antes de terminar.'); return; }
  const box=document.getElementById('pe-fecho-final'); if (!box) return;
  const corpo=document.getElementById('pe-mapa-corpo'); if (corpo) corpo.style.display='none';
  const rod=document.getElementById('pe-mapa-rodape'); if (rod) rod.style.display='none';
  const be=document.getElementById('pe-btn-edit-mapa'); if (be) be.style.display='none';
  const titulo=document.getElementById('pe-mapa-titulo'); if (titulo) titulo.textContent='Fecho da Pesquisa';
  box.style.display='block';
  box.innerHTML=`<div style="font-size:0.85rem;color:#64748b;margin-bottom:12px;">Indique o padrão de defesa e a origem/tempo de cada zona mapeada.</div>`+
  peState.quadrants.map((q,i)=>{
    const d=peState.mappingData[q.val]; if(!d) return '';
    if (!d.visitada && peState.quadrants.some(z=>peState.mappingData[z.val]?.visitada)) return '';
    const n=d.selectedPoints?d.selectedPoints.size:0;
    return `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin-bottom:14px;">
      <div style="font-weight:700;color:#1e3a8a;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid #e2e8f0;">${q.val} <span style="font-weight:500;color:#64748b;font-size:0.8rem;">· ${n} ponto${n===1?'':'s'}</span></div>
      <label style="font-size:0.85rem;font-weight:700;color:#334155;display:block;margin-bottom:8px;">Padrão de Defesa Ativo:</label>
      <div id="pe-fz-esc-${i}" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        ${PE_ESCUDOS.map(e=>{const on=d.shield===e;return `<div onclick="window.peEscolherEscudoZona(${i},'${e}',this)" data-ativo="${on?'1':''}" style="flex:1;min-width:100px;padding:10px;border:2px solid ${on?'#1e3a8a':'#e2e8f0'};background:${on?'#eff6ff':'white'};color:${on?'#1e3a8a':'#64748b'};border-radius:8px;cursor:pointer;text-align:center;font-size:0.82rem;font-weight:600;">${e}</div>`}).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div><label style="font-size:0.82rem;font-weight:700;color:#334155;display:block;margin-bottom:6px;">Origem do Gatilho:</label>
          <select id="pe-fz-epoca-${i}" onchange="window.peAtualizarEpocaZona(${i})" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;">
            ${[['Transgeracional','Transgeracional (Herança)'],['Gestacional','Durante a Gestação'],['Pós-parto / Biográfico','Depois do Parto (Biográfico)']].map(([v,t])=>`<option value="${v}"${d.epoch===v?' selected':''}>${t}</option>`).join('')}
          </select></div>
        <div><label id="pe-fz-lbl-${i}" style="font-size:0.82rem;font-weight:700;color:#334155;display:block;margin-bottom:6px;"></label>
          <input type="text" id="pe-fz-tempo-${i}" value="${(d.epochTime||'').replace(/"/g,'&quot;')}" placeholder="Ex: Há 1 geração..." style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;"></div>
      </div></div>`;
  }).join('')+
  `<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;border-top:1px solid #e2e8f0;position:sticky;bottom:0;z-index:20;background:white;box-shadow:0 -6px 12px rgba(15,23,42,.08);padding:12px 4px calc(12px + env(safe-area-inset-bottom));">
    <button onclick="window.peVoltarAoMapa()" style="background:white;border:1px solid #e2e8f0;padding:12px 18px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Voltar à Pesquisa</button>
    <button onclick="window.peConcluirFecho()" style="background:#1e3a8a;color:white;padding:12px 24px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Gravar e Avançar ➔</button>
  </div>`;
  peState.quadrants.forEach((q,i)=>peAtualizarEpocaZona(i));
  peRolarTopo();
}

function peAtualizarEpocaZona(i) {
  const v=document.getElementById(`pe-fz-epoca-${i}`)?.value;
  const l=document.getElementById(`pe-fz-lbl-${i}`); if (!l) return;
  l.textContent=v==='Transgeracional'?'Gerações:':v==='Gestacional'?'Mês Intrauterino:':'Idade / Época:';
}

function peEscolherEscudoZona(i,shield,el) {
  document.querySelectorAll(`#pe-fz-esc-${i} div`).forEach(b=>{b.dataset.ativo='';b.style.borderColor='#e2e8f0';b.style.background='white';b.style.color='#64748b';});
  el.dataset.ativo='1'; el.style.borderColor='#1e3a8a'; el.style.background='#eff6ff'; el.style.color='#1e3a8a';
  const d=peState.mappingData[peState.quadrants[i]?.val]; if (d) d.shield=shield;
}

function peLerFecho() {
  peState.quadrants.forEach((q,i)=>{
    const d=peState.mappingData[q.val]; if(!d) return;
    const b=document.querySelector(`#pe-fz-esc-${i} div[data-ativo="1"]`);
    d.shield=b?b.textContent.trim():'Não Especificado';
    d.epoch=document.getElementById(`pe-fz-epoca-${i}`)?.value||'Transgeracional';
    d.epochTime=document.getElementById(`pe-fz-tempo-${i}`)?.value||'';
  });
}

function peVoltarAoMapa() { peLerFecho(); peMostrarZonas(); }

function peConcluirFecho() {
  peLerFecho();
  const fin=document.getElementById('pe-fecho-final'); if (fin) fin.style.display='none';
  peConsolidarEscudosMapa(); peIrPasso('4');
}

// ─── MAPA SVG ─────────────────────────────────────────────────────

function peRenderizarTabs() {
  const bar=document.getElementById('pe-categorias-tabs');
  if (!bar) return;
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  bar.innerHTML='';
  qData.categories.forEach(cat=>{
    const btn=document.createElement('button');
    btn.textContent=cat.name;
    btn.style.cssText=`padding:8px 14px;border:1px solid ${cat.id===peState.catId?'#1e3a8a':'#e2e8f0'};background:${cat.id===peState.catId?'#1e3a8a':'white'};color:${cat.id===peState.catId?'white':'#64748b'};border-radius:8px;cursor:pointer;font-size:0.8rem;font-weight:600;white-space:nowrap;`;
    btn.onclick=()=>peCarregarCategoria(cat.id);
    bar.appendChild(btn);
  });
}

function peCentrarMapa() {
  setTimeout(()=>{
    const w=document.getElementById('pe-svg-wrapper');
    try { if (w&&w.scrollIntoView) w.scrollIntoView({block:'center',behavior:'auto'}); } catch(e){}
  },60);
}

function peCarregarCategoria(catId) {
  peState.catId=catId; peRenderizarTabs();
  peMostrarInfoPonto(null);
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  const cat=qData.categories.find(c=>c.id===catId);
  const lateralArea=document.getElementById('pe-lateral-area');
  const pontosGrid=document.getElementById('pe-pontos-grid');
  if (catId==='lateral') {
    if (lateralArea) lateralArea.style.display='block';
    if (pontosGrid) pontosGrid.style.display='none';
    const ln=document.getElementById('pe-lateral-notas'); if(ln) ln.value=qData.lateralNotes||'';
    peAtualizarContadorMarcas(qData);
  } else {
    if (lateralArea) lateralArea.style.display='none';
    if (pontosGrid) pontosGrid.style.display='grid';
    peRenderizarPontos(cat,qData.selectedPoints);
  }
  peRenderizarSVG(cat,qData.selectedPoints);
  peAtualizarBotaoSeguinte();
  peCentrarMapa();
}

function peRenderizarPontos(cat,selectedSet) {
  const container=document.getElementById('pe-pontos-grid');
  if (!container) return;
  container.innerHTML='';
  const zoneVal=peState.quadrants[peState.qIdx]?.val||'';
  const zoneLabel=(()=>{
    if (zoneVal.includes('Frente')&&zoneVal.includes('Direito')) return 'Frente Direita';
    if (zoneVal.includes('Frente')&&zoneVal.includes('Esquerdo')) return 'Frente Esquerda';
    if (zoneVal.includes('Costas')&&zoneVal.includes('Direito')) return 'Costas Direita';
    if (zoneVal.includes('Costas')&&zoneVal.includes('Esquerdo')) return 'Costas Esquerda';
    return zoneVal;
  })();
  const zoneBadge=zoneLabel?`<div style="display:inline-block;background:#eff6ff;color:#1e40af;font-size:0.65rem;font-weight:700;padding:2px 7px;border-radius:20px;margin-bottom:5px;letter-spacing:0.02em;">📍 ${zoneLabel}</div>`:'';
  cat.points.forEach(p=>{
    const isSel=selectedSet.has(p.id);
    const div=document.createElement('div');
    div.id=`pe-btn-${p.id}`;
    div.style.cssText=`background:${isSel?'#fef2f2':'#f8fafc'};border:2px solid ${isSel?'#dc2626':'#e2e8f0'};border-radius:10px;padding:12px;cursor:pointer;transition:.2s;`;
    div.innerHTML=`${zoneBadge}<div style="font-weight:700;font-size:0.88rem;color:#0f172a;">${p.name}</div><div style="font-size:0.75rem;color:${cat.cor};font-weight:600;">${p.organ}</div><div style="font-size:0.72rem;color:#64748b;margin-top:4px;">${p.desc}</div>`;
    div.onclick=()=>peTogglePonto(p.id,!selectedSet.has(p.id));
    container.appendChild(div);
  });
}

// Parte um nome comprido em linhas curtas (máx. 3) para caber ao lado do corpo.
function peQuebrar(texto,max) {
  const palavras=String(texto||'').split(/\s+/).filter(Boolean);
  const linhas=[]; let atual='';
  palavras.forEach(w=>{
    if (atual && (atual+' '+w).length>max) { linhas.push(atual); atual=w; }
    else atual=atual?atual+' '+w:w;
  });
  if (atual) linhas.push(atual);
  if (linhas.length>3) { linhas.length=3; linhas[2]=linhas[2].replace(/.{0,2}$/,'…'); }
  return linhas;
}

// Escreve o nome (e o órgão) de cada ponto nas margens do mapa, com uma linha até ao ponto.
function peDesenharRotulos(cat,selectedSet,g,edit) {
  const NS='http://www.w3.org/2000/svg';
  g.innerHTML='';
  const lado=new Map();
  const centrais=[];
  cat.points.forEach(p=>{
    if (p.x<96) lado.set(p.id,'L'); else if (p.x>104) lado.set(p.id,'R'); else centrais.push(p);
  });
  centrais.sort((a,b)=>a.y-b.y).forEach((p,k)=>lado.set(p.id,k%2?'R':'L'));
  ['L','R'].forEach(side=>{
    const arr=cat.points.filter(p=>lado.get(p.id)===side).map(p=>{
      const lines=peQuebrar(p.name,16);
      const mostraOrgao=!!p.organ && peNorm(p.organ)!==peNorm(p.name);
      return { p, lines, mostraOrgao, h:lines.length*10+(mostraOrgao?9:0)-(mostraOrgao?0:1), top:0 };
    }).sort((a,b)=>a.p.y-b.p.y);
    let prev=2;
    arr.forEach(l=>{ l.top=Math.max(l.p.y-l.h/2,prev); prev=l.top+l.h+4; });
    let limite=398;
    for (let k=arr.length-1;k>=0;k--) { const l=arr[k]; if (l.top+l.h>limite) l.top=limite-l.h; limite=l.top-4; }
    const ex=side==='L'?0:200;
    arr.forEach(l=>{
      const p=l.p; const sel=selectedSet.has(p.id);
      const ln=document.createElementNS(NS,'line');
      ln.setAttribute('x1',p.x); ln.setAttribute('y1',p.y); ln.setAttribute('x2',ex); ln.setAttribute('y2',l.top+5);
      ln.setAttribute('stroke',sel?'#dc2626':'#94a3b8'); ln.setAttribute('stroke-width',sel?'0.9':'0.5'); ln.setAttribute('pointer-events','none');
      g.appendChild(ln);
      const t=document.createElementNS(NS,'text');
      t.setAttribute('x',side==='L'?-3:203); t.setAttribute('text-anchor',side==='L'?'end':'start');
      t.setAttribute('pointer-events','none');
      l.lines.forEach((txt,i)=>{
        const ts=document.createElementNS(NS,'tspan');
        ts.setAttribute('x',side==='L'?-3:203); ts.setAttribute('y',l.top+8+i*10);
        ts.setAttribute('font-size','8.5'); ts.setAttribute('font-weight','700'); ts.setAttribute('fill',sel?'#dc2626':'#0f172a');
        ts.textContent=txt; t.appendChild(ts);
      });
      if (l.mostraOrgao) {
        const org=document.createElementNS(NS,'tspan');
        org.setAttribute('x',side==='L'?-3:203); org.setAttribute('y',l.top+8+l.lines.length*10-1);
        org.setAttribute('font-size','7'); org.setAttribute('font-weight','600'); org.setAttribute('fill',sel?'#dc2626':cat.cor);
        org.textContent=p.organ; t.appendChild(org);
      }
      g.appendChild(t);
      const r=document.createElementNS(NS,'rect');
      r.setAttribute('x',side==='L'?-82:200); r.setAttribute('y',l.top-2); r.setAttribute('width',82); r.setAttribute('height',l.h+4);
      r.setAttribute('fill','transparent'); r.style.cursor='pointer';
      r.addEventListener('pointerdown',(e)=>{
        e.preventDefault(); e.stopPropagation();
        if (edit) { peState.editPonto=p.id; peAtualizarPainelEdicao(p); peMoverAnel(p); }
        else peTogglePonto(p.id,!selectedSet.has(p.id));
      });
      g.appendChild(r);
    });
  });
}

function peRenderizarSVG(cat,selectedSet) {
  const svg=document.getElementById('pe-svg');
  if (!svg) return;
  svg.innerHTML=({superior:PE_PESCOCO_SVG,central:PE_CENTRAL_SVG,inferior:PE_INFERIOR_SVG})[cat.id]||PE_CORPO_SVG;
  if (cat.id==='lateral') svg.innerHTML+=PE_LATERAL_CONTORNO;
  const edit=peState.editMode;
  if (edit && cat.points.length && !cat.points.some(pt=>pt.id===peState.editPonto)) peState.editPonto=cat.points[0].id;
  const gRot=document.createElementNS('http://www.w3.org/2000/svg','g'); gRot.setAttribute('id','pe-rotulos'); svg.appendChild(gRot);
  peDesenharRotulos(cat,selectedSet,gRot,edit);
  cat.points.forEach(p=>{
    const isSel=selectedSet.has(p.id);
    const escolhido=edit&&peState.editPonto===p.id;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('data-pid',p.id);
    c.setAttribute('cx',p.x); c.setAttribute('cy',p.y); c.setAttribute('r',isSel?'10':'8');
    c.setAttribute('fill',isSel?'#dc2626':cat.cor); c.setAttribute('stroke',escolhido?'#1e3a8a':(isSel?'#fef08a':'white')); c.setAttribute('stroke-width',escolhido?'3':(isSel?'3':'1.5'));
    const title=document.createElementNS('http://www.w3.org/2000/svg','title'); title.textContent=p.name; c.appendChild(title);
    const hit=document.createElementNS('http://www.w3.org/2000/svg','circle');
    hit.setAttribute('data-hit',p.id);
    hit.setAttribute('cx',p.x); hit.setAttribute('cy',p.y); hit.setAttribute('r',edit?'20':'16'); hit.setAttribute('fill','transparent');
    if (edit) {
      hit.style.cursor='grab'; hit.style.touchAction='none';
      hit.addEventListener('pointerdown',(e)=>{
        e.preventDefault(); e.stopPropagation();
        peState.editPonto=p.id; peAtualizarPainelEdicao(p); peMoverAnel(p);
        peState.desfazer={id:p.id,x:p.x,y:p.y};
        try { hit.setPointerCapture(e.pointerId); } catch(_) {}
        const ctm=svg.getScreenCTM();
        if (!ctm) return;
        const inv=ctm.inverse();
        const aoPonto=(ev)=>{ const pt=svg.createSVGPoint(); pt.x=ev.clientX; pt.y=ev.clientY; return pt.matrixTransform(inv); };
        const ini=aoPonto(e); const dx0=p.x-ini.x, dy0=p.y-ini.y;
        // linhas-guia para ver o local exato por baixo do dedo
        const gv=document.createElementNS('http://www.w3.org/2000/svg','line'); const gh=document.createElementNS('http://www.w3.org/2000/svg','line');
        [gv,gh].forEach(g=>{ g.setAttribute('stroke','#1e3a8a'); g.setAttribute('stroke-width','0.6'); g.setAttribute('stroke-dasharray','2 2'); g.setAttribute('pointer-events','none'); svg.insertBefore(g,svg.firstChild.nextSibling); });
        const desenhar=()=>{
          peAgendarRotulos(cat,selectedSet); peMoverAnel(p);
          c.setAttribute('cx',p.x); c.setAttribute('cy',p.y); hit.setAttribute('cx',p.x); hit.setAttribute('cy',p.y);
          gv.setAttribute('x1',p.x); gv.setAttribute('x2',p.x); gv.setAttribute('y1',0); gv.setAttribute('y2',400);
          gh.setAttribute('y1',p.y); gh.setAttribute('y2',p.y); gh.setAttribute('x1',0); gh.setAttribute('x2',200);
        };
        c.setAttribute('stroke','#1e3a8a'); c.setAttribute('stroke-width','3');
        desenhar();
        const mover=(ev)=>{
          const q=aoPonto(ev);
          p.x=Math.round(Math.max(0,Math.min(200,q.x+dx0))*10)/10;
          p.y=Math.round(Math.max(0,Math.min(400,q.y+dy0))*10)/10;
          desenhar(); peMoverAnel(p);
        };
        const fim=()=>{
          hit.removeEventListener('pointermove',mover); hit.removeEventListener('pointerup',fim); hit.removeEventListener('pointercancel',fim);
          gv.remove(); gh.remove();
          peGravarPosicao(p.id,p.x,p.y);
        };
        hit.addEventListener('pointermove',mover); hit.addEventListener('pointerup',fim); hit.addEventListener('pointercancel',fim);
      });
    } else {
      hit.addEventListener('pointerdown',(e)=>{ e.preventDefault(); e.stopPropagation(); peTogglePonto(p.id,!selectedSet.has(p.id)); });
    }
    svg.appendChild(c); svg.appendChild(hit);
  });
  if (cat.id==='lateral') {
    const qD=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
    if (qD) {
      qD.lateralMarks=qD.lateralMarks||[];
      qD.lateralMarks.forEach(m=>{
        const b=document.createElementNS('http://www.w3.org/2000/svg','circle');
        b.setAttribute('cx',m.x); b.setAttribute('cy',m.y); b.setAttribute('r','6'); b.setAttribute('fill','#0f172a'); b.setAttribute('stroke','white'); b.setAttribute('stroke-width','1.5'); b.setAttribute('pointer-events','none');
        svg.appendChild(b);
      });
      svg.style.touchAction='none';
      svg.onpointerdown=(e)=>{
        const ctm=svg.getScreenCTM(); if (!ctm) return;
        const pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
        const q=pt.matrixTransform(ctm.inverse());
        const x=Math.round(Math.max(0,Math.min(200,q.x))*10)/10, y=Math.round(Math.max(0,Math.min(400,q.y))*10)/10;
        const perto=qD.lateralMarks.findIndex(m=>Math.hypot(m.x-x,m.y-y)<=8);
        if (perto>=0) qD.lateralMarks.splice(perto,1); else qD.lateralMarks.push({x,y});
        peRenderizarSVG(cat,qD.selectedPoints);
        peAtualizarContadorMarcas(qD);
      };
    }
    return;
  }
  if (edit) {
    const pe=cat.points.find(pt=>pt.id===peState.editPonto); peMoverAnel(pe); peAtualizarPainelEdicao(pe||null);
    // Tocar num sítio vazio do mapa coloca lá o ponto escolhido (muito mais rápido que as setas).
    svg.style.touchAction='none';
    svg.onpointerdown=(e)=>{
      const escolhido=cat.points.find(pt=>pt.id===peState.editPonto);
      const ctm=svg.getScreenCTM();
      if (!escolhido||!ctm) return;
      const pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
      const q=pt.matrixTransform(ctm.inverse());
      peState.desfazer={id:escolhido.id,x:escolhido.x,y:escolhido.y};
      escolhido.x=Math.round(Math.max(0,Math.min(200,q.x))*10)/10;
      escolhido.y=Math.round(Math.max(0,Math.min(400,q.y))*10)/10;
      peAtualizarPontoSVG(cat,escolhido,selectedSet);
      peGravarPosicao(escolhido.id,escolhido.x,escolhido.y);
    };
  } else { svg.onpointerdown=null; }
}

function peAtualizarContadorMarcas(qData) {
  const el=document.getElementById('pe-lateral-contador');
  if (!el||!qData) return;
  const n=(qData.lateralMarks||[]).length;
  el.textContent=n?`${n} ${n>1?'locais marcados':'local marcado'}`:'Nenhum local marcado';
}

function peLimparMarcas() {
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  qData.lateralMarks=[];
  const cat=qData.categories.find(c=>c.id==='lateral');
  if (cat) peRenderizarSVG(cat,qData.selectedPoints);
  peAtualizarContadorMarcas(qData);
}

// Mostra o nome, o órgão e a descrição do ponto tocado, por baixo do mapa.
function peMostrarInfoPonto(p,cor) {
  const el=document.getElementById('pe-info-ponto');
  if (!el) return;
  if (!p) { el.style.display='none'; return; }
  el.style.display='block';
  el.innerHTML=`<div style="font-weight:800;color:#0f172a;font-size:0.95rem;">${peEsc(p.name)}</div>`
    +(p.organ?`<div style="font-weight:700;color:${cor||'#1e3a8a'};font-size:0.8rem;margin-bottom:4px;">${peEsc(p.organ)}</div>`:'')
    +(p.desc?`<div style="font-size:0.85rem;color:#334155;">${peEsc(p.desc)}</div>`:'')
    +(p.r?`<div style="font-size:0.8rem;color:#64748b;margin-top:4px;font-style:italic;">${peEsc(p.r)}</div>`:'');
}

// Atualiza só o ponto (e os nomes) sem redesenhar o mapa todo: é isto que torna o movimento rápido.
function peAtualizarPontoSVG(cat,p,selectedSet) {
  const svg=document.getElementById('pe-svg');
  if (!svg) return;
  svg.querySelectorAll(`[data-pid="${p.id}"],[data-hit="${p.id}"]`).forEach(el=>{ el.setAttribute('cx',p.x); el.setAttribute('cy',p.y); });
  peMoverAnel(p);
  peAgendarRotulos(cat,selectedSet);
}

let __peRaf=null;
function peAgendarRotulos(cat,selectedSet) {
  if (__peRaf) return;
  const f=()=>{
    __peRaf=null;
    const g=document.getElementById('pe-rotulos');
    if (g) peDesenharRotulos(cat,selectedSet,g,peState.editMode);
  };
  __peRaf=(typeof requestAnimationFrame==='function')?requestAnimationFrame(f):setTimeout(f,16);
}

// Guarda a nova posição do ponto (para todas as zonas desta consulta e para as próximas).
function peGravarPosicao(id,x,y) {
  window.__pePosicoes=window.__pePosicoes||{}; window.__pePosicoes[peChavePos(id)]=[x,y];
  peGuardarPosicoesRemoto();
  const cfg=peLerConfig();
  cfg.categories.forEach(cat=>cat.points.forEach(pt=>{ if(pt.id===id){ pt.x=x; pt.y=y; } }));
  peGuardarConfig(cfg);
  Object.values(peState.mappingData||{}).forEach(q=>q.categories.forEach(cat=>cat.points.forEach(pt=>{ if(pt.id===id){ pt.x=x; pt.y=y; } })));
  if (peState.appData) peState.appData.categories.forEach(cat=>cat.points.forEach(pt=>{ if(pt.id===id){ pt.x=x; pt.y=y; } }));
}

function peAtualizarPainelEdicao(p) {
  const el=document.getElementById('pe-edit-ponto');
  if (!el) return;
  el.innerHTML=p?`Ponto escolhido: <b>${peEsc(p.name)}</b>`:'Toque num ponto para o escolher.';
}

function peNudge(dx,dy,passo) {
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  const cat=qData.categories.find(c=>c.id===peState.catId);
  if (!cat||!cat.points.length) return mostrarAviso('⚠️ Esta categoria não tem pontos para mover.');
  const p=cat.points.find(pt=>pt.id===peState.editPonto)||cat.points[0];
  peState.editPonto=p.id;
  const k=passo||1;
  p.x=Math.round(Math.max(0,Math.min(200,p.x+dx*k))*10)/10;
  p.y=Math.round(Math.max(0,Math.min(400,p.y+dy*k))*10)/10;
  peState.nudgePendente=p.id;
  peAtualizarPontoSVG(cat,p,qData.selectedPoints);
}

let __peNudgeTimer=null, __peNudgeRep=null;
function peNudgeIniciar(dx,dy,ev) {
  if (ev && ev.preventDefault) ev.preventDefault();
  peNudgeParar();
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  const cat=qData&&qData.categories.find(c=>c.id===peState.catId);
  const p0=cat&&cat.points.find(pt=>pt.id===peState.editPonto);
  if (p0) peState.desfazer={id:p0.id,x:p0.x,y:p0.y};
  peNudge(dx,dy,1);
  let n=0;
  // Mantendo premido: começa devagar e vai acelerando (2 → 4 → 8 → 14 por passo).
  __peNudgeTimer=setTimeout(()=>{
    __peNudgeRep=setInterval(()=>{ n++; peNudge(dx,dy,n<8?2:n<20?4:n<40?8:14); },40);
  },280);
}
function peNudgeParar() {
  if (__peNudgeTimer) { clearTimeout(__peNudgeTimer); __peNudgeTimer=null; }
  if (__peNudgeRep) { clearInterval(__peNudgeRep); __peNudgeRep=null; }
  if (peState.nudgePendente) {
    const id=peState.nudgePendente; peState.nudgePendente=null;
    const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
    const cat=qData&&qData.categories.find(c=>c.id===peState.catId);
    const p=cat&&cat.points.find(pt=>pt.id===id);
    if (p) peGravarPosicao(p.id,p.x,p.y);
  }
}

// Volta o último ponto mexido ao sítio onde estava antes.
function peDesfazerMovimento() {
  const d=peState.desfazer;
  if (!d) return mostrarAviso('⚠️ Ainda não há nenhum movimento para desfazer.');
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  qData.categories.forEach(cat=>cat.points.forEach(pt=>{ if(pt.id===d.id){ pt.x=d.x; pt.y=d.y; } }));
  peGravarPosicao(d.id,d.x,d.y);
  peState.desfazer=null;
  const cat=qData.categories.find(c=>c.id===peState.catId);
  if (cat) peRenderizarSVG(cat,qData.selectedPoints);
}

// Anel azul à volta do ponto escolhido no modo edição.
function peMoverAnel(p) {
  const svg=document.getElementById('pe-svg');
  if (!svg||!p) return;
  let a=document.getElementById('pe-anel');
  if (!a) {
    a=document.createElementNS('http://www.w3.org/2000/svg','circle');
    a.setAttribute('id','pe-anel'); a.setAttribute('r','13'); a.setAttribute('fill','none');
    a.setAttribute('stroke','#1e3a8a'); a.setAttribute('stroke-width','2'); a.setAttribute('stroke-dasharray','3 2'); a.setAttribute('pointer-events','none');
    svg.appendChild(a);
  }
  a.setAttribute('cx',p.x); a.setAttribute('cy',p.y);
}

function peReporPosicoes() {
  window.__pePosicoes={}; peGuardarPosicoesRemoto();
  const cfg=peLerConfig();
  const orig={}; PE_CAT.forEach(cat=>cat.points.forEach(pt=>{ orig[pt.id]={x:pt.x,y:pt.y}; }));
  const rep=(cats)=>cats.forEach(cat=>cat.points.forEach(pt=>{ if(orig[pt.id]){ pt.x=orig[pt.id].x; pt.y=orig[pt.id].y; } }));
  rep(cfg.categories); peGuardarConfig(cfg);
  Object.values(peState.mappingData||{}).forEach(q=>rep(q.categories));
  if (peState.appData) rep(peState.appData.categories);
  peState.editPonto=null; peAtualizarPainelEdicao(null);
  peCarregarCategoria(peState.catId);
  mostrarAviso('✅ Posições originais repostas.');
}

function peTogglePonto(id,isSelected) {
  const qData=peState.mappingData[peState.quadrants[peState.qIdx]?.val];
  if (!qData) return;
  if (isSelected) qData.selectedPoints.add(id); else qData.selectedPoints.delete(id);
  const cat=qData.categories.find(c=>c.id===peState.catId);
  if (cat) { peRenderizarPontos(cat,qData.selectedPoints); peRenderizarSVG(cat,qData.selectedPoints); peMostrarInfoPonto(cat.points.find(pt=>pt.id===id),cat.cor); }
}

function peToggleEditMapa() {
  peState.editMode=!peState.editMode;
  const btn=document.getElementById('pe-btn-edit-mapa');
  if (btn) { btn.textContent=peState.editMode?'✅ Edição Concluída':'✏️ Modo Edição'; btn.style.background=peState.editMode?'#dc2626':'#e2e8f0'; btn.style.color=peState.editMode?'white':'#334155'; }
  const painel=document.getElementById('pe-edit-painel');
  if (painel) painel.style.display=peState.editMode?'block':'none';
  peState.editPonto=null; peAtualizarPainelEdicao(null);
  peCarregarCategoria(peState.catId);
}

function peEscolherEscudoMapa(shield,el) {
  document.querySelectorAll('#pe-escudos-mapa div').forEach(b=>{ b.dataset.ativo=''; b.style.borderColor='#e2e8f0'; b.style.background='white'; b.style.color='#64748b'; });
  el.dataset.ativo='1'; el.style.borderColor='#1e3a8a'; el.style.background='#eff6ff'; el.style.color='#1e3a8a';
}

function peAtualizarEpocaLabel() {
  const val=document.getElementById('pe-epoca')?.value;
  const lbl=document.getElementById('pe-epoca-label');
  if (!lbl) return;
  lbl.textContent=val==='Transgeracional'?'Gerações:':val==='Gestacional'?'Mês Intrauterino:':'Idade / Época:';
}

// ─── PADRÕES CONSCIENTES ──────────────────────────────────────────

function peCalcEscudo() {
  const chaves=[['desp','Desproteção'],['desv','Desvalorização'],['impo','Impotência'],['sobr','Sobrevivência'],['perd','Perda']];
  const vals=chaves.map(([k,n])=>({n,v:parseInt(document.getElementById(`pe-sel-${k}`)?.value||'0')}));
  const max=Math.max(...vals.map(x=>x.v));
  const el=document.getElementById('pe-escudo-resultado');
  if (!el) return;
  if (max===0) { peState.shieldCalc='Indefinido'; el.textContent='Aguarda pontuação...'; return; }
  const tops=vals.filter(x=>x.v===max);
  peState.shieldCalc=tops.length===1?tops[0].n:'Misto ('+tops.map(t=>t.n).join('+')+')';
  el.textContent=`Padrão Predominante: [${peState.shieldCalc}] com ${max}/10`;
}

function peAtualizarEpocaFinal() {
  const v=document.getElementById('pe-final-epoca')?.value;
  const l=document.getElementById('pe-final-lbl'); if (!l) return;
  l.textContent=v==='Transgeracional'?'Gerações:':v==='Gestacional'?'Mês da gravidez:':'Idade / Época:';
  const t=document.getElementById('pe-final-tempo');
  if (t) t.placeholder=v==='Transgeracional'?'Ex: Há 1 geração...':v==='Gestacional'?'Ex: 3.º mês de gestação':'Ex: Aos 7 anos';
  peRenderPrevia();
}

function peEscolherEscudoFinal(shield,el) {
  peState.finalShield=shield;
  document.querySelectorAll('#pe-escudos-final div').forEach(b=>{ b.style.borderColor='#e2e8f0'; b.style.background='white'; b.style.color='#64748b'; });
  el.style.borderColor='#1e3a8a'; el.style.background='#eff6ff'; el.style.color='#1e3a8a';
  peRenderPrevia();
}

// ─── RECEITA ──────────────────────────────────────────────────────

function pePreencherReceita() {
  const fchoGeral=document.getElementById('pe-fecho-geral');
  if (fchoGeral) fchoGeral.style.display='block';
  if (peState.path===2) {
    const z=peState.quadrants.map(q=>peState.mappingData[q.val]).find(d=>d&&d.visitada&&(d.epochTime||d.epoch));
    const se=document.getElementById('pe-final-epoca'), st=document.getElementById('pe-final-tempo');
    if (z&&se&&!st.value) { se.value=z.epoch||'Transgeracional'; st.value=z.epochTime||''; }
  }
  peAtualizarEpocaFinal();
  if (peState.path===2) {
    peRenderEscudosMapa();
    const dominante = (peState.finalShield && !peState.finalShield.startsWith('Misto'))
      ? peState.finalShield
      : (peState.shieldsDetected && peState.shieldsDetected[0]?.[0]) || null;
    if (dominante) {
      document.querySelectorAll('#pe-escudos-final div').forEach(b=>{
        const ativo = b.textContent.trim()===dominante;
        b.style.borderColor=ativo?'#1e3a8a':'#e2e8f0';
        b.style.background=ativo?'#eff6ff':'white';
        b.style.color=ativo?'#1e3a8a':'#64748b';
      });
      peState.finalShield=dominante;
    }
  }
  const escudo=peState.finalShield!=='Não Especificado'?peState.finalShield:peState.shieldCalc;
  const novoP=peState.path===2;
  const bP=document.getElementById('pe-bloco-paciente'); if (bP) bP.style.display=novoP?'block':'none';
  const lbR=document.getElementById('pe-lbl-receita'), pR=document.getElementById('pe-p-receita'), tR=document.getElementById('pe-receita');
  if (lbR) lbR.textContent=novoP?'Notas do terapeuta (opcional):':'Plano Terapêutico (Receita Visual):';
  if (pR) pR.textContent=novoP?'Aparecem no fim do relatório do paciente.':'Gerado automaticamente cruzando o Padrão, as Massagens e os Pontos. Edite antes de emitir.';
  if (tR) tR.rows=novoP?4:16;
  if (novoP) {
    if (tR && tR.value.startsWith('PLANO DE REEQUIL')) tR.value='';
    peAtualizarEpocaFinal(); peRenderPrevia(); return;
  }
  let txt="PLANO DE REEQUILÍBRIO (TRABALHOS DE CASA):\nBeber um copo de água, ligar a frequência e iniciar a sequência:\n\n";
  if (escudo&&escudo!=='Indefinido'&&escudo!=='Não Especificado') {
    txt+=`🎧 1. Modulação Neuroplástica (${escudo}): Ouve o áudio específico para desprogramar o Padrão de ${escudo} diariamente, ao deitar, durante 7 dias contínuos.\n\n`;
  } else {
    txt+=`🎧 1. Modulação Neuroplástica: Ouve o áudio de modulação diariamente, ao deitar, durante 7 dias contínuos.\n\n`;
  }
  if (peState.path===2) {
    const pontosFrente=[];
    const costasSC=[];
    const costasInf=[];
    const PASSO_PADRAO=`  a) Massajar o ponto com 3 dedos em pinça durante 3 respirações profundas.\n  b) Bater levemente duas vezes sobre o ponto.\n  c) Rodar os dedos duas vezes sobre o ponto (circular).\n  d) Empurrar suavemente para baixo com os dedos (libertar o sentimento).\n`;
    peState.quadrants.forEach(q=>{
      const qData=peState.mappingData[q.val];
      if (!qData||qData.selectedPoints.size===0) return;
      const isF=q.val.includes('Frente'); const isC=q.val.includes('Costas');
      const zLabel=q.val.includes('Frente')&&q.val.includes('Direito')?'Frente Direita'
        :q.val.includes('Frente')&&q.val.includes('Esquerdo')?'Frente Esquerda'
        :q.val.includes('Costas')&&q.val.includes('Direito')?'Costas Direita'
        :q.val.includes('Costas')&&q.val.includes('Esquerdo')?'Costas Esquerda':q.val;
      qData.selectedPoints.forEach(pid=>{
        let pName=pid; let pOrgan=''; let catId='';
        for (const cat of PE_CAT) { const f=cat.points.find(p=>p.id===pid); if(f){pName=f.name;pOrgan=f.organ;catId=cat.id;break;} }
        const entry=`  • [${zLabel}] ${pName}${pOrgan?` — ${pOrgan}`:''}`;
        if (isF) { pontosFrente.push(entry); }
        else if (isC) {
          if (catId==='inferior') costasInf.push(entry);
          else costasSC.push(entry);
        }
      });
    });
    txt+=`📍 2. Estimulação Física e Frequencial:\nObserva a imagem do teu mapa corporal em anexo e localiza cada ponto marcado.\n\n`;
    if (pontosFrente.length>0) {
      txt+=`🫁 PONTOS DA FRENTE:\n`+pontosFrente.join('\n')+'\n';
      txt+=`Localização: Acede diretamente aos pontos assinalados na frente do corpo.\n`;
      txt+=PASSO_PADRAO+'\n';
    }
    if (costasSC.length>0) {
      txt+=`🫀 PONTOS DAS COSTAS — Eixo Superior (S) e Eixo Central (C):\n`+costasSC.join('\n')+'\n';
      txt+=`Localização: A massagem de todos estes pontos nas costas é feita no osso mais saliente que temos na parte de trás do pescoço.\n`;
      txt+=PASSO_PADRAO+'\n';
    }
    if (costasInf.length>0) {
      txt+=`🦵 PONTOS DAS COSTAS — Eixo Inferior (M):\n`+costasInf.join('\n')+'\n';
      txt+=`Localização: A massagem é feita na parte de trás das pernas (coxas posteriores e gémeos na localização exata assinalada no mapa).\n`;
      txt+=PASSO_PADRAO+'\n';
    }
    if (pontosFrente.length===0&&costasSC.length===0&&costasInf.length===0) {
      txt+=`(Nenhum ponto selecionado na pesquisa — revê os quadrantes antes de emitir o plano.)\n\n`;
    }
  }
  const medoRes=document.getElementById('pe-medo-resultado');
  if (medoRes&&medoRes.dataset.val) txt+=`🧠 3. Limpeza de Medos: Para ajudar a libertar ${medoRes.dataset.val}, recomendo a frequência de limpeza de medos profundos.\n\n`;
  const escRes=document.getElementById('pe-escudo-resultado');
  if (escRes&&escRes.dataset.val) txt+=`🛡️ Questionário dos Escudos: escudo(s) mais ativo(s) — ${escRes.dataset.val}.\n\n`;
  if (peState.path===3) txt+=`🎵 3. Gatilho Emocional: Quando sentires a pressão do estressor, faz uma pausa de 3 minutos, respira fundo e ouve a música de ancoragem recomendada.\n\n`;
  const af=peAfinidade(escudo);
  if (af) {
    txt+=`✨ Comando de Libertação e Cura (${escudo}):\n`;
    txt+=`Depois da estimulação, dá um autoabraço, respira fundo e repete em voz alta:\n\n`;
    txt+=`«Liberto agora o sentimento de ${escudo.toUpperCase()}: ${af.libera}, que ficou retido no meu corpo. Deixo ir também tudo o que não me ajuda a crescer; fica só o que preciso de aprender, e o resto entrego com gratidão.»\n`;
    txt+=`(Bater no peito esquerdo com a mão 3 vezes): «Está feito. Fica selado.»\n\n`;
    txt+=`Afirmação de reforço:\n${af.afi}\n«Que assim seja.»\n`;
  }
  const el=document.getElementById('pe-receita');
  if (el) el.value=txt;
}

// ─── RELATÓRIO PARA O PACIENTE · PLANO VISUAL · HISTÓRICO · EVOLUÇÃO ───

const PE_EXEMPLOS = {
  v1:['Uma perda de sentido na vida depois de um divórcio, despedimento ou luto','Deixar de acreditar em algo (fé, projeto, pessoa) em que se confiava muito'],
  v2:['Ter engolido em seco uma injustiça no trabalho ou em família sem poder responder','Ter sido calado/a ou proibido/a de dar opinião desde criança'],
  v3:['Uma traição, separação ou desilusão amorosa que ainda dói','Sentir-se rejeitado/a ou abandonado/a por alguém muito próximo'],
  v4:['Uma notícia ou decisão de alguém que ainda "não desce"','Ter de aceitar uma situação (doença, mudança, perda) contra a vontade'],
  v5:['Ter sentido que perdeu o controlo de uma relação, do dinheiro ou da própria vida','Ter sido mandado/a ou dominado/a por alguém autoritário'],
  v6:['Anos sem se permitir prazer ou criatividade por obrigação ou culpa','Uma relação íntima que apagou a alegria de viver'],
  v7:['Mudanças de casa, falta de dinheiro ou medo de perder o lar ou o emprego','Ter crescido sem estabilidade material ou emocional'],
  i1:['Uma notícia súbita (morte, acidente, diagnóstico) que caiu "do céu"','Um susto grande que fez questionar tudo'],
  i2:['Ter assumido responsabilidades que eram de outros (irmãos mais novos, pais doentes)','Ter sustentado a família sozinho/a'],
  i3:['Querer salvar ou proteger toda a família emocionalmente','Carregar as dores dos pais ou do/a companheiro/a'],
  i4:['Ter de se proteger de críticas ou ameaças vindas de fora','Defender-se num ambiente de trabalho ou escolar hostil'],
  i5:['Guardar uma mágoa íntima que nunca contou a ninguém','Esconder uma ferida para não voltar a sofrer'],
  i6:['Uma vontade de agir ou realizar que foi travada (projeto, emprego, mudança)','Sentir-se impedido/a de fazer aquilo que sabe fazer'],
  i7:['Não conseguir largar alguém do passado (ex-companheiro/a, pessoa falecida)','Dificuldade em soltar objetos, casas ou memórias'],
  i8:['Um bloqueio na carreira ou nas finanças','Sentir que não consegue dar o passo seguinte na vida profissional'],
  i9:['Uma decisão familiar ou afetiva sempre adiada','Um impasse numa relação (ficar ou partir)'],
  i10:['Ter de ceder a exigências de fora contra a própria vontade','Resistir a obedecer a chefes ou a regras impostas'],
  i11:['Uma humilhação por parte de alguém próximo, à frente de outras pessoas','Ter de se "dobrar" por amor ou por dependência'],
  i12:['Dúvida sobre o caminho profissional ou de vida a seguir','Mudanças (emprego, país) feitas sem segurança'],
  i13:['Não sentir que pertence à família, ao grupo ou ao local onde vive','Ter sido deslocado/a (mudanças, adoção, emigração)'],
  N1:['Fases de insónia ou sono leve depois de um acontecimento marcante','Trocar o dia pela noite por ansiedade ou trabalho por turnos'],
  N2:['Viver períodos longos em alerta (conflitos em casa, ameaça, medo constante)','Fobias que surgiram depois de um susto ou de um trauma'],
  N3:['Comentários repetidos que fizeram duvidar do próprio valor ("tu não és capaz")','Comparações constantes com irmãos ou colegas'],
  N4:['Ter de engolir uma situação injusta sem poder falar','Uma discussão ou insulto que ficou "entalado" na garganta'],
  N5:['Longos períodos de pressa, prazos e cansaço','Sentir que o tempo nunca chega para tudo'],
  N6:['Falta de reconhecimento por parte de pais, chefes ou companheiro/a','Um esforço grande que ninguém valorizou'],
  N7:['Choro contido em momentos de luto ou dor ("homem não chora", "tens de ser forte")','Ter de ser forte para os outros e nunca poder desabafar'],
  N8:['Sentir-se impotente para mudar uma situação (doença de alguém, problemas no trabalho)','Adiar ações por medo de errar ou de desiludir'],
  N9:['Aguentar calado/a ordens, abusos ou injustiças','Engolir opiniões para evitar conflitos em família'],
  C1:['Pesos de família: dívidas, doenças, segredos ou expectativas herdadas','Ser a pessoa que resolve os problemas de todos'],
  C2:['Culpas antigas ou rancor que ainda não foram perdoados','Apego a pessoas, coisas ou situações do passado'],
  C3:['Anular-se para ser aceite ou amado/a','Ficar numa relação por medo de ficar só'],
  C4:['Alguém que invade o espaço pessoal (casa, quarto, privacidade)','Conflitos de território com familiares ou vizinhos'],
  C5:['Medo de perder alguém querido (morte, separação)','Um susto de quase-perda (acidente, internamento)'],
  C6:['Ter crescido com falta de afeto, atenção ou dinheiro','Pensar que "nunca é suficiente" ou que "não há para mim"'],
  C7:['Uma relação que cansa e consome (familiar, amorosa ou de trabalho)','Cuidar muito dos outros e receber pouco em troca'],
  C8:['Uma injustiça que ainda causa raiva (partilhas, traições, despedimento)','Ter sido enganado/a ou prejudicado/a por alguém de confiança'],
  C9:['Preocupações constantes com o futuro, os filhos, o dinheiro ou a saúde','Remoer conversas e decisões durante horas'],
  C10:['Uma frustração forte (projeto falhado, perda de um negócio)','Ficar paralisado/a depois de ouvir um "não"'],
  C11:['Uma decisão importante sempre adiada (separação, mudança, mudar de emprego)','Raiva engolida por não conseguir decidir'],
  C12:['Uma perda (luto, divórcio) depois da qual a vida perdeu a alegria','Fases em que "tudo sabe a pouco"'],
  f1:['Exaustão de cuidar de filhos, pais ou companheiro/a sem receber cuidado','Falta de colo e de carinho na infância'],
  f2:['Uma situação em que a tua intimidade ou privacidade não foi respeitada','Uma separação ou perda que desfez a estabilidade do lar'],
  f3:['Longos períodos de luta e stress sem descanso','Chegar à exaustão depois de anos a aguentar tudo'],
  f4:['Projetos de vida que "morreram" (filhos que não vieram, perdas de gravidez, sonhos)','Lutos na família que nunca foram curados'],
  f5:['Medo de falhar financeiramente ou de perder o sustento','Uma traição que quebrou a confiança'],
  f6:['Sentir que não tem lugar na família, no trabalho ou na sociedade','Ter de ser quem não é para pertencer']
};

const PE_ESCUDO_TXT = {
  'Desproteção':{ desc:'Um padrão ligado a injustiça, insegurança e acusação. O subconsciente guarda a sensação de não ter tido proteção ou apoio quando mais foi preciso.', ex:['Sentir que ninguém o/a defendeu','Ter sido acusado/a ou castigado/a injustamente','Viver com insegurança em casa, na escola ou no trabalho'] },
  'Desvalorização':{ desc:'Um padrão ligado a inferioridade, rejeição e incompreensão. O corpo retém memórias de baixa estima e de comparação negativa.', ex:['Ser comparado/a com irmãos ou colegas','Ouvir que não era capaz ou que não era suficiente','Sentir-se posto/a de lado ou ignorado/a'] },
  'Impotência':{ desc:'Um padrão ligado a momentos em que nada do que se fazia tinha efeito. Fica a sensação de paralisia ou de incapacidade aprendida.', ex:['Ver alguém sofrer sem poder ajudar','Querer mudar uma situação e não conseguir','Sentir que "não vale a pena tentar"'] },
  'Sobrevivência':{ desc:'Um padrão ligado a pressão de sobrevivência: escassez, sufoco e indignação, seja física, emocional ou económica.', ex:['Épocas de aperto financeiro ou de falta de recursos','Ter de aguentar tudo sozinho/a para "safar" a família','Sentir-se sufocado/a por uma situação sem saída'] },
  'Perda':{ desc:'Um padrão ligado a separação, abandono e falta. Aponta para perdas reais ou sentidas que ainda não foram processadas.', ex:['Um luto, divórcio ou afastamento que ainda dói','Ter sido deixado/a ou abandonado/a','Perder um projeto, um lar ou uma pessoa muito importante'] }
};
const PE_TXT_DEF = {
  intro: 'O corpo guarda a memória das emoções que não conseguimos viver ou expressar no momento. Cada ponto assinalado nesta pesquisa mostra uma zona onde essa memória ficou retida. Lê com calma: não tens de te identificar com tudo — repara naquilo que te desperta uma emoção, uma imagem ou uma recordação. É aí que está o que precisa de ser olhado.',
  aviso: 'Este relatório é uma ferramenta de autoconhecimento no âmbito de uma terapia complementar e não substitui o acompanhamento médico ou psicológico.',
  dica: 'O mapa mostra a localização de cada ponto. Se tiveres dúvida sobre se estás a massajar o local correto, faz a massagem ao mesmo tempo que dizes em voz alta o nome da glândula ou do órgão desse ponto: a energia ajusta-se e chega ao local correto.',
  regra: 'Trata um lado de cada vez, começando pelo lado direito. Enquanto massajas os pontos de um lado, mantém uma mão na têmpora (fonte) desse mesmo lado. Quando terminares todos os pontos desse lado (frente e costas), troca a mão para a têmpora do outro lado e repete com os pontos desse lado. Se o mesmo ponto saiu nos dois lados, massaja-o em cada lado, cada um do seu lado.',
  resumoIntro: 'Este é o resumo da tua consulta, em poucas linhas. Não tens de te identificar com tudo: repara no que te desperta uma emoção, uma imagem ou uma recordação — é aí que está o que merece ser olhado com carinho.',
  consc: ['Este padrão nasceu para te proteger e, na altura, foi útil.','Hoje já podes olhar para ele sem medo: o que se torna consciente deixa de mandar em silêncio.','Nesta semana, repara em que momentos ele aparece. Basta reparar, sem te julgares.'],
  refl: ['Que acontecimento ou pessoa te veio à cabeça enquanto lias?','Com quem poderias falar sobre isto?','Escreve num caderno, esta semana, o que te vier à memória — sem julgar.'],
  passos: [
    'Lava as mãos, senta-te ou deita-te com conforto e respira fundo 3 vezes.',
    'Encontra no mapa o ponto pelo seu número e coloca nele 3 dedos juntos, em pinça.',
    'Massaja o ponto com os 3 dedos durante 3 respirações profundas (inspira pelo nariz, expira pela boca).',
    'Bate levemente duas vezes sobre o ponto.',
    'Roda os dedos duas vezes sobre o ponto, em círculo.',
    'Empurra suavemente para baixo com os dedos, como quem liberta o sentimento.',
    'Passa ao ponto seguinte, pela ordem dos números. Nunca deve doer: faz tudo com suavidade.'
  ]
};

// ─── CONHECIMENTO EDITÁVEL (por cima do padrão; dá para repor) ───
function peConhLocal() { try { return JSON.parse(localStorage.getItem('pe_conh_' + tenantId()) || '{}') || {}; } catch(_) { return {}; } }
function peConh() { return window.__peConh || (window.__peConh = peConhLocal()); }
async function peConhGuardar(novo) {
  try { localStorage.setItem('pe_conh_prev_' + tenantId(), JSON.stringify(peConh())); } catch(_) {}
  window.__peConh = novo;
  try { localStorage.setItem('pe_conh_' + tenantId(), JSON.stringify(novo)); } catch(_) {}
  try { await db().doc(`tenants/${tenantId()}`).update({ peConhecimento: JSON.parse(JSON.stringify(novo)) }); mostrarAviso('✅ Guardado.'); }
  catch(e) { mostrarAviso('Guardado neste aparelho (não foi possível guardar na conta).'); }
}
function peAplicarConhecimento(cfg) {
  const K = peConh().pontos || {};
  cfg.categories.forEach(cat => cat.points.forEach(pt => {
    const o = K[pt.id]; if (!o) return;
    ['name', 'organ', 'desc', 'r'].forEach(k => { if (typeof o[k] === 'string' && o[k].trim()) pt[k] = o[k]; });
  }));
  return cfg;
}
function peExemplosDe(id) {
  const o = (peConh().pontos || {})[id];
  if (o && Array.isArray(o.ex) && o.ex.length) return o.ex;
  return PE_EXEMPLOS[String(id).replace(/^(f\d)[de]$/,'$1')] || [];
}
function peMarca() {
  const teste = String(tenantId()).indexOf('pe-') === 0;
  const d = teste ? { nome:'', logo:'', lema:'' } : { nome:'Hikari Fafe', logo:'logo-hikari-fafe.png', lema:'Corpo · Mente · Alma · Espírito' };
  const o = peConh().marca || {};
  return { nome: (typeof o.nome === 'string' && o.nome.trim()) ? o.nome.trim() : d.nome, logo: o.logo || d.logo, lema: (typeof o.lema === 'string' && o.lema.trim()) ? o.lema.trim() : d.lema };
}
function peMarcaLogo(px) { const m = peMarca(); return m.logo ? `<img src="${peEsc(m.logo)}" alt="" style="width:${px}px;height:${px}px;border-radius:50%;object-fit:cover;flex-shrink:0;">` : ''; }
function peExtraDe(id) { const o = (peConh().pontos || {})[id]; return (o && o.extra) ? String(o.extra) : ''; }
function peSistemaTxt(c) { const o = (peConh().sistemas || {})[c]; return (typeof o === 'string' && o.trim()) ? o : PE_SISTEMA_TXT[c]; }
function peEscudoTxt(e) {
  const d = PE_ESCUDO_TXT[e]; const o = (peConh().escudos || {})[e] || {};
  if (!d && !o.desc) return null;
  return { desc: (o.desc && o.desc.trim()) ? o.desc : (d && d.desc) || '', ex: (Array.isArray(o.ex) && o.ex.length) ? o.ex : ((d && d.ex) || []) };
}
function peAfinidade(e) {
  const d = PE_ESCUDOS_AFINIDADES[e]; const o = (peConh().escudos || {})[e] || {};
  if (!d && !o.libera && !o.afi) return null;
  return { libera: (o.libera && o.libera.trim()) ? o.libera : (d && d.libera) || '', afi: (o.afi && o.afi.trim()) ? o.afi : (d && d.afi) || '' };
}
function peTxt(k) { const o = (peConh().textos || {})[k]; if (Array.isArray(PE_TXT_DEF[k])) return (Array.isArray(o) && o.length) ? o : PE_TXT_DEF[k]; return (typeof o === 'string' && o.trim()) ? o : PE_TXT_DEF[k]; }
// ─── EDITOR DO CONHECIMENTO ───
const PE_ED = { aba:'pontos', cat:'vital' };
function peAbrirEditorConhecimento() {
  let ov = document.getElementById('pe-conh-ov');
  if (!ov) { ov = document.createElement('div'); ov.id = 'pe-conh-ov'; ov.style.cssText = 'position:fixed;inset:0;background:#f1f5f9;z-index:9999;overflow-y:auto;padding:12px;'; document.body.appendChild(ov); }
  peRenderEditor();
}
function peFecharEditor() { const ov = document.getElementById('pe-conh-ov'); if (ov) ov.remove(); }
function peEdAba(a) { PE_ED.aba = a; peRenderEditor(); }
function peEdCat(c) { PE_ED.cat = c; peRenderEditor(); }
const peEdI = 'width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.9rem;box-sizing:border-box;margin-bottom:8px;font-family:inherit;';
const peEdB = (bg, c, b) => `padding:10px 14px;border-radius:8px;border:1px solid ${b || bg};background:${bg};color:${c};font-weight:700;font-size:0.85rem;cursor:pointer;`;
function peEdCampo(id, rotulo, val, linhas) { return `<label style="font-size:0.78rem;font-weight:700;color:#475569;">${rotulo}</label><textarea id="${id}" rows="${linhas || 2}" style="${peEdI}">${peEsc(val || '')}</textarea>`; }
function peEdV(id) { return (document.getElementById(id)?.value || '').trim(); }
function peEdLinhas(id) { return peEdV(id).split('\n').map(x => x.trim()).filter(Boolean); }
function peRenderEditor() {
  const ov = document.getElementById('pe-conh-ov'); if (!ov) return;
  const K = peConh(); const abas = [['pontos','Pontos'],['sistemas','Sistemas'],['escudos','Escudos'],['textos','Textos do relatório/plano'],['marca','Marca e logótipo']];
  let h = `<div style="max-width:760px;margin:0 auto;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b style="font-size:1.1rem;color:#1e3a8a;">📚 Editar conhecimento do método</b><button onclick="window.peFecharEditor()" style="${peEdB('#e2e8f0','#334155','#cbd5e1')}">✖ Fechar</button></div>
  <div style="font-size:0.82rem;color:#475569;margin-bottom:10px;">Muda nomes, órgãos, temas, perguntas, exemplos e acrescenta conhecimento. O padrão fica sempre guardado: use "↩ Repor padrão". Para mover pontos use o modo ✏️ no mapa.</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;"><button onclick="window.pePdfConhecimento()" style="${peEdB('#16a34a','white')}">📄 Descarregar a fonte de conhecimento (PDF)</button></div>
  <div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;">${abas.map(([k,n]) => `<button onclick="window.peEdAba('${k}')" style="${peEdB(PE_ED.aba===k?'#1e3a8a':'white', PE_ED.aba===k?'white':'#1e3a8a','#1e3a8a')}white-space:nowrap;">${n}</button>`).join('')}</div><div style="background:white;border-radius:12px;padding:14px;">`;
  if (PE_ED.aba === 'pontos') {
    h += `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">${PE_CAT.map(c => `<button onclick="window.peEdCat('${c.id}')" style="${peEdB(PE_ED.cat===c.id?'#fef3c7':'#f8fafc','#92400e','#fde68a')}">${peEsc(PE_CAT_NOME[c.id] || c.id)}</button>`).join('')}</div>`;
    const cat = PE_CAT.find(c => c.id === PE_ED.cat) || PE_CAT[0];
    h += cat.points.map(pt => { const o = (K.pontos || {})[pt.id]; return `<div onclick="window.peEdPonto('${pt.id}')" style="padding:9px 10px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;cursor:pointer;font-size:0.88rem;${o?'background:#eff6ff;':''}"><b>${peEsc((o && o.name) || pt.name)}</b>${o ? ' <span style="color:#1e3a8a;font-size:0.75rem;">· editado</span>' : ''}<div style="color:#64748b;font-size:0.8rem;">${peEsc((o && o.organ) || pt.organ || '')}</div></div>`; }).join('');
    h += `<div id="pe-ed-form"></div>`;
  } else if (PE_ED.aba === 'sistemas') {
    h += PE_CAT.map(c => peEdCampo('pe-sis-' + c.id, PE_CAT_NOME[c.id] || c.id, peSistemaTxt(c.id), 3) + `<button onclick="window.peEdRepor('sistemas','${c.id}')" style="${peEdB('white','#334155','#cbd5e1')}margin-bottom:12px;">↩ Repor padrão</button>`).join('') + `<button onclick="window.peEdGuardarSistemas()" style="${peEdB('#16a34a','white')}width:100%;">💾 Guardar sistemas</button>`;
  } else if (PE_ED.aba === 'escudos') {
    h += Object.keys(PE_ESCUDOS_AFINIDADES).map((e, i) => { const t = peEscudoTxt(e) || { desc:'', ex:[] }, a = peAfinidade(e) || {}; return `<details style="margin-bottom:8px;border:1px solid #e2e8f0;border-radius:8px;padding:8px;"><summary style="font-weight:700;color:#1e3a8a;cursor:pointer;">🛡️ ${peEsc(e)}${(K.escudos||{})[e]?' · editado':''}</summary><div style="margin-top:8px;">${peEdCampo('pe-es-d'+i,'Descrição',t.desc,3)}${peEdCampo('pe-es-x'+i,'Exemplos (um por linha)',(t.ex||[]).join('\n'),4)}${peEdCampo('pe-es-l'+i,'O que liberta',a.libera,2)}${peEdCampo('pe-es-a'+i,'Afirmações / comando',a.afi,4)}<button onclick="window.peEdGuardarEscudo(${i})" style="${peEdB('#16a34a','white')}">💾 Guardar</button> <button onclick="window.peEdRepor('escudos','${peEsc(e)}')" style="${peEdB('white','#334155','#cbd5e1')}">↩ Repor padrão</button></div></details>`; }).join('');
  } else if (PE_ED.aba === 'marca') {
    const m = peMarca();
    h += `<div style="display:flex;gap:12px;align-items:center;margin-bottom:10px;">${peMarcaLogo(72) || '<div style="width:72px;height:72px;border-radius:50%;background:#e2e8f0;"></div>'}<div style="font-size:0.82rem;color:#475569;">Aparece no topo e no fim dos relatórios e planos que envias.</div></div>
    <label style="font-size:0.78rem;font-weight:700;color:#475569;">Nome da marca</label><input id="pe-m-nome" value="${peEsc(m.nome)}" style="${peEdI}">
    <label style="font-size:0.78rem;font-weight:700;color:#475569;">Lema (opcional)</label><input id="pe-m-lema" value="${peEsc(m.lema)}" style="${peEdI}">
    <label style="font-size:0.78rem;font-weight:700;color:#475569;">Logótipo (imagem)</label><input type="file" id="pe-m-logo" accept="image/*" style="${peEdI}">
    <button onclick="window.peEdGuardarMarca()" style="${peEdB('#16a34a','white')}">💾 Guardar marca</button> <button onclick="window.peEdRepor('marca','')" style="${peEdB('white','#334155','#cbd5e1')}">↩ Repor padrão</button>`;
  } else {
    h += ['intro','resumoIntro','refl','consc','aviso','dica','regra','passos'].map(k => { const v = peTxt(k); const nome = { intro:'Introdução do relatório completo', resumoIntro:'Introdução do resumo curto para o paciente', consc:'Tomada de consciência no resumo (uma frase por linha)', refl:'Perguntas de reflexão (uma por linha)', aviso:'Aviso final', dica:'Dica de localização', regra:'Regra lado a lado', passos:'Passos da massagem (um por linha)' }[k]; return peEdCampo('pe-tx-' + k, nome, Array.isArray(v) ? v.join('\n') : v, Array.isArray(v) ? 6 : 3) + `<button onclick="window.peEdRepor('textos','${k}')" style="${peEdB('white','#334155','#cbd5e1')}margin-bottom:12px;">↩ Repor padrão</button>`; }).join('') + `<button onclick="window.peEdGuardarTextos()" style="${peEdB('#16a34a','white')}width:100%;">💾 Guardar textos</button>`;
  }
  h += `</div><div style="margin-top:14px;display:grid;gap:8px;"><button onclick="window.peEdDesfazer()" style="${peEdB('#fffbeb','#92400e','#fde68a')}">↩ Desfazer a última gravação</button><button id="pe-ed-tudo" onclick="window.peEdReporTudo()" style="${peEdB('white','#b91c1c','#fca5a5')}">♻️ Repor TUDO ao padrão</button></div></div>`;
  ov.innerHTML = h;
  if (PE_ED.pontoAberto && PE_ED.aba === 'pontos') peEdPonto(PE_ED.pontoAberto);
}
function peEdPonto(id) {
  PE_ED.pontoAberto = id;
  const def = PE_CAT.flatMap(c => c.points).find(p => p.id === id); if (!def) return;
  const o = (peConh().pontos || {})[id] || {};
  const f = document.getElementById('pe-ed-form'); if (!f) return;
  f.innerHTML = `<div style="margin-top:12px;border-top:2px solid #fef3c7;padding-top:12px;"><b style="color:#1e3a8a;">✏️ ${peEsc(def.name)}</b><div style="height:8px"></div>
  ${peEdCampo('pe-p-name','Nome',o.name || def.name,1)}${peEdCampo('pe-p-organ','Glândula / órgão',o.organ || def.organ,1)}${peEdCampo('pe-p-desc','Tema',o.desc || def.desc,2)}${peEdCampo('pe-p-r','Pergunta para questionar',o.r || def.r,2)}
  ${peEdCampo('pe-p-ex','Exemplos de situações (um por linha)',peExemplosDe(id).join('\n'),5)}${peEdCampo('pe-p-extra','Conhecimento adicional (aparece no relatório do paciente)',o.extra || '',5)}
  <button onclick="window.peEdGuardarPonto('${id}')" style="${peEdB('#16a34a','white')}">💾 Guardar ponto</button> <button onclick="window.peEdRepor('pontos','${id}')" style="${peEdB('white','#334155','#cbd5e1')}">↩ Repor padrão deste ponto</button></div>`;
  f.scrollIntoView({ behavior:'smooth', block:'nearest' });
}
function peEdClone() { return JSON.parse(JSON.stringify(peConh())); }
async function peEdGuardarPonto(id) {
  const def = PE_CAT.flatMap(c => c.points).find(p => p.id === id); const K = peEdClone(); K.pontos = K.pontos || {};
  const o = {};
  [['name','pe-p-name'],['organ','pe-p-organ'],['desc','pe-p-desc'],['r','pe-p-r']].forEach(([k, i]) => { const v = peEdV(i); if (v && v !== (def[k] || '')) o[k] = v; });
  const ex = peEdLinhas('pe-p-ex'); if (ex.length && JSON.stringify(ex) !== JSON.stringify(PE_EXEMPLOS[id] || [])) o.ex = ex;
  const extra = peEdV('pe-p-extra'); if (extra) o.extra = extra;
  if (Object.keys(o).length) K.pontos[id] = o; else delete K.pontos[id];
  await peConhGuardar(K); peAposEdicao();
}
function peLogoParaDataUrl(file) {
  return new Promise((ok, falha) => {
    const r = new FileReader();
    r.onerror = () => falha(new Error('leitura'));
    r.onload = () => { const im = new Image(); im.onerror = () => falha(new Error('imagem')); im.onload = () => {
      const L = 220, esc = Math.min(1, L / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(im.width * esc)); c.height = Math.max(1, Math.round(im.height * esc));
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/png')); }; im.src = r.result; };
    r.readAsDataURL(file);
  });
}
async function peEdGuardarMarca() {
  const K = peEdClone(); const o = {};
  const n = peEdV('pe-m-nome'), l = peEdV('pe-m-lema'); if (n) o.nome = n; if (l) o.lema = l;
  const f = document.getElementById('pe-m-logo')?.files?.[0];
  if (f) { try { o.logo = await peLogoParaDataUrl(f); } catch(_) { mostrarAviso('Não consegui ler essa imagem.'); return; } }
  else if ((K.marca || {}).logo) o.logo = K.marca.logo;
  if (Object.keys(o).length) K.marca = o; else delete K.marca;
  await peConhGuardar(K); peAposEdicao();
}
async function peEdGuardarSistemas() {
  const K = peEdClone(); K.sistemas = {};
  PE_CAT.forEach(c => { const v = peEdV('pe-sis-' + c.id); if (v && v !== PE_SISTEMA_TXT[c.id]) K.sistemas[c.id] = v; });
  await peConhGuardar(K); peAposEdicao();
}
async function peEdGuardarEscudo(i) {
  const e = Object.keys(PE_ESCUDOS_AFINIDADES)[i]; const K = peEdClone(); K.escudos = K.escudos || {};
  const d = PE_ESCUDO_TXT[e] || { desc:'', ex:[] }, a = PE_ESCUDOS_AFINIDADES[e]; const o = {};
  const desc = peEdV('pe-es-d' + i); if (desc && desc !== d.desc) o.desc = desc;
  const ex = peEdLinhas('pe-es-x' + i); if (ex.length && JSON.stringify(ex) !== JSON.stringify(d.ex || [])) o.ex = ex;
  const l = peEdV('pe-es-l' + i); if (l && l !== a.libera) o.libera = l;
  const af = peEdV('pe-es-a' + i); if (af && af !== a.afi) o.afi = af;
  if (Object.keys(o).length) K.escudos[e] = o; else delete K.escudos[e];
  await peConhGuardar(K); peAposEdicao();
}
async function peEdGuardarTextos() {
  const K = peEdClone(); K.textos = {};
  ['intro','resumoIntro','refl','consc','aviso','dica','regra','passos'].forEach(k => {
    if (Array.isArray(PE_TXT_DEF[k])) { const l = peEdLinhas('pe-tx-' + k); if (l.length && JSON.stringify(l) !== JSON.stringify(PE_TXT_DEF[k])) K.textos[k] = l; }
    else { const v = peEdV('pe-tx-' + k); if (v && v !== PE_TXT_DEF[k]) K.textos[k] = v; }
  });
  await peConhGuardar(K); peAposEdicao();
}
async function peEdRepor(grupo, chave) {
  const K = peEdClone(); if (grupo === 'marca') delete K.marca; else if (K[grupo]) delete K[grupo][chave];
  await peConhGuardar(K); peAposEdicao(); mostrarAviso('↩ Padrão reposto.');
}
let peEdTudoArmado = false;
async function peEdReporTudo() {
  const b = document.getElementById('pe-ed-tudo');
  if (!peEdTudoArmado) { peEdTudoArmado = true; if (b) b.textContent = '⚠️ Toque outra vez para confirmar: repor TUDO'; setTimeout(() => { peEdTudoArmado = false; const bb = document.getElementById('pe-ed-tudo'); if (bb) bb.textContent = '♻️ Repor TUDO ao padrão'; }, 5000); return; }
  peEdTudoArmado = false; PE_ED.pontoAberto = null;
  await peConhGuardar({}); peAposEdicao(); mostrarAviso('♻️ Todo o conhecimento voltou ao padrão.');
}
async function peEdDesfazer() {
  let prev = null; try { prev = JSON.parse(localStorage.getItem('pe_conh_prev_' + tenantId()) || 'null'); } catch(_) {}
  if (!prev) { mostrarAviso('Nada para desfazer.'); return; }
  await peConhGuardar(prev); peAposEdicao();
}
function peAposEdicao() {
  try { if (peState.appData) { const c = peAplicarConhecimento(peLerConfigBase()); } } catch(_) {}
  peRenderEditor();
}
window.peAbrirEditorConhecimento = peAbrirEditorConhecimento; window.peFecharEditor = peFecharEditor; window.peEdAba = peEdAba; window.peEdCat = peEdCat;
window.peEdPonto = peEdPonto; window.peEdGuardarPonto = peEdGuardarPonto; window.peEdGuardarSistemas = peEdGuardarSistemas; window.peEdGuardarEscudo = peEdGuardarEscudo;
window.peEdGuardarTextos = peEdGuardarTextos; window.peEdGuardarMarca = peEdGuardarMarca; window.peEdRepor = peEdRepor; window.peEdReporTudo = peEdReporTudo; window.peEdDesfazer = peEdDesfazer;

// ─── LICENÇAS DE TESTE (só o dono) ───
function peDataCurta(ms) { return ms ? new Date(ms).toLocaleDateString('pt-PT', { day:'2-digit', month:'2-digit', year:'2-digit' }) : '—'; }
async function peLicencas() {
  let ov = document.getElementById('pe-lic-ov');
  if (!ov) { ov = document.createElement('div'); ov.id = 'pe-lic-ov'; ov.style.cssText = 'position:fixed;inset:0;background:#f1f5f9;z-index:9999;overflow-y:auto;padding:12px;'; document.body.appendChild(ov); }
  ov.innerHTML = '<div style="max-width:760px;margin:0 auto;padding:20px;color:#475569;">A carregar licenças…</div>';
  let lista = [];
  try { lista = (await window.peChamar('peAdmin', { acao:'listar' })).licencas; }
  catch(e) { ov.innerHTML = `<div style="max-width:760px;margin:0 auto;padding:16px;"><button onclick="window.peLicFechar()" style="${peEdB('#e2e8f0','#334155','#cbd5e1')}">✖ Fechar</button><p style="color:#b91c1c;">Não consegui ligar ao servidor: ${peEsc(e.message)}<br><br>Se é a primeira vez, falta publicar as funções no GitHub (Actions → Publicar funções do Firebase → publicar).</p></div>`; return; }
  const cor = { ativa:'#16a34a', pendente:'#b45309', pausada:'#64748b', removida:'#b91c1c', expirada:'#b91c1c', 'link caducado':'#b91c1c' };
  const btn = (acao, id, txt, extra, dias) => `<button onclick="window.peLicAcao('${acao}','${id}'${dias ? ',' + dias : ''})" style="${peEdB('white','#334155','#cbd5e1')}padding:7px 10px;font-size:0.78rem;${extra||''}">${txt}</button>`;
  ov.innerHTML = `<div style="max-width:760px;margin:0 auto;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b style="font-size:1.1rem;color:#1e3a8a;">🔑 Licenças de teste</b><button onclick="window.peLicFechar()" style="${peEdB('#e2e8f0','#334155','#cbd5e1')}">✖ Fechar</button></div>
  <div style="background:white;border-radius:12px;padding:14px;margin-bottom:14px;"><b style="color:#1e3a8a;">➕ Novo link de teste</b>
    <input id="pe-l-nome" placeholder="Nome de quem vai testar" style="${peEdI}margin-top:8px;">
    <input id="pe-l-email" type="email" placeholder="Email (opcional: só esse email poderá entrar)" style="${peEdI}">
    <label style="font-size:0.78rem;font-weight:700;color:#475569;">Duração do teste (dias, conta a partir da entrada)</label>
    <input id="pe-l-dias" type="number" min="1" max="365" value="7" style="${peEdI}">
    <button onclick="window.peLicCriar()" style="${peEdB('#16a34a','white')}width:100%;">Criar link</button>
    <div id="pe-l-novo"></div></div>
  ${lista.length ? lista.map(l => `<div style="background:white;border-radius:12px;padding:12px;margin-bottom:10px;border-left:4px solid ${cor[l.estado]||'#94a3b8'};">
    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><b>${peEsc(l.nome)}</b><span style="font-size:0.78rem;font-weight:700;color:${cor[l.estado]||'#64748b'};">${peEsc(l.estado.toUpperCase())}</span></div>
    <div style="font-size:0.8rem;color:#64748b;margin:4px 0 8px;">${peEsc(l.email || 'ainda sem conta')} · ${l.dias} dias · termina ${peDataCurta(l.expiraEm)} · último acesso ${peDataCurta(l.ultimoAcesso)} · ${l.acessos} entradas</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      ${l.link ? `<button onclick="window.peLicCopiar('${peEsc(l.link)}')" style="${peEdB('#1e3a8a','white')}padding:7px 10px;font-size:0.78rem;">📋 Copiar link</button>` : ''}
      ${l.estado === 'pausada' || l.estado === 'removida' ? btn('retomar', l.id, '▶ Dar acesso') : ''}
      ${l.estado === 'ativa' ? btn('pausar', l.id, '⏸ Suspender') : ''}
      ${btn('prolongar', l.id, '⏱ +7 dias', '', 7)}${btn('prolongar', l.id, '⏱ +30 dias', '', 30)}
      ${l.estado !== 'removida' ? btn('remover', l.id, '🚫 Remover acesso') : ''}
      ${btn('apagar', l.id, '🗑 Apagar tudo', 'color:#b91c1c;border-color:#fca5a5;')}
    </div></div>`).join('') : '<div style="color:#64748b;text-align:center;padding:20px;">Ainda não criaste nenhum link.</div>'}</div>`;
}
function peLicFechar() { document.getElementById('pe-lic-ov')?.remove(); }
async function peLicCriar() {
  const nome = peEdV('pe-l-nome'); if (!nome) { mostrarAviso('Escreve o nome de quem vai testar.'); return; }
  try {
    const r = await window.peChamar('peAdmin', { acao:'criar', nome, email: peEdV('pe-l-email'), dias: parseInt(document.getElementById('pe-l-dias').value, 10) || 7 });
    await peLicencas();
    const z = document.getElementById('pe-l-novo');
    if (z) z.innerHTML = `<div style="margin-top:10px;background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:10px;font-size:0.82rem;word-break:break-all;">✅ Link criado para <b>${peEsc(nome)}</b>:<br>${peEsc(r.link)}<br><button onclick="window.peLicCopiar('${peEsc(r.link)}')" style="${peEdB('#16a34a','white')}margin-top:8px;">📋 Copiar link</button></div>`;
  } catch(e) { mostrarAviso(e.message); }
}
let peLicArmada = null;
async function peLicAcao(acao, id, dias) {
  const chave = acao + id;
  if ((acao === 'remover' || acao === 'apagar') && peLicArmada !== chave) {
    peLicArmada = chave; mostrarAviso(acao === 'apagar' ? '⚠️ Toque outra vez para APAGAR tudo desta pessoa.' : '⚠️ Toque outra vez para remover o acesso.');
    setTimeout(() => { if (peLicArmada === chave) peLicArmada = null; }, 5000); return;
  }
  peLicArmada = null;
  try { await window.peChamar('peAdmin', { acao, id, dias }); mostrarAviso('✅ Feito.'); await peLicencas(); }
  catch(e) { mostrarAviso(e.message); }
}
function peLicCopiar(l) { if (window.copiarTexto) window.copiarTexto(l, 'Link copiado.'); else navigator.clipboard?.writeText(l); }
window.peLicencas = peLicencas; window.peLicFechar = peLicFechar; window.peLicCriar = peLicCriar; window.peLicAcao = peLicAcao; window.peLicCopiar = peLicCopiar;

const PE_CATS_ORDEM = ['vital','impact','superior','central','inferior'];
const PE_CAT_NOME = { vital:'Pontos Vitais', impact:'Pontos de Entrada', superior:'Eixo Superior', central:'Eixo Central', inferior:'Eixo Inferior' };

function peLadoDe(z) { return String(z).startsWith('Costas') ? 'costas' : 'frente'; }
function peZonaCurta(z) { return String(z).replace('Frente - ','Frente · ').replace('Costas - ','Costas · '); }
function peEscudoFinal() {
  const f = peState.finalShield;
  if (f && f !== 'Não Especificado') return f;
  return (peState.shieldCalc && peState.shieldCalc !== 'Indefinido') ? peState.shieldCalc : 'Não Especificado';
}

function peColetarPontos() {
  const out = [];
  (peState.quadrants || []).forEach(q => {
    const d = peState.mappingData[q.val];
    if (!d || d.visitada === false || !d.selectedPoints) return;
    d.categories.forEach(cat => cat.points.forEach(p => {
      if (d.selectedPoints.has(p.id)) out.push({ k:q.val+'|'+p.id, id:p.id, nome:p.name, organ:p.organ||'', desc:p.desc||'', r:p.r||'', cat:cat.id, zona:q.val, x:p.x, y:p.y });
    }));
  });
  return out;
}
function peUnicos(pts) {
  const m = new Map();
  pts.forEach(p => { if (!m.has(p.id)) m.set(p.id, { ...p, zonas:[p.zona] }); else m.get(p.id).zonas.push(p.zona); });
  return Array.from(m.values());
}

function peTextoOrigem(ep) {
  if (!ep || !ep.epoca) return '';
  const t = ep.tempo ? ` (${ep.tempo})` : '';
  if (ep.epoca === 'Transgeracional') return `Esta memória parece vir de antes da tua gravidez, herdada da família${t}.`;
  if (ep.epoca === 'Gestacional') return `Esta memória parece ter-se formado durante a gravidez${t}.`;
  return `Esta memória parece ter-se formado depois do nascimento${t}.`;
}

const PE_SISTEMA_TXT = {
  vital:'Os Pontos Vitais mostram onde a tua energia está mais afetada no dia a dia: o que te pesa, o que calas e o que te tira força.',
  impact:'As Pontos de Entrada mostram por onde o acontecimento "entrou" no teu corpo: o impacto que te marcou e que ficou guardado.',
  superior:'O Eixo Superior (cabeça e pescoço) fala do modo como pensas e te vês a ti próprio/a, do que calaste e do que engoliste sem poder dizer.',
  central:'O Eixo Central (tronco e órgãos) fala do que sentes e carregas, sobretudo na família e nas relações mais próximas.',
  inferior:'O Eixo Inferior (da virilha ao joelho) fala das tuas raízes: a linhagem, o território, as perdas e a segurança.'
};

function peObservacaoGeral(un, escudo, ep) {
  if (!un.length) return { h:'', t:'' };
  const porCat = {}; un.forEach(p => { (porCat[p.cat] = porCat[p.cat] || []).push(p); });
  const nSist = PE_CATS_ORDEM.filter(c => porCat[c]);
  let h = `<h3 style="color:#1e3a8a;margin:18px 0 8px;font-size:1.05rem;">Observação geral da tua pesquisa</h3>`;
  let t = 'OBSERVAÇÃO GERAL DO TUA PESQUISA\n';
  const resumo = `No conjunto, a pesquisa assinalou ${un.length} ${un.length === 1 ? 'ponto' : 'pontos'}, em ${nSist.length} ${nSist.length === 1 ? 'sistema' : 'sistemas'}. Não os leias um a um: olha para o que têm em comum, porque é isso que conta a tua história.`;
  h += `<p style="font-size:0.9rem;line-height:1.6;color:#334155;">${resumo}</p>`; t += resumo + '\n\n';
  nSist.forEach(c => {
    const nomes = porCat[c].map(p => p.nome).join('; ');
    h += `<div class="pe-nobreak" style="border-left:4px solid #b45309;background:#fffbeb;border-radius:8px;padding:10px 12px;margin-bottom:8px;font-size:0.88rem;color:#334155;"><b>${PE_CAT_NOME[c]} (${porCat[c].length}):</b> ${peSistemaTxt(c)}<div style="font-size:0.8rem;color:#64748b;margin-top:4px;">${peEsc(nomes)}</div></div>`;
    t += `• ${PE_CAT_NOME[c]} (${porCat[c].length}): ${peSistemaTxt(c)}\n  ${nomes}\n`;
  });
  const temas = Array.from(new Set(un.map(p => String(p.desc).replace(/\.$/, '')).filter(Boolean)));
  if (temas.length) {
    h += `<div style="font-weight:700;color:#1e3a8a;margin:12px 0 6px;font-size:0.9rem;">Os temas que se repetem</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${temas.map(x => `<span style="background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;border-radius:20px;padding:3px 10px;font-size:0.8rem;">${peEsc(x)}</span>`).join('')}</div>`;
    t += '\nOs temas que se repetem: ' + temas.join(' · ') + '\n';
  }
  const exs = []; un.forEach(p => { const e = peExemplosDe(p.id)[0]; if (e && !exs.includes(e)) exs.push(e); });
  if (exs.length) {
    const lim = exs.slice(0, 10);
    h += `<div style="font-weight:700;color:#1e3a8a;margin:12px 0 6px;font-size:0.9rem;">Situações em que isto pode ter começado</div><ul style="font-size:0.88rem;line-height:1.5;color:#334155;margin:0 0 4px 18px;padding:0;">${lim.map(e => `<li>${peEsc(e)}</li>`).join('')}</ul>`;
    t += '\nSituações em que isto pode ter começado:\n' + lim.map(e => ` - ${e}`).join('\n') + '\n';
  }
  const qs = []; un.forEach(p => { if (p.r && !qs.includes(p.r)) qs.push(p.r); });
  if (qs.length) {
    const lim = qs.slice(0, 10);
    h += `<div style="font-weight:700;color:#1e3a8a;margin:12px 0 6px;font-size:0.9rem;">Perguntas para te questionares</div><ul style="font-size:0.88rem;line-height:1.5;color:#1e3a8a;margin:0 0 4px 18px;padding:0;">${lim.map(q => `<li>${peEsc(q)}</li>`).join('')}</ul>`;
    t += '\nPerguntas para te questionares:\n' + lim.map(q => ` - ${q}`).join('\n') + '\n';
  }
  if (escudo !== 'Não Especificado') {
    const fecho = `Tudo isto aponta para um padrão de defesa de ${escudo}${ep && ep.epoca ? ', ' + peTextoOrigem(ep).replace(/^Esta memória parece /, 'e a memória parece ').replace(/\.$/, '') : ''}. Reconhecer isto já é o primeiro passo: o que se torna consciente deixa de comandar em silêncio.`;
    h += `<p style="font-size:0.9rem;line-height:1.6;color:#334155;margin-top:12px;">${peEsc(fecho)}</p>`; t += '\n' + fecho + '\n';
  }
  t += '\n';
  return { h, t };
}

function peConstruirRelatorioPaciente() {
  const un = peUnicos(peColetarPontos());
  const data = new Date().toLocaleDateString('pt-PT');
  const escudo = peEscudoFinal();
  const ep = peLerEpocaFinal();
  const consulta = ((peState.historico && peState.historico.mapeamentos && peState.historico.mapeamentos.length) || 0) + 1;
  const nome = peState.patientName || '';
  let h = `<div style="background:linear-gradient(135deg,#1e3a8a,#0f172a);color:white;border-radius:12px;padding:16px;margin-bottom:14px;display:flex;gap:14px;align-items:center;">
    ${peMarcaLogo(68)}
    <div><div style="font-size:0.78rem;letter-spacing:2px;color:#fcd34d;font-weight:700;">${peEsc(peMarca().nome.toUpperCase())}</div>
    <div style="font-size:1.2rem;font-weight:800;">O Teu Mapa Emocional</div>
    <div style="font-size:0.85rem;opacity:.9;margin-top:2px;">${peEsc(nome)} · Consulta n.º ${consulta} · ${data}</div></div></div>`;
  let t = `${[peMarca().nome.toUpperCase(), peMarca().lema].filter(Boolean).join(' — ')}\nO TEU MAPA EMOCIONAL\n${nome} · Consulta n.º ${consulta} · ${data}\n\n`;
  const intro = peTxt('intro');
  h += `<p style="font-size:0.92rem;line-height:1.6;color:#334155;">${intro}</p>`; t += intro + '\n\n';
  h += `<h3 style="color:#1e3a8a;margin:18px 0 8px;font-size:1.05rem;">O que o teu corpo revelou</h3>`; t += 'O QUE O TEU CORPO REVELOU\n\n';
  PE_CATS_ORDEM.forEach(cid => {
    const lista = un.filter(p => p.cat === cid);
    if (!lista.length) return;
    h += `<div style="font-weight:700;color:#b45309;margin:14px 0 6px;">${PE_CAT_NOME[cid]}</div>`; t += `— ${PE_CAT_NOME[cid].toUpperCase()} —\n`;
    lista.forEach(p => {
      const ex = peExemplosDe(p.id);
      h += `<div class="pe-nobreak" style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #1e3a8a;border-radius:10px;padding:12px;margin-bottom:10px;break-inside:avoid;page-break-inside:avoid;">
        <div style="font-weight:700;color:#0f172a;">${peEsc(p.nome)}</div>
        <div style="font-size:0.76rem;color:#64748b;margin-bottom:6px;">${peEsc(p.zonas.map(peZonaCurta).join(' · '))}</div>
        <div style="font-size:0.88rem;color:#334155;margin-bottom:6px;">🔎 <b>Tema:</b> ${peEsc(p.desc)}</div>
        ${ex.length ? `<div style="font-size:0.88rem;color:#334155;margin-bottom:6px;">📌 <b>Situações que podem ter acontecido:</b><ul style="margin:4px 0 0 18px;padding:0;">${ex.map(e => `<li>${peEsc(e)}</li>`).join('')}</ul></div>` : ''}
        ${p.r ? `<div style="font-size:0.88rem;color:#1e3a8a;">❓ <b>Pergunta para te questionares:</b> ${peEsc(p.r)}</div>` : ''}
        ${peExtraDe(p.id) ? `<div style="font-size:0.86rem;color:#334155;margin-top:6px;">📚 <b>Para saberes mais:</b> ${peEsc(peExtraDe(p.id))}</div>` : ''}</div>`;
      t += `• ${p.nome}\n  Tema: ${p.desc}\n`;
      if (ex.length) t += `  Situações que podem ter acontecido:\n` + ex.map(e => `   - ${e}`).join('\n') + '\n';
      if (p.r) t += `  Pergunta para te questionares: ${p.r}\n`;
      if (peExtraDe(p.id)) t += `  Para saberes mais: ${peExtraDe(p.id)}\n`;
      t += '\n';
    });
  });
  let marcas = 0; const notas = [];
  (peState.quadrants || []).forEach(q => { const d = peState.mappingData[q.val]; if (!d || d.visitada === false) return; marcas += (d.lateralMarks || []).length; if (d.lateralNotes) notas.push(d.lateralNotes); });
  if (marcas || notas.length) {
    h += `<div class="pe-nobreak" style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:12px;margin-bottom:10px;"><div style="font-weight:700;color:#b45309;">Leitura dos Lados</div><div style="font-size:0.88rem;color:#334155;">${marcas ? `Foram assinalados ${marcas} ${marcas === 1 ? 'local' : 'locais'} no contorno do corpo, que mostram onde sentes tensão ou peso.` : ''} ${notas.map(peEsc).join(' · ')}</div></div>`;
    t += `LATERALIDADE\n${marcas ? `Foram assinalados ${marcas} ${marcas === 1 ? 'local' : 'locais'} no contorno do corpo.\n` : ''}${notas.join(' · ')}\n\n`;
  }
  if (escudo !== 'Não Especificado') {
    const e = peEscudoTxt(escudo);
    const origem = peTextoOrigem(ep);
    h += `<h3 style="color:#1e3a8a;margin:18px 0 8px;font-size:1.05rem;">O teu padrão de defesa: ${peEsc(escudo)}</h3>`;
    t += `O TEU PADRÃO DE DEFESA: ${escudo.toUpperCase()}\n`;
    if (e) {
      h += `<p style="font-size:0.9rem;line-height:1.6;color:#334155;">${e.desc}</p><ul style="font-size:0.88rem;color:#334155;margin:0 0 8px 18px;padding:0;">${e.ex.map(x => `<li>${x}</li>`).join('')}</ul>`;
      t += e.desc + '\n' + e.ex.map(x => ` - ${x}`).join('\n') + '\n';
    }
    if (origem) { h += `<p style="font-size:0.9rem;color:#334155;">⏳ ${origem}</p>`; t += origem + '\n'; }
    t += '\n';
  }
  const obs = peObservacaoGeral(un, escudo, ep); h += obs.h; t += obs.t;
  const refl = peTxt('refl');
  h += `<h3 style="color:#1e3a8a;margin:18px 0 8px;font-size:1.05rem;">Para refletires esta semana</h3><ul style="font-size:0.9rem;color:#334155;margin:0 0 8px 18px;padding:0;">${refl.map(x => `<li>${x}</li>`).join('')}</ul>`;
  t += 'PARA REFLETIRES ESTA SEMANA\n' + refl.map(x => ` - ${x}`).join('\n') + '\n\n';
  const aviso = peTxt('aviso');
  h += `<p style="font-size:0.74rem;color:#64748b;border-top:1px solid #e2e8f0;padding-top:8px;">${aviso}</p>`; t += aviso + '\n';
  h += `<div style="display:flex;gap:8px;align-items:center;justify-content:center;margin-top:10px;font-size:0.78rem;color:#64748b;">${peMarcaLogo(26)} ${peEsc([peMarca().nome, peMarca().lema].filter(Boolean).join(' · '))}</div>`;
  return { html:h, texto:t };
}

const PE_PAC_CORPO = `<ellipse cx="447" cy="652" rx="63" ry="68" fill="#e2e8f0" stroke="#475569" stroke-width="5"/><path d="M 484,722 C 483.7 733.3 476.0 776.7 482.0 790.0 C 488.0 803.3 502.8 797.8 520.0 802.0 C 537.2 806.2 566.7 809.0 585.0 815.0 C 603.3 821.0 618.8 828.0 630.0 838.0 C 641.2 848.0 646.7 860.5 652.0 875.0 C 657.3 889.5 658.2 904.2 662.0 925.0 C 665.8 945.8 668.7 970.8 675.0 1000.0 C 681.3 1029.2 692.2 1066.7 700.0 1100.0 C 707.8 1133.3 716.8 1175.0 722.0 1200.0 C 727.2 1225.0 727.3 1234.7 731.0 1250.0 C 734.7 1265.3 741.2 1277.0 744.0 1292.0 C 746.8 1307.0 748.8 1324.5 748.0 1340.0 C 747.2 1355.5 740.5 1377.5 739.0 1385.0 C 736.2 1385.8 728.5 1389.8 722.0 1390.0 C 715.5 1390.2 706.3 1395.2 700.0 1386.0 C 693.7 1376.8 687.8 1350.7 684.0 1335.0 C 680.2 1319.3 679.0 1305.2 677.0 1292.0 C 675.0 1278.8 672.8 1262.0 672.0 1256.0 C 669.5 1240.0 661.2 1192.7 657.0 1160.0 C 652.8 1127.3 649.3 1085.3 647.0 1060.0 C 644.7 1034.7 643.7 1016.7 643.0 1008.0 C 639.2 1006.3 627.8 999.3 620.0 998.0 C 612.2 996.7 600.0 999.7 596.0 1000.0 C 593.5 1010.0 584.5 1035.0 581.0 1060.0 C 577.5 1085.0 575.7 1121.7 575.0 1150.0 C 574.3 1178.3 574.7 1205.0 577.0 1230.0 C 579.3 1255.0 587.7 1280.8 589.0 1300.0 C 590.3 1319.2 586.7 1318.3 585.0 1345.0 C 583.3 1371.7 581.8 1417.5 579.0 1460.0 C 576.2 1502.5 569.8 1576.7 568.0 1600.0 L 456 1608 L 452 1312 Q 447 1296 442 1312 L 438 1608 L 326 1600 C 324.2 1576.7 317.8 1502.5 315.0 1460.0 C 312.2 1417.5 310.7 1371.7 309.0 1345.0 C 307.3 1318.3 303.7 1319.2 305.0 1300.0 C 306.3 1280.8 314.7 1255.0 317.0 1230.0 C 319.3 1205.0 319.7 1178.3 319.0 1150.0 C 318.3 1121.7 316.5 1085.0 313.0 1060.0 C 309.5 1035.0 300.5 1010.0 298.0 1000.0 C 294.0 999.7 281.8 996.7 274.0 998.0 C 266.2 999.3 254.8 1006.3 251.0 1008.0 C 250.3 1016.7 249.3 1034.7 247.0 1060.0 C 244.7 1085.3 241.2 1127.3 237.0 1160.0 C 232.8 1192.7 224.5 1240.0 222.0 1256.0 C 221.2 1262.0 219.0 1278.8 217.0 1292.0 C 215.0 1305.2 213.8 1319.3 210.0 1335.0 C 206.2 1350.7 200.3 1376.8 194.0 1386.0 C 187.7 1395.2 178.5 1390.2 172.0 1390.0 C 165.5 1389.8 157.8 1385.8 155.0 1385.0 C 153.5 1377.5 146.8 1355.5 146.0 1340.0 C 145.2 1324.5 147.2 1307.0 150.0 1292.0 C 152.8 1277.0 159.3 1265.3 163.0 1250.0 C 166.7 1234.7 166.8 1225.0 172.0 1200.0 C 177.2 1175.0 186.2 1133.3 194.0 1100.0 C 201.8 1066.7 212.7 1029.2 219.0 1000.0 C 225.3 970.8 228.2 945.8 232.0 925.0 C 235.8 904.2 236.7 889.5 242.0 875.0 C 247.3 860.5 252.8 848.0 264.0 838.0 C 275.2 828.0 290.7 821.0 309.0 815.0 C 327.3 809.0 356.8 806.2 374.0 802.0 C 391.2 797.8 406.0 803.3 412.0 790.0 C 418.0 776.7 410.3 733.3 410.0 722.0 Z" fill="#e2e8f0" stroke="#475569" stroke-width="5" stroke-linejoin="round"/><path d="M 396 702 L 447 744 L 498 702" fill="none" stroke="#94a3b8" stroke-width="3"/>`;
// Posições exatas (mapa de referência do método): central C1–C12 na linha do meio; inferior LA1–LA6 da virilha ao joelho; superior S1–S9 logo abaixo da barbela até ao fim do pescoço
const PE_PAC_Y_CENTRAL = [845,882,913,942,972,1009,1040,1082,1122,1162,1203,1247];
const PE_PAC_Y_INFERIOR = [1322,1372,1419,1467,1516,1564];

function peMapasZona(zona, pts) {
  const sel = pts.filter(p => p.zona === zona);
  const cats = peLerConfig().categories;
  const dot = (x, y, n, on, r) => `<circle cx="${x}" cy="${y}" r="${on ? r : r * 0.78}" fill="${on ? '#dc2626' : '#94a3b8'}" stroke="#fff" stroke-width="${(r * 0.2).toFixed(1)}"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${(r * 1.15).toFixed(1)}" font-weight="700" fill="#fff" font-family="sans-serif">${n}</text>`;
  const num = id => parseInt(String(id).replace(/\D/g, '').replace(/^(\d)[\d]*$/, '$1'), 10);
  const out = [];
  const det = cat => { const v = new Set(); return sel.filter(p => p.cat === cat).filter(p => !v.has(p.id) && v.add(p.id)).sort((a, b) => peNumPonto(a) - peNumPonto(b)); };
  const dSup = det('superior'), dCen = det('central'), dInf = det('inferior');
  if (dSup.length) {
    const ids = new Set(dSup.map(p => p.id));
    const pontos = cats.find(c => c.id === 'superior').points;
    const dots = pontos.map(p => dot(p.x, p.y, peNumPonto(p), ids.has(p.id), 11)).join('');
    out.push({ sistema:'Eixo Superior', L:dSup, svg:`<svg viewBox="0 0 200 400" style="width:100%;max-width:180px;" role="img" aria-label="Eixo Superior">${PE_PESCOCO_SVG}${dots}</svg>` });
  }
  if (dCen.length) {
    const ids = new Set(dCen.map(p => p.id));
    const dots = PE_PAC_Y_CENTRAL.map((y, i) => dot(447, y, i + 1, ids.has('C' + (i + 1)), 15)).join('');
    out.push({ sistema:'Eixo Central', L:dCen, svg:`<svg viewBox="160 700 580 700" style="width:100%;max-width:230px;" role="img" aria-label="Eixo Central">${PE_PAC_CORPO}${dots}</svg>` });
  }
  if (dInf.length) {
    const ids = new Set(dInf.map(p => p.id));
    let dots = '';
    for (let n = 1; n <= 6; n++) { dots += dot(520, PE_PAC_Y_INFERIOR[n - 1], n, ids.has(`f${n}d`), 15); dots += dot(374, PE_PAC_Y_INFERIOR[n - 1], n, ids.has(`f${n}e`), 15); }
    dots += `<text x="520" y="1628" text-anchor="middle" font-size="17" fill="#475569" font-family="sans-serif">perna direita</text><text x="374" y="1628" text-anchor="middle" font-size="17" fill="#475569" font-family="sans-serif">perna esquerda</text>`;
    out.push({ sistema:'Eixo Inferior', L:dInf, svg:`<svg viewBox="300 1270 300 375" style="width:100%;max-width:210px;" role="img" aria-label="Eixo Inferior">${PE_PAC_CORPO}${dots}</svg>` });
  }
  return out;
}
function peNumPonto(p) { const m = String(p.id).match(/^[A-Za-z]+(\d+)/); return m ? parseInt(m[1], 10) : 0; }

function peLocalDoPonto(p, lado) {
  if (p.cat === 'superior') return lado === 'costas' ? 'nas costas, no osso mais saliente da parte de trás do pescoço (nuca)' : 'no pescoço, entre a zona debaixo da barbela e o fim do pescoço (ver imagem ampliada)';
  if (p.cat === 'central') return lado === 'costas' ? 'nas costas, no pescoço, mais ou menos a meio, no osso mais saliente' : 'na linha do meio do tronco, da base do pescoço até à cinta';
  return `na perna ${/e$/.test(p.id) ? 'esquerda' : 'direita'}, entre a virilha e o joelho (mesma localização da frente)`;
}

function peLerAudios21Cfg() {
  const ck = document.getElementById('pe-a21-incluir');
  if (ck && peState.step === '4') return { incluir: ck.checked, versao: document.getElementById('pe-a21-versao')?.value || 'fem', modo: document.getElementById('pe-a21-modo')?.value || 'dia', semana: document.getElementById('pe-a21-semana')?.value || 'todas' };
  return peState.audios21 || { incluir:false };
}

function peAud21Local() {
  try { return JSON.parse(localStorage.getItem('pe_aud21_' + tenantId()) || '{}') || {}; } catch(_) { return {}; }
}
function peAbrirLinks21() {
  const box = document.getElementById('pe-a21-links'); if (!box) return;
  const v = window.__peAud21 || peAud21Local();
  document.getElementById('pe-a21-t-fem').value = (v.fem || []).join('\n');
  document.getElementById('pe-a21-t-masc').value = (v.masc || []).join('\n');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}
async function peGuardarLinks21() {
  const l = id => (document.getElementById(id)?.value || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 21);
  const v = { fem: l('pe-a21-t-fem'), masc: l('pe-a21-t-masc') };
  window.__peAud21 = v;
  try { localStorage.setItem('pe_aud21_' + tenantId(), JSON.stringify(v)); } catch(_) {}
  try { await db().doc(`tenants/${tenantId()}`).update({ peAudios21: v }); mostrarAviso('✅ Links dos 21 áudios guardados.'); }
  catch(e) { mostrarAviso('Guardado neste aparelho (não foi possível guardar na conta).'); }
  const box = document.getElementById('pe-a21-links'); if (box) box.style.display = 'none';
  peRenderPrevia();
}

function peConstruirPlano() {
  const pts = peColetarPontos();
  const escudo = peEscudoFinal();
  const passos = peTxt('passos');
  const dica = peTxt('dica');
  let h = `<h3 style="color:#1e3a8a;margin:22px 0 8px;font-size:1.05rem;">Plano Terapêutico — em casa</h3>
    <div style="font-weight:700;color:#b45309;margin:10px 0 6px;">1 · Como fazer a massagem</div>
    <ol style="font-size:0.9rem;line-height:1.55;color:#334155;margin:0 0 8px 18px;padding:0;">${passos.map(x => `<li style="margin-bottom:4px;">${x}</li>`).join('')}</ol>
    <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:10px;font-size:0.86rem;color:#166534;margin-bottom:8px;">💡 ${dica}</div>`;
  let t = '\nPLANO TERAPÊUTICO — EM CASA\n\n1 · COMO FAZER A MASSAGEM\n' + passos.map((x, i) => `${i + 1}. ${x}`).join('\n') + '\nDica: ' + dica + '\n\n';
  const regra = peTxt('regra');
  h += `<div style="font-weight:700;color:#b45309;margin:14px 0 6px;">2 · Tratamento lado a lado — o teu mapa</div>
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:10px;font-size:0.86rem;color:#1e3a8a;margin-bottom:10px;">✋ ${regra}</div>`;
  t += `2 · TRATAMENTO LADO A LADO — O TEU MAPA\n${regra}\n`;
  let algum = false;
  const af = peAfinidade(escudo);
  const selamento = (titulo) => {
    if (!af) return;
    const cmd = `«Liberto agora o sentimento de ${escudo.toUpperCase()}: ${af.libera}, que ficou retido no meu corpo. Deixo ir também tudo o que não me ajuda a crescer; fica só o que preciso de aprender, e o resto entrego com gratidão.»`;
    h += `<div class="pe-nobreak" style="background:#faf5ff;border:1px solid #e9d5ff;border-radius:10px;padding:12px;margin:6px 0 14px;break-inside:avoid;page-break-inside:avoid;">
      <div style="font-weight:700;color:#7c3aed;margin-bottom:6px;">🛡️ ${titulo}</div>
      <p style="font-size:0.9rem;line-height:1.55;color:#334155;">Só depois de massajares todos os pontos desta parte, dos dois lados: dá um autoabraço, respira fundo e repete em voz alta:</p>
      <p style="font-size:0.9rem;line-height:1.55;color:#1e3a8a;font-style:italic;">${peEsc(cmd)}</p>
      <p style="font-size:0.9rem;color:#334155;">(Bate no peito esquerdo com a mão 3 vezes): «Está feito. Fica selado.»</p>
      <div style="font-weight:700;color:#334155;margin-top:8px;font-size:0.88rem;">Afirmações positivas — afirmação de reforço:</div>
      <p style="font-size:0.9rem;line-height:1.55;color:#334155;">${peEsc(af.afi)} «Que assim seja.»</p></div>`;
    t += `\n>> ${titulo.toUpperCase()}\nSó depois de massajares todos os pontos desta parte, dos dois lados: dá um autoabraço, respira fundo e repete em voz alta:\n${cmd}\n(Bate no peito esquerdo com a mão 3 vezes): «Está feito. Fica selado.»\nAfirmações positivas — afirmação de reforço:\n${af.afi}\n«Que assim seja.»\n`;
  };
  ['Frente', 'Costas'].forEach(fase => {
    if (!['Direito', 'Esquerdo'].some(l => pts.some(p => p.zona === `${fase} - Lado ${l}`))) return;
    algum = true;
    const nomeFase = fase === 'Frente' ? 'FRENTE DO CORPO' : 'COSTAS';
    h += `<div style="font-weight:800;color:#0f172a;font-size:1.02rem;margin:18px 0 4px;border-bottom:2px solid #fde68a;padding-bottom:4px;break-after:avoid;page-break-after:avoid;">${nomeFase}</div>`;
    t += `\n########## ${nomeFase} ##########\n`;
    ['Direito', 'Esquerdo'].forEach(lado => {
      const zonasLado = [`${fase} - Lado ${lado}`].filter(z => pts.some(p => p.zona === z));
      if (!zonasLado.length) return;
      const lbl = lado === 'Direito' ? 'direita' : 'esquerda';
      h += `<div style="background:#1e3a8a;color:white;border-radius:8px;padding:10px 12px;margin:14px 0 8px;font-weight:700;break-after:avoid;page-break-after:avoid;">LADO ${lado.toUpperCase()} — mão na têmpora ${lbl}</div>`;
      t += `\n===== LADO ${lado.toUpperCase()} — mão na têmpora ${lbl} =====\n`;
  zonasLado.forEach(z => {
    const lf = peLadoDe(z);
    const mapas = peMapasZona(z, pts);
    const outros = peUnicos(pts.filter(p => p.zona === z)).filter(p => p.cat === 'vital' || p.cat === 'impact');
    h += `<div style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:12px;">
      <div style="font-weight:700;color:#0f172a;margin-bottom:4px;text-transform:uppercase;font-size:0.82rem;">${lf === 'frente' ? 'Frente do corpo' : 'Costas'} · lado ${lado.toLowerCase()}</div>
      <div style="font-size:0.78rem;color:#64748b;margin-bottom:8px;">Em cada mapa aparecem todos os pontos do sistema; os <b style="color:#dc2626;">vermelhos</b> são os que foram detetados e que deves tratar.</div>`;
    t += `\n${lf === 'frente' ? 'FRENTE DO CORPO' : 'COSTAS'} · lado ${lado.toLowerCase()} (nos mapas, os pontos a vermelho são os detetados):\n`;
    h += '<div>';
    mapas.forEach(m => {
      h += `<div class="pe-nobreak" style="display:inline-block;vertical-align:top;width:100%;max-width:320px;box-sizing:border-box;border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin:0 6px 8px 0;break-inside:avoid;page-break-inside:avoid;">
        <div style="font-weight:700;color:#1e3a8a;margin-bottom:6px;">${m.sistema}</div>
        <div style="display:flex;justify-content:center;">${m.svg}</div>
        ${lf === 'costas' && m.sistema !== 'Eixo Inferior' ? `<div style="background:#fef3c7;border:1px solid #fde68a;border-radius:8px;padding:8px;margin-top:8px;font-size:0.82rem;color:#92400e;"><b>Nas costas:</b> ${m.sistema === 'Eixo Superior' ? 'massaja no <b>osso mais saliente da parte de trás do pescoço (nuca)</b>' : 'massaja no <b>pescoço, mais ou menos a meio, no osso mais saliente</b>'}, um ponto de cada vez, pela ordem dos números.</div>` : ''}
        <ol style="list-style:none;margin:8px 0 0;padding:0;font-size:0.86rem;color:#334155;">${m.L.map(p => `<li style="margin-bottom:6px;"><b style="display:inline-block;background:#dc2626;color:white;border-radius:50%;min-width:20px;height:20px;line-height:20px;text-align:center;font-size:0.72rem;margin-right:6px;">${peNumPonto(p)}</b><b>${peEsc(p.nome)}</b>${p.cat === 'inferior' ? ` <span style="color:#64748b;">(perna ${/e$/.test(p.id) ? 'esquerda' : 'direita'})</span>` : ''}<br><span style="color:#64748b;margin-left:26px;display:inline-block;">${peLocalDoPonto(p, lf)}</span></li>`).join('')}</ol></div>`;
      t += `  ${m.sistema.toUpperCase()}:\n` + (lf === 'costas' && m.sistema !== 'Eixo Inferior' ? `  (Nas costas: ${m.sistema === 'Eixo Superior' ? 'massaja no osso mais saliente da parte de trás do pescoço (nuca)' : 'massaja no pescoço, mais ou menos a meio, no osso mais saliente'}, um ponto de cada vez, pela ordem dos números.)\n` : '') + m.L.map(p => `   ${peNumPonto(p)}. ${p.nome}${p.cat === 'inferior' ? ' (perna ' + (/e$/.test(p.id) ? 'esquerda' : 'direita') + ')' : ''} — ${peLocalDoPonto(p, lf)}`).join('\n') + '\n';
    });
    h += '</div>';
    if (outros.length) {
      h += `<div style="font-size:0.86rem;color:#334155;margin-top:8px;"><b>Centros vitais e zonas de entrada:</b> ${outros.map(p => peEsc(p.nome)).join(', ')}. Massaja diretamente o local indicado no mapa da consulta.</div>`;
      t += '  Centros vitais e zonas de entrada: ' + outros.map(p => p.nome).join(', ') + '. Massaja diretamente o local indicado no mapa da consulta.\n';
    }
    h += '</div>';
  });
    });
    selamento(fase === 'Frente' ? 'Fecho da frente do corpo — autoabraço, afirmações e selamento' : 'Fecho das costas — autoabraço, afirmações e selamento');
  });
  if (!algum) { h += `<p style="font-size:0.86rem;color:#64748b;">(Nenhum ponto selecionado na pesquisa.)</p>`; t += '(Nenhum ponto selecionado na pesquisa.)\n'; }
  if (escudo !== 'Não Especificado') {
    h += `<div style="font-weight:700;color:#b45309;margin:14px 0 6px;">3 · Música e modulação neuroplástica</div>
      <p style="font-size:0.9rem;line-height:1.55;color:#334155;">🎧 Coloca a música relativa ao teu padrão detetado (<b>${peEsc(escudo)}</b>) e ouve a modulação neuroplástica do padrão <b>${peEsc(escudo)}</b> diariamente, ao deitar, durante 7 dias contínuos.</p>`;
    t += `\n3 · MÚSICA E MODULAÇÃO NEUROPLÁSTICA\nColoca a música relativa ao teu padrão detetado (${escudo}) e ouve a modulação neuroplástica do padrão ${escudo} diariamente, ao deitar, durante 7 dias contínuos.\n`;
  }
  const a = peLerAudios21Cfg();
  if (a && a.incluir) {
    const vf = a.versao === 'masc' ? 'masculina' : 'feminina';
    const lista = ((window.__peAud21 || peAud21Local())[a.versao === 'masc' ? 'masc' : 'fem']) || [];
    const semanas = a.semana === 'todas' ? [1, 2, 3] : [parseInt(a.semana, 10) || 1];
    const modo = a.modo === 'semana' ? 'As 7 meditações da semana são enviadas de uma vez; ouve uma por dia, pela ordem.' : 'É enviada uma meditação por dia.';
    h += `<div style="font-weight:700;color:#b45309;margin:14px 0 6px;">4 · Meditações guiadas — programa de 21 dias (versão ${vf})</div>
      <p style="font-size:0.9rem;line-height:1.55;color:#334155;">São 21 meditações, 7 por semana, todas diferentes, ao longo de 3 semanas. ${modo}</p>`;
    t += `\n4 · MEDITAÇÕES GUIADAS — PROGRAMA DE 21 DIAS (versão ${vf})\nSão 21 meditações, 7 por semana, todas diferentes, ao longo de 3 semanas. ${modo}\n`;
    semanas.forEach(sw => {
      const itens = []; for (let d = 1; d <= 7; d++) { const n = (sw - 1) * 7 + d; itens.push({ n, url: lista[n - 1] || '' }); }
      h += `<div style="font-size:0.86rem;color:#334155;margin:6px 0 2px;"><b>Semana ${sw}</b></div><ul style="margin:0 0 6px 18px;padding:0;font-size:0.86rem;color:#334155;">${itens.map(i => `<li>Meditação ${i.n}${i.url ? ` — <a href="${peEsc(i.url)}">${peEsc(i.url)}</a>` : ''}</li>`).join('')}</ul>`;
      t += `Semana ${sw}:\n` + itens.map(i => `  Meditação ${i.n}${i.url ? ' — ' + i.url : ''}`).join('\n') + '\n';
    });
  }
  return { html:h, texto:t };
}

function peIncluirPlano() {
  const ck = document.getElementById('pe-incluir-plano');
  if (ck && peState.step === '4') return ck.checked;
  return true;
}

function peCabecalhoDoc(titulo) {
  const data = new Date().toLocaleDateString('pt-PT');
  const nome = peState.patientName || '';
  const consulta = ((peState.historico && peState.historico.mapeamentos && peState.historico.mapeamentos.length) || 0) + 1;
  return `<div style="background:linear-gradient(135deg,#1e3a8a,#0f172a);color:white;border-radius:12px;padding:16px;margin-bottom:14px;display:flex;gap:14px;align-items:center;">
    ${peMarcaLogo(68)}
    <div><div style="font-size:0.78rem;letter-spacing:2px;color:#fcd34d;font-weight:700;">${peEsc(peMarca().nome.toUpperCase())}</div>
    <div style="font-size:1.2rem;font-weight:800;">${peEsc(titulo)}</div>
    <div style="font-size:0.85rem;opacity:.9;margin-top:2px;">${peEsc(nome)} · Consulta n.º ${consulta} · ${data}</div></div></div>`;
}

// ─── RELATÓRIO RESUMIDO PARA O PACIENTE (curto, sem termos técnicos) ───
function peResumoDeFonte(un, escudo, ep, nome, consulta, data) {
  const sel = (listas, max) => { const out = []; for (let n = 0; n < 3 && out.length < max; n++) listas.forEach(l => { const x = l[n]; if (x && !out.includes(x) && out.length < max) out.push(x); }); return out; };
  const eventos = sel(un.map(p => peExemplosDe(p.id)), 6);
  const perguntas = []; un.forEach(p => { if (p.r && !perguntas.includes(p.r) && perguntas.length < 5) perguntas.push(p.r); });
  const marca = [peMarca().nome.toUpperCase(), peMarca().lema].filter(Boolean).join(' — ');
  const sec = (emoji, titulo) => `<h3 style="color:#1e3a8a;margin:16px 0 6px;font-size:1.02rem;">${emoji} ${peEsc(titulo)}</h3>`;
  const li = (a, cor) => `<ul style="font-size:0.9rem;line-height:1.55;color:${cor || '#334155'};margin:0 0 4px 18px;padding:0;">${a.map(x => `<li style="margin-bottom:4px;">${peEsc(x)}</li>`).join('')}</ul>`;
  const intro = peTxt('resumoIntro');
  let h = `<div style="background:linear-gradient(135deg,#1e3a8a,#0f172a);color:white;border-radius:12px;padding:14px;margin-bottom:12px;display:flex;gap:12px;align-items:center;">
    ${peMarcaLogo(60)}
    <div><div style="font-size:0.74rem;letter-spacing:2px;color:#fcd34d;font-weight:700;">${peEsc(peMarca().nome.toUpperCase())}</div>
    <div style="font-size:1.15rem;font-weight:800;">O Resumo da Tua Consulta</div>
    <div style="font-size:0.82rem;opacity:.9;margin-top:2px;">${peEsc(nome)} · Consulta n.º ${consulta} · ${data}</div></div></div>
    <p style="font-size:0.92rem;line-height:1.6;color:#334155;">${peEsc(intro)}</p>`;
  let t = `${marca}\nO RESUMO DA TUA CONSULTA\n${nome} · Consulta n.º ${consulta} · ${data}\n\n${intro}\n\n`;
  if (escudo && escudo !== 'Não Especificado') {
    const e = peEscudoTxt(escudo); const origem = peTextoOrigem(ep);
    const frases = e && e.desc ? String(e.desc).split(/(?<=\.)\s+/).slice(0, 2).join(' ') : '';
    h += sec('🛡️', 'O teu padrão: ' + escudo) + (frases ? `<p style="font-size:0.9rem;line-height:1.6;color:#334155;margin:0 0 6px;">${peEsc(frases)}</p>` : '') + (origem ? `<p style="font-size:0.88rem;color:#475569;margin:0;">⏳ ${peEsc(origem)}</p>` : '');
    t += `O TEU PADRÃO: ${escudo.toUpperCase()}\n${frases}\n${origem ? origem + '\n' : ''}\n`;
  }
  if (eventos.length) {
    h += sec('📌', 'Situações que podem ter marcado') + li(eventos);
    t += 'SITUAÇÕES QUE PODEM TER MARCADO\n' + eventos.map(x => ` - ${x}`).join('\n') + '\n\n';
  }
  if (perguntas.length) {
    h += sec('❓', 'Perguntas para refletires') + li(perguntas, '#1e3a8a');
    t += 'PERGUNTAS PARA REFLETIRES\n' + perguntas.map(x => ` - ${x}`).join('\n') + '\n\n';
  }
  const consc = peTxt('consc'), refl = peTxt('refl');
  h += sec('💡', 'Tomada de consciência') + `<div class="pe-nobreak" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px 12px;">${li(consc, '#166534')}</div>`;
  t += 'TOMADA DE CONSCIÊNCIA\n' + consc.map(x => ` - ${x}`).join('\n') + '\n\n';
  h += sec('🌱', 'Para fazeres esta semana') + li(refl);
  t += 'PARA FAZERES ESTA SEMANA\n' + refl.map(x => ` - ${x}`).join('\n') + '\n\n';
  const aviso = peTxt('aviso');
  h += `<p style="font-size:0.72rem;color:#64748b;border-top:1px solid #e2e8f0;padding-top:8px;margin-top:12px;">${peEsc(aviso)}</p><div style="display:flex;gap:8px;align-items:center;justify-content:center;margin-top:8px;font-size:0.76rem;color:#64748b;">${peMarcaLogo(24)} ${peEsc([peMarca().nome, peMarca().lema].filter(Boolean).join(' · '))}</div>`;
  t += aviso + '\n';
  return { html: `<div id="pe-doc-resumo">${h}</div>`, texto: t };
}
function peConstruirRelatorioResumo() {
  const consulta = ((peState.historico && peState.historico.mapeamentos && peState.historico.mapeamentos.length) || 0) + 1;
  return peResumoDeFonte(peUnicos(peColetarPontos()), peEscudoFinal(), peLerEpocaFinal(), peState.patientName || '', consulta, new Date().toLocaleDateString('pt-PT'));
}
// Para consultas já guardadas: refaz o resumo a partir dos pontos gravados.
function peResumoDeGuardado(d) {
  const cfg = peLerConfig(); const mapa = {};
  cfg.categories.forEach(c => c.points.forEach(pt => { mapa[pt.id] = pt; }));
  const vistos = new Set(); const un = [];
  (d.pontos || []).forEach(p => { if (vistos.has(p.id)) return; vistos.add(p.id); const o = mapa[p.id] || {}; un.push({ id: p.id, nome: p.nome || o.name || '', desc: o.desc || '', r: o.r || '', cat: p.cat }); });
  return peResumoDeFonte(un, d.escudo || 'Não Especificado', { epoca: d.epoca || '', tempo: d.tempo || '' }, peState.patientName || '', d.consulta || 1, d.data || '');
}

function peConstruirDocumentoPaciente() {
  const r = peConstruirRelatorioPaciente();
  const incl = peIncluirPlano();
  const p = incl ? peConstruirPlano() : { html:'', texto:'' };
  peNotasLer();
  const _ns = peState.notasSessao || {};
  const _extra = [];
  if (_ns.relato && _ns.relatoInc) _extra.push(['O que relataste na consulta', _ns.relato]);
  if (_ns.notas && _ns.notasInc) _extra.push(['Notas da consulta', _ns.notas]);
  const _extraHtml = _extra.map(([t, v]) => `<div style="font-weight:700;color:#1e3a8a;margin:14px 0 6px;">${t}</div><p style="font-size:0.9rem;line-height:1.55;white-space:pre-wrap;color:#334155;">${peEsc(v)}</p>`).join('');
  const _extraTxt = _extra.map(([t, v]) => `\n${t.toUpperCase()}\n${v}\n`).join('');
  const notas = (document.getElementById('pe-receita')?.value || '').trim();
  const htmlNotas = _extraHtml + (notas ? `<div style="font-weight:700;color:#b45309;margin:14px 0 6px;">Notas do terapeuta</div><p style="font-size:0.9rem;line-height:1.55;white-space:pre-wrap;color:#334155;">${peEsc(notas)}</p>` : '');
  const txtNotas = _extraTxt + (notas ? `\nNOTAS DO TERAPEUTA\n${notas}\n` : '');
  const marca = [peMarca().nome.toUpperCase(), peMarca().lema].filter(Boolean).join(' — ');
  const htmlRel = `<div id="pe-doc-rel">${r.html}${incl ? '' : htmlNotas}</div>`;
  const htmlPlano = incl ? `<div id="pe-doc-plano">${peCabecalhoDoc('O Teu Plano de Tratamento em Casa')}${p.html}${htmlNotas}<div style="display:flex;gap:8px;align-items:center;justify-content:center;margin-top:14px;font-size:0.78rem;color:#64748b;">${peMarcaLogo(26)} ${peEsc([peMarca().nome, peMarca().lema].filter(Boolean).join(' · '))}</div></div>` : '';
  const rs = peConstruirRelatorioResumo();
  const textoRel = r.texto + (incl ? '' : txtNotas);
  const textoPlano = incl ? `${marca}\nO TEU PLANO DE TRATAMENTO EM CASA\n${peState.patientName || ''}\n` + p.texto + txtNotas : '';
  return { html: `<div id="pe-doc-paciente">${r.html}${p.html}${htmlNotas}</div>`, texto: r.texto + p.texto + txtNotas,
    htmlRel, htmlPlano, textoRel, textoPlano, htmlResumo: rs.html, textoResumo: rs.texto };
}

function peRenderPrevia() {
  if (peState.path !== 2) return;
  const el = document.getElementById('pe-previa-paciente');
  if (!el) return;
  try { el.innerHTML = peConstruirDocumentoPaciente().html; } catch(e) { console.error(e); }
}

// ─── DOCUMENTO FINAL, ENVIO, HISTÓRICO, TRATAMENTO E EVOLUÇÃO ───

function peLerEpocaFinal() {
  const sel = document.getElementById('pe-final-epoca');
  if (sel && peState.step === '4') return { epoca: sel.value || '', tempo: (document.getElementById('pe-final-tempo')?.value || '').trim() };
  return peState.epocaFinal || { epoca:'', tempo:'' };
}

function peInjetarPrint() {
  if (document.getElementById('pe-print-css')) return;
  const st = document.createElement('style'); st.id = 'pe-print-css';
  st.textContent = '@media print{body *{visibility:hidden}#pe-doc-paciente,#pe-doc-paciente *{visibility:visible}#pe-doc-paciente{position:absolute;left:0;top:0;width:100%}#pe-doc-paciente svg[aria-label^="Sistema"]{max-width:165px!important}}';
  document.head.appendChild(st);
}

async function peLerHistorico(patientId) {
  peState.historico = { mapeamentos:[], tratamentos:[] };
  const ts = g => g && typeof g.toMillis === 'function' ? g.toMillis() : (g && g.seconds ? g.seconds * 1000 : 0);
  try {
    const col = db().collection(`tenants/${tenantId()}/patients/${patientId}/reports`);
    const [a, b] = await Promise.all([ col.where('tipo','==','pesquisa_emocional').get(), col.where('tipo','==','pesquisa_emocional_tratamento').get() ]);
    a.forEach(d => { const r = d.data() || {}; peState.historico.mapeamentos.push({ docId:d.id, t:ts(r.generatedAt), titulo:r.protocolName || '', texto:r.reportText || '', dados:r.dados || {} }); });
    b.forEach(d => { const r = d.data() || {}; peState.historico.tratamentos.push({ docId:d.id, t:ts(r.generatedAt), texto:r.reportText || '', dados:r.dados || {} }); });
    peState.historico.mapeamentos.sort((x, y) => x.t - y.t);
    peState.historico.tratamentos.sort((x, y) => x.t - y.t);
  } catch(e) { console.error('Não foi possível ler o histórico:', e); }
}

function peFmtData(t) { return t ? new Date(t).toLocaleDateString('pt-PT') : 'agora'; }
function peDiasDesde(t) { return t ? Math.floor((Date.now() - t) / 86400000) : 0; }

function peEstadoDe(m) {
  const trat = (peState.historico.tratamentos || []).filter(x => x.dados && x.dados.mapId && x.dados.mapId === (m.dados || {}).mapId);
  if (trat.length || (m.dados || {}).estado === 'tratamento') return { id:'tratamento', n:trat.length };
  return { id:'standby', n:0 };
}

function peCorSerie(i, n) {
  if (n <= 1) return '#1e3a8a';
  const a = [203, 213, 225], b = [30, 58, 138];
  const f = i / (n - 1);
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
}

function peContarPorCat(m) {
  const c = { vital:0, impact:0, superior:0, central:0, inferior:0 };
  const vistos = new Set();
  ((m.dados || {}).pontos || []).forEach(p => { if (vistos.has(p.k)) return; vistos.add(p.k); if (c[p.cat] !== undefined) c[p.cat]++; });
  return c;
}

function peGraficoEvolucao(lista) {
  const L = lista.filter(m => m.dados && Array.isArray(m.dados.pontos)).slice(-6);
  if (L.length < 2) return '';
  const cats = PE_CATS_ORDEM; const W = 340, H = 200, pb = 28, pt = 18;
  const dados = L.map(peContarPorCat);
  const max = Math.max(1, ...dados.flatMap(d => cats.map(c => d[c])));
  const gw = W / cats.length, bw = (gw - 10) / L.length;
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:420px;" role="img" aria-label="Evolução do número de pontos por sistema">`;
  s += `<line x1="0" y1="${H - pb}" x2="${W}" y2="${H - pb}" stroke="#cbd5e1"/>`;
  cats.forEach((c, ci) => {
    L.forEach((m, mi) => {
      const v = dados[mi][c]; const h = (H - pb - pt) * v / max;
      const x = ci * gw + 5 + mi * bw, y = H - pb - h;
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${peCorSerie(mi, L.length)}"/>`;
      s += `<text x="${(x + (bw - 2) / 2).toFixed(1)}" y="${(y - 3).toFixed(1)}" text-anchor="middle" font-size="9" fill="#334155" font-family="sans-serif">${v}</text>`;
    });
    s += `<text x="${(ci * gw + gw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="9.5" fill="#475569" font-family="sans-serif">${({ vital:'Vitais', impact:'Entrada', superior:'Superior', central:'Central', inferior:'Inferior' })[c]}</text>`;
  });
  s += '</svg>';
  const leg = L.map((m, i) => `<span style="display:inline-flex;align-items:center;gap:5px;margin:2px 10px 2px 0;font-size:0.78rem;color:#334155;"><span style="width:12px;height:12px;border-radius:3px;background:${peCorSerie(i, L.length)};display:inline-block;"></span>Consulta ${m.dados.consulta || '?'} · ${peFmtData(m.t)}</span>`).join('');
  const ult = L[L.length - 1], pen = L[L.length - 2];
  const kU = new Set(ult.dados.pontos.map(p => p.k)), kP = new Set(pen.dados.pontos.map(p => p.k));
  const nomeDe = (arr, k) => (arr.find(p => p.k === k) || {}).nome + ' (' + peZonaCurta((arr.find(p => p.k === k) || {}).zona || '') + ')';
  const livres = [...kP].filter(k => !kU.has(k)).map(k => nomeDe(pen.dados.pontos, k));
  const novos = [...kU].filter(k => !kP.has(k)).map(k => nomeDe(ult.dados.pontos, k));
  const iguais = [...kU].filter(k => kP.has(k)).length;
  const lst = (arr, cor) => arr.length ? `<ul style="margin:4px 0 0 18px;padding:0;font-size:0.82rem;color:${cor};">${arr.map(x => `<li>${peEsc(x)}</li>`).join('')}</ul>` : '<div style="font-size:0.82rem;color:#64748b;">Nenhum</div>';
  const escMudou = (pen.dados.escudo || '—') === (ult.dados.escudo || '—') ? `O padrão manteve-se: <b>${peEsc(ult.dados.escudo || '—')}</b>.` : `O padrão mudou de <b>${peEsc(pen.dados.escudo || '—')}</b> para <b>${peEsc(ult.dados.escudo || '—')}</b>.`;
  return `<div style="background:white;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-top:16px;">
    <div style="font-weight:700;color:#1e3a8a;margin-bottom:4px;">📈 Evolução entre consultas</div>
    <div style="font-size:0.8rem;color:#64748b;margin-bottom:8px;">Número de pontos assinalados em cada sistema. Menos pontos indica menos retenção.</div>
    ${s}<div style="margin-top:6px;">${leg}</div>
    <div style="margin-top:12px;font-size:0.86rem;color:#334155;"><b>O que mudou desde a última consulta:</b> ${escMudou}</div>
    <div style="margin-top:8px;font-size:0.84rem;"><b style="color:#16a34a;">✔ Já não foram assinalados (${livres.length}):</b>${lst(livres, '#166534')}</div>
    <div style="margin-top:8px;font-size:0.84rem;"><b style="color:#dc2626;">● Novos (${novos.length}):</b>${lst(novos, '#991b1b')}</div>
    <div style="margin-top:8px;font-size:0.84rem;color:#334155;"><b>= Mantêm-se:</b> ${iguais}</div></div>`;
}

function peRenderHub() {
  const el = document.getElementById('pe-step-hub'); if (!el) return;
  const H = peState.historico || { mapeamentos:[], tratamentos:[] };
  const n = H.mapeamentos.length + 1;
  const ult = H.mapeamentos[H.mapeamentos.length - 1];
  let sug = '';
  if (ult && ult.t) { const d = new Date(ult.t + 7 * 86400000).toLocaleDateString('pt-PT'); sug = `Última consulta há ${peDiasDesde(ult.t)} dia(s). Próxima sugerida a partir de ${d} (ideal: 4 consultas, uma a cada 7 dias ou mais espaçadas, conforme a evolução).`; }
  const cartoes = H.mapeamentos.slice().reverse().map(m => {
    const d = m.dados || {}; const est = peEstadoDe(m);
    const idade = peDiasDesde(m.t);
    const aviso = (est.id === 'standby' && idade > 60) ? `<div style="font-size:0.78rem;color:#b45309;margin-top:6px;">⚠️ Já passaram ${idade} dias. Pode ser melhor fazer uma nova pesquisa antes de tratar.</div>` : '';
    const nPts = Array.isArray(d.pontos) ? new Set(d.pontos.map(p => p.k)).size : null;
    return `<div style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
        <div style="font-weight:700;color:#0f172a;">Consulta ${d.consulta || '—'} · ${peFmtData(m.t)}</div>
        <span style="font-size:0.74rem;font-weight:700;padding:3px 10px;border-radius:20px;background:${est.id === 'tratamento' ? '#dcfce7' : '#fef3c7'};color:${est.id === 'tratamento' ? '#166534' : '#92400e'};">${est.id === 'tratamento' ? `✅ Em tratamento (${est.n} sessão${est.n === 1 ? '' : 'ões'})` : '⏳ Stand-by'}</span></div>
      <div style="font-size:0.82rem;color:#64748b;margin-top:4px;">${d.escudo ? 'Escudo: ' + peEsc(d.escudo) : ''}${nPts !== null ? ' · ' + nPts + ' ponto' + (nPts === 1 ? '' : 's') : ''}</div>${aviso}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        ${d.mapa ? `<button onclick="window.peIniciarTratamento('${m.docId}')" style="background:#16a34a;color:white;border:none;padding:10px 14px;border-radius:8px;font-weight:700;cursor:pointer;">▶ Iniciar tratamento</button>` : ''}
        <button onclick="window.peVerRegisto('${m.docId}')" style="background:#e2e8f0;border:none;padding:10px 14px;border-radius:8px;font-weight:600;cursor:pointer;">📄 Ver / reenviar relatório</button></div></div>`;
  }).join('');
  el.innerHTML = `<div class="card" style="padding:20px;">
    <div style="font-size:1.1rem;font-weight:700;color:#1e3a8a;margin-bottom:6px;border-bottom:2px solid #fef3c7;padding-bottom:10px;">${peEsc(peState.patientName || '')}</div>
    <div style="font-size:0.84rem;color:#64748b;margin-bottom:14px;">${sug || 'Ainda não há consultas de pesquisa guardadas.'}</div>
    <button onclick="window.peNovaConsultaDoHub()" style="width:100%;background:#1e3a8a;color:white;padding:14px;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;margin-bottom:14px;">➕ Nova consulta de pesquisa (n.º ${n})</button>
    ${cartoes || ''}
    ${peGraficoEvolucao(H.mapeamentos)}
    <div style="margin-top:16px;"><button onclick="window.peIrPasso('0')" style="background:white;border:1px solid #e2e8f0;padding:10px 16px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Escolher outro paciente</button></div></div>`;
}

function peNovaConsultaDoHub() {
  peState.finalShield = 'Não Especificado'; peState.shieldsDetected = []; peState.mapId = null; peState.epocaFinal = null;
  const t = document.getElementById('pe-final-tempo'); if (t) t.value = '';
  document.querySelectorAll('#pe-escudos-final div').forEach(b => { b.style.borderColor = '#e2e8f0'; b.style.background = 'white'; b.style.color = '#64748b'; });
  peIrPasso('1');
  setTimeout(() => peVerificarQExistente('pre-consulta'), 200);
}

function peVerRegisto(docId) {
  const m = (peState.historico.mapeamentos || []).find(x => x.docId === docId); if (!m) return;
  const d = m.dados || {};
  peState.docAtual = { html: d.htmlPaciente || ((d.htmlRelatorio || '') + (d.htmlPlano || '')) || `<pre style="white-space:pre-wrap;font-family:inherit;">${peEsc(m.texto)}</pre>`, texto: m.texto, dados: d, docId };
  peMostrarDocumento(true);
}

function peDocPartes() {
  const b = peDocPartesBase(); const d = (peState.docAtual && peState.docAtual.dados) || {};
  if (d.htmlResumo) { b.htmlResumo = d.htmlResumo; b.textoResumo = d.textoResumo || ''; }
  else if ((d.pontos && d.pontos.length) || (d.escudo && d.escudo !== 'Não Especificado')) { try { const r = peResumoDeGuardado(d); b.htmlResumo = r.html; b.textoResumo = r.texto; } catch (_) {} }
  return b;
}
function peDocPartesBase() {
  const D = peState.docAtual || { html:'', texto:'', dados:{} };
  const d = D.dados || {};
  if (d.htmlRelatorio || d.htmlPlano) return { htmlRel:d.htmlRelatorio || D.html, htmlPlano:d.htmlPlano || '', textoRel:d.textoRelatorio || D.texto, textoPlano:d.textoPlano || '' };
  const k = (D.html || '').indexOf('Plano Terapêutico — em casa');
  if (k > 0) { const c = D.html.lastIndexOf('<h3', k); return { htmlRel:D.html.slice(0, c) + '</div>', htmlPlano:'<div id="pe-doc-plano">' + D.html.slice(c), textoRel:D.texto, textoPlano:'' }; }
  return { htmlRel:D.html, htmlPlano:'', textoRel:D.texto, textoPlano:'' };
}
function peBlocoDoc(qual, titulo, html) {
  const b = (cor, txt, fn) => `<button onclick="${fn}" style="background:${cor};color:white;padding:12px 16px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">${txt}</button>`;
  return `<div style="margin-bottom:22px;"><div style="font-weight:700;color:#1e3a8a;font-size:1rem;margin-bottom:8px;">${titulo}</div>
    <details style="margin-bottom:10px;"><summary style="cursor:pointer;color:#475569;font-size:0.85rem;font-weight:600;">👁 Ver como fica</summary><div style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-top:8px;">${html}</div></details>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">${b('#16a34a', '📄 PDF para enviar', `window.peBaixarPdf('${qual}')`)}${b('#25D366', '📱 WhatsApp', `window.peEnviarWhatsApp('${qual}')`)}${b('#1e3a8a', '✉️ E-mail', `window.peEnviarEmail('${qual}')`)}
    <button onclick="window.copiarTexto(window.peState_docTexto('${qual}'))" style="background:#e2e8f0;padding:12px 16px;border:none;border-radius:8px;font-weight:600;cursor:pointer;">📋 Copiar texto</button></div></div>`;
}
function peMostrarDocumento(deHistorico) {
  const el = document.getElementById('pe-step-relatorio'); if (!el) return;
  peInjetarPrint();
  const D = peState.docAtual || { html:'', texto:'', dados:{} };
  const podeTratar = D.dados && D.dados.mapa;
  const P = peDocPartes();
  el.innerHTML = `<div class="card" style="padding:20px;">
    <div style="font-size:1.1rem;font-weight:700;color:#16a34a;margin-bottom:14px;border-bottom:2px solid #dcfce7;padding-bottom:10px;">${deHistorico ? '📄 Documentos do paciente' : '✅ Guardado na ficha — documentos prontos a enviar'}</div>
    ${P.htmlResumo ? peBlocoDoc('resumo', '1 · Resumo curto para o paciente ✨ (recomendado para enviar)', P.htmlResumo) : ''}
    ${peBlocoDoc('rel', (P.htmlResumo ? '2' : '1') + ' · Relatório completo e detalhado (para ti)', P.htmlRel)}
    ${P.htmlPlano ? peBlocoDoc('plano', (P.htmlResumo ? '3' : '2') + ' · Plano de tratamento em casa', P.htmlPlano) : '<div style="font-size:0.85rem;color:#64748b;margin-bottom:14px;">Esta consulta não inclui plano de tratamento em casa.</div>'}
    <div style="font-size:0.78rem;color:#64748b;text-align:center;">O PDF fica pronto a enviar: no telemóvel abre a partilha (WhatsApp, e-mail…); no computador é descarregado.</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;margin-top:18px;padding-top:14px;border-top:1px solid #e2e8f0;">
      <button onclick="window.peVoltarAoPaciente()" style="background:white;border:1px solid #e2e8f0;padding:12px 16px;border-radius:8px;font-weight:600;cursor:pointer;">👤 Voltar ao paciente</button>
      ${podeTratar ? `<button onclick="window.peGerarIlustradoGuiado()" style="background:#7c3aed;color:white;padding:12px 18px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">✨ Ilustrado com passo a passo</button>` : ''}
      ${podeTratar ? `<button onclick="window.peIniciarTratamentoAtual()" style="background:#16a34a;color:white;padding:12px 18px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">▶ Iniciar tratamento</button>` : ''}</div></div>`;
  peIrPasso('relatorio');
}

// ─── PDF (relatório e plano em separado) ───
function peCarregarHtml2Pdf() {
  if (window.html2pdf) return Promise.resolve();
  if (peCarregarHtml2Pdf._p) return peCarregarHtml2Pdf._p;
  peCarregarHtml2Pdf._p = new Promise((ok, falha) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    sc.onload = ok; sc.onerror = () => { peCarregarHtml2Pdf._p = null; falha(new Error('Não consegui carregar o gerador de PDF.')); };
    document.head.appendChild(sc);
  });
  return peCarregarHtml2Pdf._p;
}
function peNomeFicheiro(qual) {
  const n = String(peState.patientName || 'paciente').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${qual === 'plano' ? 'Plano-de-Tratamento' : (qual === 'resumo' ? 'Resumo-da-Consulta' : 'Relatorio')}-${n}-${new Date().toISOString().slice(0, 10)}.pdf`;
}
// O gerador de PDF não desenha bem SVG: converte cada mapa numa imagem antes.
async function peSvgParaImagem(host) {
  const svgs = Array.from(host.querySelectorAll('svg'));
  for (const sv of svgs) {
    try {
      const r = sv.getBoundingClientRect(); const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      const cl = sv.cloneNode(true); cl.setAttribute('width', w); cl.setAttribute('height', h);
      if (!cl.getAttribute('xmlns')) cl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(cl));
      const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
      const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2;
      const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height);
      const img = document.createElement('img'); img.src = c.toDataURL('image/png'); img.style.cssText = `width:${w}px;height:${h}px;display:block;`;
      sv.replaceWith(img);
    } catch (_) {}
  }
}
async function peBaixarPdf(qual) {
  const P = peDocPartes(); const html = qual === 'plano' ? P.htmlPlano : (qual === 'resumo' ? P.htmlResumo : P.htmlRel);
  if (!html) { mostrarAviso('Não há conteúdo para este PDF.'); return; }
  mostrarAviso('A preparar o PDF…');
  let host, wrap;
  try {
    await peCarregarHtml2Pdf();
    wrap = document.createElement('div'); wrap.style.cssText = 'position:fixed;left:-10000px;top:0;';
    host = document.createElement('div'); host.id = 'pe-pdf-tmp';
    host.style.cssText = 'box-sizing:border-box;width:720px;background:#fff;padding:18px;color:#0f172a;font-family:system-ui,sans-serif;';
    host.innerHTML = '<style>#pe-pdf-tmp svg[aria-label^="Sistema"]{max-width:165px!important}#pe-pdf-tmp img{max-width:100%}</style>' + html + (globalThis.__peWM ? '<div style="margin-top:14px;font-size:9px;color:#94a3b8;text-align:center;">Método licenciado · ref. ' + String(globalThis.__peWM).replace(/[^\w:.-]/g,'') + '</div>' : '');
    wrap.appendChild(host); document.body.appendChild(wrap);
    await peSvgParaImagem(host);
    const nome = peNomeFicheiro(qual);
    const blob = await window.html2pdf().set({
      margin: [10, 8, 12, 8], filename: nome, image: { type:'jpeg', quality:0.88 },
      html2canvas: { scale:1.6, useCORS:true, backgroundColor:'#ffffff', windowWidth:720 },
      jsPDF: { unit:'mm', format:'a4', orientation:'portrait' },
      pagebreak: { mode:['css', 'legacy'], avoid:['li', 'img', '.pe-nobreak', 'h3'] }
    }).from(host).outputPdf('blob');
    const f = new File([blob], nome, { type:'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files:[f] })) {
      try { await navigator.share({ files:[f], title:nome }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    mostrarAviso('✅ PDF pronto: ' + nome);
  } catch (e) { console.error(e); mostrarAviso('Não consegui criar o PDF. ' + (e.message || '')); }
  finally { if (wrap) wrap.remove(); }
}

function peDocTexto(qual) { const P = peDocPartes(); return (qual === 'plano' ? P.textoPlano : qual === 'rel' ? P.textoRel : qual === 'resumo' ? P.textoResumo : (peState.docAtual && peState.docAtual.texto)) || ''; }

function peTelefoneWA() {
  const pd = peState.pacienteDados || {}, rq = pd.requester, viaR = !!(rq && rq.enviarParaResponsavel && (rq.nome || rq.phone || rq.email));
  const d = String((viaR && rq.phone) || pd.phone || '').replace(/\D/g, '');
  if (!d) return '';
  return d.length === 9 ? '351' + d : d;
}
function peAbrirLink(url) { if (typeof window.openExternalLink === 'function') window.openExternalLink(url); else window.open(url, '_blank'); }

function peEnviarWhatsApp(qual) {
  const nome = (peState.patientName || '').split(' ')[0];
  let txt = `Olá ${nome}! ${qual === 'plano' ? 'Segue o teu plano de tratamento em casa.' : (qual === 'resumo' ? 'Segue o resumo da tua consulta.' : 'Segue o teu relatório da consulta de pesquisa.')}\n\n` + peDocTexto(qual);
  if (txt.length > 3500) txt = txt.slice(0, 3400) + `\n\n[…] ${qual === 'plano' ? 'O plano completo, com os mapas' : 'O relatório completo, com as imagens'}, segue em PDF.`;
  peAbrirLink(`https://wa.me/${peTelefoneWA()}?text=${encodeURIComponent(txt)}`);
}
function peEnviarEmail(qual) {
  const pd = peState.pacienteDados || {}, rq = pd.requester;
  const mail = (rq && rq.enviarParaResponsavel && rq.email) || pd.email || '';
  const corpo = peDocTexto(qual).slice(0, 1500) + '\n\n[…] O documento completo, com as imagens, segue em anexo (PDF).';
  peAbrirLink(`mailto:${mail}?subject=${encodeURIComponent(qual === 'plano' ? 'O teu plano de tratamento em casa' : (qual === 'resumo' ? 'O resumo da tua consulta' : 'O teu relatório de pesquisa'))}&body=${encodeURIComponent(corpo)}`);
}

async function peVoltarAoPaciente() {
  if (peState.patientId) { await peLerHistorico(peState.patientId); peRenderHub(); peIrPasso('hub'); }
  else peIrPasso('0');
}

async function peEmitirPaciente(relatorioTec, escudo, data) {
  const ep = peLerEpocaFinal();
  const estado = document.querySelector('input[name="pe-estado"]:checked')?.value || 'standby';
  const doc = peConstruirDocumentoPaciente();
  const pontos = peColetarPontos();
  const mapId = peState.mapId || (peState.mapId = 'm' + Date.now());
  const consulta = ((peState.historico && peState.historico.mapeamentos && peState.historico.mapeamentos.length) || 0) + 1;
  const zonas = (peState.quadrants || []).filter(q => peState.mappingData[q.val] && peState.mappingData[q.val].visitada !== false).map(q => {
    const d = peState.mappingData[q.val];
    return { val:q.val, desc:q.desc || '', pontos:Array.from(d.selectedPoints), lateralMarks:d.lateralMarks || [], lateralNotes:d.lateralNotes || '', shield:d.shield || '', epoch:d.epoch || '', epochTime:d.epochTime || '' };
  });
  const dados = JSON.parse(JSON.stringify({
    escudo, path:2, data, mapId, estado, consulta, epoca:ep.epoca || '', tempo:ep.tempo || '',
    notas:(document.getElementById('pe-receita')?.value || '').trim(),
    pontos:pontos.map(p => ({ k:p.k, id:p.id, nome:p.nome, cat:p.cat, zona:p.zona })),
    mapa:{ zonas }, htmlRelatorio:doc.htmlRel, htmlResumo:doc.htmlResumo, textoResumo:doc.textoResumo, htmlPlano:doc.htmlPlano, textoRelatorio:doc.textoRel, textoPlano:doc.textoPlano, audios21:peLerAudios21Cfg(), semPlano:!peIncluirPlano()
  }));
  let ok = true;
  if (peState.patientId) ok = await guardarNaFicha(peState.patientId, { tipo:'pesquisa_emocional', titulo:`Pesquisa Emocional — ${data}`, texto:relatorioTec + '\n\nRELATÓRIO PARA O PACIENTE:\n' + doc.texto, dados });
  if (!ok && peState.patientId) mostrarAviso('⚠️ Não consegui gravar na ficha do paciente. Copie o relatório antes de sair.');
  if (!peState.historico) peState.historico = { mapeamentos:[], tratamentos:[] };
  peState.historico.mapeamentos.push({ docId:'novo-' + mapId, t:Date.now(), texto:doc.texto, dados });
  peState.docAtual = { html:doc.html, texto:doc.texto, dados };
  peMostrarDocumento(false);
}

// ─── RELATÓRIO ILUSTRADO COM PASSO A PASSO GUIADO (acrescento: não altera o relatório nem o plano aprovados) ───
function peGuiadoPassos() {
  const pts = peColetarPontos();
  const escudo = peEscudoFinal();
  const af = peAfinidade(escudo);
  const lista = peTxt('passos'), dica = peTxt('dica');
  const P = [];
  P.push({ grupo:'🌬️ Antes de começares', badge:'🌬️', titulo:'Prepara-te', subtitulo:'1 minuto', paras:['Procura um sítio sossegado, põe o telemóvel em silêncio e respira fundo 3 vezes.', 'Faz um passo de cada vez. Quando acabares um passo, toca em «Já fiz» e passa ao seguinte.'] });
  P.push({ badge:'👆', titulo:'Como se massaja cada ponto', subtitulo:'Lê uma vez: é igual em todos os pontos', paras:(lista.length > 2 ? lista.slice(1) : lista).map((x, i) => (i + 1) + '. ' + x).concat(dica ? ['💡 ' + dica] : []) });
  const SIST = { superior:'Eixo Superior', central:'Eixo Central', inferior:'Eixo Inferior' };
  ['Frente', 'Costas'].forEach(fase => {
    if (!['Direito', 'Esquerdo'].some(l => pts.some(p => p.zona === `${fase} - Lado ${l}`))) return;
    ['Direito', 'Esquerdo'].forEach(lado => {
      const z = `${fase} - Lado ${lado}`;
      const doLado = peUnicos(pts.filter(p => p.zona === z));
      if (!doLado.length) return;
      const lbl = lado === 'Direito' ? 'direita' : 'esquerda';
      P.push({ grupo:`${fase === 'Frente' ? '🧍 Frente do corpo' : '🔙 Costas'} · lado ${lado.toLowerCase()}`, badge:'✋', titulo:`Mão na têmpora ${lbl}`, subtitulo:'Mantém-na até acabares este lado', paras:[`Pousa uma mão na têmpora ${lbl} e deixa-a ali enquanto tratas os pontos deste lado. Com a outra mão, massaja os pontos pela ordem em baixo.`] });
      const mapas = peMapasZona(z, pts);
      ['superior', 'central', 'inferior'].forEach(cat => {
        doLado.filter(p => p.cat === cat).sort((a, b) => peNumPonto(a) - peNumPonto(b)).forEach((p, i) => {
          const m = i === 0 ? mapas.find(x => x.sistema === SIST[cat]) : null;
          P.push({ badge:peNumPonto(p), titulo:p.nome, subtitulo:peLocalDoPonto(p, peLadoDe(z)).replace(' (ver imagem ampliada)', ''), paras:[p.desc ? 'Pode estar ligado a: ' + p.desc : '', 'Massaja com 3 dedos juntos, durante 3 respirações profundas. Bate duas vezes, roda duas vezes e empurra suavemente para baixo, a libertar o sentimento. Diz o nome do ponto em voz alta.'], pergunta:p.r || '', mapa:m ? `<div style="font-size:12px;color:#6d6477;margin-bottom:4px;">${m.sistema} · os pontos a vermelho são os teus</div>${m.svg}` : '' });
        });
      });
      const outros = doLado.filter(p => p.cat === 'vital' || p.cat === 'impact');
      if (outros.length) P.push({ badge:'🎯', titulo:'Centros vitais e zonas de entrada', subtitulo:outros.map(p => p.nome).join(' · '), paras:['Massaja cada local da mesma maneira, diretamente no sítio indicado no mapa da consulta.'] });
    });
    const cmd = af ? `«Liberto agora o sentimento de ${escudo.toUpperCase()}: ${af.libera}, que ficou retido no meu corpo. Deixo ir também tudo o que não me ajuda a crescer; fica só o que preciso de aprender, e o resto entrego com gratidão.»` : '';
    P.push({ badge:'🤗', titulo:fase === 'Frente' ? 'Fecho da frente do corpo' : 'Fecho das costas', subtitulo:'Só depois de tratares os dois lados', paras:['Dá um autoabraço, respira fundo e repete em voz alta:'].concat(af ? [] : ['Agradece ao teu corpo e deixa ir o que já não precisas de carregar.']), frase:cmd });
    if (af) { const u = P[P.length - 1]; u.paras = u.paras.concat(['Bate no peito esquerdo 3 vezes: «Está feito. Fica selado.»', 'Afirmação de reforço: ' + af.afi + ' «Que assim seja.»']); }
  });
  if (P.length <= 2) return [];
  if (escudo && escudo !== 'Não Especificado') P.push({ grupo:'🎧 Nos próximos 7 dias', badge:'🎧', titulo:'Música do teu padrão', subtitulo:'Ao deitar, 7 dias seguidos', paras:[`Põe a música do teu padrão (${escudo}) e ouve a modulação neuroplástica ao deitar, durante 7 dias contínuos.`] });
  P.push({ ...(escudo && escudo !== 'Não Especificado' ? {} : { grupo:'🌙 Para acabar' }), badge:'💧', titulo:'Bebe água e descansa', subtitulo:'Nos próximos dias é normal sentires mais sono ou emoção', paras:['Bebe um copo de água e dá-te tempo. Se sentires mais sono, emoção ou cansaço leve, acolhe isso sem julgar: o corpo está a arrumar.'] });
  return P;
}

function peSeccoesIlustrado(d) {
  const un = peUnicos(peColetarPontos());
  const escudo = peEscudoFinal();
  const ep = { epoca:d.epoca || '', tempo:d.tempo || '' };
  const sec = [];
  if (escudo && escudo !== 'Não Especificado') {
    const e = peEscudoTxt(escudo), origem = peTextoOrigem(ep);
    const frases = e && e.desc ? String(e.desc).split(/(?<=\.)\s+/).slice(0, 3).join(' ') : '';
    const t = [frases, origem ? '⏳ ' + origem : ''].filter(Boolean).join('\n');
    if (t) sec.push({ id:'padrao', titulo:'O teu padrão: ' + escudo, texto:t });
  }
  const eventos = []; for (let n = 0; n < 3 && eventos.length < 6; n++) un.forEach(p => { const x = peExemplosDe(p.id)[n]; if (x && !eventos.includes(x) && eventos.length < 6) eventos.push(x); });
  if (eventos.length) sec.push({ id:'sit', titulo:'Situações que podem ter marcado', texto:eventos.map(x => '• ' + x).join('\n') });
  const perg = []; un.forEach(p => { if (p.r && !perg.includes(p.r) && perg.length < 5) perg.push(p.r); });
  const refl = perg.concat(peTxt('refl'));
  if (refl.length) sec.push({ id:'refl', titulo:'Para refletires esta semana', texto:refl.map(x => '• ' + x).join('\n') });
  return sec;
}

function peGerarIlustradoHtml(d, nome) {
  if (!d || !d.mapa || !window.relatorioPessoalDeSeccoes) return '';
  peCarregarMapaGuardado(d);
  const passos = peGuiadoPassos();
  const n = nome || peState.patientName || '';
  return window.relatorioPessoalDeSeccoes({
    titulo:'O teu mapa emocional', subtitulo:'Pesquisa Emocional', nome:n, nome1:String(n).trim().split(/\s+/)[0] || '', oQueFiz:'a tua pesquisa emocional',
    depois: passos.length ? [{ tipo:'guiado', icone:'🧭', titulo:'O teu tratamento, passo a passo', intro:'Faz um passo de cada vez. Quando acabares, toca em «Já fiz» e o passo fecha. Podes parar e continuar noutro dia.', passos }] : []
  }, peSeccoesIlustrado(d));
}

async function peGerarIlustradoGuiado() {
  const D = peState.docAtual, d = D && D.dados;
  if (!d || !d.mapa) { mostrarAviso('⚠️ Este registo é antigo e não tem os pontos guardados. Faça uma nova consulta de pesquisa.'); return; }
  try {
    const html = peGerarIlustradoHtml(d);
    if (!html || html.indexOf('rbx') < 0) { mostrarAviso('Não consegui gerar o relatório ilustrado.'); return; }
    let ok = true;
    if (peState.patientId && window.guardarNaFicha) ok = await window.guardarNaFicha(peState.patientId, { tipo:'pesquisa_emocional_ilustrado', titulo:`Pesquisa Emocional — ilustrado com passo a passo — ${d.data || ''}`, texto:D.texto || '', dados:{ mapId:d.mapId, data:d.data, origem:'ilustrado' }, reportHtml:html });
    mostrarAviso(ok ? '✅ Relatório ilustrado guardado na ficha (já está no portal do paciente).' : '⚠️ Gerei o relatório mas não o consegui gravar na ficha.');
    if (window.verRelatorioHtml) window.verRelatorioHtml(html, 'O teu mapa emocional');
  } catch (e) { console.error(e); mostrarAviso('Não consegui gerar o relatório ilustrado. ' + (e.message || '')); }
}

function peIniciarTratamentoAtual() {
  const D = peState.docAtual; if (!D || !D.dados || !D.dados.mapa) return;
  peCarregarMapaGuardado(D.dados);
  peRenderTratamento(D.dados.mapId);
  peIrPasso('trat');
}

function peCarregarMapaGuardado(d) {
  const cfg = peLerConfig();
  peState.path = 2;
  peState.quadrants = d.mapa.zonas.map(z => ({ val:z.val, desc:z.desc || '' }));
  peState.mappingData = {};
  d.mapa.zonas.forEach(z => {
    peState.mappingData[z.val] = { visitada:true, desc:z.desc || '', selectedPoints:new Set(z.pontos || []), lateralNotes:z.lateralNotes || '', lateralMarks:z.lateralMarks || [], shield:z.shield || 'Não Especificado', epoch:z.epoch || '', epochTime:z.epochTime || '', categories:JSON.parse(JSON.stringify(cfg.categories)) };
  });
  peState.finalShield = d.escudo || 'Não Especificado';
  peState.epocaFinal = { epoca:d.epoca || '', tempo:d.tempo || '' };
  peState.mapId = d.mapId;
  peState.audios21 = d.audios21 || { incluir:false };
}

function peIniciarTratamento(docId) {
  const m = (peState.historico.mapeamentos || []).find(x => x.docId === docId);
  if (!m || !m.dados || !m.dados.mapa) { mostrarAviso('⚠️ Este registo é antigo e não tem os pontos guardados. Faça uma nova consulta de pesquisa.'); return; }
  peCarregarMapaGuardado(m.dados);
  peRenderTratamento(m.dados.mapId);
  peIrPasso('trat');
}

function peRenderTratamento(mapId) {
  const el = document.getElementById('pe-step-trat'); if (!el) return;
  peInjetarPrint();
  const H = peState.historico || { mapeamentos:[], tratamentos:[] };
  const base = H.mapeamentos.find(x => (x.dados || {}).mapId === mapId);
  const anteriores = H.tratamentos.filter(x => (x.dados || {}).mapId === mapId);
  const un = peUnicos(peColetarPontos());
  const plano = peConstruirPlano();
  el.innerHTML = `<div class="card" style="padding:20px;">
    <div style="font-size:1.1rem;font-weight:700;color:#16a34a;margin-bottom:6px;border-bottom:2px solid #dcfce7;padding-bottom:10px;">▶ Consulta de Tratamento · sessão ${anteriores.length + 1}</div>
    <div style="font-size:0.84rem;color:#64748b;margin-bottom:12px;">${peEsc(peState.patientName || '')} · pesquisa de ${base ? peFmtData(base.t) : 'hoje'}${peEscudoFinal() !== 'Não Especificado' ? ' · Padrão: ' + peEsc(peEscudoFinal()) : ''}</div>
    ${anteriores.length ? `<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px;margin-bottom:12px;font-size:0.82rem;color:#166534;"><b>Sessões anteriores:</b><ul style="margin:4px 0 0 18px;padding:0;">${anteriores.map(a => `<li>${peFmtData(a.t)}${a.dados.notas ? ' — ' + peEsc(a.dados.notas) : ''}</li>`).join('')}</ul></div>` : ''}
    <div id="pe-doc-paciente" style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:14px;">${plano.html}</div>
    <div style="font-weight:700;color:#1e3a8a;margin:16px 0 6px;">Pontos trabalhados hoje</div>
    ${peColetarPontos().map(p => `<label style="display:flex;gap:8px;align-items:center;padding:6px 0;font-size:0.88rem;color:#334155;"><input type="checkbox" class="pe-tr-ck" value="${peEsc(p.k)}" checked style="width:18px;height:18px;"> ${peEsc(p.nome)} <span style="color:#64748b;font-size:0.76rem;">(${peEsc(peZonaCurta(p.zona))})</span></label>`).join('')}
    <label style="font-weight:700;color:#334155;display:block;margin:14px 0 6px;">Notas da sessão:</label>
    <textarea id="pe-tr-notas" rows="4" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;" placeholder="Como correu, o que o paciente sentiu..."></textarea>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;margin-top:18px;padding-top:14px;border-top:1px solid #e2e8f0;">
      <button onclick="window.peVoltarAoPaciente()" style="background:white;border:1px solid #e2e8f0;padding:12px 16px;border-radius:8px;font-weight:600;cursor:pointer;">⬅ Voltar</button>
      <button onclick="window.print()" style="background:#e2e8f0;border:none;padding:12px 16px;border-radius:8px;font-weight:600;cursor:pointer;">🖨️ Plano em PDF</button>
      <button onclick="window.peGravarTratamento('${peEsc(mapId || '')}')" style="background:#16a34a;color:white;border:none;padding:12px 20px;border-radius:8px;font-weight:700;cursor:pointer;">Gravar sessão</button></div></div>`;
}

async function peGravarTratamento(mapId) {
  const feitos = Array.from(document.querySelectorAll('.pe-tr-ck:checked')).map(c => c.value);
  const notas = (document.getElementById('pe-tr-notas')?.value || '').trim();
  const data = new Date().toLocaleDateString('pt-PT');
  const sessao = (peState.historico.tratamentos || []).filter(x => (x.dados || {}).mapId === mapId).length + 1;
  const texto = `SESSÃO DE TRATAMENTO ${sessao} — ${data}\nPaciente: ${peState.patientName}\nEscudo: ${peEscudoFinal()}\nPontos trabalhados: ${feitos.length}\n${notas ? 'Notas: ' + notas : ''}`;
  let ok = true;
  if (peState.patientId) ok = await guardarNaFicha(peState.patientId, { tipo:'pesquisa_emocional_tratamento', titulo:`Tratamento — ${data}`, texto, dados:{ mapId, data, sessao, feitos, notas } });
  if (!ok) { mostrarAviso('⚠️ Não consegui gravar a sessão.'); return; }
  mostrarAviso('✅ Sessão de tratamento guardada.');
  peState.historico.tratamentos.push({ docId:'novo', t:Date.now(), texto, dados:{ mapId, data, sessao, feitos, notas } });
  peRenderHub(); peIrPasso('hub');
}

// ─── RELATÓRIO FINAL ──────────────────────────────────────────────

function peLinhaEpoca() {
  const e=peLerEpocaFinal();
  if (!e.epoca) return '';
  const nome={'Transgeracional':'Antes da gravidez (Transgeracional)','Gestacional':'Durante a gravidez (Gestação)','Pós-parto / Biográfico':'Depois do parto (Biográfico)'}[e.epoca]||e.epoca;
  return `Origem do Gatilho: ${nome}${e.tempo?' — '+e.tempo:''}\n`;
}

async function peEmitirRelatorio() {
  const data=new Date().toLocaleDateString('pt-PT');
  const escudo=peState.finalShield!=='Não Especificado'?peState.finalShield:peState.shieldCalc;
  let relatorio=`RELATÓRIO CLÍNICO — PESQUISA EMOCIONAL\n${'='.repeat(60)}\nData: ${data}\nPaciente: ${peState.patientName}\n\n`;
  if (peState.path===1) {
    relatorio+=`MÉTODO: AVALIAÇÃO DE PADRÕES CONSCIENTES\n${'-'.repeat(40)}\n`;
    [['desp','Desproteção'],['desv','Desvalorização'],['impo','Impotência'],['sobr','Sobrevivência'],['perd','Perda']].forEach(([k,n])=>{ const val=document.getElementById(`pe-sel-${k}`)?.value||'0'; relatorio+=`• ${n}: ${val}/10\n`; });
    relatorio+=`\nEscudo Predominante — [${peState.shieldCalc}]\nFecho Diagnóstico: ${escudo}\n`;
    relatorio+=peLinhaEpoca();
    const notas=document.getElementById('pe-notas-path1')?.value?.trim();
    if (notas) relatorio+=`\nNotas Clínicas:\n${notas}\n`;
  } else if (peState.path===3) {
    relatorio+=`MÉTODO: ESTRESSORES ATIVOS E GATILHOS\n${'-'.repeat(40)}\n`;
    [['1','Convívio perturbador'],['2','Ação gatilho'],['3','Sintoma'],['4','Passado'],['5','Raiz']].forEach(([n,q])=>{ const val=document.getElementById(`pe-p3-${n}`)?.value?.trim()||''; if(val)relatorio+=`• ${q}: ${val}\n`; });
    relatorio+=`\nFecho Diagnóstico: ${escudo}\n`;
    relatorio+=peLinhaEpoca();
  } else {
    relatorio+=`MÉTODO: PESQUISA SUBCONSCIENTE VISUAL\n${'-'.repeat(40)}\n`;
    peState.quadrants.forEach(q=>{
      const qData=peState.mappingData[q.val];
      if (!qData) return;
      if (qData.visitada===false) return;
      relatorio+=`\n[ ${q.val.toUpperCase()} ]\nSignificado: ${q.desc}\n\nPONTOS DETETADOS:\n`;
      let hasPoints=false;
      qData.categories.forEach(cat=>{ cat.points.forEach(p=>{ if(qData.selectedPoints.has(p.id)){hasPoints=true;relatorio+=`  — ${p.name} (${p.organ}): ${p.desc}\n`;if(p.r)relatorio+=`    > Reflexão: ${p.r}\n`;} }); });
      if (qData.lateralNotes){hasPoints=true;relatorio+=`  — Varredura Lateral: ${qData.lateralNotes.replace(/\n/g,' ')}\n`;}
      if (qData.lateralMarks&&qData.lateralMarks.length){hasPoints=true;relatorio+=`  — Leitura dos Lados: ${qData.lateralMarks.length} local(is) marcado(s) no mapa.\n`;}
      if (!hasPoints) relatorio+=`  — Nenhum ponto de retenção assinalado.\n`;
      relatorio+=`\nFECHO DESTE EIXO:\n  • Defesa: ${qData.shield}\n  • Gatilho Temporal: ${qData.epoch} (${qData.epochTime||'Sem data'})\n`;
    });
    relatorio+=`\nFECHO FINAL:\n  • Padrão Dominante: ${escudo}\n  • ${peLinhaEpoca().trim()}\n`;
  }
  peNotasLer();
  const ns=peState.notasSessao||{};
  if (ns.relato||ns.notas) {
    relatorio+=`\n\nRELATO DO PACIENTE E NOTAS CLÍNICAS (privado)\n${'-'.repeat(40)}\n`;
    if (ns.relato) relatorio+=`O que o paciente relatou:\n${ns.relato}\n`;
    if (ns.notas) relatorio+=`\nNotas clínicas:\n${ns.notas}\n`;
    const chave=(ns.relato||'')+'|'+(ns.notas||'');
    if (peState.patientId && window.anexarNotasClinicas && peState._notasAnexadas!==chave) {
      peState._notasAnexadas=chave;
      window.anexarNotasClinicas(peState.patientId,'Pesquisa Emocional',[{rotulo:'O que o paciente relatou',valor:ns.relato},{rotulo:'Notas clínicas',valor:ns.notas}]);
    }
  }
  relatorio+=`\n${'='.repeat(60)}`;
  const receita=document.getElementById('pe-receita')?.value||'';
  if (peState.path===2) { return peEmitirPaciente(relatorio, escudo, data); }
  if (peState.patientId) {
    await guardarNaFicha(peState.patientId,{ tipo:'pesquisa_emocional', titulo:`Pesquisa Emocional — ${data}`, texto:relatorio+(receita?`\n\nPLANO TERAPÊUTICO:\n${receita}`:''), dados:{escudo,path:peState.path,data} });
  }
  const el=document.getElementById('pe-step-relatorio');
  if (!el) return;
  el.innerHTML=`
    <div class="card" style="padding:20px;">
      <div style="font-size:1.1rem;font-weight:700;color:#16a34a;margin-bottom:16px;border-bottom:2px solid #dcfce7;padding-bottom:10px;">✅ Relatório Emitido e Guardado na Ficha</div>
      <pre style="background:white;border:2px solid #e2e8f0;border-radius:10px;padding:20px;white-space:pre-wrap;font-family:'Segoe UI',system-ui,sans-serif;font-size:0.88rem;line-height:1.6;color:#1e293b;overflow-x:auto;">${relatorio}</pre>
      ${receita?`<div style="background:#fffbeb;border:2px dashed #b45309;border-radius:12px;padding:20px;margin-top:20px;"><h3 style="color:#b45309;margin-bottom:16px;">Plano de Cura e Reequilíbrio</h3><pre style="white-space:pre-wrap;font-size:0.9rem;color:#92400e;line-height:1.7;">${receita}</pre></div>`:''}
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
        <button onclick="window.print()" style="background:#1e3a8a;color:white;padding:12px 24px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Imprimir / PDF</button>
        <button onclick="window.copiarTexto(document.querySelector('#pe-step-relatorio pre').textContent)" style="background:#e2e8f0;padding:12px 20px;border:none;border-radius:8px;font-weight:600;cursor:pointer;">📋 Copiar</button>
        <button onclick="window.renderPesquisaEmocional(document.getElementById('pe-step-relatorio').closest('main,#main,.main-content')||document.body)" style="background:white;border:1px solid #e2e8f0;padding:12px 20px;border-radius:8px;font-weight:600;cursor:pointer;">🔄 Nova Consulta</button>
      </div>
    </div>`;
  peIrPasso('relatorio');
}

// ─── SOLICITAR ACESSO (ecrã de termos) ───────────────────────────

async function renderSolicitarPE(main) {
  if (!main) main=document.querySelector('main,#main,.main-content')||document.body;
  let status=null;
  try { const snap=await db().doc(`modulo_requests/${tenantId()}`).get(); if(snap.exists) status=snap.data().status; } catch(_){}
  main.innerHTML=`
    <div style="max-width:640px;margin:40px auto;padding:0 16px;">
      <div style="text-align:center;margin-bottom:28px;">
        <div style="font-size:3rem;margin-bottom:12px;">🔬</div>
        <div style="font-size:1.4rem;font-weight:700;color:#1e3a8a;margin-bottom:8px;">Módulo Clínico Avançado</div>
        <p style="color:#64748b;">Este módulo é disponibilizado pelo administrador da plataforma apenas a profissionais com a formação correspondente.</p>
      </div>
      ${status==='pending'?`
        <div style="background:#fef9c3;border:1px solid #fde047;border-radius:12px;padding:24px;text-align:center;">
          <div style="font-size:1.5rem;margin-bottom:10px;">⏳</div>
          <div style="font-weight:700;color:#854d0e;font-size:1.1rem;margin-bottom:8px;">Pedido em Análise</div>
          <p style="color:#713f12;font-size:0.9rem;">O seu pedido foi recebido. Será contactado e notificado quando o acesso for ativado.</p>
        </div>`
      :status==='approved'?`
        <div style="background:#dcfce7;border:1px solid #86efac;border-radius:12px;padding:24px;text-align:center;">
          <div style="font-size:1.5rem;margin-bottom:10px;">✅</div>
          <div style="font-weight:700;color:#166534;font-size:1.1rem;margin-bottom:8px;">Acesso Aprovado</div>
          <p style="color:#14532d;font-size:0.9rem;">O seu acesso foi aprovado. Recarregue a página para ativar o módulo.</p>
        </div>`
      :`
        <div style="background:white;border:1px solid #e2e8f0;border-radius:14px;padding:28px;">
          <div style="font-weight:700;color:#1e3a8a;margin-bottom:14px;font-size:1rem;">Termos de Utilização</div>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;font-size:0.85rem;color:#334155;line-height:1.7;max-height:200px;overflow-y:auto;margin-bottom:20px;">
            <p style="margin-bottom:10px;">Ao solicitar acesso a este módulo, o utilizador confirma e compromete-se a:</p>
            <p style="margin-bottom:8px;"><strong>1.</strong> O conteúdo disponibilizado neste módulo é de uso exclusivo e pessoal do profissional que solicita o acesso. Não pode ser partilhado, copiado, redistribuído nem cedido a terceiros, total ou parcialmente, em nenhum formato.</p>
            <p style="margin-bottom:8px;"><strong>2.</strong> O acesso é intransmissível e está associado exclusivamente ao consultório/clínica identificado no pedido.</p>
            <p style="margin-bottom:8px;"><strong>3.</strong> O utilizador assume total responsabilidade pela utilização correta e ética do módulo no âmbito da sua prática clínica ou terapêutica.</p>
            <p style="margin-bottom:8px;"><strong>4.</strong> O incumprimento destes termos implica a revogação imediata do acesso, sem direito a reembolso, e pode implicar responsabilidade legal.</p>
            <p><strong>5.</strong> O módulo destina-se exclusivamente a profissionais com a formação adequada. O administrador da plataforma pode solicitar comprovativo dessa formação a qualquer momento.</p>
          </div>
          <label style="display:flex;align-items:flex-start;gap:12px;cursor:pointer;margin-bottom:22px;">
            <input type="checkbox" id="pe-aceito-termos" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;cursor:pointer;">
            <span style="font-size:0.9rem;color:#334155;line-height:1.5;">Li e aceito os Termos de Utilização. Confirmo que possuo a formação necessária para utilizar este módulo e que o utilizarei exclusivamente para a minha prática profissional.</span>
          </label>
          <button id="pe-btn-pedir" onclick="window.peEnviarPedido()" style="background:#1e3a8a;color:white;width:100%;padding:14px;border:none;border-radius:8px;font-size:1rem;font-weight:700;cursor:pointer;">Solicitar Acesso ao Módulo</button>
          <div id="pe-pedido-status" style="margin-top:12px;"></div>
        </div>`}
    </div>`;
}

async function peEnviarPedido() {
  const checkbox=document.getElementById('pe-aceito-termos');
  const statusEl=document.getElementById('pe-pedido-status');
  const btn=document.getElementById('pe-btn-pedir');
  if (!checkbox?.checked) {
    if (statusEl) statusEl.innerHTML=`<div style="background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px;color:#dc2626;font-size:0.9rem;">⚠️ É necessário ler e aceitar os Termos de Utilização.</div>`;
    return;
  }
  btn.disabled=true; btn.textContent='⏳ A enviar pedido...';
  try {
    const token=await firebase.auth().currentUser.getIdToken();
    const resp=await fetch(`${NETLIFY_BASE}/verificarModulo`,{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},
      body:JSON.stringify({tenantId:tenantId(),termosAceites:true})
    });
    const data=await resp.json();
    if (data.ok) {
      if (statusEl) statusEl.innerHTML=`<div style="background:#dcfce7;border:1px solid #86efac;border-radius:8px;padding:14px;color:#166534;font-weight:700;text-align:center;">✅ ${data.message||'Pedido enviado com sucesso!'}</div>`;
      btn.textContent='✅ Pedido Enviado';
    } else {
      if (statusEl) statusEl.innerHTML=`<div style="background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:14px;color:#dc2626;">${data.error||'Erro ao enviar pedido.'}</div>`;
      btn.disabled=false; btn.textContent='Solicitar Acesso ao Módulo';
    }
  } catch(err) {
    console.error(err);
    if (statusEl) statusEl.innerHTML=`<div style="color:#dc2626;">Erro de ligação. Tente novamente.</div>`;
    btn.disabled=false; btn.textContent='Solicitar Acesso ao Módulo';
  }
}

// ─── ADMIN: APROVAR PEDIDOS ───────────────────────────────────────

async function renderAdminPedidosPE(main) {
  if (tenantId()!=='hikari-terapias') return;
  if (!main) main=document.querySelector('main,#main,.main-content')||document.body;
  main.innerHTML=`<div style="max-width:700px;margin:0 auto;padding:0 4px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <div style="font-size:1.2rem;font-weight:700;color:#1e3a8a;">⚙️ Pedidos de Módulos Clínicos</div>
      <button onclick="window.renderPesquisaEmocional(document.querySelector('main,#main,.main-content')||document.body)" style="background:#e2e8f0;border:none;padding:8px 14px;border-radius:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">← Voltar</button>
    </div>
    <div id="pe-admin-lista" style="text-align:center;padding:20px;color:#64748b;">A carregar...</div>
  </div>`;
  await peListarPedidosAdmin();
}

async function peListarPedidosAdmin() {
  const container=document.getElementById('pe-admin-lista');
  if (!container) return;
  try {
    const token=await firebase.auth().currentUser.getIdToken();
    const resp=await fetch(`${NETLIFY_BASE}/aprovarModulo`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},body:JSON.stringify({action:'listar'})});
    const data=await resp.json();
    if (!data.ok||!data.pedidos?.length) { container.innerHTML='<div style="text-align:center;padding:30px;color:#64748b;">Nenhum pedido pendente.</div>'; return; }
    container.innerHTML='';
    data.pedidos.forEach(p=>{
      const div=document.createElement('div');
      div.style.cssText='background:white;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;';
      div.innerHTML=`
        <div>
          <div style="font-weight:700;color:#0f172a;">${p.nomeTenant}</div>
          <div style="font-size:0.82rem;color:#64748b;">Pedido em ${p.requestedAt} · Termos aceites: ${p.termosAceites?'✅ Sim':'—'}</div>
          <div style="font-size:0.78rem;color:#94a3b8;margin-top:2px;">ID: ${p.tenantId}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button onclick="window.peAprovarPedido('${p.tenantId}',this)" style="background:#16a34a;color:white;padding:10px 18px;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.85rem;">✅ Aprovar</button>
          <button onclick="window.peRejeitarPedido('${p.tenantId}',this)" style="background:#fee2e2;color:#dc2626;border:1px solid #fca5a5;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.85rem;">🚫 Rejeitar</button>
        </div>`;
      container.appendChild(div);
    });
  } catch(err) { container.innerHTML='<div style="color:#dc2626;">Erro ao carregar pedidos.</div>'; }
}

async function peAprovarPedido(targetTenantId,btn) {
  btn.disabled=true; btn.textContent='⏳...';
  const token=await firebase.auth().currentUser.getId
  Token();
  const resp=await fetch(`${NETLIFY_BASE}/aprovarModulo`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},body:JSON.stringify({action:'aprovar',targetTenantId})});
  const data=await resp.json();
  if (data.ok) { mostrarAviso('✅ Acesso aprovado!'); await peListarPedidosAdmin(); }
  else { mostrarAviso('❌ Erro: '+(data.error||'')); btn.disabled=false; btn.textContent='✅ Aprovar'; }
}

async function peRejeitarPedido(targetTenantId, btn) {
  const card = btn.closest('div[style*="background:white"]') || btn.parentElement?.parentElement;
  if (!card) return;
  const existing = card.querySelector('.pe-reject-row');
  if (existing) { existing.remove(); return; }
  const row = document.createElement('div');
  row.className = 'pe-reject-row';
  row.style.cssText = 'background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;';
  row.innerHTML = `<span style="font-size:0.88rem;color:#dc2626;font-weight:600;">Confirma a rejeição deste pedido?</span>
    <div style="display:flex;gap:8px;">
      <button class="pe-reject-yes" style="background:#dc2626;color:white;border:none;padding:8px 16px;border-radius:6px;font-size:0.82rem;font-weight:700;cursor:pointer;">Sim, rejeitar</button>
      <button onclick="this.closest('.pe-reject-row').remove()" style="background:white;border:1px solid #e2e8f0;padding:8px 14px;border-radius:6px;font-size:0.82rem;cursor:pointer;">Cancelar</button>
    </div>`;
  card.appendChild(row);
  row.querySelector('.pe-reject-yes').onclick = async () => {
    row.remove();
    btn.disabled = true; btn.textContent = '⏳...';
    try {
      const token = await firebase.auth().currentUser.getIdToken();
      const resp = await fetch(`${NETLIFY_BASE}/aprovarModulo`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ action: 'rejeitar', targetTenantId }) });
      const data = await resp.json();
      if (data.ok) { mostrarAviso('Pedido rejeitado.'); await peListarPedidosAdmin(); }
      else { mostrarAviso('❌ Erro ao rejeitar.'); btn.disabled = false; btn.textContent = '🚫 Rejeitar'; }
    } catch(e) { btn.disabled = false; btn.textContent = '🚫 Rejeitar'; }
  };
}

// ─── CONSOLIDAÇÃO DE PADRÕES (Via 2 — Pesquisa Visual) ─────────

function peConsolidarEscudosMapa() {
  const shields = Object.values(peState.mappingData)
    .map(q => q.shield)
    .filter(s => s && s !== 'Não Especificado');
  peState.shieldsDetected = [];
  if (shields.length === 0) { peState.finalShield = 'Não Especificado'; return; }
  const counts = {};
  shields.forEach(s => { counts[s] = (counts[s] || 0) + 1; });
  const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]);
  peState.shieldsDetected = sorted;
  const maxC = sorted[0][1];
  const doms = sorted.filter(([,c])=>c===maxC).map(([s])=>s);
  peState.finalShield = doms.length===1 ? doms[0] : 'Misto ('+doms.join('+')+')';
}

function peRenderEscudosMapa() {
  const el = document.getElementById('pe-escudos-resumo-mapa');
  if (!el) return;
  const detected = peState.shieldsDetected || [];
  if (detected.length === 0) { el.style.display='none'; return; }

  const descMap = {
    'Desproteção':    'A pesquisa revela tensões ligadas a injustiça, insegurança e acusação. O subconsciente regista áreas onde o paciente sente ausência de proteção ou apoio.',
    'Desvalorização': 'Os pontos mapeados apontam para memórias de inferioridade, rejeição ou incompreensão. O corpo retém um padrão de baixa estima e comparação negativa.',
    'Impotência':     'O mapa subconsciente indica retenção de eventos em que o paciente sentiu que nada do que fazia tinha efeito — paralisia ou incapacidade aprendida.',
    'Sobrevivência':  'As tensões mapeadas refletem pressão de sobrevivência — escassez, sufoco e indignação — física, emocional ou económica.',
    'Perda':          'O corpo retém padrões de separação, abandono e falta. O mapa aponta para perdas significativas, reais ou percebidas, ainda não processadas.'
  };

  const total = detected.reduce((a,[,c])=>a+c,0);
  const isMisto = detected.length > 1;
  const corBg  = isMisto ? '#fff7ed' : '#f0f9ff';
  const corBdr = isMisto ? '#fed7aa' : '#bae6fd';
  const corTit = isMisto ? '#c2410c' : '#0369a1';

  let html = `<div style="background:${corBg};border:1px solid ${corBdr};border-radius:12px;padding:18px;">
    <div style="font-weight:700;color:${corTit};font-size:1rem;margin-bottom:14px;">
      ${isMisto?'⚠️ Padrões Mistos Detectados na Pesquisa':'🎯 Padrão Subconsciente Detectado'}
    </div>`;

  detected.forEach(([shield,count],i) => {
    const pct = Math.round(count/total*100);
    const desc = descMap[shield]||'';
    const isDom = i===0;
    html+=`<div style="background:white;border:2px solid ${isDom?'#1e3a8a':'#e2e8f0'};border-radius:10px;padding:14px;margin-bottom:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div style="font-weight:700;color:#0f172a;font-size:0.95rem;">${isDom?'★ ':''}${shield}</div>
        <div style="background:${isDom?'#1e3a8a':'#e2e8f0'};color:${isDom?'white':'#64748b'};padding:3px 10px;border-radius:20px;font-size:0.78rem;font-weight:700;">${count} eixo${count>1?'s':''} · ${pct}%</div>
      </div>
      <div style="font-size:0.82rem;color:#334155;line-height:1.55;">${desc}</div>
    </div>`;
  });

  if (isMisto) {
    html+=`<div style="font-size:0.82rem;color:#92400e;margin-top:4px;padding:10px;background:#fff3cd;border-radius:8px;">Em padrões mistos o plano terapêutico é construído a partir do padrão dominante. Confirme ou ajuste a seleção abaixo.</div>`;
  }
  html+=`</div>`;
  el.innerHTML=html; el.style.display='block';
}



// ─── NOVO PACIENTE (a partir do módulo) ───────────────────────────
function peNovoPaciente(aoCriar) {
  const old = document.getElementById('pe-np-modal'); if (old) old.remove();
  const m = document.createElement('div');
  m.id = 'pe-np-modal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.65);z-index:99995;display:flex;align-items:center;justify-content:center;padding:16px;';
  const inp = 'width:100%;padding:12px;border:2px solid #bfdbfe;border-radius:10px;font-size:1rem;margin-bottom:10px;box-sizing:border-box;';
  m.innerHTML = `<div style="background:white;border-radius:14px;max-width:420px;width:100%;padding:18px;">
    <b style="color:#1e3a8a;font-size:1.05rem;">➕ Novo paciente</b>
    <div style="height:12px"></div>
    <input id="pe-np-nome" placeholder="Nome completo *" style="${inp}">
    <input id="pe-np-tel" type="tel" placeholder="Telemóvel (para WhatsApp)" style="${inp}">
    <input id="pe-np-mail" type="email" placeholder="E-mail" style="${inp}">
    <div style="display:flex;gap:8px;">
      <button id="pe-np-ok" style="flex:1;background:#1e3a8a;color:white;border:none;border-radius:10px;padding:12px;font-weight:700;cursor:pointer;">Criar e continuar</button>
      <button id="pe-np-x" style="background:#e2e8f0;border:none;border-radius:10px;padding:12px 16px;font-weight:700;cursor:pointer;">Cancelar</button>
    </div></div>`;
  document.body.appendChild(m);
  setTimeout(() => { const i = document.getElementById('pe-np-nome'); if (i) i.focus(); }, 80);
  document.getElementById('pe-np-x').onclick = () => m.remove();
  document.getElementById('pe-np-ok').onclick = async () => {
    const nome = document.getElementById('pe-np-nome').value.trim();
    const phone = document.getElementById('pe-np-tel').value.trim();
    const email = document.getElementById('pe-np-mail').value.trim();
    if (nome.length < 2) return mostrarAviso('⚠️ Escreva o nome do paciente.');
    const btn = document.getElementById('pe-np-ok'); btn.disabled = true; btn.textContent = 'A criar...';
    try {
      const u = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
      const ref = await db().collection(`tenants/${tenantId()}/patients`).add({
        fullName: nome, phone, email, active: true,
        nif: '', photoUrl: '', clinicalNotes: '', customFields: [], attachments: [],
        portalToken: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/-/g, ''),
        createdBy: u ? u.uid : '', createdAt: new Date()
      });
      try { if (typeof window.sincronizarContacto === 'function') window.sincronizarContacto(ref.id, { fullName: nome, phone, email }); } catch (_) {}
      const novo = { id: ref.id, fullName: nome, phone, email, active: true };
      if (!peState.pacientes) peState.pacientes = [];
      peState.pacientes.unshift(novo);
      m.remove();
      if (typeof aoCriar === 'function') aoCriar(ref.id, nome);
    } catch (e) {
      console.error(e);
      btn.disabled = false; btn.textContent = 'Criar e continuar';
      mostrarAviso('❌ Não foi possível criar o paciente.');
    }
  };
}
window.peNovoPaciente = peNovoPaciente;

// ─── ENVIAR QUESTIONÁRIOS (atalho na página inicial do módulo) ───────
function peListaEnvio() {
  return peListaFichas().map(f => ({ id: f.id, nome: f.titulo.replace(/^Questionário (dos |de |da |do )?/, ''), desc: f.tipo === 'pont' ? `${f.n} afirmações · soma automática do ${f.id === 'medos' ? 'medo' : 'escudo'} dominante` : `${f.n} pergunta${f.n === 1 ? '' : 's'}` }));
}

function peEnvFechar() { const m = document.getElementById('pe-env-modal'); if (m) m.remove(); }

async function peAbrirEnviarQuestionarios() {
  peEnvFechar();
  const m = document.createElement('div');
  m.id = 'pe-env-modal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:99990;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:16px;';
  m.innerHTML = `<div style="background:white;border-radius:14px;max-width:560px;width:100%;padding:18px;margin:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <b style="color:#1e3a8a;font-size:1.05rem;">📨 Enviar questionários</b>
      <button onclick="window.peEnvFechar()" style="background:#e2e8f0;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;">✖</button>
    </div>
    <div id="pe-env-corpo"></div></div>`;
  document.body.appendChild(m);
  peEnvPassoPaciente();
  if (!peState.pacientes) {
    try {
      const snap = await db().collection(`tenants/${tenantId()}/patients`).where('active','!=',false).orderBy('active').orderBy('fullName').limit(1000).get();
      peState.pacientes = [];
      snap.forEach(doc => { peState.pacientes.push({ id: doc.id, ...doc.data() }); });
    } catch (e) { console.error(e); const c = document.getElementById('pe-env-lista'); if (c) c.innerHTML = '<div style="color:#dc2626;padding:12px;">Erro ao carregar pacientes.</div>'; return; }
  }
  peEnvFiltrar();
}

function peEnvPassoPaciente() {
  const c = document.getElementById('pe-env-corpo'); if (!c) return;
  c.innerHTML = `<div style="font-weight:700;color:#334155;margin-bottom:8px;">1. Escolha o paciente</div>
    <input type="search" id="pe-env-busca" oninput="window.peEnvFiltrar()" placeholder="🔍 Nome, telefone ou e-mail..." autocomplete="off" style="width:100%;padding:12px;border:2px solid #bfdbfe;border-radius:10px;font-size:1rem;margin-bottom:10px;box-sizing:border-box;">
    <button onclick="window.peNovoPaciente((id)=>window.peEnvPassoFichas(id))" style="width:100%;background:#16a34a;color:white;border:none;border-radius:10px;padding:11px;font-weight:700;cursor:pointer;margin-bottom:10px;">➕ Paciente novo (ainda não existe)</button>
    <div id="pe-env-lista" style="display:grid;gap:8px;max-height:55vh;overflow:auto;"><div style="padding:14px;color:#64748b;text-align:center;">A carregar...</div></div>`;
  setTimeout(() => { const i = document.getElementById('pe-env-busca'); if (i) i.focus(); }, 80);
}

function peEnvFiltrar() {
  const c = document.getElementById('pe-env-lista'); if (!c || !peState.pacientes) return;
  const q = peNorm((document.getElementById('pe-env-busca') || {}).value);
  const qDig = q.replace(/\D/g, '');
  const f = !q ? peState.pacientes : peState.pacientes.filter(p => peNorm(p.fullName || p.nome).includes(q) || peNorm(p.email).includes(q) || (qDig.length >= 3 && String(p.phone || '').replace(/\D/g, '').includes(qDig)));
  if (!f.length) { c.innerHTML = '<div style="padding:14px;color:#64748b;text-align:center;">Nenhum paciente encontrado.</div>'; return; }
  c.innerHTML = '';
  f.slice(0, 50).forEach(p => {
    const d = document.createElement('div');
    d.style.cssText = 'border:1px solid #e2e8f0;border-radius:10px;padding:12px;cursor:pointer;';
    d.innerHTML = `<div style="font-weight:700;color:#0f172a;">${peEsc(p.fullName || p.nome || '—')}</div><div style="font-size:0.8rem;color:#64748b;">${peEsc(p.phone || p.email || '')}</div>`;
    d.onclick = () => peEnvPassoFichas(p.id);
    c.appendChild(d);
  });
}

function peEnvPassoFichas(patientId) {
  const p = (peState.pacientes || []).find(x => x.id === patientId); if (!p) return;
  const nome = p.fullName || p.nome || '';
  const c = document.getElementById('pe-env-corpo'); if (!c) return;
  c.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
      <span style="background:#fef3c7;color:#b45309;padding:4px 12px;border-radius:20px;font-weight:700;">${peEsc(nome)}</span>
      <button onclick="window.peEnvPassoPaciente();window.peEnvFiltrar()" style="background:none;border:none;color:#1e3a8a;text-decoration:underline;font-weight:700;cursor:pointer;">⬅ Trocar paciente</button></div>
    <div style="font-weight:700;color:#334155;margin-bottom:8px;">2. Escolha o questionário a enviar</div>
    <div style="display:grid;gap:8px;">${peListaEnvio().map(f => `<div style="border:1px solid #e2e8f0;border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <div><div style="font-weight:700;color:#1e3a8a;">${f.nome}</div><div style="font-size:0.78rem;color:#64748b;">${f.desc}</div></div>
      <button onclick="window.peEnvEnviar('${f.id}','${patientId}')" style="background:#1e3a8a;color:white;border:none;border-radius:8px;padding:9px 14px;font-weight:700;cursor:pointer;white-space:nowrap;">📤 Enviar</button></div>`).join('')}</div>
    <div style="font-size:0.78rem;color:#64748b;margin-top:10px;">Pode enviar por WhatsApp, e-mail ou área do paciente. Quando ele responder, a ficha fica guardada no processo dele.</div>`;
  peState._envPaciente = { id: patientId, nome };
}

async function peEnvEnviar(formId, patientId) {
  const p = (peState.pacientes || []).find(x => x.id === patientId); if (!p) return;
  const nome = p.fullName || p.nome || '';
  const montado = peMontarEnvio(formId);
  const titulo = montado.titulo, perguntas = montado.perguntas;
  if (!perguntas.length) return mostrarAviso('⚠️ Este questionário não tem perguntas.');
  try {
    const ref = await db().collection('public_form_responses').add(Object.assign({
      tenantId: tenantId(),
      formId: 'pe-' + formId,
      patientId,
      patientName: nome,
      criadoPorEquipa: true,
      status: 'pending_review',
      criadoEm: new Date()
    }, montado));
    peEnvFechar();
    if (typeof window.abrirEnvioFicha === 'function') window.abrirEnvioFicha({ responseId: ref.id, titulo, patientId, patientName: nome });
  } catch (e) {
    console.error(e);
    mostrarAviso('❌ Não foi possível criar o questionário. Verifique a ligação.');
  }
}


// Monta o questionário a enviar (texto simples, escalas e, nos de pontuação, a definição dos blocos para somar sozinho).
function peMontarEnvio(formId, fichas) {
  const lista0 = formId === 'medos' ? PE_MEDOS : (formId === 'escudos' ? PE_ESCUDOS_Q : null);
  const lista = lista0 ? lista0.filter(b => b.q.length) : null;
  if (lista) {
    const opcoes = formId === 'medos' ? PE_ESCALA_MEDOS : PE_ESCALA_ESCUDOS;
    const perguntas = []; const blocosSoma = [];
    lista.forEach(b => { const de = perguntas.length; b.q.forEach(q => perguntas.push({ id: 'p' + perguntas.length, label: q, tipo: 'opcao', opcoes })); blocosSoma.push({ nome: b.name, emoji: (b.emoji || PE_EMOJI_BLOCO[b.name] || ''), de, ate: perguntas.length - 1 }); });
    return { titulo: peTituloQ(formId), descricao: formId === 'medos' ? 'Indique o quanto concorda com cada afirmação. Responda depressa, com a primeira resposta que lhe surgir; não há certo nem errado. As suas respostas são confidenciais.' : 'Indique o quanto cada afirmação descreve o que sente neste momento. Não há certo nem errado. As suas respostas são confidenciais.', perguntas, blocosSoma, escalaMax: opcoes.length };
  }
  const f = fichas || peLerConfig().forms;
  return { titulo: peTituloQ(formId), descricao: 'Por favor responda às perguntas abaixo com honestidade. As suas respostas são confidenciais.',
    perguntas: (f[formId] || []).map((x, i) => { const q = { id: 'p' + i, label: x.q, tipo: x.tipo || 'texto' }; if (x.opcoes && x.opcoes.length) q.opcoes = x.opcoes; return q; }) };
}


// ─── BIBLIOTECA DE QUESTIONÁRIOS (ver, editar, mover, apagar, criar) ─────────
const PE_BASE_IDS = ['pre-consulta', 'pos-consulta', 'crianca', 'cuidador'];
const PE_ROTULOS_TAB = { 'pre-consulta':'Pré-Consulta', 'pos-consulta':'Pós-Consulta', 'crianca':'Criança', 'cuidador':'Cuidador', 'medos':'Medos', 'escudos':'Escudos' };
const peClone = (o) => JSON.parse(JSON.stringify(o));

function peQDados() { if (!window.__peQ) window.__peQ = { forms: {}, titulos: {}, custom: [] }; return window.__peQ; }
function peTituloQ(id) { const q = window.__peQ; return (q && q.titulos && q.titulos[id]) || PE_TITULOS_Q[id] || 'Questionário'; }
function peRotuloTab(id) { return PE_ROTULOS_TAB[id] || peTituloQ(id); }

function peAplicarQ(o) {
  window.__peQ = { forms: o.forms || {}, titulos: o.titulos || {}, custom: Array.isArray(o.custom) ? o.custom : [], medos: o.medos, escudos: o.escudos };
  const troca = (alvo, novo, padrao) => { const f = (Array.isArray(novo) && novo.length) ? novo : padrao; alvo.length = 0; f.forEach(b => alvo.push({ name: String(b.name || ''), emoji: String(b.emoji || ''), q: (Array.isArray(b.q) ? b.q : []).map(String) })); };
  troca(PE_MEDOS, o.medos, PE_MEDOS_PADRAO);
  troca(PE_ESCUDOS_Q, o.escudos, PE_ESCUDOS_PADRAO);
}

function peQPersistir() {
  const d = peQDados();
  try { localStorage.setItem('pe_q_' + tenantId(), JSON.stringify(d)); } catch(_) {}
  clearTimeout(window.__peQT);
  window.__peQT = setTimeout(async () => {
    try { await db().doc(`tenants/${tenantId()}`).update({ peQuestionarios: peClone(d) }); }
    catch (e) { console.warn('Questionários guardados só neste dispositivo', e); mostrarAviso('⚠️ Guardado só neste dispositivo (sem ligação).'); }
  }, 600);
}
function peQSyncPont() { const d = peQDados(); d.medos = peClone(PE_MEDOS); d.escudos = peClone(PE_ESCUDOS_Q); peQPersistir(); }

function peListaFichas() {
  const cfg = peLerConfig(); const d = window.__peQ || {};
  const ids = PE_BASE_IDS.concat(d.custom || []);
  const out = ids.map(id => ({ id, tipo: 'ficha', custom: !PE_BASE_IDS.includes(id), n: (cfg.forms[id] || []).length }));
  const cont = (l) => l.reduce((a, b) => a + b.q.length, 0);
  out.push({ id: 'medos', tipo: 'pont', n: cont(PE_MEDOS), blocos: PE_MEDOS.length }, { id: 'escudos', tipo: 'pont', n: cont(PE_ESCUDOS_Q), blocos: PE_ESCUDOS_Q.length });
  out.forEach(f => { f.titulo = peTituloQ(f.id); });
  return out;
}

let peGQ = { id: null, edQ: null, edB: null };
const PE_TIPOS_Q = { texto: 'Resposta livre', sim_nao: 'Sim / Não', escala: 'Escala 1–10', multi: 'Escolha múltipla' };
const peAttr = (t) => peEsc(t);
const peBtnS = 'background:#e2e8f0;border:none;padding:5px 9px;border-radius:6px;cursor:pointer;font-size:0.8rem;';

function peGQAbrir() {
  peGQFechar();
  const m = document.createElement('div');
  m.id = 'pe-gq-modal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:99980;overflow:auto;padding:12px;';
  m.innerHTML = '<div style="background:#f8fafc;border-radius:14px;max-width:720px;margin:0 auto;padding:16px;"><div id="pe-gq-corpo"></div></div>';
  document.body.appendChild(m);
  peGQ = { id: null, edQ: null, edB: null };
  peGQRender();
}
function peGQFechar() { const m = document.getElementById('pe-gq-modal'); if (m) m.remove(); }
function peGQRender() {
  const c = document.getElementById('pe-gq-corpo'); if (!c) return;
  const f = peGQ.id ? peListaFichas().find(x => x.id === peGQ.id) : null;
  c.innerHTML = !peGQ.id ? peGQHtmlLista() : (f && f.tipo === 'pont' ? peGQHtmlPont() : peGQHtmlFicha());
}

function peGQHtmlLista() {
  const L = peListaFichas();
  return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <b style="color:#1e3a8a;font-size:1.1rem;">📋 Os meus questionários</b>
      <button onclick="window.peGQFechar()" style="${peBtnS}">✖ Fechar</button></div>
    <div style="font-size:0.82rem;color:#64748b;margin-bottom:12px;">Abra um questionário para ver, editar, mudar a ordem, apagar ou acrescentar perguntas. As alterações guardam-se sozinhas e passam a valer no envio ao paciente e na consulta.</div>
    <div style="display:grid;gap:8px;margin-bottom:14px;">${L.map(f => `<div style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <div style="min-width:0;"><div style="font-weight:700;color:#1e3a8a;">${f.tipo === 'pont' ? '🧮' : '📝'} ${peEsc(f.titulo)}</div>
        <div style="font-size:0.78rem;color:#64748b;">${f.n} ${f.tipo === 'pont' ? 'afirmações em ' + f.blocos + ' blocos · com soma automática' : 'pergunta' + (f.n === 1 ? '' : 's')}${f.custom ? ' · criado por si' : ''}</div></div>
      <div style="display:flex;gap:6px;flex-shrink:0;"><button onclick="window.peGQEditar('${f.id}')" style="background:#1e3a8a;color:white;border:none;border-radius:8px;padding:8px 12px;font-weight:700;cursor:pointer;">✏️ Abrir</button>
      ${f.custom ? `<button onclick="window.peGQApagarQuestionario('${f.id}')" style="background:#fee2e2;color:#dc2626;border:none;border-radius:8px;padding:8px 10px;cursor:pointer;" title="Apagar questionário">🗑️</button>` : ''}</div></div>`).join('')}</div>
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;">
      <div style="font-weight:700;color:#92400e;margin-bottom:8px;">➕ Criar um questionário novo</div>
      <input id="pe-gq-novo-titulo" placeholder="Nome do questionário (ex.: Avaliação de bem-estar)" style="width:100%;padding:11px;border:1px solid #e2e8f0;border-radius:8px;font-size:1rem;box-sizing:border-box;margin-bottom:8px;">
      <button onclick="window.peGQCriar()" style="width:100%;background:#16a34a;color:white;border:none;border-radius:8px;padding:11px;font-weight:700;cursor:pointer;">Criar e começar a escrever as perguntas</button></div>`;
}

function peGQCriar() {
  const t = (document.getElementById('pe-gq-novo-titulo') || {}).value;
  const titulo = String(t || '').trim();
  if (titulo.length < 3) return mostrarAviso('⚠️ Dê um nome ao questionário.');
  const d = peQDados(); const id = 'q_' + Date.now().toString(36);
  d.custom = (d.custom || []).concat(id); d.titulos[id] = titulo; d.forms[id] = [];
  peQPersistir(); peGQ = { id, edQ: null, edB: null }; peGQRender();
}
function peGQEditar(id) { peGQ = { id, edQ: null, edB: null }; peGQRender(); window.scrollTo && document.getElementById('pe-gq-modal') && (document.getElementById('pe-gq-modal').scrollTop = 0); }
function peGQVoltar() { peGQ = { id: null, edQ: null, edB: null }; peGQRender(); }
function peGQApagarQuestionario(id) {
  if (!confirm('Apagar este questionário e todas as suas perguntas? Os já enviados e as respostas guardadas nas fichas não se perdem.')) return;
  const d = peQDados(); d.custom = (d.custom || []).filter(x => x !== id); delete d.forms[id]; delete d.titulos[id];
  peQPersistir(); peGQRender();
}
function peGQRepor(id) {
  if (!confirm('Repor este questionário como veio de origem? As suas alterações a ele perdem-se.')) return;
  const d = peQDados();
  if (id === 'medos') { PE_MEDOS.length = 0; PE_MEDOS_PADRAO.forEach(b => PE_MEDOS.push(peClone(b))); peQSyncPont(); }
  else if (id === 'escudos') { PE_ESCUDOS_Q.length = 0; PE_ESCUDOS_PADRAO.forEach(b => PE_ESCUDOS_Q.push(peClone(b))); peQSyncPont(); }
  else { d.forms[id] = peClone(PE_FICHAS[id] || []); delete d.titulos[id]; try { const cfg = peLerConfigBase(); cfg.forms[id] = peClone(PE_FICHAS[id] || []); localStorage.setItem(`pe_cfg_${tenantId()}`, JSON.stringify(cfg)); } catch(_) {} peQPersistir(); }
  peGQ.edQ = null; peGQ.edB = null; peGQRender();
}
function peGQTitulo(v) { const t = String(v || '').trim(); if (t.length < 2) return; const d = peQDados(); d.titulos[peGQ.id] = t; peQPersistir(); }

// ── fichas simples ──
function peGQLista() { const d = peQDados(); if (!Array.isArray(d.forms[peGQ.id])) d.forms[peGQ.id] = peClone(peLerConfig().forms[peGQ.id] || []); return d.forms[peGQ.id]; }
function peGQHtmlFicha() {
  const id = peGQ.id; const lista = peGQLista();
  const base = PE_BASE_IDS.includes(id);
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
      <button onclick="window.peGQVoltar()" style="${peBtnS}">⬅ Todos os questionários</button>
      <button onclick="window.peGQFechar()" style="${peBtnS}">✖ Fechar</button></div>
    <input value="${peAttr(peTituloQ(id))}" onchange="window.peGQTitulo(this.value)" style="width:100%;padding:11px;border:2px solid #bfdbfe;border-radius:10px;font-size:1.05rem;font-weight:700;color:#1e3a8a;box-sizing:border-box;margin-bottom:6px;">
    <div style="font-size:0.78rem;color:#64748b;margin-bottom:10px;">${lista.length} pergunta${lista.length === 1 ? '' : 's'}. Toque no nome acima para o mudar.</div>
    ${lista.map((it, i) => peGQLinhaQ(it, i, lista.length)).join('') || '<div style="padding:14px;text-align:center;color:#64748b;">Ainda sem perguntas. Acrescente a primeira abaixo.</div>'}
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;margin-top:10px;">
      <div style="font-weight:700;color:#92400e;margin-bottom:8px;">➕ Acrescentar pergunta</div>
      <input id="pe-gq-nq" placeholder="Escreva a pergunta" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;box-sizing:border-box;margin-bottom:8px;font-size:1rem;">
      <select id="pe-gq-nt" onchange="document.getElementById('pe-gq-no').style.display=this.value==='multi'?'block':'none'" style="width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:8px;">${Object.keys(PE_TIPOS_Q).map(k => `<option value="${k}">${PE_TIPOS_Q[k]}</option>`).join('')}</select>
      <input id="pe-gq-no" placeholder="Opções separadas por vírgula" style="display:none;width:100%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;box-sizing:border-box;margin-bottom:8px;">
      <button onclick="window.peGQAddQ()" style="width:100%;background:#16a34a;color:white;border:none;border-radius:8px;padding:11px;font-weight:700;cursor:pointer;">Acrescentar</button></div>
    ${base ? `<button onclick="window.peGQRepor('${id}')" style="width:100%;margin-top:12px;background:white;border:1px solid #cbd5e1;color:#64748b;border-radius:8px;padding:10px;cursor:pointer;">↩ Repor como veio de origem</button>` : ''}`;
}
function peGQLinhaQ(it, i, n) {
  const ed = peGQ.edQ === i; const t = it.tipo || 'texto';
  return `<div style="background:white;border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin-bottom:8px;">
    <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
      <div style="min-width:0;"><div style="font-weight:600;color:#0f172a;font-size:0.92rem;">${i + 1}. ${peEsc(it.q || '')}</div><span style="font-size:0.7rem;background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:10px;">${PE_TIPOS_Q[t] || t}</span></div>
      <div style="display:flex;gap:4px;flex-shrink:0;"><button ${i === 0 ? 'disabled' : ''} onclick="window.peGQMoverQ(${i},-1)" style="${peBtnS}">⬆</button><button ${i === n - 1 ? 'disabled' : ''} onclick="window.peGQMoverQ(${i},1)" style="${peBtnS}">⬇</button><button onclick="window.peGQEdQ(${i})" style="${peBtnS}">✏️</button><button onclick="window.peGQDelQ(${i})" style="${peBtnS}color:#dc2626;background:#fee2e2;">🗑️</button></div></div>
    ${ed ? `<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:10px;margin-top:8px;">
      <input id="pe-gq-eq" value="${peAttr(it.q || '')}" style="width:100%;padding:9px;border:1px solid #e2e8f0;border-radius:6px;box-sizing:border-box;margin-bottom:8px;font-size:1rem;">
      <select id="pe-gq-et" onchange="document.getElementById('pe-gq-eo').style.display=this.value==='multi'?'block':'none'" style="width:100%;padding:9px;border:1px solid #e2e8f0;border-radius:6px;margin-bottom:8px;">${Object.keys(PE_TIPOS_Q).map(k => `<option value="${k}" ${k === t ? 'selected' : ''}>${PE_TIPOS_Q[k]}</option>`).join('')}</select>
      <input id="pe-gq-eo" value="${peAttr((it.opcoes || []).join(', '))}" placeholder="Opções separadas por vírgula" style="display:${t === 'multi' ? 'block' : 'none'};width:100%;padding:9px;border:1px solid #e2e8f0;border-radius:6px;box-sizing:border-box;margin-bottom:8px;">
      <div style="display:flex;gap:8px;"><button onclick="window.peGQSalvarQ(${i})" style="flex:1;background:#16a34a;color:white;border:none;border-radius:6px;padding:9px;font-weight:700;cursor:pointer;">💾 Guardar</button><button onclick="window.peGQEdQ(-1)" style="${peBtnS}">Cancelar</button></div></div>` : ''}</div>`;
}
function peGQEdQ(i) { peGQ.edQ = (peGQ.edQ === i ? null : i); peGQRender(); }
function peGQMoverQ(i, d) { const l = peGQLista(); if (i + d < 0 || i + d >= l.length) return; [l[i], l[i + d]] = [l[i + d], l[i]]; peGQ.edQ = null; peQPersistir(); peGQRender(); }
function peGQDelQ(i) { if (!confirm('Apagar esta pergunta?')) return; peGQLista().splice(i, 1); peGQ.edQ = null; peQPersistir(); peGQRender(); }
function peGQSalvarQ(i) {
  const q = (document.getElementById('pe-gq-eq') || {}).value.trim(); if (!q) return mostrarAviso('⚠️ A pergunta não pode estar vazia.');
  const tipo = document.getElementById('pe-gq-et').value; const op = (document.getElementById('pe-gq-eo').value || '').split(',').map(x => x.trim()).filter(Boolean);
  peGQLista()[i] = Object.assign({ q, tipo }, tipo === 'multi' && op.length ? { opcoes: op } : {});
  peGQ.edQ = null; peQPersistir(); peGQRender();
}
function peGQAddQ() {
  const q = (document.getElementById('pe-gq-nq') || {}).value.trim(); if (!q) return mostrarAviso('⚠️ Escreva a pergunta.');
  const tipo = document.getElementById('pe-gq-nt').value; const op = (document.getElementById('pe-gq-no').value || '').split(',').map(x => x.trim()).filter(Boolean);
  if (tipo === 'multi' && op.length < 2) return mostrarAviso('⚠️ Escreva pelo menos 2 opções, separadas por vírgula.');
  peGQLista().push(Object.assign({ q, tipo }, tipo === 'multi' ? { opcoes: op } : {}));
  peQPersistir(); peGQRender();
}

// ── questionários de pontuação (medos, escudos) ──
function peGQListaPont() { return peGQ.id === 'medos' ? PE_MEDOS : PE_ESCUDOS_Q; }
function peGQHtmlPont() {
  const L = peGQListaPont(); const id = peGQ.id; const total = L.reduce((a, b) => a + b.q.length, 0);
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
      <button onclick="window.peGQVoltar()" style="${peBtnS}">⬅ Todos os questionários</button>
      <button onclick="window.peGQFechar()" style="${peBtnS}">✖ Fechar</button></div>
    <input value="${peAttr(peTituloQ(id))}" onchange="window.peGQTitulo(this.value)" style="width:100%;padding:11px;border:2px solid #bfdbfe;border-radius:10px;font-size:1.05rem;font-weight:700;color:#1e3a8a;box-sizing:border-box;margin-bottom:6px;">
    <div style="font-size:0.78rem;color:#64748b;margin-bottom:10px;">🧮 ${total} afirmações em ${L.length} blocos. A soma de cada bloco e o dominante calculam-se sozinhos (escala ${id === 'medos' ? '1 a 5' : '1 a 3'}). Os resultados já recebidos mantêm-se como foram enviados.</div>
    ${L.map((b, bi) => `<div style="background:white;border:2px solid #fecaca;border-radius:12px;padding:10px;margin-bottom:12px;">
      <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
        <input value="${peAttr(b.emoji || PE_EMOJI_BLOCO[b.name] || '')}" onchange="window.peGQBlocoCampo(${bi},'emoji',this.value)" style="width:46px;text-align:center;padding:8px;border:1px solid #e2e8f0;border-radius:8px;font-size:1.1rem;" title="Carinha do bloco">
        <input value="${peAttr(b.name)}" onchange="window.peGQBlocoCampo(${bi},'name',this.value)" style="flex:1;min-width:0;padding:9px;border:1px solid #e2e8f0;border-radius:8px;font-weight:700;color:#dc2626;font-size:0.95rem;">
        <button ${bi === 0 ? 'disabled' : ''} onclick="window.peGQMoverB(${bi},-1)" style="${peBtnS}">⬆</button><button ${bi === L.length - 1 ? 'disabled' : ''} onclick="window.peGQMoverB(${bi},1)" style="${peBtnS}">⬇</button>
        <button onclick="window.peGQDelB(${bi})" style="${peBtnS}color:#dc2626;background:#fee2e2;" title="Apagar bloco">🗑️</button></div>
      ${b.q.map((q, qi) => `<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;">
        <span style="font-size:0.75rem;color:#94a3b8;width:20px;text-align:right;">${qi + 1}.</span>
        <input value="${peAttr(q)}" onchange="window.peGQAfirm(${bi},${qi},this.value)" style="flex:1;min-width:0;padding:8px;border:1px solid #e2e8f0;border-radius:8px;font-size:0.88rem;">
        <button ${qi === 0 ? 'disabled' : ''} onclick="window.peGQMoverA(${bi},${qi},-1)" style="${peBtnS}">⬆</button><button ${qi === b.q.length - 1 ? 'disabled' : ''} onclick="window.peGQMoverA(${bi},${qi},1)" style="${peBtnS}">⬇</button>
        <button onclick="window.peGQDelA(${bi},${qi})" style="${peBtnS}color:#dc2626;background:#fee2e2;">🗑️</button></div>`).join('')}
      <div style="display:flex;gap:6px;margin-top:8px;"><input id="pe-gq-na-${bi}" placeholder="Nova afirmação neste bloco" style="flex:1;min-width:0;padding:8px;border:1px dashed #94a3b8;border-radius:8px;"><button onclick="window.peGQAddA(${bi})" style="background:#16a34a;color:white;border:none;border-radius:8px;padding:8px 12px;font-weight:700;cursor:pointer;">➕</button></div></div>`).join('')}
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;">
      <div style="font-weight:700;color:#92400e;margin-bottom:8px;">➕ Novo bloco (${id === 'medos' ? 'novo medo' : 'novo escudo'})</div>
      <div style="display:flex;gap:6px;"><input id="pe-gq-nb-e" placeholder="🙂" style="width:46px;text-align:center;padding:8px;border:1px solid #e2e8f0;border-radius:8px;"><input id="pe-gq-nb" placeholder="Nome do bloco" style="flex:1;min-width:0;padding:9px;border:1px solid #e2e8f0;border-radius:8px;"><button onclick="window.peGQAddB()" style="background:#16a34a;color:white;border:none;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;">Criar</button></div></div>
    <button onclick="window.peGQRepor('${id}')" style="width:100%;margin-top:12px;background:white;border:1px solid #cbd5e1;color:#64748b;border-radius:8px;padding:10px;cursor:pointer;">↩ Repor como veio de origem</button>`;
}
function peGQPontFim(rerender) { peQSyncPont(); if (rerender !== false) peGQRender(); }
function peGQBlocoCampo(bi, campo, v) { const b = peGQListaPont()[bi]; const t = String(v || '').trim(); if (campo === 'name' && !t) return peGQRender(); b[campo] = t; peGQPontFim(false); }
function peGQAfirm(bi, qi, v) { const t = String(v || '').trim(); if (!t) return peGQRender(); peGQListaPont()[bi].q[qi] = t; peGQPontFim(false); }
function peGQMoverA(bi, qi, d) { const q = peGQListaPont()[bi].q; if (qi + d < 0 || qi + d >= q.length) return; [q[qi], q[qi + d]] = [q[qi + d], q[qi]]; peGQPontFim(); }
function peGQDelA(bi, qi) { const b = peGQListaPont()[bi]; if (b.q.length <= 1) return mostrarAviso('⚠️ Cada bloco precisa de pelo menos uma afirmação.'); if (!confirm('Apagar esta afirmação?')) return; b.q.splice(qi, 1); peGQPontFim(); }
function peGQAddA(bi) { const i = document.getElementById('pe-gq-na-' + bi); const t = (i && i.value || '').trim(); if (!t) return mostrarAviso('⚠️ Escreva a afirmação.'); peGQListaPont()[bi].q.push(t); peGQPontFim(); }
function peGQMoverB(bi, d) { const L = peGQListaPont(); if (bi + d < 0 || bi + d >= L.length) return; [L[bi], L[bi + d]] = [L[bi + d], L[bi]]; peGQPontFim(); }
function peGQDelB(bi) { const L = peGQListaPont(); if (L.length <= 2) return mostrarAviso('⚠️ Precisa de pelo menos 2 blocos para comparar.'); if (!confirm('Apagar este bloco e todas as suas afirmações?')) return; L.splice(bi, 1); peGQPontFim(); }
function peGQAddB() { const n = (document.getElementById('pe-gq-nb') || {}).value.trim(); if (!n) return mostrarAviso('⚠️ Dê um nome ao bloco.'); const e = (document.getElementById('pe-gq-nb-e') || {}).value.trim(); peGQListaPont().push({ name: n, emoji: e, q: [] }); peGQPontFim(); }

// ─── QUESTIONÁRIOS ONLINE ─────────────────────────────────────────

function peGerarQId() {
  return 'peq_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 8);
}

const PE_TITULOS_BASE_NAO_USADO = null;
const PE_TITULOS_Q = { 'medos':'Questionário de Medos Subconscientes', 'escudos':'Questionário dos Escudos Emocionais', 'pre-consulta':'Questionário Pré-Consulta', 'pos-consulta':'Questionário Pós-Consulta', 'crianca':'Anamnese — Criança', 'cuidador':'Anamnese — Cuidador' };
const peQKey = () => `pe_lastq_${tenantId()}_${peState.patientId}_${peState.formId}`;

// Lê um questionário enviado (formato novo: public_form_responses; antigo: pe_questionarios).
async function peQLer(qId) {
  if (String(qId).indexOf('peq_') === 0) {
    const snap = await db().collection('pe_questionarios').doc(qId).get();
    if (!snap.exists) return null;
    const d = snap.data();
    const resp = {};
    Object.entries(d.respostas || {}).forEach(([k, v]) => { const i = parseInt(String(k).replace('p', '')); if (!isNaN(i)) resp[i] = String(v); });
    return { estado: d.status === 'respondido' ? 'respondido' : 'pendente', resp };
  }
  const snap = await db().collection('public_form_responses').doc(qId).get();
  if (!snap.exists) return null;
  const d = snap.data();
  const resp = {};
  (Array.isArray(d.respostas) ? d.respostas : []).forEach(a => { const m = /^p(\d+)$/.exec(String((a && a.questionId) || '')); if (m) resp[parseInt(m[1])] = String(a.value == null ? '' : a.value); });
  return { estado: d.completadoEm ? 'respondido' : 'pendente', resp, doc: d };
}

async function peGerarEnvioOnline() {
  if (!peState.patientId) return mostrarAviso('⚠️ Selecione primeiro um paciente.');
  const panel = document.getElementById('pe-link-panel');
  if (!panel) return;

  let existingQId = null;
  try { existingQId = localStorage.getItem(peQKey()); } catch(_) {}
  if (existingQId) {
    panel.style.display = 'block';
    panel.innerHTML = `<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px;text-align:center;color:#1e3a8a;">⏳ A verificar questionário anterior...</div>`;
    try {
      const q = await peQLer(existingQId);
      if (q) { peRenderLinkPanel(existingQId, `https://vindora.pt/form-publica.html?r=${existingQId}`, q.estado === 'respondido' ? 'respondido' : 'pendente'); return; }
    } catch(_) {}
    try { localStorage.removeItem(peQKey()); } catch(_) {}
  }

  const montado = peMontarEnvio(peState.formId, peState.formsDB);
  panel.style.display = 'block';
  panel.innerHTML = `<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:14px;text-align:center;"><span style="color:#1e3a8a;">⏳ A criar questionário online...</span></div>`;
  try {
    const ref = await db().collection('public_form_responses').add(Object.assign({
      tenantId: tenantId(),
      formId: 'pe-' + peState.formId,
      patientId: peState.patientId,
      patientName: peState.patientName || '',
      criadoPorEquipa: true,
      status: 'pending_review',
      criadoEm: new Date()
    }, montado));
    try { localStorage.setItem(peQKey(), ref.id); } catch(_) {}
    peRenderLinkPanel(ref.id, `https://vindora.pt/form-publica.html?r=${ref.id}`, 'pendente');
    peAbrirEnvio(ref.id);
  } catch(err) {
    console.error('Erro ao criar questionário:', err);
    panel.innerHTML = `<div style="background:#fee2e2;border:1px solid #fca5a5;border-radius:10px;padding:14px;color:#dc2626;font-weight:600;">❌ Erro ao criar questionário. Verifique a ligação e tente novamente.</div>`;
  }
}

// Janela de envio comum da app: WhatsApp, e-mail, área do paciente ou link.
function peAbrirEnvio(qId) {
  if (typeof window.abrirEnvioFicha !== 'function') return;
  window.abrirEnvioFicha({ responseId: qId, titulo: peTituloQ(peState.formId), patientId: peState.patientId, patientName: peState.patientName || '' });
}


// Mostra ao terapeuta, logo que o paciente responde, a soma por blocos e o dominante.
async function peMostrarResultadoQ(qId) {
  try {
    const q = await peQLer(qId);
    const el = document.getElementById('pe-link-resultado');
    if (!q || !el || !q.doc || !Array.isArray(q.doc.blocosSoma)) return;
    const esc = q.doc.escalaMax || 5;
    const lista = q.doc.blocosSoma.map(b => ({ name: b.nome, emoji: b.emoji || '', q: new Array(b.ate - b.de + 1).fill(0), de: b.de, ate: b.ate }));
    const vals = lista.map(b => { const v = []; for (let k = b.de; k <= b.ate; k++) v.push(parseInt(q.resp[k], 10) || 0); return v; });
    const rk = peRanking(lista, vals, esc);
    el.innerHTML = `<div style="background:white;border:1px solid #86efac;border-radius:10px;padding:12px;">${peRankingHtml(rk, 0, esc === 3 ? 'Escudo' : 'Medo')}</div>`;
  } catch (_) {}
}

function peRenderLinkPanel(qId, link, status) {
  const panel = document.getElementById('pe-link-panel');
  if (!panel) return;
  panel.style.display = 'block';
  if (status === 'respondido') {
    panel.innerHTML = `
      <div style="background:#dcfce7;border:1px solid #86efac;border-radius:10px;padding:16px;">
        <div style="font-weight:700;color:#166534;margin-bottom:6px;">✅ Questionário respondido!</div>
        <div style="font-size:0.85rem;color:#166534;margin-bottom:14px;">O paciente já respondeu e a resposta ficou guardada na ficha dele. Pode carregá-la no formulário.</div>
        <div id="pe-link-resultado" style="margin-bottom:12px;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button onclick="window.peCarregarRespostasQ('${qId}')" style="background:#16a34a;color:white;border:none;padding:10px 20px;border-radius:8px;font-size:0.85rem;font-weight:700;cursor:pointer;">📥 Carregar Respostas no Formulário</button>
          <button onclick="window.peNovoLinkQ()" style="background:#e2e8f0;border:none;padding:10px 14px;border-radius:8px;font-size:0.85rem;font-weight:600;cursor:pointer;">🔄 Criar Novo</button>
        </div>
      </div>`;
    peMostrarResultadoQ(qId);
  } else {
    panel.innerHTML = `
      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:16px;">
        <div style="font-weight:700;color:#1e3a8a;margin-bottom:6px;">📤 Questionário Online Pronto</div>
        <div style="font-size:0.83rem;color:#334155;margin-bottom:8px;">Envie ao paciente por WhatsApp, e-mail ou pela área do paciente. A resposta fica guardada sozinha na ficha dele.</div>
        <div style="background:white;border:1px solid #bfdbfe;border-radius:8px;padding:10px;font-size:0.8rem;color:#1e3a8a;word-break:break-all;margin-bottom:12px;user-select:all;">${link||''}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <button onclick="window.peAbrirEnvio('${qId}')" style="background:#1e3a8a;color:white;border:none;padding:9px 16px;border-radius:8px;font-size:0.83rem;font-weight:700;cursor:pointer;">📤 Enviar (WhatsApp, e-mail, área do paciente)</button>
          <button onclick="window.peVerificarRespostaQ('${qId}')" style="background:#e2e8f0;border:none;padding:9px 14px;border-radius:8px;font-size:0.83rem;font-weight:600;cursor:pointer;">🔄 Verificar Estado</button>
          <button onclick="window.peNovoLinkQ()" style="background:#fee2e2;border:none;padding:9px 12px;border-radius:8px;font-size:0.83rem;font-weight:600;color:#dc2626;cursor:pointer;">✕</button>
        </div>
        <div id="pe-link-status" style="font-size:0.82rem;color:#64748b;">⏳ A aguardar resposta do paciente...</div>
      </div>`;
  }
}

function peCopiarLinkQ(link) {
  if (typeof copiarTexto === 'function') { copiarTexto(link); return; }
  if (navigator.clipboard) { navigator.clipboard.writeText(link).then(() => mostrarAviso('✅ Link copiado!')).catch(() => {}); }
  else { mostrarAviso('✅ Link copiado!'); }
}

function peCompartilharWA(link) {
  const nome = peState.patientName || 'Caro/a utente';
  const msg = `Olá ${nome}! O seu terapeuta enviou um questionário para preencher antes da próxima consulta.\n\nClique aqui para responder:\n${link}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

async function peVerificarRespostaQ(qId) {
  const statusEl = document.getElementById('pe-link-status');
  if (statusEl) statusEl.textContent = '⏳ A verificar...';
  try {
    const q = await peQLer(qId);
    if (!q) { if (statusEl) statusEl.textContent = '❌ Questionário não encontrado.'; return; }
    if (q.estado === 'respondido') peRenderLinkPanel(qId, null, 'respondido');
    else if (statusEl) statusEl.textContent = '⏳ Ainda não respondido.';
  } catch(err) {
    if (statusEl) statusEl.textContent = '❌ Erro de ligação. Tente novamente.';
  }
}

async function peCarregarRespostasQ(qId) {
  try {
    const q = await peQLer(qId);
    if (!q) return mostrarAviso('❌ Questionário não encontrado.');
    if (q.estado !== 'respondido') return mostrarAviso('⚠️ Sem respostas disponíveis para carregar.');
    let count = 0;
    const esp = peState.formId === 'medos' ? [PE_MEDOS, 'pem', peCalcMedos] : (peState.formId === 'escudos' ? [PE_ESCUDOS_Q, 'pes', peCalcEscudos] : null);
    if (esp) {
      Object.entries(q.resp).forEach(([idx, val]) => {
        let n = parseInt(idx, 10);
        for (let bi = 0; bi < esp[0].length; bi++) {
          if (n < esp[0][bi].q.length) { const r = document.querySelector(`input[name="${esp[1]}_${bi}_${n}"][value="${parseInt(val, 10)}"]`); if (r) { r.checked = true; count++; } break; }
          n -= esp[0][bi].q.length;
        }
      });
      esp[2]();
    } else Object.entries(q.resp).forEach(([idx, val]) => {
      const el = document.getElementById(`pe-r-${idx}`);
      if (el) { el.value = String(val); count++; }
    });
    mostrarAviso(`✅ ${count} resposta(s) carregadas no formulário!`);
    const panel = document.getElementById('pe-link-panel');
    if (panel) panel.style.display = 'none';
    try { localStorage.removeItem(peQKey()); } catch(_) {}
  } catch(err) {
    console.error(err);
    mostrarAviso('❌ Erro ao carregar respostas. Tente novamente.');
  }
}

function peNovoLinkQ() {
  try { localStorage.removeItem(peQKey()); } catch(_) {}
  const panel = document.getElementById('pe-link-panel');
  if (panel) panel.style.display = 'none';
}

function peVerificarQExistente(formId) {
  if (!peState.patientId) return;
  const lsKey = `pe_lastq_${tenantId()}_${peState.patientId}_${formId}`;
  let qId = null;
  try { qId = localStorage.getItem(lsKey); } catch(_) {}
  if (!qId) return;
  peQLer(qId).then(q => {
    if (!q) { try { localStorage.removeItem(lsKey); } catch(_) {} return; }
    peRenderLinkPanel(qId, `https://vindora.pt/form-publica.html?r=${qId}`, q.estado === 'respondido' ? 'respondido' : 'pendente');
  }).catch(() => {});
}


// ─── FONTE DE CONHECIMENTO EM PDF (a versão de cada terapeuta, com a marca dele) ───
function peHtmlConhecimento() {
  const m = peMarca(); const B = (t) => peEsc(t == null ? '' : String(t));
  const titulo = (t) => `<h2 style="font-size:15px;color:#1e3a8a;border-bottom:2px solid #fde68a;padding-bottom:4px;margin:20px 0 8px;">${B(t)}</h2>`;
  const lista = (a) => (a && a.length) ? `<ul style="margin:4px 0 8px 18px;padding:0;">${a.map(x => `<li style="margin-bottom:2px;">${B(x)}</li>`).join('')}</ul>` : '';
  let h = `<div style="display:flex;gap:12px;align-items:center;border-bottom:3px solid #1e3a8a;padding-bottom:10px;margin-bottom:6px;">${peMarcaLogo(56)}
    <div><div style="font-size:11px;letter-spacing:2px;color:#92400e;font-weight:700;">${B((m.nome || '').toUpperCase())}</div><div style="font-size:19px;font-weight:800;color:#1e3a8a;">Fonte de conhecimento do método</div>${m.lema ? `<div style="font-size:11px;color:#64748b;">${B(m.lema)}</div>` : ''}</div></div>
    <div style="font-size:11px;color:#64748b;margin-bottom:10px;">Gerado em ${new Date().toLocaleDateString('pt-PT')}. Reflete o conhecimento tal como está editado nesta conta.</div>`;
  h += titulo('Sistemas');
  PE_CATS_ORDEM.forEach(c => { h += `<p style="margin:4px 0;"><b>${B(PE_CAT_NOME[c] || c)}.</b> ${B(peSistemaTxt(c))}</p>`; });
  const cfg = peAplicarConhecimento(JSON.parse(JSON.stringify({ categories: PE_CAT })));
  cfg.categories.forEach(cat => {
    h += titulo(PE_CAT_NOME[cat.id] || cat.name);
    cat.points.forEach(pt => {
      const extra = peExtraDe(pt.id);
      h += `<div class="pe-nobreak" style="margin-bottom:10px;page-break-inside:avoid;"><div style="font-weight:700;">${B(pt.name)}${pt.organ ? ` <span style="font-weight:400;color:#475569;">— ${B(pt.organ)}</span>` : ''}</div>
        ${pt.desc ? `<div><i>Tema:</i> ${B(pt.desc)}</div>` : ''}${pt.r ? `<div><i>Pergunta:</i> ${B(pt.r)}</div>` : ''}${lista(peExemplosDe(pt.id))}${extra ? `<div><i>Conhecimento adicional:</i> ${B(extra)}</div>` : ''}</div>`;
    });
  });
  h += titulo('Padrões (antes “Escudos”)');
  Object.keys(PE_ESCUDOS_AFINIDADES).forEach(e => {
    const t = peEscudoTxt(e) || { desc: '', ex: [] }, a = peAfinidade(e) || {};
    h += `<div class="pe-nobreak" style="margin-bottom:10px;page-break-inside:avoid;"><div style="font-weight:700;">${B(e)}</div>${t.desc ? `<div>${B(t.desc)}</div>` : ''}${lista(t.ex)}${a.libera ? `<div><i>O que liberta:</i> ${B(a.libera)}</div>` : ''}${a.afi ? `<div><i>Afirmação:</i> ${B(a.afi)}</div>` : ''}</div>`;
  });
  h += titulo('Textos do relatório e do plano');
  ['intro', 'aviso', 'dica', 'regra'].forEach(k => { const v = peTxt(k); if (v) h += `<p style="margin:4px 0;"><b>${B(k)}:</b> ${B(v)}</p>`; });
  const refl = peTxt('refl'); if (refl && refl.length) h += `<p style="margin:6px 0 0;"><b>Perguntas de reflexão:</b></p>${lista(refl)}`;
  const passos = peTxt('passos'); if (passos && passos.length) h += `<p style="margin:6px 0 0;"><b>Passos do plano:</b></p><ol style="margin:4px 0 8px 18px;padding:0;">${passos.map(x => `<li>${B(x)}</li>`).join('')}</ol>`;
  h += `<p style="margin-top:18px;font-size:10px;color:#94a3b8;">Documento de trabalho do terapeuta. Cada terapeuta é responsável pelo conteúdo que usa e deve basear-se na sua própria formação. Não substitui acompanhamento médico ou psicológico.</p>`;
  return h;
}
async function pePdfConhecimento() {
  mostrarAviso('A preparar o PDF…');
  let wrap;
  try {
    await peCarregarHtml2Pdf();
    wrap = document.createElement('div'); wrap.style.cssText = 'position:fixed;left:-10000px;top:0;';
    const host = document.createElement('div');
    host.style.cssText = 'box-sizing:border-box;width:720px;background:#fff;padding:18px;color:#0f172a;font-family:system-ui,sans-serif;font-size:12.5px;line-height:1.45;';
    host.innerHTML = peHtmlConhecimento();
    wrap.appendChild(host); document.body.appendChild(wrap);
    const nome = 'fonte-de-conhecimento-' + (peMarca().nome || 'metodo').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.pdf';
    const blob = await window.html2pdf().set({
      margin: [10, 8, 12, 8], filename: nome, image: { type:'jpeg', quality:0.9 },
      html2canvas: { scale:1.5, useCORS:true, backgroundColor:'#ffffff', windowWidth:720 },
      jsPDF: { unit:'mm', format:'a4', orientation:'portrait' },
      pagebreak: { mode:['css', 'legacy'], avoid:['li', '.pe-nobreak'] }
    }).from(host).outputPdf('blob');
    const f = new File([blob], nome, { type:'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files:[f] })) {
      try { await navigator.share({ files:[f], title:nome }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    mostrarAviso('✅ PDF pronto: ' + nome);
  } catch (e) { console.error(e); mostrarAviso('Não consegui criar o PDF. ' + (e.message || '')); }
  finally { if (wrap) wrap.remove(); }
}
window.pePdfConhecimento = pePdfConhecimento;

// ─── EXPOR TUDO NO WINDOW ──────────────────────────────────────────

window.renderPesquisaEmocional = renderPesquisaEmocional;
window.peVerificarAcesso       = peVerificarAcesso;
window.temPesquisaEmocional    = temPesquisaEmocional;
window.peIniciarConsulta       = peIniciarConsulta;
window.peAbrirNovaConsulta     = peAbrirNovaConsulta;
window.peFiltrarPacientes      = peFiltrarPacientes;
window.peEscolherPaciente      = peEscolherPaciente;
window.peIrPasso               = peIrPasso;
window.peVoltarFecho           = peVoltarFecho;
window.peMudarFicha            = peMudarFicha;
window.peToggleFormEdit        = peToggleFormEdit;
window.peCopiarFicha           = peCopiarFicha;
window.peColarRespostas        = peColarRespostas;
window.peGuardarFicha          = peGuardarFicha;
window.peCalcMedos             = peCalcMedos;
window.peCalcEscudos           = peCalcEscudos;
window.peGQAbrir = peGQAbrir;
window.peGQFechar = peGQFechar;
window.peGQEditar = peGQEditar;
window.peGQVoltar = peGQVoltar;
window.peGQCriar = peGQCriar;
window.peGQApagarQuestionario = peGQApagarQuestionario;
window.peGQRepor = peGQRepor;
window.peGQTitulo = peGQTitulo;
window.peGQEdQ = peGQEdQ;
window.peGQMoverQ = peGQMoverQ;
window.peGQDelQ = peGQDelQ;
window.peGQSalvarQ = peGQSalvarQ;
window.peGQAddQ = peGQAddQ;
window.peGQBlocoCampo = peGQBlocoCampo;
window.peGQAfirm = peGQAfirm;
window.peGQMoverA = peGQMoverA;
window.peGQDelA = peGQDelA;
window.peGQAddA = peGQAddA;
window.peGQMoverB = peGQMoverB;
window.peGQDelB = peGQDelB;
window.peGQAddB = peGQAddB;
window.peMostrarResultadoQ     = peMostrarResultadoQ;
window.peEscolherVia           = peEscolherVia;
window.peToggleQuadrante       = peToggleQuadrante;
window.peIniciarVia            = peIniciarVia;
window.peProximoQuadrante      = peProximoQuadrante;
window.peSeguinte = peSeguinte;
window.peAbrirLinks21 = peAbrirLinks21;
window.peGuardarLinks21 = peGuardarLinks21;
window.peRenderPrevia = peRenderPrevia;
window.peNovaConsultaDoHub = peNovaConsultaDoHub;
window.peIniciarTratamento = peIniciarTratamento;
window.peIniciarTratamentoAtual = peIniciarTratamentoAtual;
window.peGerarIlustradoGuiado = peGerarIlustradoGuiado;
window.peIlustradoDeDados = peGerarIlustradoHtml;
window.peGravarTratamento = peGravarTratamento;
window.peVerRegisto = peVerRegisto;
window.peVoltarAoPaciente = peVoltarAoPaciente;
window.peEnviarWhatsApp = peEnviarWhatsApp;
window.peEnviarEmail = peEnviarEmail; window.peBaixarPdf = peBaixarPdf;
window.peState_docTexto = peDocTexto;
window.peAtualizarEpocaFinal = peAtualizarEpocaFinal;
window.peCancelarMapeamento = peCancelarMapeamento;
window.peMostrarZonas = peMostrarZonas;
window.peIniciarZona = peIniciarZona;
window.peAbrirFecho = peAbrirFecho;
window.peAtualizarEpocaZona = peAtualizarEpocaZona;
window.peEscolherEscudoZona = peEscolherEscudoZona;
window.peVoltarAoMapa = peVoltarAoMapa;
window.peConcluirFecho = peConcluirFecho;
window.peToggleEditMapa        = peToggleEditMapa;
window.peNudge                 = peNudge;
window.peNudgeIniciar          = peNudgeIniciar;
window.peNudgeParar            = peNudgeParar;
window.peLimparMarcas          = peLimparMarcas;
window.peDesfazerMovimento     = peDesfazerMovimento;
window.peReporPosicoes         = peReporPosicoes;
window.peEscolherEscudoMapa    = peEscolherEscudoMapa;
window.peAtualizarEpocaLabel   = peAtualizarEpocaLabel;
window.peCalcEscudo            = peCalcEscudo;
window.peEscolherEscudoFinal   = peEscolherEscudoFinal;
window.peEmitirRelatorio       = peEmitirRelatorio;
window.renderSolicitarPE       = renderSolicitarPE;
window.peEnviarPedido          = peEnviarPedido;
window.renderAdminPedidosPE    = renderAdminPedidosPE;
window.peAprovarPedido         = peAprovarPedido;
window.peRejeitarPedido        = peRejeitarPedido;
window.peMoverQ                = peMoverQ;
window.peApagarQ               = peApagarQ;
window.peEditarQ               = peEditarQ;
window.peAdicionarQ            = peAdicionarQ;
window.peToggleColarArea       = peToggleColarArea;
window.peColarRespostasGuardar = peColarRespostasGuardar;
window.peGerarEnvioOnline      = peGerarEnvioOnline;
window.peToggleEditInline      = peToggleEditInline;
window.peConfirmarApagar       = peConfirmarApagar;
window.peApagarQConfirmado     = peApagarQConfirmado;
window.peToggleOpcoesNQ        = peToggleOpcoesNQ;
window.peGuardarNovaQ          = peGuardarNovaQ;
window.peToggleOpcoesEQ        = peToggleOpcoesEQ;
window.peGuardarEdicaoQ        = peGuardarEdicaoQ;
window.peGerarQId              = peGerarQId;
window.peRenderLinkPanel       = peRenderLinkPanel;
window.peCopiarLinkQ           = peCopiarLinkQ;
window.peCompartilharWA        = peCompartilharWA;
window.peVerificarRespostaQ    = peVerificarRespostaQ;
window.peCarregarRespostasQ    = peCarregarRespostasQ;
window.peNovoLinkQ             = peNovoLinkQ;
window.peVerificarQExistente   = peVerificarQExistente;
window.peAbrirEnvio = peAbrirEnvio;
window.peAbrirEnviarQuestionarios = peAbrirEnviarQuestionarios;
window.peEnvFechar = peEnvFechar;
window.peEnvFiltrar = peEnvFiltrar;
window.peEnvPassoPaciente = peEnvPassoPaciente;
window.peEnvEnviar = peEnvEnviar;
window.peEnvPassoFichas = peEnvPassoFichas;
window.peSelecionarZonas       = peSelecionarZonas;
window.peConsolidarEscudosMapa = peConsolidarEscudosMapa;
window.peRenderEscudosMapa     = peRenderEscudosMapa;
