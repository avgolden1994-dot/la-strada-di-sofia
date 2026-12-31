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
// Distanza di sicurezza: di lato, il camion davanti e quante auto ci stanno in mezzo. In un secondo: 50 km/h = 3 auto, 100 = 6, 130 = 8.
const metri=n=>({3:14,6:28,8:36})[n]||Math.round(n*4.6);
const lato=(x,c,id='',tratto='')=>`<g${id&&` id="${id}"`}><g transform="translate(${x} 104)" ${tratto?`fill="none" stroke="${tratto}" stroke-width="1.6" stroke-dasharray="3 2.500"`:`fill="${c}"`}><path d="M1 18v-7l5-2 4-8h9l5 8 2 1v8z"/>${tratto?'':'<path d="M10.500 3h4v5h-6zM16 3h2.500l3 5H16z" fill="#c9ecff"/>'}<circle cx="7" cy="18" r="3.200" ${tratto?'':'fill="#111"'}/><circle cx="20" cy="18" r="3.200" ${tratto?'':'fill="#111"'}/></g></g>`;
const CAMION_LATO='<g><rect x="272" y="56" width="50" height="62" rx="3" fill="#aab0ba"/><path d="M324 80h11l7 14v24h-18z" fill="#8b929e"/><path d="M328 84h6l4 9h-10z" fill="#c9ecff"/><circle cx="286" cy="121" r="7" fill="#111"/><circle cx="332" cy="121" r="7" fill="#111"/><rect id="luci" x="269" y="103" width="6" height="11" rx="2" fill="#5a1512"/></g>';
const spazio=(n,vel,nota='')=>`<svg viewBox="0 0 344 176" role="img" aria-label="Sofia dietro al camion: ${n} auto di distanza"><rect y="62" width="344" height="84" fill="#50525a"/><path d="M0 138h344" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>${CAMION_LATO}${Array.from({length:n},(_,i)=>lato(241-i*27,'','','#ffd9a0')).join('')}${lato(241-n*27,'#e0182f','mia')}${vel?`<text x="8" y="34" font-family="Lexend,Verdana" font-weight="700" font-size="26" fill="#fff6ec">${vel} km/h</text>`:''}${nota?`<path d="M${268-n*27} 76v-8H268v8" fill="none" stroke="#ffd9a0" stroke-width="3"/><text x="${268-n*13.5}" y="60" text-anchor="middle" font-family="Lexend,Verdana" font-weight="700" font-size="19" fill="#ffd9a0" stroke="#170a10" stroke-width="4" paint-order="stroke">${nota}</text>`:''}</svg>`;
const numero=(x,y,t,c='#fff6ec',f=22)=>`<text x="${x}" y="${y}" font-family="Lexend,Verdana" font-weight="700" font-size="${f}" fill="${c}">${t}</text>`;
const scalaSpazio=()=>`<svg viewBox="0 0 320 222" role="img" aria-label="In un secondo: a 50 quattordici metri, a 100 ventotto, a 130 trentasei">${[[50,3],[100,6],[130,8]].map(([v,n],i)=>`<g transform="translate(0 ${i*75})"><rect width="320" height="68" rx="14" fill="#ffffff1a"/>${numero(12,28,v+' km/h',undefined,19)}${numero(248,43,metri(n)+' m','#ffd9a0',24)}<g transform="translate(6 -66)">${Array.from({length:n},(_,j)=>lato(j*28,'#ffd9a0')).join('')}</g></g>`).join('')}</svg>`;
// Riflessi: quanto ci ha messo e quanti metri ha fatto l'auto intanto, a 100 km/h.
const reazione=t=>`<svg viewBox="0 0 320 200" role="img" aria-label="${t} secondi"><text x="160" y="78" text-anchor="middle" font-family="Lexend,Verdana" font-weight="700" font-size="58" fill="#fff6ec">${t.toFixed(1).replace('.',',')}</text><text x="160" y="106" text-anchor="middle" font-family="Lexend,Verdana" font-size="20" fill="#fff6ec">${L('secondi','segundos')}</text><rect x="20" y="128" width="280" height="20" rx="10" fill="#ffffff26"/><rect x="20" y="128" width="${Math.min(280,t*140)}" height="20" rx="10" fill="#f5c542"/><text x="160" y="182" text-anchor="middle" font-family="Lexend,Verdana" font-weight="700" font-size="21" fill="#f5c542">${L('a 100 km/h','a 100 km/h')}: ${Math.round(t*27.8)} ${L('metri','metros')}</text></svg>`;
// Frenata: rossa. Reazione: gialla. Al doppio della velocità la frenata è quattro volte più lunga.
const blocchi=(x,y,n,c)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*38}" y="${y}" width="34" height="30" rx="5" fill="${c}"/>`).join('');
const doppio=(segreta,tutto)=>`<svg viewBox="0 0 320 ${tutto?236:176}" role="img" aria-label="Frenata a 50 e a 100 km/h">${numero(6,24,'50 km/h',undefined,19)}${tutto?blocchi(6,36,1,'#f5c542')+blocchi(44,36,1,'#ff5a4b'):blocchi(6,36,1,'#ff5a4b')}${numero(6,110,'100 km/h',undefined,19)}${segreta?blocchi(6,122,1,'#ff5a4b')+numero(56,147,'?','#fff6ec',32):tutto?blocchi(6,122,2,'#f5c542')+blocchi(82,122,4,'#ff5a4b'):blocchi(6,122,4,'#ff5a4b')}${tutto?`<rect x="6" y="192" width="20" height="20" rx="5" fill="#f5c542"/>${numero(34,209,L('reazione','reacción'),'#f5c542',18)}<rect x="164" y="192" width="20" height="20" rx="5" fill="#ff5a4b"/>${numero(192,209,L('frenata','frenado'),'#ff8d82',18)}`:''}</svg>`;
const arresto=()=>`<svg viewBox="0 0 320 120" role="img" aria-label="Uno spazio giallo e uno spazio rosso, uno dopo l'altro"><g transform="translate(0 -62)">${lato(4,'#e0182f')}</g><rect x="6" y="70" width="104" height="26" rx="6" fill="#f5c542"/><rect x="116" y="70" width="198" height="26" rx="6" fill="#ff5a4b"/></svg>`;
// Carte «conta o non conta»: disegno, conta?, parole semplici, parole dell'esame.
const CARTE={
pioggia:[true,['Pioggia','Lluvia'],'condizioni atmosferiche',`<g transform="translate(16 32)scale(1.2)">${'NUVOLA'}</g>`],
motore:[false,['Potenza del motore','Potencia del motor'],'potenza del motore','<path d="M30 78h24V58h28V44H66V30h60v14h-16v14h30l18 20h16v24h12V86h12v70h-12v-18h-12v26H64l-20-22H30v22H16V60h14z" fill="#aab0ba"/>'],
gomme:[true,['Gomme consumate','Llantas gastadas'],'pneumatici usurati','<circle cx="100" cy="100" r="82" fill="#2b2d33"/><circle cx="100" cy="100" r="82" fill="none" stroke="#6b6f78" stroke-width="5"/><circle cx="100" cy="100" r="44" fill="#c3c8d0"/><circle cx="100" cy="100" r="12" fill="#50525a"/><path d="M100 60v28M100 112v28M60 100h28M112 100h28" stroke="#50525a" stroke-width="9"/><path d="M150 30l-10 14 12 6-12 16" fill="none" stroke="#ff5a4b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],
corsie:[false,['Numero di corsie','Número de carriles'],'numero di corsie','<path d="M62 14h76l50 172H12z" fill="#50525a"/><path d="M86 22 62 180M114 22l24 158" stroke="#fff" stroke-width="7" stroke-dasharray="24 16"/>'],
sonno:[true,['Sonno','Sueño'],'condizioni psicofisiche','<circle cx="88" cy="116" r="66" fill="#f2c9a0"/><path d="M50 108q13 12 26 0M100 108q13 12 26 0" fill="none" stroke="#3a2418" stroke-width="7" stroke-linecap="round"/><ellipse cx="88" cy="148" rx="13" ry="16" fill="#3a2418"/><path d="M132 48h26l-26 30h26M166 14h20l-20 22h20" fill="none" stroke="#9fd0ff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'],
dietro:[false,["L'auto dietro",'El auto de atrás'],'veicolo che segue','<path d="M20 34h160v96q0 14-14 14H34q-14 0-14-14z" fill="#50525a"/><g transform="translate(100 96)scale(1.25)"><path d="M-40 20v-22l12-22h56l12 22v22z" fill="#1d1f24"/><path d="M-24-20h48l7 16h-62z" fill="#c9ecff"/><circle cx="-28" cy="7" r="7" fill="#fff3c4"/><circle cx="28" cy="7" r="7" fill="#fff3c4"/></g><path d="M20 34h160v96q0 14-14 14H34q-14 0-14-14z" fill="none" stroke="#c3c8d0" stroke-width="7"/>']};
CARTE.pioggia[3]=CARTE.pioggia[3].replace('NUVOLA',NUVOLA);
const carta=k=>svg(CARTE[k][3],CARTE[k][1][0]);
const treCarte=(...k)=>`<div class="coppie">${k.map(x=>`<div class="una">${carta(x)}</div>`).join('')}</div>`;
// Sorpasso, visto dall'alto: Sofia sale nella corsia di destra. mezzo() è un veicolo da guardare, non da toccare.
const mezzo=(id,x,y,g,forma)=>`<g id="${id}"><g class="va" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})rotate(${g})">${forma}</g></g></g>`;
const camion='<rect x="-19" y="-30" width="38" height="74" rx="3" fill="#aab0ba"/><path d="M0-30v74" stroke="#8b929e" stroke-width="2"/><rect x="-17" y="-54" width="34" height="21" rx="5" fill="#e3e6ea"/><rect x="-13" y="-50" width="26" height="8" rx="2" fill="#4f87a8"/><path d="M-15 42h8M7 42h8" stroke="#ff5a4b" stroke-width="4"/>';
const trattore='<path d="M-24 4h9v36h-9zM15 4h9v36h-9zM-18-38h7v20h-7zM11-38h7v20h-7z" fill="#17181b"/><rect x="-10" y="-42" width="20" height="78" rx="5" fill="#2f8f46"/><rect x="-13" y="2" width="26" height="26" rx="5" fill="#f3d35b"/>';
const ROSSA=(x,y)=>mezzo('rossa',x,y,0,macchina('#c8102e','#c9ecff')),BIANCA=macchina('#f4f4f4','#4f87a8');
const prato=(dentro,nome)=>`<svg viewBox="0 0 320 320" role="img" aria-label="${nome}"><rect width="320" height="320" rx="22" fill="#3d5a3a"/>${dentro}</svg>`;
const rettilineo=(linea,dentro,nome)=>prato(`<path d="M96 0h128v320H96z" fill="#50525a"/><path d="M102 0v320M218 0v320" stroke="#fff" stroke-width="3"/><path d="M160 0v320" stroke="#fff" stroke-width="5"${linea?'':' stroke-dasharray="26 18"'}/>${dentro}${scritta(268,252,'Sofia')}`,nome);
const velo=(d,x,y)=>`<g id="velo"><path d="${d}" fill="#170a10" opacity=".9"/>${numero(x,y,'?','#ffd9a0',54)}</g>`;
const albero=(x,y)=>`<circle cx="${x}" cy="${y}" r="21" fill="#1f3d22"/><circle cx="${x-5}" cy="${y-6}" r="12" fill="#2f5a34"/>`;
const curvaCieca=()=>prato(`<path d="M160 330V222Q160 100 330 100" fill="none" stroke="#50525a" stroke-width="122"/><path d="M160 330V222Q160 100 330 100" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="26 18"/>${mezzo('arriva',286,72,-90,BIANCA)}${albero(250,205)}${albero(284,232)}${albero(296,190)}${albero(252,256)}${velo('M214 0h84q22 0 22 22v148H226z',252,102)}${mezzo('davanti',190,182,2,camion)}${ROSSA(190,282)}`,'Una curva: non si vede chi arriva');
const dueCorsie=()=>prato(`<path d="M52 330V210Q52-14 330-14" fill="none" stroke="#50525a" stroke-width="58"/><path d="M190 330V230Q190 108 330 108" fill="none" stroke="#50525a" stroke-width="124"/><path d="M190 330V230Q190 108 330 108" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="24 18"/><path d="M132 330V222Q132 50 330 50" fill="none" stroke="#fff" stroke-width="4"/><path d="M98 330V214Q98 26 330 26" fill="none" stroke="#c3c8d0" stroke-width="7"/>${mezzo('davanti',222,192,4,camion)}${ROSSA(222,286)}`,'Una curva con due corsie nel tuo senso');
// Il dosso è di lato: solo così si capisce che dietro può esserci qualcuno.
const sulDosso=(id,x,y,g,k,forma)=>`<g id="${id}"><g class="va" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})rotate(${g})scale(${k})">${forma}</g></g></g>`;
const dosso=scoperto=>`<svg viewBox="0 0 344 220" role="img" aria-label="Un dosso: dietro non si vede">${sulDosso('arriva',302,125,24.8,'-1.9 1.9',`<g transform="translate(0 -125)">${lato(0,'#f4f4f4')}</g>`)}<path d="M0 176 170 96Q205 80 240 96L344 144V206q0 14-14 14H14q-14 0-14-14z" fill="#50525a"/><path d="M0 184 172 103Q205 88 238 103L344 152" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>${sulDosso('davanti',82,137,-25.2,1,`<g transform="translate(-272 -128)">${CAMION_LATO}</g>`)}${sulDosso('rossa',12,170,-25.2,1.9,`<g transform="translate(0 -125)">${lato(0,'#e0182f')}</g>`)}${scoperto?'':velo('M222 26h108q14 0 14 14v104L240 96q-9-4-18-6z',268,92)}</svg>`;
const SUPERA=[[-60,-60,0],[-60,-220,0],[0,-300,0]],TENTA=[[-44,-46,-20],[-56,-74,0]];
// Situazioni: si può passare?, parole semplici, parole dell'esame, disegno, strada di Sofia (se passa o se ci prova), strada di chi arriva (tutta, o fin quando si incontrano)
const PASSO={
fronte:[false,["Di fronte arriva un'auto",'De frente viene un auto'],'veicoli che provengono dalla direzione opposta',()=>rettilineo(false,mezzo('arriva',131,44,180,BIANCA)+mezzo('davanti',190,132,0,camion)+ROSSA(190,250),"Un'auto arriva di fronte"),TENTA,[[0,340,0]],[[0,68,0]]],
libera:[true,['Strada libera, linea tratteggiata','Pista libre, línea discontinua'],'linea longitudinale tratteggiata',()=>rettilineo(false,mezzo('davanti',190,132,0,camion)+ROSSA(190,250),'Strada dritta e libera, linea tratteggiata'),SUPERA],
dosso:[false,['Un dosso','Una subida que tapa la vista'],'in prossimità dei dossi',dosso,[[104,-49,0]],[[-97,-37,-25],[-330,72,-50]],[[-72,-31,-6]]],
curva:[false,['Una curva','Una curva'],'in prossimità delle curve',curvaCieca,TENTA,[[-90,4,-22],[-150,62,-72],[-156,110,-90],[-156,320,-90]],[[-90,4,-22],[-150,62,-72],[-156,84,-90]]],
continua:[false,['Linea continua','Línea continua'],'striscia longitudinale bianca continua',()=>rettilineo(true,mezzo('davanti',190,132,0,camion)+ROSSA(190,250),'Strada dritta, linea continua'),TENTA],
dueCorsie:[true,['Una curva, ma hai due corsie','Una curva, pero tienes dos carriles'],'due corsie per ogni senso di marcia',dueCorsie,[[-60,-54,0],[-58,-104,8],[-24,-176,38],[40,-210,70],[150,-218,88]]]};
// Chi viene sorpassato: Marco è di fianco e di fronte arriva un'auto.
const sorpassata=()=>rettilineo(false,mezzo('arriva',131,36,180,BIANCA)+mezzo('nera',131,214,0,macchina('#17181b','#c9ecff'))+ROSSA(190,190),"Marco sorpassa Sofia e di fronte arriva un'auto").replace(scritta(268,252,'Sofia'),scritta(268,196,'Sofia')+scritta(50,220,'Marco'));
// Da che parte? La freccia di chi è davanti lampeggia.
const FRECCE={sx:[-1,'a sinistra'],dx:[1,'a destra']};
const lampo=(forma,f)=>f?forma+[-46,38].map(y=>`<circle cx="${FRECCE[f][0]*18}" cy="${y}" r="8" fill="#ffb020" class="lampeggia"/>`).join('')+`<path d="M${FRECCE[f][0]*34}-4h${FRECCE[f][0]*30}m${FRECCE[f][0]*-12}-12 ${FRECCE[f][0]*12} 12 ${FRECCE[f][0]*-12} 12" fill="none" stroke="#ffb020" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`:forma;
const daCheParte=(chi,f)=>prato(`<path d="M84 0h172v320H84z${f==='sx'?'M0 78h90v78H0z':f==='dx'?'M250 78h70v78h-70z':''}" fill="#50525a"/><path d="M146 0v${f==='sx'?74:320}${f==='sx'?'M146 160v160':''}" stroke="#fff" stroke-width="5" stroke-dasharray="26 18"/>${mezzo('davanti',f==='sx'?178:200,132,0,lampo(chi==='trattore'?trattore:camion,f))}${ROSSA(200,258)}${scritta(288,262,'Sofia')}`,`${chi==='trattore'?'Un trattore':'Un camion'} davanti${f?', freccia '+FRECCE[f][1]:''}`);
// Prima di passare: davanti, specchietto, freccia. passo = cosa si tocca adesso; il resto ha già la spunta. chi = chi si vede nello specchietto
const cruscotto=(passo,chi='')=>{
  const zona=(n,nome,dentro,anello,x,y)=>`<g${n===passo?` id="tocca" class="auto" role="button" tabindex="0" aria-label="${nome}"`:''}>${dentro}${n===passo?anello:n<passo?`<circle cx="${x}" cy="${y}" r="15" fill="#1f7a4d"/><path d="m${x-7} ${y} 5 6 9-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:''}</g>`,
    a='class="anello" fill="none" stroke="#ffd9a0" stroke-width="6"';
  return`<svg viewBox="0 0 320 320" role="img" aria-label="Il posto di guida"><path d="M0 176h320v122q0 22-22 22H22q-22 0-22-22z" fill="#7d1220"/>${zona(0,L('La strada davanti','La pista adelante'),'<path d="M34 6h252q16 0 18 16l12 158H4L16 22Q18 6 34 6z" fill="#a9cfe8"/><path d="M8 118q60-34 120-10 70-30 184 6l4 66H4z" fill="#4f7a45"/><path d="M148 92h26l112 88H40z" fill="#50525a"/><path d="M161 96v9M161 112v14M161 134v18M161 162v18" stroke="#fff" stroke-width="4"/><rect x="176" y="84" width="44" height="46" rx="3" fill="#aab0ba"/><path d="M198 84v46" stroke="#8b929e" stroke-width="2"/><path d="M180 126h8M208 126h8" stroke="#ff5a4b" stroke-width="5"/><path d="M182 131h9v5h-9zM205 131h9v5h-9z" fill="#111"/>',`<rect x="14" y="12" width="292" height="162" rx="16" ${a}/>`,40,36)}${zona(1,L('Lo specchietto','El espejo'),`<rect x="10" y="188" width="116" height="66" rx="16" fill="#17181b"/><path d="M18 210q0-14 14-14h72q14 0 14 14v36H18z" fill="#a9cfe8"/><path d="M18 222h100v24H18z" fill="#4f7a45"/><path d="M60 216h14l30 30H28z" fill="#50525a"/>${chi?'<g transform="translate(66 226)scale(.86)"><path d="M-27 21v-20l9-19h36l9 19v20z" fill="#17181b"/><path d="M-15-14h30l5 13h-40z" fill="#c9ecff"/><circle cx="-18" cy="8" r="5" fill="#fff3c4"/><circle cx="18" cy="8" r="5" fill="#fff3c4"/></g>':''}`,`<rect x="6" y="184" width="124" height="74" rx="20" ${a}/>`,122,194)}<circle cx="222" cy="262" r="50" fill="none" stroke="#17181b" stroke-width="13"/><path d="M174 262h96M222 262v48" stroke="#8b929e" stroke-width="9"/><circle cx="222" cy="262" r="14" fill="#17181b"/>${zona(2,L('La freccia a sinistra','La direccional izquierda'),'<path d="M172 276 84 292" stroke="#17181b" stroke-width="13" stroke-linecap="round"/><path d="M106 275 70 296l42 12z" fill="#ffb020"/><rect x="60" y="262" width="118" height="54" fill="transparent"/>',`<rect x="56" y="264" width="112" height="52" rx="18" ${a}/>`,150,304)}${passo>2?'<path d="M222 190h-24v-10l-20 17 20 17v-10h24z" fill="#35d673" class="lampeggia"/>':''}</svg>`;
};
const FIGURE={semaforo:()=>semaforo('rgv'),lampeggia:()=>semaforo('rgv'),vigile:()=>vigile('fronte'),vigileAlto:()=>vigile('alto'),stop:()=>segno.stop,tri:()=>segno.tri,inc:()=>disegna(false),svolta:()=>disegnaSvolta(),tre:()=>disegnaTre(['B','H','C'],true),tram:()=>disegnaTram(),citta:()=>ritaglio('8d8b8175','8 66 184 68','Cartello bianco con il nome di una città'),limiti:()=>ritaglio('9265cf5f','51 24 98 160','Cartello con i limiti generali in Italia'),limite:()=>ufficiale('fa617b37','Limite massimo di velocità 80'),pioggia:()=>cartello('verde',true),spazio:()=>spazio(4),doppio:()=>doppio(true),arresto,conta:()=>treCarte('pioggia','motore','gomme'),dosso:()=>dosso(),tratteggiata:()=>PASSO.libera[3](),controlli:()=>cruscotto(-1),lato:()=>daCheParte('trattore','sx'),sorpassato:sorpassata,pallone:()=>`<img class="vigile" src="${file('u4.jpg')}" alt="Un pallone sulla strada">`};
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
// Quanto spazio lasci? passi = [velocità, auto che servono, battuta]. Il camion frena, Sofia ci mette un secondo a reagire: in quel secondo la sua auto si mangia lo spazio.
const giocoSpazio=(sfondo,passi)=>{
  let i=0;
  return async()=>{
    for(;i<passi.length;i++){
      const [vel,serve,frase]=passi[i];let n=1;
      scena(sfondo);const mostra=()=>figura(spazio(n,vel,`${n} auto`),true);mostra();
      azioni(`<div class="due" style="display:grid;gap:12px"><button class="b"><span class="segnetto">−</span>${L('Più vicino','Más cerca')}</button><button class="b"><span class="segnetto">+</span>${L('Più lontano','Más lejos')}</button></div><button class="b primo">${L('Prova la frenata','Prueba el frenado')}</button>`);
      const [meno,piu,prova]=$('azioni').querySelectorAll('button');dici(frase);
      for(let b;(b=await tocco([meno,piu,prova]))!==prova;){n=Math.min(8,Math.max(1,n+(b===piu?1:-1)));mostra()}
      zitto();azioni();scrivi('',L('1 secondo per reagire…','1 segundo para reaccionar…'));
      $('luci').setAttribute('fill','#ff2a1a');
      const fatti=Math.min(n,serve),ms=1500*fatti/serve;
      $('mia').animate([{transform:'none'},{transform:`translateX(${fatti*27+(n<serve?3:0)}px)`}],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:ms,fill:'forwards'});
      await attesa(ms+500);
      if(n<serve)return false;
      if(i<passi.length-1)nota(true);
      scrivi(`${vel} km/h`,L(`almeno ${metri(serve)} metri, ${serve} auto`,`por lo menos ${metri(serve)} metros, ${serve} autos`));await attesa(2400);
    }
    return true;
  };
};
// Riflessi: non si sbaglia mai, si misura. Si può rifare quante volte si vuole.
async function riflessi(){
  for(let frase='x3',prima=true;;){
    scena('x3');azioni('<button class="ped"><i></i>Freno</button>','pedali solo');
    const freno=$('azioni').firstChild;let fase=0,inizio;
    dici(frase).then(()=>attesa(1500+Math.random()*2500)).then(()=>{if(!fase){fase=1;img.src=file('x4.jpg');inizio=performance.now()}});
    await tocco([freno]);const t=(performance.now()-inizio)/1000;
    if(!fase||t>6){fase=2;zitto();frase=t>6?'x3':'q14';continue} // troppo presto, o il gioco era in pausa
    zitto();azioni();nota(true);figura(reazione(Math.max(t,.1)),true);await dici('q15');
    if(prima)await dici('x4');prima=false;frase='q14';
    azioni(`<button class="b primo">${L('Avanti','Seguir')}</button><button class="b piano">${L('Riprova i riflessi','Probar otra vez')}</button>`);
    const [avanti]=$('azioni').children;if(await tocco([...$('azioni').children])===avanti)break;
  }
  azioni();figura();
}
// Carte: conta o non conta per la distanza di sicurezza?
const giocoCarte=(ordine,prima)=>{
  let i=0;
  return async()=>{
    for(;i<ordine.length;i++){
      const [conta,nome,esame]=CARTE[ordine[i]];figura(carta(ordine[i]),true);
      azioni(`<div class="due" style="display:grid;gap:12px"><button class="b si">${icona.ok}${L('Conta','Cuenta')}</button><button class="b no">${icona.ko}${L('Non conta','No cuenta')}</button></div>`);
      const [si,no]=$('azioni').querySelectorAll('button');dici(prima?'x10':'q20',false);prima=false;scrivi('',L(...nome),`${L("All'esame",'En el examen')}: «${esame}»`);
      const ok=(await tocco([si,no])===si)===conta;zitto();azioni();
      if(!ok)return false;
      if(i<ordine.length-1){nota(true);await attesa(500)}
    }
    return true;
  };
};
// Passo, o resto dietro? Restare dietro non è mai un errore: al massimo Rosa dice che lì si poteva passare.
const giocoPasso=(ordine,prima)=>{
  let i=0;
  return async()=>{
    for(;i<ordine.length;i++){
      const [si,nome,esame,disegno,sofia,tutta,incontro]=PASSO[ordine[i]];figura(disegno(),true);
      azioni(`<div class="due" style="display:grid;gap:12px"><button class="b">${L('Resto dietro','Me quedo atrás')}</button><button class="b">${L('Passo','Adelanto')}</button></div>`);
      const [resto,passo]=$('azioni').querySelectorAll('button');dici(prima?'y3':'q26',false);prima=false;scrivi('',L(...nome),`${L("All'esame",'En el examen')}: «${esame}»`);
      const p=await tocco([resto,passo])===passo;zitto();azioni();$('velo')?.remove();
      if(p&&!si){muovi('rossa',sofia,1100);if(incontro)muovi('arriva',incontro,1100);await attesa(1500);return false}
      if(p===si)nota(true);else await dici('q25');
      if(si)muovi('rossa',sofia,2600);else if(tutta)muovi('arriva',tutta,2200);
      await attesa(si||tutta?2500:900);
    }
    return true;
  };
};
// Marco sorpassa: chi accelera o va al centro lo blocca contro l'auto che arriva.
const giocoSorpassato=(frase,ordine)=>async()=>{
  figura(sorpassata(),true);
  const scelte={accelero:['Accelero','Acelero'],centro:['Vado al centro','Voy al centro'],destra:['Rallento, e sto a destra','Bajo la velocidad, pegada a la derecha']};
  azioni(ordine.map(k=>`<button class="b">${L(...scelte[k])}</button>`).join(''));dici(frase);
  const tasti=[...$('azioni').children],r=ordine[tasti.indexOf(await tocco(tasti))];zitto();azioni();
  if(r==='destra'){muovi('rossa',[[9,30,0],[9,90,0]],1500);muovi('nera',[[0,-70,0],[30,-120,18],[58,-160,0],[58,-300,0]],1900);await attesa(900);muovi('arriva',[[0,340,0]],1500);await attesa(1500);return true}
  if(r==='accelero')muovi('rossa',[[0,-60,0]],1100);else muovi('rossa',[[-27,0,0]],700);
  muovi('nera',[[0,r==='accelero'?-80:-40,0]],1100);muovi('arriva',[[0,r==='accelero'?36:76,0]],1100);await attesa(1500);
  return false;
};
// Da che parte passi? passi = [chi è davanti, freccia, lato giusto, battuta, scena se sbaglia]
const giocoLato=passi=>{
  let i=0;
  return async()=>{
    for(;i<passi.length;i++){
      const [chi,f,giusto,frase,scenaErrore]=passi[i];figura(daCheParte(chi,f),true);
      azioni(`<div class="due" style="display:grid;gap:12px"><button class="b"><span class="segnetto">←</span>${L('A sinistra','Por la izquierda')}</button><button class="b">${L('A destra','Por la derecha')}<span class="segnetto">→</span></button></div>`);
      const [sx,dx]=$('azioni').querySelectorAll('button');dici(frase);
      const r=await tocco([sx,dx])===sx?'sx':'dx',ok=r===giusto,s=r==='sx'?-1:1;zitto();azioni();
      if(f)muovi('davanti',f==='sx'?[[-8,-12,-30],[-60,-18,-90],[-240,-18,-90]]:[[8,-12,30],[50,-18,90],[230,-18,90]],ok?1900:3800);
      const x=s<0?-84:f==='sx'?28:34;
      muovi('rossa',ok?[[x,-62,0],[x,-320,0]]:[[x*.8,-54,s*12]],ok?2200:1100);await attesa(ok?2000:1500);
      if(!ok){if(scenaErrore){scena(scenaErrore);await dici(scenaErrore)}return false}
      if(i<passi.length-1)nota(true);
    }
    return true;
  };
};
// Tre gesti prima di passare. Non si può sbagliare: si tocca quello che si illumina. chi = chi c'è nello specchietto, e allora ci si ferma lì
async function controlli(chi){
  for(const [i,frase] of ['q21','q22','q24'].entries()){
    figura(cruscotto(i),true);dici(frase);await tocco([$('tocca')]);zitto();
    if(i===1&&chi){figura(cruscotto(1,chi).replace('id="tocca" class="auto" role="button" tabindex="0"',''),true);nota(false);await dici('q23');return true}
    nota(true);
  }
  figura(cruscotto(3),true);scrivi('',L('Freccia messa. Adesso passo!','Direccional puesta. ¡Ahora adelanto!'));
  azioni(`<button class="b primo">${L('Sorpasso!','¡Adelanto!')}</button>`);await tocco([...$('azioni').children]);azioni();
  return true;
}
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
