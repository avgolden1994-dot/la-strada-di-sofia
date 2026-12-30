// Motore comune a tutte le puntate. Ogni pagina (index.html, 2.html, ...) definisce poi:
// PUNTATA      numero, serve anche a ricordare gli errori sul telefono
// T            battute; VIDEO, FOTO: file di scena; LABBRA: frasi dette nel video, le labbra seguono la voce
// QUIZ         domande d'esame della puntata (testi in domande.js)
// SFONDI       foto di: copertina, quiz, ripasso, e di ogni prova
// PROVE        prove pratiche; CAPITOLI: la storia
// e alla fine chiama casa() e precarica().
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
// Semaforo: acc = luci accese (r, g, v), come nella figura d'esame quando sono tutte e tre. Il vigile è la figura ufficiale.
const lampada=(acc,k,y,colore,spenta)=>`<circle cx="100" cy="${y}" r="24" fill="${acc.includes(k)?colore:spenta}"${acc.includes('*')&&acc.includes(k)?' class="lampeggia"':''}/>`;
const lampade=acc=>`<rect x="66" y="8" width="68" height="184" rx="14" fill="#6f7480"/><path d="M66 20 38 26q6 26 28 30zM134 20l28 6q-6 26-28 30zM66 80l-28 6q6 26 28 30zM134 80l28 6q-6 26-28 30zM66 140l-28 6q6 26 28 30zM134 140l28 6q-6 26-28 30z" fill="#575b66"/>`+lampada(acc,'r',40,'#ff3a2f','#3d1512')+lampada(acc,'g',100,'#ffc93c','#3f3413')+lampada(acc,'v',160,'#35d673','#123a20');
const COLORI={r:['rossa','roja'],g:['gialla','amarilla'],v:['verde','verde']};
const semaforo=acc=>svg(lampade(acc),'Semaforo'+(acc.length===3?'':': luce '+COLORI[acc[0]][0]+(acc.includes('*')?' lampeggiante':'')));
const VIGILE={fronte:['5dec4c1e','r','Vigile di fronte, braccia aperte'],fianco:['1f358b92','v','Vigile di fianco, braccia aperte'],alto:['125f03bc','g','Vigile con un braccio alzato']};
const vigile=p=>`<img class="vigile" src="quiz/fig/${VIGILE[p][0]}.jpeg" alt="${VIGILE[p][2]}">`;
const coppia=(...p)=>`<div class="coppie">${p.map(x=>`<div>${vigile(x)}${semaforo(VIGILE[x][1])}</div>`).join('')}</div>`;
// Come disegna(), con un semaforo giallo che lampeggia accanto a Sofia.
const disegnaLampeggia=sin=>disegna(sin).replace(/<\/svg>$/,`<g transform="translate(222 202) scale(.24)">${lampade('g*')}</g></svg>`);
// Limiti generali, come nel cartello ufficiale: numero, nome d'esame, spiegazione, disegno. Ogni tocco di pedale vale 20 km/h, così i limiti sono gradini.
const CITTA='<path d="M14 150v-42h14V88h16v14h12V70l10-14 10 14v32h12V60h20v42h10V78h18v24h12V90l12-10 12 10v18h14v42z" fill="#1b1b1b"/>',PONTE='<path d="M78 34h18v44H68zM104 34h18l10 44h-28zM30 88h140v10h-14v10h-12V98H56v10H44V98H30zM64 112h32v58H48zM104 112h32l16 58h-48z" fill="#fff"/>';
const STRADE={citta:[50,'Centro abitato',[['Città','e paesi'],['Ciudades','y pueblos']],'<rect x="4" y="4" width="192" height="192" rx="22" fill="#fff"/>'+CITTA],campagna:[90,'Strada extraurbana secondaria',[['Strada','di campagna'],['Carretera','de campo']],'<rect x="4" y="4" width="192" height="192" rx="22" fill="#fff"/>'+CITTA+'<path d="M28 172 172 48" stroke="#c8102e" stroke-width="15"/>'],blu:[110,'Strada extraurbana principale',[['Strada grande','(cartello blu)'],['Carretera grande','(cartel azul)']],'<rect x="4" y="4" width="192" height="192" rx="22" fill="#173f8a"/>'+PONTE],verde:[130,'Autostrada',[['Autostrada','(cartello verde)'],['Autopista','(cartel verde)']],'<rect x="4" y="4" width="192" height="192" rx="22" fill="#00693c"/>'+PONTE]};
const NUVOLA='<path d="M44 74a26 26 0 0 1 4-51 36 36 0 0 1 68-4 28 28 0 0 1 8 55z" fill="#dfe6ee"/><path d="M52 90l-8 22M80 90l-8 22M108 90l-8 22" stroke="#6db7f2" stroke-width="9" stroke-linecap="round"/>';
const limite=(n,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle r="48" fill="#fff"/><circle r="40" fill="#fff" stroke="#c8102e" stroke-width="13"/><text y="13" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${n>99?35:42}" fill="#111">${n}</text></g>`;
const segnoLimite=n=>svg(limite(n,100,100,1.9),'Limite massimo di velocità '+n);
const limiteGrande=()=>`<svg viewBox="0 0 320 270" role="img" aria-label="Cartello bianco con il nome del paese, massimo 50"><rect x="8" y="8" width="304" height="92" rx="10" fill="#fff"/><rect x="15" y="15" width="290" height="78" rx="6" fill="none" stroke="#111" stroke-width="5"/><text x="160" y="67" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="37" fill="#111">BORGO SOLE</text>${limite(50,160,190,1.55)}</svg>`;
const cartello=(s,piove)=>svg(STRADE[s][3]+(piove?`<g transform="translate(74 84)scale(.95)"><path d="M-6-6h142v128H-6z" fill="#170a10" opacity=".78"/>${NUVOLA}</g>`:''),STRADE[s][1]+(piove?' con la pioggia':''));
// La scala dei limiti da guardare: tutti e quattro, o solo i due che scendono con la pioggia.
const scala=piove=>{const righe=piove?['blu','verde']:Object.keys(STRADE);return`<svg viewBox="0 0 320 ${righe.length*78+8}" role="img" aria-label="Limiti di velocità${piove?' con la pioggia':''}">${righe.map((s,i)=>`<g transform="translate(0 ${i*78+4})"><rect width="320" height="72" rx="14" fill="#ffffff1a"/><g transform="translate(8 6)scale(.3)">${STRADE[s][3]}</g>${limite(STRADE[s][0]-(piove?20:0),272,36,.68)}${piove?`<g transform="translate(128 6)scale(.46)">${NUVOLA}</g>`:`<text x="84" font-family="Lexend,Verdana" font-size="17" font-weight="600" fill="#fff6ec">${L(...STRADE[s][2]).map((t,j)=>`<tspan x="84" y="${31+j*23}">${t}</tspan>`).join('')}</text>`}</g>`).join('')}</svg>`};
const gradi=v=>(v-90)*1.125;
const tachimetro=(v,s,piove)=>`<svg viewBox="0 0 340 224" role="img" aria-label="Tachimetro"><path d="M22 176a148 148 0 0 1 296 0v14q0 14-14 14H36q-14 0-14-14z" fill="#170a10" opacity=".93"/><path d="M34 176a136 136 0 0 1 272 0" fill="none" stroke="#ffffff40" stroke-width="5"/>${[30,50,70,90,110,130,150].map(n=>`<g transform="translate(170 176)rotate(${gradi(n)})"><path d="M0-136v16" stroke="#fff6ec" stroke-width="5"/><text transform="translate(0-102)rotate(${-gradi(n)})" y="7" text-anchor="middle" font-family="Lexend,Verdana" font-weight="600" font-size="20" fill="#fff6ec">${n}</text></g>`).join('')}<g transform="translate(170 176)"><g id="ago" style="transform:rotate(${gradi(v)}deg)"><path d="M-6 8 0-84 6 8z" fill="#ff4b3a"/></g><circle r="11" fill="#fff6ec"/></g><g transform="translate(116 180)"><rect width="108" height="42" rx="12" fill="#fff6ec"/><text x="54" y="29" text-anchor="middle" font-family="Lexend,Verdana" font-weight="700" font-size="22" fill="#170a10"><tspan id="kmh">${v}</tspan> km/h</text></g><g transform="translate(0 0)scale(.36)">${STRADE[s][3]}</g>${piove?`<g transform="translate(268 0)scale(.5)">${NUVOLA}</g>`:''}</svg>`;
const FIGURE={semaforo:()=>semaforo('rgv'),lampeggia:()=>semaforo('rgv'),vigile:()=>vigile('fronte'),vigileAlto:()=>vigile('alto'),stop:()=>segno.stop,tri:()=>segno.tri,inc:()=>disegna(false),svolta:()=>disegnaSvolta(),tre:()=>disegnaTre(['B','H','C'],true),tram:()=>disegnaTram(),citta:()=>ritaglio('8d8b8175','8 66 184 68','Cartello bianco con il nome di una città'),limiti:()=>ritaglio('9265cf5f','51 24 98 160','Cartello con i limiti generali in Italia'),limite:()=>ufficiale('fa617b37','Limite massimo di velocità 80'),pioggia:()=>cartello('verde',true),pallone:()=>`<img class="vigile" src="${file('u4.jpg')}" alt="Un pallone sulla strada">`};
const ufficiale=(f,nome)=>`<img class="vigile" src="quiz/fig/${f}.jpeg" alt="${nome}">`; // figura dell'elenco ministeriale
const ritaglio=(f,parte,nome)=>`<svg viewBox="${parte}" role="img" aria-label="${nome}"><image href="quiz/fig/${f}.jpeg" width="200" height="200"/></svg>`; // la stessa figura senza il bianco intorno, per leggerla meglio
const spento=h=>h.replace(/ id="\w+"/g,'').replace(/class="auto" role="button" tabindex="0"/g,'class="fermo"'); // disegno da guardare, non da toccare
// Muove un veicolo lungo punti [x,y,gradi] a velocità costante, partendo da dove si trova.
const DRITTO=[0,-300,0],GIRA=[[0,-78,0],[-14,-108,-45],[-50,-121,-90],[-240,-121,-90]];
function muovi(id,punti,ms=1600){
  const v=[[0,0,0],...punti],d=v.map(()=>0);
  for(let i=1;i<v.length;i++)d[i]=d[i-1]+Math.hypot(v[i][0]-v[i-1][0],v[i][1]-v[i-1][1]);
  $(id).querySelector('.va').animate(v.map(([x,y,g],i)=>({transform:`translate(${x}px,${y}px) rotate(${g}deg)`,offset:d[i]/d.at(-1)})),{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:ms,fill:'forwards'});
}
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
function zitto(){voce.pause();sintesi?.cancel();fineVoce?.()}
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
// k = parole chiave [[come è scritta nella frase, spagnolo], ...]: evidenziate nella frase e spiegate sotto
const evidenzia=(t,k)=>k.reduce((h,[it])=>h.replace(esc(it),'<mark>$&</mark>'),esc(t));
function scrivi(chi,frase,sotto,k){$('testo').replaceChildren();if(chi){const b=document.createElement('b');b.textContent=chi;$('testo').append(b)}if(k)$('testo').insertAdjacentHTML('beforeend',evidenzia(frase,k));else $('testo').append(frase||'');if(sotto){const t=document.createElement('small');t.lang='es';t.textContent=sotto;$('testo').append(t)}if(k)$('testo').insertAdjacentHTML('beforeend',`<span class="chiavi">${k.map(([it,es,base])=>parola(base||it,es)).join('')}</span>`);
  // Con un testo lungo il disegno si restringe: il testo non lo copre mai.
  const f=$('figura');f.style.height='';const h=$('testo').getBoundingClientRect().top-f.getBoundingClientRect().top-10;if(f.classList.contains('pieno')&&h<f.offsetHeight)f.style.height=h+'px'}
const L=(it,es,l=lingua)=>l==='es'?es:it;
const dici=(k,frase=true)=>{const [chi,it,es]=T[k];if(frase)scrivi(chi,L(it,es));return suona(chi===R?L(k,k+'es'):k)};
function scena(n){
  figura();
  if(VIDEO.includes(n)){vid.src=file(n+'.mp4');vid.hidden=false;img.hidden=true;vid.play().catch(()=>{})}
  else{vid.pause();vid.hidden=true;img.hidden=false;img.classList.remove('lento');img.src=file(n+'.jpg');void img.offsetWidth;img.classList.add('lento')}
}
function figura(html,pieno){const f=$('figura');f.hidden=!html;f.innerHTML=html||'';f.style.height='';f.className=(pieno?'pieno ':'')+(/^<svg[^>]*0 0 200 200/.test(html)?'segno':'')}
function azioni(html='',classe=''){$('azioni').className=classe;$('azioni').innerHTML=html}
const tocco=(els)=>new Promise(r=>{for(const e of els){const f=ev=>{if(ev.type==='keydown'&&!['Enter',' '].includes(ev.key))return;ev.preventDefault();r(e)};e.addEventListener('click',f);if(e.tagName!=='BUTTON')e.addEventListener('keydown',f)}});
function pausa(si){
  inPausa=si;$('fermo').hidden=!si;$('fermo').innerHTML=`<p>${L('In pausa','En pausa')}</p><button class="b primo">${L('Continua','Continuar')}</button><a class="b" href="./">Menu</a>`;
  if(si){voce.pause();sintesi?.cancel();musica.pause();vid.pause()}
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
// Incrocio senza segnali: passa prima chi arriva da destra. sin: nel ripasso l'altra auto arriva da sinistra.
const giocoDestra=(disegno,sin)=>async()=>{
  figura(disegno(sin),true);dici('q1');
  const r=await tocco([$('rossa'),$('blu')]),ok=r.id===(sin?'rossa':'blu');zitto();
  r.parentNode.classList.add('fermo');
  const rossa=()=>muovi('rossa',[DRITTO]),blu=()=>muovi('blu',[[sin?300:-300,0,0]]);
  if(ok){(sin?rossa:blu)();await attesa(1300);(sin?blu:rossa)();await attesa(900)}
  else{muovi('rossa',[[0,-72,0]],900);muovi('blu',[[sin?45:-26,0,0]],900);await attesa(900)}
  return ok;
};
// Tachimetro: porta la lancetta al limite massimo della strada. passi = [scena, strada, velocità di partenza, battuta, piove].
// Restare sotto il limite non è un errore: Rosa dice solo che si può salire. Superarlo sì.
const giocoLimite=(passi,prima=true)=>{
  let i=0;
  return async()=>{
    for(;i<passi.length;i++){
      const [sfondo,strada,parti,frase,piove]=passi[i],[limite,nome,facile]=STRADE[strada],max=limite-(piove?20:0);let v=parti;
      scena(sfondo);figura(tachimetro(v,strada,piove));$('figura').classList.add('cruscotto');
      azioni(`<div class="pedali"><button class="ped"><i></i>Freno</button><button class="ped"><i></i>${L('Acceleratore','Acelerador')}</button></div><button class="b primo">${L('Va bene così','Así está bien')}</button>`);
      const [freno,gas,fatto]=$('azioni').querySelectorAll('button');dici(prima?frase:'q11');
      for(;;){
        const b=await tocco([freno,gas,fatto]);
        if(b!==fatto){v=Math.min(150,Math.max(30,v+(b===gas?20:-20)));$('ago').style.transform=`rotate(${gradi(v)}deg)`;$('kmh').textContent=v}
        else if(v===max)break;
        else if(v>max){zitto();prima=false;return false}
        else dici('q12');
      }
      zitto();azioni();prima=true;
      if(i<passi.length-1)nota(true);
      scrivi(L(...facile).join(' '),`${nome}${piove?L(' con la pioggia',' (con lluvia)'):''}: ${max} km/h`);await attesa(2200);
    }
    return true;
  };
};
async function vf(k,sfondo=SFONDI.quiz){
  const q=DOMANDE[k];scena(sfondo);figura(FIGURE[q.f](),true);$('figura').classList.add('quiz');
  $('figura').firstChild.classList.add('fermo');$('testo').classList.toggle('lungo',q.t.length>80); // frasi lunghe: caratteri un po' più piccoli sui telefoni bassi
  azioni(`<div class="due" style="display:grid;gap:12px"><button class="b si">${icona.ok}Vero</button><button class="b no">${icona.ko}Falso</button></div><div class="due" style="display:grid;gap:12px"><button class="b piano">${L('Riascolta','En italiano')}</button><button class="b piano">En español</button></div>`);
  const [si,no,ancora,spagnolo]=$('azioni').querySelectorAll('button');
  scrivi('',q.t,L('',q.es),q.k);suona(k);ancora.onclick=()=>suona(k);spagnolo.onclick=()=>{scrivi('',q.t,q.es,q.k);suona(k+'es')};
  const ok=(await tocco([si,no])===si)===q.vero;
  zitto();azioni();nota(ok);
  await dici(ok?'brava':'riprova',false);
  scrivi(L(q.vero?'È vero':'È falso',q.vero?'Vero = verdadero':'Falso = falso'),q.t,L('',q.es));
  await suona(k.replace('v','f')+(lingua==='es'?'es':''));
  $('testo').classList.remove('lungo');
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
