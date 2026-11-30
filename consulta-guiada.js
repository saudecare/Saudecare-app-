// ═══════════════════════════════════════════════════════════════════
//  CONSULTAS GUIADAS POR PASSOS — construtor + execução
//  Tipo de método "guided": uma sequência de passos feitos com blocos
//  (pergunta, escolha com conhecimento, instrução, tratamento, notas).
//  Não toca nos métodos antigos (lista livre / mapeamento por zonas).
// ═══════════════════════════════════════════════════════════════════
import { rbFragmento, rbPreVisualizar, rbModeloPessoal } from './relatorio-bonito.js?v=2026-11-26-1';

const iconeUri = (o) => (typeof o.icone === 'number' && window.CG_IMG && window.CG_IMG.icones[o.icone]) ? window.CG_IMG.uri(window.CG_IMG.icones[o.icone]) : '';
const esc = (t) => (window.escapeHtml ? window.escapeHtml(String(t == null ? '' : t)) : String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
const aviso = (m, e) => { if (window.toast) window.toast(m, !!e); };

const CG_TIPOS = {
  pergunta:  { icone: '❓', nome: 'Pergunta',                    desc: 'Resposta em texto, escolha, escala 0–10 ou sim/não.' },
  mapa:      { icone: '🧍', nome: 'Mapa do corpo ou imagem com pontos', desc: 'Corpo (frente/costas), os 7 chakras ou a sua imagem: toque para pôr pontos e dê-lhes nomes e conhecimento.' },
  escolha:   { icone: '🔘', nome: 'Escolha com conhecimento',    desc: 'Botões com o nome que quiser; cada um com tema, pergunta, exemplos e texto extra.' },
  tratpontos:{ icone: '🎯', nome: 'Tratamento dos pontos encontrados', desc: 'Junta sozinho o "o que fazer" e as afirmações de cada ponto ou opção marcados nos passos anteriores — para a sessão, o relatório e o plano.' },
  instrucao: { icone: '📌', nome: 'Instrução ou imagem',         desc: 'Texto e imagem para o terapeuta (ou para o plano do paciente).' },
  tratamento:{ icone: '🌿', nome: 'Tratamento passo a passo',    desc: 'Lista de passos para fazer na sessão ou em casa, com temporizador opcional.' },
  notas:     { icone: '📝', nome: 'Notas e relato do paciente',  desc: 'Espaço livre para o que o paciente relata e para as suas notas clínicas. Por defeito ficam privadas e vão para as Notas clínicas da ficha.' }
};

let CG = { steps: [], aberto: null };
const uid = () => 's' + Math.random().toString(36).slice(2, 9);

function passoNovo(tipo) {
  const b = { id: uid(), type: tipo, title: '', help: '' };
  if (tipo === 'pergunta') return { ...b, title: 'Nova pergunta', qtype: 'text', options: [], noRelatorio: true };
  if (tipo === 'escolha') return { ...b, title: 'Nova escolha', multi: true, options: [{ id: uid(), label: 'Opção 1', tema: '', pergunta: '', exemplos: [], extra: '' }], noRelatorio: true };
  if (tipo === 'mapa') return { ...b, title: 'Mapa do corpo', fundo: 'corpoFrente', imagem: '', points: [], multi: true, noRelatorio: true, noPlano: true };
  if (tipo === 'tratpontos') return { ...b, title: 'Tratamento dos pontos encontrados', segundos: 60, noRelatorio: false, noPlano: true };
  if (tipo === 'instrucao') return { ...b, title: 'Instrução', texto: '', imagem: '', noPlano: false };
  if (tipo === 'tratamento') return { ...b, title: 'Tratamento', passos: [], segundos: 0, noPlano: true };
  return { ...b, title: 'Notas clínicas (privadas)', noRelatorio: false };
}

const CHAKRAS_TXT = [
  { tema: 'Ligação ao sentido da vida, à espiritualidade e ao propósito.', pergunta: 'Sentes que a tua vida tem direção e sentido?', exemplos: ['Perda de sentido depois de um luto, divórcio ou despedimento', 'Deixar de acreditar em algo em que se confiava muito'], extra: 'Associado ao topo da cabeça e à cor violeta.' },
  { tema: 'Intuição, clareza mental e imaginação.', pergunta: 'Confias no que a tua intuição te diz?', exemplos: ['Ignorar durante muito tempo o que se sentia ser verdade', 'Excesso de pensamento que não deixa ver com clareza'], extra: 'Associado à zona entre as sobrancelhas e à cor índigo.' },
  { tema: 'Expressão, comunicação e verdade pessoal.', pergunta: 'O que ficou por dizer e já pesa em ti?', exemplos: ['Calar uma injustiça no trabalho ou em família', 'Ter sido proibido/a de dar opinião desde criança'], extra: 'Associado ao pescoço e à cor azul.' },
  { tema: 'Amor, mágoa, perdão e relações próximas.', pergunta: 'Quem ou o quê ainda tens por perdoar, incluindo a ti próprio/a?', exemplos: ['Uma traição ou separação que ainda dói', 'Sentir-se rejeitado/a por alguém muito próximo'], extra: 'Associado ao centro do peito e à cor verde.' },
  { tema: 'Poder pessoal, autoestima e vontade.', pergunta: 'Onde sentes que cedes o teu poder aos outros?', exemplos: ['Ter de agradar para ser aceite', 'Perder o controlo de uma situação importante'], extra: 'Associado à boca do estômago e à cor amarela.' },
  { tema: 'Emoções, prazer, criatividade e relações íntimas.', pergunta: 'Permites-te sentir prazer e criar sem culpa?', exemplos: ['Reprimir emoções para não incomodar', 'Dificuldade em sentir prazer nas pequenas coisas'], extra: 'Associado ao baixo-ventre e à cor laranja.' },
  { tema: 'Segurança, estabilidade e pertença.', pergunta: 'Sentes-te seguro/a e apoiado/a na tua vida?', exemplos: ['Insegurança financeira ou de habitação', 'Falta de apoio familiar na infância'], extra: 'Associado à base da coluna e à cor vermelha.' }
];
function pontosChakras() {
  const M = (window.CG_IMG && window.CG_IMG.chakrasMeta) || [];
  return M.map((m, i) => ({ id: uid(), label: `${i + 1}. ${m.nome} (${m.sans})`, x: 50, y: Math.round((m.y / 440) * 1000) / 10, cor: m.cor, icone: i, ...CHAKRAS_TXT[i] }));
}
const MODELO_SIMPLES = () => ([
  { ...passoNovo('pergunta'), title: 'Qual é o motivo da consulta?', qtype: 'text' },
  { ...passoNovo('pergunta'), title: 'Intensidade do desconforto agora (0 a 10)', qtype: 'scale' },
  { ...passoNovo('escolha'), title: 'Áreas a trabalhar hoje', multi: true, options: [
      { id: uid(), label: 'Cabeça e pescoço', tema: 'Pensamentos e tensão acumulada.', pergunta: 'O que te tem ocupado a cabeça?', exemplos: ['Preocupações com o trabalho', 'Dificuldade em desligar'], extra: '' },
      { id: uid(), label: 'Peito e coração', tema: 'Emoções e relações.', pergunta: 'O que te pesa no coração?', exemplos: ['Uma despedida ou perda recente'], extra: '' },
      { id: uid(), label: 'Barriga e costas', tema: 'Segurança, controlo e esforço.', pergunta: 'Onde sentes que carregas demasiado?', exemplos: ['Responsabilidades que não são tuas'], extra: '' } ] },
  { ...passoNovo('tratamento'), title: 'Exercício para fazer em casa', passos: ['Senta-te com conforto e respira fundo 3 vezes.', 'Coloca a mão na zona que trabalhámos e respira devagar durante 2 minutos.', 'Bebe um copo de água no fim.'], segundos: 120 },
  { ...passoNovo('notas'), title: 'O que o paciente relatou', noRelatorio: false },
  { ...passoNovo('notas'), title: 'Notas clínicas (privadas)', noRelatorio: false }
]);

// Modelo base: pesquisa por pontos no corpo → tratamento dos pontos encontrados → plano em casa.
// É só um ponto de partida: nomes, textos, pontos, imagens e passos mudam-se à vontade.
const MODELO_PESQUISA_CORPO = () => {
  const pt = (label, x, y, tema, pergunta, exemplos, tratamento, afirmacao) => ({ id: uid(), label, x, y, cor: '#dc2626', tema, pergunta, exemplos, extra: '', tratamento, afirmacao });
  const maos = ['Coloque as mãos suavemente sobre a zona.', 'Respire fundo e devagar durante cerca de 1 minuto.'];
  return [
    { ...passoNovo('pergunta'), title: 'Motivo da consulta', qtype: 'text', help: 'O que traz a pessoa hoje, nas palavras dela.' },
    { ...passoNovo('pergunta'), title: 'Como se sente hoje? (0 a 10)', qtype: 'scale' },
    { ...passoNovo('mapa'), title: 'Pesquisa — frente do corpo', fundo: 'corpoFrente', help: 'Toque nos pontos que encontrou. Pode mudar, apagar ou acrescentar pontos no editor.', points: [
      pt('Cabeça', 50, 8, 'Pensamentos, preocupações e tensão mental.', 'O que lhe tem ocupado a cabeça?', ['Preocupações com o trabalho', 'Dificuldade em desligar à noite'], maos, 'Estou calmo/a e em segurança.'),
      pt('Garganta e pescoço', 50, 16, 'Expressão e comunicação.', 'O que ficou por dizer?', ['Calar-se para evitar conflitos'], maos, 'Posso exprimir o que sinto.'),
      pt('Peito', 50, 28, 'Emoções e relações próximas.', 'O que lhe pesa no coração?', ['Uma perda ou despedida recente'], maos, 'Estou aberto/a a receber e a dar carinho.'),
      pt('Barriga', 50, 42, 'Segurança, controlo e esforço.', 'Onde sente que carrega demasiado?', ['Responsabilidades que não são suas'], maos, 'Confio em mim e na minha capacidade.')
    ] },
    { ...passoNovo('mapa'), title: 'Pesquisa — costas', fundo: 'corpoCostas', points: [
      pt('Zona cervical', 50, 16, 'Tensão acumulada e sobrecarga.', 'Que peso sente nos ombros?', ['Excesso de trabalho'], maos, 'Largo o que não é meu.'),
      pt('Meio das costas', 50, 30, 'Apoio e suporte.', 'Sente-se apoiado/a?', ['Falta de apoio em casa ou no trabalho'], maos, 'Tenho apoio à minha volta.'),
      pt('Zona lombar', 50, 44, 'Estabilidade e segurança.', 'O que lhe tira a segurança?', ['Instabilidade financeira ou de casa'], maos, 'Estou firme e seguro/a.')
    ] },
    { ...passoNovo('tratpontos'), title: 'Tratamento dos pontos encontrados', segundos: 60, help: 'Mostra, ponto a ponto, o que fazer. Edite "O que fazer" e "Afirmação" em cada ponto, nos passos acima.' },
    { ...passoNovo('instrucao'), title: 'Exercício para fazer em casa', texto: 'Uma vez por dia, sente-se com conforto, respire fundo 3 vezes e repita em voz baixa as afirmações dos pontos trabalhados.', noPlano: true },
    { ...passoNovo('notas'), title: 'O que o paciente relatou', noRelatorio: false },
  { ...passoNovo('notas'), title: 'Notas clínicas (privadas)', noRelatorio: false }
  ];
};


// Modelo base completo e em branco, para qualquer terapia ou profissão: o profissional preenche com o seu próprio
// conhecimento (o que cada zona significa, técnicas/programas a aplicar e o que fazer).
const MODELO_FREQUENCIA = () => {
  const ph = 'Escreva aqui o que este ponto significa no seu método.';
  const ptz = (label, x, y) => ({ id: uid(), label, x, y, cor: '#2563eb', tema: ph, pergunta: 'Que pergunta faz ao cliente sobre esta zona?', exemplos: [], extra: '', tratamento: [], afirmacao: '' });
  const prog = (label) => ({ id: uid(), label, tema: 'Para que serve e o que significa.', pergunta: '', exemplos: [], extra: '', tratamento: ['Técnica ou programa: ___', 'Duração: ___ minutos', 'Onde ou como aplicar: ___'], afirmacao: '' });
  return [
    { ...passoNovo('pergunta'), title: 'Motivo da consulta', qtype: 'text', help: 'O que traz a pessoa hoje, nas palavras dela.' },
    { ...passoNovo('pergunta'), title: 'Como se sente hoje? (0 a 10)', qtype: 'scale' },
    { ...passoNovo('pergunta'), title: 'Contraindicações a confirmar antes de começar', qtype: 'multi', options: ['Pacemaker ou dispositivo eletrónico implantado', 'Gravidez', 'Epilepsia', 'Nenhuma das anteriores'], help: 'Edite a lista conforme o seu protocolo de segurança.', noRelatorio: true },
    { ...passoNovo('pergunta'), title: 'Medição inicial (opcional)', qtype: 'number', unidade: '', help: 'Escolha a unidade ao editar (kg, min, graus, mmHg…). Qualquer valor que queira acompanhar de sessão para sessão.', noRelatorio: true },
    { ...passoNovo('mapa'), title: 'Zonas e sistemas avaliados', fundo: 'corpoFrente', help: 'Toque nas zonas com alteração. Acrescente, mude de nome ou apague pontos; escolha outra imagem de fundo (órgãos, glândulas, esqueleto…).', points: [ptz('Cabeça', 50, 8), ptz('Garganta', 50, 17), ptz('Tórax', 50, 28), ptz('Abdómen superior', 50, 38), ptz('Abdómen inferior', 50, 48)] },
    { ...passoNovo('escolha'), title: 'Técnicas ou programas a aplicar', multi: true, help: 'Cada opção leva o seu texto: o que significa e como aplicar.', options: [prog('Técnica 1 (mude o nome)'), prog('Técnica 2 (mude o nome)')] },
    { ...passoNovo('tratpontos'), title: 'Aplicação das técnicas e zonas', segundos: 300, help: 'Mostra, passo a passo, o que aplicar em cada zona e técnica marcadas.' },
    { ...passoNovo('pergunta'), title: 'Medição final (opcional)', qtype: 'number', unidade: '', noRelatorio: true },
    { ...passoNovo('instrucao'), title: 'Recomendações para casa', texto: 'Beber água ao longo do dia.\nDescansar e evitar esforços intensos nas próximas horas.\nRegistar como se sente nos próximos dias.', imagem: '', noPlano: false },
    { ...passoNovo('notas'), title: 'O que o paciente relatou', noRelatorio: false },
  { ...passoNovo('notas'), title: 'Notas clínicas (privadas)', noRelatorio: false }
  ];
};


// ─── Modelos por área (pontos de partida editáveis; o conteúdo é genérico e o profissional ajusta ao seu método) ───
const _pt = (label, x, y, tema, pergunta, tratamento, cor) => ({ id: uid(), label, x, y, cor: cor || '#dc2626', tema, pergunta, exemplos: [], extra: '', tratamento: tratamento || [], afirmacao: '' });
const _op = (label, tema, tratamento) => ({ id: uid(), label, tema: tema || '', pergunta: '', exemplos: [], extra: '', tratamento: tratamento || [], afirmacao: '' });

const MODELO_REFLEXOLOGIA = () => {
  const zonas = [
    ['Cabeça e cérebro', 108, 100, 'Zona do dedo grande.', 'Dores de cabeça, tensão mental?'],
    ['Seios nasais', 70, 100, 'Pontas dos outros dedos.', 'Congestão ou pressão na face?'],
    ['Olhos e ouvidos', 80, 135, 'Base dos dedos.', 'Cansaço visual ou zumbidos?'],
    ['Pescoço e garganta', 106, 138, 'Base do dedo grande.', 'Tensão no pescoço?'],
    ['Ombros', 62, 172, 'Zona externa, junto aos dedos.', 'Sobrecarga nos ombros?'],
    ['Pulmões e peito', 88, 178, 'Almofada do pé.', 'Respiração curta ou aperto?'],
    ['Estômago', 100, 215, 'Zona interna, a meio.', 'Digestão pesada?'],
    ['Rins', 90, 248, 'Centro do pé.', 'Retenção de líquidos?'],
    ['Intestinos', 85, 292, 'Parte baixa do arco.', 'Trânsito intestinal regular?'],
    ['Bexiga', 108, 312, 'Borda interna, junto ao calcanhar.', 'Desconforto urinário?'],
    ['Coluna', 114, 235, 'Borda interna do pé.', 'Dor ou rigidez nas costas?'],
    ['Nervo ciático', 78, 352, 'Centro do calcanhar.', 'Dor que desce pela perna?']
  ];
  const pts = [];
  zonas.forEach(z => { pts.push(_pt(z[0] + ' (E)', z[1], z[2], z[3], z[4], ['Pressão suave e circular durante 30 a 60 segundos.', 'Observe a sensibilidade.'], '#dc2626')); });
  zonas.forEach(z => { pts.push(_pt(z[0] + ' (D)', 300 - z[1], z[2], z[3], z[4], ['Pressão suave e circular durante 30 a 60 segundos.', 'Observe a sensibilidade.'], '#2563eb')); });
  pts.forEach(p => { p.x = Math.round(p.x / 3 * 10) / 10; p.y = Math.round(p.y / 4 * 10) / 10; });
  pts.push(_pt('Coração (E)', 24, 50, 'Só no pé esquerdo.', '', ['Pressão muito suave.'], '#dc2626'));
  pts.push(_pt('Fígado (D)', 76, 51, 'Só no pé direito.', '', ['Pressão suave e sustentada.'], '#2563eb'));
  return [
    { ...passoNovo('pergunta'), title: 'Motivo da sessão', qtype: 'text' },
    { ...passoNovo('pergunta'), title: 'Como se sente hoje? (0 a 10)', qtype: 'scale' },
    { ...passoNovo('pergunta'), title: 'Contraindicações a confirmar', qtype: 'multi', options: ['Gravidez', 'Trombose ou má circulação nos pés', 'Feridas, infeções ou micoses nos pés', 'Diabetes com perda de sensibilidade', 'Nenhuma das anteriores'], help: 'Edite a lista conforme a sua formação.' },
    { ...passoNovo('mapa'), title: 'Zonas sensíveis nas plantas dos pés', fundo: 'plantaPes', multi: true, help: 'Toque nas zonas em que encontrou sensibilidade, tensão ou textura diferente. Pode mudar os nomes e mover os pontos.', points: pts },
    { ...passoNovo('tratpontos'), title: 'Trabalho nas zonas encontradas', segundos: 60 },
    { ...passoNovo('instrucao'), title: 'Cuidados depois da sessão', texto: 'Beber água ao longo do dia.\nDescansar e evitar esforços intensos nas próximas horas.\nRegistar como se sente nos próximos dias.', noPlano: false },
    { ...passoNovo('notas'), title: 'O que o paciente relatou', noRelatorio: false },
  { ...passoNovo('notas'), title: 'Notas clínicas (privadas)', noRelatorio: false }
  ];
};

const MODELO_AROMATERAPIA = () => ([
  { ...passoNovo('pergunta'), title: 'O que procura com a aromaterapia?', qtype: 'text' },
  { ...passoNovo('pergunta'), title: 'Como se sente hoje? (0 a 10)', qtype: 'scale' },
  { ...passoNovo('pergunta'), title: 'Contraindicações e alergias a confirmar', qtype: 'multi', options: ['Gravidez ou amamentação', 'Epilepsia', 'Asma ou alergias respiratórias', 'Pele muito sensível ou alergias a óleos/perfumes', 'Hipertensão', 'Crianças pequenas ou animais em casa', 'Nenhuma das anteriores'], help: 'Edite conforme a sua formação. Alguns óleos exigem cuidados especiais nestes casos.' },
  { ...passoNovo('escolha'), title: 'Intenção da sessão', multi: true, help: 'Escolha o que a pessoa procura. Cada opção pode ter o seu texto.', options: [
    _op('Relaxar e reduzir o stress', 'Ambiente calmo e respiração lenta.', ['Difusão ou massagem suave', 'Sessão em ambiente tranquilo']),
    _op('Dormir e descansar melhor', 'Rotina de preparação para o sono.', ['Difusão 30 minutos antes de deitar', 'Evitar ecrãs na última hora']),
    _op('Energia e concentração', 'Estimular de manhã ou antes de tarefas.', ['Difusão durante o trabalho']),
    _op('Tensão muscular', 'Massagem localizada.', ['Massagem suave na zona', 'Compressa morna depois']),
    _op('Conforto respiratório', 'Inalação suave.', ['Inalação ou difusão curta'])
  ] },
  { ...passoNovo('escolha'), title: 'Óleos essenciais escolhidos', multi: true, help: 'Escreva em cada óleo a diluição e o modo de uso que usa. Confirme sempre as contraindicações de cada óleo.', options: [
    _op('Lavanda', 'Calmante e equilibrante.', ['Diluição: ___ %', 'Modo de uso: ___']),
    _op('Laranja-doce', 'Aroma fresco e acolhedor.', ['Diluição: ___ %', 'Modo de uso: ___']),
    _op('Camomila-romana', 'Suave e reconfortante.', ['Diluição: ___ %', 'Modo de uso: ___']),
    _op('Hortelã-pimenta', 'Fresco e estimulante.', ['Diluição: ___ %', 'Modo de uso: ___']),
    _op('Eucalipto', 'Fresco e desobstruente.', ['Diluição: ___ %', 'Modo de uso: ___']),
    _op('Outro óleo (mude o nome)', '', ['Diluição: ___ %', 'Modo de uso: ___'])
  ] },
  { ...passoNovo('tratpontos'), title: 'Receita da mistura', segundos: 0, help: 'Mostra cada óleo escolhido com a diluição e o modo de uso.' },
  { ...passoNovo('instrucao'), title: 'Cuidados de segurança', texto: 'Não aplicar óleos essenciais puros na pele.\nEvitar contacto com olhos e mucosas.\nGuardar longe do alcance de crianças e animais.\nSuspender o uso se aparecer irritação e falar com o terapeuta.', noPlano: false },
  { ...passoNovo('notas'), title: 'O que o paciente relatou', noRelatorio: false },
  { ...passoNovo('notas'), title: 'Notas clínicas (privadas)', noRelatorio: false }
]);

const MODELO_RADIESTESIA = () => {
  const ptsSemi = [];
  for (let i = 0; i <= 10; i++) { const th = Math.PI * (1 - i / 10); const x = 160 + 115 * Math.cos(th), y = 170 - 115 * Math.sin(th); ptsSemi.push(_pt((i * 10) + '%', Math.round(x / 3.2 * 10) / 10, Math.round(y / 1.9 * 10) / 10, '', '', [], '#2563eb')); }
  const ptsRoda = [];
  for (let k = 0; k < 12; k++) { const a = (-75 + 30 * k) * Math.PI / 180; ptsRoda.push(_pt('Setor ' + (k + 1) + ' (mude o nome)', Math.round((150 + 85 * Math.cos(a)) / 3 * 10) / 10, Math.round((150 + 85 * Math.sin(a)) / 3 * 10) / 10, 'Escreva o que este setor significa no seu método.', 'Que pergunta faz?', ['Como trabalhar este setor: ___'], '#7c3aed')); }
  return [
    { ...passoNovo('pergunta'), title: 'Qual é a questão ou o tema da pesquisa?', qtype: 'text' },
    { ...passoNovo('mapa'), title: 'Gráfico de percentagem', fundo: 'semicirculo', multi: false, help: 'Toque no valor indicado pelo pêndulo. Pode renomear os pontos (ex.: níveis, intensidades) ou usar a sua própria imagem de gráfico.', points: ptsSemi },
    { ...passoNovo('mapa'), title: 'Roda de setores', fundo: 'rodaRadiestesia', multi: true, help: 'Toque nos setores assinalados. Mude os nomes para os que usa (áreas da vida, órgãos, causas…).', points: ptsRoda },
    { ...passoNovo('tratpontos'), title: 'Trabalho nos setores encontrados', segundos: 120 },
    { ...passoNovo('instrucao'), title: 'Recomendações para casa', texto: 'Beber água ao longo do dia.\nDescansar.\nRegistar como se sente nos próximos dias.', noPlano: false },
    { ...passoNovo('notas'), title: 'O que o paciente relatou', noRelatorio: false },
  { ...passoNovo('notas'), title: 'Notas clínicas (privadas)', noRelatorio: false }
  ];
};
const MODELOS_AREA = {
  reflexologia: ['Reflexologia podal', MODELO_REFLEXOLOGIA],
  aromaterapia: ['Aromaterapia', MODELO_AROMATERAPIA],
  radiestesia: ['Radiestesia / radiónica (gráficos)', MODELO_RADIESTESIA]
};
window.cgModeloArea = async (chave) => {
  const m = MODELOS_AREA[chave]; if (!m) return;
  if (CG.steps.length && !(window.confirmar ? await window.confirmar('Isto substitui os passos que já tem nesta consulta. Continuar?') : false)) return;
  CG.steps = m[1](); CG.aberto = null;
  const nome = document.getElementById('protoName'); if (nome && !nome.value.trim()) nome.value = m[0];
  cgRefresh();
};
const botoesModelosArea = () => Object.entries(MODELOS_AREA).map(([k, m]) => `<button class="ghost" style="text-align:left;" onclick="cgModeloArea('${k}')">✨ ${m[0]}</button>`).join('');

// Itens (pontos ou opções) marcados nos passos anteriores ao passo número `ate`.
function itensEncontrados(proto, resp, ate) {
  const lista = [];
  (proto.steps || []).forEach((st, i) => {
    if (ate != null && i >= ate) return;
    if (st.type !== 'mapa' && st.type !== 'escolha') return;
    selecionados(st, (resp || {})[st.id] || {}).forEach(o => lista.push({ ...o, _passo: st.title }));
  });
  return lista;
}
const linkSeguro = (u) => /^https?:\/\//i.test(String(u || '').trim());
const temTrat = (o) => (o.tratamento || []).length || o.afirmacao || linkSeguro(o.link);
const textoTrat = (o, seg) => `• ${o.label}` + ((o.tratamento || []).length ? '\n' + o.tratamento.map((x, i) => `   ${i + 1}. ${x}`).join('\n') : '') + (o.afirmacao ? `\n   Afirmação: "${o.afirmacao}"` : '') + (seg > 0 ? `\n   (cerca de ${fmtT(seg)})` : '');

// ─── Rascunho (usado pelos ganchos da app) ───
window.cgNovoRascunho = () => { CG = { steps: [], aberto: null }; };
window.cgCarregarRascunho = (p) => { CG = { steps: JSON.parse(JSON.stringify((p && p.steps) || [])), aberto: null }; };
window.cgLerRascunho = () => JSON.parse(JSON.stringify(CG.steps));
window.cgValidar = () => {
  if (!CG.steps.length) return 'Adicione pelo menos um passo.';
  for (const [ix, s] of CG.steps.entries()) {
    if (!String(s.title || '').trim()) return 'Há um passo sem título.';
    if (s.type === 'tratpontos' && !CG.steps.slice(0, ix).some(x => x.type === 'mapa' || x.type === 'escolha')) return `O passo "${s.title}" precisa de um mapa ou de uma escolha antes dele (é daí que vêm os pontos).`;
    if (s.type === 'escolha' && !(s.options || []).some(o => String(o.label || '').trim())) return `O passo "${s.title}" precisa de pelo menos uma opção com nome.`;
    if (s.type === 'mapa' && !(s.points || []).length) return `O passo "${s.title}" precisa de pelo menos um ponto no mapa.`;
    if (s.type === 'mapa' && s.fundo === 'custom' && !s.imagem) return `O passo "${s.title}" precisa da sua imagem.`;
  }
  return '';
};

// ─── Construtor ───
function linhas(v) { return String(v || '').split('\n').map(x => x.trim()).filter(Boolean); }
const campo = (rot, html) => `<label style="margin-top:8px;">${rot}</label>${html}`;

function fundoUri(s) {
  const I = window.CG_IMG || {};
  if (s.fundo === 'custom') return s.imagem || '';
  const svg = I[s.fundo] || I.corpoFrente;
  return svg ? I.uri(svg) : '';
}
// Mapa com pontos. modo: 'edit' (arrastar/adicionar), 'run' (tocar para marcar), 'doc' (só ver)
function mapaHtml(s, modo, sel, destaque) {
  const selSet = new Set(sel || []);
  const dots = (s.points || []).map((p, n) => {
    const on = selSet.has(p.id), edit = modo === 'edit';
    const cor = p.cor || '#dc2626';
    const tam = modo === 'doc' ? (on ? 20 : 16) : (on || destaque === p.id ? 28 : 24);
    const estilo = `position:absolute;left:${p.x}%;top:${p.y}%;width:${tam}px;height:${tam}px;margin:${-tam / 2}px 0 0 ${-tam / 2}px;border-radius:50%;background:${cor};` +
      `opacity:${modo === 'edit' || on ? 1 : 0.4};border:${on ? '3px solid #0f172a' : (destaque === p.id ? '3px solid #0f172a' : '2px solid #fff')};box-shadow:0 0 ${on ? 8 : 3}px ${on ? cor : 'rgba(0,0,0,.35)'};` +
      `color:#fff;font:700 ${modo === 'doc' ? 10 : 11}px/1 Arial,sans-serif;display:flex;align-items:center;justify-content:center;box-sizing:border-box;touch-action:none;${modo === 'doc' ? '' : 'cursor:pointer;'}`;
    const ev = edit ? `data-pid="${p.id}" onpointerdown="cgDotDown(event,'${s.id}','${p.id}')"` : modo === 'run' ? `onclick="cgEscolher('${s.id}','${p.id}')"` : '';
    return `<div ${ev} style="${estilo}">${n + 1}</div>`;
  }).join('');
  const uri = fundoUri(s);
  return `<div class="cgMapa" data-sid="${s.id}" style="position:relative;display:block;width:100%;max-width:${s.fundo === 'custom' ? (modo === 'doc' ? 230 : 300) : (['plantaPes', 'maos', 'rodaRadiestesia', 'semicirculo', 'quadroBranco'].includes(s.fundo) ? (modo === 'doc' ? 260 : 340) : (modo === 'doc' ? 150 : 220))}px;margin:8px auto;line-height:0;${modo === 'edit' ? 'touch-action:none;' : ''}">
    ${uri ? `<img src="${esc(uri)}" alt="" style="width:100%;display:block;border-radius:10px;background:#fff;border:1px solid #e2e8f0;" draggable="false">` : '<div style="padding:30px;text-align:center;line-height:1.4;" class="muted">Escolha uma imagem.</div>'}${dots}</div>`;
}

function editorMapa(s) {
  const f = (v, n) => `<option value="${v}" ${s.fundo === v ? 'selected' : ''}>${n}</option>`;
  const sel = (s.points || []).find(p => p.id === CG.ponto);
  return campo('Imagem de fundo', `<select onchange="cgSet('${s.id}','fundo',this.value,true)">${f('corpoFrente', 'Corpo humano — frente')}${f('corpoCostas', 'Corpo humano — costas')}${f('chakras', 'Corpo com os 7 chakras e as suas cores')}${f('esqueletoFrente', 'Esqueleto (ossos) — frente')}${f('esqueletoCostas', 'Esqueleto (ossos) — costas')}${f('musculosFrente', 'Músculos — frente')}${f('musculosCostas', 'Músculos — costas')}${f('musculosTendoesFrente', 'Músculos e tendões — frente')}${f('musculosTendoesCostas', 'Músculos e tendões — costas')}${f('orgaosFrente', 'Órgãos internos — frente')}${f('glandulasFrente', 'Glândulas endócrinas — frente')}${f('plantaPes', 'Plantas dos pés (esquerdo e direito)')}${f('maos', 'Mãos (palmas)')}${f('orelha', 'Orelha')}${f('rosto', 'Rosto')}${f('rodaRadiestesia', 'Roda com 12 setores (radiestesia / radiónica)')}${f('semicirculo', 'Semicírculo 0–100 (radiestesia)')}${f('quadroBranco', 'Quadro em branco com grelha')}${f('custom', 'A minha imagem')}</select>`) +
    (s.fundo === 'custom' ? campo('Endereço da imagem', `<input id="cgImg_${s.id}" value="${esc(s.imagem)}" onchange="cgSet('${s.id}','imagem',this.value,true)" placeholder="https://...">`) + (window.imageUploadFieldHTML ? window.imageUploadFieldHTML(`cgImg_${s.id}`, `tenants/${window.tenantId ? window.tenantId() : 'x'}/protocols`) : '') : '') +
    `<label style="display:flex;gap:8px;align-items:center;margin-top:8px;"><input type="checkbox" style="width:auto;margin:0;" ${s.multi ? 'checked' : ''} onchange="cgSet('${s.id}','multi',this.checked)"> Pode marcar vários pontos</label>` +
    `<div class="muted" style="margin-top:8px;">👆 Toque na imagem para <b>adicionar um ponto</b>. Arraste um ponto para o mover.</div>` +
    `<div id="cgMapaEd_${s.id}">${mapaHtml(s, 'edit', [], CG.ponto)}</div>` +
    `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">${s.fundo === 'chakras' ? `<button class="ghost" onclick="cgChakras('${s.id}')">🌈 Pôr os 7 chakras (substitui os pontos)</button>` : ''}<button class="ghost" onclick="cgLimparPontos('${s.id}')">Limpar pontos</button></div>` +
    colarHtml(s) + `<div style="margin-top:8px;">${(s.points || []).map((p, j) => `<button class="${p.id === CG.ponto ? 'primary' : 'ghost'}" style="margin:2px;padding:6px 10px;" onclick="cgPonto('${p.id}')"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.cor || '#dc2626'};margin-right:6px;"></span>${j + 1}. ${esc((p.label || '').slice(0, 22))}</button>`).join('')}</div>` +
    (sel ? `<div style="background:#f6f8f7;border-radius:8px;padding:10px;margin-top:8px;"><strong>✏️ Ponto ${(s.points.indexOf(sel)) + 1}</strong>
      ${campo('Nome do ponto', `<input value="${esc(sel.label)}" onchange="cgPt('${s.id}','${sel.id}','label',this.value,true)">`)}
      ${campo('Cor', `<input type="color" value="${esc(sel.cor || '#dc2626')}" style="height:42px;padding:2px;" onchange="cgPt('${s.id}','${sel.id}','cor',this.value,true)">`)}
      <div style="display:grid;grid-template-columns:repeat(3,48px);gap:6px;justify-content:center;margin:8px 0;"><span></span><button class="ghost" onclick="cgMovePt('${s.id}','${sel.id}',0,-0.5)">▲</button><span></span><button class="ghost" onclick="cgMovePt('${s.id}','${sel.id}',-0.5,0)">◀</button><span></span><button class="ghost" onclick="cgMovePt('${s.id}','${sel.id}',0.5,0)">▶</button><span></span><button class="ghost" onclick="cgMovePt('${s.id}','${sel.id}',0,0.5)">▼</button><span></span></div>
      ${campo('Tema / o que significa', `<textarea rows="2" onchange="cgPt('${s.id}','${sel.id}','tema',this.value)">${esc(sel.tema)}</textarea>`)}
      ${campo('Pergunta para questionar', `<textarea rows="2" onchange="cgPt('${s.id}','${sel.id}','pergunta',this.value)">${esc(sel.pergunta)}</textarea>`)}
      ${campo('Exemplos de situações (um por linha)', `<textarea rows="3" onchange="cgPtLinhas('${s.id}','${sel.id}',this.value)">${esc((sel.exemplos || []).join('\n'))}</textarea>`)}
      ${campo('Conhecimento adicional (aparece no relatório)', `<textarea rows="3" onchange="cgPt('${s.id}','${sel.id}','extra',this.value)">${esc(sel.extra)}</textarea>`)}
      ${campo('O que fazer neste ponto (um passo por linha) — vai para o passo "Tratamento dos pontos encontrados"', `<textarea rows="3" onchange="cgPtL('${s.id}','${sel.id}','tratamento',this.value)">${esc((sel.tratamento || []).join('\n'))}</textarea>`)}
      ${campo('Afirmação (frase a dizer ou escrever)', `<textarea rows="2" onchange="cgPt('${s.id}','${sel.id}','afirmacao',this.value)">${esc(sel.afirmacao)}</textarea>`)}
      ${campo('Ligação de apoio (áudio, vídeo ou documento) — opcional', `<input value="${esc(sel.link || '')}" onchange="cgPt('${s.id}','${sel.id}','link',this.value)" placeholder="https://… (o paciente abre pelo relatório e pelo plano)">`)}
      <button class="${CG.colocar === sel.id ? 'primary' : 'ghost'}" style="margin-top:8px;" onclick="cgColocar('${sel.id}')">${CG.colocar === sel.id ? '👆 Toque agora no mapa, no sítio certo…' : '📍 Colocar no mapa (toque depois no sítio certo)'}</button>
      <button class="danger" style="margin-top:8px;" onclick="cgRemPt('${s.id}','${sel.id}')">Remover este ponto</button></div>` : '') +
    `<label style="display:flex;gap:8px;align-items:center;margin-top:10px;"><input type="checkbox" style="width:auto;margin:0;" ${s.noPlano ? 'checked' : ''} onchange="cgSet('${s.id}','noPlano',this.checked)"> Mostrar o mapa com os pontos marcados no plano do paciente</label>`;
}

