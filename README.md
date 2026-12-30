# La strada di Sofia

Serie drama interattiva per imparare la teoria della patente B.

- `docs/` è il sito: il menu (`index.html`), una pagina per puntata (`1.html`, `2.html`, ...), i file (`media/`) e le parti comuni: `comune.js` (icone, memoria), `motore.js` (gioco e disegni), `domande.js` (quiz ministeriali), `serie.css`. Ogni push su `main` lo aggiorna online.
- `docs/quiz.html` e `docs/quiz/` sono il quiz generale: le 7.147 domande e le 410 figure dell'elenco ufficiale del Ministero, con traduzione in spagnolo (fatta con Gemini e ricontrollata) e un vocabolario di parole chiave. La voce è quella del telefono.
- `piano-serie.md` è l'elenco delle puntate e le regole per scriverle.

Per provarlo sul computer: `python -m http.server 8123 -d docs`, poi aprire http://localhost:8123.

Immagini, video, voci e musica sono generati con l'AI (Gemini; la musica con Higgsfield). I personaggi non esistono. I segnali stradali, i semafori e gli incroci sono disegnati nel codice; le figure del vigile e i cartelli dei limiti nelle domande sono quelli ufficiali del Ministero.
