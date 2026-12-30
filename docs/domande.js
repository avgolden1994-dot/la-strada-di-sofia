// Testi dei quiz ministeriali, uguali all'elenco ufficiale: vero = risposta corretta, f = figura (motore.js).
const DOMANDE={
// puntata 1
v1:{f:'stop',vero:true,t:"Il segnale raffigurato obbliga ad arrestarsi all'incrocio e a dare la precedenza a destra e a sinistra",es:'La señal obliga a detenerse en el cruce y a ceder el paso a la derecha y a la izquierda'},
v2:{f:'tri',vero:false,t:"Il segnale raffigurato obbliga a fermarsi prima di impegnare l'incrocio",es:'La señal obliga a detenerse antes de entrar en el cruce'},
v3:{f:'inc',vero:false,t:'Giungendo in vicinanza di un incrocio bisogna passare sempre prima dei veicoli che arrivano da destra',es:'Al acercarse a un cruce hay que pasar siempre antes que los vehículos que llegan por la derecha'},
v4:{f:'tri',vero:true,t:'Il segnale raffigurato obbliga a dare precedenza ai veicoli provenienti sia da destra che da sinistra',es:'La señal obliga a ceder el paso a los vehículos que vienen tanto de la derecha como de la izquierda'},
v5:{f:'stop',vero:false,t:'Il segnale raffigurato obbliga ad arrestarsi solo se sopraggiungono altri veicoli',es:'La señal obliga a detenerse solo si se acercan otros vehículos'},
// puntata 2: 22879, 22911, 22810, 23056, 23061
v6:{f:'tram',vero:true,t:'Agli incroci è obbligatorio dare la precedenza ai veicoli circolanti su rotaie (tram e treni), salvo diversa segnalazione',es:'En los cruces es obligatorio ceder el paso a los vehículos que circulan sobre rieles (tranvías y trenes), salvo señalización diferente'},
v7:{f:'inc',vero:true,t:"Se ad un incrocio giungono contemporaneamente da strade diverse due veicoli, l'obbligo di dare la precedenza spetta, di norma, al conducente del veicolo che arriva da sinistra",es:'Si a un cruce llegan al mismo tiempo dos vehículos por calles diferentes, la obligación de ceder el paso le toca, normalmente, al conductor del vehículo que viene por la izquierda'},
v8:{f:'svolta',vero:false,t:'In una carreggiata a doppio senso di circolazione per svoltare a sinistra bisogna dare la precedenza ai veicoli che arrivano da sinistra, salvo diversa segnalazione',es:'En una calzada de doble sentido, para girar a la izquierda hay que ceder el paso a los vehículos que vienen por la izquierda, salvo señalización diferente'},
v9:{f:'tre',vero:true,t:'Nella situazione rappresentata in figura il veicolo B passa per primo',es:'En la situación de la figura, el vehículo B pasa primero'},
v10:{f:'tre',vero:false,t:'Nella situazione rappresentata in figura il veicolo H ha la precedenza sul veicolo C, in quanto è un autobus',es:'En la situación de la figura, el vehículo H tiene preferencia sobre el vehículo C, porque es un bus'}};