function editorPasso(s, i) {
  const t = CG_TIPOS[s.type] || CG_TIPOS.notas;
  const abrir = CG.aberto === s.id;
  let corpo = campo('Título do passo (o que o terapeuta vê)', `<input value="${esc(s.title)}" onchange="cgSet('${s.id}','title',this.value)">`) +
    campo('Ajuda para o terapeuta (opcional)', `<textarea rows="2" onchange="cgSet('${s.id}','help',this.value)" placeholder="ex: Peça ao paciente para fechar os olhos antes de responder.">${esc(s.help)}</textarea>`);
  if (s.type === 'pergunta') {
    corpo += campo('Tipo de resposta', `<select onchange="cgSet('${s.id}','qtype',this.value,true)">${[['text', 'Texto livre'], ['choice', 'Escolher uma opção'], ['multi', 'Escolher várias'], ['scale', 'Escala de 0 a 10'], ['yesno', 'Sim / Não'], ['number', 'Número (medição, minutos, graus…)']].map(([v, n]) => `<option value="${v}" ${s.qtype === v ? 'selected' : ''}>${n}</option>`).join('')}</select>`);
    if (s.qtype === 'text') corpo += campo('Preencher sozinho com dado da ficha (opcional)', `<select onchange="cgSet('${s.id}','ficha',this.value)">${[['', '— não —'], ['nome', 'Nome do paciente'], ['nascimento', 'Data de nascimento'], ['idade', 'Idade'], ['telefone', 'Telefone'], ['email', 'Email']].map(([v, n]) => `<option value="${v}" ${(s.ficha || '') === v ? 'selected' : ''}>${n}</option>`).join('')}</select>`);
    if (s.qtype === 'number') corpo += campo('Unidade (opcional)', `<input value="${esc(s.unidade || '')}" onchange="cgSet('${s.id}','unidade',this.value)" placeholder="ex: Hz, min, kg, mmHg, graus">`);
    if (s.qtype === 'choice' || s.qtype === 'multi') corpo += campo('Opções (uma por linha)', `<textarea rows="4" onchange="cgSetLinhas('${s.id}','options',this.value)">${esc((s.options || []).join('\n'))}</textarea>`);
  }
  if (s.type === 'escolha') {
    corpo += `<label style="display:flex;gap:8px;align-items:center;margin-top:8px;"><input type="checkbox" style="width:auto;margin:0;" ${s.multi ? 'checked' : ''} onchange="cgSet('${s.id}','multi',this.checked)"> Pode escolher várias opções</label>`;
    corpo += (s.options || []).map((o, j) => `<details style="margin-top:8px;background:#f6f8f7;border-radius:8px;padding:8px;"><summary style="cursor:pointer;font-weight:600;">🔘 ${esc(o.label || 'Opção ' + (j + 1))}</summary>
      ${campo('Nome do botão', `<input value="${esc(o.label)}" onchange="cgOpt('${s.id}',${j},'label',this.value,true)">`)}
      ${campo('Tema / o que significa', `<textarea rows="2" onchange="cgOpt('${s.id}',${j},'tema',this.value)">${esc(o.tema)}</textarea>`)}
      ${campo('Pergunta para questionar', `<textarea rows="2" onchange="cgOpt('${s.id}',${j},'pergunta',this.value)">${esc(o.pergunta)}</textarea>`)}
      ${campo('Exemplos de situações (um por linha)', `<textarea rows="3" onchange="cgOptLinhas('${s.id}',${j},this.value)">${esc((o.exemplos || []).join('\n'))}</textarea>`)}
      ${campo('Conhecimento adicional (aparece no relatório)', `<textarea rows="3" onchange="cgOpt('${s.id}',${j},'extra',this.value)">${esc(o.extra)}</textarea>`)}
      ${campo('O que fazer nesta opção (um passo por linha) — vai para o passo "Tratamento dos pontos encontrados"', `<textarea rows="3" onchange="cgOptL('${s.id}',${j},'tratamento',this.value)">${esc((o.tratamento || []).join('\n'))}</textarea>`)}
      ${campo('Afirmação (frase a dizer ou escrever)', `<textarea rows="2" onchange="cgOpt('${s.id}',${j},'afirmacao',this.value)">${esc(o.afirmacao)}</textarea>`)}
      ${campo('Ligação de apoio (áudio, vídeo ou documento) — opcional', `<input value="${esc(o.link || '')}" onchange="cgOpt('${s.id}',${j},'link',this.value)" placeholder="https://… (o paciente abre pelo relatório e pelo plano)">`)}
      <button class="danger" style="margin-top:8px;" onclick="cgRemOpt('${s.id}',${j})">Remover esta opção</button></details>`).join('');
    corpo += `<button class="ghost" style="margin-top:8px;width:100%;" onclick="cgAddOpt('${s.id}')">+ Adicionar opção</button>` + colarHtml(s);
  }
  if (s.type === 'mapa') corpo += editorMapa(s);
  if (s.type === 'instrucao') {
    corpo += campo('Texto', `<textarea rows="4" onchange="cgSet('${s.id}','texto',this.value)">${esc(s.texto)}</textarea>`) +
      campo('Imagem (opcional)', `<input id="cgImg_${s.id}" value="${esc(s.imagem)}" onchange="cgSet('${s.id}','imagem',this.value)" placeholder="https://...">`) +
      (window.imageUploadFieldHTML ? window.imageUploadFieldHTML(`cgImg_${s.id}`, `tenants/${window.tenantId ? window.tenantId() : 'x'}/protocols`) : '') +
      `<label style="display:flex;gap:8px;align-items:center;"><input type="checkbox" style="width:auto;margin:0;" ${s.noPlano ? 'checked' : ''} onchange="cgSet('${s.id}','noPlano',this.checked)"> Incluir no plano do paciente</label>`;
  }
  if (s.type === 'tratamento') {
    corpo += campo('Passos (um por linha)', `<textarea rows="6" onchange="cgSetLinhas('${s.id}','passos',this.value)">${esc((s.passos || []).join('\n'))}</textarea>`) +
      campo('Temporizador em segundos (0 = sem temporizador)', `<input type="number" min="0" value="${Number(s.segundos) || 0}" onchange="cgSet('${s.id}','segundos',parseInt(this.value,10)||0)">`) +
      `<label style="display:flex;gap:8px;align-items:center;"><input type="checkbox" style="width:auto;margin:0;" ${s.noPlano ? 'checked' : ''} onchange="cgSet('${s.id}','noPlano',this.checked)"> Incluir no plano do paciente</label>`;
  }
  if (s.type === 'tratpontos') {
    corpo += `<p class="muted" style="margin-top:8px;">🎯 Este passo usa o que escreveu em <b>"O que fazer"</b> e <b>"Afirmação"</b> de cada ponto ou opção dos passos anteriores — só aparecem os que foram marcados na consulta.</p>` +
      campo('Temporizador por ponto, em segundos (0 = sem temporizador)', `<input type="number" min="0" value="${Number(s.segundos) || 0}" onchange="cgSet('${s.id}','segundos',parseInt(this.value,10)||0)">`) +
      `<label style="display:flex;gap:8px;align-items:center;margin-top:8px;"><input type="checkbox" style="width:auto;margin:0;" ${s.noPlano !== false ? 'checked' : ''} onchange="cgSet('${s.id}','noPlano',this.checked)"> Incluir no plano do paciente</label>`;
  }
  if (s.type === 'pergunta' || s.type === 'escolha' || s.type === 'notas' || s.type === 'mapa' || s.type === 'tratpontos') {
    corpo += `<label style="display:flex;gap:8px;align-items:center;margin-top:8px;"><input type="checkbox" style="width:auto;margin:0;" ${s.noRelatorio ? 'checked' : ''} onchange="cgSet('${s.id}','noRelatorio',this.checked)"> Mostrar no relatório do paciente</label>`;
  }
  return `<div class="card" style="margin-bottom:8px;border-left:3px solid #6a4fb3;">
    <div class="row"><strong>${t.icone} ${i + 1}. ${esc(s.title || t.nome)}</strong>
      <div><button class="ghost" ${i === 0 ? 'disabled' : ''} onclick="cgMover(${i},-1)" style="padding:4px 10px;">↑</button>
      <button class="ghost" ${i === CG.steps.length - 1 ? 'disabled' : ''} onclick="cgMover(${i},1)" style="padding:4px 10px;">↓</button>
      <button class="ghost" onclick="cgAbrir('${s.id}')" style="padding:4px 10px;">${abrir ? 'Fechar' : 'Editar'}</button></div></div>
    <div class="muted">${t.nome}${s.cond && s.cond.de ? ' · 🔀 condicional' : ''}</div>
    ${abrir ? `<div>${corpo}${condHtml(s, i)}<button class="ghost" style="margin-top:10px;" onclick="cgDuplicar('${s.id}')">⧉ Duplicar este passo</button> <button class="danger" style="margin-top:10px;" onclick="cgApagar('${s.id}')">Remover este passo</button></div>` : ''}</div>`;
}

