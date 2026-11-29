---
name: nuova-lezione
description: Crea una nuova mini app web di studio per i ragazzi su una lezione specifica, con l'aspetto standard del progetto. Usala quando viene chiesto di creare un'app, un sito, un quiz o un ripasso su una lezione, un argomento o pagine di un libro di scuola, o di aggiornare una lezione esistente in lezioni/.
---

# Nuova lezione

Ogni lezione usa lo stesso motore (`comune/motore.js`) e lo stesso stile (`comune/stile.css`).
Per una lezione nuova si scrivono solo dati e immagini: aspetto e sezioni sono già pronti
(Studia, Gioca, Quiz, Interrogazione, Progressi). Cambia l'aspetto solo se viene chiesto.

## Passi

1. **Materiale.** Leggi le foto o i testi forniti (le foto HEIC si convertono con
   `sips -s format jpeg -Z 2000 foto.HEIC --out <scratchpad>/pagina.jpg`).
   Se manca il materiale, chiedilo; se si può procedere con conoscenze generali, dillo.
   Chiedi la classe solo se non si capisce dal libro o dalla richiesta.
2. **Cartella.** Copia `modello/` (accanto a questo file) in `lezioni/<nome-breve>/`
   (minuscole e trattini).
   In `index.html` imposta `data-classe` e il link del font della classe (vedi «Font»).
3. **Contenuti** in `lezione.js` (regole sotto).
4. **Immagini** in `lezioni/<nome-breve>/immagini/` (regole sotto).
5. **Catalogo.** Aggiungi la lezione in cima a `catalogo.js`, con `classe` (numero della
   classe elementare, per esempio `1` o `3`): la pagina iniziale raggruppa per classe.
   Compila anche `come`: da 3 a 7 frasi brevi, rivolte ai ragazzi, che spiegano le sezioni
   dell'app (mostrate sotto «Come funziona»). Aggiornale quando l'app cambia.
6. **Controllo.** `node .claude/skills/nuova-lezione/controlla.js lezioni/<nome-breve>`
   deve dare 0 errori.
7. **Prova.** Apri la pagina nel browser (va bene anche un browser senza finestra) e guarda
   almeno Studia e Quiz, sia largo sia stretto come un telefono.
8. **Resoconto.** Elenca che cosa hai aggiunto rispetto al libro e che cosa conviene
   far ricontrollare a un adulto. Pubblica (commit e push) solo se viene chiesto.

## Contenuti

- Italiano semplice, frasi brevi, una sola idea per frase. Dai del «tu».
- Segui il libro: stessi termini, stessi numeri, stesse parole evidenziate
  (usa `<strong>`). Le aggiunte che non vengono dal libro vanno segnalate nel resoconto.
- Da 2 a 6 argomenti, ognuno con un colore diverso, scuro abbastanza da reggere il testo bianco.
- Da 3 a 6 fatti per gruppo, ognuno con un'emoji pertinente. Uno o due gruppi per argomento.
- Almeno 15 domande per argomento (meno solo se il materiale è davvero poco: non ripetere
  la stessa domanda con altre parole). Circa 3 su 4 a scelta multipla, il resto vero/falso,
  con veri e falsi bilanciati.
- Ogni domanda deve capirsi da sola, perché il quiz completo mescola gli argomenti.
- Una sola risposta giusta, per prima. Le sbagliate devono essere chiaramente sbagliate
  ma plausibili, di lunghezza simile alla giusta.
- La spiegazione insegna qualcosa anche a chi ha risposto bene.

## Formato di `lezione.js`

L'esempio completo è `modello/lezione.js`. Campi facoltativi:

| Campo | Dove | A cosa serve |
|---|---|---|
| `breve`, `breveNome`, `altroNome` | argomento | testi nel pulsante di scelta e sotto il titolo |
| `riquadro` | argomento | riquadro in evidenza (date, altitudine, formula) |
| `immagine` | argomento | chiave in `immagini` |
| `domandeOrali` | argomento | tracce dell'interrogazione (altrimenti i titoli dei gruppi) |
| terzo valore `false` | fatto | esclude il fatto dal gioco «quale»: usalo se vale per più argomenti o nomina il proprio argomento |
| `giochi.ordine` | lezione | solo se gli argomenti hanno una successione; vanno elencati in quell'ordine |
| `giochi.quale` | lezione | almeno 2 argomenti |
| `giochi.coppie` | lezione | parola e significato, animale e ambiente…; ne escono 6 a caso |
| `extra` | lezione | pagine in più: `[{id, nome, icona, mostra(contenitore, {mostra, bottone, mescola, leggi})}]` |
| `lingua` | lezione | voce della lettura, es. `en-GB` |

Metti almeno due giochi. Una pagina `extra` si definisce dentro la cartella della lezione.

## Font

| Dove | `data-classe` | Famiglia da Google Fonts (`https://fonts.googleapis.com/css2?family=…&display=swap`) |
|---|---|---|
| 1ª elementare | `1` | `Cinzel:wght@400..900` |
| 3ª elementare | `3` (già nel modello) | `Playwrite+FR+Trad:wght@100..400` |
| pagina iniziale | nessuno | `Nanum+Gothic:wght@400;700;800` |

Per un'altra classe chiedi quale font usare.

## Immagini

Il sito è pubblico su GitHub Pages.

- **Non pubblicare** foto delle pagine o figure ritagliate dal libro (sono protette dal diritto
  d'autore) né foto o nomi dei ragazzi. Le foto del libro servono solo come fonte e restano
  fuori da `lezioni/`.
- Usa immagini libere (Wikimedia Commons: pubblico dominio, CC0, CC BY, CC BY-SA),
  larghe al massimo 1280 pixel, con autore, licenza e pagina di origine presi dalla pagina
  del file. Non inventare crediti.
- Guarda ogni immagine scaricata e controlla che mostri davvero quello che dice la descrizione.
- Se non ne trovi di adatte, lascia le sole emoji e dillo.

## Modifiche al motore o allo stile

I file in `comune/` valgono per tutte le lezioni. Per una richiesta che riguarda una sola
lezione usa `extra`, oppure uno `stile.css` nella sua cartella caricato dopo quello comune.
Modifica `comune/` solo se il cambiamento deve valere ovunque, poi riprova le altre lezioni.
