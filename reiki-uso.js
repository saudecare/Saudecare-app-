/* Regista a atividade do aluno (entradas, dias, o que abre) na conversa privada dele,
   para o Mestre ver a evolução no painel. Nada é gravado na pré-visualização. */
import { doc, setDoc, increment, arrayUnion, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const hoje = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Lisbon' });

/* pagina: 'sala' | 'percurso' | 'simbolos' | 'modulo' ...; detalhe: texto curto do que abriu. */
export function registarUso(db, tenant, codigo, pagina, detalhe, preview){
  try {
    if (preview || !db || !tenant || !codigo || codigo === 'PREVIEW') return;
    const chave = 'uso_' + codigo;
    const novaSessao = !sessionStorage.getItem(chave);
    if (novaSessao) sessionStorage.setItem(chave, '1');
    const uso = { ultima: serverTimestamp(), dias: arrayUnion(hoje()), vistas: { [pagina]: increment(1) } };
    if (novaSessao) uso.entradas = increment(1);
    if (detalhe) uso.ultimaAcao = String(detalhe).slice(0, 80);
    setDoc(doc(db, 'tenants', tenant, 'reikiThreads', codigo), { codigo, uso }, { merge: true }).catch(() => {});
  } catch(e){}
}
