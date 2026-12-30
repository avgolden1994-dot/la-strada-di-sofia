// Usato da tutte le pagine: icone, memoria del telefono, suono di giusto e sbagliato, parole chiave con la voce del telefono.
const $=i=>document.getElementById(i);
const icona={
lucchetto:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><rect x="4" y="11" width="16" height="10" rx="2.500" fill="#fff"/></svg>',
clacson:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l6 4V5L8 9zM17.500 9a4 4 0 0 1 0 6M20 6.500a8 8 0 0 1 0 11"/></svg>',
mano:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2.500 7-6.500 7S7 20 5 16l-1.500-3c-.6-1.500 1.500-2.300 2.300-1z"/></svg>',
via:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V4M5 11l7-7 7 7"/></svg>',
ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 13 5 5L20 6"/></svg>',
ko:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
tel:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 8c4 0 8 1.300 10 4 .8 1.200.5 3.200-.3 4.200-.5.6-1.200.6-1.900.3l-3-1.400c-.6-.3-.9-.8-.8-1.500l.2-1.900a13 13 0 0 0-8.400 0l.2 1.900c.1.700-.2 1.200-.8 1.500l-3 1.400c-.7.300-1.400.3-1.900-.3C1.500 15.200 1.200 13.200 2 12c2-2.700 6-4 10-4z"/></svg>'};
const mem={get(k,d,p=PUNTATA){try{return JSON.parse(localStorage.getItem(`sofia${p}-${k}`))??d}catch{return d}},set(k,v,p=PUNTATA){try{localStorage.setItem(`sofia${p}-${k}`,JSON.stringify(v))}catch{}}};
let ctx;
function nota(giusto){
  try{ctx??=new (window.AudioContext||webkitAudioContext)();ctx.resume();
  (giusto?[660,880]:[220,175]).forEach((h,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.14;o.frequency.value=h;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.42)})}catch{}
}
const esc=t=>t.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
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
sintesi?.getVoices(); // alcuni telefoni caricano l'elenco solo dopo la prima richiesta
// Parola chiave: si tocca e si sente, prima in italiano e poi in spagnolo.
const parola=(it,es)=>`<button class="parola" data-it="${esc(it)}" data-es="${esc(es)}"><b>${esc(it)}</b> = ${esc(es)}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('.parola');if(b){zitto();parla([b.dataset.it,'it'],[b.dataset.es,'es'])}});
