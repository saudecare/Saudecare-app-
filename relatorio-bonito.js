// Relatórios bonitos e interativos para enviar aos pacientes.
// Gera HTML autónomo (sem scripts): a interação é feita só com CSS (<details>, hover, animações),
// por isso funciona na pré-visualização, no portal do paciente (innerHTML) e na impressão/PDF.
// Todas as ilustrações são SVG desenhados aqui. As fotos do próprio terapeuta entram em "imagens".

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl = s => esc(s).replace(/\n/g, '<br>');
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

const TEMAS = {
  cartas:  { a: '#5b2a86', b: '#c0398b', c: '#f6c453', fundo: '#fbf6ff', emoji: '🔮' },
  triagem: { a: '#0f6b73', b: '#4aa3c7', c: '#f3b85c', fundo: '#f3fbfb', emoji: '🌿' },
  alma:    { a: '#7a3d12', b: '#d98b2b', c: '#f7dc8a', fundo: '#fffaf1', emoji: '🌟' },
  geral:   { a: '#2f5d8a', b: '#6aa7d6', c: '#f4c76b', fundo: '#f5f9fd', emoji: '✨' }
};

const CSS = `
.rbx .ficha{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}.rbx .ficha div{font-size:14px;line-height:1.3}.rbx .ficha small{display:block;color:var(--mut);font-size:11px;text-transform:uppercase;letter-spacing:.5px}.rbx .ficha .l{grid-column:1/-1}
.rbx .dest{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}.rbx .dest .chip{background:linear-gradient(135deg,var(--c),#fff);border-radius:14px;padding:8px 12px;font-size:14px}.rbx .dest .chip small{display:block;color:var(--mut);font-size:11px;text-transform:uppercase;letter-spacing:.4px}
.rbx .zona{border-left:4px solid var(--b);background:#fbfaff;border-radius:12px;padding:10px 12px;margin:10px 0}.rbx .zona h3{margin:0 0 2px;font-size:15px;color:var(--a)}.rbx .zona .sub{margin:0 0 8px;font-size:12.5px;color:var(--mut)}
.rbx .zona .kv{margin:6px 0;font-size:14px}.rbx .zona .kv b{color:var(--a)}
.rbx .orient{counter-reset:o;list-style:none;margin:0;padding:0}.rbx .orient li{counter-increment:o;position:relative;padding:8px 8px 8px 40px;margin:6px 0;background:#f6f1fb;border-radius:12px;font-size:14.5px}.rbx .orient li:before{content:counter(o);position:absolute;left:10px;top:7px;width:22px;height:22px;border-radius:50%;background:var(--a);color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}
.rbx{--a:#5b2a86;--b:#c0398b;--c:#f6c453;--fundo:#fbf6ff;--tx:#2b2236;--mut:#6d6477;font-family:'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;color:var(--tx);background:var(--fundo);border-radius:22px;overflow:hidden;max-width:760px;margin:0 auto;line-height:1.55;box-shadow:0 10px 40px rgba(60,30,90,.18)}
.rbx *{box-sizing:border-box}
.rbx .hero{position:relative;padding:34px 22px 56px;color:#fff;text-align:center;background:linear-gradient(135deg,var(--a),var(--b));overflow:hidden}
.rbx .hero svg.estrelas{position:absolute;inset:0;width:100%;height:100%;opacity:.55}
.rbx .hero .emo{font-size:46px;display:block;animation:rbfloat 4s ease-in-out infinite}
.rbx .hero h1{margin:6px 0 4px;font-size:25px;letter-spacing:.3px}
.rbx .hero p{margin:2px 0;opacity:.92;font-size:14px}
.rbx .hero .onda{position:absolute;left:0;right:0;bottom:-1px;height:34px}
.rbx .corpo{padding:6px 16px 22px}
.rbx .bloco{background:#fff;border-radius:18px;padding:16px 16px 14px;margin:14px 0;box-shadow:0 3px 14px rgba(60,30,90,.09);animation:rbsobe .6s ease both}
.rbx .bloco h2{margin:0 0 10px;font-size:17px;color:var(--a);display:flex;align-items:center;gap:8px}
.rbx .bloco h2 .ic{display:inline-flex;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--c),#fff);font-size:16px}
.rbx .bloco p{margin:6px 0;font-size:15px}
.rbx .mut{color:var(--mut);font-size:13px}
.rbx .cartas{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:6px 0 4px}
.rbx .cartaBox{width:118px;text-align:center;perspective:700px}
.rbx .cartaBox svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 8px rgba(40,20,60,.28));transition:transform .35s ease;animation:rbvira .9s ease both}
.rbx .cartaBox:hover svg{transform:translateY(-6px) rotate(-2deg) scale(1.05)}
.rbx .cartaBox .rot{font-size:12px;font-weight:700;color:var(--a);margin-top:6px}
.rbx .cartaBox .nm{font-size:12px;color:var(--mut)}
.rbx .cartaBox details{margin-top:4px;text-align:left}
.rbx .cartaBox summary{cursor:pointer;font-size:12px;color:var(--b);text-align:center;list-style:none}
.rbx .cartaBox summary::-webkit-details-marker{display:none}
.rbx .cartaBox details p{font-size:12px;background:var(--fundo);border-radius:10px;padding:6px 8px;margin:4px 0}
.rbx .gauge{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center}
.rbx .gauge svg{width:190px;height:auto}
.rbx .gauge .leg{flex:1;min-width:150px}
.rbx .gauge .leg b{font-size:22px;color:var(--a)}
.rbx .arco{stroke-dasharray:var(--len) 400;stroke-dashoffset:var(--len);animation:rbarco 1.4s .2s ease forwards}
.rbx .barra{margin:9px 0}
.rbx .barra .t{display:flex;justify-content:space-between;font-size:14px;gap:8px}
.rbx .barra .t b{font-weight:600}
.rbx .barra .t span{color:var(--mut);white-space:nowrap}
.rbx .trilho{height:14px;border-radius:99px;background:#efe9f5;overflow:hidden;margin-top:4px}
.rbx .enche{height:100%;border-radius:99px;width:var(--w);background:linear-gradient(90deg,var(--c),var(--b),var(--a));animation:rbenche 1.2s ease both;transform-origin:left}
.rbx .barra .nota{font-size:12.5px;color:var(--mut);margin-top:2px}
.rbx .radar{display:block;margin:0 auto;max-width:330px;width:100%;height:auto}
.rbx .radar .area{fill:rgba(192,57,139,.28);stroke:var(--b);stroke-width:2;animation:rbfade 1.2s ease both}
.rbx .caminhos{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.rbx .placa{flex:1 1 130px;max-width:210px;border-radius:14px;padding:10px 8px;text-align:center;font-size:13px;color:#fff;position:relative;transition:transform .25s}
.rbx .placa:hover{transform:translateY(-4px) rotate(-1deg)}
.rbx .placa b{display:block;font-size:22px}
.rbx .placa.aberto{background:linear-gradient(135deg,#2f9e6b,#7bd389)}
.rbx .placa.fechado{background:linear-gradient(135deg,#b4483c,#e58b6b)}
.rbx .placa.meio{background:linear-gradient(135deg,#d99a1e,#f3cf6b);color:#4a3200}
.rbx .lista{list-style:none;margin:0;padding:0}
.rbx .lista li{padding:8px 10px 8px 34px;margin:6px 0;border-radius:12px;background:var(--fundo);position:relative;font-size:14.5px}
.rbx .lista li:before{content:attr(data-i);position:absolute;left:9px;top:7px;font-size:16px}
.rbx .passos{position:relative;margin:4px 0 0 10px;padding-left:22px;border-left:3px dashed var(--b)}
.rbx .passo{position:relative;margin:0 0 14px}
.rbx .passo:before{content:'';position:absolute;left:-31px;top:3px;width:14px;height:14px;border-radius:50%;background:var(--c);border:3px solid var(--a);animation:rbpulso 2.4s infinite}
.rbx .passo b{color:var(--a)}
.rbx details.det{border:1px solid #eadff3;border-radius:12px;margin:7px 0;background:#fff;transition:box-shadow .2s}
.rbx details.det[open]{box-shadow:0 4px 14px rgba(91,42,134,.14)}
.rbx details.det summary{cursor:pointer;padding:9px 12px;font-weight:600;font-size:14.5px;color:var(--a);list-style:none;display:flex;justify-content:space-between;gap:8px;align-items:center}
.rbx details.det summary::-webkit-details-marker{display:none}
.rbx details.det summary:after{content:'ℹ️';font-size:14px}
.rbx details.det .in{padding:0 12px 10px;font-size:14px}
.rbx details.det .in i{display:block;margin-top:5px;color:var(--mut)}
.rbx .nums{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.rbx .num{width:46%;min-width:140px;background:var(--fundo);border-radius:16px;padding:10px 8px;text-align:center;animation:rbvira .8s ease both}
.rbx .num summary{cursor:pointer;list-style:none;display:flex;flex-direction:column;align-items:center;gap:6px}
.rbx .num summary::-webkit-details-marker{display:none}
.rbx .bola{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#fff;background:radial-gradient(circle at 30% 25%,var(--c),var(--b) 55%,var(--a));box-shadow:0 4px 10px rgba(60,30,90,.3);transition:transform .3s}
.rbx .num:hover .bola{transform:scale(1.12) rotate(8deg)}
.rbx .num .nr{font-size:12.5px;font-weight:600;color:var(--a)}
.rbx .num p{font-size:12.5px;margin:6px 0 0;text-align:left}
.rbx .figuras{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin:6px 0}.rbx .figuras figure{margin:0;text-align:center}.rbx .figuras img{max-width:100%;height:auto;border-radius:14px;box-shadow:0 4px 12px rgba(0,0,0,.18)}.rbx .figuras figcaption{font-size:12px;opacity:.8;margin-top:4px}
.rbx .galeria{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.rbx .galeria img{max-width:100%;width:220px;border-radius:14px;box-shadow:0 4px 12px rgba(0,0,0,.18)}
.rbx .msg{background:linear-gradient(135deg,#fff,var(--fundo));border:2px dashed var(--b);border-radius:18px;padding:16px;margin:14px 0}
.rbx .msg h2{margin:0 0 6px;font-size:16px;color:var(--a)}
.rbx .rodape{text-align:center;padding:14px 18px 22px;font-size:12px;color:var(--mut)}
.rbx .rodape .ass{font-size:15px;color:var(--a);font-weight:700;margin-bottom:6px}
.rbx .imprimir{display:block;margin:0 auto 6px;border:0;background:none}
.rbx .sent{display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:10px 12px;margin:6px 0}
.rbx .sent .em{font-size:28px;line-height:1.1}
.rbx .sent b{display:block;font-size:14.5px}
.rbx .sent small{display:block;font-weight:700;font-size:12px;margin:1px 0 3px}
.rbx .sent p{margin:0!important;font-size:14px!important}
.rbx .sent.ok{background:#e3f4e9}.rbx .sent.ok small{color:#1f7a42}
.rbx .sent.de{background:#fdf0d0}.rbx .sent.de small{color:#9a6b00}
.rbx .sent.bl{background:#fbe2df}.rbx .sent.bl small{color:#b23a30}
.rbx table.tab{width:100%;border-collapse:collapse;font-size:14px}
.rbx table.tab th{text-align:left;color:var(--a);border-bottom:2px solid var(--a);padding:6px}
.rbx table.tab td{padding:8px 6px;vertical-align:top;border-bottom:1px solid #f0e9f6}
.rbx table.tab td:first-child{font-weight:700;width:38%}
.rbx .qd{display:grid;gap:3px;align-items:center;margin-top:8px}
.rbx .qd .h{font-weight:700;text-align:center;color:var(--mut);font-size:12px}
.rbx .qd .n{font-size:13px}
.rbx .qd .c{border-radius:6px;padding:7px 2px;text-align:center;font-weight:700;font-size:11px}
.rbx .qd .c.ok{background:#e3f4e9;color:#1f7a42}.rbx .qd .c.de{background:#fdf0d0;color:#9a6b00}.rbx .qd .c.bl{background:#fbe2df;color:#b23a30}.rbx .qd .c.na{background:#f0f0f0;color:#888}
.rbx .pilha{display:flex;height:26px;border-radius:7px;overflow:hidden;margin:3px 0 10px}
.rbx .pilha span{display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:13px}
.rbx .pilha .ok{background:#2e9d57}.rbx .pilha .de{background:#e8a317}.rbx .pilha .bl{background:#d0453b}
.rbx .leg2{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--mut);margin-top:4px}
.rbx .leg2 i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px}
.rbx .gd{counter-reset:gf}
.rbx .gd .gi{font-size:14px;color:var(--mut);margin:0 0 6px}
.rbx .gd .gg{background:linear-gradient(135deg,var(--a),var(--b));color:#fff;border-radius:12px;padding:9px 12px;margin:16px 0 8px;font-weight:700;font-size:14px}
.rbx .gd .gp{position:relative;border:1px solid #eadff3;border-radius:14px;background:#fff;margin:8px 0;padding:10px 12px}
.rbx .gd .gc{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.rbx .gd .gc:checked{counter-increment:gf}
.rbx .gd .gcab{display:flex;align-items:center;gap:10px}
.rbx .gd .gn{flex:0 0 auto;min-width:30px;height:30px;border-radius:99px;background:var(--a);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;padding:0 4px}
.rbx .gd .gt{flex:1;min-width:0}.rbx .gd .gt b{display:block;font-size:15px;color:var(--a)}.rbx .gd .gt small{display:block;color:var(--mut);font-size:12.5px;line-height:1.35}
.rbx .gd .gbtn{flex:0 0 auto;cursor:pointer;border-radius:99px;padding:8px 13px;font-size:13px;font-weight:700;background:var(--fundo);color:var(--a);border:2px solid var(--a);user-select:none}
.rbx .gd .gbtn .s1{display:none}
.rbx .gd .gc:checked ~ .gcab .gbtn{background:#2e9d57;border-color:#2e9d57;color:#fff}
.rbx .gd .gc:checked ~ .gcab .gbtn .s0{display:none}.rbx .gd .gc:checked ~ .gcab .gbtn .s1{display:inline}
.rbx .gd .gc:checked ~ .gcab .gn{background:#2e9d57}
.rbx .gd .gc:checked ~ .gcorpo{display:none}
.rbx .gd .gcorpo{margin:8px 0 0 40px}.rbx .gd .gcorpo p{margin:5px 0;font-size:14px}
.rbx .gd .gcorpo .gq{background:var(--fundo);border-radius:10px;padding:7px 10px;font-style:italic}
.rbx .gd .gcorpo .gf{background:#f3ecfb;border-left:4px solid var(--b);border-radius:10px;padding:8px 10px;font-weight:600}
.rbx .gd .gm{margin-top:6px}.rbx .gd .gm summary{cursor:pointer;color:var(--b);font-size:13px;font-weight:600}.rbx .gd .gm>div{text-align:center;padding-top:6px}
.rbx .gd .gprog{background:#e3f4e9;color:#1f7a42;border-radius:12px;padding:9px 12px;margin:12px 0 2px;font-weight:700;font-size:14px;text-align:center}
.rbx .gd .gprog::before{content:"✅ " counter(gf) " de " attr(data-n) " passos feitos"}
@keyframes rbfloat{50%{transform:translateY(-7px)}}
@keyframes rbsobe{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes rbvira{from{opacity:0;transform:rotateY(90deg)}to{opacity:1;transform:none}}
@keyframes rbarco{to{stroke-dashoffset:0}}
@keyframes rbenche{from{width:0}}
@keyframes rbfade{from{opacity:0}}
@keyframes rbpulso{50%{box-shadow:0 0 0 7px rgba(192,57,139,.18)}}
@media print{.rbx{box-shadow:none;border-radius:0}.rbx *{animation:none!important}.rbx .arco{stroke-dashoffset:0!important}.rbx .bloco{break-inside:avoid}.rbx details.det .in{display:block}.rbx .gd .gc:checked ~ .gcorpo{display:block}.rbx .gd .gbtn,.rbx .gd .gprog{display:none}}
`;

