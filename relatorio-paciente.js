/* Relatório do paciente: curto, humano e sem termos técnicos.
   Mostra o que foi encontrado, o que foi feito e a comparação com a última consulta.
   Na última consulta mostra o percurso todo. Escrito na voz do terapeuta. */

// Cada ponto da pesquisa em palavras simples: [nome, como se pode notar, o que foi feito]
const P = {
 'Miasma':['Um peso antigo','Cansaço e sensação de carregar algo que vem de trás.','aliviar esse peso antigo'],
 'Olho Gordo / Inveja':['Olhares e energias de fora','Cansaço repentino ou a sensação de que as coisas emperram.','proteger-te das energias de fora'],
 'Magia Consciente':['Uma intenção negativa vinda de fora','Sensação de travão, sem razão clara.','limpar essa influência e reforçar a proteção'],
 'Magia Inconsciente':['Pensamentos pesados de outras pessoas','Mal-estar depois de estar com certas pessoas.','libertar o que não é teu'],
 'Trabalho Feito / Ritual':['Uma influência de fora a travar','Sensação de que nada avança.','desfazer essa influência e proteger'],
 'Bumerangue (trabalho enviado que retrocedeu)':['Uma energia que voltou para trás','Contratempos seguidos.','acalmar e equilibrar essa energia'],
 'Obsessor / Entidade Agarrada':['Uma companhia energética que pesava','Cabeça pesada, mudanças de humor, cansaço.','afastar o que não te pertence, com calma'],
 'Possessão Parcial':['Momentos de não te sentires tu','Reações que parecem não ser tuas.','devolver-te ao teu centro'],
 'Larva Astral':['Restos de energia que cansam','Falta de força e pensamentos repetidos.','limpar esses restos de energia'],
 'Ataque Psíquico Ativo':['Uma tensão dirigida a ti','Inquietação e sono agitado.','criar proteção à tua volta'],
 'Implante Energético':['Um bloqueio instalado há algum tempo','Sempre o mesmo travão no mesmo sítio.','soltar esse bloqueio'],
 'Chip Energético':['Um padrão preso','Reações automáticas que se repetem.','soltar esse padrão'],
 'Campo Electromagnético':['Excesso de aparelhos e ecrãs','Cansaço, dores de cabeça ou dificuldade em desligar.','descarregar e reequilibrar a tua energia'],
 'Geopatia':['O sítio onde passas muito tempo','Acordar sem descanso.','harmonizar a tua energia com o espaço'],
 'Vínculo/Cordão Kármico Negativo':['Um laço antigo que ainda puxa','Dificuldade em largar alguém ou uma situação.','soltar esse laço com respeito'],
 'Amarração':['Um laço que prendia','Pensamento preso numa pessoa, sem descanso.','devolver-te a tua liberdade'],
 'Ligação a Pessoa Tóxica (fio de dreno)':['Uma relação que te gasta','Ficar sem forças depois de certos contactos.','cortar o que te tira energia'],
 'Herança Familiar Negativa (Miasma Ancestral)':['Um peso que vem da família','Repetir dores que já eram de quem veio antes.','aliviar o que vem da família'],
 'Praga/Maldição de Linhagem Familiar':['Palavras pesadas antigas na família','Sensação de que a história se repete.','libertar essas palavras e trazer paz'],
 'Padrão Repetido na Família (ciclo geracional)':['Um ciclo que se repete em casa','Situações iguais de geração em geração.','ajudar a fechar esse ciclo'],
 'Karma de Vidas Passadas':['Aprendizagens antigas','Situações que voltam até serem compreendidas.','suavizar o que vem de trás'],
 'Voto de Pobreza (de vida passada)':['Dificuldade em receber','O dinheiro não fica, ou há culpa ao ter.','abrir espaço para receberes'],
 'Voto de Solidão/Castidade (de vida passada)':['Dificuldade em deixar alguém aproximar-se','Sentir solidão mesmo acompanhado.','abrir o coração à companhia'],
 'Voto de Silêncio (de vida passada)':['Dificuldade em falar do que sentes','Engolir o que querias dizer.','soltar a tua voz'],
 'Contrato Kármico de Dependência':['Dependência que prende','Dificuldade em decidir sem outra pessoa.','devolver-te a tua força'],
 'Bloqueio Psicológico/Emocional Reprimido':['Emoções guardadas','Aperto no peito ou vontade de chorar.','deixar as emoções saírem com calma'],
 'Trauma Não Resolvido (desta vida)':['Uma ferida que ainda dói','Certas situações mexem muito contigo.','trazer alívio a essa ferida'],
 'Padrão Mental Autossabotador':['Ser demasiado exigente contigo','Desistir ou duvidar antes de tentar.','acalmar essa voz e dar confiança'],
 'Culpa Inconsciente':['Uma culpa que pesa','Pedir desculpa por tudo ou não te sentires merecedor.','aliviar a culpa'],
 'Medo Paralisante Enraizado':['Um medo que trava','Adiar o que queres por receio.','dar coragem e segurança'],
 'Ansiedade Energética Crónica':['Uma inquietação constante','Cabeça sempre ligada e peito apertado.','trazer calma'],
 'Memória Celular de Trauma':['Marcas que o corpo guardou','Tensão sem saber porquê.','ajudar o corpo a descontrair'],
 'Egrégora Negativa (pensamento-forma coletivo)':['O ambiente pesado à volta','Apanhar o desânimo de grupos ou notícias.','separar o que é teu do que é dos outros'],
 'Fragmentação/Desconexão da Alma':['Sentir-te longe de ti','Vazio ou falta de vontade.','voltar a ligar-te a ti'],
 'Interferência de Baixo Astral em Sonhos':['Noites agitadas','Sonhos pesados e acordar sem descanso.','proteger o teu descanso'],
 'Sobrecarga de Empatia':['Carregar as dores dos outros','Ficar esgotado depois de ajudar.','ajudar-te a cuidar sem carregar'],
 'Fadiga Energética Crónica sem causa física':['Um cansaço que se arrasta','Falta de força mesmo depois de dormir.','recuperar a tua energia'],
 'Bloqueio de Abundância por Crença Herdada':['Ideias antigas sobre o dinheiro','Sentir que nunca vai chegar.','abrir caminho à abundância'],
 'Autossabotagem por Medo do Sucesso':['Receio de avançar quando corre bem','Travar mesmo perto de conseguir.','dar segurança para avançares'],
 'Bloqueio de Criatividade/Fertilidade':['Criatividade parada','Falta de ideias e de entusiasmo.','despertar a vontade de criar']
};
const AREAS = { 'Raiz':'Sentir segurança', 'Sacro':'Emoções e alegria', 'Plexo Solar':'Confiança', 'Coração':'Afeto e coração', 'Garganta':'Dizer o que se sente', 'Terceiro Olho':'Clareza e decisões', 'Coroa':'Paz interior', 'Estrela da Alma':'Sentido da vida', 'Portal Estelar':'Ligação espiritual' };
const CORPOS = { fisico:'o corpo', etereo:'a vitalidade', astral:'as emoções', 'mental-inf':'os pensamentos do dia a dia', 'mental-sup':'a forma de ver a vida', budico:'o amor', atmico:'a ligação à tua essência' };
const CAMINHOS = { 'Aberto':'ok', 'Parcialmente Aberto':'de', 'Bloqueado':'bl', 'Muito Bloqueado':'bl' };

