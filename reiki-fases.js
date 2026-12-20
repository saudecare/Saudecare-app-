/* Fases de acesso da Área do Aluno (Hikari Fafe Escola de Reiki).
   Preços, datas e o que cada fase abre mudam só aqui.
   Alunos antigos (cartão sem "fase") ficam com tudo aberto, como estavam. */
export const INSCRICAO = 50;
export const DESCONTO_TOTAL = 30;
export const PRECOS = { '1': 180, '2': 200, '3A': 260, '3B': 300 };
export const DIAS_PARA_PAGAR = 30;
export const TOLERANCIA = 7;
export const DIAS_GRATIS = 15;
export const NOMES_FASE = { gratis: '🌱 Grátis', inscrito: '📝 Inscrito', sintonizado: '✨ Sintonizado' };
/* Último módulo que o inscrito abre antes da sintonização (no Nível 2 o módulo 2 já traz os símbolos). */
export const limiteInscrito = nivel => String(nivel) === '1' ? 3 : 1;

const arred = v => Math.round(v * 100) / 100;
export const hojeISO = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Lisbon' });
export function somaDias(iso, n){ const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
export const dataPT = iso => iso ? iso.split('-').reverse().join('/') : '';

export function totalDe(nivel, modo){ return (PRECOS[nivel] || 0) - (modo === 'total' ? DESCONTO_TOTAL : 0); }
export function partes(nivel, modo){
  const total = totalDe(nivel, modo);
  if (modo === 'total') return [{ rotulo: 'Pagamento total', valor: total }];
  const meio = arred((total - INSCRICAO) / 2);
  return [{ rotulo: 'Inscrição', valor: INSCRICAO }, { rotulo: 'Na sintonização', valor: meio },
          { rotulo: 'Um mês depois', valor: arred(total - INSCRICAO - meio) }];
}

/* Contas de um aluno com plano. */
export function contas(aluno){
  const p = aluno && aluno.plano;
  if (!p || !p.nivel) return null;
  const total = totalDe(p.nivel, p.modo);
  const pago = arred((aluno.pagamentos || []).filter(x => x.plano === p.nivel || (!x.plano && p.desde && x.data >= p.desde)).reduce((t, x) => t + (Number(x.valor) || 0), 0));
  const falta = Math.max(0, arred(total - pago));
  let devido = 0, proxima = null, soma = 0;
  for (const x of partes(p.nivel, p.modo)){
    soma = arred(soma + x.valor);
    if (soma > pago){ devido = arred(soma - pago); proxima = x.rotulo; break; }
  }
  const fase = p.sintonizadoEm ? 'sintonizado' : (pago >= Math.min(INSCRICAO, total) ? 'inscrito' : 'gratis');
  return { total, pago, falta, devido, proxima, fase, tudoPago: falta <= 0, pagarAte: p.pagarAte || '' };
}

/* Campos a juntar ao cartão de acesso do aluno. */
export function camposCartao(aluno){
  const c = contas(aluno);
  const extra = {};
  if (aluno && aluno.revisao) extra.revisao = aluno.revisao;
  if (aluno && aluno.conclAbertos === false) extra.conclAbertos = false;
  if (aluno && aluno.nivelExterno) extra.nivelExterno = aluno.nivelExterno;
  if (aluno && aluno.gratisDesde) extra.gratisDesde = aluno.gratisDesde;
  if (aluno && (aluno.pagamentos || []).some(p => !p.plano || String(p.plano).startsWith('rev-'))) extra.jaPagou = true;
  if (c) return { ...extra, fase: c.fase, faseNivel: aluno.plano.nivel, tudoPago: c.tudoPago, pagarAte: c.pagarAte };
  return aluno && aluno.origem === 'area-aluno' ? { ...extra, fase: 'gratis', faseNivel: '', tudoPago: false, pagarAte: '' } : extra;
}

/* Nível feito noutra escola e não aberto pelo Mestre. Os níveis feitos aqui ficam sempre abertos. */
export function foraDaqui(cartao, nivel){
  if (!cartao || cartao.conclAbertos !== false) return false;
  const ORDEM = ['1', '2', '3A', '3B'];
  return !cartao.nivelExterno || ORDEM.indexOf(String(nivel)) <= ORDEM.indexOf(String(cartao.nivelExterno));
}

/* Os 15 dias grátis. Só contam para quem nunca pagou nada nem fez nível na escola. */
const paraISO = t => t && t.toDate ? t.toDate().toLocaleDateString('sv-SE', { timeZone: 'Europe/Lisbon' }) : '';
export function periodoGratis(cartao, hoje){
  if (!cartao || cartao.fase !== 'gratis' || cartao.revisao || cartao.jaPagou) return null;
  if (cartao.nivel && cartao.conclAbertos !== false) return null;
  const inicio = cartao.gratisDesde || paraISO(cartao.criadoEm) || paraISO(cartao.atualizadoEm);
  if (!inicio) return null;
  hoje = hoje || hojeISO();
  const ate = somaDias(inicio, DIAS_GRATIS);
  const dias = Math.round((Date.parse(ate) - Date.parse(hoje)) / 86400000);
  return { ate, dias: Math.max(0, dias), acabou: hoje > ate };
}

/* Quadro de preços, igual no registo e na área do aluno. */
export function htmlPrecos(niveis){
  const v = n => String(n).replace('.', ',') + ' €';
  return (niveis || Object.keys(PRECOS)).sort().map(n => {
    const p = partes(n, 'faseado');
    return '<div style="border:1px solid #eadfca;border-radius:12px;padding:10px 12px;margin-top:8px;text-align:left;font-size:.9rem;">'
      + '<b>Reiki Nível ' + n + '</b>'
      + '<div style="background:#f4ecd9;border:2px solid #8a5518;border-radius:10px;padding:10px 12px;margin:8px 0;text-align:center;"><div style="font-size:.8rem;color:#6b4210;">Pagamento total · tudo aberto logo</div><div style="font-size:1.6rem;font-weight:800;color:#8a5518;">' + v(totalDe(n, 'total')) + '</div></div>'
      + '<span style="color:#6b5a44;">Ou por fases (+' + v(DESCONTO_TOTAL) + '): ' + v(p[0].valor) + ' inscrição + ' + v(p[1].valor) + ' na sintonização + ' + v(p[2].valor) + ' um mês depois = <b>' + v(totalDe(n, 'faseado')) + '</b></span></div>';
  }).join('');
}
export const TEXTO_FASES = 'Vês já todos os módulos de cada nível, com cadeado. Com a inscrição abrem os primeiros. No dia da sintonização, com o pagamento seguinte, abre o resto. Quem paga tudo de uma só vez tem tudo aberto logo. O certificado sai com tudo pago. O pagamento é por MB WAY para 928 122 918 (Ricardo Correia) e a área abre quando o Mestre o registar.';

/* O que este cartão abre no nível que o aluno está a estudar. */
export function acesso(cartao, nivel, hoje){
  const livre = { restrito: false, modulos: true, limite: 999, certificado: true, fase: '', atraso: false, bloqueado: false, simbolos: true, testes: true, revisao: false };
  if (!cartao || !cartao.fase) return livre;
  hoje = hoje || hojeISO();
  /* Revisão (refresh): abre o nível inteiro; o Mestre escolhe se traz símbolos e testes. */
  const r = cartao.revisao;
  if (r && String(r.nivel) === String(nivel))
    return { ...livre, certificado: false, fase: 'revisao', revisao: true, simbolos: !!r.simbolos, testes: !!r.testes };
  /* Níveis já concluídos continuam abertos para rever. */
  const ORDEM = ['1', '2', '3A', '3B'];
  if (!foraDaqui(cartao, nivel) && cartao.nivel && ORDEM.indexOf(String(nivel)) <= ORDEM.indexOf(String(cartao.nivel)) && String(cartao.faseNivel) !== String(nivel)) return livre;
  const doNivel = !cartao.faseNivel || String(cartao.faseNivel) === String(nivel);
  const fase = doNivel ? cartao.fase : 'gratis';
  const atraso = fase === 'sintonizado' && !cartao.tudoPago && !!cartao.pagarAte && hoje > cartao.pagarAte;
  const bloqueado = atraso && hoje > somaDias(cartao.pagarAte, TOLERANCIA);
  const certificado = !!cartao.tudoPago;
  if (fase === 'sintonizado' && !bloqueado) return { ...livre, certificado, fase, atraso };
  /* Pagou tudo de uma vez: abre tudo logo, sem esperar pela sintonização. */
  if (fase === 'inscrito' && certificado) return { ...livre, certificado, fase };
  if (fase === 'inscrito') return { simbolos: false, testes: false, revisao: false, restrito: true, modulos: true, limite: limiteInscrito(nivel), certificado: false, fase, atraso: false, bloqueado: false };
  /* previa: vê os módulos do nível, todos com cadeado, até pagar a inscrição. */
  return { simbolos: false, testes: false, revisao: false, restrito: true, modulos: false, previa: !bloqueado, limite: -1, certificado: false, fase: bloqueado ? 'sintonizado' : 'gratis', atraso, bloqueado };
}