// ---------- Ilustrações ----------
function estrelas() {
  let s = '';
  for (let i = 0; i < 26; i++) {
    const x = (i * 37 + 11) % 100, y = (i * 53 + 7) % 100, r = 0.5 + (i % 4) * 0.35;
    s += `<circle cx="${x}%" cy="${y}%" r="${r}" fill="#fff"/>`;
  }
  return `<svg class="estrelas" aria-hidden="true">${s}</svg>`;
}

const PIPS = {
  A: [[50, 70]], 2: [[50, 32], [50, 108]], 3: [[50, 32], [50, 70], [50, 108]],
  4: [[34, 32], [66, 32], [34, 108], [66, 108]], 5: [[34, 32], [66, 32], [50, 70], [34, 108], [66, 108]],
  6: [[34, 32], [66, 32], [34, 70], [66, 70], [34, 108], [66, 108]],
  7: [[34, 32], [66, 32], [50, 51], [34, 70], [66, 70], [34, 108], [66, 108]],
  8: [[34, 32], [66, 32], [50, 51], [34, 70], [66, 70], [50, 89], [34, 108], [66, 108]],
  9: [[34, 30], [66, 30], [34, 56], [66, 56], [50, 70], [34, 84], [66, 84], [34, 110], [66, 110]],
  10: [[34, 30], [66, 30], [50, 44], [34, 56], [66, 56], [34, 84], [66, 84], [50, 96], [34, 110], [66, 110]]
};
const SUIT = { paus: ['♣', '#1f2430'], copas: ['♥', '#c4252f'], espadas: ['♠', '#1f2430'], ouros: ['♦', '#c4252f'] };

