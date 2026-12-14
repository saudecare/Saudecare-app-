/* «Senti algo nas mãos» — guia simples para o aluno perceber o que sente
   durante o autotratamento dos 21 dias. Linguagem calma, sem assustar. */

export const POSICOES = [
  { id: 'cabeca',   ic: '👑', nome: 'Topo da cabeça',        chakra: 'Coronário',        sig: 'Ligação ao lado espiritual, à confiança na vida e à paz interior. Costuma mexer aqui quando a mente anda cheia ou quando pedes orientação.' },
  { id: 'testa',    ic: '👁️', nome: 'Testa e olhos',         chakra: 'Terceira Visão',   sig: 'Intuição, clareza e pensamentos. Muitas vezes reage quando andas a pensar demais ou a tentar perceber uma situação.' },
  { id: 'garganta', ic: '🗣️', nome: 'Garganta',              chakra: 'Laríngeo',         sig: 'Expressão e comunicação. Fala de coisas que ficaram por dizer, de te fazeres ouvir e de dizer a tua verdade com calma.' },
  { id: 'coracao',  ic: '💚', nome: 'Peito e coração',       chakra: 'Cardíaco',         sig: 'Amor, perdão, saudades e relações. É comum sentir muito aqui: é o centro das emoções e do carinho por ti e pelos outros.' },
  { id: 'estomago', ic: '☀️', nome: 'Estômago',              chakra: 'Plexo Solar',      sig: 'Força pessoal, autoestima e controlo. Reage quando há ansiedade, preocupações ou vontade de ter tudo sob controlo.' },
  { id: 'barriga',  ic: '🧡', nome: 'Barriga (abaixo do umbigo)', chakra: 'Sacral',      sig: 'Criatividade, prazer de viver e emoções guardadas. Ajuda a soltar o que pesa e a voltar a sentir alegria.' },
  { id: 'raiz',     ic: '❤️', nome: 'Base (ancas e virilhas)', chakra: 'Raiz',          sig: 'Segurança, chão e sobrevivência (casa, dinheiro, trabalho). Aterra-te e dá estabilidade.' },
  { id: 'ombros',   ic: '🤲', nome: 'Ombros e costas',       chakra: 'Zona de carga',    sig: 'Responsabilidades e pesos que carregas. Costuma aliviar quando aprendes a pousar o que não é teu.' },
  { id: 'joelhos',  ic: '🦵', nome: 'Joelhos e pernas',      chakra: 'Caminho',          sig: 'Avançar, mudar e confiar no caminho. Reage quando há medo de dar o próximo passo.' },
  { id: 'pes',      ic: '🦶', nome: 'Pés',                   chakra: 'Ligação à Terra',  sig: 'Aterramento e presença. Ajuda a sair da cabeça e a sentir-te mais calmo e com os pés no chão.' }
];

export const SENSACOES = [
  { id: 'calor',   ic: '🔥', nome: 'Calor',              sig: 'A energia está a ser recebida com força nesta zona. É dos sinais mais comuns e bons: o corpo está a aceitar o cuidado.' },
  { id: 'frio',    ic: '❄️', nome: 'Frio ou fresco',     sig: 'Pode ser um bloqueio a soltar-se ou uma zona que estava cansada. Fica mais um pouco: muitas vezes o frio dá lugar a calor.' },
  { id: 'formig',  ic: '✨', nome: 'Formigueiro',         sig: 'Sinal de energia a circular e a desbloquear. É a forma como as mãos sentem o movimento.' },
  { id: 'pulsar',  ic: '💓', nome: 'Pulsar ou latejar',  sig: 'A zona está a reequilibrar-se, como se estivesse a "respirar". Deixa as mãos até acalmar.' },
  { id: 'vibra',   ic: '〰️', nome: 'Vibração',           sig: 'Energia em movimento forte. Fica tranquilo e respira devagar: está a trabalhar.' },
  { id: 'peso',    ic: '🪨', nome: 'Peso ou cansaço',    sig: 'Pode ser algo antigo a vir ao de cima para sair. Respira fundo e imagina esse peso a descer para a terra.' },
  { id: 'dor',     ic: '🌧️', nome: 'Dor ou desconforto', sig: 'Às vezes uma zona mais carregada fica sensível enquanto se liberta. Não forces: fica com as mãos mais leves. Se for uma dor física que já tinhas ou que não passa, fala com o teu médico, o Reiki acompanha mas não substitui.' },
  { id: 'emocao',  ic: '💧', nome: 'Vontade de chorar',  sig: 'Emoções guardadas a sair. É bonito e faz bem: deixa vir, sem te julgares.' },
  { id: 'sono',    ic: '😴', nome: 'Sono ou bocejos',     sig: 'O corpo está a relaxar a fundo e a libertar tensão. Se adormeceres, não faz mal.' },
  { id: 'nada',    ic: '🌿', nome: 'Não senti nada',      sig: 'Está tudo bem! A energia trabalha na mesma. Com os dias, as mãos ficam mais sensíveis. Não compares com ninguém.' }
];

export function respostaSentir(pid, sid){
  const p = POSICOES.find(x => x.id === pid), s = SENSACOES.find(x => x.id === sid);
  if (!p || !s) return null;
  return { titulo: s.ic + ' ' + s.nome + ' · ' + p.ic + ' ' + p.nome, chakra: p.chakra, sensacao: s.sig, posicao: p.sig };
}