// Como a pessoa se pode estar a sentir: por tema, sempre como possibilidade e com o porquê
const TEMAS = {
 seguranca:{ sentir:'com pouco chão, mais preocupado(a) com o amanhã', viver:'uma fase de incerteza, com casa, dinheiro ou trabalho a pedir atenção', mae:'procurar mais apoio ou, pelo contrário, não querer preocupar', pai:'sentir falta de um apoio firme, ou reagir quando te dizem o que fazer', irmaos:'sentir que carregas mais do que os outros', amor:'precisar de sinais de que podes contar com a outra pessoa' },
 emocoes:{ sentir:'com as emoções à flor da pele, ou sem vontade para o que antes te dava gosto', viver:'coisas guardadas há algum tempo, que agora pedem para sair', mae:'emocionar-te ou irritar-te por coisas pequenas', pai:'guardar o que sentes para evitar conversas difíceis', irmaos:'afastar-te um pouco para não discutir', amor:'querer proximidade e, logo a seguir, precisar de espaço' },
 confianca:{ sentir:'a duvidar de ti, mesmo quando fazes bem', viver:'decisões ou passos que tens vindo a adiar', mae:'ouvir um conselho como se fosse uma crítica', pai:'querer provar o teu valor', irmaos:'comparar-te, mesmo sem querer', amor:'precisar de ouvir que és importante' },
 afeto:{ sentir:'com o coração mais fechado ou magoado', viver:'uma mágoa, uma saudade ou a sensação de dar mais do que recebes', mae:'sentir falta de colo, mesmo sem o pedir', pai:'ficar mais distante para te protegeres', irmaos:'recordar coisas antigas que ainda mexem contigo', amor:'ter receio de te entregar ou sentir pouca atenção' },
 expressao:{ sentir:'com palavras presas, a engolir o que querias dizer', viver:'conversas importantes que ficaram por ter', mae:'responder pouco, ou explodir depois de muito calar', pai:'evitar certos assuntos', irmaos:'deixar passar coisas que te incomodam', amor:'esperar que a outra pessoa adivinhe o que precisas' },
 clareza:{ sentir:'com a cabeça cheia e dificuldade em decidir', viver:'várias escolhas ao mesmo tempo, sem saber por onde começar', mae:'perder a paciência com muitas perguntas', pai:'ficar na defesa quando te pedem uma resposta', irmaos:'preferir não dar opinião', amor:'parecer distante, quando na verdade estás a pensar' },
 cansaco:{ sentir:'sem energia, como se o descanso não chegasse', viver:'um período em que deste muito de ti e pouco recebeste', mae:'ter menos disponibilidade do que gostarias', pai:'responder de forma mais seca, por cansaço', irmaos:'adiar encontros ou mensagens', amor:'querer companhia sem ter força para grandes conversas' },
 pressao:{ sentir:'inquieto(a), em alerta, a dormir pior', viver:'um ambiente pesado à tua volta, que te afeta mais do que mostras', mae:'irritar-te mais depressa', pai:'sentir-te incompreendido(a)', irmaos:'entrar em pequenas discussões sem saber bem porquê', amor:'estar mais desconfiado(a) ou sensível ao tom' }
};
const AREA_TEMA = { 'Raiz':'seguranca', 'Sacro':'emocoes', 'Plexo Solar':'confianca', 'Coração':'afeto', 'Garganta':'expressao', 'Terceiro Olho':'clareza', 'Coroa':'cansaco', 'Estrela da Alma':'confianca', 'Portal Estelar':'clareza' };
const CAUSA_TEMA = [ [/Olho Gordo|Magia|Trabalho Feito|Bumerangue|Obsessor|Possessão|Ataque|Egrégora|Sonhos|Ansiedade|Medo|Geopatia|Campo/, 'pressao'], [/Larva|Fadiga|Empatia|Implante|Chip|Miasma$/, 'cansaco'], [/Amarração|Tóxica|Vínculo|Solidão|Dependência/, 'afeto'], [/Emocional|Trauma|Memória|Culpa/, 'emocoes'], [/Autossabot|Sucesso|Criatividade|Fragmentação/, 'confianca'], [/Pobreza|Abundância|Herança|Linhagem|Família|Karma/, 'seguranca'], [/Silêncio/, 'expressao'] ];
// Cartas tiradas (número do arcano): entram só como "o que podes estar a viver", sem falar em cartas
const VIVER = ['um recomeço que entusiasma e assusta ao mesmo tempo','capacidades tuas que ainda estão por usar','algo que sentes por dentro e ainda não disseste','um desejo ou projeto a querer crescer','a necessidade de pôr ordem e limites','ideias antigas da família que já não te servem','uma escolha entre o que sentes e o que pensas','vontade de avançar, puxado(a) para lados diferentes','um tempo que pede paciência em vez de luta','necessidade de algum sossego para ver com clareza','uma mudança de página a aproximar-se','algo por resolver, onde procuras justiça e equilíbrio','a sensação de estar tudo em pausa','o fim de uma etapa que ainda custa','uma recuperação lenta, mas verdadeira','um hábito ou uma prisão difícil de largar','uma mudança que abanou o que tinhas como certo','esperança depois de um tempo difícil','dúvidas que te tiram o descanso','um tempo de mais clareza e alegria a chegar','uma vontade interior de mudar que pede resposta','um ciclo importante a chegar a bom porto'];

