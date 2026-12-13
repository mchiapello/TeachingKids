// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// La prima risposta è sempre quella giusta: il sito le mescola da solo.
// I due giochi in più («Disegni» e «Definizioni») sono in disegni.js.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });
const disegno = (file, descrizione) => ({ file: "immagini/" + file, w: 800, h: 400, descrizione,
  autore: "Disegno fatto per questa lezione", licenza: "CC0",
  licenzaUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.it" });

const LEZIONE = {
  id: "rette",
  icona: "📐",
  occhiello: "Linee dritte da scoprire",
  titolo: "Le <em>rette</em>",
  sottotitolo: "Impara le rette parallele, incidenti e perpendicolari, le semirette e i segmenti",
  tema: {
    accento: "#1f5fa8",
    testa: ["#10263f", "#1b4a75", "#2b7bb0"],
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "parallele", nome: "Rette parallele", breveNome: "Parallele", icona: "🛤️", colore: "#1f5fa8",
      breve: "mai insieme",
      riquadro: "Le rette parallele sono <strong>2 rette che non si incontrano mai</strong>.",
      immagine: "parallele",
      gruppi: [
        { titolo: "🔍 Come sono", fatti: [
          ["✌️", "Sono <strong>2 rette</strong>."],
          ["🚫", "<strong>Non si incontrano mai</strong>."],
          ["♾️", "Anche se le allunghi tanto, non si toccano."]
        ] },
        { titolo: "👀 Dove le vedi", mappa: ["binari del treno", "righe del quaderno", "scala a pioli"], fatti: [
          ["🛤️", "I binari dritti del treno."],
          ["📓", "Le righe del quaderno."],
          ["🪜", "I due lati lunghi di una scala a pioli."]
        ] }
      ],
      domandeOrali: ["Che cosa sono le rette parallele?", "Fai un esempio che vedi intorno a te."],
      parole: "rette, parallele, mai"
    },
    {
      id: "incidenti", nome: "Rette incidenti", breveNome: "Incidenti", icona: "✂️", colore: "#b3402a",
      breve: "un punto",
      riquadro: "Le rette incidenti sono <strong>2 rette che si incontrano in un punto</strong>.",
      immagine: "incidenti",
      gruppi: [
        { titolo: "🔍 Come sono", fatti: [
          ["✌️", "Sono <strong>2 rette</strong>."],
          ["📍", "<strong>Si incontrano in un punto</strong>."],
          ["🍕", "Dividono il piano in 4 parti."]
        ] },
        { titolo: "👀 Dove le vedi", mappa: ["forbici aperte", "lettera X", "strade che si incrociano"], fatti: [
          ["✂️", "Le lame di un paio di forbici aperte."],
          ["❌", "I due tratti di una lettera X."],
          ["🚦", "Due strade dritte che si incrociano."]
        ] }
      ],
      domandeOrali: ["Che cosa sono le rette incidenti?", "In quanti punti si incontrano?", "Fai un esempio che vedi intorno a te."],
      parole: "rette, incidenti, punto"
    },
    {
      id: "perpendicolari", nome: "Rette perpendicolari", breveNome: "Perpendicolari", icona: "➕", colore: "#2e7048",
      breve: "4 parti uguali",
      riquadro: "Le rette perpendicolari sono <strong>2 rette incidenti che dividono il piano in 4 parti uguali</strong>.",
      immagine: "perpendicolari",
      gruppi: [
        { titolo: "🔍 Come sono", fatti: [
          ["✌️", "Sono <strong>2 rette incidenti</strong>."],
          ["📍", "Quindi si incontrano in un punto."],
          ["🍰", "Dividono il piano in <strong>4 parti uguali</strong>."]
        ] },
        { titolo: "👀 Dove le vedi", mappa: ["segno più", "finestra a croce", "quadretti"], fatti: [
          ["➕", "I due tratti del segno più."],
          ["🪟", "Le due stecche a croce di una finestra."],
          ["📄", "Una riga e una colonna dei quadretti che si incrociano."]
        ] }
      ],
      domandeOrali: ["Che cosa sono le rette perpendicolari?", "Perché sono anche incidenti?", "Fai un esempio che vedi intorno a te."],
      parole: "perpendicolari, incidenti, 4 parti uguali"
    },
    {
      id: "semirette", nome: "Semirette", breveNome: "Semirette", icona: "🔦", colore: "#6b3fa0",
      breve: "solo l'inizio",
      riquadro: "La semiretta è <strong>una parte di retta che ha un inizio ma non ha una fine</strong>.",
      immagine: "semirette",
      gruppi: [
        { titolo: "🔍 Come è fatta", fatti: [
          ["✂️", "Un punto divide una retta in <strong>2 semirette</strong>."],
          ["📍", "Il punto da cui parte si chiama <strong>origine</strong>."],
          ["♾️", "Ha un inizio ma <strong>non ha una fine</strong>."]
        ] },
        { titolo: "👀 A che cosa somiglia", mappa: ["luce di una torcia", "raggio di sole", "puntatore laser"], fatti: [
          ["🔦", "La luce di una torcia: parte dalla torcia e va lontano."],
          ["☀️", "Un raggio di sole: parte dal Sole e va lontano."],
          ["🔴", "La luce di un puntatore laser che punta verso il cielo."]
        ] }
      ],
      domandeOrali: ["Che cos'è una semiretta?", "Come si chiama il punto da cui parte?", "Fai un esempio che ci somiglia."],
      parole: "semiretta, parte di retta, origine"
    },
    {
      id: "segmenti", nome: "Segmenti", breveNome: "Segmenti", icona: "📏", colore: "#8a5300",
      breve: "inizio e fine",
      riquadro: "Il segmento è <strong>una parte di retta compresa tra due punti</strong>.",
      immagine: "segmenti",
      gruppi: [
        { titolo: "🔍 Come è fatto", fatti: [
          ["📍", "I due punti si chiamano <strong>estremi</strong>."],
          ["🏁", "Ha <strong>un inizio e una fine</strong>."],
          ["📏", "Si può <strong>misurare</strong> con il righello."],
          ["🔤", "Si chiama con le lettere dei suoi estremi: segmento AB."]
        ] },
        { titolo: "👀 Dove li vedi", mappa: ["bordo di un libro", "lato di un quadrato", "bastoncino dritto"], fatti: [
          ["📘", "Il bordo di un libro."],
          ["🟦", "Un lato di un quadrato."],
          ["🥢", "Un bastoncino dritto."]
        ] }
      ],
      domandeOrali: ["Che cos'è un segmento?", "Come si chiamano i due punti agli estremi?", "Fai un esempio che vedi intorno a te."],
      parole: "segmento, parte di retta, estremi"
    }
  ],

  // Mappa concettuale (comune/mappa.js). Ogni freccia si legge come una frase.
  // concetti: id: [testo, x in % della larghezza, riga, colore]; il primo è il centro.
  // legami: [da, parola-legame, a] e, per una freccia curva, lo scostamento in pixel.
  mappaConcettuale: {
    larghezza: 130,
    concetti: {
      rette: ["Le rette", 50, 0, "#1f5fa8"],
      semiretta: ["semiretta", 12, 0, "#6b3fa0"],
      origine: ["origine", 12, 1.6, "#6b3fa0"],
      segmento: ["segmento", 88, 0, "#8a5300"],
      estremi: ["estremi", 88, 1.6, "#8a5300"],
      parallele: ["parallele", 31, 1.6, "#1f5fa8"],
      mai: ["non si incontrano mai", 31, 3.2, "#1f5fa8"],
      binari: ["binari del treno", 31, 4.8, "#1f5fa8"],
      incidenti: ["incidenti", 69, 1.6, "#b3402a"],
      punto: ["si incontrano in un punto", 69, 3.2, "#b3402a"],
      perpendicolari: ["perpendicolari", 69, 4.8, "#2e7048"],
      piu: ["segno più", 69, 6.4, "#2e7048"]
    },
    legami: [
      ["rette", "possono essere", "parallele"],
      ["rette", "possono essere", "incidenti"],
      ["rette", "un pezzo con un inizio ma senza fine è la", "semiretta"],
      ["semiretta", "parte da un punto detto", "origine"],
      ["rette", "un pezzo tra due punti è il", "segmento"],
      ["segmento", "finisce in due punti detti", "estremi"],
      ["parallele", "sono 2 rette che", "mai"],
      ["mai", "come i", "binari"],
      ["incidenti", "sono 2 rette che", "punto"],
      ["punto", "se formano 4 parti uguali, sono", "perpendicolari"],
      ["perpendicolari", "come nel", "piu"]
    ]
  },

  giochi: {
    coppie: { nome: "Abbina nome e definizione", elenco: [
      ["Rette parallele", "2 rette che non si incontrano mai"],
      ["Rette incidenti", "2 rette che si incontrano in un punto"],
      ["Rette perpendicolari", "2 rette incidenti che dividono il piano in 4 parti uguali"],
      ["Semiretta", "Una parte di retta che ha un inizio ma non ha una fine"],
      ["Segmento", "Una parte di retta compresa tra due punti"]
    ] }
  },

  immagini: {
    parallele: disegno("parallele.svg", "Le rette r e s sono parallele: non si incontrano mai."),
    incidenti: disegno("incidenti.svg", "Le rette r e s sono incidenti: si incontrano nel punto P."),
    perpendicolari: disegno("perpendicolari.svg", "Le rette r e s sono perpendicolari: formano 4 parti uguali."),
    semirette: disegno("semirette.svg", "Il punto O divide la retta in 2 semirette, a e b. O è la loro origine."),
    segmenti: disegno("segmenti.svg", "Il segmento AB: A e B sono i suoi estremi.")
  },

  domande: {
    parallele: [
      S("Che cosa sono le rette parallele?", ["2 rette che non si incontrano mai", "2 rette che si incontrano in un punto", "2 rette che dividono il piano in 4 parti uguali"], "Parallele vuol dire che non si incontrano mai."),
      S("Come si chiamano 2 rette che non si incontrano mai?", ["Parallele", "Incidenti", "Perpendicolari"], "Le rette incidenti e quelle perpendicolari invece si incontrano."),
      S("Quanti punti di incontro hanno due rette parallele?", ["Nessuno", "Uno", "Quattro"], "Le rette parallele non si incontrano, quindi non hanno punti in comune."),
      S("Quale di questi esempi fa pensare a due rette parallele?", ["I binari dritti del treno", "Le forbici aperte", "I due tratti del segno più"], "I binari vanno nella stessa direzione e non si toccano."),
      S("Che cosa succede se allunghi tanto due rette parallele?", ["Non si incontrano mai", "Prima o poi si incontrano", "Diventano perpendicolari"], "Anche lontanissimo, due rette parallele non si toccano."),
      S("Completa: le rette parallele sono 2 rette che non si … mai.", ["incontrano", "allungano", "vedono"], "La definizione dice: non si incontrano mai."),
      S("Quale segno è fatto con due tratti paralleli?", ["Il segno uguale =", "La lettera X", "Il segno +"], "I due trattini del segno uguale non si toccano e vanno nella stessa direzione."),
      S("Due rette sul quaderno non si incontrano, nemmeno se le allunghi. Come sono?", ["Parallele", "Incidenti", "Perpendicolari"], "Se non si incontrano mai, sono parallele."),
      V("Le rette parallele non si incontrano mai.", true, "È proprio la loro definizione."),
      V("Le rette parallele si incontrano in un punto.", false, "Quelle che si incontrano in un punto sono le rette incidenti."),
      V("Le rette parallele possono essere anche storte, cioè in obliquo.", true, "Conta solo che non si incontrino mai, in qualunque direzione vadano."),
      V("Le rette parallele dividono il piano in 4 parti uguali.", false, "Sono le rette perpendicolari a formare 4 parti uguali."),
      V("Le righe del quaderno fanno pensare a rette parallele.", true, "Le righe non si toccano mai."),
      V("Due rette parallele sono anche incidenti.", false, "Le incidenti si incontrano, le parallele mai."),
      V("Se due rette si incrociano, sono parallele.", false, "Se si incrociano si incontrano: allora sono incidenti."),
      V("Per parlare di rette parallele servono 2 rette.", true, "Una retta è parallela rispetto a un'altra retta.")
    ],
    incidenti: [
      S("Che cosa sono le rette incidenti?", ["2 rette che si incontrano in un punto", "2 rette che non si incontrano mai", "2 rette che si incontrano in due punti"], "Le rette incidenti hanno un solo punto di incontro."),
      S("Come si chiamano 2 rette che si incontrano in un punto?", ["Incidenti", "Parallele", "Curve"], "Incidenti vuol dire che si incontrano."),
      S("In quanti punti si incontrano due rette incidenti?", ["In 1 punto", "In 2 punti", "In 4 punti"], "Dopo il punto di incontro le due rette si allontanano."),
      S("In quante parti dividono il piano due rette incidenti?", ["In 4 parti", "In 2 parti", "In 6 parti"], "Incrociandosi formano sempre 4 parti. Non sempre sono tutte uguali."),
      S("Quale di questi esempi fa pensare a due rette incidenti?", ["Le forbici aperte", "I binari dritti del treno", "Le righe del quaderno"], "Le due lame si incrociano in un punto."),
      S("Quale lettera è fatta con due tratti incidenti?", ["La lettera X", "Il segno uguale =", "La lettera O"], "I due tratti della X si incontrano nel mezzo."),
      S("Completa: le rette incidenti sono 2 rette che si incontrano in un …", ["punto", "quadrato", "quaderno"], "La definizione dice: si incontrano in un punto."),
      S("Quali di queste rette NON sono incidenti?", ["Le rette parallele", "Le rette perpendicolari", "Due rette che si incrociano"], "Le parallele non si incontrano mai."),
      V("Le rette incidenti si incontrano in un punto.", true, "È proprio la loro definizione."),
      V("Le rette incidenti non si incontrano mai.", false, "Quelle che non si incontrano mai sono le parallele."),
      V("Due rette incidenti sono sempre perpendicolari.", false, "Sono perpendicolari solo se formano 4 parti uguali."),
      V("Le rette perpendicolari sono un tipo di rette incidenti.", true, "Si incontrano in un punto, quindi sono incidenti."),
      V("Due rette dritte che si incontrano possono toccarsi in due punti diversi.", false, "Due rette diverse si incontrano in un solo punto."),
      V("Due rette incidenti possono formare 4 parti non tutte uguali.", true, "Per esempio nella X ci sono parti più strette e parti più larghe."),
      V("Due strade dritte che si incrociano fanno pensare a rette incidenti.", true, "L'incrocio è il punto di incontro."),
      V("Le rette incidenti sono parallele.", false, "Le incidenti si incontrano, le parallele mai.")
    ],
    perpendicolari: [
      S("Che cosa sono le rette perpendicolari?", ["2 rette incidenti che dividono il piano in 4 parti uguali", "2 rette che non si incontrano mai", "2 rette incidenti che dividono il piano in 2 parti uguali"], "Perpendicolari vuol dire incidenti con 4 parti uguali."),
      S("Come si chiamano 2 rette incidenti che dividono il piano in 4 parti uguali?", ["Perpendicolari", "Parallele", "Curve"], "Sono rette incidenti speciali: le 4 parti sono uguali."),
      S("In quante parti uguali dividono il piano due rette perpendicolari?", ["4", "2", "3"], "Le 4 parti sono tutte grandi uguali."),
      S("In quanti punti si incontrano due rette perpendicolari?", ["In 1 punto", "In nessun punto", "In 4 punti"], "Sono incidenti, quindi si incontrano in un punto."),
      S("Quale di questi segni è fatto con due tratti perpendicolari?", ["Il segno più +", "Il segno uguale =", "Il segno meno −"], "I due tratti del + si incrociano e formano 4 parti uguali."),
      S("Completa: le rette perpendicolari sono 2 rette … che dividono il piano in 4 parti uguali.", ["incidenti", "parallele", "curve"], "Per dividere il piano in 4 parti devono incontrarsi."),
      S("Due rette si incontrano e formano 4 parti tutte uguali. Come sono?", ["Perpendicolari", "Parallele", "Staccate"], "Si incontrano e le 4 parti sono uguali: sono perpendicolari."),
      S("Che cosa rende speciali le rette perpendicolari tra le rette incidenti?", ["Le 4 parti sono uguali", "Non si incontrano mai", "Si incontrano in due punti"], "Tutte le incidenti fanno 4 parti, ma solo le perpendicolari le fanno uguali."),
      V("Le rette perpendicolari sono incidenti.", true, "Si incontrano in un punto."),
      V("Le rette perpendicolari non si incontrano mai.", false, "Quelle che non si incontrano mai sono le parallele."),
      V("Le rette perpendicolari dividono il piano in 4 parti uguali.", true, "Lo dice la definizione."),
      V("Tutte le rette incidenti dividono il piano in 4 parti uguali.", false, "Succede solo quando sono perpendicolari."),
      V("Due rette perpendicolari possono essere anche parallele.", false, "Le perpendicolari si incontrano, le parallele mai."),
      V("Se giri il foglio, due rette perpendicolari restano perpendicolari.", true, "Le 4 parti restano uguali, anche se le rette sono in obliquo."),
      V("Le rette di una X molto schiacciata sono perpendicolari.", false, "In una X schiacciata le 4 parti non sono tutte uguali."),
      V("Le stecche a croce di una finestra fanno pensare a rette perpendicolari.", true, "Si incrociano e formano 4 parti uguali.")
    ],
    semirette: [
      S("Che cos'è una semiretta?", ["Una parte di retta che ha un inizio ma non ha una fine", "Una parte di retta compresa tra due punti", "Una retta che non ha né inizio né fine"], "La semiretta parte da un punto e continua senza finire."),
      S("Come si chiama il punto da cui parte una semiretta?", ["Origine", "Estremo finale", "Centro"], "L'origine è l'inizio della semiretta."),
      S("In quante semirette un punto divide una retta?", ["In 2", "In 1", "In 4"], "Dal punto partono 2 semirette, in versi opposti."),
      S("Quanti inizi ha una semiretta?", ["Uno", "Nessuno", "Due"], "Ha un solo inizio, l'origine, e non ha una fine."),
      S("Completa: la semiretta ha un inizio ma non ha una …", ["fine", "origine", "linea"], "Dalla parte opposta all'origine continua sempre."),
      S("Quale di questi esempi fa pensare a una semiretta?", ["La luce di una torcia", "Il lato di un quadrato", "Il bordo di un libro"], "La luce parte dalla torcia e va lontano. Gli altri due hanno un inizio e una fine."),
      S("Una linea dritta parte dal punto O e continua senza finire. Che cos'è?", ["Una semiretta", "Un segmento", "Una retta"], "Ha un inizio, il punto O, ma non ha una fine."),
      S("La retta non ha né inizio né fine. E la semiretta?", ["Ha un inizio ma non ha una fine", "Ha un inizio e una fine", "Non ha né inizio né fine"], "La semiretta è una parte di retta che comincia in un punto."),
      V("La semiretta è una parte di retta.", true, "Si ottiene dividendo una retta con un punto."),
      V("La semiretta ha un inizio e una fine.", false, "Ha solo l'inizio. Inizio e fine li ha il segmento."),
      V("Il punto da cui parte la semiretta si chiama origine.", true, "L'origine è il suo punto di partenza."),
      V("Puoi misurare tutta la lunghezza di una semiretta con il righello.", false, "Non ha una fine, quindi non si può misurare tutta."),
      V("Un punto su una retta la divide in 2 semirette.", true, "Le 2 semirette hanno la stessa origine."),
      V("Sul foglio possiamo disegnare solo un pezzo di semiretta.", true, "La semiretta continua senza fine, il foglio invece finisce."),
      V("La semiretta non ha né inizio né fine.", false, "Quella senza inizio e senza fine è la retta."),
      V("Un raggio di sole fa pensare a una semiretta.", true, "Parte dal Sole e va lontano.")
    ],
    segmenti: [
      S("Che cos'è un segmento?", ["Una parte di retta compresa tra due punti", "Una parte di retta che ha un inizio ma non ha una fine", "Una retta che non ha né inizio né fine"], "Il segmento comincia in un punto e finisce in un altro."),
      S("Come si chiamano i due punti che chiudono un segmento?", ["Estremi", "Origini", "Lati"], "Gli estremi sono l'inizio e la fine del segmento."),
      S("Quanti estremi ha un segmento?", ["2", "1", "Nessuno"], "Un estremo da una parte e uno dall'altra."),
      S("Quale di queste linee si può misurare con il righello?", ["Il segmento", "La semiretta", "La retta"], "Solo il segmento ha un inizio e una fine."),
      S("Un segmento ha gli estremi A e B. Come si chiama?", ["Segmento AB", "Segmento O", "Retta r"], "Si usano le lettere dei due estremi."),
      S("Quale di questi esempi fa pensare a un segmento?", ["Il lato di un quadrato", "La luce di una torcia puntata verso il cielo", "Un raggio di sole"], "Il lato ha un inizio e una fine."),
      S("Completa: il segmento è una parte di retta compresa tra due …", ["punti", "rette", "fogli"], "I due punti sono gli estremi."),
      S("Su una retta segni i punti A e B. Come si chiama la parte tra A e B?", ["Segmento", "Semiretta", "Origine"], "È la parte di retta compresa tra due punti."),
      V("Il segmento ha un inizio e una fine.", true, "Comincia e finisce in due punti, gli estremi."),
      V("Il segmento non ha una fine.", false, "Finisce nel suo secondo estremo."),
      V("Il segmento è una parte di retta.", true, "È la parte compresa tra due punti."),
      V("I due punti agli estremi di un segmento si chiamano estremi.", true, "Per esempio A e B nel segmento AB."),
      V("Un segmento si può misurare.", true, "Basta il righello: si misura da un estremo all'altro."),
      V("Un segmento ha un solo estremo.", false, "Ne ha 2: uno all'inizio e uno alla fine."),
      V("Segmento e semiretta sono la stessa cosa.", false, "La semiretta non ha una fine, il segmento sì."),
      V("Il bordo di un libro fa pensare a un segmento.", true, "È dritto, comincia e finisce.")
    ]
  }
};