export function rbCartaSVG(naipe, valor, pequena) {
  const [g, cor] = SUIT[naipe] || ['?', '#333'];
  const id = 'g' + Math.random().toString(36).slice(2, 8);
  let miolo = '';
  const v = String(valor);
  if (PIPS[v]) {
    const grande = v === 'A';
    miolo = PIPS[v].map(([x, y]) => `<text x="${x}" y="${y + (grande ? 16 : 7)}" font-size="${grande ? 52 : 20}" text-anchor="middle" fill="${cor}">${g}</text>`).join('');
  } else {
    // Figuras: moldura, coroa/estrela e naipe grande
    const coroa = v === 'K' ? 'M30 42 L38 28 L50 40 L62 28 L70 42 Z' : (v === 'Q' ? 'M32 42 Q50 20 68 42 Z' : 'M34 42 L50 26 L66 42 Z');
    miolo = `<rect x="22" y="22" width="56" height="96" rx="6" fill="none" stroke="${cor}" stroke-width="1.6" opacity=".6"/>
      <rect x="26" y="26" width="48" height="88" rx="4" fill="url(#${id}f)" opacity=".35"/>
      <path d="${coroa}" fill="#e7b73c" stroke="#8a6410" stroke-width="1.2" transform="translate(0,6)"/>
      <circle cx="50" cy="62" r="11" fill="#f4d9b8" stroke="${cor}" stroke-width="1"/>
      <text x="50" y="104" font-size="30" text-anchor="middle" fill="${cor}">${g}</text>`;
  }
  const canto = `<text x="9" y="20" font-size="15" font-weight="700" fill="${cor}" font-family="Georgia,serif">${esc(v)}</text><text x="9" y="34" font-size="13" fill="${cor}">${g}</text>`;
  return `<svg viewBox="0 0 100 140" role="img" aria-label="${esc(v)} ${g}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1ead9"/></linearGradient>
    <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7b73c"/><stop offset="1" stop-color="${cor}"/></linearGradient></defs>
    <rect x="1.5" y="1.5" width="97" height="137" rx="9" fill="url(#${id})" stroke="#cdbf9f" stroke-width="1.5"/>
    <rect x="5" y="5" width="90" height="130" rx="6" fill="none" stroke="#e5dcc4" stroke-width=".8"/>
    ${miolo}${canto}
    <g transform="rotate(180 50 70)">${canto}</g></svg>`;
}

