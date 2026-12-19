# Pizza & Fichi — sito

Pizzeria romana, Via Alenda 26, 00133 Roma. Tel 06 202 0627. Mar–Dom 19:30–23:00, lunedì chiuso.

## Sviluppo
```bash
npm install --ignore-scripts
npm run dev      # sviluppo
npm run build    # produce dist/; copiarla in docs/ per GitHub Pages
```
Stack: Vite + React, GSAP ScrollTrigger + Lenis (versioni fissate in package.json). Base `./`, funziona da sottocartella.

## Direzione
Romana, calda, da forno a legna e fico: crema, viola fico profondo, rosso mattone. Fraunces + Archivo. Foto reali del locale in 3/2, testo scarno, niente prezzi (nessun listino verificabile per questa sede: vedi ../RESEARCH.md). Movimento: titolo che sale riga per riga, parallasse sulla foto principale, reveal a maschera, marquee dei piatti, stato aperto/chiuso in diretta (Europe/Rome), menù a schede, modulo prenotazione con anteprima del messaggio, errori che spiegano la correzione e stato di conferma. Il numero è un fisso: la prenotazione si conferma al telefono, il modulo prepara solo il messaggio da copiare/leggere. `prefers-reduced-motion` rispettato.

## Perché comprarlo (per Marco)
1.400+ recensioni Google, sala piena, tavolate, spesa 20–30 €, presenza online solo Facebook. Il sito porta prenotazioni, menù leggibile e visibilità su Google. Acquirente plausibile sopra i 1.000 €.

## Da confermare con il proprietario prima del lancio
Prezzi del menù, orari (una directory indica apertura 15:30), WhatsApp/email, allergeni, asporto, dati legali per la privacy. Analytics non installata: nessun ID inventato, aggiungerla solo su richiesta del proprietario. Sitemap/robots usano percorsi relativi: aggiornarli con il dominio definitivo.