window.cgRenderConstrutor = function () {
  return `<div id="cgBuilder">${cgHtmlConstrutor()}</div>`;
};
function cgHtmlConstrutor() {
  const botoes = Object.entries(CG_TIPOS).map(([k, t]) => `<button class="ghost" style="text-align:left;" onclick="cgAdd('${k}')"><strong>${t.icone} ${t.nome}</strong><br><span class="muted">${t.desc}</span></button>`).join('');
  return `<p class="muted" style="margin:8px 0;">Monte a consulta passo a passo. A ordem que definir aqui é a ordem em que aparece durante o atendimento.</p>
    <details style="margin:8px 0;background:#eef6f2;border-radius:10px;padding:10px;"><summary style="cursor:pointer;font-weight:700;color:var(--primary);">💡 Como montar o seu método depressa</summary>
      <ol style="margin:8px 0 0 18px;padding:0;line-height:1.5;">
        <li><b>Comece por um modelo</b> (em baixo) ou adicione passos um a um.</li>
        <li><b>Muitos itens de uma vez:</b> em cada mapa ou escolha, abra "Preencher muitos de uma vez" e cole a sua lista (nome | significado | pergunta | o que fazer | afirmação…). Pode escrevê-la no bloco de notas ou numa folha de cálculo.</li>
        <li><b>Mapa:</b> toque num ponto da lista e em "Colocar no mapa", depois toque no sítio certo da imagem. Escolha a imagem de fundo (corpo, órgãos, chakras…) ou use a sua.</li>
        <li><b>Passos que só aparecem se…</b> abra um passo e use "Mostrar este passo só se…" (ex.: só pergunta pela digestão se o fígado foi marcado).</li>
        <li><b>Duplicar</b> um passo poupa trabalho quando vários são parecidos.</li>
        <li>No fim, a app junta tudo e gera sozinha o <b>relatório</b>, o <b>plano em casa</b> e a <b>comparação</b> entre consultas.</li>
      </ol></details>
    ${CG.steps.length ? CG.steps.map(editorPasso).join('') : `<div class="card" style="background:#f6f8f7;"><p class="muted">Ainda não há passos. Comece por um modelo e mude o que quiser, ou monte tudo de raiz.</p><button class="ghost" style="width:100%;margin-bottom:8px;" onclick="cgModelo2()">✨ Modelo base: pesquisa por pontos no corpo (editável)</button>
      <button class="ghost" style="width:100%;margin-top:8px;" onclick="cgModelo3()">✨ Modelo completo em branco (qualquer terapia ou profissão)</button><div style="display:grid;gap:8px;margin:8px 0;">${botoesModelosArea()}</div><button class="ghost" style="width:100%;" onclick="cgModelo()">✨ Modelo simples (perguntas + tratamento)</button></div>`}
    <details style="margin-top:10px;" ${CG.steps.length ? '' : 'open'}><summary style="cursor:pointer;font-weight:700;color:var(--primary);">🪄 Montar com o assistente</summary>
    <div class="card" style="margin-top:8px;background:#f6f4fb;">
      <p class="muted" style="margin:0 0 8px;">Conte como é a sua consulta e o assistente propõe os passos. É só um rascunho: reveja, mude e acrescente o que quiser antes de guardar. ${CG.steps.length ? '<strong>Atenção:</strong> substitui os passos que já tem aqui.' : ''}</p>
      <label>A sua área</label><input id="cgAsArea" placeholder="ex: massagem, psicologia, nutrição, reiki">
      <label>Como é a consulta?</label><textarea id="cgAsDesc" rows="4" placeholder="ex: Primeira consulta de massagem terapêutica: pergunto o motivo, zonas de dor, contraindicações, faço a massagem e dou 2 exercícios para casa."></textarea>
      <button class="primary" id="cgAsBtn" style="margin-top:8px;" onclick="cgAssistente()">✨ Montar rascunho</button>
    </div></details>
    ${CG.steps.length ? `<details style="margin-top:10px;"><summary style="cursor:pointer;font-weight:700;color:var(--primary);">📚 Modelos prontos (substituem os passos atuais)</summary><div style="display:grid;gap:8px;margin-top:8px;"><button class="ghost" style="text-align:left;" onclick="cgModelo2()">✨ Pesquisa por pontos no corpo</button> <button class="ghost" onclick="cgModelo3()">✨ Modelo completo em branco</button>${botoesModelosArea()}<button class="ghost" style="text-align:left;" onclick="cgModelo()">✨ Modelo simples</button></div></details>` : ''}
    <details style="margin-top:10px;" ${CG.steps.length ? '' : 'open'}><summary style="cursor:pointer;font-weight:700;color:var(--primary);">➕ Adicionar um passo</summary>
    <div style="display:grid;gap:8px;margin-top:8px;">${botoes}</div></details>`;
}
function cgRefresh() { const el = document.getElementById('cgBuilder'); if (el) el.innerHTML = cgHtmlConstrutor(); }

