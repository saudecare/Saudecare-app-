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
  { id:'triagem', nome:'Triagem completa', ajuda:'Vê a pessoa por inteiro: como se sente, o que a rodeia, as áreas da vida e os caminhos.', pos:['Como se sente','O que a está a bloquear','A energia à volta','Amor','Família','Trabalho','Dinheiro','Saúde e bem-estar','Abertura de caminhos','Conselho','Para onde caminha'], campos:['essencia','essencia','essencia','amor','familia','trabalho','dinheiro','saude','essencia','conselho','essencia'] },
  { id:'relacao', nome:'Relação', ajuda:'Para duas pessoas: casal, pais e filhos, sócios.', pos:['Como está o paciente','Como está a outra pessoa','O que os une','O que os separa','Conselho'] },
  { id:'caminhos', nome:'Caminhos', ajuda:'Para saber se os caminhos estão abertos ou fechados.', pos:['Como está o caminho','O que o trava','O que o pode abrir','Resultado provável'] },
  { id:'completa', nome:'Leitura completa', ajuda:'Para uma consulta inteira.', pos:['Momento atual','O que atravessa a situação','Raiz do assunto','Passado recente','O que deseja','O que vem a seguir','Como se sente','O que há à volta','Esperanças e receios','Tendência final'] }
];

