/* Instalar a Sala de Estudo como app no telemóvel (ecrã inicial, ecrã inteiro). */
let pedido = null;
const ja = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedido = e; });
window.addEventListener('appinstalled', () => { pedido = null; });

export function prepararApp(nome){
  try {
    const base = new URL('.', location.href).href;
    const manifest = {
      name: 'Sala de Estudo — ' + (nome || 'Escola de Reiki'),
      short_name: 'Escola de Reiki',
      description: 'A tua sala de estudo e templo de paz.',
      start_url: location.href.split('#')[0],
      scope: base,
      display: 'standalone',
      background_color: '#faf6ef',
      theme_color: '#8a5518',
      icons: [
        { src: base + 'sala-icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: base + 'sala-icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: base + 'sala-icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    };
    /* Ficheiro fixo (o Android só cria a app a partir de um ficheiro real); o código do aluno fica guardado no telemóvel */
    const url = base + 'sala.webmanifest';
    let l = document.querySelector('link[rel="manifest"]');
    if (!l){ l = document.createElement('link'); l.rel = 'manifest'; document.head.appendChild(l); }
    l.href = url;
    let a = document.querySelector('link[rel="apple-touch-icon"]');
    if (!a){ a = document.createElement('link'); a.rel = 'apple-touch-icon'; document.head.appendChild(a); }
    a.href = base + 'sala-icon-180.png';
    const m = document.createElement('meta'); m.name = 'theme-color'; m.content = '#8a5518'; document.head.appendChild(m);
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sala-sw.js').catch(() => {});
  } catch(e){ console.warn('app: preparação falhou', e); }
}

export const jaInstalada = ja;
export function podeInstalar(){ return !ja(); }

/* Aberto dentro do WhatsApp, Facebook, Instagram, Messenger…: aí não dá para instalar */
export function dentroDeOutraApp(){
  return /FBAN|FBAV|FB_IAB|Instagram|Messenger|WhatsApp|Line\/|; wv\)|MicroMessenger|TikTok/i.test(navigator.userAgent || '');
}
export function ehIOS(){ return /iphone|ipad|ipod/i.test(navigator.userAgent || ''); }
export function haPedido(){ return !!pedido; }

window.__instalarApp = async function(){
  if (dentroDeOutraApp()){
    const t = 'Estás a abrir a sala dentro de outra app (WhatsApp, Facebook…). Toca nos 3 pontinhos ⋮ em cima e escolhe «Abrir no Chrome» (no iPhone: «Abrir no Safari»). Depois carrega outra vez em Instalar.';
    window.__aviso ? window.__aviso(t) : alert(t); return;
  }
  if (pedido){
    pedido.prompt();
    try { await pedido.userChoice; } catch(e){}
    pedido = null;
    return;
  }
  if (ja()){ const t = 'A app já está instalada neste telemóvel. Procura o ícone «Escola de Reiki» no ecrã principal. 🌿'; window.__aviso ? window.__aviso(t) : alert(t); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const txt = ios
    ? 'No iPhone ou iPad: toca no botão Partilhar (o quadrado com a seta, em baixo) e escolhe "Adicionar ao ecrã principal".'
    : 'No telemóvel: abre o menu do browser (os três pontos) e escolhe "Instalar app" ou "Adicionar ao ecrã inicial".';
  window.__aviso ? window.__aviso(txt) : alert(txt);
};
