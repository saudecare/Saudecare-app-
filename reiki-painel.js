/* Painel "Área do Aluno" do Mestre: registos da página pública, pagamentos,
   sintonização e o que há a receber. Vive dentro de Escola → Inscrições. */
import { contas, periodoGratis, camposCartao, DIAS_GRATIS, partes, totalDe, hojeISO, somaDias, dataPT, NOMES_FASE, DIAS_PARA_PAGAR } from './reiki-fases.js?v=2026-12-17-5';

let X = null;          /* contexto dado pela app */
let REG = [];
let THR = {};          /* conversas dos alunos, com o registo de atividade */
let erroLeitura = '';
const NIVEIS = ['1', '2', '3A', '3B'];
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = n => (Math.round((Number(n) || 0) * 100) / 100).toFixed(2).replace('.', ',') + ' €';
const col = n => X.fs.collection(X.db, 'tenants', X.tenantId, n);
const ref = (n, id) => X.fs.doc(X.db, 'tenants', X.tenantId, n, id);

export async function abrirPainel(contexto){
  X = contexto;
  X.alvo.innerHTML = '<div class="card"><p class="muted">A carregar os registos…</p></div>';
  erroLeitura = '';
  try {
    const s = await X.fs.getDocs(col('reikiRegistos'));
    REG = []; s.forEach(d => REG.push({ id: d.id, ...d.data() }));
    REG.sort((a, b) => (b.criadoEm?.toMillis?.() || 0) - (a.criadoEm?.toMillis?.() || 0));
  } catch(e){ console.warn(e); REG = []; erroLeitura = e.message || String(e); }
  THR = {};
  try { const t = await X.fs.getDocs(col('reikiThreads')); t.forEach(d => { THR[d.id] = d.data(); }); } catch(e){ console.warn('atividade indisponível', e); }
  desenhar();
}

const emFases = a => !!a.plano || !!a.revisao || a.origem === 'area-aluno';
/* Em que ponto estão os 15 dias grátis. */
const diaDe = t => t?.toDate ? t.toDate().toLocaleDateString('sv-SE', { timeZone: 'Europe/Lisbon' }) : '';
const textoGratis = g => !g ? '' : g.acabou ? '⌛ Os ' + DIAS_GRATIS + ' dias grátis terminaram a ' + dataPT(g.ate) : '🌱 Grátis até ' + dataPT(g.ate) + ' (faltam ' + g.dias + ' dias)';
const gratisAluno = a => periodoGratis({ nivel: a.nivelAtual || null, ...camposCartao(a) });
const gratisRegisto = r => periodoGratis({ fase: 'gratis', criadoEm: r.criadoEm });
const msgGratis = (nome, g) => `Olá ${String(nome || '').split(' ')[0]}! Os teus ${DIAS_GRATIS} dias grátis na Área do Aluno ${g.acabou ? 'terminaram' : 'terminam a ' + dataPT(g.ate)}. Para continuares, é a inscrição de 50 € ou a formação toda. MB WAY 928 122 918 (Ricardo Correia). Alguma dúvida, estou aqui 🙏`;
const registosNovos = () => REG.filter(r => r.estado === 'novo' && !X.alunos.some(a => a.codigoAcesso === r.codigo));

