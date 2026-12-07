/* Ritual de abertura, de tratamento e de fecho dos atendimentos com pêndulo (só para a conta Hikari Fafe).
   Ecrã inteiro, passo a passo, com o nome do paciente já escrito. Os textos são editáveis e ficam na conta (tenants/{id}.ritualTextos).
   Uso: window.Ritual.abrir('abertura' | 'tratamento' | 'fecho', { nome, aoConcluir }) */
(function () {
  'use strict';
  var PADRAO = {
    abertura: [
      'Peço licença ao Deus do Pleroma para ser instrumento neste trabalho. Que seja Ele a conduzir, e eu apenas o canal.',
      'Invoco o Mestre Saint Germain, o Arcanjo Miguel e Saturno, o meu planeta regente. Peço licença ao meu Eu Superior e ao Eu Superior de {nome}, para o bem supremo de todos.',
      'Limpo este espaço, o meu campo e as minhas ferramentas. Consagro-me, a mim e às minhas ferramentas, ao serviço da luz.',
      'Protejo este espaço, a mim, {nome} e toda a minha família com o manto do Arcanjo Miguel.',
      'Dou início à pesquisa. Que assim seja.'
    ],
    tratamento: [
      'Peço licença ao Deus do Pleroma para ser instrumento neste tratamento. Que seja Ele a conduzir, e eu apenas o canal.',
      'Invoco o Mestre Saint Germain, o Arcanjo Miguel e Saturno, o meu planeta regente. Peço licença ao meu Eu Superior e ao Eu Superior de {nome}, para limpar apenas o que for permitido e para o bem supremo de todos.',
      'Limpo este espaço, o meu campo e as minhas ferramentas. Consagro-me, a mim e às minhas ferramentas, ao serviço da luz.',
      'Protejo este espaço, a mim, {nome} e toda a minha família com o manto do Arcanjo Miguel.',
      'Dou início à limpeza e ao tratamento. Que assim seja.'
    ],
    fecho: [
      'Agradeço ao Deus do Pleroma, a Saint Germain, ao Arcanjo Miguel, a Saturno e ao Eu Superior de {nome}.',
      'Devolvo o que não é meu e deixo de ser canal. Limpo o que sobrou, em mim, em {nome}, no espaço e nas ferramentas.',
      'Selo e blindo o espaço, o meu campo, o de {nome} e o da minha família com a luz violeta de Saint Germain e o escudo do Arcanjo Miguel. Cada um volta à sua energia e fica só com o que é seu.',
      'O trabalho está concluído e a porta está fechada. Que assim seja, e assim é. Respire três vezes e lave as mãos com água.'
    ]
  };
  var TITULO = { abertura: '🕯️ Ritual de abertura', tratamento: '🕯️ Ritual antes da limpeza e do tratamento', fecho: '🔒 Ritual de fecho' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  function textos() {
    var g = {}; try { g = (window.__ritualTextos && window.__ritualTextos()) || {}; } catch (e) {}
    var o = {}; Object.keys(PADRAO).forEach(function (k) { o[k] = (typeof g[k] === 'string' && g[k].trim()) ? g[k].split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean) : PADRAO[k].slice(); });
    return o;
  }
  var el = null;
  function fechar() { if (el) { el.remove(); el = null; document.body.style.overflow = ''; } }
  function abrir(tipo, opt) {
    opt = opt || {}; if (!PADRAO[tipo]) tipo = 'abertura'; fechar();
    var passos = textos()[tipo], i = 0, nome = (opt.nome || window.__ritualNome || '').trim(), edit = false, feito = false;
    el = document.createElement('div'); el.id = 'ritual-overlay';
    el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:linear-gradient(170deg,#1b1038,#0b0818);color:#f6efdc;overflow:auto;display:flex;flex-direction:column;font-family:system-ui,-apple-system,Segoe UI,sans-serif';
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
    function concluir() { if (feito) return; feito = true; fechar(); if (typeof opt.aoConcluir === 'function') { try { opt.aoConcluir(); } catch (e) { console.error(e); } } }
    function nomeCampo() {
      var lista = (window.__allPatientsCache || []).map(function (p) { return '<option value="' + esc(p.fullName) + '">'; }).join('');
      return '<input id="rt-nome" list="rt-lista" value="' + esc(nome) + '" placeholder="Nome do paciente" style="width:100%;box-sizing:border-box;padding:11px 13px;border-radius:12px;border:1px solid rgba(243,217,139,.5);background:rgba(255,255,255,.08);color:#fff;font:inherit"><datalist id="rt-lista">' + lista + '</datalist>';
    }
    function desenha() {
      var nm = nome || 'o paciente';
      if (edit) {
        var cru = textos()[tipo].join('\n\n');
        el.innerHTML = '<div style="max-width:560px;width:100%;margin:0 auto;padding:22px 18px"><h2 style="font-family:Georgia,serif;color:#f3d98b;margin:0 0 6px">✏️ Editar texto</h2><p style="opacity:.8;font-size:.9rem;margin:0 0 10px">Cada passo é um parágrafo, separado por uma linha em branco. Escreva <b>{nome}</b> onde quer que apareça o nome do paciente.</p>'
          + '<textarea id="rt-txt" rows="14" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid rgba(243,217,139,.5);background:rgba(255,255,255,.08);color:#fff;font:inherit;line-height:1.5">' + esc(cru) + '</textarea>'
          + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button id="rt-guardar" style="flex:1;padding:13px;border:0;border-radius:99px;background:#d4a94b;color:#2b2108;font-weight:700;font:inherit;font-weight:700">💾 Guardar</button><button id="rt-repor" style="padding:13px 16px;border:0;border-radius:99px;background:#3a2c63;color:#fff;font:inherit">Repor o padrão</button><button id="rt-cancela" style="padding:13px 16px;border:0;border-radius:99px;background:#3a2c63;color:#fff;font:inherit">Cancelar</button></div><p id="rt-msg" style="font-size:.85rem;margin-top:8px;opacity:.85"></p></div>';
        var grava = function (novo, ok) {
          var t = {}; try { t = Object.assign({}, (window.__ritualTextos && window.__ritualTextos()) || {}); } catch (e) {}
          if (novo) t[tipo] = novo; else delete t[tipo];
          Promise.resolve(window.__ritualGravar ? window.__ritualGravar(t) : Promise.reject(new Error('sem ligação'))).then(function () { passos = textos()[tipo]; i = 0; edit = false; desenha(); }, function () { el.querySelector('#rt-msg').textContent = 'Não foi possível guardar agora. Tente outra vez.'; });
        };
        el.querySelector('#rt-guardar').onclick = function () { var v = el.querySelector('#rt-txt').value.trim(); if (!v) { el.querySelector('#rt-msg').textContent = 'O texto não pode ficar vazio.'; return; } grava(v); };
        el.querySelector('#rt-repor').onclick = function () { grava(''); };
        el.querySelector('#rt-cancela').onclick = function () { edit = false; desenha(); };
        return;
      }
      var ultimo = i === passos.length - 1, barra = passos.map(function (_, k) { return '<i style="flex:1;height:5px;border-radius:9px;background:' + (k <= i ? '#f3d98b' : 'rgba(255,255,255,.2)') + '"></i>'; }).join('');
      var txt = esc(passos[i]).replace(/\{nome\}/g, '<b style="color:#f3d98b">' + esc(nm) + '</b>');
      el.innerHTML = '<div style="max-width:560px;width:100%;margin:0 auto;padding:20px 18px;display:flex;flex-direction:column;min-height:100%;box-sizing:border-box">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-family:Georgia,serif;color:#f3d98b;font-size:1.15rem">' + TITULO[tipo] + '</b><button id="rt-saltar" style="background:none;border:1px solid rgba(255,255,255,.35);color:#e9e2cc;border-radius:99px;padding:6px 12px;font:inherit;font-size:.85rem">Saltar</button></div>'
        + '<div style="margin:14px 0 4px;font-size:.8rem;opacity:.8">Paciente</div>' + nomeCampo()
        + '<div style="display:flex;gap:5px;margin:18px 0 6px">' + barra + '</div><div style="font-size:.8rem;opacity:.75">Passo ' + (i + 1) + ' de ' + passos.length + '</div>'
        + '<div style="flex:1;display:flex;align-items:center;justify-content:center;padding:18px 4px"><p style="font-family:Georgia,serif;font-size:1.3rem;line-height:1.6;text-align:center;margin:0">' + txt + '</p></div>'
        + '<div style="display:flex;gap:8px"><button id="rt-ant" ' + (i === 0 ? 'disabled' : '') + ' style="padding:14px 18px;border:0;border-radius:99px;background:#3a2c63;color:#fff;font:inherit;opacity:' + (i === 0 ? '.4' : '1') + '">←</button><button id="rt-prox" style="flex:1;padding:14px;border:0;border-radius:99px;background:#d4a94b;color:#2b2108;font:inherit;font-weight:700;font-size:1.05rem">' + (ultimo ? '✅ Concluído' : 'Seguinte →') + '</button></div>'
        + '<button id="rt-edit" style="background:none;border:0;color:#cfc8b0;font:inherit;font-size:.85rem;margin:12px auto 0;text-decoration:underline">✏️ Editar este texto</button></div>';
      var inp = el.querySelector('#rt-nome'); inp.oninput = function () { nome = inp.value; window.__ritualNome = nome; el.querySelectorAll('p b').forEach(function (b) { b.textContent = nome.trim() || 'o paciente'; }); };
      el.querySelector('#rt-saltar').onclick = concluir;
      el.querySelector('#rt-ant').onclick = function () { if (i > 0) { i--; desenha(); } };
      el.querySelector('#rt-prox').onclick = function () { if (ultimo) concluir(); else { i++; desenha(); el.scrollTop = 0; } };
      el.querySelector('#rt-edit').onclick = function () { edit = true; desenha(); };
    }
    desenha();
  }
  // Para o paciente certo: usa o último nome conhecido (a Triagem preenche-o ao escolher o paciente).
  // Menu rápido (botão 🕯️): escolher qual ritual fazer.
  function menu(opt) {
    fechar(); el = document.createElement('div'); el.id = 'ritual-overlay';
    el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(10,8,24,.8);display:flex;align-items:flex-end;justify-content:center';
    var b = function (id, t) { return '<button id="' + id + '" style="display:block;width:100%;padding:15px;margin-top:10px;border:0;border-radius:99px;background:#d4a94b;color:#2b2108;font:inherit;font-weight:700">' + t + '</button>'; };
    el.innerHTML = '<div style="width:100%;max-width:520px;background:#1b1038;color:#f6efdc;border-radius:22px 22px 0 0;padding:20px 18px 26px"><b style="font-family:Georgia,serif;color:#f3d98b;font-size:1.15rem">🕯️ Qual ritual?</b>' + b('rm-a', '🕯️ Abertura (antes da pesquisa)') + b('rm-t', '🧹 Antes da limpeza e do tratamento') + b('rm-f', '🔒 Fecho') + '<button id="rm-x" style="display:block;margin:12px auto 0;background:none;border:0;color:#cfc8b0;font:inherit;text-decoration:underline">Cancelar</button></div>';
    document.body.appendChild(el);
    var go = function (t) { return function () { fechar(); abrir(t, opt); }; };
    el.querySelector('#rm-a').onclick = go('abertura'); el.querySelector('#rm-t').onclick = go('tratamento'); el.querySelector('#rm-f').onclick = go('fecho'); el.querySelector('#rm-x').onclick = fechar;
  }
  window.Ritual = { abrir: abrir, menu: menu, fechar: fechar, padrao: PADRAO };
})();
