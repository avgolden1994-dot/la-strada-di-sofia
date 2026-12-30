// Quiz generale: tutte le domande ufficiali, con le parole chiave italiano → spagnolo. Legge ad alta voce la voce del telefono.
// dati.json è fatto da prepara.py. Domanda: n, q (gruppo), tema, vero, fig, t (italiano), es (spagnolo).
let lingua=mem.get('lingua','it',''),TEMI,PAROLE,DOMANDE,PER,inPausa=false,recenti=[];
const L=(it,es)=>lingua==='es'?es:it;
// Memoria: viste {n: 1 giusta | 0 sbagliata}, errori [n], parole {italiano: [volte vista, volte giusta]}, giro = quello in corso
const S={viste:{},errori:[],parole:{},giro:null,...mem.get('quiz',{},'')},salva=()=>mem.set('quiz',S,'');
const esc=t=>t.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
const mescola=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const img=f=>f?`<img class="fig" alt="Figura della domanda" src="quiz/fig/${f}.jpeg">`:'';

// ---- voce ----
const sintesi=window.speechSynthesis;
const vociDi=l=>sintesi.getVoices().filter(v=>v.lang.slice(0,2)===l);
function parla(...frasi){
  if(!sintesi)return;
  sintesi.cancel();
  for(const [t,l] of frasi){
    const u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,'')),v=vociDi(l);
    if(!v.length&&sintesi.getVoices().length)continue; // senza una voce in quella lingua meglio il silenzio che la pronuncia sbagliata
    u.lang=l==='es'?'es-US':'it-IT';u.rate=.9;
    const scelta=['es-PE','es-419','es-US','es-MX'].map(x=>v.find(y=>y.lang.replace('_','-')===x)).find(Boolean)||v[0];
    if(scelta)u.voice=scelta;
    sintesi.speak(u);
  }
}
const zitto=()=>sintesi?.cancel();
sintesi?.getVoices(); // alcuni telefoni caricano l'elenco solo dopo la prima richiesta

// ---- parole chiave ----
const forma=i=>PAROLE[i].rx??=new RegExp(`(^|[^\\wàèéìòù])(${PAROLE[i][2]})(?![\\wàèéìòù])`,'gi');
// Le voci più in alto nel vocabolario vincono: «dare la precedenza» prima di «precedenza».
function cerca(t){
  const presi=[];
  PAROLE.forEach((_,i)=>{const rx=forma(i);rx.lastIndex=0;
    for(let m;m=rx.exec(t);){const a=m.index+m[1].length,b=a+m[2].length;if(presi.every(p=>b<=p.a||a>=p.b))presi.push({a,b,i});rx.lastIndex=b}});
  return presi.sort((x,y)=>x.a-y.a);
}
const nota3=i=>S.parole[PAROLE[i][0]]||[0,0];
// Al massimo 4 parole, prima quelle viste meno. Una parola indovinata 3 volte lascia il posto alle altre.
function chiavi(t){
  const p=cerca(t),tutte=[...new Set(p.map(x=>x.i))],scelte=tutte.filter(i=>nota3(i)[1]<3||tutte.length<3).sort((a,b)=>nota3(a)[0]-nota3(b)[0]).slice(0,4);
  return p.filter(x=>scelte.includes(x.i));
}
const segnato=(t,p)=>{let o='',k=0;for(const {a,b} of p){o+=esc(t.slice(k,a))+`<mark>${esc(t.slice(a,b))}</mark>`;k=b}return o+esc(t.slice(k))};
const bottoni=p=>`<div class="chiavi">${[...new Set(p.map(x=>x.i))].map(i=>`<button class="parola" data-i="${i}"><b>${esc(PAROLE[i][0])}</b> = ${esc(PAROLE[i][1])}</button>`).join('')}</div>`;
document.addEventListener('click',e=>{const b=e.target.closest('.parola');if(b){const [it,es]=PAROLE[b.dataset.i];parla([it,'it'],[es,'es'])}});

