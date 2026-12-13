// Tutti i testi della lezione sono in questo file.
// Gli esercizi in colonna (addizioni, sottrazioni, moltiplicazioni, divisioni) sono in esercizi.js.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

// Esempio in colonna per la pagina Studia.
// Ogni riga: [tipo, segno, cifre...]; tipo "rip" = riporti o prestiti (piccoli), "tot" = risultato.
// Una cifra che comincia con ~ viene barrata.
// Le cifre stanno in data-c e le disegna il CSS: così la lettura ad alta voce non le legge una a una.
const colonna = (righe) => `<table class="colonna-esempio" aria-hidden="true">${righe.map(([tipo, ...celle]) =>
  `<tr class="${tipo}">${celle.map((c) => c.startsWith("~")
    ? `<td class="barrata" data-c="${c.slice(1)}"></td>` : `<td data-c="${c}"></td>`).join("")}</tr>`).join("")}</table>`;

const LEZIONE = {
  id: "operazioni",
  icona: "🧮",
  occhiello: "Matematica · in colonna",
  titolo: "Le <em>operazioni</em>",
  sottotitolo: "Addizioni, sottrazioni e moltiplicazioni con il riporto e il prestito",
  tema: {
    accento: "#5a3db0",
    testa: ["#1c1446", "#3b2a8c", "#6a4fd0"],
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "addizione", nome: "L'addizione", breveNome: "Addizione", icona: "➕", colore: "#1f7a4d",
      breve: "il riporto",
      riquadro: `<strong>Esempio: 458 + 276 = 734</strong>
        ${colonna([
          ["rip", "", "1", "1", ""],
          ["", "", "4", "5", "8"],
          ["", "+", "2", "7", "6"],
          ["tot", "", "7", "3", "4"]
        ])}
        8 + 6 = 14: scrivo 4 e riporto 1.<br>5 + 7 + 1 = 13: scrivo 3 e riporto 1.<br>4 + 2 + 1 = 7.`,
      gruppi: [
        { titolo: "🔍 Come si fa", mappa: ["addendi", "somma (o totale)", "unità sotto unità", "si parte da destra", "l'ordine non cambia la somma"], fatti: [
          ["➕", "I numeri che sommi si chiamano <strong>addendi</strong>. Il risultato si chiama <strong>somma</strong> (o totale)."],
          ["📏", "In colonna metti <strong>unità sotto unità</strong>, decine sotto decine, centinaia sotto centinaia.", false],
          ["👉", "Parti sempre da <strong>destra</strong>, cioè dalle unità.", false],
          ["🔄", "Se cambi l'ordine degli addendi, la somma <strong>non cambia</strong>."]
        ] },
        { titolo: "🔁 Il riporto", mappa: ["10 o più", "scrivi le unità", "porti la decina", "riporto piccolo, sopra", "aggiungi il riporto"], fatti: [
          ["🔟", "Se in una colonna la somma fa <strong>10 o più</strong>, non ci sta in una sola casella."],
          ["✏️", "Scrivi solo le <strong>unità</strong> e porti la <strong>decina</strong> nella colonna a sinistra: è il <strong>riporto</strong>."],
          ["☝️", "Il riporto si scrive piccolo, <strong>sopra</strong> la colonna a sinistra.", false],
          ["➕", "Quando sommi quella colonna, <strong>aggiungi anche il riporto</strong>."],
          ["🧱", "10 unità fanno 1 decina, 10 decine fanno 1 centinaio, 10 centinaia fanno 1 migliaio.", false]
        ] }
      ],
      parole: "addendi, somma, riporto",
      domandeOrali: [
        "Come si chiamano i numeri dell'addizione e il risultato?",
        "Come metti i numeri in colonna? Da dove cominci?",
        "Che cos'è il riporto e quando serve?"
      ]
    },
    {
      id: "sottrazione", nome: "La sottrazione", breveNome: "Sottrazione", icona: "➖", colore: "#b3402a",
      breve: "il prestito",
      riquadro: `<strong>Esempio: 523 − 247 = 276</strong>
        ${colonna([
          ["rip", "", "4", "11", "13"],
          ["", "", "~5", "~2", "3"],
          ["", "−", "2", "4", "7"],
          ["tot", "", "2", "7", "6"]
        ])}
        3 − 7 non si può: il 2 presta 1 decina. 13 − 7 = 6.<br>Il 2 è diventato 1: 1 − 4 non si può. Il 5 presta. 11 − 4 = 7.<br>Il 5 è diventato 4: 4 − 2 = 2.`,
      gruppi: [
        { titolo: "🔍 Come si fa", mappa: ["minuendo", "sottraendo", "differenza (o resto)", "si parte dalle unità", "prova: differenza + sottraendo"], fatti: [
          ["➖", "Il numero da cui togli è il <strong>minuendo</strong>, quello che togli è il <strong>sottraendo</strong>, il risultato è la <strong>differenza</strong> (o resto)."],
          ["⬆️", "Il minuendo va <strong>sopra</strong>: è il numero più grande."],
          ["👉", "Anche qui parti dalle <strong>unità</strong>, a destra.", false],
          ["✅", "Per fare la <strong>prova</strong> sommi la differenza e il sottraendo: devi ritrovare il minuendo."]
        ] },
        { titolo: "🔁 Il prestito (o cambio)", mappa: ["cifra sopra più piccola", "prestito di 1 decina", "chi presta: − 1", "chi riceve: + 10", "lo 0 diventa 9"], fatti: [
          ["🤔", "A volte la cifra di sopra è <strong>più piccola</strong> di quella di sotto: 3 − 7 non si può fare."],
          ["🤝", "Allora chiedi in <strong>prestito</strong> 1 decina alla cifra vicina, a sinistra."],
          ["✂️", "La cifra che presta <strong>diminuisce di 1</strong>: barrala e scrivi sopra il numero nuovo."],
          ["🔟", "La cifra che riceve <strong>aumenta di 10</strong>: 3 diventa 13, e 13 − 7 = 6."],
          ["0️⃣", "Se la cifra vicina è <strong>0</strong>, il prestito si chiede ancora più a sinistra, e lo 0 diventa <strong>9</strong>."]
        ] }
      ],
      parole: "minuendo, sottraendo, differenza, prestito",
      domandeOrali: [
        "Come si chiamano i numeri della sottrazione e il risultato?",
        "Che cosa fai se la cifra di sopra è più piccola di quella di sotto?",
        "Come fai la prova della sottrazione?"
      ]
    },
    {
      id: "moltiplicazione", nome: "La moltiplicazione", breveNome: "Moltiplicazione", icona: "✖️", colore: "#1f5fa8",
      breve: "per 1 e 2 cifre",
      riquadro: `<strong>Esempio: 187 × 4 = 748</strong>
        ${colonna([
          ["rip", "", "3", "2", ""],
          ["", "", "1", "8", "7"],
          ["", "×", "", "", "4"],
          ["tot", "", "7", "4", "8"]
        ])}
        7 × 4 = 28: scrivo 8 e riporto 2.<br>8 × 4 = 32, più 2 fa 34: scrivo 4 e riporto 3.<br>1 × 4 = 4, più 3 fa 7.`,
      gruppi: [
        { titolo: "🔍 Come si fa", mappa: ["fattori", "prodotto", "sommare tante volte", "tabelline", "l'ordine non cambia il prodotto"], fatti: [
          ["✖️", "I numeri che moltiplichi si chiamano <strong>fattori</strong>. Il risultato si chiama <strong>prodotto</strong>."],
          ["🔁", "Moltiplicare vuol dire <strong>sommare tante volte</strong> lo stesso numero: 4 × 3 = 4 + 4 + 4."],
          ["📒", "Per fare le moltiplicazioni in colonna servono le <strong>tabelline</strong>."],
          ["👉", "Moltiplichi la cifra di sotto per <strong>ogni cifra</strong> di sopra, partendo dalle unità."],
          ["🔄", "Se cambi l'ordine dei fattori, il prodotto <strong>non cambia</strong>."]
        ] },
        { titolo: "🔁 Il riporto nella moltiplicazione", mappa: ["scrivi le unità, riporti le decine", "prima moltiplichi, poi aggiungi", "2 cifre sotto: due righe", "trattino sotto le unità", "sommi le righe"], fatti: [
          ["✏️", "Se il prodotto fa 10 o più, scrivi le <strong>unità</strong> e riporti le <strong>decine</strong>: 7 × 4 = 28, scrivi 8 e riporti 2."],
          ["🔢", "Il riporto può essere <strong>più di 1</strong>: 2, 3, fino a 8."],
          ["⚠️", "Prima <strong>moltiplichi</strong>, poi <strong>aggiungi</strong> il riporto: 8 × 4 = 32, più 2 fa 34."],
          ["2️⃣", "Con 2 cifre sotto fai <strong>due righe</strong>. Nella seconda metti prima un <strong>trattino</strong> (o uno 0) sotto le unità."],
          ["🟰", "Alla fine <strong>sommi</strong> le due righe."]
        ] }
      ],
      parole: "fattori, prodotto, riporto, tabelline",
      domandeOrali: [
        "Come si chiamano i numeri della moltiplicazione e il risultato?",
        "Come fai una moltiplicazione in colonna? Quando c'è il riporto?",
        "Che cosa cambia se sotto ci sono 2 cifre?"
      ]
    }
  ],

  giochi: {
    quale: { nome: "Di quale operazione si parla?" },
    coppie: { nome: "Abbina la parola al significato", elenco: [
      ["Addendi", "I numeri che sommi"],
      ["Somma", "Il risultato dell'addizione"],
      ["Minuendo", "Il numero da cui togli"],
      ["Sottraendo", "Il numero che togli"],
      ["Differenza", "Il risultato della sottrazione"],
      ["Fattori", "I numeri che moltiplichi"],
      ["Prodotto", "Il risultato della moltiplicazione"],
      ["Riporto", "La decina che porti nella colonna a sinistra"],
      ["Prestito", "La decina che chiedi alla cifra vicina"]
    ] }
  },

  immagini: {},

  domande: {
    addizione: [
      S("Quanto fa 458 + 276?", ["734", "634", "724"], "8 + 6 = 14: scrivi 4 e riporti 1. 5 + 7 + 1 = 13: scrivi 3 e riporti 1. 4 + 2 + 1 = 7. La somma è 734."),
      S("Come si chiamano i numeri che si sommano in un'addizione?", ["Addendi", "Fattori", "Sottraendi"], "Si chiamano addendi. I fattori, invece, sono i numeri della moltiplicazione."),
      S("Come si chiama il risultato dell'addizione?", ["Somma", "Prodotto", "Differenza"], "Il risultato dell'addizione è la somma, che si chiama anche totale."),
      S("Nella colonna delle unità fai 7 + 5 = 12. Che cosa scrivi sotto la linea?", ["2, e riporti 1", "12", "1, e riporti 2"], "In ogni casella ci sta una sola cifra: scrivi le unità, cioè 2. La decina è il riporto per la colonna delle decine."),
      S("In un'addizione in colonna, da quale colonna si comincia?", ["Dalle unità, a destra", "Dalle centinaia, a sinistra", "Da quella che preferisci"], "Si parte dalle unità: così i riporti vanno nella colonna che viene dopo."),
      S("Quanto fa 1365 + 2478?", ["3843", "3733", "3833"], "5 + 8 = 13: scrivi 3, riporti 1. 6 + 7 + 1 = 14: scrivi 4, riporti 1. 3 + 4 + 1 = 8. 1 + 2 = 3. La somma è 3843."),
      S("Quanto fa 645 + 278?", ["923", "813", "913"], "5 + 8 = 13: scrivi 3, riporti 1. 4 + 7 + 1 = 12: scrivi 2, riporti 1. 6 + 2 + 1 = 9. La somma è 923."),
      S("Nella colonna delle decine hai 6 + 5 e un riporto di 1. Quanto fa?", ["12", "11", "13"], "6 + 5 = 11, più il riporto 1 fa 12: scrivi 2 e riporti 1 alle centinaia."),
      S("In un'addizione, dove si scrive il riporto?", ["Piccolo, sopra la colonna a sinistra", "Sotto il risultato", "Accanto al segno +"], "Il riporto si scrive piccolo sopra la colonna a sinistra, così ti ricordi di aggiungerlo."),
      S("Quante unità servono per fare 1 decina?", ["10", "100", "1"], "10 unità fanno 1 decina. Per questo, quando una colonna arriva a 10, c'è il riporto."),
      S("Quanto fa 2789 + 1546?", ["4335", "4235", "3335"], "9 + 6 = 15, 8 + 4 + 1 = 13, 7 + 5 + 1 = 13, 2 + 1 + 1 = 4. Ci sono tre riporti e la somma è 4335."),
      S("Un album ha 375 figurine. Ne aggiungi 148. Quante figurine ci sono ora?", ["523", "413", "513"], "375 + 148: 5 + 8 = 13, 7 + 4 + 1 = 12, 3 + 1 + 1 = 5. Ci sono 523 figurine."),
      V("In un'addizione, se cambi l'ordine degli addendi la somma cambia.", false, "La somma non cambia: 458 + 276 e 276 + 458 fanno sempre 734."),
      V("Il riporto serve quando la somma di una colonna fa 10 o più.", true, "Se una colonna fa 10 o più, scrivi le unità e porti 1 decina nella colonna a sinistra."),
      V("456 + 300 fa 756.", true, "6 + 0 = 6, 5 + 0 = 5, 4 + 3 = 7. Qui non c'è nessun riporto."),
      V("Quando hai un riporto, nella colonna dopo devi aggiungerlo alla somma.", true, "Il riporto va sempre aggiunto: è una decina (o un centinaio) che hai portato lì."),
      V("628 + 197 fa 715.", false, "Fa 825: 8 + 7 = 15, 2 + 9 + 1 = 12, 6 + 1 + 1 = 8. Non dimenticare i riporti!"),
      V("Nell'addizione in colonna si mettono le unità sotto le centinaia.", false, "Si mettono unità sotto unità, decine sotto decine e centinaia sotto centinaia.")
    ],
    sottrazione: [
      S("Quanto fa 523 − 247?", ["276", "324", "286"], "13 − 7 = 6, poi 11 − 4 = 7, poi 4 − 2 = 2. La differenza è 276."),
      S("Come si chiama il numero da cui togli, in una sottrazione?", ["Minuendo", "Sottraendo", "Addendo"], "Il minuendo è il numero di sopra, quello da cui togli."),
      S("Come si chiama il risultato della sottrazione?", ["Differenza", "Somma", "Prodotto"], "Il risultato della sottrazione è la differenza, che si chiama anche resto."),
      S("Come si chiama il numero che togli, in una sottrazione?", ["Sottraendo", "Minuendo", "Fattore"], "Il sottraendo è il numero che togli: si scrive sotto il minuendo."),
      S("Nella colonna delle unità devi fare 4 − 9. Che cosa fai?", ["Chiedi in prestito 1 decina alla cifra a sinistra", "Fai 9 − 4", "Scrivi 0 e vai avanti"], "4 − 9 non si può: chiedi in prestito 1 decina. Il 4 diventa 14, e 14 − 9 = 5."),
      S("In una sottrazione, dopo il prestito la cifra 4 delle unità diventa…", ["14", "5", "40"], "Riceve 1 decina, cioè 10 unità: 4 + 10 = 14."),
      S("Nella sottrazione, che cosa succede alla cifra che presta 1 decina?", ["Diminuisce di 1", "Aumenta di 10", "Resta uguale"], "Ha dato via 1 decina, quindi diminuisce di 1: barrala e scrivi sopra il numero nuovo."),
      S("Quanto fa 842 − 365?", ["477", "523", "487"], "12 − 5 = 7, poi 13 − 6 = 7, poi 7 − 3 = 4. La differenza è 477."),
      S("Quanto fa 3254 − 1728?", ["1526", "2534", "1536"], "14 − 8 = 6, 4 − 2 = 2, 12 − 7 = 5, 2 − 1 = 1. La differenza è 1526."),
      S("Come fai la prova della sottrazione?", ["Sommi la differenza e il sottraendo", "Sommi il minuendo e il sottraendo", "Rifai la stessa sottrazione"], "Se 523 − 247 = 276, allora 276 + 247 deve fare 523."),
      S("Quanto fa 604 − 258?", ["346", "454", "356"], "4 − 8 non si può e lo 0 non può prestare: il 6 presta, lo 0 diventa 9 e il 4 diventa 14. 14 − 8 = 6, 9 − 5 = 4, 5 − 2 = 3."),
      S("Hai 1250 punti e ne spendi 475. Quanti punti ti restano?", ["775", "825", "785"], "1250 − 475: 10 − 5 = 5, 14 − 7 = 7, 11 − 4 = 7. Ti restano 775 punti."),
      V("Nelle sottrazioni che fai a scuola, il minuendo non può essere più piccolo del sottraendo.", true, "Non puoi togliere più di quello che hai: il minuendo è il numero più grande."),
      V("Se la cifra di sopra è più piccola, puoi fare la sottrazione al contrario: 7 − 3 invece di 3 − 7.", false, "Non si gira mai! Chiedi in prestito 1 decina: 3 diventa 13, e 13 − 7 = 6."),
      V("731 − 215 fa 516.", true, "11 − 5 = 6, 2 − 1 = 1, 7 − 2 = 5. La differenza è 516."),
      V("Nella sottrazione, se la cifra vicina è 0, il prestito si chiede alla cifra ancora più a sinistra.", true, "Lo 0 non ha niente da prestare: chiede alla cifra dopo, diventa 10, presta 1 e resta 9."),
      V("La sottrazione è l'operazione che serve per aggiungere.", false, "La sottrazione serve per togliere, o per trovare quanto manca. Per aggiungere c'è l'addizione."),
      V("482 − 157 fa 335.", false, "Fa 325: 12 − 7 = 5, poi l'8 è diventato 7 e 7 − 5 = 2, poi 4 − 1 = 3.")
    ],
    moltiplicazione: [
      S("Quanto fa 187 × 4?", ["748", "428", "738"], "7 × 4 = 28: scrivi 8, riporti 2. 8 × 4 = 32, più 2 fa 34: scrivi 4, riporti 3. 1 × 4 = 4, più 3 fa 7."),
      S("Come si chiamano i numeri che si moltiplicano?", ["Fattori", "Addendi", "Minuendi"], "I numeri della moltiplicazione si chiamano fattori."),
      S("Come si chiama il risultato della moltiplicazione?", ["Prodotto", "Somma", "Differenza"], "Il risultato della moltiplicazione è il prodotto."),
      S("In una moltiplicazione fai 6 × 4 = 24 nella colonna delle unità. Che cosa scrivi?", ["4, e riporti 2", "24", "2, e riporti 4"], "Scrivi le unità, cioè 4, e riporti le 2 decine nella colonna a sinistra."),
      S("In una moltiplicazione hai un riporto di 3. Nella colonna dopo fai 5 × 6. Quanto ottieni?", ["33", "48", "30"], "Prima moltiplichi: 5 × 6 = 30. Poi aggiungi il riporto: 30 + 3 = 33."),
      S("Quanto fa 253 × 3?", ["759", "659", "769"], "3 × 3 = 9. 5 × 3 = 15: scrivi 5, riporti 1. 2 × 3 = 6, più 1 fa 7. Il prodotto è 759."),
      S("Quanto fa 1245 × 3?", ["3735", "3625", "3745"], "5 × 3 = 15, 4 × 3 + 1 = 13, 2 × 3 + 1 = 7, 1 × 3 = 3. Il prodotto è 3735."),
      S("Quanto fa 48 × 23?", ["1104", "240", "1014"], "48 × 3 = 144. 48 × 2 = 96, scritto con il trattino diventa 960. 144 + 960 = 1104."),
      S("Nella moltiplicazione con 2 cifre sotto, che cosa metti all'inizio della seconda riga?", ["Un trattino (o uno 0) sotto le unità", "Il riporto", "Il segno +"], "La seconda riga moltiplica per le decine, quindi parte dalla colonna delle decine."),
      S("Quale addizione dà lo stesso risultato di 125 × 3?", ["125 + 125 + 125", "125 + 3", "3 + 3 + 3"], "Moltiplicare per 3 vuol dire sommare 3 volte lo stesso numero."),
      S("Una scatola ha 144 pastelli. Quanti pastelli ci sono in 5 scatole?", ["720", "500", "620"], "144 × 5: 4 × 5 = 20, scrivi 0 e riporti 2. 4 × 5 + 2 = 22, scrivi 2 e riporti 2. 1 × 5 + 2 = 7."),
      S("Che cosa serve sapere bene per fare le moltiplicazioni in colonna?", ["Le tabelline", "L'alfabeto", "Le ore"], "In ogni colonna fai una tabellina: più le sai, più vai veloce."),
      V("Se cambi l'ordine dei fattori, il prodotto non cambia.", true, "4 × 3 e 3 × 4 fanno sempre 12."),
      V("Nella moltiplicazione prima aggiungi il riporto e poi moltiplichi.", false, "È il contrario: prima moltiplichi, poi aggiungi il riporto."),
      V("Nella moltiplicazione il riporto può essere più grande di 1.", true, "Per esempio 9 × 9 = 81: scrivi 1 e riporti 8."),
      V("326 × 2 fa 652.", true, "6 × 2 = 12: scrivi 2, riporti 1. 2 × 2 + 1 = 5. 3 × 2 = 6. Il prodotto è 652."),
      V("214 × 4 fa 846.", false, "Fa 856: 4 × 4 = 16, scrivi 6 e riporti 1. 1 × 4 + 1 = 5. 2 × 4 = 8."),
      V("Moltiplicare un numero per 1 lo cambia sempre.", false, "Un numero moltiplicato per 1 resta uguale: 347 × 1 = 347.")
    ]
  }
};
