---
name: nuova-lezione
description: Crea una nuova mini app web di studio per i ragazzi su una lezione specifica, con l'aspetto standard del progetto. Usala quando viene chiesto di creare un'app, un sito, un quiz o un ripasso su una lezione, un argomento o pagine di un libro di scuola, o di aggiornare una lezione esistente in lezioni/.
---

# Nuova lezione

Ogni lezione usa lo stesso motore (`comune/motore.js`) e lo stesso stile (`comune/stile.css`).
Per una lezione nuova si scrivono solo dati e immagini: aspetto e sezioni sono già pronti
(Studia, Mappe, Gioca, Quiz, Interrogazione, Progressi). Cambia l'aspetto solo se viene chiesto.

## Passi

1. **Materiale.** Leggi le foto o i testi forniti (le foto HEIC si convertono con
   `sips -s format jpeg -Z 2000 foto.HEIC --out <scratchpad>/pagina.jpg`).
   Se manca il materiale, chiedilo; se si può procedere con conoscenze generali, dillo.
   Chiedi la classe solo se non si capisce dal libro o dalla richiesta.
2. **Cartella.** Copia `modello/` (accanto a questo file) in `lezioni/<nome-breve>/`
   (minuscole e trattini).
3. **Contenuti** in `lezione.js` (regole sotto).
4. **Immagini** in `lezioni/<nome-breve>/immagini/` (regole sotto).
5. **Catalogo.** Aggiungi la lezione in cima a `catalogo.js`, con `classe` (numero della
   classe elementare, per esempio `1` o `3`): la pagina iniziale raggruppa per classe e,
   dentro ogni classe, per `materia` (e ha filtri per entrambe). Riusa i nomi di materia già
   presenti in `catalogo.js` (Italiano, Matematica, Geometria, Scienze, Geografia, Inglese…),
   con la stessa grafia, altrimenti nasce un gruppo doppio.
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
| `mappa` | gruppo | parole della mappa mentale scelte a mano, es. `["fenomeno", "attenzione"]` |
| `mappaConcettuale` | lezione | concetti e frecce della mappa concettuale (vedi «Mappe») |

Metti almeno due giochi. Senza `giochi` la pagina Gioca non compare (solo se viene chiesto). Una pagina `extra` si definisce dentro la cartella della lezione.

## Mappe

La pagina «🗺️ Mappe» (`comune/mappa.js`, già caricato dal modello) ha due mappe, ognuna con
i livelli Riassunto, Facile, Difficile e Muta e il pulsante Stampa.

- **Mappa mentale**: si costruisce da sola. Rami = argomenti, sotto-rami = gruppi,
  foglie = parole in `<strong>` dei fatti. Guarda le foglie: se ripetono il titolo del gruppo
  o non si capiscono da sole («un'altra», «sopra»), scegli le parole del gruppo con `mappa`.
  Toglila (non caricare `mappa.js`) nelle lezioni che sono solo elenchi da memorizzare
  (numeri, province, Stati) o vocaboli.
- **Mappa concettuale**: solo per lezioni con concetti collegati tra loro (scienze, storia,
  geometria). Si scrive a mano in `mappaConcettuale`; l'esempio è in
  `lezioni/metodo-scientifico/lezione.js`. Da 10 a 16 concetti, testi brevi; ogni freccia
  deve leggersi come una frase («I dinosauri — vissero nel — Mesozoico»). Metti almeno un
  legame trasversale tra due rami. Le parole-legame che non vengono dal libro vanno nel resoconto.
- Disposizione: `x` è il centro del riquadro in % di 860 px, `riga` vale 96 px; riquadri larghi
  140 px (`larghezza` per cambiarla). Da un riquadro escono al massimo due frecce in diagonale
  verso il basso, oppure una dritta in giù, più una a sinistra e una a destra: con più frecce le
  etichette si sovrappongono. Per 4–6 figli usa una colonna a destra o a sinistra, a 0,9 righe
  l'una dall'altra e con etichette corte. Per tornare indietro su una catena usa una freccia
  curva (quarto valore del legame, in pixel; il segno sceglie il lato).
- Prova: apri la mappa concettuale e controlla che riquadri ed etichette non si tocchino e che
  le frecce non passino sopra altri riquadri; guarda anche la versione telefono (elenco di frasi).

## Font

Tutto il sito usa Nanum Gothic, per ogni classe. Il link è già nel modello.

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