function sentirBlocos(atual, leitura, nome1, terc){
  const temas = []; const porque = {};
  const junta1 = (t, razao) => { if (!temas.includes(t)){ temas.push(t); porque[t] = razao; } };
  (atual.causas || []).forEach(c => { const r = CAUSA_TEMA.find(x => x[0].test(c)); if (r) junta1(r[1], `apareceu "${rpNome(c).toLowerCase()}"`); });
  (atual.chakras || []).slice().sort((a, b) => PESO[COD[estado(b)] || 'ok'] - PESO[COD[estado(a)] || 'ok']).forEach(c => { const e = estado(c); if (e !== 'ok' && e !== 'np' && AREA_TEMA[c.nome]) junta1(AREA_TEMA[c.nome], `a área "${AREAS[c.nome].toLowerCase()}" pede atenção`); });
  const vive = leitura ? [leitura.momento, leitura.porTras].map(x => x && VIVER[x.n]).filter(Boolean) : [];
  if (!temas.length && !vive.length) return [];
  const usar = temas.slice(0, 3), out = [];
  const de = terc ? f => f.replace(/\b(quando|antes) te /g, '$1 lhe ').replace(/\bque te (afeta|tiram|incomodam)/g, 'que $1').replace(/\bprotegeres\b/g, 'proteger').replace(/\brecebes\b/g, 'recebe').replace(/\bde ti\b/g, 'de si').replace(/\bcontigo\b/g, 'consigo').replace(/\bte\b/g, 'se').replace(/\bés\b/g, 'é').replace(/\bcarregas\b/g, 'carrega').replace(/\bdeste\b/g, 'deu').replace(/\bestás\b/g, 'está').replace(/\bprecisas\b/g, 'precisa').replace(/\btens\b/g, 'tem').replace(/\btinhas\b/g, 'tinha').replace(/\bprocuras\b/g, 'procura').replace(/\bfazes\b/g, 'faz').replace(/\bsentes\b/g, 'sente').replace(/\bpensas\b/g, 'pensa').replace(/\btuas\b/g, 'suas') : f => f;
  const paras = [terc ? `Pelo que vi, ${nome1} pode andar assim:` : 'Pelo que vi, é possível que andes assim:'];
  usar.forEach(t => paras.push(de(`• ${TEMAS[t].sentir[0].toUpperCase() + TEMAS[t].sentir.slice(1)}. Isto porque ${porque[t]}.`)));
  const viver = vive.length ? vive : usar.slice(0, 2).map(t => TEMAS[t].viver);
  if (viver.length) paras.push(de((terc ? 'Pode estar a viver ' : 'Podes estar a viver ') + junta(viver) + '.'));
  out.push({ tipo:'texto', icone:'🫂', titulo: terc ? `Como ${nome1} se pode estar a sentir` : 'Como te podes estar a sentir', paras });
  if (usar.length){
    const rel = [['mae','Com a mãe'],['pai','Com o pai'],['irmaos','Com irmãos'],['amor','No amor']].map(([k, rot], i) => { const t = usar[i % usar.length]; return de(`${rot}: podes ${TEMAS[t][k]}. Porquê? Porque ${porque[t]}.`); });
    out.push({ tipo:'lista', icone:'👨‍👩‍👧', titulo: terc ? 'Nas relações' : 'Nas tuas relações', marca:'•', itens: (terc ? rel.map(x => x.replace(': podes ', ': pode ')) : rel).concat(terc ? 'São possibilidades, não são certezas: vale o que fizer sentido.' : 'Lê só o que fizer sentido para a tua vida. São possibilidades, não são certezas.') });
  }
  return out;
}