export async function renderBaralhos(main, ctx){
  const { db, fs, tenantId, escapeHtml: e, toast } = ctx;
  if (tenantId !== 'hikari-terapias'){ main.innerHTML = '<div class="card">Área privada.</div>'; return; }
  const base = ['tenants', tenantId, 'baralhoZen'];
  const D = { cartas: null, fotos: {} };
  main.innerHTML = '<div class="card">A abrir os baralhos…</div>';
  try {
    (await fs.getDocs(fs.collection(db, ...base))).forEach(x => { if (x.id === 'cartas') D.cartas = x.data().cartas; else if (x.id.startsWith('foto_')) D.fotos[x.id.slice(5)] = x.data().img; });
  } catch (err){ main.innerHTML = `<div class="card">Não consegui abrir o baralho (${e(err.code || err.message)}).</div>`; return; }
  const S = { so: ctx.so || '', aba:'leitura', paciente:'', nome:'', tema:'geral', baralho: ctx.so || 'sugerir', tiragem:'tres', pergunta:'', modo:'escolher', escolhidas:{}, res:null, obs:'' };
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
    const t = (S.tiragem === 'triagem' ? [res[8]] : res).flatMap(r => r.cartas.map(c => tomDe(c.b, c.id)));
    const s = t.filter(x => x === 's').length, n = t.filter(x => x === 'n').length;
    if (s > n) return S.tiragem === 'simnao' ? '✅ Sim' : '🟢 Caminho aberto';
    if (n > s) return S.tiragem === 'simnao' ? '❌ Não (por agora)' : '🔴 Caminho difícil, por agora';
    return S.tiragem === 'simnao' ? '🤔 Talvez: ainda não está definido' : '🟡 A meio: depende das escolhas';
  }

  function tirar(){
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
    S.res = res; desenhar(); window.scrollTo(0, 0);
  }

  function modelo(){
    const nome = S.nome.trim() || 'Paciente', primeiro = nome.split(/\s+/)[0];
    const tema = TEMAS.find(t => t[0] === S.tema)[1].replace(/^\S+\s/, '').toLowerCase();
    const frase = t => String(t || '').replace(/\.$/, '') + '.';
    const blocos = [{ tipo:'texto', titulo:'💛 Para começar', paras:[`${primeiro}, olhei com calma para a sua situação${S.tema === 'geral' ? '' : ', com atenção a este assunto: ' + tema}. ${S.pergunta ? 'A pergunta era: «' + S.pergunta.trim() + '». ' : ''}Deixo aqui o que senti.`] }];
    if (S.tiragem === 'simnao' || S.tiragem === 'caminhos' || S.tiragem === 'triagem') blocos.push({ tipo:'texto', titulo: S.tiragem === 'simnao' ? 'Resposta' : 'Os seus caminhos', paras:[veredicto(S.res)] });
    S.res.forEach((r, i) => blocos.push({ tipo:'texto', titulo: S.tiragem === 'uma' || S.tiragem === 'simnao' ? '🌿 O que se vê' : r.pos.replace('o paciente', primeiro),
      paras: r.cartas.map((c, k) => { const t = frase(corpoCarta(c.b, c.id, (tiragem().campos || [])[i]).cliente); return (r.cartas.length > 1 ? (k ? 'Por dentro, e a forma de lidar com isto: ' : 'O que se passa: ') : '') + (r.cartas.length > 1 ? t.charAt(0).toLowerCase() : t.charAt(0).toUpperCase()) + t.slice(1); }) }));
    const cons = corpoCarta(S.res[S.res.length - 1].cartas.slice(-1)[0].b, S.res[S.res.length - 1].cartas.slice(-1)[0].id).conselho;
    if (cons && S.tiragem !== 'triagem') blocos.push({ tipo:'texto', titulo:'🧭 O meu conselho', paras:[frase(cons.charAt(0).toUpperCase() + cons.slice(1))] });
    if (S.obs.trim()) blocos.push({ tipo:'texto', titulo:'✍️ O que quero acrescentar', paras:[S.obs.trim()] });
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
    return `<button type="button" class="primary" id="bzAuto" style="width:100%;padding:14px;margin-bottom:10px;">⚡ Triagem automática: a app tira e interpreta</button><div class="card"><label>Paciente</label><input id="bzNome" autocomplete="off" placeholder="🔍 Toque e escreva o nome" value="${e(S.nome)}"><div id="bzSug"></div>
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
  function htmlResultado(){
    return `<div class="card"><h3>Leitura${S.nome ? ' de ' + e(S.nome) : ''}</h3>${['simnao','caminhos','triagem'].includes(S.tiragem) ? `<p style="font-size:1.3rem;font-weight:800;">${veredicto(S.res)}</p>` : ''}
      ${S.res.map((r, i) => `<h4 style="margin:14px 0 0;">${i + 1}. ${r.pos}</h4>${r.cartas.map(c => cartaHTML(c, (tiragem().campos || [])[i])).join('')}`).join('')}</div>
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
    liga('aba', v => S.aba = v); liga('tema', v => S.tema = v); liga('bar', v => S.baralho = v); liga('tir', v => { S.tiragem = v; S.escolhidas = {}; }); liga('modo', v => S.modo = v);
    todos('[data-carta]', s => s.onchange = () => S.escolhidas[s.dataset.carta] = s.value);
    todos('[data-det]', d => d.ontoggle = () => { if (d.open) detalhe(d); });
    if ($('bzFich')) $('bzFich').onchange = ev => ev.target.files[0] && carregarFicheiro(ev.target.files[0]);
    if ($('bzNome')){ $('bzNome').oninput = ev => { S.nome = ev.target.value; sugerir(true); }; $('bzNome').onfocus = () => sugerir(true); sugerir(false); }
    if ($('bzPerg')) $('bzPerg').oninput = ev => S.pergunta = ev.target.value;
    if ($('bzObs')) $('bzObs').oninput = ev => S.obs = ev.target.value;
    if ($('bzTirar')) $('bzTirar').onclick = tirar;
    if ($('bzAuto')) $('bzAuto').onclick = () => {
      if (!S.nome.trim()){ $('bzNome').focus(); return toast('Escreva primeiro o nome do paciente.', true); }
      Object.assign(S, { modo:'app', tiragem:'triagem', tema:'geral' }); tirar();
    };
    if ($('bzNova')) $('bzNova').onclick = () => { S.res = null; S.escolhidas = {}; S.obs = ''; S.pergunta = ''; desenhar(); };
    if ($('bzVer')) $('bzVer').onclick = () => { const m = modelo(); ctx.verRelatorio(m); };
    if ($('bzGravar')) $('bzGravar').onclick = async () => {
      const p = ficha();
      if (!p) return toast('Escolha um paciente que já tenha ficha.', true);
      const m = modelo();
      const registo = S.res.map(r => r.pos + ': ' + r.cartas.map(c => nomeCarta(c.b, c.id)).join(' + ')).join('; ');
      if (await ctx.guardar(p.id, m, registo)) toast('Guardado na ficha.');
    };
  }
  desenhar();
}