// ── Preencher muitos itens de uma vez (colar lista) ────────────────────────────────
const COL_EX = 'Fígado | Digestão, energia e capacidade de renovação | O que tem sido difícil digerir? | Aplicar 5 minutos; Beber água a seguir | Eu liberto o que já não preciso | Conhecimento que quer que apareça no relatório | Cansaço; Irritação';
function colarHtml(s) {
  const mapa = s.type === 'mapa';
  return `<details style="margin-top:12px;background:#eef6f2;border-radius:10px;padding:10px;"><summary style="cursor:pointer;font-weight:700;color:var(--primary);">📋 Preencher muitos de uma vez (colar lista)</summary>
    <p class="muted" style="margin:8px 0;">Uma linha por ${mapa ? 'ponto' : 'opção'}, com as colunas separadas por <b>|</b> (ou copiadas de uma folha de cálculo). Só o nome é obrigatório; as restantes colunas podem ficar vazias.</p>
    <p class="muted" style="margin:4px 0;"><b>Nome | O que significa | Pergunta | O que fazer (passos separados por ;) | Afirmação | Conhecimento para o relatório | Exemplos (separados por ;) | Ligação de apoio</b></p>
    <textarea id="cgColar_${s.id}" rows="6" style="width:100%;font-size:13px;" placeholder="${esc(COL_EX)}"></textarea>
    <label style="display:flex;gap:8px;align-items:center;margin-top:6px;"><input type="checkbox" id="cgColarSub_${s.id}" style="width:auto;margin:0;"> Substituir os que já existem (em vez de acrescentar)</label>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"><button class="primary" onclick="cgColar('${s.id}')">➕ Criar a partir da lista</button><button class="ghost" onclick="cgListaTexto('${s.id}')">📄 Trazer a lista atual para aqui</button><button class="ghost" onclick="cgColarExemplo('${s.id}')">Ver um exemplo</button></div>
  </details>`;
}
const itensDe = (s) => s.type === 'mapa' ? (s.points || []) : (s.options || []);
const aLinhas = (v) => String(v || '').split(/\s*;\s*|\n/).map(x => x.trim()).filter(Boolean);
window.cgColarExemplo = (id) => { const t = document.getElementById('cgColar_' + id); if (t) t.value = COL_EX + '\nRim | Filtragem e equilíbrio | | Aplicar 5 minutos | Confio no meu corpo'; };
window.cgListaTexto = (id) => {
  const s = achar(id); const t = document.getElementById('cgColar_' + id); if (!s || !t) return;
  t.value = itensDe(s).map(o => [o.label, o.tema, o.pergunta, (o.tratamento || []).join('; '), o.afirmacao, o.extra, (o.exemplos || []).join('; '), o.link].map(x => String(x || '').replace(/[|\n]/g, ' ')).join(' | ').replace(/( \| )+$/, '')).join('\n');
  const c = document.getElementById('cgColarSub_' + id); if (c) c.checked = true;
};
window.cgColar = (id) => {
  const s = achar(id); const t = document.getElementById('cgColar_' + id); if (!s || !t) return;
  const linhas = t.value.split('\n').map(l => l.trim()).filter(Boolean);
  if (!linhas.length) { window.toast && window.toast('Escreva ou cole primeiro a lista.', true); return; }
  const novos = linhas.map(l => { const c = l.split(/\s*\|\s*|\t/).map(x => x.trim()); return { label: c[0], tema: c[1] || '', pergunta: c[2] || '', tratamento: aLinhas(c[3]), afirmacao: c[4] || '', extra: c[5] || '', exemplos: aLinhas(c[6]), link: linkSeguro(c[7]) ? c[7] : '' }; }).filter(o => o.label);
  const sub = document.getElementById('cgColarSub_' + id)?.checked;
  const antigos = sub ? [] : itensDe(s);
  const lista = antigos.concat(novos.map(o => ({ id: uid(), ...o })));
  if (s.type === 'mapa') {
    lista.forEach((p, i) => { if (p.x == null) { const n = lista.length; p.x = i % 2 ? 62 : 38; p.y = Math.round(8 + (i * 84) / Math.max(n, 1)); p.cor = p.cor || '#dc2626'; } else if (sub) { const o = (s.points || []).find(q => q.label === p.label); if (o) { p.x = o.x; p.y = o.y; p.cor = o.cor; } } });
    if (sub) lista.forEach((p, i) => { const o = (s.points || []).find(q => q.label === p.label); if (o) { p.x = o.x; p.y = o.y; p.cor = o.cor || '#dc2626'; p.id = o.id; } });
    s.points = lista;
  } else { if (sub) lista.forEach(p => { const o = (s.options || []).find(q => q.label === p.label); if (o) p.id = o.id; }); s.options = lista; }
  CG.aberto = id; cgRefresh();
  window.toast && window.toast('✅ ' + novos.length + (s.type === 'mapa' ? ' pontos' : ' opções') + ' criados. Pode afinar cada um abaixo' + (s.type === 'mapa' ? ' e arrastar os pontos no mapa.' : '.'));
};


// ── Passos condicionais: "mostrar este passo só se…" ─────────────────────────────
function cgVisivel(s, resp) {
  const c = s && s.cond; if (!c || !c.de) return true;
  const r = (resp || {})[c.de] || {};
  const tem = (r.sel && r.sel.length) || r.valor || (r.lista && r.lista.length);
  if (c.modo === 'vazio') return !tem;
  if (!c.item) return !!tem;                    // "qualquer coisa marcada/respondida"
  return (r.sel || []).includes(c.item) || r.valor === c.item || (r.lista || []).includes(c.item);
}
const passosVisiveis = (proto, resp) => (proto.steps || []).filter(s => cgVisivel(s, resp));
const comVisiveis = (proto, resp) => ({ ...proto, steps: passosVisiveis(proto, resp) });
window.cgVisivel = cgVisivel;