// ── Figuras ──
const CORES = { ok:'#2e9d57', de:'#e8a317', bl:'#d0453b', na:'#c9c4d1' };
const silhueta = (cor) => `<circle cx="100" cy="42" r="20" fill="${cor}"/><path d="M100 64c-28 0-38 14-42 40l-8 52c-2 10 10 12 12 3l10-46 3 40-8 30c-4 16 8 20 20 14l13-8 13 8c12 6 24 2 20-14l-8-30 3-40 10 46c2 9 14 7 12-3l-8-52c-4-26-14-40-42-40z" fill="${cor}"/>`;
const PONTOS = [['Coroa',18],['Terceiro Olho',45],['Garganta',72],['Coração',98],['Plexo Solar',124],['Sacro',150],['Raiz',176]];
function figChakras(chakras){
  const m = {}; (chakras || []).forEach(c => { const e = estado(c); if (e !== 'np') m[c.nome] = COD[e]; });
  if (!PONTOS.some(([n]) => m[n])) return null;
  const g = PONTOS.map(([n, y]) => { const k = m[n] || 'na', f = CORES[k]; return `<line x1="108" y1="${y}" x2="178" y2="${y}" stroke="#d8d2e0"/><circle cx="100" cy="${y}" r="${k === 'ok' || k === 'na' ? 7 : 10}" fill="${f}" stroke="#fff" stroke-width="2.5"/><text x="182" y="${y - 1}" font-size="12" font-weight="700" fill="#2b2236">${n}</text><text x="182" y="${y + 11}" font-size="9.5" fill="#6d6477">${AREAS[n]}</text>`; }).join('');
  return { tipo:'mapa', icone:'🌀', titulo:'Os teus centros de energia', legenda:'Verde: bem · Amarelo: atenção · Vermelho: a cuidar', html:`<svg viewBox="30 8 270 220" style="width:100%;max-width:340px" role="img" aria-label="Os sete centros de energia">${silhueta('#e6e0ee')}${g}</svg>` };
}
const SETE = [['fisico','O corpo'],['etereo','A vitalidade'],['astral','As emoções'],['mental-inf','Os pensamentos'],['mental-sup','A visão da vida'],['budico','O amor'],['atmico','A essência']];
function figCorpos(corpos){
  if (!corpos || !SETE.some(([k]) => corpos[k] > 0)) return null;
  const cor = k => corpos[k] >= 2 ? CORES.bl : corpos[k] > 0 ? CORES.de : CORES.ok;
  const aneis = SETE.map(([k], i) => ({ k, i })).reverse().map(({ k, i }) => `<ellipse cx="100" cy="120" rx="${52 + i * 8}" ry="${108 + i * 8}" fill="${cor(k)}" fill-opacity=".07" stroke="${cor(k)}" stroke-width="${corpos[k] > 0 ? 3 : 1.2}"/>`).join('');
  const chaves = SETE.map(([k, rot], i) => `<span style="display:inline-block;margin:3px 6px;font-size:12px"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${cor(k)};margin-right:4px"></i>${i + 1}. ${rot}</span>`).join('');
  return { tipo:'mapa', icone:'🧘', titulo:'As sete camadas da tua energia', legenda:'De dentro para fora. A cor mostra como está cada uma.', html:`<svg viewBox="-6 -44 212 328" style="width:100%;max-width:240px" role="img" aria-label="As sete camadas de energia">${aneis}<g transform="translate(0,28)">${silhueta('#bfb4cf')}</g></svg><div>${chaves}</div>` };
}

