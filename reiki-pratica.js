/* =========================================================================
   PRÁTICA DE AUTOAPLICAÇÃO — Escola de Reiki · Hikari Fafe
   -------------------------------------------------------------------------
   Um passo especial do percurso de cada nível: o autotratamento diário
   durante vários dias (21 por defeito), com calendário, plano por semana
   e, se o Mestre os juntar, áudios de meditação guiada.

   Todos os níveis têm 3 meditações guiadas de autoaplicação, uma por cada
   semana (7 dias) dos 21 dias. São mais importantes no Nível 1, que entra a
   seguir ao módulo 5 (Autotratamento e Cho Ku Rei). Níveis 2, 3A e 3B:
   desafio de autoaplicação obrigatório, com as mesmas 3 meditações.

   O Mestre pode editar tudo na app (Conteúdo → Módulos → Prática de
   autoaplicação). O que ele guardar fica em reikiModules/{nivel}-pratica
   e ganha sobre estes textos de origem.
   ========================================================================= */

export function praticaId(nivel){ return String(nivel) + '-pratica'; }

const SEMANAS_N1 = [
  { titulo: 'Semana 1 · Guiada (Meditação 1)',
    texto: 'Nos 7 primeiros dias, faz o autotratamento com a Meditação guiada 1, todos os dias. Deixa-te levar pela voz. O objetivo desta semana é criar o hábito e aprender o caminho das mãos.' },
  { titulo: 'Semana 2 · Guiada (Meditação 2)',
    texto: 'Nos dias 8 a 14, acompanha-te com a Meditação guiada 2. Já conheces o caminho: repara no que as tuas mãos sentem (calor, formigueiro, pulsar) e escreve uma palavra no fim.' },
  { titulo: 'Semana 3 · Guiada (Meditação 3) e intuição',
    texto: 'Nos dias 15 a 21, usa a Meditação guiada 3. Quando te sentires preparado, faz também sozinho, seguindo a tua intuição: pousa as mãos onde sentires que é preciso e fica o tempo que te parecer certo.' }
];

const SEMANAS_OUTROS = [
  { titulo: 'Semana 1 · Rotina (Meditação 1)',
    texto: 'Escolhe a hora que consegues manter e faz o autotratamento todos os dias, com o que já sabes. Se quiseres apoio, usa a Meditação guiada 1. Mesmo cinco minutos contam.' },
  { titulo: 'Semana 2 · Aprofundar (Meditação 2)',
    texto: 'Acrescenta o que fores aprendendo nos módulos deste nível. A Meditação guiada 2 pode acompanhar-te. Repara no que muda em ti de um dia para o outro e escreve uma palavra.' },
  { titulo: 'Semana 3 · Por intuição (Meditação 3)',
    texto: 'Faz sem esquemas, seguindo a tua intuição: onde pousar as mãos, quanto tempo ficar, como terminar. A Meditação guiada 3 está lá se precisares. A prática passa a ser tua.' }
];
/* As 3 meditações guiadas de autoaplicação (uma por semana). O Mestre pode trocar os links na app. */
const MEDITACOES = [
  { titulo: 'Meditação guiada 1 · Semana 1 (dias 1 a 7)', url: 'https://youtu.be/DDTo7sHgsUY' },
  { titulo: 'Meditação guiada 2 · Semana 2 (dias 8 a 14)', url: 'https://youtu.be/ACJlmJtdsUg' },
  { titulo: 'Meditação guiada 3 · Semana 3 (dias 15 a 21)', url: 'https://youtu.be/K0bHBWB0Fh0' }
];