/* Atividade na app: entradas, dias, o que abre e há quanto tempo não aparece. */
const NOMES_VISTA = { sala: 'Sala', percurso: 'Percurso', modulos: 'Módulos', simbolos: 'Símbolos' };
function usoDe(codigo){
  const u = codigo && THR[codigo] && THR[codigo].uso;
  if (!u) return null;
  const ultima = diaDe(u.ultima);
  const dias = ultima ? Math.round((Date.parse(hojeISO()) - Date.parse(ultima)) / 86400000) : 99;
  return { entradas: u.entradas || 0, ativos: (u.dias || []).length, ultima, dias, vistas: u.vistas || {}, ultimaAcao: u.ultimaAcao || '' };
}
const haQuanto = d => d <= 0 ? 'hoje' : d === 1 ? 'ontem' : 'há ' + d + ' dias';
function htmlUso(codigo){
  const u = usoDe(codigo);
  if (!u) return '<p style="margin:4px 0;">😶 Ainda não entrou na app</p>';
  const ic = u.dias <= 3 ? '🔥' : u.dias <= 7 ? '🙂' : '😴';
  const vistas = Object.entries(u.vistas).filter(([k]) => NOMES_VISTA[k]).map(([k, n]) => NOMES_VISTA[k] + ' ' + n).join(' · ');
  return `<p style="margin:4px 0;">${ic} <b>${u.entradas}</b> ${u.entradas === 1 ? 'entrada' : 'entradas'} · ${u.ativos} ${u.ativos === 1 ? 'dia' : 'dias'} com atividade · última ${haQuanto(u.dias)}</p>`
    + `<p class="muted" style="margin:2px 0;font-size:.85rem;">${esc(vistas)}${u.ultimaAcao ? (vistas ? ' · ' : '') + 'último: ' + esc(u.ultimaAcao) : ''}</p>`;
}
const parado = codigo => { const u = usoDe(codigo); return !u || u.dias >= 5; };
const msgEmpurrao = (nome, codigo) => `Olá ${String(nome || '').split(' ')[0]}! ${usoDe(codigo) ? 'Já há uns dias que não te vejo na tua Área de Aluno.' : 'Ainda não entraste na tua Área de Aluno.'} Experimenta hoje o banho seco ou a chuva de Reiki, é só 1 minuto 🌿 Se precisares de ajuda, estou aqui 🙏`;
const quemTrouxe = codigo => { const r = REG.filter(x => x.ref && x.ref === codigo).length; return r ? `<p style="margin:4px 0;">💌 Trouxe <b>${r}</b> ${r === 1 ? 'amigo' : 'amigos'}</p>` : ''; };
const nomeDoCodigo = c => { const a = X.alunos.find(x => x.codigoAcesso === c); if (a) return a.nome; const r = REG.find(x => x.codigo === c); return r ? r.nome : ''; };

function botaoWa(tel, msg, rotulo){
  const d = X.digitosWa(tel);
  return d ? `<a class="ghost" style="text-decoration:none;padding:8px 12px;" target="_blank" rel="noopener" href="https://wa.me/${d}?text=${encodeURIComponent(msg)}">${rotulo}</a>` : '';
}
function lembrete(a, c){
  const prazo = c.pagarAte ? ` até ${dataPT(c.pagarAte)}` : '';
  return `Olá ${String(a.nome || '').split(' ')[0]}! Um lembrete carinhoso: na tua formação de Reiki falta ${eur(c.devido)}${prazo}. MB WAY 928 122 918 (Ricardo Correia). Obrigado 🙏`;
}

function linhaAluno(a){
  const c = contas(a);
  const hoje = hojeISO();
  const fase = c ? c.fase : 'gratis';
  const atraso = c && c.fase === 'sintonizado' && c.falta > 0 && c.pagarAte && c.pagarAte < hoje;
  const pago = c && c.tudoPago;
  return `<div class="card" style="margin-bottom:8px;">
    <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;">
      <strong>${esc(a.nome)}</strong>
      <span>${NOMES_FASE[fase]}${pago ? ' · 🎓 Pago' : ''}${atraso ? ' · ⚠️ Em atraso' : ''}</span>
    </div>
    ${htmlUso(a.codigoAcesso)}${quemTrouxe(a.codigoAcesso)}
    <p class="muted" style="margin:4px 0;">${!c && gratisAluno(a) ? textoGratis(gratisAluno(a)) : c ? `Nível ${esc(a.plano.nivel)} · pago ${eur(c.pago)} de ${eur(c.total)}${c.falta > 0 && c.pagarAte ? ' · prazo ' + dataPT(c.pagarAte) : ''}` : 'Só o acesso grátis'}${a.nivelAtual ? ' · tem o Nível ' + esc(a.nivelAtual) : ''}${a.revisao ? ' · 🔁 a rever o Nível ' + esc(a.revisao.nivel) : ''}</p>
    <div class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-start;">
      ${!c || c.falta > 0 ? `<button class="primary" onclick="reikiPainelPagar('a','${a.id}')">💶 Recebi pagamento</button>` : ''}
      ${c && c.fase !== 'sintonizado' ? `<button class="ghost" onclick="reikiPainelSintonizar('${a.id}')">✨ Sintonizei hoje</button>` : ''}
      ${c && c.falta > 0 && c.fase !== 'gratis' ? botaoWa(a.telefone, lembrete(a, c), '💬 Lembrar') : ''}
      ${gratisAluno(a) ? botaoWa(a.telefone, msgGratis(a.nome, gratisAluno(a)), '⌛ Avisar') : ''}
      ${a.codigoAcesso && parado(a.codigoAcesso) ? botaoWa(a.telefone, msgEmpurrao(a.nome, a.codigoAcesso), '👋 Dar um empurrão') : ''}
      <button class="ghost" onclick="reikiPainelRevisao('a','${a.id}')">🔁 Revisão</button>
      ${a.revisao ? `<button class="ghost" onclick="reikiPainelFecharRevisao('${a.id}')">⏹️ Fechar revisão</button>` : ''}
      <button class="ghost" onclick="reikiAbrirLinkAluno('${a.id}')">🔗 Link</button>
    </div>
  </div>`;
}