// o nome aparece sempre escrito da mesma maneira (nunca tudo em maiúsculas ou minúsculas)
export const rpNomeProprio = n => { const s = String(n || '').trim().replace(/\s+/g, ' '); if (s !== s.toUpperCase() && s !== s.toLowerCase()) return s; return s.toLowerCase().split(' ').map((p, i) => i && /^(de|da|do|das|dos|e)$/.test(p) ? p : p.charAt(0).toUpperCase() + p.slice(1)).join(' '); };
export const rpNome = n => (P[n] || [n])[0];
const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const junta = l => l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1];
const estado = c => { if (!c) return 'ok'; if (c.estado === 'np') return 'np'; if (['ok','desarmonia','bloqueado'].includes(c.estado)) return c.estado; const p = Number(c.percentagem); return isNaN(p) ? 'ok' : p < 40 ? 'bloqueado' : p < 70 ? 'desarmonia' : 'ok'; };
const COD = { ok:'ok', desarmonia:'de', bloqueado:'bl' }, PESO = { ok:0, de:1, bl:2 };
const ms = ts => !ts ? 0 : ts.toMillis ? ts.toMillis() : ts.seconds != null ? ts.seconds * 1000 : 0;
const dia = t => t ? new Date(t).toLocaleDateString('pt-PT') : '';
// estados das áreas e dos caminhos de uma consulta: { nome: 'ok'|'de'|'bl' }
function areas(c){
  const r = {};
  (c.chakras || []).forEach(x => { const e = estado(x); if (e !== 'np' && AREAS[x.nome]) r[AREAS[x.nome]] = COD[e]; });
  const ab = CAMINHOS[c.abertura || c.aberturaCaminhos]; if (ab) r['Caminhos da vida'] = ab;
  return r;
}

/* d = { nome, pedinte, rel, data, anteriores:[relatórios guardados], atual:{causas:[nomes], chakras, abertura},
         corpos, tratado, pedido, perfil:bloco|null, ultima, nota, link, alvos, blocosExtra, terapeuta, negocio } */