const INTRO = {
  '1': 'Chegaste ao coração da prática. O Reiki aprende-se com as mãos, e as mãos aprendem a repetir. Durante 21 dias vais tratar-te todos os dias, o tempo que tiveres, mesmo que sejam só 5 minutos. Neste passo tens meditações guiadas para te acompanharem no início.',
  '2': 'A autoaplicação é obrigatória em todos os níveis, e é ela que dá raízes a tudo o que aprendes. Durante 21 dias, trata-te todos os dias, usando os símbolos à medida que os fores aprendendo.',
  '3A': 'Neste nível a prática diária aprofunda o teu trabalho interior. Durante 21 dias, trata-te todos os dias e leva para ela o que fores descobrindo nos módulos.',
  '3B': 'Antes de sintonizares outras pessoas, a tua própria prática tem de estar firme. Durante 21 dias, trata-te todos os dias, com a atenção e a presença de quem vai ensinar.'
};

const NOTA_N1 = 'O mais importante: assim que te sintas preparado, faz por ti e segue a tua intuição. As meditações são um apoio, não uma muleta. Se falhares um dia, retomas no seguinte, sem recomeçar a contagem.';
const NOTA_OUTROS = 'Se falhares um dia, retomas no seguinte, sem recomeçar a contagem. O que conta é a regularidade, não a perfeição.';

export function praticaPadrao(nivel){
  const n = String(nivel);
  const n1 = n === '1';
  return {
    id: praticaId(n), nivel: n, tipo: 'pratica', publicado: true, obrigatoria: true,
    titulo: n1 ? 'Os 21 dias de autotratamento' : 'Desafio de autoaplicação · 21 dias',
    subtitulo: n1 ? 'A prática que dá raízes ao Reiki' : 'Obrigatório em todos os níveis',
    dias: 21,
    depoisDe: n1 ? 5 : 1,
    intro: INTRO[n] || INTRO['2'],
    nota: n1 ? NOTA_N1 : NOTA_OUTROS,
    semanas: (n1 ? SEMANAS_N1 : SEMANAS_OUTROS).map(s => Object.assign({}, s)),
    audios: MEDITACOES.map(a => Object.assign({}, a)),
    capa: '', video: ''
  };
}

/* Junta o que o Mestre guardou com os textos de origem. */
export function mesclarPratica(nivel, d){
  const base = praticaPadrao(nivel);
  if (!d) return base;
  const p = Object.assign({}, base, d, { id: praticaId(nivel), nivel: String(nivel), tipo: 'pratica' });
  p.dias = Math.max(1, Math.min(90, Number(p.dias) || 21));
  p.depoisDe = Number.isFinite(Number(p.depoisDe)) ? Number(p.depoisDe) : base.depoisDe;
  p.obrigatoria = p.obrigatoria !== false;
  p.publicado = p.publicado !== false;
  /* se o Mestre ainda não juntou nenhum link próprio, valem as 3 meditações de origem */
  const guardados = Array.isArray(p.audios) ? p.audios : [];
  p.audios = (guardados.some(a => a && a.url) ? guardados : base.audios)
    .map(a => ({ titulo: String((a && a.titulo) || ''), url: String((a && a.url) || '') }));
  p.semanas = (Array.isArray(p.semanas) && p.semanas.length ? p.semanas : base.semanas)
    .map(s => ({ titulo: String((s && s.titulo) || ''), texto: String((s && s.texto) || '') }));
  return p;
}

export function semanaDe(dia){ return Math.max(1, Math.ceil(Number(dia) / 7)); }

/* Meditação sugerida para um dia: a da semana em que ele cai (1 por cada 7 dias). */
export function audioDoDia(p, dia){
  if (!p || !Array.isArray(p.audios)) return null;
  const a = p.audios[Math.min(semanaDe(dia), p.audios.length) - 1];
  return a && a.url ? a : null;
}