// ---- schermate ----
let scaduto;
function foglio(h){$('foglio').innerHTML=h;$('foglio').scrollTop=0}
const scegli=(html)=>new Promise(r=>{$('azioni').innerHTML=html;$('azioni').onclick=e=>{const b=e.target.closest('[data-r]');if(b)r(b.dataset.r)};scaduto=()=>r('scaduto')});
const due=(a,b)=>`<div class="due">${a}${b}</div>`,piano=(id,t)=>`<button class="b piano" id="${id}">${t}</button>`;
function passi(g){
  $('passi').innerHTML=g.tipo==='esame'?`Domanda ${g.i+1} di ${g.coda.length}`:g.coda.map((_,i)=>`<i class="${i<g.i?g.ris[i]?'ok':'no':''}"></i>`).join('');
}
async function chiedi(q,esame){
  const p=esame?[]:chiavi(q.t);
  for(const i of new Set(p.map(x=>x.i))){(S.parole[PAROLE[i][0]]??=[0,0])[0]++;if(q.vero)recenti.push({i,t:q.t,p})}
  const testo=conEs=>foglio(`${img(q.fig)}<p>${segnato(q.t,p)}</p>${conEs?`<p class="es" lang="es">${esc(q.es)}</p>`:''}${esame?'':bottoni(p)}`);
  $('gioco').classList.toggle('bassa',q.t.length>150);
  testo(!esame&&lingua==='es');if(!esame)parla([q.t,'it']);
  const r=scegli(due(`<button class="b si" data-r="1">${icona.ok}Vero</button>`,`<button class="b no" data-r="0">${icona.ko}Falso</button>`)+(esame?piano('ascolta','Ascolta'):due(piano('ascolta',L('Riascolta','En italiano')),piano('spagnolo','En español'))));
  $('ascolta').onclick=()=>parla([q.t,'it']);
  if(!esame)$('spagnolo').onclick=()=>{testo(true);parla([q.es,'es'])};
  const x=await r;zitto();
  return x==='scaduto'?null:{ok:+x===q.vero,p};
}
// Dopo una frase falsa si mostra la frase vera più simile, presa dallo stesso gruppo ufficiale.
function fraseVera(q){
  const w=t=>new Set(t.toLowerCase().match(/[a-zàèéìòù\d]{3,}/g)),mie=w(q.t),punti=v=>{const s=w(v.t);let n=0;for(const x of s)n+=mie.has(x);return n/(s.size+mie.size-n)};
  return DOMANDE.filter(v=>v.q===q.q&&v.fig===q.fig&&v.vero).sort((a,b)=>punti(b)-punti(a))[0];
}
async function correggi(q,{ok,p}){
  const v=!q.vero&&fraseVera(q),verdetto=q.vero?L('È vero','Es verdadero (vero)'):L('È falso','Es falso');
  nota(ok);
  foglio(`<div class="testata">${img(q.fig)}<div><div class="esito ${ok?'ok':'ko'}">${ok?icona.ok:icona.ko}${ok?L('Giusto!','¡Correcto!'):L('Sbagliato','Incorrecto')}</div><p>${verdetto}:</p></div></div><p>${segnato(q.t,p)}</p><p class="es" lang="es">${esc(q.es)}</p>${v?`<div class="invece"><b>${L('Questa invece è vera:','Esta sí es verdadera:')}</b><p>${esc(v.t)}</p><p class="es" lang="es">${esc(v.es)}</p></div>`:''}${bottoni(p)}`);
  const di=()=>ok?parla([L('Giusto! ','¡Correcto! ')+(q.vero?L('È vero.','Es verdadero.'):L('È falso.','Es falso.')),lingua]):parla([q.vero?L('È vero.','Es verdadero.'):L('È falso.','Es falso.'),lingua],[L(q.t,q.es),lingua],...(v?[[L('Questa invece è vera: ','Esta sí es verdadera: ')+L(v.t,v.es),lingua]]:[]));
  setTimeout(di,450);
  const r=scegli(`<button class="b primo" data-r="1">${L('Avanti','Seguir')}</button>`+piano('ascolta',L('Riascolta','Escuchar otra vez')));
  $('ascolta').onclick=()=>parla([L(q.t,q.es),lingua],...(v?[[L('Questa invece è vera: ','Esta sí es verdadera: ')+L(v.t,v.es),lingua]]:[]));
  await r;zitto();
}
// Una parola: cosa vuol dire? Le risposte sbagliate non hanno parole in comune con quella giusta.
async function chiediParola({i,t,p}){
  const [it,es]=PAROLE[i],pezzi=s=>s.toLowerCase().match(/[a-záéíóúñü]{4,}/g)||[s],miei=pezzi(es);
  const altre=[];for(const x of mescola(PAROLE))if(altre.length<2&&![miei,...altre.map(pezzi)].flat().some(w=>pezzi(x[1]).includes(w)))altre.push(x[1]);
  const scelte=mescola([es,...altre]);
  const vista=h=>foglio(`${h}<p>${L('Cosa vuol dire?','¿Qué significa?')}</p><p class="grande">${esc(it)}</p><p class="es">${segnato(t,p.filter(x=>x.i===i))}</p>`);
  $('gioco').classList.remove('bassa');vista('');parla([it,'it']);
  const r=await scegli(scelte.map((s,k)=>`<button class="b" lang="es" data-r="${k}">${esc(s)}</button>`).join('')),ok=scelte[r]===es;
  (S.parole[it]??=[1,0])[1]=ok?nota3(i)[1]+1:0;salva();nota(ok);
  vista(`<div class="esito ${ok?'ok':'ko'}">${ok?icona.ok:icona.ko}${esc(it)} = ${esc(es)}</div>`);
  parla([it,'it'],[es,'es']);
  await scegli(`<button class="b primo" data-r="1">${L('Avanti','Seguir')}</button>`);zitto();
  return ok;
}