function resumoAtividade(alunos, novos){
  const cods = [...alunos.map(a => a.codigoAcesso), ...novos.map(r => r.codigo)].filter(Boolean);
  if (!cods.length) return '';
  const us = cods.map(usoDe);
  const entraram = us.filter(Boolean).length, ativos = us.filter(u => u && u.dias <= 3).length, nunca = cods.length - entraram;
  const amigos = REG.filter(r => r.ref).length;
  return `<div class="card" style="margin-bottom:10px;"><strong>📊 Atividade na app</strong>
    <p style="margin:6px 0;">👥 ${cods.length} registados · ✅ ${entraram} já entraram · 🔥 ${ativos} ativos (últimos 3 dias) · 😶 ${nunca} nunca entraram${amigos ? ' · 💌 ' + amigos + ' vieram por recomendação' : ''}</p>
    <p class="muted" style="margin:0;font-size:.85rem;">A atividade conta a partir de agora. Cada aluno mostra as entradas, os dias, o que abriu e há quanto tempo não aparece.</p></div>`;
}

function desenhar(){
  const novos = registosNovos();
  const alunos = X.alunos.filter(emFases);
  const receber = alunos.map(a => ({ a, c: contas(a) })).filter(x => x.c && x.c.fase !== 'gratis' && x.c.falta > 0)
    .sort((x, y) => (x.c.pagarAte || '9999').localeCompare(y.c.pagarAte || '9999'));
  const aRever = alunos.filter(a => a.revisao && !a.plano);
  const porFase = f => alunos.filter(a => (contas(a)?.fase || 'gratis') === f && !aRever.includes(a));
  const outros = X.alunos.filter(a => !emFases(a));
  const bloco = (titulo, lista) => lista.length ? `<h3 style="margin:16px 0 8px;">${titulo} (${lista.length})</h3>${lista.join('')}` : '';
  X.alvo.innerHTML = `
    ${X.botoes}
    ${erroLeitura ? `<div class="card" style="border:1px solid #e0b4b4;"><strong>Não consegui ler os registos.</strong><p class="muted">${esc(erroLeitura)}</p></div>` : ''}
    <div class="card" style="margin-bottom:10px;">
      <strong>Como funciona</strong>
      <p class="muted" style="margin:4px 0 8px;">O aluno regista-se sozinho e tem ${DIAS_GRATIS} dias grátis. Tu só carregas em dois botões: <b>Recebi pagamento</b> e <b>Sintonizei hoje</b>. A app abre o resto.</p>
      <button class="ghost" onclick="reikiPainelCopiar(this)">📋 Copiar o link de registo</button>
    </div>
    ${resumoAtividade(alunos, novos)}
    ${bloco('💶 A receber', receber.map(({ a, c }) => `<div class="card" style="margin-bottom:6px;"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;"><span><strong>${esc(a.nome)}</strong> · ${eur(c.falta)}${c.pagarAte ? ' · até ' + dataPT(c.pagarAte) : ''}${c.pagarAte && c.pagarAte < hojeISO() ? ' ⚠️' : ''}</span>${botaoWa(a.telefone, lembrete(a, c), '💬 Lembrar')}</div></div>`))}
    ${bloco('🆕 Registos novos', novos.map(r => `<div class="card" style="margin-bottom:8px;"><strong>${esc(r.nome)}</strong>
      <p class="muted" style="margin:4px 0;">${esc(r.telefone)}${r.email ? ' · ' + esc(r.email) : ''}</p>
      <p style="margin:4px 0;">${textoGratis(gratisRegisto(r))}</p>
      ${htmlUso(r.codigo)}${r.ref ? `<p style="margin:4px 0;">💌 Indicado por <b>${esc(nomeDoCodigo(r.ref) || 'um aluno')}</b></p>` : ''}${quemTrouxe(r.codigo)}
      ${r.jaNivel ? `<p style="margin:4px 0;">🎓 Diz que tem o <b>Nível ${esc(r.jaNivel)}</b> (${r.escola === 'minha' ? 'feito contigo' : 'noutra escola'}) · quer ${r.pretende === 'rever' ? '🔁 rever' : '⬆️ avançar'}</p>` : ''}
      <div class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-start;">
        ${r.jaNivel ? `<button class="primary" onclick="reikiPainelNivel('${r.id}')">✅ Confirmei o certificado</button>
        <button class="ghost" onclick="reikiPainelRevisao('r','${r.id}')">🔁 Abrir revisão</button>` : ''}
        <button class="${r.jaNivel ? 'ghost' : 'primary'}" onclick="reikiPainelPagar('r','${r.id}')">💶 Recebi pagamento</button>
        ${botaoWa(r.telefone, `Olá ${String(r.nome || '').split(' ')[0]}! Bem-vindo à Hikari Fafe Escola de Reiki 🙏 Se tiveres alguma dúvida sobre a formação, estou aqui.`, '💬 Dar as boas-vindas')}
        ${gratisRegisto(r) ? botaoWa(r.telefone, msgGratis(r.nome, gratisRegisto(r)), '⌛ Avisar') : ''}
        ${parado(r.codigo) ? botaoWa(r.telefone, msgEmpurrao(r.nome, r.codigo), '👋 Dar um empurrão') : ''}
        <button class="ghost" onclick="reikiPainelApagar('${r.id}')">🗑️</button>
      </div></div>`))}
    ${bloco('🔁 Em revisão', aRever.map(linhaAluno))}
    ${bloco('✨ Sintonizados', porFase('sintonizado').map(linhaAluno))}
    ${bloco('📝 Inscritos', porFase('inscrito').map(linhaAluno))}
    ${bloco('🌱 Só grátis', porFase('gratis').map(linhaAluno))}
    ${!novos.length && !alunos.length ? '<div class="card"><p class="muted">Ainda não há registos. Partilha o link acima.</p></div>' : ''}
    ${outros.length ? `<div class="card" style="margin-top:16px;"><strong>Pôr um aluno antigo ou de uma reserva neste sistema</strong>
      <p class="muted">Fica fechado o que ainda não pagou. Os que não escolheres continuam como estão.</p>
      <select id="rpOutro">${outros.map(a => `<option value="${a.id}">${esc(a.nome)}</option>`).join('')}</select>
      <button class="ghost" style="margin-top:8px;" onclick="reikiPainelPagar('a', document.getElementById('rpOutro').value)">💶 Recebi pagamento</button> <button class="ghost" style="margin-top:8px;" onclick="reikiPainelRevisao('a', document.getElementById('rpOutro').value)">🔁 Revisão</button></div>` : ''}`;
}

window.reikiPainelCopiar = async function(btn){
  const url = location.href.replace(/[^/]*$/, '').split('?')[0] + 'reiki-aluno.html';
  try { await navigator.clipboard.writeText(url); X.toast('Link copiado.'); } catch(e){ btn.textContent = url; }
};

function origem(tipo, id){
  if (tipo === 'r') return { reg: REG.find(r => r.id === id), aluno: null };
  return { reg: null, aluno: X.alunos.find(a => a.id === id) };
}
const nivelSugerido = a => a?.plano?.nivel || (a?.nivelAtual ? (NIVEIS[NIVEIS.indexOf(String(a.nivelAtual)) + 1] || '3B') : '1');

window.reikiPainelPagar = function(tipo, id){
  const { reg, aluno } = origem(tipo, id);
  if (!reg && !aluno) return;
  const c = aluno ? contas(aluno) : null;
  /* Plano novo se não há nenhum, ou se o anterior está pago e já subiu de nível. */
  const novo = !c || (c.tudoPago && nivelSugerido({ nivelAtual: aluno.nivelAtual }) !== aluno.plano.nivel);
  const nivel = novo ? nivelSugerido({ nivelAtual: aluno?.nivelAtual }) : aluno.plano.nivel;
  X.abrir('💶 Recebi pagamento', `<div class="card">
    <p><strong>${esc((aluno || reg).nome)}</strong></p>
    ${novo ? `<label>Nível</label><select id="rpNivel" onchange="reikiPainelSugerir()">${NIVEIS.map(n => `<option ${n === nivel ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <label>Como paga</label><select id="rpModo" onchange="reikiPainelSugerir()"><option value="faseado">Em 3 vezes (50 € + sintonização + 30 dias)</option><option value="total">Tudo de uma vez (menos 30 €)</option></select>
      ${nivel !== '1' && !aluno?.nivelAtual ? '<p class="muted">Ao escolheres um nível acima do 1, os anteriores ficam marcados como já feitos.</p>' : ''}`
      : `<p class="muted">Nível ${esc(nivel)} · falta ${eur(c.falta)}</p>`}
    <label>Valor recebido (€)</label><input id="rpValor" type="number" step="0.01" inputmode="decimal" value="${novo ? partes(nivel, 'faseado')[0].valor : c.devido}">
    <label>Método</label><select id="rpMetodo"><option>MB WAY</option><option>Transferência</option><option>Dinheiro</option></select>
    <button class="primary" style="margin-top:12px;" onclick="reikiPainelGravarPagamento('${tipo}','${id}',this)">Guardar</button>
  </div>`);
};

window.reikiPainelSugerir = function(){
  const n = document.getElementById('rpNivel').value, m = document.getElementById('rpModo').value;
  document.getElementById('rpValor').value = partes(n, m)[0].valor;
};

/* Regista o aluno (se vem de um registo) reaproveitando o cartão que ele já tem no telemóvel. */
async function alunoDoRegisto(reg){
  const dig = X.digitosWa(reg.telefone);
  const igual = X.alunos.find(a => a.telefone && X.digitosWa(a.telefone) === dig);
  if (igual){
    const junta = await X.confirmar('Já existe este contacto', `${igual.nome} tem o mesmo telemóvel. Juntar o pagamento a essa ficha?`, 'Juntar');
    if (junta){
      if (!igual.codigoAcesso) await gravar(igual, { codigoAcesso: reg.codigo });
      await X.fs.updateDoc(ref('reikiRegistos', reg.id), { estado: 'aluno', alunoId: igual.id }); reg.estado = 'aluno';
      return igual;
    }
    return null;
  }
  const dados = { nome: reg.nome, telefone: reg.telefone, email: reg.email || '', turmaId: '', notas: 'Registo na Área do Aluno',
    nivelAtual: null, historico: [], origem: 'area-aluno', codigoAcesso: reg.codigo, gratisDesde: diaDe(reg.criadoEm) || hojeISO(),
    criadoEm: X.fs.serverTimestamp(), atualizadoEm: X.fs.serverTimestamp() };
  const r = await X.fs.addDoc(col('reikiStudents'), dados);
  const a = { ...dados, id: r.id, criadoEm: null, atualizadoEm: null };
  X.alunos.push(a);
  await X.fs.updateDoc(ref('reikiRegistos', reg.id), { estado: 'aluno', alunoId: a.id }); reg.estado = 'aluno';
  return a;
}

async function gravar(a, campos){
  await X.fs.updateDoc(ref('reikiStudents', a.id), { ...campos, atualizadoEm: X.fs.serverTimestamp() });
  Object.assign(a, campos);
}
async function publicarCartao(a){
  if (a.codigoAcesso) await X.gravarAcesso(a.codigoAcesso, a);
  else await X.garantirCodigo(a);
}

window.reikiPainelGravarPagamento = async function(tipo, id, btn){
  const { reg, aluno } = origem(tipo, id);
  const valor = Number(String(document.getElementById('rpValor').value).replace(',', '.'));
  if (!(valor > 0)){ X.toast('Escreve o valor recebido.', true); return; }
  const elNivel = document.getElementById('rpNivel');
  const nivel = elNivel?.value, modo = document.getElementById('rpModo')?.value;
  const metodo = document.getElementById('rpMetodo').value;
  btn.disabled = true;
  try {
    const a = aluno || await alunoDoRegisto(reg);
    if (!a){ btn.disabled = false; return; }
    const hoje = hojeISO();
    const plano = elNivel ? { nivel, modo, desde: hoje } : a.plano;
    const pagamentos = [...(a.pagamentos || []), { id: 'p' + Date.now(), data: hoje, valor, metodo, nota: 'Formação Nível ' + plano.nivel, plano: plano.nivel }];
    const outros = pagamentos.filter(p => p.plano !== plano.nivel).reduce((t, p) => t + (Number(p.valor) || 0), 0);
    const campos = { plano, pagamentos, valorCurso: totalDe(plano.nivel, plano.modo) + outros };
    const anterior = NIVEIS[NIVEIS.indexOf(plano.nivel) - 1];
    if (elNivel && anterior && !a.nivelAtual){
      campos.nivelAtual = anterior;
      /* Disse no registo que fez fora: o que fez fora não fica aberto. */
      const r = reg || REG.find(x => x.codigo === a.codigoAcesso);
      if (r?.jaNivel && r.escola !== 'minha'){ campos.nivelExterno = anterior; campos.conclAbertos = false; }
    }
    /* Quem já subiu de nível precisa do seguinte aberto. */
    if (elNivel && a.nivelAtual) campos.proximoLiberto = true;
    await gravar(a, campos);
    await publicarCartao(a);
    X.fechar(); X.toast('Pagamento guardado.'); desenhar();
  } catch(e){ console.warn(e); btn.disabled = false; X.toast('Não consegui guardar: ' + (e.message || e), true); }
};

window.reikiPainelSintonizar = async function(id){
  const a = X.alunos.find(x => x.id === id);
  if (!a?.plano) return;
  const p = partes(a.plano.nivel, a.plano.modo);
  const c = contas(a);
  const preciso = a.plano.modo === 'total' ? c.total : p[0].valor + p[1].valor;
  const aviso = c.pago < preciso ? ` Atenção: só pagou ${eur(c.pago)} dos ${eur(preciso)} previstos para hoje.` : '';
  const hoje = hojeISO(), pagarAte = somaDias(hoje, DIAS_PARA_PAGAR);
  const sim = await X.confirmar('Sintonizaste ' + a.nome + ' hoje?', 'Abre-se todo o Nível ' + a.plano.nivel + '.' + (c.tudoPago ? '' : ' Fica com prazo até ' + dataPT(pagarAte) + ' para o resto.') + aviso, 'Sim, sintonizei');
  if (!sim) return;
  try {
    await gravar(a, { plano: { ...a.plano, sintonizadoEm: hoje, pagarAte }, vencimento: c.tudoPago ? '' : pagarAte });
    await publicarCartao(a);
    X.toast('Feito. Já tem tudo aberto.'); desenhar();
  } catch(e){ X.toast('Não consegui guardar: ' + (e.message || e), true); }
};

window.reikiPainelApagar = async function(id){
  const r = REG.find(x => x.id === id);
  if (!r || !(await X.confirmar('Apagar este registo?', r.nome + ' deixa de conseguir entrar.', 'Apagar'))) return;
  try {
    await X.fs.deleteDoc(ref('reikiAccess', r.codigo));
    await X.fs.deleteDoc(ref('reikiRegistos', r.id));
    REG = REG.filter(x => x !== r); desenhar();
  } catch(e){ X.toast('Não consegui apagar: ' + (e.message || e), true); }
};

/* ── Alunos que já têm nível: certificado e revisão (refresh) ───────── */
const caixaMarca = (id, texto, ligada) => `<label style="display:flex;gap:10px;margin-top:8px;"><input id="${id}" type="checkbox" style="width:auto;" ${ligada ? 'checked' : ''}><span>${texto}</span></label>`;
const opcoesNivel = sel => NIVEIS.map(n => `<option ${n === String(sel) ? 'selected' : ''}>${n}</option>`).join('');
/* O que fica registado sobre um nível feito antes. */
function camposNivel(a, nivel, escola, reverGratis){
  const campos = {};
  if (!a.nivelAtual || NIVEIS.indexOf(nivel) > NIVEIS.indexOf(String(a.nivelAtual))){
    campos.nivelAtual = nivel; campos.proximoLiberto = true;
    if (escola !== 'minha') campos.nivelExterno = nivel;
  }
  if (reverGratis !== null) campos.conclAbertos = reverGratis;
  return campos;
}

window.reikiPainelNivel = function(id){
  const r = REG.find(x => x.id === id);
  if (!r) return;
  X.abrir('✅ Confirmar o nível', `<div class="card"><p><strong>${esc(r.nome)}</strong></p>
    <label>Nível que já tem</label><select id="rpNivel">${opcoesNivel(r.jaNivel)}</select>
    <label>Onde fez</label><select id="rpEscola"><option value="outra">Noutra escola</option><option value="minha" ${r.escola === 'minha' ? 'selected' : ''}>Na Hikari Fafe</option></select>
    ${caixaMarca('rpGratis', 'Deixar rever os níveis que já tem, sem pagar', r.escola === 'minha')}
    <button class="primary" style="margin-top:12px;" onclick="reikiPainelGravarNivel('${id}',this)">Confirmar</button></div>`);
};
window.reikiPainelGravarNivel = async function(id, btn){
  const r = REG.find(x => x.id === id);
  const nivel = document.getElementById('rpNivel').value, escola = document.getElementById('rpEscola').value;
  const gratis = document.getElementById('rpGratis').checked;
  btn.disabled = true;
  try {
    const a = await alunoDoRegisto(r);
    if (!a){ btn.disabled = false; return; }
    await gravar(a, camposNivel(a, nivel, escola, gratis));
    await publicarCartao(a);
    X.fechar(); X.toast('Nível confirmado.'); desenhar();
  } catch(e){ btn.disabled = false; X.toast('Não consegui guardar: ' + (e.message || e), true); }
};

window.reikiPainelRevisao = function(tipo, id){
  const { reg, aluno } = origem(tipo, id);
  if (!reg && !aluno) return;
  const rv = aluno?.revisao;
  const nivel = rv?.nivel || aluno?.nivelAtual || reg?.jaNivel || '1';
  X.abrir('🔁 Revisão (refresh)', `<div class="card"><p><strong>${esc((aluno || reg).nome)}</strong></p>
    <label>Nível a rever</label><select id="rpNivel">${opcoesNivel(nivel)}</select>
    <p class="muted" style="margin:8px 0 0;">Os módulos abrem sempre. Escolhe o resto:</p>
    ${caixaMarca('rpSimb', 'Símbolos e manual completo', rv ? rv.simbolos : true)}
    ${caixaMarca('rpTestes', 'Testes e prática dos 21 dias', rv ? rv.testes : false)}
    <label>Valor recebido (€) · deixa vazio se não recebeste nada</label><input id="rpValor" type="number" step="0.01" min="0" inputmode="decimal">
    <label>Método</label><select id="rpMetodo"><option>MB WAY</option><option>Transferência</option><option>Dinheiro</option></select>
    <button class="primary" style="margin-top:12px;" onclick="reikiPainelGravarRevisao('${tipo}','${id}',this)">Abrir a revisão</button></div>`);
};
window.reikiPainelGravarRevisao = async function(tipo, id, btn){
  const { reg, aluno } = origem(tipo, id);
  const nivel = document.getElementById('rpNivel').value;
  const valor = Number(String(document.getElementById('rpValor').value).replace(',', '.')) || 0;
  const simbolos = document.getElementById('rpSimb').checked, testes = document.getElementById('rpTestes').checked;
  const metodo = document.getElementById('rpMetodo').value;
  btn.disabled = true;
  try {
    const a = aluno || await alunoDoRegisto(reg);
    if (!a){ btn.disabled = false; return; }
    const hoje = hojeISO();
    const escola = reg ? reg.escola : 'minha';
    /* Quem vem de um registo não ganha os outros níveis de borla. */
    const campos = { revisao: { nivel, simbolos, testes, desde: hoje }, ...camposNivel(a, nivel, escola, reg ? false : null) };
    if (valor > 0){
      campos.pagamentos = [...(a.pagamentos || []), { id: 'p' + Date.now(), data: hoje, valor, metodo, nota: 'Revisão Nível ' + nivel, plano: 'rev-' + nivel }];
      if (Number(a.valorCurso) > 0 || !(a.pagamentos || []).length) campos.valorCurso = (Number(a.valorCurso) || 0) + valor;
    }
    await gravar(a, campos);
    await publicarCartao(a);
    X.fechar(); X.toast('Revisão aberta.'); desenhar();
  } catch(e){ btn.disabled = false; X.toast('Não consegui guardar: ' + (e.message || e), true); }
};
window.reikiPainelFecharRevisao = async function(id){
  const a = X.alunos.find(x => x.id === id);
  if (!a || !(await X.confirmar('Fechar a revisão?', a.nome + ' deixa de ver o nível em revisão. O pagamento fica registado.', 'Fechar'))) return;
  try { await gravar(a, { revisao: null }); await publicarCartao(a); X.toast('Revisão fechada.'); desenhar(); }
  catch(e){ X.toast('Não consegui guardar: ' + (e.message || e), true); }
};