export function rpModelo(d){
  d = { ...d, nome: rpNomeProprio(d.nome), pedinte: rpNomeProprio(d.pedinte) };
  const n1 = String(d.nome || '').trim().split(/\s+/)[0] || '';
  const terc = !!(d.pedinte || '').trim(), quem = terc ? d.pedinte.trim().split(/\s+/)[0] : n1;
  const T = (a, b) => terc ? b : a;
  // uma consulta por dia (a última guardada desse dia), sem contar a de hoje
  const porDia = new Map();
  (d.anteriores || []).slice().sort((a, b) => ms(a.generatedAt) - ms(b.generatedAt)).forEach(x => { const k = dia(ms(x.generatedAt)); if (k && k !== d.data) porDia.set(k, x); });
  const serie = [...porDia].map(([data, x]) => ({ data, causas: x.baixaVibracaoDetetada || [], chakras: x.chakras, abertura: x.aberturaCaminhos, bovisIni: x.bovisInicial, bovisFin: x.bovisFinal }));
  const atual = { data: d.data, ...d.atual };
  serie.push(atual);
  const n = serie.length, ant = n > 1 ? serie[n - 2] : null;
  // a mesma pessoa não recebe a mesma frase em consultas seguidas, e pessoas diferentes começam em frases diferentes
  const base = hash(d.nome || '');
  const v = (chave, lista) => lista[(base + hash(chave) + n) % lista.length];

  const causas = atual.causas || [];
  const agora = areas(atual), antes = ant ? areas(ant) : {};
  const aCuidar = Object.keys(agora).filter(k => agora[k] !== 'ok');
  const B = [];
  const txt = (icone, titulo, paras) => B.push({ tipo:'texto', icone, titulo, paras: paras.filter(Boolean) });

  const ola = [];
  if (n === 1) ola.push(v('abre', [
    T(`Foi um gosto começar este caminho contigo. Escrevo-te para te contar, com calma, o que encontrei.`, `Comecei a cuidar de ${n1} e quero contar-te, com calma, o que encontrei.`),
    T(`Obrigado pela confiança neste primeiro passo. Aqui fica, por palavras simples, o que vi.`, `Obrigado pela confiança. Aqui fica, por palavras simples, o que vi em ${n1}.`),
    T(`Estive a olhar por ti com atenção e quero partilhar contigo o que encontrei.`, `Estive a olhar por ${n1} com atenção e quero partilhar contigo o que encontrei.`)]));
  else ola.push(v('abre', [
    T(`Voltei a olhar por ti, e gosto de poder ver o caminho que tens feito desde ${ant.data}.`, `Voltei a olhar por ${n1} e comparei com o que tinha visto em ${ant.data}.`),
    T(`Que bom voltarmos a encontrar-nos. Pus lado a lado o dia de hoje e o de ${ant.data}.`, `Aqui estamos outra vez. Pus lado a lado o dia de hoje e o de ${ant.data}.`),
    T(`Desta vez quis perceber o que mudou em ti desde ${ant.data}. Conto-te já.`, `Desta vez quis perceber o que mudou em ${n1} desde ${ant.data}. Conto-te já.`),
    T(`Sentei-me a rever o teu percurso desde a última vez, e há coisas que quero que saibas.`, `Sentei-me a rever o percurso de ${n1} desde a última vez, e há coisas que quero que saibas.`)]));
  if ((d.pedido || '').trim()) ola.push(`Tive sempre presente o que me pediste: “${d.pedido.trim()}”.`);
  txt('👋', `Olá, ${quem}`, ola);
  if (d.perfil) B.push(d.perfil);

  B.push(...sentirBlocos(atual, d.leitura, n1, terc));

  // O que foi encontrado
  const itens = causas.map(c => `${rpNome(c)}. ${(P[c] || [])[1] || ''}`.trim());
  if (aCuidar.length) itens.push(`${causas.length ? 'Também' : 'Não encontrei nada a limpar. Só'} ${aCuidar.length > 1 ? 'pedem carinho estas áreas' : 'pede carinho esta área'}: ${junta(aCuidar.map(x => x.toLowerCase()))}.`);
  const camadas = Object.keys(d.corpos || {}).filter(k => d.corpos[k] > 0 && CORPOS[k]).map(k => terc ? CORPOS[k].replace('à tua essência', 'à essência') : CORPOS[k]);
  if (camadas.length) itens.push(`Vi ainda que valia a pena cuidar também disto: ${junta(camadas)}.`);
  if (itens.length) B.push({ tipo:'lista', icone:'🔎', titulo: T('O que encontrei', `O que encontrei em ${n1}`), marca:'•', itens });
  else txt('🌿', T('O que encontrei', `O que encontrei em ${n1}`), [v('limpo', ['Desta vez não encontrei nada que precise de limpeza. Fiquei mesmo contente.', 'Boa notícia: está tudo sereno, sem nada a pesar neste momento.', 'Olhei com atenção e encontrei equilíbrio. É um bom momento para o manter.'])]);

  [figChakras(atual.chakras), figCorpos(d.corpos)].forEach(f => { if (f){ if (terc) f.titulo = f.titulo.replace(' teus', '').replace(' da tua energia', ' da energia'); B.push(f); } });

  // O que foi feito
  if (d.tratado){
    const feitos = causas.map(c => (P[c] || [])[2]).filter(Boolean).map(f => terc ? f.replace(/-te\b/g, '').replace(/\bte sentires\b/g, 'se sentir').replace(/\bpara receberes\b/, 'para receber').replace(/\bpara avançares\b/, 'para avançar').replace(/\b(tua|teu)\b/g, m => m === 'tua' ? 'sua' : 'seu').replace(/é teu$/, 'é seu') : f);
    if (aCuidar.length) feitos.push('equilibrar ' + junta(aCuidar.map(x => x.toLowerCase())));
    B.push(feitos.length
      ? { tipo:'lista', icone:'✨', titulo:'O que fiz', marca:'✓', itens: feitos.map(f => f[0].toUpperCase() + f.slice(1)) }
      : { tipo:'texto', icone:'✨', titulo:'O que fiz', paras:[v('harm', ['Fiz um trabalho suave de harmonização, para reforçar a paz e a força.', 'Aproveitei para fortalecer e proteger, para que este equilíbrio se mantenha.'])] });
    txt('🤍', 'Como correu', [v('fiquei', [
      T('Trabalhei cada ponto sem pressa, com o teu nome sempre presente.', `Trabalhei cada ponto sem pressa, com o nome de ${n1} sempre presente.`),
      'Fiz tudo com calma, até sentir que o ambiente à volta ficou mais leve.',
      T('Terminei com a sensação de que respiras agora com mais espaço.', `Terminei com a sensação de que ${n1} respira agora com mais espaço.`)])]);
  } else txt('🗓️', 'O passo seguinte', [T('Ainda não fiz o tratamento. Quando combinarmos, trato de cada um destes pontos, com calma.', `Ainda não fiz o tratamento. Quando combinarmos, trato de cada um destes pontos em ${n1}, com calma.`)]);

  // Energia (Bovis) no início e no fim
  const num = x => { const n = parseFloat(String(x == null ? '' : x).replace(/\s/g, '')); return isNaN(n) ? null : n; };
  const bov = [num(atual.bovisIni), num(atual.bovisFin)];
  const fmtB = n => n.toLocaleString('pt-PT') + ' Bovis';
  const barrasB = l => { const max = Math.max(1, ...l.map(x => x[1])); return l.map(([nome, n]) => ({ nome, valor: n / max * 100, texto: fmtB(n) })); };
  if (bov[0] != null || bov[1] != null){
    const l = [['Energia inicial', bov[0]], ['Energia final', bov[1]]].filter(x => x[1] != null);
    const antFim = ant ? num(ant.bovisFin) : null;
    B.push({ tipo:'barras', icone:'⚡', titulo: T('A tua energia', `A energia de ${n1}`), intro: 'Medida na escala de Bovis: quanto maior o número, mais energia.', itens: barrasB(l) });
    const frases = [];
    if (bov[0] != null && bov[1] != null) frases.push(bov[1] > bov[0] ? `Subiu ${fmtB(bov[1] - bov[0])} nesta consulta.` : bov[1] < bov[0] ? 'No fim ficou um pouco mais baixa, o que pode acontecer enquanto tudo assenta.' : 'Manteve-se igual nesta consulta.');
    if (antFim != null) frases.push(`Na consulta de ${ant.data} tinha terminado em ${fmtB(antFim)}.`);
    if (frases.length) B[B.length - 1].intro += ' ' + frases.join(' ');
  }

  // Comparação com a última consulta
  const barras = lista => { const comAreas = lista.every(c => Object.keys(areas(c)).length); const total = c => (c.causas || []).length + (comAreas ? Object.values(areas(c)).filter(e => e !== 'ok').length : 0); const max = Math.max(1, ...lista.map(total)); return lista.map(c => ({ nome: c.data === d.data ? 'Hoje' : c.data, valor: total(c) / max * 100, texto: total(c) + (total(c) === 1 ? ' ponto a ' : ' pontos a ') + (comAreas ? 'cuidar' : 'limpar') })); };
  const ROT = { ok:'Bem', de:'Atenção', bl:'Cuidar' };
  const quadro = (titulo, cols) => {
    const nomes = [...new Set(cols.flatMap(c => Object.keys(areas(c))))].filter(k => cols.some(c => (areas(c)[k] || 'ok') !== 'ok'));
    if (nomes.length && cols.every(c => Object.keys(areas(c)).length)) B.push({ tipo:'quadro', icone:'🌈', titulo, rotulos: ROT, semTotais: true, colunas: cols.map(c => c.data === d.data ? 'Hoje' : c.data.slice(0, 5)), linhas: nomes.map(k => ({ nome:k, estados: cols.map(c => areas(c)[k] || 'na') })) });
  };
  const listaMud = (icone, titulo, l) => { if (l.length) B.push({ tipo:'lista', icone, titulo, marca:'•', itens:l }); };
  const mudou = (de, para) => {
    const a = de.causas || [], b = para.causas || [], x = areas(de), y = areas(para), ks = Object.keys(y).filter(k => x[k]);
    return { bem: a.filter(c => !b.includes(c)).map(rpNome).concat(ks.filter(k => PESO[y[k]] < PESO[x[k]])),
      fica: b.filter(c => a.includes(c)).map(rpNome).concat(ks.filter(k => PESO[y[k]] === PESO[x[k]] && y[k] !== 'ok')),
      novo: b.filter(c => !a.includes(c)).map(rpNome).concat(Object.keys(x).length ? Object.keys(y).filter(k => y[k] !== 'ok' && (!x[k] || PESO[y[k]] > PESO[x[k]])) : []) };
  };
  if (ant && !d.ultima){
    B.push({ tipo:'barras', icone:'📊', titulo:'Desde a última consulta', itens: barras([ant, atual]) });
    const m = mudou(ant, atual);
    listaMud('🌱', 'O que melhorou', m.bem);
    listaMud('🔁', 'O que ainda estamos a cuidar', m.fica);
    listaMud('🆕', 'O que apareceu agora', m.novo);
    if (!m.bem.length && !m.novo.length && m.fica.length) txt('', '', ['Ainda não mudou muito, e está tudo bem: há coisas que precisam de mais tempo.']);
    quadro('Antes e agora', [ant, atual]);
  }

  if (d.ultima){
    txt('🌟', 'A nossa última consulta', [
      v('fim', [T(`${n1}, chegámos à última das consultas que combinámos.`, `Chegámos à última das consultas que combinámos para ${n1}.`), 'Esta é a última consulta do caminho que combinámos fazer.']),
      n > 1 ? T(`Começámos em ${serie[0].data} e, ao longo de ${n} consultas, foi assim o teu percurso.`, `Começámos em ${serie[0].data} e, ao longo de ${n} consultas, foi este o percurso de ${n1}.`) : '' ]);
    if (n > 1){
      B.push({ tipo:'barras', icone:'📈', titulo:'A evolução, consulta a consulta', itens: barras(serie) });
      const evol = serie.map(c => [c.data === d.data ? 'Hoje' : c.data, num(c.bovisFin) ?? num(c.bovisIni)]).filter(x => x[1] != null);
      if (evol.length > 1) B.push({ tipo:'barras', icone:'⚡', titulo:'A energia ao longo das consultas', intro:'Como ficou no fim de cada uma (escala de Bovis).', itens: barrasB(evol) });
      const cols = serie.length > 4 ? [serie[0], ...serie.slice(-3)] : serie;
      quadro('As áreas, do início até hoje', cols);
      const todas = [...new Set(serie.flatMap(c => c.causas || []))];
      listaMud('🌱', 'O que ficou para trás', todas.filter(c => !causas.includes(c)).map(rpNome));
      listaMud('🤲', 'O que ainda pede cuidado', causas.map(rpNome).concat(aCuidar));
    }
    txt('💛', 'Daqui para a frente', [(causas.length || aCuidar.length)
      ? 'O que ainda falta pode assentar com o tempo e com os pequenos cuidados de cada dia. Se sentires necessidade, falamos.'
      : 'Está tudo sereno. Agora o mais bonito é manter. Se um dia precisares, sabes onde estou.']);
  }

  (d.blocosExtra || []).forEach(b => b && B.push(b));
  if (d.tratado) B.push({ tipo:'lista', icone:'🏡', titulo:'Nos próximos dias', marca:'•', itens:[
    T('Bebe água e descansa um pouco mais.', `Ajuda ${n1} a beber água e a descansar.`),
    'Sono diferente, emoção ou um cansaço leve podem aparecer e costumam passar em 1 a 3 dias.',
    'Se algo te preocupar, fala comigo. Se for no corpo, fala também com o teu médico.' ] });
  if (terc && d.linkProprio) B.push({ tipo:'botao', icone:'💛', titulo:`Orações e salmos de ${n1}`, paras:[`${n1}, se quiseres fazer tu, tens aqui o teu plano de 7 dias, com as orações e os salmos.`], rotulo:'🙏 O meu plano de 7 dias', href: d.linkProprio, nota:'Se o botão não abrir, copia este endereço: ' + d.linkProprio });
  if (d.link) B.push({ tipo:'botao', icone:'🙏', titulo: T('As tuas orações', `Rezar em nome de ${n1}`), paras:[T('Se te fizer sentido, preparei uma página com tudo escrito, dia a dia.', `Se te fizer sentido, preparei uma página com tudo escrito, dia a dia, para acompanhares ${n1}.`)], rotulo:'🙏 Abrir a página', href: d.link, nota:'Se o botão não abrir, copia este endereço: ' + d.link });
  txt('🤝', 'A tua parte também conta', [terc ? `O que fiz ajuda, mas não faz tudo sozinho. O descanso, os bons hábitos e a constância de ${n1} contam muito, tal como a tua presença, sem pressionar. Se um dia voltar a sentir-se em baixo, não é falhar: é sinal para cuidar.` : v('parte', [
    'O que fiz ajuda, mas não faz tudo sozinho. O descanso, os bons hábitos e a constância fazem o resto. Se um dia voltares a sentir-te em baixo, não é falhar: é sinal para cuidares de ti.',
    'Uma terapia abre espaço, mas não faz milagres. São os pequenos gestos repetidos que seguram a mudança, ao teu ritmo e sem culpas.',
    'Gosto de lembrar que isto é um trabalho a dois. Da minha parte fica o cuidado; da tua, a constância nos dias que vêm.'])]);
  if ((d.nota || '').trim()) txt('✍️', 'Uma nota minha', d.nota.trim().split(/\n+/));

  return { tema:'triagem', emoji:'🌿', titulo: `Relatório de ${d.nome}`, subtitulo:'', nome: '', data: d.data,
    assinatura: [d.terapeuta, d.negocio].filter((x, i, a) => x && a.indexOf(x) === i).join(' · '), blocos: B.filter(b => b.titulo || (b.paras || []).length), semAutonomia: true,
    mensagem: '', aviso:'Este é um trabalho energético e complementar. Não substitui o acompanhamento médico ou psicológico.' };
}

// Versão só em texto do mesmo relatório (para rever, corrigir e copiar)
export function rpTexto(m){
  return (m.blocos || []).map(b => {
    const l = [b.titulo || ''].concat(b.paras || []);
    if (b.tipo === 'lista') l.push(...b.itens.map(x => '• ' + x));
    if (b.tipo === 'barras') l.push(...b.itens.map(x => x.nome + ': ' + x.texto));
    if (b.tipo === 'quadro') l.push(...b.linhas.map(x => x.nome + ': ' + x.estados.map((e, i) => b.colunas[i] + ' ' + (b.rotulos[e] || '—')).join(' · ')));
    if (b.tipo === 'secoes') b.itens.forEach(i => l.push(i.nome, ...(i.paras || [])));
    if (b.tipo === 'botao') l.push(b.href);
    return l.filter(Boolean).join('\n');
  }).join('\n\n') + '\n\n' + (m.assinatura || '');
}
