// Motore comune a tutte le puntate. Ogni pagina (index.html, 2.html, ...) definisce poi:
// PUNTATA      numero, serve anche a ricordare gli errori sul telefono
// T            battute; VIDEO, FOTO: file di scena; LABBRA: frasi dette nel video, le labbra seguono la voce
// QUIZ         domande d'esame della puntata (testi in domande.js)
// SFONDI       foto di: copertina, quiz, ripasso, e di ogni prova
// PROVE        prove pratiche; CAPITOLI: la storia
// e alla fine chiama casa() e precarica().
const $=i=>document.getElementById(i);
const S='Sofia',R='Rosa',M='Marco',D='Daniel';
// Battute che tornano in ogni puntata: chi parla, sottotitolo italiano, sottotitolo spagnolo.
const COMUNI={
brava:[R,'Brava! È giusto.','¡Muy bien! Es correcto.'],riprova:[R,'Riprova, con calma.','Inténtalo otra vez, con calma.'],
precedenti:[R,'Nelle puntate precedenti…','En los capítulos anteriores…']};
const STOP='<path d="M59 4h82l55 55v82l-55 55H59L4 141V59z" fill="#fff"/><path d="M62 12h76l50 50v76l-50 50H62l-50-50V62z" fill="#c8102e"/><text x="100" y="121" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="60" textLength="152" lengthAdjust="spacingAndGlyphs" fill="#fff">STOP</text>';
const TRI='<path d="M10 20h180q9 0 4 8L104 182q-4 6-8 0L6 28q-5-8 4-8z" fill="#c8102e"/><path d="M39 42h122L100 148z" fill="#fff"/>';
const svg=(d,n)=>`<svg viewBox="0 0 200 200" role="img" aria-label="${n}">${d}</svg>`;
const segno={stop:svg(STOP,'Segnale STOP'),tri:svg(TRI,'Triangolo con la punta in giù')};
const macchina=(c,v)=>`<rect x="-15" y="-28" width="30" height="56" rx="9" fill="${c}"/><rect x="-11" y="-15" width="22" height="11" rx="3" fill="${v}"/><rect x="-10" y="11" width="20" height="8" rx="3" fill="${v}"/><path d="M-12-26h7M5-26h7" stroke="#fff3c4" stroke-width="4"/>`;
const autobus=c=>`<rect x="-17" y="-43" width="34" height="86" rx="6" fill="${c}"/><rect x="-13" y="-38" width="26" height="9" rx="3" fill="#c9ecff"/><path d="M-9-16H9M-9 0H9" stroke="#0003" stroke-width="7"/><rect x="-11" y="31" width="22" height="6" rx="2" fill="#c9ecff"/><path d="M-14-41h7M7-41h7" stroke="#fff3c4" stroke-width="4"/>`;
const tram='<rect x="-17" y="-56" width="34" height="112" rx="9" fill="#1f6b45"/><rect x="-11" y="-38" width="22" height="76" rx="4" fill="#f3e6c4"/><rect x="-12" y="-52" width="24" height="9" rx="3" fill="#c9ecff"/><rect x="-12" y="43" width="24" height="9" rx="3" fill="#c9ecff"/><path d="M0-20v40M-8 0H8" stroke="#1f6b45" stroke-width="4"/>';
// forma: disegno del veicolo che guarda in su; g: gradi; segno: lettera o numero sul veicolo
const auto=(id,x,y,g,c,nome,forma=macchina(c,'#c9ecff'),r=44,segno='')=>`<g id="${id}" class="auto" role="button" tabindex="0" aria-label="${nome}"><g class="va" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})"><circle r="${r+2}" fill="transparent"/><circle class="anello" r="${r}" fill="none" stroke="#ffd9a0" stroke-width="5"/><g transform="rotate(${g})">${forma}</g>${segno&&`<circle r="14" fill="#fff"/><text y="7" text-anchor="middle" font-family="Lexend,Verdana" font-weight="700" font-size="20" fill="#170a10">${segno}</text>`}</g></g></g>`;
// Strade viste dall'alto, guida a destra: Sofia sale. Nel ripasso la scena cambia, così conta la regola e non il ricordo.
const CROCE=['M115 0h90v115h115v90H205v115h-90V205H0v-90h115z','M160 0v105M160 215v105M0 160h105M215 160h105'],A_T=['M0 115h320v90H205v115h-90V205H0z','M0 160h105M215 160h105M160 215v105'];
const incrocio=([strada,righe],dentro)=>`<svg viewBox="0 0 320 320" aria-label="Incrocio visto dall'alto"><rect width="320" height="320" rx="22" fill="#3d5a3a"/><path d="${strada}" fill="#50525a"/><path d="${righe}" stroke="#fff" stroke-width="3" stroke-dasharray="13 11"/>${dentro}</svg>`;
const scritta=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Lexend,Verdana" font-weight="700" font-size="17" fill="#fff" text-anchor="middle">${t}</text>`;
const freccia=d=>`<path d="${d}" fill="none" stroke="#ffd9a0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const rossa=()=>auto('rossa',183,258,0,'#c8102e','Auto rossa di Sofia');
const disegna=sin=>incrocio(CROCE,rossa()+(sin?auto('blu',62,183,90,'#1d3f91','Auto blu, da sinistra'):auto('blu',258,137,-90,'#1d3f91','Auto blu, da destra'))+scritta(sin?262:60,264,'Sofia')+scritta(sin?58:262,sin?256:62,sin?L('Sinistra','Izquierda'):L('Destra','Derecha'))+freccia(sin?'M26 226h62m-13-11 13 11-13 11':'M298 88h-62m13-11-13 11 13 11'));
// Svolta a sinistra. Nel ripasso gira l'altra auto e Sofia va dritta.
const disegnaSvolta=altra=>incrocio(CROCE,freccia(altra?'M183 222v-24m-11 12 11-12 11 12':'M183 212v-44q0-31-31-31h-54m13-11-13 11 13 11')+freccia(altra?'M137 108v44q0 31 31 31h54m-13-11 13 11-13 11':'M137 98v24m-11-12 11 12 11-12')+rossa()+auto('bianca',137,62,180,'','Auto bianca, di fronte',macchina('#f4f4f4','#4f87a8'))+scritta(262,264,'Sofia'));
// Tre veicoli, come nella figura ministeriale: B da destra, H dal basso che gira a sinistra, C da sinistra. Passano in quest'ordine.
const disegnaTre=(segni=[],gialla)=>incrocio(A_T,freccia('M212 137h-20m11-10-11 10 11 10')+freccia('M183 210v-42q0-31-31-31h-44m13-11-13 11 13 11')+freccia('M100 183h30m-12-11 12 11-12 11')+auto('B',262,137,-90,'','Autobus rosso, da destra',autobus('#c8102e'),50,segni[0])+auto('H',183,266,0,'','Autobus blu, gira a sinistra',autobus('#1d5fb8'),50,segni[1])+auto('C',58,183,90,gialla?'#f0b429':'#c8102e',gialla?'Auto gialla':'Auto rossa di Sofia',undefined,44,segni[2])+(gialla?'':scritta(58,250,'Sofia')));
// Tram: nel ripasso arriva da destra.
const disegnaTram=destra=>incrocio(CROCE,`<path d="${destra?'M0 128h320M0 146h320':'M0 174h320M0 192h320'}" stroke="#c3c8d0" stroke-width="3"/>`+rossa()+auto('tram',destra?254:66,destra?137:183,destra?-90:90,'','Tram',tram,58)+scritta(262,264,'Sofia'));
const FIGURE={stop:()=>segno.stop,tri:()=>segno.tri,inc:()=>disegna(false),svolta:()=>disegnaSvolta(),tre:()=>disegnaTre(['B','H','C'],true),tram:()=>disegnaTram()};
const spento=h=>h.replace(/ id="\w+"/g,'').replace(/class="auto" role="button" tabindex="0"/g,'class="fermo"'); // disegno da guardare, non da toccare
// Muove un veicolo lungo punti [x,y,gradi] a velocità costante, partendo da dove si trova.
const DRITTO=[0,-300,0],GIRA=[[0,-78,0],[-14,-108,-45],[-50,-121,-90],[-240,-121,-90]];
function muovi(id,punti,ms=1600){
  const v=[[0,0,0],...punti],d=v.map(()=>0);
  for(let i=1;i<v.length;i++)d[i]=d[i-1]+Math.hypot(v[i][0]-v[i-1][0],v[i][1]-v[i-1][1]);
  $(id).querySelector('.va').animate(v.map(([x,y,g],i)=>({transform:`translate(${x}px,${y}px) rotate(${g}deg)`,offset:d[i]/d.at(-1)})),{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:ms,fill:'forwards'});
}
const icona={
mano:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2.500 7-6.500 7S7 20 5 16l-1.500-3c-.6-1.500 1.500-2.300 2.300-1z"/></svg>',
via:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V4M5 11l7-7 7 7"/></svg>',
ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 13 5 5L20 6"/></svg>',
ko:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
tel:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 8c4 0 8 1.300 10 4 .8 1.200.5 3.200-.3 4.200-.5.6-1.200.6-1.900.3l-3-1.400c-.6-.3-.9-.8-.8-1.500l.2-1.900a13 13 0 0 0-8.400 0l.2 1.900c.1.700-.2 1.200-.8 1.500l-3 1.400c-.7.300-1.400.3-1.900-.3C1.500 15.200 1.200 13.200 2 12c2-2.700 6-4 10-4z"/></svg>'};
const mem={get(k,d,p=PUNTATA){try{return JSON.parse(localStorage.getItem(`sofia${p}-${k}`))??d}catch{return d}},set(k,v,p=PUNTATA){try{localStorage.setItem(`sofia${p}-${k}`,JSON.stringify(v))}catch{}}};
let lingua='it',inPausa=false,fineVoce=null;
const voce=$('voce'),musica=$('musica'),vid=$('vid'),img=$('img');

// Scarica tutto in anticipo, così la storia non si blocca con poca rete.
const pronti={};
const file=f=>pronti[f]||'media/'+f;
async function precarica(){
  const tutti=[...FOTO.map(n=>n+'.jpg'),...VIDEO.map(v=>v+'.mp4'),...[...Object.keys(T).flatMap(k=>T[k][0]===R?[k,k+'es']:k),...QUIZ.flatMap(k=>[k,k+'es',k.replace('v','f'),k.replace('v','f')+'es'])].map(n=>n+'.mp3')];
  for(const f of new Set(tutti))try{const r=await fetch('media/'+f);if(r.ok)pronti[f]=URL.createObjectURL(await r.blob())}catch{return}
}
const attesa=ms=>new Promise(r=>{let t=ms;const i=setInterval(()=>{if(!inPausa&&(t-=100)<=0){clearInterval(i);r()}},100)});
function zitto(){voce.pause();fineVoce?.()}
function suona(nome){
  zitto();
  return new Promise(r=>{
    const fine=()=>{if(fineVoce!==fine)return;fineVoce=voce.onended=voce.onerror=null;r()};
    fineVoce=fine;voce.onended=fine;
    voce.onerror=()=>attesa(3000).then(fine);
    voce.onplaying=LABBRA.includes(nome)?()=>{vid.currentTime=voce.currentTime}:null;
    voce.src=file(nome+'.mp3');
    if(!inPausa)voce.play().catch(e=>{if(e.name==='NotAllowedError')pausa(true)});
  });
}
function scrivi(chi,frase,sotto){$('testo').replaceChildren();if(chi){const b=document.createElement('b');b.textContent=chi;$('testo').append(b)}$('testo').append(frase||'');if(sotto){const t=document.createElement('small');t.lang='es';t.textContent=sotto;$('testo').append(t)}
  // Con un testo lungo il disegno si restringe: il testo non lo copre mai.
  const f=$('figura');f.style.height='';const h=$('testo').getBoundingClientRect().top-f.getBoundingClientRect().top-10;if(f.classList.contains('pieno')&&h<f.offsetHeight)f.style.height=h+'px'}
const L=(it,es,l=lingua)=>l==='es'?es:it;
const dici=(k,frase=true)=>{const [chi,it,es]=T[k];if(frase)scrivi(chi,L(it,es));return suona(chi===R?L(k,k+'es'):k)};
function scena(n){
  figura();
  if(VIDEO.includes(n)){vid.src=file(n+'.mp4');vid.hidden=false;img.hidden=true;vid.play().catch(()=>{})}
  else{vid.pause();vid.hidden=true;img.hidden=false;img.classList.remove('lento');img.src=file(n+'.jpg');void img.offsetWidth;img.classList.add('lento')}
}
function figura(html,pieno){const f=$('figura');f.hidden=!html;f.innerHTML=html||'';f.style.height='';f.className=(pieno?'pieno ':'')+(html?.includes('0 0 200 200')?'segno':'')}
function azioni(html='',classe=''){$('azioni').className=classe;$('azioni').innerHTML=html}
const tocco=(els)=>new Promise(r=>{for(const e of els){const f=ev=>{if(ev.type==='keydown'&&!['Enter',' '].includes(ev.key))return;ev.preventDefault();r(e)};e.addEventListener('click',f);if(e.tagName!=='BUTTON')e.addEventListener('keydown',f)}});
let ctx;
function nota(giusto){
  try{ctx??=new (window.AudioContext||webkitAudioContext)();ctx.resume();
  (giusto?[660,880]:[220,175]).forEach((h,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.14;o.frequency.value=h;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.42)})}catch{}
}
function pausa(si){
  inPausa=si;$('fermo').hidden=!si;$('fermo').innerHTML=`<p>${L('In pausa','En pausa')}</p><button class="b primo">${L('Continua','Continuar')}</button><a class="b" href="./">Menu</a>`;
  if(si){voce.pause();musica.pause();vid.pause()}
  else{if(fineVoce)voce.play().catch(()=>{});if(musica.src)musica.play().catch(()=>{});if(!vid.hidden&&!vid.ended)vid.play().catch(()=>{})}
}
$('pausa').onclick=()=>pausa(true);$('fermo').onclick=e=>{if(!e.target.closest('a'))pausa(false)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('inizio').hidden)pausa(true)});

// Spiegazione breve: si riascolta quanto si vuole e si cambia lingua.
async function spiega(k){
  for(let l=lingua;;){
    azioni(`<button class="b primo">${L('Ho capito, avanti','Entendido, seguir',l)}</button><div class="due" style="display:grid;gap:12px"><button class="b piano">${L('Riascolta','Escuchar otra vez',l)}</button><button class="b piano">${l==='es'?'In italiano':'En español'}</button></div>`);
    scrivi(T[k][0],L(T[k][1],T[k][2],l));suona(L(k,k+'es',l));
    const [avanti,,altra]=$('azioni').querySelectorAll('button'),b=await tocco($('azioni').querySelectorAll('button'));
    zitto();
    if(b===avanti)break;
    if(b===altra)l=l==='es'?'it':'es';
  }
  azioni();
}
// Chiede finché la risposta è giusta. Restituisce true se la regola è già stata spiegata.
async function finche(domanda,sbaglio,regola){
  let spiegata=false;
  while(true){
    const ok=await domanda();azioni();nota(ok);
    if(ok){await dici('brava');break}
    await sbaglio();await spiega(regola);spiegata=true;await dici('riprova');
  }
  return spiegata;
}
async function vf(k,sfondo=SFONDI.quiz){
  const q=DOMANDE[k];scena(sfondo);figura(FIGURE[q.f](),true);$('figura').classList.add('quiz');
  $('figura').querySelector('svg').classList.add('fermo');
  azioni(`<div class="due" style="display:grid;gap:12px"><button class="b si">${icona.ok}Vero</button><button class="b no">${icona.ko}Falso</button></div><div class="due" style="display:grid;gap:12px"><button class="b piano">${L('Riascolta','En italiano')}</button><button class="b piano">En español</button></div>`);
  const [si,no,ancora,spagnolo]=$('azioni').querySelectorAll('button');
  scrivi('',q.t,L('',q.es));suona(k);ancora.onclick=()=>suona(k);spagnolo.onclick=()=>{scrivi('',q.t,q.es);suona(k+'es')};
  const ok=(await tocco([si,no])===si)===q.vero;
  zitto();azioni();nota(ok);
  await dici(ok?'brava':'riprova',false);
  scrivi(L(q.vero?'È vero':'È falso',q.vero?'Vero = verdadero':'Falso = falso'),q.t,L('',q.es));
  await suona(k.replace('v','f')+(lingua==='es'?'es':''));
  return ok;
}

// Le domande sbagliate tornano finché sono giuste.
async function quiz(){
  const coda=[...QUIZ],sbagliate=new Set;let fatte=0;
  const passi=()=>{$('passi').hidden=false;$('passi').innerHTML=QUIZ.map((_,i)=>`<i class="${i<fatte?'ok':''}"></i>`).join('')};
  while(coda.length){passi();const k=coda.shift();if(await vf(k))fatte++;else{sbagliate.add(k);coda.push(k)}}
  passi();mem.set('errori',[...sbagliate]);await attesa(500);$('passi').hidden=true;
}
async function vai(da){
  $('inizio').hidden=true;$('pausa').hidden=false;mem.set('lingua',lingua,'');mem.set('ultima',PUNTATA,'');
  musica.src=file('musica.mp3');musica.play().catch(()=>{});
  if(!da){
    // Ripasso: prima gli errori della puntata precedente, poi quelli di questa. Se qui c'è la prova pratica di quella regola, si torna alla guida.
    let detto=false;
    for(const p of [PUNTATA-1,PUNTATA]){
      const errori=mem.get('errori',[],p).filter(k=>DOMANDE[k]),restano=[];
      if(!errori.length)continue;
      if(!detto){scena(SFONDI.ripasso);await dici('precedenti');detto=true}
      for(const f of new Set(errori.map(k=>DOMANDE[k].f))){
        if(p===PUNTATA&&PROVE[f]){scena(SFONDI[f]);await PROVE[f](true)}
        for(const k of errori)if(DOMANDE[k].f===f&&!await vf(k,SFONDI.ripasso))restano.push(k);
      }
      mem.set('errori',restano,p);scrivi();
    }
  }
  for(let i=da;i<CAPITOLI.length;i++){mem.set('capitolo',i);await CAPITOLI[i]()}
}
function casa(){
  musica.pause();figura();vid.hidden=true;img.hidden=false;img.classList.remove('lento');img.src=`media/${SFONDI.copertina}.jpg`;
  $('pausa').hidden=true;$('inizio').hidden=false;
  lingua=mem.get('lingua','it','');
  const c=mem.get('capitolo',0);$('continua').hidden=!c;
  $('it').textContent=c?"Dall'inizio":'Inizia';$('it').classList.toggle('primo',!c);
  $('continua').onclick=()=>vai(c);
  if(location.hash==='#vai'){history.replaceState(null,'',' ');vai(c)} // dal menu si riparte subito
}
$('it').onclick=()=>{lingua='it';vai(0)};
$('es').onclick=()=>{lingua='es';vai(0)};