export function hojeISO(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

/* ─── Vídeo e áudio ─────────────────────────────────────────────────── */

const MIDIA_DIRETA = /\.(mp3|m4a|wav|ogg|aac|mp4|webm)(\?|#|$)/i;

function esc(s){
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Devolve o link "incorporável" do Drive ou do YouTube, ou '' se não for nenhum. */
export function urlEmbed(u){
  u = String(u || '').trim();
  let m = u.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
  m = u.match(/[?&]id=([^&#]+)/);
  if (m && /drive\.google\.com/.test(u)) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
  m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
  return '';
}

/* HTML do leitor. tipo: 'video' | 'audio'. */
export function midiaHtml(url, tipo){
  url = String(url || '').trim();
  if (!url) return '';
  const abrir = '<p class="nota" style="margin-top:6px;"><a href="' + esc(url) + '" target="_blank" rel="noopener">Abrir noutra janela</a> se não carregar aqui.</p>';
  if (MIDIA_DIRETA.test(url)){
    return tipo === 'audio'
      ? '<audio controls preload="none" data-off="' + esc(url) + '" src="' + esc(url) + '" style="width:100%;margin-top:8px;"></audio>'
        + '<button class="leve" data-offbtn="' + esc(url) + '" style="margin-top:6px;" onclick="__guardarOffline(this)">⬇️ Guardar para ouvir sem internet</button>' + abrir
      : '<video controls playsinline preload="metadata" src="' + esc(url) + '" style="width:100%;margin-top:8px;border-radius:10px;background:#000;"></video>' + abrir;
  }
  const emb = urlEmbed(url);
  if (!emb) return '<p style="margin-top:8px;"><a class="leve" style="display:inline-block;text-decoration:none;" href="' + esc(url) + '" target="_blank" rel="noopener">' + (tipo === 'audio' ? '🎧 Ouvir' : '▶️ Ver o vídeo') + '</a></p>';
  if (tipo === 'audio' && !/youtube/.test(emb)){
    return '<iframe src="' + esc(emb) + '" allow="autoplay" style="width:100%;height:150px;border:0;border-radius:10px;margin-top:8px;background:#f3ece0;"></iframe>' + abrir;
  }
  return '<div style="position:relative;padding-top:56.25%;margin-top:8px;"><iframe src="' + esc(emb)
    + '" allow="autoplay; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px;background:#000;"></iframe></div>' + abrir;
}


/* ---- Ouvir sem internet: guarda o ficheiro de áudio no telemóvel (só ficheiros diretos, ex.: .mp3) ---- */
const CACHE_AUDIO = 'sala-audio-v1';
async function guardado(url){
  try { return await (await caches.open(CACHE_AUDIO)).match(url); } catch(e){ return null; }
}
async function prepararOffline(raiz){
  if (typeof caches === 'undefined') return;
  for (const au of (raiz || document).querySelectorAll('audio[data-off]:not([data-ok])')){
    au.setAttribute('data-ok', '1');
    const url = au.getAttribute('data-off');
    const r = await guardado(url);
    const b = document.querySelector('button[data-offbtn="' + CSS.escape(url) + '"]');
    if (r){
      try { au.src = URL.createObjectURL(await r.blob()); } catch(e){}
      if (b){ b.textContent = '✅ Guardado: ouves sem internet'; b.disabled = true; }
    }
  }
}
window.__guardarOffline = async function(btn){
  const url = btn.getAttribute('data-offbtn');
  if (typeof caches === 'undefined'){ alert('Este telemóvel não permite guardar. Instala a app e tenta de novo.'); return; }
  btn.disabled = true; btn.textContent = '⏳ A guardar…';
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('http ' + res.status);
    await (await caches.open(CACHE_AUDIO)).put(url, res.clone());
    const au = document.querySelector('audio[data-off="' + CSS.escape(url) + '"]');
    if (au){ const t = au.currentTime; au.src = URL.createObjectURL(await res.blob()); au.currentTime = t; }
    btn.textContent = '✅ Guardado: ouves sem internet';
  } catch(e){
    btn.disabled = false; btn.textContent = '⬇️ Tentar guardar outra vez';
    alert('Não consegui guardar. Confirma que tens internet agora e tenta de novo.');
  }
};
if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined'){
  new MutationObserver(() => prepararOffline()).observe(document.documentElement, { childList: true, subtree: true });
}