function condHtml(s, i) {
  const ant = CG.steps.slice(0, i).filter(x => ['mapa', 'escolha', 'pergunta'].includes(x.type) && (x.type !== 'pergunta' || ['choice', 'multi', 'yesno'].includes(x.qtype)));
  if (!ant.length) return '';
  const c = s.cond || {};
  const de = ant.find(x => x.id === c.de);
  const itens = de ? (de.type === 'mapa' ? (de.points || []).map(p => [p.id, p.label]) : de.type === 'escolha' ? (de.options || []).map(o => [o.id, o.label]) : de.qtype === 'yesno' ? [['Sim', 'Sim'], ['Não', 'Não']] : (de.options || []).map(o => [o, o])) : [];
  return `<details style="margin-top:10px;background:#fff7e6;border-radius:8px;padding:8px;" ${c.de ? 'open' : ''}><summary style="cursor:pointer;font-weight:600;">🔀 Mostrar este passo só se… ${c.de ? '(ativo)' : '(opcional)'}</summary>
    <p class="muted" style="margin:6px 0;">Útil para métodos complexos: este passo só aparece durante a consulta se, num passo anterior, tiver sido marcado ou respondido o que indicar.</p>
    ${campo('Num passo anterior', `<select onchange="cgCond('${s.id}','de',this.value)"><option value="">— sempre mostrar —</option>${ant.map(x => `<option value="${x.id}" ${x.id === c.de ? 'selected' : ''}>${esc(x.title || x.type)}</option>`).join('')}</select>`)}
    ${c.de ? campo('Foi marcado / respondido', `<select onchange="cgCond('${s.id}','item',this.value)"><option value="">qualquer coisa</option>${itens.map(([v, n]) => `<option value="${esc(v)}" ${v === c.item ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`) : ''}</details>`;
}
window.cgCond = (id, k, v) => { const s = achar(id); if (!s) return; if (k === 'de') { s.cond = v ? { de: v, item: '' } : null; } else if (s.cond) s.cond.item = v; cgRefresh(); };
window.cgDuplicar = (id) => { const i = CG.steps.findIndex(s => s.id === id); if (i < 0) return; const c = JSON.parse(JSON.stringify(CG.steps[i])); c.id = uid(); c.title = (c.title || '') + ' (cópia)'; (c.points || []).forEach(p => p.id = uid()); (c.options || []).forEach(o => { if (typeof o === 'object') o.id = uid(); }); CG.steps.splice(i + 1, 0, c); CG.aberto = c.id; cgRefresh(); };

const achar = (id) => CG.steps.find(s => s.id === id);
window.cgAdd = (t) => { const s = passoNovo(t); CG.steps.push(s); CG.aberto = s.id; cgRefresh(); };

// ─── Assistente: monta um rascunho de passos a partir da descrição ───
const ASSISTENTE_URL = 'https://effortless-entremet-7de9ef.netlify.app/.netlify/functions/montarConsulta';
window.cgAssistente = async function () {
  const area = (document.getElementById('cgAsArea') || {}).value || '';
  const descricao = (document.getElementById('cgAsDesc') || {}).value || '';
  if (descricao.trim().length < 15) { aviso('Descreva um pouco melhor a consulta.', true); return; }
  if (CG.steps.length && !(window.confirmar ? await window.confirmar('Isto substitui os passos que já tem nesta consulta. Continuar?') : confirm('Substituir os passos atuais?'))) return;
  const btn = document.getElementById('cgAsBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'A montar… (pode demorar até meio minuto)'; }
  try {
    const u = window.firebase && window.firebase.auth().currentUser;
    if (!u) throw new Error('Sem sessão iniciada.');
    const temas = ((window.__kbCache || []).map((e) => e.title).filter(Boolean)).slice(0, 40);
    const r = await fetch(ASSISTENTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (await u.getIdToken()) },
      body: JSON.stringify({ area, descricao, temas })
    });
    const j = await r.json();
    if (!j.ok) { aviso(j.error || 'Não foi possível montar agora.', true); return; }
    CG.steps = j.passos.map((p) => {
      const base = passoNovo(p.type);
      const m = { ...base, ...p, id: uid() };
      if (p.type === 'escolha') m.options = (p.options || []).map((o) => ({ id: uid(), label: o.label, tema: o.tema || '', pergunta: o.pergunta || '', exemplos: o.exemplos || [], extra: '' }));
      return m;
    });
    CG.aberto = null;
    const nome = document.getElementById('protoName');
    if (nome && !nome.value.trim()) nome.value = j.nome || '';
    cgRefresh();
    aviso('Rascunho pronto — reveja cada passo e depois guarde.');
  } catch (e) {
    console.error(e);
    aviso('Não foi possível falar com o assistente. Tente de novo.', true);
  } finally {
    const b = document.getElementById('cgAsBtn'); if (b) { b.disabled = false; b.textContent = '✨ Montar rascunho'; }
  }
};
window.cgModelo = async () => {
  if (CG.steps.length && !(window.confirmar ? await window.confirmar('Isto substitui os passos que já tem nesta consulta. Continuar?') : false)) return;
  CG.steps = MODELO_SIMPLES(); CG.aberto = null; cgRefresh();
};
window.cgModelo3 = async () => {
  if (CG.steps.length && !(window.confirmar ? await window.confirmar('Isto substitui os passos que já tem nesta consulta. Continuar?') : false)) return;
  CG.steps = MODELO_FREQUENCIA(); CG.aberto = null;
  const nome = document.getElementById('protoName'); if (nome && !nome.value.trim()) nome.value = 'O meu método de atendimento';
  cgRefresh();
};
window.cgModelo2 = async () => {
  if (CG.steps.length && !(window.confirmar ? await window.confirmar('Isto substitui os passos que já tem nesta consulta. Continuar?') : false)) return;
  CG.steps = MODELO_PESQUISA_CORPO(); CG.aberto = null;
  const nome = document.getElementById('protoName'); if (nome && !nome.value.trim()) nome.value = 'Pesquisa por pontos no corpo';
  cgRefresh();
};
window.cgAbrir = (id) => { CG.aberto = CG.aberto === id ? null : id; cgRefresh(); };
window.cgApagar = (id) => { CG.steps = CG.steps.filter(s => s.id !== id); CG.steps.forEach(x => { if (x.cond && x.cond.de === id) x.cond = null; }); CG.aberto = null; cgRefresh(); };
window.cgMover = (i, d) => { const j = i + d; if (j < 0 || j >= CG.steps.length) return; [CG.steps[i], CG.steps[j]] = [CG.steps[j], CG.steps[i]]; CG.steps.forEach((x, k) => { if (x.cond && x.cond.de && CG.steps.findIndex(y => y.id === x.cond.de) >= k) x.cond = null; }); cgRefresh(); };
window.cgSet = (id, k, v, rerender) => { const s = achar(id); if (!s) return; s[k] = v; if (k === 'title' || rerender) cgRefresh(); };
window.cgSetLinhas = (id, k, v) => { const s = achar(id); if (s) s[k] = linhas(v); };
window.cgOpt = (id, j, k, v, rerender) => { const s = achar(id); if (!s || !s.options[j]) return; s.options[j][k] = v; if (rerender) cgRefresh(); };
window.cgOptL = (id, j, k, v) => { const s = achar(id); if (s && s.options[j]) s.options[j][k] = linhas(v); };
window.cgPtL = (sid, pid, k, v) => { const p = achaPt(sid, pid); if (p) p[k] = linhas(v); };
window.cgOptLinhas = (id, j, v) => { const s = achar(id); if (s && s.options[j]) s.options[j].exemplos = linhas(v); };
window.cgAddOpt = (id) => { const s = achar(id); if (!s) return; s.options.push({ id: uid(), label: 'Opção ' + (s.options.length + 1), tema: '', pergunta: '', exemplos: [], extra: '' }); cgRefresh(); };
window.cgRemOpt = (id, j) => { const s = achar(id); if (!s) return; s.options.splice(j, 1); cgRefresh(); };

window.cgColocar = (id) => { CG.colocar = CG.colocar === id ? null : id; cgRefresh(); if (CG.colocar && window.toast) window.toast('📍 Agora toque no mapa, no sítio onde este ponto fica.'); };
window.cgPonto = (id) => { CG.ponto = CG.ponto === id ? null : id; cgRefresh(); };
const achaPt = (sid, pid) => { const s = achar(sid); return s ? (s.points || []).find(p => p.id === pid) : null; };
window.cgPt = (sid, pid, k, v, rerender) => { const p = achaPt(sid, pid); if (!p) return; p[k] = v; if (rerender) cgRefresh(); };
window.cgPtLinhas = (sid, pid, v) => { const p = achaPt(sid, pid); if (p) p.exemplos = linhas(v); };
window.cgRemPt = (sid, pid) => { const s = achar(sid); if (!s) return; s.points = s.points.filter(p => p.id !== pid); CG.ponto = null; cgRefresh(); };
window.cgLimparPontos = (sid) => { const s = achar(sid); if (!s) return; s.points = []; CG.ponto = null; cgRefresh(); };
window.cgChakras = (sid) => { const s = achar(sid); if (!s) return; s.fundo = 'chakras'; s.points = pontosChakras(); CG.ponto = null; cgRefresh(); };
window.cgMovePt = (sid, pid, dx, dy) => { const p = achaPt(sid, pid); if (!p) return; p.x = Math.max(0, Math.min(100, Math.round((p.x + dx) * 10) / 10)); p.y = Math.max(0, Math.min(100, Math.round((p.y + dy) * 10) / 10)); cgRefreshMapa(sid); };
function cgRefreshMapa(sid) { const s = achar(sid); const el = document.getElementById('cgMapaEd_' + sid); if (s && el) el.innerHTML = mapaHtml(s, 'edit', [], CG.ponto); }
let _drag = null;
window.cgDotDown = (ev, sid, pid) => { window.__cgUltimo = Date.now(); ev.preventDefault(); ev.stopPropagation(); _drag = { sid, pid, moved: false }; CG.ponto = pid; try { ev.target.setPointerCapture(ev.pointerId); } catch (_) {} };
document.addEventListener('pointermove', (ev) => {
  if (!_drag) return; const m = document.querySelector(`.cgMapa[data-sid="${_drag.sid}"]`); const p = achaPt(_drag.sid, _drag.pid); if (!m || !p) return;
  const r = m.getBoundingClientRect(); p.x = Math.max(0, Math.min(100, Math.round(((ev.clientX - r.left) / r.width) * 1000) / 10)); p.y = Math.max(0, Math.min(100, Math.round(((ev.clientY - r.top) / r.height) * 1000) / 10)); _drag.moved = true;
  const d = m.querySelector(`[data-pid="${p.id}"]`); if (d) { d.style.left = p.x + '%'; d.style.top = p.y + '%'; }
});
document.addEventListener('pointerup', () => { if (_drag) { window.__cgUltimo = Date.now(); _drag = null; cgRefresh(); } });
// tocar numa zona vazia da imagem acrescenta um ponto
document.addEventListener('click', (ev) => {
  if (Date.now() - (window.__cgUltimo || 0) < 600) return;
  const m = ev.target.closest && ev.target.closest('.cgMapa'); if (!m || ev.target.closest('[data-pid]')) return;
  if (!m.parentElement || !String(m.parentElement.id).startsWith('cgMapaEd_')) return;
  const s = achar(m.dataset.sid); if (!s) return; const r = m.getBoundingClientRect();
  if (CG.colocar) { const q = (s.points || []).find(z => z.id === CG.colocar); if (q) { q.x = Math.round(((ev.clientX - r.left) / r.width) * 1000) / 10; q.y = Math.round(((ev.clientY - r.top) / r.height) * 1000) / 10; CG.colocar = null; cgRefresh(); return; } CG.colocar = null; }
  const p = { id: uid(), label: 'Ponto ' + ((s.points || []).length + 1), x: Math.round(((ev.clientX - r.left) / r.width) * 1000) / 10, y: Math.round(((ev.clientY - r.top) / r.height) * 1000) / 10, cor: '#dc2626', tema: '', pergunta: '', exemplos: [], extra: '' };
  s.points = s.points || []; s.points.push(p); CG.ponto = p.id; cgRefresh();
});

// ─── Execução ───
let EX = null;

window.cgExecutar = function (patientId, patientName, area, proto, protoId) {
  EX = { patientId, patientName, area, proto, protoId, i: 0, resp: {}, preview: !!window.__previewMode };
  const pre = (proto.steps || []).filter(x => x.type === 'pergunta' && x.ficha);
  if (!pre.length || !patientId) { cgPasso(); return; }
  const meu = EX;
  window.db().doc(`tenants/${window.tenantId()}/patients/${patientId}`).get().then(sn => {
    const p = sn.data() || {}; if (EX !== meu) return;
    const nasc = p.birthDate ? new Date(p.birthDate) : null;
    const idade = nasc && !isNaN(nasc) ? String(Math.floor((Date.now() - nasc) / 31557600000)) : '';
    const val = { nome: p.fullName || patientName || '', nascimento: nasc && !isNaN(nasc) ? nasc.toLocaleDateString('pt-PT') : '', idade, telefone: p.phone || '', email: p.email || '' };
    pre.forEach(x => { if (val[x.ficha]) EX.resp[x.id] = { valor: val[x.ficha] }; });
  }).catch(() => {}).finally(() => { if (EX === meu) cgPasso(); });
};

function lerAtual() {
  const s = EX.proto.steps[EX.i]; if (!s) return;
  const r = EX.resp[s.id] || (EX.resp[s.id] = {});
  if (s.type === 'pergunta') {
    if (s.qtype === 'text' || s.qtype === 'number') r.valor = (document.getElementById('cgIn')?.value || '').trim();
  }
  if (s.type === 'notas') { r.valor = (document.getElementById('cgIn')?.value || '').trim(); const ci = document.getElementById('cgIncl'); if (ci) r.incluir = ci.checked; }
  if (s.type === 'instrucao') r.feito = !!document.getElementById('cgFeito')?.checked;
}

function cartaoConhecimento(o) {
  o = { ...o, label: o.label || '' };
  const ic = iconeUri(o);
  return `<div style="background:#f6f8f7;border-left:3px solid ${esc(o.cor || '#6a4fb3')};border-radius:8px;padding:10px;margin-top:8px;">
    <div style="display:flex;gap:10px;align-items:center;">${ic ? `<img src="${ic}" alt="" style="width:44px;height:44px;">` : ''}<strong>${esc(o.label)}</strong></div>
    ${o.tema ? `<div style="margin-top:4px;">🔎 <b>Tema:</b> ${esc(o.tema)}</div>` : ''}
    ${(o.exemplos || []).length ? `<div style="margin-top:4px;">📌 <b>Situações que podem ter acontecido:</b><ul style="margin:4px 0 0 18px;">${o.exemplos.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
    ${o.pergunta ? `<div style="margin-top:4px;">❓ <b>Pergunta:</b> ${esc(o.pergunta)}</div>` : ''}
    ${o.extra ? `<div style="margin-top:4px;">📚 ${esc(o.extra)}</div>` : ''}</div>`;
}

// ─── Avaliação e tratamento em consultas separadas ───
// A "fronteira" é o primeiro passo de tratamento. Tudo antes é avaliação.
function cgFronteira(proto) {
  const i = (proto.steps || []).findIndex(x => x.type === 'tratpontos' || x.type === 'tratamento');
  return i;
}
function cgValidadeGuardada() { try { const v = localStorage.getItem('cg_validade_dias'); return v === null ? 60 : parseInt(v, 10); } catch (_) { return 60; } }
window.cgSoAvaliacao = function () {
  clearInterval(_t); lerAtual();
  const sel = document.getElementById('cgValidade');
  EX.validade = sel ? Math.max(0, parseInt(sel.value, 10) || 0) : 60;
  try { localStorage.setItem('cg_validade_dias', String(EX.validade)); } catch (_) {}
  const f = cgFronteira(EX.proto); if (f < 1) return;
  EX.fase = 'avaliacao';
  EX.proto = { ...EX.proto, steps: EX.proto.steps.slice(0, f) };
  cgConcluir();
};
const _cgExecutarBase = window.cgExecutar;
window.cgExecutar = async function (patientId, patientName, area, proto, protoId) {
  try {
    const f = cgFronteira(proto);
    if (f > 0 && patientId && !window.__previewMode) {
      const sn = await window.db().collection(`tenants/${window.tenantId()}/patients/${patientId}/reports`).where('tipo', '==', 'consulta_guiada').get();
      const ts = d => (d.generatedAt && d.generatedAt.toMillis ? d.generatedAt.toMillis() : 0);
      const todos = []; sn.forEach(d => { const r = d.data() || {}; const dd = r.dados || {}; if (dd.protocoloId === protoId && dd.respostas) todos.push({ id: d.id, t: ts(r), dd }); });
      const aval = todos.filter(x => x.dd.fase !== 'tratamento').sort((a, b) => b.t - a.t)[0];
      if (aval) {
        const dias = Math.max(0, Math.floor((Date.now() - aval.t) / 86400000));
        const data = new Date(aval.t).toLocaleDateString('pt-PT');
        const feitas = todos.filter(x => x.dd.fase === 'tratamento' && x.dd.origemId === aval.id).length;
        const val = (aval.dd.validadeDias === undefined || aval.dd.validadeDias === null) ? 60 : aval.dd.validadeDias;
        const expirou = val > 0 && dias > val;
        const restam = val > 0 ? val - dias : null;
        const area2 = area;
        const btnCont = `<button class="${expirou ? 'ghost' : 'primary'}" style="width:100%;margin-top:8px;" id="cgContinuar">${expirou ? '▶ Continuar mesmo assim, a partir da avaliação antiga' : '▶ Começar o tratamento a partir desta avaliação'}</button>`;
        const btnNova = `<button class="${expirou ? 'primary' : 'ghost'}" style="width:100%;margin-top:8px;" id="cgNova">🆕 Fazer uma nova avaliação</button>`;
        area2.innerHTML = `<div class="card">
          <h3 style="margin:0 0 6px;">Já existe uma avaliação deste método</h3>
          <p>Avaliação de <b>${data}</b> (há ${dias} dia${dias === 1 ? '' : 's'})${feitas ? ` · ${feitas} sessão(ões) de tratamento já feita(s) a partir dela` : ''}.</p>
          <p class="muted">${val === 0 ? 'Validade: sem limite.' : (expirou ? '' : `Válida por mais ${restam} dia${restam === 1 ? '' : 's'} (definiste ${val} dias).`)}</p>
          <p class="muted" style="font-size:.85em;">💡 Com o tempo a situação da pessoa muda; quanto mais antiga a avaliação, menos atual está.</p>
          ${expirou ? `<div style="background:#fff7e6;border:1px solid #f0d9a8;border-radius:8px;padding:8px 10px;margin:8px 0;">⚠️ A validade de ${val} dias terminou há ${dias - val} dia${dias - val === 1 ? '' : 's'}. Sugerimos uma nova avaliação, mas a decisão é tua.</div>` : ''}
          ${expirou ? btnNova + btnCont : btnCont + btnNova}
        </div>`;
        document.getElementById('cgNova').onclick = () => _cgExecutarBase(patientId, patientName, area, proto, protoId);
        document.getElementById('cgContinuar').onclick = () => {
          EX = { patientId, patientName, area, proto, protoId, i: f, resp: JSON.parse(JSON.stringify(aval.dd.respostas || {})), preview: false, fase: 'tratamento', origem: { id: aval.id, data } };
          while (EX.i < proto.steps.length - 1 && !cgVisivel(proto.steps[EX.i], EX.resp)) EX.i++;
          cgPasso();
        };
        return;
      }
    }
  } catch (e) { console.warn('cgExecutar continuação', e); }
  return _cgExecutarBase(patientId, patientName, area, proto, protoId);
};

function cgPasso() {
  const steps = EX.proto.steps || []; const s = steps[EX.i]; const r = EX.resp[s.id] || (EX.resp[s.id] = {});
  let corpo = '';
  if (s.type === 'pergunta') {
    if (s.qtype === 'text') corpo = `<textarea id="cgIn" rows="3" style="width:100%;">${esc(r.valor || '')}</textarea>`;
    else if (s.qtype === 'number') corpo = `<div style="display:flex;gap:8px;align-items:center;"><input id="cgIn" type="number" inputmode="decimal" step="any" value="${esc(r.valor || '')}" style="flex:1;font-size:1.2rem;"><span class="muted">${esc(s.unidade || '')}</span></div>`;
    else if (s.qtype === 'scale') corpo = `<div style="display:flex;flex-wrap:wrap;gap:6px;">${Array.from({ length: 11 }, (_, n) => `<button class="${r.valor === String(n) ? 'primary' : 'ghost'}" style="min-width:44px;" onclick="cgResp('${s.id}','${n}')">${n}</button>`).join('')}</div>`;
    else if (s.qtype === 'yesno') corpo = `<div style="display:flex;gap:8px;">${['Sim', 'Não'].map(v => `<button class="${r.valor === v ? 'primary' : 'ghost'}" style="flex:1;" onclick="cgResp('${s.id}','${v}')">${v}</button>`).join('')}</div>`;
    else corpo = `<div style="display:grid;gap:8px;">${(s.options || []).map(o => { const on = s.qtype === 'multi' ? (r.lista || []).includes(o) : r.valor === o; return `<button class="${on ? 'primary' : 'ghost'}" style="text-align:left;" onclick="cgResp('${s.id}',${JSON.stringify(o).replace(/"/g, '&quot;')},${s.qtype === 'multi'})">${esc(o)}</button>`; }).join('')}</div>`;
  } else if (s.type === 'escolha') {
    const sel = r.sel || [];
    corpo = `<div style="display:grid;gap:8px;">${(s.options || []).filter(o => o.label).map(o => `<button class="${sel.includes(o.id) ? 'primary' : 'ghost'}" style="text-align:left;" onclick="cgEscolher('${s.id}','${o.id}')">${sel.includes(o.id) ? '✔ ' : ''}${esc(o.label)}</button>`).join('')}</div>` +
      (s.options || []).filter(o => sel.includes(o.id)).map(cartaoConhecimento).join('');
  } else if (s.type === 'mapa') {
    const sel = r.sel || [];
    corpo = mapaHtml(s, 'run', sel) + `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">${(s.points || []).map((p, n) => `<button class="${sel.includes(p.id) ? 'primary' : 'ghost'}" style="padding:6px 10px;" onclick="cgEscolher('${s.id}','${p.id}')"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.cor || '#dc2626'};margin-right:6px;"></span>${n + 1}. ${esc(p.label)}</button>`).join('')}</div>` +
      (s.points || []).filter(p => sel.includes(p.id)).map(cartaoConhecimento).join('');
  } else if (s.type === 'tratpontos') {
    const todos = itensEncontrados(EX.proto, EX.resp, EX.i);
    const its = todos.some(temTrat) ? todos.filter(temTrat) : todos;
    corpo = its.length ? its.map(o => `<div style="background:#f6f8f7;border-left:3px solid ${esc(o.cor || '#6a4fb3')};border-radius:8px;padding:10px;margin-top:8px;">
        <strong>${esc(o.label)}</strong>
        ${(o.tratamento || []).length ? `<ol style="margin:6px 0 0 18px;">${o.tratamento.map(x => `<li style="margin-bottom:4px;">${esc(x)}</li>`).join('')}</ol>` : '<div class="muted" style="margin-top:4px;">Sem "o que fazer" definido para este ponto — pode acrescentá-lo ao editar o método.</div>'}
        ${o.afirmacao ? `<div style="margin-top:6px;font-style:italic;">💬 “${esc(o.afirmacao)}”</div>` : ''}${linkSeguro(o.link) ? `<div style="margin-top:6px;"><a href="${esc(o.link)}" target="_blank" rel="noopener">🔗 Abrir material de apoio</a></div>` : ''}</div>`).join('')
      : '<p class="muted">Ainda não marcou nenhum ponto nos passos anteriores. Volte atrás e marque os que encontrou.</p>';
    if (its.length && s.segundos > 0) corpo += `<div style="text-align:center;margin-top:12px;"><div id="cgTimer" style="font-size:2rem;font-weight:700;">${fmt(s.segundos)}</div><button class="ghost" onclick="cgTimer(${s.segundos})">⏱ Temporizador (por ponto)</button></div>`;
  } else if (s.type === 'instrucao') {
    corpo = `${s.texto ? `<div style="white-space:pre-wrap;">${esc(s.texto)}</div>` : ''}${s.imagem ? `<img src="${esc(s.imagem)}" style="max-width:100%;border-radius:8px;margin-top:8px;" alt="">` : ''}
      <label style="display:flex;gap:8px;align-items:center;margin-top:10px;"><input id="cgFeito" type="checkbox" style="width:auto;margin:0;" ${r.feito ? 'checked' : ''}> Feito</label>`;
  } else if (s.type === 'tratamento') {
    corpo = `<ol style="margin:0 0 8px 18px;">${(s.passos || []).map(p => `<li style="margin-bottom:6px;">${esc(p)}</li>`).join('')}</ol>` +
      (s.segundos > 0 ? `<div style="text-align:center;margin-top:8px;"><div id="cgTimer" style="font-size:2rem;font-weight:700;">${fmt(s.segundos)}</div><button class="ghost" onclick="cgTimer(${s.segundos})">⏱ Iniciar temporizador</button></div>` : '');
  } else {
    corpo = `<textarea id="cgIn" rows="4" style="width:100%;">${esc(r.valor || '')}</textarea>`;
    if (s.type === 'notas') {
      const inc = r.incluir !== undefined ? r.incluir : !!s.noRelatorio;
      corpo += `<label style="display:flex;gap:8px;align-items:center;margin-top:8px;"><input type="checkbox" id="cgIncl" style="width:auto;margin:0;" ${inc ? 'checked' : ''}><span>Incluir no relatório do paciente</span></label><div class="muted" style="font-size:.82rem;margin-top:2px;">Desmarcado: fica só nas Notas clínicas da ficha, privado.</div>`;
    }
  }
  const ultimo = EX.i === steps.length - 1;
  EX.area.innerHTML = `<div class="card">
    <div class="muted">Passo ${steps.slice(0, EX.i + 1).filter(x => cgVisivel(x, EX.resp)).length} de ${Math.max(steps.filter(x => cgVisivel(x, EX.resp)).length, 1)}</div>
    <div style="height:6px;background:#e2e8f0;border-radius:4px;margin:6px 0 12px;"><div style="height:6px;width:${Math.round(((EX.i + 1) / steps.length) * 100)}%;background:var(--primary);border-radius:4px;"></div></div>
    <h3 style="margin:0 0 6px;">${(CG_TIPOS[s.type] || {}).icone || ''} ${esc(s.title)}</h3>
    ${s.help ? `<p class="muted" style="margin-bottom:10px;">${esc(s.help)}</p>` : ''}
    ${corpo}
    <div class="row" style="margin-top:16px;">
      <button class="ghost" ${EX.i === 0 ? 'disabled' : ''} onclick="cgNav(-1)">← Anterior</button>
      <button class="primary" onclick="cgNav(1)">${ultimo ? '✅ Concluir e gerar relatório' : 'Seguinte →'}</button>
    </div>
    ${(!EX.fase && !EX.preview && cgFronteira(EX.proto) > 0 && EX.i === cgFronteira(EX.proto) - 1) ? `<div style="margin-top:10px;background:#f4f8f6;border:1px solid #d5e4dc;border-radius:8px;padding:10px;"><label style="display:block;font-weight:600;">Esta avaliação vale para tratamento durante quantos dias?</label><div style="display:flex;gap:8px;align-items:center;margin-top:6px;"><input id="cgValidade" type="number" min="0" max="999" inputmode="numeric" value="${cgValidadeGuardada()}" style="width:90px;"> <span>dias</span> <span class="muted" style="font-size:.85em;">(0 = sem limite)</span></div><div class="muted" style="font-size:.85em;margin-top:6px;">💡 Com o passar dos dias, o estado emocional e energético da pessoa muda. Quanto mais tempo passa, menos esta avaliação reflete a situação atual. Escolhe o prazo que faz sentido para ti.</div></div><button class="ghost" style="width:100%;margin-top:10px;" onclick="cgSoAvaliacao()">📄 Só a avaliação: gerar o relatório e deixar o tratamento para depois</button><div class="muted" style="font-size:.82rem;margin-top:4px;">Fica guardado na ficha. Mais tarde, ao iniciar este método, podes começar o tratamento a partir desta avaliação.</div>` : ''}
    </div>`;
}
const fmt = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
let _t = null;
window.cgTimer = (n) => { clearInterval(_t); let r = n; const el = document.getElementById('cgTimer'); _t = setInterval(() => { r--; const e = document.getElementById('cgTimer'); if (!e) { clearInterval(_t); return; } e.textContent = fmt(Math.max(0, r)); if (r <= 0) { clearInterval(_t); aviso('⏱ Tempo terminado.'); try { navigator.vibrate && navigator.vibrate(300); } catch (_) {} } }, 1000); if (el) el.textContent = fmt(r); };
window.cgResp = (id, v, multi) => {
  const r = EX.resp[id] || (EX.resp[id] = {});
  if (multi) { r.lista = r.lista || []; const k = r.lista.indexOf(v); if (k >= 0) r.lista.splice(k, 1); else r.lista.push(v); }
  else r.valor = v;
  lerAtual(); cgPasso();
};
window.cgEscolher = (id, oid) => {
  const s = EX.proto.steps.find(x => x.id === id); const r = EX.resp[id] || (EX.resp[id] = {}); r.sel = r.sel || [];
  if (s.type === 'mapa' || s.type === 'escolha') { /* ok */ }
  const k = r.sel.indexOf(oid);
  if (k >= 0) r.sel.splice(k, 1); else { if (!s.multi) r.sel = []; r.sel.push(oid); }
  lerAtual(); cgPasso();
};
window.cgNav = function (d) {
  clearInterval(_t); lerAtual();
  const n = EX.proto.steps.length; let j = EX.i + d;
  while (j >= 0 && j < n && !cgVisivel(EX.proto.steps[j], EX.resp)) j += d;
  if (d > 0 && j >= n) { cgConcluir(); return; }
  if (j < 0) j = EX.i;
  EX.i = Math.max(0, Math.min(n - 1, j)); cgPasso();
};