function gauge(valor, cor1, cor2) {
  const v = clamp(Number(valor) || 0, 0, 100), len = 251.3;
  return `<svg viewBox="0 0 200 118" aria-hidden="true"><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="${cor1}"/><stop offset="1" stop-color="${cor2}"/></linearGradient></defs>
    <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#efe9f5" stroke-width="16" stroke-linecap="round"/>
    <path class="arco" style="--len:${(len * v / 100).toFixed(1)}" d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="url(#gg)" stroke-width="16" stroke-linecap="round"/>
    <text x="100" y="92" text-anchor="middle" font-size="30" font-weight="700" fill="${cor1}">${Math.round(v)}%</text></svg>`;
}

function radar(itens) {
  const n = itens.length; if (n < 3) return '';
  const cx = 160, cy = 160, R = 105;
  const pt = (i, f) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f]; };
  let grelha = '';
  [0.25, 0.5, 0.75, 1].forEach(f => { grelha += `<polygon points="${itens.map((_, i) => pt(i, f).map(x => x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#e3d7ee" stroke-width="1"/>`; });
  const eixos = itens.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e3d7ee"/>`; }).join('');
  const poly = itens.map((it, i) => pt(i, clamp(it.valor, 3, 100) / 100).map(x => x.toFixed(1)).join(',')).join(' ');
  const rot = itens.map((it, i) => { const [x, y] = pt(i, 1.2); return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="10" text-anchor="middle" dominant-baseline="middle" fill="#6d6477">${esc(it.rotulo || it.nome)}</text>`; }).join('');
  const pts = itens.map((it, i) => { const [x, y] = pt(i, clamp(it.valor, 3, 100) / 100); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${it.valor >= 70 ? '#c4252f' : '#c0398b'}" stroke="#fff" stroke-width="1.5"/>`; }).join('');
  return `<svg class="radar" viewBox="0 0 320 320" role="img" aria-label="Gráfico radar">${grelha}${eixos}<polygon class="area" points="${poly}"/>${pts}${rot}</svg>`;
}