// ---- giri ----
// n domande di argomenti diversi e gruppi diversi, come all'esame. Prima quelle mai viste.
function mista(n,dentro,nuove=true){
  const pile=new Map;for(const q of mescola(dentro).sort((a,b)=>nuove?(a.n in S.viste)-(b.n in S.viste):0)){if(!pile.has(q.tema))pile.set(q.tema,[]);pile.get(q.tema).push(q)}
  const temi=mescola(pile.keys()),fuori=[],gruppi=new Set;
  for(const doppi of [false,true])for(let vivo=true;vivo&&fuori.length<n;){vivo=false;
    for(const t of temi){if(fuori.length>=n)break;const q=pile.get(t).find(q=>!fuori.includes(q)&&(doppi||!gruppi.has(q.q)));if(q){fuori.push(q);gruppi.add(q.q);vivo=true}}}
  return fuori;
}
function nuovoGiro(tipo,tema=null){
  if(tipo==='esame')return{tipo,coda:mista(30,DOMANDE,false).map(q=>q.n),i:0,ris:[],resta:1200};
  const dentro=tema===null?DOMANDE:DOMANDE.filter(q=>q.tema===tema),err=S.errori.map(n=>PER.get(n)).filter(q=>q&&(tema===null||q.tema===tema));
  if(tipo==='errori')return{tipo,coda:err.slice(-10).map(q=>q.n),i:0,ris:[]};
  const vecchi=err.slice(0,3);
  return{tipo,tema,coda:mescola([...vecchi,...mista(10-vecchi.length,dentro.filter(q=>!vecchi.includes(q)))]).map(q=>q.n),i:0,ris:[]};
}
function segna(q,ok){S.viste[q.n]=ok?1:0;S.errori=S.errori.filter(n=>n!==q.n);if(!ok)S.errori.push(q.n)}
async function gioca(g){
  S.giro=g;recenti=[];$('casa').hidden=true;$('gioco').hidden=false;
  const esame=g.tipo==='esame';$('tempo').textContent='';
  while(g.i<g.coda.length){
    passi(g);const q=PER.get(g.coda[g.i]),r=await chiedi(q,esame);
    if(!r)break;
    segna(q,r.ok);g.ris.push(r.ok);g.i++;salva();
    if(esame)continue;
    passi(g);await correggi(q,r);
    if(g.i%5===0){const c=mescola(recenti.filter(x=>nota3(x.i)[1]<3)).sort((a,b)=>nota3(a.i)[1]-nota3(b.i)[1])[0];if(c)await chiediParola(c);recenti=[]}
  }
  S.giro=null;salva();await (esame?fineEsame(g):fineGiro(g));
}
async function fineGiro(g){
  const giuste=g.ris.filter(Boolean).length;
  $('passi').innerHTML='';parla([L(`${giuste} giuste su ${g.ris.length}. Brava!`,`${giuste} correctas de ${g.ris.length}. ¡Muy bien!`),lingua]);
  foglio(`<p class="grande">${giuste} ${L('su','de')} ${g.ris.length}</p><p>${giuste===g.ris.length?L('Tutte giuste. Brava!','Todas correctas. ¡Muy bien!'):L('Le domande sbagliate tornano nel prossimo giro.','Las preguntas incorrectas vuelven en la próxima ronda.')}</p>`);
  const tema=g.tipo==='giro'?g.tema:null;
  const r=await scegli(`<button class="b primo" data-r="1">${L('Continua','Continuar')}</button><button class="b" data-r="0">${L('Scegli altro','Elegir otra cosa')}</button>`);
  r==='1'?gioca(nuovoGiro('giro',tema??null)):casa();
}
async function fineEsame(g){
  const errori=g.coda.length-g.ris.filter(Boolean).length,ok=errori<=3;nota(ok);$('passi').innerHTML='';$('tempo').textContent='';
  foglio(`<div class="esito ${ok?'ok':'ko'}">${ok?icona.ok:icona.ko}${ok?L('Esame superato!','¡Examen aprobado!'):L('Non ancora','Todavía no')}</div><p class="grande">${errori} ${errori===1?L('errore','error'):L('errori','errores')}</p><p>${L('All\'esame vero puoi fare al massimo 3 errori.','En el examen real puedes tener máximo 3 errores.')}</p>${g.ris.length<g.coda.length?`<p class="es">${L('Il tempo è finito: le domande senza risposta sono errori.','Se acabó el tiempo: las preguntas sin respuesta cuentan como errores.')}</p>`:''}`);
  const r=await scegli((S.errori.length?`<button class="b primo" data-r="1">${L('Rivedi gli errori','Repasar los errores')}</button>`:'')+`<button class="b" data-r="0">${L('Scegli altro','Elegir otra cosa')}</button>`);
  r==='1'?gioca(nuovoGiro('errori')):casa();
}
async function giroParole(){
  $('casa').hidden=true;$('gioco').hidden=false;$('tempo').textContent='';
  const g={tipo:'parole',i:0,ris:[],coda:mescola(PAROLE.keys()).filter(i=>nota3(i)[1]<3&&PAROLE[i][3]).sort((a,b)=>nota3(b)[0]-nota3(a)[0]||PAROLE[b][3]-PAROLE[a][3]).slice(0,30)};
  g.coda=mescola(g.coda).slice(0,10);
  for(const i of g.coda){
    // la frase d'esempio è sempre una frase vera: la più corta tra alcune che contengono la parola
    const frasi=mescola(DOMANDE.filter(q=>q.vero)).slice(0,2000).map(q=>q.t).sort((a,b)=>a.length-b.length);let esempio;
    for(const t of [...frasi,...DOMANDE.filter(q=>q.vero).map(q=>q.t)]){forma(i).lastIndex=0;if(forma(i).test(t)){const p=cerca(t);if(p.some(x=>x.i===i)){esempio={i,t,p};break}}}
    passi(g);g.ris.push(await chiediParola(esempio));g.i++;
  }
  passi(g);const giuste=g.ris.filter(Boolean).length;
  foglio(`<p class="grande">${giuste} ${L('su','de')} ${g.ris.length}</p><div class="chiavi">${bottoni(g.coda.map(i=>({i})))}</div>`);
  await scegli(`<button class="b primo" data-r="1">${L('Continua','Continuar')}</button><button class="b" data-r="0">${L('Scegli altro','Elegir otra cosa')}</button>`)==='1'?giroParole():casa();
}