// ─── Relatório e plano (texto + documentos com a marca do subscritor) ───
const fmtT = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
const AVISO = 'Este documento é uma ferramenta de apoio no âmbito de uma terapia complementar e não substitui o aconselhamento médico ou psicológico.';

function selecionados(s, r) { return (s.type === 'mapa' ? (s.points || []) : (s.options || [])).filter(o => (r.sel || []).includes(o.id)); }

export function cgConstruir(proto, resp, nomePaciente, data) {
  proto = comVisiveis(proto, resp);
  const R = [], P = [];
  const titulo = proto.name || 'Consulta';
  for (const s of proto.steps || []) {
    const r = resp[s.id] || {};
    if (s.type === 'pergunta' && s.noRelatorio !== false) {
      const v = r.lista ? r.lista.join(', ') : (r.valor || '');
      if (v) R.push(`${s.title}: ${v}`);
    }
    if ((s.type === 'escolha' || s.type === 'mapa') && s.noRelatorio !== false) {
      const sel = selecionados(s, r);
      if (sel.length) {
        R.push(`\n${s.title.toUpperCase()}`);
        sel.forEach(o => {
          R.push(`• ${o.label}`);
          if (o.tema) R.push(`  Tema: ${o.tema}`);
          if ((o.exemplos || []).length) { R.push('  Situações que podem ter acontecido:'); o.exemplos.forEach(e => R.push(`   - ${e}`)); }
          if (o.pergunta) R.push(`  Pergunta para te questionares: ${o.pergunta}`);
          if (o.extra) R.push(`  Para saberes mais: ${o.extra}`);
        });
      }
    }
    if (s.type === 'tratpontos') {
      const its = itensEncontrados(proto, resp, (proto.steps || []).indexOf(s)).filter(temTrat);
      if (its.length) {
        const tt = its.map(o => textoTrat(o, s.segundos));
        if (s.noRelatorio) R.push(`\n${s.title.toUpperCase()}`, ...tt);
        if (s.noPlano !== false) P.push(`${s.title}\n` + tt.join('\n'));
      }
    }
    if (s.type === 'notas' && (r.incluir !== undefined ? r.incluir : s.noRelatorio) && r.valor) R.push(`\n${s.title}: ${r.valor}`);
    if (s.type === 'mapa' && s.noPlano) { const sel = selecionados(s, r); if (sel.length) P.push(`${s.title} — pontos a trabalhar:\n` + sel.map(o => `• ${o.label}`).join('\n')); }
    if (s.type === 'instrucao' && s.noPlano && (s.texto || s.imagem)) P.push(`${s.title}\n${s.texto || ''}`.trim());
    if (s.type === 'tratamento' && s.noPlano && (s.passos || []).length) P.push(`${s.title}\n` + s.passos.map((p, i) => `${i + 1}. ${p}`).join('\n') + (s.segundos > 0 ? `\n(Temporizador sugerido: ${fmtT(s.segundos)})` : ''));
  }
  const relatorio = `${titulo.toUpperCase()}\n${nomePaciente} · ${data}\n\n` + R.join('\n');
  const plano = P.length ? `PLANO / RECEITA\n${nomePaciente} · ${data}\n\n` + P.join('\n\n') : '';
  return { relatorio, plano, texto: relatorio + (plano ? '\n\n' + plano : '') };
}