// ---------- Blocos ----------
function bloco(b, T) {
  const tit = b.titulo ? `<h2><span class="ic">${esc(b.icone || '✨')}</span>${esc(b.titulo)}</h2>` : '';
  switch (b.tipo) {
    case 'botao':
      return `<section class="bloco">${tit}${(b.paras || []).filter(Boolean).map(p => `<p>${nl(p)}</p>`).join('')}<p style="text-align:center;margin:14px 0"><a href="${esc(b.href || '#')}" target="_blank" rel="noopener" style="display:inline-block;background:#6b3fa0;color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:14px;font-size:1.05rem">${esc(b.rotulo || 'Abrir')}</a></p>${b.nota ? `<p class="mut" style="word-break:break-all;font-size:.8rem">${esc(b.nota)}</p>` : ''}</section>`;
    case 'texto':
      return `<section class="bloco">${tit}${(b.paras || []).filter(Boolean).map(p => `<p>${nl(p)}</p>`).join('')}</section>`;
    case 'cartas':
      return `<section class="bloco">${tit}<div class="cartas">${(b.cartas || []).map((c, i) => `<div class="cartaBox" style="animation-delay:${i * .12}s">${rbCartaSVG(c.naipe, c.valor)}<div class="rot">${esc(c.rotulo || '')}</div><div class="nm">${esc(c.nome || '')}</div>${c.significado ? `<details><summary>ver significado</summary><p>${esc(c.significado)}</p></details>` : ''}</div>`).join('')}</div></section>`;
    case 'medidor':
      return `<section class="bloco">${tit}<div class="gauge">${gauge(b.valor, T.a, T.b)}<div class="leg"><b>${esc(b.destaque || '')}</b><p>${nl(b.legenda || '')}</p></div></div></section>`;
    case 'barras':
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}${(b.itens || []).map(it => `<div class="barra"><div class="t"><b>${esc(it.nome)}</b><span>${esc(it.texto != null ? it.texto : Math.round(it.valor) + '%')}</span></div><div class="trilho"><div class="enche" style="--w:${clamp(it.valor, 2, 100)}%"></div></div>${it.nota ? `<div class="nota">${esc(it.nota)}</div>` : ''}</div>`).join('')}</section>`;
    case 'radar':
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}${radar(b.itens || [])}</section>`;
    case 'caminhos':
      return `<section class="bloco">${tit}<div class="caminhos">${(b.itens || []).map(it => { const k = it.estado === 'aberto' ? 'aberto' : (it.estado === 'fechado' ? 'fechado' : 'meio'); return `<div class="placa ${k}"><b>${k === 'aberto' ? '🟢' : (k === 'fechado' ? '🔴' : '🟡')}</b>${esc(it.rotulo)}<br><small>${k === 'aberto' ? 'Caminho aberto' : (k === 'fechado' ? 'Caminho fechado por agora' : 'Aberto, com condições')}</small></div>`; }).join('')}</div>${b.texto ? `<p>${nl(b.texto)}</p>` : ''}</section>`;
    case 'ficha':
      return `<section class="bloco">${tit}<div class="ficha">${(b.itens || []).filter(x => x && x.valor).map(x => `<div class="${x.largo ? 'l' : ''}"><small>${esc(x.rotulo)}</small>${esc(x.valor)}</div>`).join('')}</div></section>`;
    case 'destaque':
      return `<section class="bloco">${tit}<div class="dest">${(b.chips || []).filter(x => x && x.valor).map(x => `<div class="chip"><small>${esc(x.rotulo)}</small><b>${esc(x.valor)}</b></div>`).join('')}</div>${(b.paras || []).filter(Boolean).map(p => `<p>${nl(p)}</p>`).join('')}</section>`;
    case 'zonas':
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}${(b.zonas || []).map(z => `<div class="zona"><h3>${esc(z.titulo)}</h3>${z.subtitulo ? `<p class="sub">${esc(z.subtitulo)}</p>` : ''}${(z.destaques || []).filter(d => d && d.nome).map(d => `<div class="kv"><b>${esc(d.rotulo)}:</b> ${esc(d.nome)}${d.texto ? ' — ' + nl(d.texto) : ''}</div>`).join('')}${(z.pontos || []).length ? `<details class="det"><summary>Pontos identificados (${z.pontos.length})</summary><div class="in">${z.pontos.map(pt => `<p><b>${esc(pt.nome)}</b>${pt.texto ? ': ' + nl(pt.texto) : ''}${pt.nota ? `<br><i>${esc(pt.nota)}</i>` : ''}</p>`).join('')}</div></details>` : ''}</div>`).join('')}</section>`;
    case 'orientacoes':
      return `<section class="bloco">${tit}${b.intro ? `<p>${nl(b.intro)}</p>` : ''}<ol class="orient">${(b.itens || []).filter(Boolean).map(x => `<li>${nl(x)}</li>`).join('')}</ol></section>`;
    case 'lista':
      return `<section class="bloco">${tit}<ul class="lista">${(b.itens || []).map(x => `<li data-i="${esc(b.marca != null ? b.marca : '•')}"${b.marca === '' ? ' style="padding-left:12px"' : ''}>${nl(x)}</li>`).join('')}</ul></section>`;
    case 'linha':
      return `<section class="bloco">${tit}<div class="passos">${(b.passos || []).map(p => `<div class="passo"><b>${esc(p.rotulo)}</b><br>${nl(p.texto)}</div>`).join('')}</div></section>`;
    case 'detalhe':
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}${(b.itens || []).map(it => `<details class="det"><summary>${esc(it.nome)}${it.valor != null ? ` <small style="color:#6d6477;font-weight:400">${Math.round(it.valor)}%</small>` : ''}</summary><div class="in">${it.descricao ? nl(it.descricao) : ''}${it.exemplo ? `<i>Exemplo: ${nl(it.exemplo)}</i>` : ''}</div></details>`).join('')}</section>`;
    case 'numeros':
      return `<section class="bloco">${tit}<div class="nums">${(b.itens || []).map((it, i) => `<details class="num" style="animation-delay:${i * .08}s"><summary><span class="bola">${esc(it.valor)}</span><span class="nr">${esc(it.rotulo)}</span></summary><p>${nl(it.texto || '')}</p></details>`).join('')}</div></section>`;
    case 'secoes':
      return `<section class="bloco">${tit}${(b.itens || []).map(it => `<details class="det"><summary>${esc(it.nome)}</summary><div class="in">${(it.paras || []).filter(Boolean).map(p => `<p>${nl(p)}</p>`).join('')}</div></details>`).join('')}</section>`;
    case 'resumo':
      return `<section class="bloco" style="border:1.5px solid var(--b)">${tit}${(b.paras || []).filter(Boolean).map(p => `<p>${nl(p)}</p>`).join('')}</section>`;
    case 'sentir': {
      const EM = { ok: '🙂', de: '😐', bl: '😟' }, LB = { ok: 'Equilibrado', de: 'Em desarmonia', bl: 'Bloqueado' };
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}${(b.itens || []).map(it => { const k = EM[it.estado] ? it.estado : 'ok'; return `<div class="sent ${k}"><span class="em">${EM[k]}</span><div><b>${esc(it.nome)}</b><small>${LB[k]}</small><p>${nl(it.texto || '')}</p></div></div>`; }).join('')}</section>`;
    }
    case 'tabela':
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}<table class="tab"><thead><tr>${(b.cab || []).map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${(b.linhas || []).map(l => `<tr>${l.map(c => `<td>${nl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;
    case 'quadro': {
      const cols = b.colunas || [], LB = Object.assign({ ok: 'Equilibrado', de: 'Em desarmonia', bl: 'Bloqueado', na: '—' }, b.rotulos || {});
      const grid = `grid-template-columns:minmax(0,1.3fr) repeat(${cols.length},minmax(0,1fr))`;
      const cont = cols.map((_, i) => { const c = { ok: 0, de: 0, bl: 0 }; (b.linhas || []).forEach(l => { const e = l.estados[i]; if (c[e] != null) c[e]++; }); return c; });
      return `<section class="bloco">${tit}${b.intro ? `<p class="mut">${nl(b.intro)}</p>` : ''}<div class="qd" style="${grid}"><div></div>${cols.map(c => `<div class="h">${esc(c)}</div>`).join('')}${(b.linhas || []).map(l => `<div class="n">${esc(l.nome)}</div>${l.estados.map(e => `<div class="c ${LB[e] ? e : 'na'}">${LB[e] || '—'}</div>`).join('')}`).join('')}</div>
${b.semTotais ? '' : `<p style="margin-top:14px;font-weight:700;color:var(--a);font-size:14px">Quantos centros em cada estado</p>${cols.map((c, i) => `<div style="font-size:12px;color:var(--mut)">${esc(c)}</div><div class="pilha">${['ok', 'de', 'bl'].map(k => cont[i][k] ? `<span class="${k}" style="flex:${cont[i][k]}">${cont[i][k]}</span>` : '').join('')}</div>`).join('')}
        `}<div class="leg2"><span><i style="background:#2e9d57"></i>${LB.ok}</span><span><i style="background:#e8a317"></i>${LB.de}</span><span><i style="background:#d0453b"></i>${LB.bl}</span></div>${b.nota ? `<p class="mut" style="font-size:12px">${nl(b.nota)}</p>` : ''}</section>`;
    }
    case 'guiado': {
      const ps = (b.passos || []).filter(p => p && p.titulo), idg = 'g' + Math.random().toString(36).slice(2, 7);
      let n = 0, h = '';
      ps.forEach((p, i) => {
        if (p.grupo) { if (i) h += `<div class="gprog" data-n="${ps.length}"></div>`; h += `<div class="gg">${esc(p.grupo)}</div>`; }
        n++; const cid = idg + '-' + n;
        h += `<div class="gp"><input type="checkbox" class="gc" id="${cid}"><div class="gcab"><span class="gn">${esc(p.badge != null ? p.badge : n)}</span><div class="gt"><b>${esc(p.titulo)}</b>${p.subtitulo ? `<small>${esc(p.subtitulo)}</small>` : ''}</div><label class="gbtn" for="${cid}"><span class="s0">Já fiz</span><span class="s1">Feito ✓</span></label></div><div class="gcorpo">${(p.paras || []).filter(Boolean).map(x => `<p>${nl(x)}</p>`).join('')}${p.pergunta ? `<p class="gq">💭 ${nl(p.pergunta)}</p>` : ''}${p.frase ? `<p class="gf">${nl(p.frase)}</p>` : ''}${p.mapa ? `<details class="gm"><summary>🗺️ Ver o mapa</summary><div>${p.mapa}</div></details>` : ''}</div></div>`;
      });
      return ps.length ? `<section class="bloco gd">${tit}${b.intro ? `<p class="gi">${nl(b.intro)}</p>` : ''}${h}<div class="gprog" data-n="${ps.length}"></div></section>` : '';
    }
    case 'mapa':
      return b.html ? `<section class="bloco">${tit}<div style="text-align:center">${b.html}</div><p class="mut" style="font-size:12px;text-align:center">${esc(b.legenda || 'Os pontos encontrados estão em destaque.')}</p></section>` : '';
    case 'figuras':
      return (b.itens && b.itens.length) ? `<section class="bloco">${tit}<div class="figuras">${b.itens.map(i => `<figure><img src="${esc(i.src)}" alt="${esc(i.legenda || '')}" style="width:${Number(i.tam) || 110}px">${i.legenda ? `<figcaption>${esc(i.legenda)}</figcaption>` : ''}</figure>`).join('')}</div></section>` : '';
    case 'imagens':
      return (b.urls && b.urls.length) ? `<section class="bloco">${tit}<div class="galeria">${b.urls.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : '';
    default: return '';
  }
}

function mixHex(h1, h2, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const a = p(h1), b = p(h2);
  return '#' + a.map((x, i) => Math.round(x + (b[i] - x) * t).toString(16).padStart(2, '0')).join('');
}

// ───────────────────────────────────────────────────────────────────────────────────────
// Modelo PESSOAL — o estilo de todos os relatórios da Vindora: fala diretamente com a pessoa,
// em tom próximo e acolhedor, explica cada coisa encontrada, diz como vai ser feito e termina
// com uma leitura do momento, perguntas para pensar e um resumo. Todas as consultas (as da
// app e as que os terapeutas criam) devem montar o relatório por aqui.
//   o = { tema, emoji, titulo, subtitulo, nome, nome1 (1.º nome), data, assinatura, aviso, cor,
//         oQueFiz ('a pesquisa com o pêndulo'), pedido, abertura (substitui a 1.ª frase), porque, extraAbertura:[],
//         antes:[blocos], encontrados:[{nome, descricao, notar, exemplo}], tituloEncontrados, nadaEncontrado,
//         meio:[blocos], como:[], tituloComo, leitura (texto|[]), perguntas:[], proximos:[{rotulo,texto}],
//         depois:[blocos], resumo:[], mensagem }
export function rbJunta(l, e) {
  l = (l || []).filter(Boolean); e = e || 'e';
  return l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' ' + e + ' ' + l[l.length - 1];
}
export function rbModeloPessoal(o) {
  const B = [], n1 = o.nome1 || '';
  const tu = o.tom === 'tu';
  const abre = [o.abertura || (tu ? `Preparei este relatório a pensar só em ti${o.oQueFiz ? ', a partir de ' + o.oQueFiz : ''}${o.pedido ? ` e do que me contaste: “${o.pedido}”` : ''}. 🤍` : `Fiz ${o.oQueFiz || 'a pesquisa'} a pensar só em si${o.pedido ? `, a partir do que me contou: “${o.pedido}”` : ''}.`),
    o.porque || (tu ? 'Escrevi tudo de forma simples, como se estivéssemos a conversar, para perceberes o que se passou e o que podes fazer a seguir.' : 'Serve para perceber, uma a uma, as coisas que andam a pesar e que muitas vezes não se veem. Abaixo explico cada uma, o que costuma causar e o que vamos fazer.')].concat(o.extraAbertura || []);
  B.push({ tipo: 'texto', icone: '👋', titulo: n1 ? `Olá, ${n1}` : 'Olá', paras: abre });
  (o.antes || []).forEach(b => b && B.push(b));
  if ((o.encontrados || []).length) B.push({ tipo: 'detalhe', icone: '🔎', titulo: o.tituloEncontrados || 'O que encontrei, explicado', intro: 'Toque em cada item para perceber o que é e como costuma notar-se.',
    itens: o.encontrados.map(x => ({ nome: x.nome, descricao: [x.descricao, x.notar ? 'Costuma notar-se em: ' + x.notar : ''].filter(Boolean).join('\n\n'), exemplo: x.exemplo || '' })) });
  else if (o.nadaEncontrado) B.push({ tipo: 'texto', icone: '🔎', titulo: o.tituloEncontrados || 'O que encontrei', paras: [o.nadaEncontrado] });
  (o.meio || []).forEach(b => b && B.push(b));
  if ((o.como || []).length) B.push({ tipo: 'texto', icone: '🧹', titulo: o.tituloComo || 'Como vai ser feito', paras: o.como });
  const lt = [].concat(o.leitura || []).filter(Boolean);
  if (lt.length) B.push({ tipo: 'texto', icone: '🌙', titulo: 'Leitura do momento', paras: lt });
  if ((o.perguntas || []).length) B.push({ tipo: 'lista', icone: '💭', titulo: 'Para pensar, sem pressa', marca: '•', itens: o.perguntas });
  if ((o.proximos || []).length) B.push({ tipo: 'linha', icone: '📅', titulo: 'Próximos passos', passos: o.proximos });
  (o.depois || []).forEach(b => b && B.push(b));
  B.push({ tipo: 'resumo', icone: '✅', titulo: 'Em resumo', paras: o.resumo && o.resumo.length ? o.resumo : (tu ? ['Isto é só um retrato do momento, não é uma sentença. Nos próximos dias é normal sentires mais sono, emoção ou um cansaço leve, e também mais leveza. Bebe água e descansa.', 'Se tiveres alguma dúvida, é só falares comigo. Estou cá. 🌿'] : ['Isto é um retrato do momento, não uma sentença. Nos próximos dias é normal sentir mais sono, emoção ou cansaço leve, e também mais leveza. Beba água e descanse.', 'Qualquer dúvida, fale comigo.']) });
  return { tema: o.tema || 'geral', cor: o.cor, emoji: o.emoji, titulo: o.titulo, subtitulo: o.subtitulo || 'Relatório pessoal', nome: o.nome || n1, data: o.data, assinatura: o.assinatura || '', blocos: B, mensagem: o.mensagem || '', aviso: o.aviso };
}
// Para consultas que já têm secções de texto (editáveis): cada secção passa a bloco, com abertura e fecho pessoais.
export function rbModeloDeSeccoes(o, secoes, icones) {
  const IC = Object.assign({ default: '🌿' }, icones || {});
  const blocos = (secoes || []).filter(s => s && String(s.texto || '').trim()).map(s => {
    const linhas = String(s.texto).split('\n').map(x => x.trim()).filter(Boolean);
    const lista = linhas.length > 1 && linhas.filter(x => /^[•\-–]/.test(x)).length >= Math.ceil(linhas.length / 2);
    const ic = IC[s.id] || IC.default;
    return lista ? { tipo: 'lista', icone: ic, titulo: s.titulo, marca: '•', itens: linhas.map(x => x.replace(/^[•\-–]\s*/, '')) } : { tipo: 'texto', icone: ic, titulo: s.titulo, paras: linhas };
  });
  return rbModeloPessoal(Object.assign({}, o, { meio: (o.meio || []).concat(blocos) }));
}


// Modelo único para qualquer terapia: identificação, acolhimento, origem/foco, leitura por zonas,
// síntese, orientações para casa e assinatura. Junta o visual ilustrado com a escrita acolhedora.
// o: { tema, titulo, subtitulo, emoji, nome, nome1, data, assinatura, ficha:[{rotulo,valor,largo}],
//      acolhimento:[], chips:[{rotulo,valor}], tituloOrigem, origem:[], zonas:[], introZonas, antes:[], meio:[], sintese:[],
//      orientacoes:[], introOrientacoes, fecho, aviso }
export function rbModeloTerapeutico(o) {
  const B = [], n1 = o.nome1 || '';
  const fi = (o.ficha || []).filter(x => x && x.valor);
  if (fi.length) B.push({ tipo: 'ficha', icone: '🪪', titulo: 'Identificação e sessão', itens: fi });
  const ac = (o.acolhimento || []).filter(Boolean);
  B.push({ tipo: 'texto', icone: '🤍', titulo: 'Acolhimento e visão geral', paras: ac.length ? ac : [`Este relatório foi preparado com carinho para traduzir, de forma simples, o que foi observado na sessão${n1 ? ' de ' + n1 : ''}. Cada ponto é só uma pista para compreender melhor o momento e cuidar com leveza.`] });
  const chips = (o.chips || []).filter(x => x && x.valor), orig = (o.origem || []).filter(Boolean);
  if (chips.length || orig.length) B.push({ tipo: 'destaque', icone: '🌱', titulo: o.tituloOrigem || 'A origem e o foco', chips, paras: orig });
  (o.antes || []).forEach(b => b && B.push(b));
  if ((o.zonas || []).length) B.push({ tipo: 'zonas', icone: '🧭', titulo: o.tituloZonas || 'Leitura por zonas', intro: o.introZonas || '', zonas: o.zonas });
  (o.meio || []).forEach(b => b && B.push(b));
  const sn = (o.sintese || []).filter(Boolean);
  if (sn.length) B.push({ tipo: 'texto', icone: '🧩', titulo: 'Síntese', paras: sn });
  const or = (o.orientacoes || []).filter(Boolean);
  if (or.length) B.push({ tipo: 'orientacoes', icone: '🏡', titulo: 'Orientações de cuidado', intro: o.introOrientacoes || 'Para apoiar nos próximos dias:', itens: or });
  return { tema: o.tema || 'geral', cor: o.cor, emoji: o.emoji, titulo: o.titulo || 'Relatório de Avaliação Terapêutica', subtitulo: o.subtitulo || 'Relatório pessoal', nome: o.nome || n1, data: o.data, assinatura: o.assinatura || '', blocos: B, mensagem: o.fecho || 'Com carinho e presença.', aviso: o.aviso };
}


// Bloco final, igual para todas as terapias (existentes e futuras): o que a pessoa pode fazer depois da sessão.
// Para desligar num relatório: modelo.semAutonomia = true.
export function rbBlocosAutonomia(m) {
  if (!m || m.semAutonomia || (m.blocos || []).some(b => b && b.id === 'autonomia')) return [];
  const leitura = m.tema === 'cartas';
  const intro = leitura
    ? ['As cartas mostram tendências e ajudam a ver as coisas de outro ângulo, mas não decidem nada por ti. O que acontece a seguir depende muito das escolhas que fizeres.',
       'Se algumas coisas não mudarem logo, não quer dizer que a leitura “falhou”: quer dizer que há passos que só tu podes dar, ao teu ritmo.']
    : ['Uma terapia dá-te um empurrão: alivia, abre espaço e ajuda a perceber o que se passa. Mas não faz milagres, e ninguém consegue mudar a vida de outra pessoa por ela. O que fica depende muito do que fizeres nos dias e semanas a seguir.',
       'É normal sentires-te melhor e, passado algum tempo, o cansaço, a ansiedade ou a tristeza voltarem um bocadinho. Isso não quer dizer que a sessão “não funcionou”, nem que falhaste. O corpo e a mente precisam de repetição, tal como o exercício físico: uma ida ao ginásio não chega.'];
  return [
    { id: 'autonomia', tipo: 'texto', icone: '🤝', titulo: 'E depois da sessão? O teu papel nisto', paras: intro },
    { id: 'autonomia', tipo: 'lista', icone: '🌱', titulo: 'O que ajuda a manter o bem-estar', marca: '•', itens: [
      'Pequenos hábitos todos os dias: dormir e comer a horas, beber água, caminhar e respirar fundo.',
      'Aprender a lidar com o que sentes: escrever, falar com alguém de confiança, pedir ajuda cedo.',
      'Reparar quando a cabeça vai logo para o pior cenário e escolher um passo pequeno para amanhã.',
      'Pôr limites e afastar-te, quando puderes, do que te pesa.',
      'Dar tempo: as mudanças verdadeiras levam semanas. Se quiseres, combina sessões de acompanhamento, como um apoio e não como obrigação.'] },
    { id: 'autonomia', tipo: 'texto', icone: '💛', titulo: 'Uma palavra honesta', paras: [
      'Esta terapia é um apoio complementar e não promete curas. Se te sentires muito em baixo durante muito tempo, com ansiedade que te trava o dia a dia ou pensamentos de te magoares, fala com o teu médico ou liga para o SNS 24 (808 24 24 24). Nunca substitui o acompanhamento médico ou psicológico.'] }
  ];
}

// modelo: { tema, titulo, subtitulo, nome, data, assinatura, blocos:[], mensagem, aviso }
export function rbFragmento(m) {
  const T = TEMAS[m.tema] || TEMAS.geral;
  let A = T.a, B = T.b, FU = T.fundo;
  if (/^#[0-9a-fA-F]{6}$/.test(m.cor || '')) { A = m.cor; B = mixHex(m.cor, '#ffffff', 0.38); FU = mixHex(m.cor, '#ffffff', 0.94); }
  const estilo = `--a:${A};--b:${B};--c:${T.c};--fundo:${FU}`;
  const onda = `<svg class="onda" viewBox="0 0 400 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18 Q50 0 100 16 T200 16 T300 16 T400 14 V34 H0Z" fill="${FU}"/></svg>`;
  return `<style>${CSS}</style><div class="rbx" style="${estilo}">
    <div class="hero">${estrelas()}<span class="emo">${m.emoji || T.emoji}</span><h1>${esc(m.titulo || 'O seu relatório')}</h1>
      ${m.subtitulo ? `<p>${esc(m.subtitulo)}</p>` : ''}<p>${m.nome ? '✦ ' + esc(m.nome) + ' ✦ ' : ''}${esc(m.data || '')}</p>${onda}</div>
    <div class="corpo">${(m.blocos || []).concat(rbBlocosAutonomia(m)).map(b => bloco(b, T)).join('')}
      ${m.mensagem ? `<div class="msg"><h2>💌 Palavras para si</h2><p>${nl(m.mensagem)}</p></div>` : ''}
    </div>
    <div class="rodape">${m.assinatura ? `<div class="ass">${esc(m.assinatura)}</div>` : ''}${esc(m.aviso || 'Este relatório mostra tendências e energias do momento. É um trabalho complementar e não substitui o acompanhamento médico ou psicológico. As decisões são sempre suas.')}</div></div>`;
}

// Documento completo (para pré-visualizar, imprimir/guardar em PDF ou descarregar)
export function rbDocumento(m) {
  return `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(m.titulo || 'Relatório')}</title>
<style>body{margin:0;padding:14px;background:#e9e2f0}@page{margin:10mm}@media print{body{padding:0;background:#fff}}</style></head><body>${rbFragmento(m)}<script>addEventListener('beforeprint',function(){document.querySelectorAll('details').forEach(function(d){d.open=true})})<\/script></body></html>`;
}

// Abre a pré-visualização em ecrã completo, com botões Imprimir/PDF, Descarregar e Fechar.
export function rbPreVisualizar(m, opcoes) { return rbPreVisualizarHtml(rbDocumento(m), m.titulo, opcoes); }
export function rbDocumentoDeFragmento(frag, titulo) {
  return `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo || 'Relatório')}</title>
<style>body{margin:0;padding:14px;background:#e9e2f0}@page{margin:10mm}@media print{body{padding:0;background:#fff}}</style></head><body>${frag}<script>addEventListener('beforeprint',function(){document.querySelectorAll('details').forEach(function(d){d.open=true})})<\/script></body></html>`;
}
export function rbPreVisualizarHtml(html, titulo, opcoes) {
  const m = { titulo };
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(20,10,30,.78);display:flex;flex-direction:column';
  const BT = 'padding:9px 14px;border:0;border-radius:10px;';
  ov.innerHTML = `<div style="display:flex;gap:8px;flex-wrap:wrap;padding:10px;background:#2b1a3d;justify-content:center">
    <button data-a="pdf" style="${BT}background:#f6c453;font-weight:700">🖨️ Imprimir / guardar PDF</button>
    <button data-a="editar" style="${BT}background:#cfe8ff;font-weight:700">✏️ Editar texto</button>
    <button data-a="html" style="${BT}background:#fff">⬇️ Descarregar página</button>
    ${opcoes && opcoes.aoGuardar ? `<button data-a="guardar" style="${BT}background:#7bd389;font-weight:700">💾 Guardar na ficha</button>` : ''}
    ${opcoes && opcoes.aoRepor ? `<button data-a="repor" style="${BT}background:#ffe0b2">↩️ Repor original</button>` : ''}
    <button data-a="x" style="${BT}background:#ddd">✖ Fechar</button></div>
    <div data-i="aviso" style="display:none;padding:7px 12px;background:#cfe8ff;color:#1c3550;font-size:14px;text-align:center">✏️ Toque no texto para o alterar. Quando acabar, toque em “Concluir edição”.</div>
    <iframe style="flex:1;border:0;background:#e9e2f0;width:100%"></iframe>`;
  document.body.appendChild(ov);
  const fr = ov.querySelector('iframe'); fr.srcdoc = html;
  const btE = ov.querySelector('[data-a="editar"]'), aviso = ov.querySelector('[data-i="aviso"]');
  let editando = false, atual = html;
  if (opcoes && opcoes.autoImprimir) fr.onload = () => setTimeout(() => { try { fr.contentDocument.querySelectorAll('details').forEach(d => { d.open = true; }); fr.contentWindow.focus(); fr.contentWindow.print(); } catch (_) {} }, 600);
  // Liga/desliga a edição do texto dentro do relatório
  const alvoEdicao = () => { const d = fr.contentDocument; return d && (d.querySelector('.rbx') || d.body); };
  function ligarEdicao() {
    const d = fr.contentDocument, el = alvoEdicao(); if (!el) return;
    d.querySelectorAll('details').forEach(x => { x.open = true; });
    if (!d.getElementById('rb-edit-style')) { const st = d.createElement('style'); st.id = 'rb-edit-style'; st.textContent = '@media screen{[contenteditable="true"]{outline:2px dashed #4a90d9;outline-offset:4px}[contenteditable="true"] :focus{outline:2px solid #4a90d9}}'; d.head.appendChild(st); }
    el.setAttribute('contenteditable', 'true'); el.setAttribute('spellcheck', 'true');
    editando = true; btE.textContent = '✅ Concluir edição'; btE.style.background = '#7bd389'; aviso.style.display = 'block';
  }
  // Devolve o documento e o fragmento já com as alterações (sem marcas de edição)
  function recolher() {
    try {
      const d = fr.contentDocument, el = alvoEdicao();
      if (el) { el.removeAttribute('contenteditable'); el.removeAttribute('spellcheck'); }
      const st = d.getElementById('rb-edit-style'); if (st) st.remove();
      const copia = d.documentElement.cloneNode(true);
      const frag = d.body.cloneNode(true); frag.querySelectorAll('script').forEach(x => x.remove());
      return { doc: '<!doctype html>' + copia.outerHTML, frag: frag.innerHTML };
    } catch (_) { return { doc: atual, frag: '' }; }
  }
  async function desligarEdicao() {
    const r = recolher(); editando = false;
    btE.textContent = '✏️ Editar texto'; btE.style.background = '#cfe8ff'; aviso.style.display = 'none';
    if (r.frag) { atual = r.doc; if (opcoes && opcoes.aoEditar) { try { await opcoes.aoEditar(r.frag); } catch (_) {} } }
  }
  ov.addEventListener('click', async e => {
    const a = e.target && e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
    if (a === 'x') ov.remove();
    else if (a === 'editar') { if (editando) await desligarEdicao(); else ligarEdicao(); }
    else if (a === 'pdf') { if (editando) await desligarEdicao(); try { fr.contentDocument.querySelectorAll('details').forEach(d => { d.open = true; }); fr.contentWindow.focus(); fr.contentWindow.print(); } catch (_) {} }
    else if (a === 'html') {
      if (editando) await desligarEdicao();
      const url = URL.createObjectURL(new Blob([atual], { type: 'text/html' })), l = document.createElement('a');
      l.href = url; l.download = (String(m.titulo || 'relatorio').replace(/[^\w\-]+/g, '_')) + '.html'; l.click(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    } else if (a === 'guardar') { if (editando) await desligarEdicao(); opcoes.aoGuardar(atual); }
    else if (a === 'repor') { if (opcoes.aoRepor) { await opcoes.aoRepor(); ov.remove(); } }
  });
  return ov;
}
