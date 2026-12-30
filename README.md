# La strada di Sofia

Serie drama interattiva per imparare la teoria della patente B.

- `docs/` è il sito: il menu (`index.html`), una pagina per puntata (`1.html`, `2.html`), i file (`media/`) e le parti comuni: `motore.js` (gioco e disegni), `domande.js` (quiz ministeriali), `serie.css`. Ogni push su `main` lo aggiorna online.
- `piano-serie.md` è l'elenco delle puntate e le regole per scriverle.

Per provarlo sul computer: `python -m http.server 8123 -d docs`, poi aprire http://localhost:8123.

Immagini, video, voci e musica sono generati con l'AI (Gemini; la musica con Higgsfield). I personaggi non esistono. I segnali stradali e l'incrocio sono disegnati nel codice.