function marcaAtual() {
  const m = (window.cgMarca && window.cgMarca()) || {};
  return { nome: m.nome || '', logo: m.logo || '', cor: /^#[0-9a-fA-F]{6}$/.test(m.cor || '') ? m.cor : '#1e3a8a' };
}
function cabecalho(titulo, nomePaciente, data, m) {
  return `<div style="background:${m.cor};color:#fff;border-radius:12px;padding:16px;margin-bottom:14px;display:flex;gap:14px;align-items:center;">
    ${m.logo ? `<img src="${esc(m.logo)}" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;background:#fff;flex-shrink:0;">` : ''}
    <div>${m.nome ? `<div style="font-size:0.78rem;letter-spacing:2px;font-weight:700;opacity:.9;">${esc(m.nome.toUpperCase())}</div>` : ''}
    <div style="font-size:1.2rem;font-weight:800;">${esc(titulo)}</div>
    <div style="font-size:0.85rem;opacity:.9;margin-top:2px;">${esc(nomePaciente)} · ${esc(data)}</div></div></div>`;
}
function cartaoDoc(o) {
  return `<div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-bottom:8px;break-inside:avoid;page-break-inside:avoid;">
    <div style="display:flex;gap:10px;align-items:center;">${iconeUri(o) ? `<img src="${iconeUri(o)}" alt="" style="width:40px;height:40px;">` : ''}<div style="font-weight:700;color:#0f172a;">${esc(o.label)}</div></div>
    ${o.tema ? `<div style="font-size:0.88rem;margin-top:3px;">🔎 <b>Tema:</b> ${esc(o.tema)}</div>` : ''}
    ${(o.exemplos || []).length ? `<div style="font-size:0.88rem;margin-top:3px;">📌 <b>Situações que podem ter acontecido:</b><ul style="margin:3px 0 0 18px;padding:0;">${o.exemplos.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
    ${o.pergunta ? `<div style="font-size:0.88rem;margin-top:3px;color:#1e3a8a;">❓ <b>Pergunta para te questionares:</b> ${esc(o.pergunta)}</div>` : ''}
    ${o.extra ? `<div style="font-size:0.86rem;margin-top:3px;color:#334155;">📚 <b>Para saberes mais:</b> ${esc(o.extra)}</div>` : ''}</div>`;
}
function cartaoTratDoc(o, m, seg) {
  return `<div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-bottom:8px;break-inside:avoid;page-break-inside:avoid;">
    <div style="font-weight:700;color:#0f172a;">${esc(o.label)}</div>
    ${(o.tratamento || []).length ? `<ol style="font-size:0.9rem;line-height:1.55;color:#334155;margin:4px 0 0 20px;">${o.tratamento.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
    ${o.afirmacao ? `<div style="font-size:0.9rem;margin-top:4px;color:${m.cor};font-style:italic;">“${esc(o.afirmacao)}”</div>` : ''}${linkSeguro(o.link) ? `<div style="font-size:0.9rem;margin-top:4px;"><a href="${esc(o.link)}" style="color:${m.cor};">🔗 Material de apoio</a></div>` : ''}
    ${seg > 0 ? `<div style="font-size:0.8rem;color:#64748b;margin-top:3px;">⏱ cerca de ${fmtT(seg)}</div>` : ''}</div>`;
}
export function cgDocumentos(proto, resp, nomePaciente, data, marca) {
  proto = comVisiveis(proto, resp);
  const m = marca || marcaAtual(); let rel = '', plano = '';
  for (const s of proto.steps || []) {
    const r = resp[s.id] || {};
    if (s.type === 'tratpontos') {
      const its = itensEncontrados(proto, resp, (proto.steps || []).indexOf(s)).filter(temTrat);
      if (its.length) {
        const bloco = `<h3 style="color:${m.cor};margin:16px 0 8px;font-size:1.02rem;break-after:avoid;">${esc(s.title)}</h3>` + its.map(o => cartaoTratDoc(o, m, s.segundos)).join('');
        if (s.noRelatorio) rel += bloco;
        if (s.noPlano !== false) plano += bloco;
      }
    }
    if (s.type === 'pergunta' && s.noRelatorio !== false) {
      const v = r.lista ? r.lista.join(', ') : (r.valor || '');
      if (v) rel += `<div style="font-size:0.92rem;margin:6px 0;"><b>${esc(s.title)}</b><br><span style="color:#334155;">${esc(v)}</span></div>`;
    }
    if ((s.type === 'escolha' || s.type === 'mapa') && s.noRelatorio !== false) {
      const sel = selecionados(s, r);
      if (sel.length) rel += `<h3 style="color:${m.cor};margin:16px 0 8px;font-size:1.02rem;break-after:avoid;">${esc(s.title)}</h3>` + (s.type === 'mapa' ? mapaHtml(s, 'doc', sel.map(o => o.id)) : '') + sel.map(cartaoDoc).join('');
    }
    if (s.type === 'notas' && (r.incluir !== undefined ? r.incluir : s.noRelatorio) && r.valor) rel += `<div style="margin-top:14px;"><b style="color:${m.cor};">${esc(s.title)}</b><p style="font-size:0.9rem;white-space:pre-wrap;color:#334155;margin-top:4px;">${esc(r.valor)}</p></div>`;
    if (s.type === 'mapa' && s.noPlano) {
      const sel = selecionados(s, r);
      if (sel.length) plano += `<h3 style="color:${m.cor};margin:16px 0 6px;font-size:1.02rem;break-after:avoid;">${esc(s.title)} — pontos a trabalhar</h3>${mapaHtml(s, 'doc', sel.map(o => o.id))}<ol style="font-size:0.9rem;color:#334155;margin:6px 0 0 20px;">${sel.map(o => `<li>${esc(o.label)}</li>`).join('')}</ol>`;
    }
    if (s.type === 'instrucao' && s.noPlano && (s.texto || s.imagem)) plano += `<h3 style="color:${m.cor};margin:16px 0 6px;font-size:1.02rem;break-after:avoid;">${esc(s.title)}</h3>${s.texto ? `<p style="font-size:0.9rem;white-space:pre-wrap;color:#334155;">${esc(s.texto)}</p>` : ''}${s.imagem ? `<img src="${esc(s.imagem)}" alt="" style="max-width:260px;border-radius:8px;">` : ''}`;
    if (s.type === 'tratamento' && s.noPlano && (s.passos || []).length) plano += `<h3 style="color:${m.cor};margin:16px 0 6px;font-size:1.02rem;break-after:avoid;">${esc(s.title)}</h3><ol style="font-size:0.9rem;line-height:1.55;color:#334155;margin:0 0 6px 20px;">${s.passos.map(p => `<li style="margin-bottom:4px;">${esc(p)}</li>`).join('')}</ol>${s.segundos > 0 ? `<div style="font-size:0.84rem;color:#64748b;">⏱ Temporizador sugerido: ${fmtT(s.segundos)}</div>` : ''}`;
  }
  const rodape = `<p style="font-size:0.74rem;color:#64748b;margin-top:18px;border-top:1px solid #e2e8f0;padding-top:8px;">${esc(AVISO)}</p>${m.nome ? `<div style="text-align:center;font-size:0.78rem;color:#64748b;margin-top:6px;">${esc(m.nome)}</div>` : ''}`;
  return {
    htmlRel: `<div>${cabecalho(proto.name || 'Consulta', nomePaciente, data, m)}${rel}${rodape}</div>`,
    htmlPlano: plano ? `<div>${cabecalho('O Teu Plano em Casa', nomePaciente, data, m)}${plano}${rodape}</div>` : ''
  };
}

// ─── PDF e envio ───
function carregarHtml2Pdf() {
  if (window.html2pdf) return Promise.resolve();
  if (carregarHtml2Pdf._p) return carregarHtml2Pdf._p;
  carregarHtml2Pdf._p = new Promise((ok, no) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    sc.onload = ok; sc.onerror = () => { carregarHtml2Pdf._p = null; no(new Error('Não consegui carregar o gerador de PDF.')); };
    document.head.appendChild(sc);
  });
  return carregarHtml2Pdf._p;
}
async function imagensParaDados(host) {
  for (const im of Array.from(host.querySelectorAll('img'))) {
    const src = im.getAttribute('src') || '';
    if (!src || src.startsWith('data:')) continue;
    try {
      const b = await (await fetch(src, { mode: 'cors' })).blob();
      im.src = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); });
    } catch (_) { im.remove(); }
  }
}
function nomeFicheiro(qual) {
  const n = String(EX.patientName || 'paciente').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${qual === 'plano' ? 'Plano' : 'Relatorio'}-${n}-${new Date().toISOString().slice(0, 10)}.pdf`;
}
window.cgPdf = async function (qual) {
  const html = qual === 'plano' ? EX.out.htmlPlano : EX.out.htmlRel;
  if (!html) { aviso('Não há conteúdo para este PDF.', true); return; }
  aviso('A preparar o PDF…');
  let wrap;
  try {
    await carregarHtml2Pdf();
    wrap = document.createElement('div'); wrap.style.cssText = 'position:fixed;left:-10000px;top:0;';
    const host = document.createElement('div');
    host.style.cssText = 'box-sizing:border-box;width:720px;background:#fff;padding:18px;color:#0f172a;font-family:system-ui,sans-serif;';
    host.innerHTML = html; wrap.appendChild(host); document.body.appendChild(wrap);
    await imagensParaDados(host);
    const nome = nomeFicheiro(qual);
    const blob = await window.html2pdf().set({ margin: [10, 8, 12, 8], filename: nome, image: { type: 'jpeg', quality: 0.9 },
      html2canvas: { scale: 1.6, useCORS: true, backgroundColor: '#ffffff', windowWidth: 720 }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['css', 'legacy'], avoid: ['li', 'img'] } }).from(host).outputPdf('blob');
    const f = new File([blob], nome, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: nome }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000); aviso('✅ PDF pronto: ' + nome);
  } catch (e) { console.error(e); aviso('Não consegui criar o PDF. ' + (e.message || ''), true); }
  finally { if (wrap) wrap.remove(); }
};
function telefoneWA() { const d = String((EX.contacto && EX.contacto.phone) || '').replace(/\D/g, ''); return !d ? '' : d.length === 9 ? '351' + d : d; }
function abrirLink(u) { if (window.openExternalLink) window.openExternalLink(u); else window.open(u, '_blank'); }
window.cgWhatsApp = (qual) => {
  const nome = String(EX.patientName || '').split(' ')[0];
  let t = `Olá ${nome}! ${qual === 'plano' ? 'Segue o teu plano em casa.' : 'Segue o teu relatório da consulta.'}\n\n` + (qual === 'plano' ? EX.out.plano : EX.out.relatorio);
  if (t.length > 3500) t = t.slice(0, 3400) + '\n\n[…] O documento completo segue em PDF.';
  abrirLink(`https://wa.me/${telefoneWA()}?text=${encodeURIComponent(t)}`);
};
window.cgEmail = (qual) => {
  const mail = (EX.contacto && EX.contacto.email) || '';
  const corpo = (qual === 'plano' ? EX.out.plano : EX.out.relatorio).slice(0, 1500) + '\n\n[…] O documento completo segue em anexo (PDF).';
  abrirLink(`mailto:${mail}?subject=${encodeURIComponent(qual === 'plano' ? 'O teu plano em casa' : 'O teu relatório da consulta')}&body=${encodeURIComponent(corpo)}`);
};
window.cgCopiar = (qual) => { const t = qual === 'plano' ? EX.out.plano : EX.out.relatorio; if (window.copiarTexto) window.copiarTexto(t, 'Texto copiado.'); else navigator.clipboard && navigator.clipboard.writeText(t); };

function blocoDoc(qual, titulo, html) {
  const b = (cor, txt, fn) => `<button onclick="${fn}" style="background:${cor};color:#fff;padding:11px 14px;border:none;border-radius:8px;font-weight:700;cursor:pointer;">${txt}</button>`;
  return `<div style="margin-bottom:20px;"><h3 style="margin:0 0 8px;">${titulo}</h3>
    <details style="margin-bottom:10px;"><summary style="cursor:pointer;font-weight:600;" class="muted">👁 Ver como fica</summary><div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-top:8px;">${html}</div></details>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">${b('#16a34a', '📄 PDF para enviar', `cgPdf('${qual}')`)}${b('#25D366', '📱 WhatsApp', `cgWhatsApp('${qual}')`)}${b('#1e3a8a', '✉️ E-mail', `cgEmail('${qual}')`)}<button class="ghost" onclick="cgCopiar('${qual}')">📋 Copiar texto</button></div></div>`;
}
// Relatório ilustrado (cores e nome do subscritor), com os mesmos dados do relatório normal.
export function cgModeloBonito(proto, resp, nomePaciente, data, marca) {
  proto = comVisiveis(proto, resp);
  const m = marca || marcaAtual();
  const blocos = [], resumo = [], plano = [], guia = [];
  const gAdd = (p, primeiro, grupo) => guia.push(primeiro ? { ...p, grupo } : p);
  for (const s of proto.steps || []) {
    const r = resp[s.id] || {};
    if (s.type === 'tratpontos') {
      const its = itensEncontrados(proto, resp, (proto.steps || []).indexOf(s)).filter(temTrat);
      if (its.length) {
        its.forEach((o, i) => gAdd({ badge: i + 1, titulo: o.label, subtitulo: o.tema || '', paras: (o.tratamento || []).map((x, k) => `${k + 1}. ${x}`), frase: o.afirmacao ? `“${o.afirmacao}”` : '' }, i === 0, '🌿 ' + s.title));
        const desc = (o) => [(o.tratamento || []).length ? o.tratamento.map((x, i) => `${i + 1}. ${x}`).join('\n') : '', o.afirmacao ? `Afirmação: “${o.afirmacao}”` : ''].filter(Boolean).join('\n');
        if (s.noRelatorio) blocos.push({ tipo: 'detalhe', icone: '🌿', titulo: s.title, intro: 'Toca em cada item para ver o que fazer.', itens: its.map(o => ({ nome: o.label, descricao: desc(o), exemplo: '' })) });
        if (s.noPlano !== false) plano.push({ rotulo: s.title, texto: its.map(o => `${o.label}: ${desc(o).replace(/\n/g, ' ')}`).join('  ') });
      }
    }
    if (s.type === 'pergunta' && s.noRelatorio !== false) {
      const v = r.lista ? r.lista.join(', ') : (r.valor || '');
      if (v) resumo.push(`${s.title}: ${v}`);
    }
    if ((s.type === 'escolha' || s.type === 'mapa') && s.noRelatorio !== false) {
      const sel = selecionados(s, r);
      if (sel.length && s.type === 'mapa') blocos.push({ tipo: 'mapa', icone: '🗺️', titulo: s.title + ' — mapa', html: mapaHtml(s, 'doc', sel.map(o => o.id)) });
      if (sel.length) blocos.push({ tipo: 'detalhe', icone: '🔎', titulo: s.title, intro: 'Toca em cada item para ver mais.', itens: sel.map(o => ({ nome: o.label, descricao: [o.tema ? 'Tema: ' + o.tema : '', o.pergunta ? 'Pergunta para te questionares: ' + o.pergunta : '', o.extra ? 'Para saberes mais: ' + o.extra : ''].filter(Boolean).join('\n'), exemplo: (o.exemplos || []).join(' · ') })) });
    }
    if (s.type === 'notas' && (r.incluir !== undefined ? r.incluir : s.noRelatorio) && r.valor) blocos.push({ tipo: 'texto', icone: '📝', titulo: s.title, paras: [r.valor] });
    if (s.type === 'mapa' && s.noPlano) { const sel = selecionados(s, r); if (sel.length) { plano.push({ rotulo: s.title + ' · pontos a trabalhar', texto: sel.map(o => o.label).join(', ') }); gAdd({ badge: '🎯', titulo: s.title + ' · pontos a trabalhar', paras: sel.map(o => '• ' + o.label) }, true, '🎯 ' + s.title); } }
    if (s.type === 'instrucao' && s.noPlano && s.texto) { plano.push({ rotulo: s.title, texto: s.texto }); gAdd({ badge: '📌', titulo: s.title, paras: String(s.texto).split(/\n+/).filter(Boolean) }, true, '📌 ' + s.title); }
    if (s.type === 'tratamento' && s.noPlano && (s.passos || []).length) s.passos.forEach((x, i) => gAdd({ badge: i + 1, titulo: x, subtitulo: s.segundos > 0 ? 'cerca de ' + fmtT(s.segundos) : '', paras: [] }, i === 0, '🌿 ' + s.title));
    if (s.type === 'tratamento' && s.noPlano && (s.passos || []).length) plano.push({ rotulo: s.title, texto: s.passos.map((p, i) => `${i + 1}. ${p}`).join('  ') + (s.segundos > 0 ? ` (temporizador sugerido: ${fmtT(s.segundos)})` : '') });
  }
  const antes = resumo.length ? [{ tipo: 'lista', icone: '📋', titulo: 'O que me contou', marca: '•', itens: resumo }] : [];
  const n1 = String(nomePaciente || '').trim().split(/\s+/)[0] || '';
  return rbModeloPessoal({ tema: 'geral', cor: m.cor, emoji: '🌿', titulo: proto.name || 'A sua consulta', nome: nomePaciente, nome1: n1, data, assinatura: m.nome || '',
    oQueFiz: 'a consulta «' + (proto.name || 'a sua consulta') + '»', antes, meio: blocos,
    proximos: guia.length ? [] : (plano.length ? plano.map(x => ({ rotulo: x.rotulo, texto: x.texto })) : []),
    depois: guia.length ? [{ tipo: 'guiado', icone: '🧭', titulo: 'O teu plano, passo a passo', intro: 'Faz um passo de cada vez. Quando acabares, toca em «Já fiz» e o passo fecha.', passos: guia }] : [], aviso: AVISO });
}
window.cgBonito = () => {
  const data = new Date().toLocaleDateString('pt-PT');
  try { rbPreVisualizar(cgModeloBonito(EX.proto, EX.resp, EX.patientName, data)); } catch (e) { console.error(e); aviso('Não consegui abrir o relatório ilustrado.', true); }
};

function mostrarResultado(preview) {
  const o = EX.out;
  EX.area.innerHTML = `<div class="card">
    <h2>${preview ? '🔎 Pré-visualização do resultado' : '✅ Consulta guardada na ficha'}</h2>
    ${preview ? '<p class="muted" style="margin-bottom:10px;">Nada disto foi guardado.</p>' : ''}
    <button class="primary" style="width:100%;margin-bottom:14px;padding:12px;" onclick="cgBonito()">✨ Ver relatório ilustrado (bonito e interativo)</button>
    ${blocoDoc('rel', '1 · Relatório do paciente', o.htmlRel)}
    ${o.htmlPlano ? blocoDoc('plano', '2 · Plano / receita em casa', o.htmlPlano) : '<p class="muted">Esta consulta não tem plano em casa (marque "incluir no plano" nos passos que quiser).</p>'}
    <p class="muted" style="text-align:center;">O PDF fica pronto a enviar: no telemóvel abre a partilha (WhatsApp, e-mail…); no computador é descarregado.</p>
    <div style="margin-top:14px;">${preview ? `<button class="ghost" onclick="renderView('protocols')">✕ Fechar</button>` : (EX.patientId ? `<button class="ghost" onclick="viewPatient('${EX.patientId}')">👤 Voltar à ficha do paciente</button>` : '')}</div></div>`;
}


// Resumo estruturado de uma consulta guiada (para comparar sessões e ver evolução sem depender do texto)
function cgResumo(proto, resp) {
  const out = [];
  passosVisiveis(proto, resp).forEach(s => {
    const r = (resp || {})[s.id] || {};
    if (s.type === 'pergunta') {
      const esc = s.qtype === 'scale' || s.qtype === 'number'; const un = s.qtype === 'number' ? (s.unidade || '') : '';
      const v = s.qtype === 'multi' ? (r.lista || []).join(', ') : (r.valor == null ? '' : String(r.valor));
      if (v !== '') out.push({ t: s.title, k: esc ? 'escala' : 'texto', v, ...(un ? { u: un } : {}) });
    } else if (s.type === 'escolha' || s.type === 'mapa') {
      const lista = (s.type === 'mapa' ? (s.points || []) : (s.options || [])).filter(o => (r.sel || []).includes(o.id)).map(o => o.label).filter(Boolean);
      if (lista.length) out.push({ t: s.title, k: 'itens', l: lista });
    } else if (s.type === 'notas' && r.valor) out.push({ t: s.title, k: 'texto', v: String(r.valor).slice(0, 400) });
  });
  return out;
}
window.cgResumo = cgResumo;

async function cgConcluir() {
  const data = new Date().toLocaleDateString('pt-PT');
  const t = cgConstruir(EX.proto, EX.resp, EX.patientName, data);
  const docs = cgDocumentos(EX.proto, EX.resp, EX.patientName, data);
  EX.out = { ...t, ...docs };
  const prev = EX.preview;
  if (!prev && EX.patientId) {
    try { const sn = await window.db().doc(`tenants/${window.tenantId()}/patients/${EX.patientId}`).get(); EX.contacto = sn.data() || {}; } catch (_) { EX.contacto = {}; }
    if (window.guardarNaFicha) {
      let bonito = ''; try { bonito = rbFragmento(cgModeloBonito(EX.proto, EX.resp, EX.patientName, data)); } catch (_) {}
      const ok = await window.guardarNaFicha(EX.patientId, { tipo: 'consulta_guiada', titulo: EX.proto.name + (EX.fase === 'avaliacao' ? ' — avaliação' : EX.fase === 'tratamento' ? ' — tratamento' : ''), texto: t.texto, reportHtml: bonito,
        dados: JSON.parse(JSON.stringify({ protocoloId: EX.protoId || '', fase: EX.fase || 'completa', origemId: (EX.origem && EX.origem.id) || '', validadeDias: EX.validade === undefined ? null : EX.validade, origemData: (EX.origem && EX.origem.data) || '', resumo: cgResumo(EX.proto, EX.resp), respostas: EX.resp, relatorio: t.relatorio, plano: t.plano, htmlRelatorio: docs.htmlRel, htmlPlano: docs.htmlPlano, data })) });
      if (!ok) aviso('⚠️ Não consegui gravar na ficha. Copie o relatório antes de sair.', true);
      // Relato do paciente e notas clínicas (passos "notas" privados) → Notas clínicas da ficha.
      try {
        if (window.anexarNotasClinicas) {
          const linhas = EX.proto.steps.filter(st => st.type === 'notas').map(st => ({ rotulo: st.title, valor: (EX.resp[st.id] && EX.resp[st.id].valor) || '' })).filter(l => l.valor);
          if (linhas.length) await window.anexarNotasClinicas(EX.patientId, EX.proto.name, linhas);
        }
      } catch (_) {}
    }
  }
  mostrarResultado(prev);
}