// ---- inizio ----
function casa(){
  zitto();$('gioco').hidden=true;$('casa').hidden=false;
  const g=S.giro,fatte=Object.keys(S.viste).length,v=(id,a,b='')=>`<button class="b" id="${id}"><span>${a}${b&&`<small>${b}</small>`}</span></button>`;
  const inizio=g?`${L('Continua','Continuar')}<small>${g.tipo==='esame'?L('esame di prova','examen de prueba')+', ':''}${L('domanda','pregunta')} ${g.i+1} ${L('di','de')} ${g.coda.length}</small>`:fatte?`${L('Continua','Continuar')}<small>${L('altre 10 domande','otras 10 preguntas')}</small>`:`${L('Inizia','Empezar')}<small>10 ${L('domande miste','preguntas mixtas')}</small>`;
  $('casa').innerHTML=`<h1>Quiz generale</h1><p>${fatte?L(`Hai visto ${fatte} domande su`,`Has visto ${fatte} preguntas de`)+' '+DOMANDE.length.toLocaleString('it'):L('Tutte le domande ufficiali dell\'esame','Todas las preguntas oficiales del examen')}</p>
    <button class="b primo" id="via"><span>${inizio}</span></button>
    ${v('temi',L('Scegli un argomento','Elegir un tema'))}
    ${S.errori.length?v('errori',L('I miei errori','Mis errores'),S.errori.length+' '+L('da rivedere','para repasar')):''}
    ${v('parole',L('Parole nuove','Palabras nuevas'),'italiano → español')}
    ${v('esame',L('Esame di prova','Examen de prueba'),L('30 domande, 20 minuti, solo italiano','30 preguntas, 20 minutos, solo italiano'))}
    <div class="due lingua"><button class="b piano" data-l="it" aria-pressed="${lingua==='it'}">Italiano</button><button class="b piano" data-l="es" aria-pressed="${lingua==='es'}">Ayuda en español</button></div>
    <a class="b piano" href="./">Menu</a>
    <small class="fonte">${L('Domande e figure: elenco ufficiale del Ministero dei Trasporti. Traduzione fatta con l\'AI.','Preguntas y figuras: lista oficial del Ministerio italiano de Transportes. Traducción hecha con IA.')}</small>`;
  $('casa').scrollTop=0;
  $('via').onclick=()=>gioca(g||nuovoGiro('giro'));$('temi').onclick=argomenti;$('parole').onclick=giroParole;$('esame').onclick=()=>gioca(nuovoGiro('esame'));
  if($('errori'))$('errori').onclick=()=>gioca(nuovoGiro('errori'));
  for(const b of $('casa').querySelectorAll('[data-l]'))b.onclick=()=>{lingua=b.dataset.l;mem.set('lingua',lingua,'');casa()};
}
function argomenti(){
  $('casa').innerHTML=`<h1>${L('Argomenti','Temas')}</h1><button class="b piano" id="torna">${L('Indietro','Atrás')}</button>`+TEMI.map(([it,es,f],i)=>{const q=DOMANDE.filter(q=>q.tema===i);return`<button class="tema" data-t="${i}"><img alt="" loading="lazy" src="quiz/fig/${f}.jpeg"><span>${it}<small lang="es">${es}</small><small>${q.filter(q=>S.viste[q.n]).length} ${L('giuste su','correctas de')} ${q.length}</small></span></button>`}).join('');
  $('casa').scrollTop=0;$('torna').onclick=casa;
  for(const b of $('casa').querySelectorAll('.tema'))b.onclick=()=>gioca(nuovoGiro('giro',+b.dataset.t));
}
function pausa(si){
  inPausa=si;$('fermo').hidden=!si;if(!si)return;
  zitto();$('fermo').innerHTML=`<p>${L('In pausa','En pausa')}</p><button class="b primo">${L('Continua','Continuar')}</button><a class="b" href="quiz.html">${L('Scegli altro','Elegir otra cosa')}</a><a class="b piano" href="./">Menu</a>`;
}
$('pausa').onclick=()=>pausa(true);$('fermo').onclick=e=>{if(!e.target.closest('a'))pausa(false)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)zitto()});addEventListener('pagehide',zitto);
setInterval(()=>{
  const g=S.giro;if(g?.tipo!=='esame'||$('gioco').hidden||inPausa||document.hidden)return;
  g.resta--;$('tempo').textContent=`${g.resta/60|0}:${String(g.resta%60).padStart(2,'0')}`;
  if(g.resta%10===0)salva();if(g.resta<=0)scaduto();
},1000);
$('casa').innerHTML='<h1>Quiz generale</h1><p>Un momento…</p>';
fetch('quiz/dati.json').then(r=>r.json()).then(d=>{
  TEMI=d.temi;PAROLE=d.parole;
  DOMANDE=d.domande.map(([n,q,tema,vero,fig,t,es])=>({n,q,tema,vero,fig,t,es}));PER=new Map(DOMANDE.map(q=>[q.n,q]));casa();
}).catch(()=>{$('casa').innerHTML='<h1>Quiz generale</h1><p>Internet non funziona. / No hay internet.</p><button class="b primo" onclick="location.reload()">Riprova</button><a class="b piano" href="./">Menu</a>'});
