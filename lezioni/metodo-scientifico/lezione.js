// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// La prima risposta è sempre quella giusta: il sito le mescola da solo.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

const LEZIONE = {
  id: "metodo-scientifico",
  icona: "🧪",
  occhiello: "Osserva, prova, scopri",
  titolo: "Il metodo <em>scientifico</em>",
  sottotitolo: "Impara le 6 fasi del metodo sperimentale e conosci Galileo Galilei, il padre della scienza moderna",
  tema: {
    accento: "#2b4c9a",
    testa: ["#101b3d", "#22397a", "#3c66b8"],
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "metodo", nome: "Che cos'è il metodo scientifico", breveNome: "Il metodo", icona: "🔬", colore: "#2b4c9a",
      breve: "che cos'è",
      riquadro: "Il <strong>metodo scientifico</strong> è il metodo con cui gli scienziati raggiungono le <strong>conoscenze</strong>.",
      gruppi: [
        { titolo: "🔍 Che cos'è", fatti: [
          ["🧠", "Il <strong>metodo scientifico</strong> è il metodo con cui gli scienziati raggiungono le <strong>conoscenze</strong>.", false],
          ["🪜", "Si chiama anche <strong>metodo sperimentale</strong>, perché si basa sugli <strong>esperimenti</strong>."],
          ["6️⃣", "È fatto di <strong>6 fasi</strong>, una dopo l'altra, sempre nello stesso ordine."],
          ["➡️", "Parte da un <strong>fenomeno</strong> osservato e arriva alla sua <strong>spiegazione</strong>."],
          ["🇮🇹", "Fu introdotto da uno scienziato italiano: <strong>Galileo Galilei</strong>.", false],
          ["🌍", "Ancora oggi gli scienziati di tutto il mondo lo usano. Anche tu puoi usarlo a scuola!"]
        ] }
      ],
      domandeOrali: ["Che cos'è il metodo scientifico?", "Perché si chiama anche metodo sperimentale?", "Quante sono le fasi del metodo scientifico?", "Chi introdusse il metodo scientifico?"],
      parole: "metodo scientifico, metodo sperimentale, conoscenze, fenomeno, spiegazione"
    },
    {
      id: "indagine", nome: "Osservare, chiedersi, sperimentare", breveNome: "Fasi 1, 2 e 3", icona: "👀", colore: "#7a3b96",
      breve: "osservare e provare",
      riquadro: "<strong>1.</strong> Osserva un fenomeno · <strong>2.</strong> Si pone delle domande e fa delle ipotesi · <strong>3.</strong> Esegue degli esperimenti",
      gruppi: [
        { titolo: "👀 1. Osserva un fenomeno", mappa: ["fenomeno", "attenzione", "sensi e strumenti"], fatti: [
          ["👀", "Lo scienziato <strong>osserva un fenomeno</strong>: un fatto che accade e che si può vedere."],
          ["🔎", "Osservare vuol dire guardare con <strong>attenzione</strong>, usando i sensi e gli strumenti."]
        ] },
        { titolo: "❓ 2. Domande e ipotesi", mappa: ["perché? come?", "possibile risposta"], fatti: [
          ["❓", "Lo scienziato <strong>si pone delle domande</strong>: perché succede? Come succede?"],
          ["💭", "Poi fa delle <strong>ipotesi</strong>: una possibile risposta, che ancora non sa se è giusta."]
        ] },
        { titolo: "🧪 3. Esegue degli esperimenti", mappa: ["controllare l'ipotesi", "si ripete più volte"], fatti: [
          ["🧪", "Lo scienziato <strong>esegue degli esperimenti</strong> per controllare se l'ipotesi è giusta."],
          ["🔁", "Un esperimento si <strong>ripete</strong> più volte, per essere sicuri del risultato."]
        ] }
      ],
      domandeOrali: ["Qual è la prima fase del metodo scientifico?", "Che cosa vuol dire osservare?", "Che cos'è un'ipotesi?", "A che cosa servono gli esperimenti?"],
      parole: "osservare, fenomeno, domande, ipotesi, esperimento"
    },
    {
      id: "scoperta", nome: "Dati, spiegazione e comunicazione", breveNome: "Fasi 4, 5 e 6", icona: "💡", colore: "#1f7a4d",
      breve: "scoprire e raccontare",
      riquadro: "<strong>4.</strong> Raccoglie e registra i dati · <strong>5.</strong> Scopre la spiegazione del fenomeno · <strong>6.</strong> Comunica la scoperta agli altri scienziati",
      gruppi: [
        { titolo: "📝 4. Raccoglie e registra i dati", mappa: ["misure e osservazioni", "tabelle e grafici"], fatti: [
          ["📏", "Durante l'esperimento lo scienziato <strong>raccoglie i dati</strong>: misure e osservazioni."],
          ["📝", "Poi li <strong>registra</strong>: li scrive in tabelle, grafici o sul quaderno, per non dimenticarli."]
        ] },
        { titolo: "💡 5. Scopre la spiegazione", mappa: ["studia i dati", "ipotesi sbagliata? un'altra!"], fatti: [
          ["💡", "Studiando i dati, lo scienziato <strong>scopre la spiegazione</strong> del fenomeno."],
          ["↩️", "Se i dati dicono che l'ipotesi era sbagliata, ne fa <strong>un'altra</strong> e riprova."]
        ] },
        { titolo: "📣 6. Comunica la scoperta", mappa: ["agli altri scienziati", "ripetere e controllare"], fatti: [
          ["📣", "Lo scienziato <strong>comunica la scoperta</strong> agli altri scienziati."],
          ["🤝", "Così gli altri possono <strong>ripetere</strong> l'esperimento e controllare che sia giusto."]
        ] }
      ],
      domandeOrali: ["Che cosa sono i dati?", "Perché lo scienziato registra i dati?", "Che cosa succede se l'ipotesi è sbagliata?", "Perché lo scienziato comunica la scoperta?"],
      parole: "dati, registrare, spiegazione, scoperta, comunicare"
    },
    {
      id: "galileo", nome: "Galileo Galilei", icona: "🔭", colore: "#8a4b12",
      breve: "il padre della scienza",
      altroNome: "il padre della scienza moderna",
      riquadro: "<strong>Galileo Galilei</strong>, scienziato italiano, è considerato il <strong>padre della scienza moderna</strong>.",
      immagine: "galileo",
      gruppi: [
        { titolo: "🧑‍🔬 Chi era", fatti: [
          ["🇮🇹", "Galileo Galilei era uno <strong>scienziato italiano</strong>. Nacque a <strong>Pisa</strong> nel 1564."],
          ["👑", "È considerato il <strong>padre della scienza moderna</strong>."],
          ["🧪", "Fu lui a introdurre il <strong>metodo scientifico</strong>.", false]
        ] },
        { titolo: "🔭 Che cosa dobbiamo a lui", fatti: [
          ["🔭", "<strong>Perfezionò il cannocchiale</strong> e capì come usarlo per <strong>osservare il cielo</strong>."],
          ["🌙", "Con il cannocchiale vide le <strong>montagne della Luna</strong> e quattro <strong>lune di Giove</strong>."],
          ["📐", "A lui dobbiamo l'invenzione del <strong>compasso</strong>."]
        ] }
      ],
      domandeOrali: ["Chi era Galileo Galilei?", "Perché è chiamato il padre della scienza moderna?", "Che cosa fece con il cannocchiale?", "Quale strumento inventò?"],
      parole: "Galileo Galilei, scienza moderna, cannocchiale, cielo, compasso"
    }
  ],

  // Mappa concettuale (comune/mappa.js). Ogni freccia si legge come una frase.
  // concetti: id: [testo, x in % della larghezza, riga, colore]; il primo è il centro.
  // legami: [da, parola-legame, a] e, per una freccia curva, lo scostamento in pixel.
  mappaConcettuale: {
    concetti: {
      metodo: ["Il metodo scientifico", 50, 0, "#2b4c9a"],
      conoscenze: ["conoscenze", 88, 0, "#2b4c9a"],
      sperimentale: ["metodo sperimentale", 80, 2.6, "#2b4c9a"],
      scienza: ["scienza moderna", 18, 0, "#8a4b12"],
      galileo: ["Galileo Galilei", 18, 1.3, "#8a4b12"],
      compasso: ["compasso", 9, 2.6, "#8a4b12"],
      cannocchiale: ["cannocchiale", 28, 2.6, "#8a4b12"],
      cielo: ["montagne della Luna e lune di Giove", 9, 3.9, "#8a4b12"],
      fenomeno: ["fenomeno", 50, 1.3, "#7a3b96"],
      ipotesi: ["domande e ipotesi", 50, 2.6, "#7a3b96"],
      esperimenti: ["esperimenti", 50, 3.9, "#7a3b96"],
      dati: ["dati", 50, 5.2, "#1f7a4d"],
      tabelle: ["tabelle e grafici", 80, 5.2, "#1f7a4d"],
      spiegazione: ["spiegazione", 50, 6.5, "#1f7a4d"],
      scienziati: ["altri scienziati", 50, 7.8, "#1f7a4d"]
    },
    legami: [
      ["metodo", "fu introdotto da", "galileo"],
      ["metodo", "serve a raggiungere le", "conoscenze"],
      ["metodo", "si chiama anche", "sperimentale"],
      ["metodo", "parte da un", "fenomeno"],
      ["galileo", "è il padre della", "scienza"],
      ["galileo", "inventò il", "compasso"],
      ["galileo", "perfezionò il", "cannocchiale"],
      ["cannocchiale", "con cui osservò le", "cielo"],
      ["fenomeno", "fa nascere", "ipotesi"],
      ["ipotesi", "si controllano con gli", "esperimenti"],
      ["sperimentale", "perché si basa sugli", "esperimenti"],
      ["esperimenti", "danno i", "dati"],
      ["dati", "si registrano in", "tabelle"],
      ["dati", "portano alla", "spiegazione"],
      ["spiegazione", "si comunica agli", "scienziati"],
      ["spiegazione", "se l'ipotesi è sbagliata, si torna alle", "ipotesi", -300]
    ]
  },

  giochi: {
    quale: { nome: "Di che cosa si parla?" },
    coppie: { nome: "Abbina", elenco: [
      ["Fenomeno", "un fatto che accade e si può osservare"],
      ["Osservare", "guardare con attenzione"],
      ["Ipotesi", "una possibile risposta alla domanda"],
      ["Esperimento", "una prova per controllare l'ipotesi"],
      ["Dati", "misure e osservazioni raccolte"],
      ["Spiegazione", "il perché di un fenomeno"],
      ["Comunicare", "far conoscere la scoperta agli altri"],
      ["Cannocchiale", "lo strumento di Galileo per osservare il cielo"],
      ["Compasso", "lo strumento inventato da Galileo"],
      ["Galileo Galilei", "il padre della scienza moderna"]
    ] }
  },

  immagini: {
    galileo: { file: "immagini/galileo.jpg", w: 960, h: 1136,
      descrizione: "Ritratto di Galileo Galilei, dipinto nel 1635 circa. Oggi è agli Uffizi di Firenze.",
      autore: "Justus Sustermans", licenza: "Pubblico dominio",
      pagina: "https://commons.wikimedia.org/wiki/File:Justus_Sustermans_-_Portrait_of_Galileo_Galilei_(Uffizi).jpg" }
  },

  domande: {
    metodo: [
      S("Che cos'è il metodo scientifico?", ["Il metodo con cui gli scienziati raggiungono le conoscenze", "Un libro dove gli scienziati scrivono le loro storie", "Uno strumento per guardare le cose piccolissime"], "Il metodo scientifico è il modo di lavorare degli scienziati per arrivare a nuove conoscenze."),
      S("Quante sono le fasi del metodo scientifico?", ["6", "3", "10"], "Le fasi sono 6: osservare, chiedersi e fare ipotesi, sperimentare, registrare i dati, scoprire la spiegazione, comunicare."),
      S("Con quale altro nome si chiama il metodo scientifico?", ["Metodo sperimentale", "Metodo fantastico", "Metodo veloce"], "Si chiama anche metodo sperimentale perché si basa sugli esperimenti."),
      S("Perché il metodo scientifico si chiama anche «sperimentale»?", ["Perché si basa sugli esperimenti", "Perché si usa solo d'estate", "Perché lo usano solo i bambini"], "La parola «sperimentale» viene da «esperimento»: le idee vanno sempre messe alla prova."),
      S("Chi introdusse il metodo scientifico?", ["Galileo Galilei", "Cristoforo Colombo", "Leonardo da Vinci"], "Il metodo scientifico fu introdotto da Galileo Galilei, uno scienziato italiano."),
      S("Da che cosa parte il metodo scientifico?", ["Da un fenomeno osservato", "Da una favola inventata", "Da un sogno fatto di notte"], "Tutto comincia quando lo scienziato osserva un fenomeno, cioè un fatto che accade."),
      S("A che cosa arriva, alla fine, il metodo scientifico?", ["Alla spiegazione del fenomeno", "A un disegno colorato", "A una gara tra scienziati"], "Seguendo le fasi, lo scienziato scopre la spiegazione del fenomeno e la comunica agli altri."),
      S("Qual è la prima fase del metodo scientifico?", ["Osservare un fenomeno", "Comunicare la scoperta", "Raccogliere i dati"], "Prima di tutto lo scienziato osserva. Solo dopo si fa delle domande."),
      S("Qual è l'ultima fase del metodo scientifico?", ["Comunicare la scoperta agli altri scienziati", "Osservare un fenomeno", "Fare delle ipotesi"], "La sesta e ultima fase è comunicare la scoperta: così tutti possono conoscerla."),
      S("Di che nazione era lo scienziato che introdusse il metodo scientifico?", ["Italiano", "Francese", "Inglese"], "Galileo Galilei era italiano: era nato a Pisa."),
      S("Chi usa il metodo scientifico?", ["Gli scienziati, e anche tu a scuola", "Solo i cuochi in cucina", "Solo i calciatori in campo"], "Gli scienziati lo usano ogni giorno, ma anche tu puoi usarlo per fare esperimenti in classe."),
      V("Le fasi del metodo scientifico si seguono in un ordine preciso.", true, "Le 6 fasi vanno una dopo l'altra: prima si osserva, alla fine si comunica la scoperta."),
      V("Il metodo scientifico si usa solo nei tempi antichi.", false, "Ancora oggi gli scienziati di tutto il mondo usano il metodo scientifico."),
      V("Il metodo scientifico fu introdotto da uno scienziato italiano.", true, "Fu Galileo Galilei, nato a Pisa, a introdurlo."),
      V("Con il metodo scientifico si indovina la spiegazione senza fare prove.", false, "Le idee vanno sempre controllate con gli esperimenti: per questo si chiama metodo sperimentale.")
    ],
    indagine: [
      S("Che cosa fa lo scienziato nella prima fase del metodo scientifico?", ["Osserva un fenomeno", "Comunica la scoperta", "Registra i dati"], "La prima fase è osservare: guardare con attenzione un fenomeno."),
      S("Che cos'è un fenomeno?", ["Un fatto che accade e si può osservare", "Un animale molto strano", "Uno strumento dello scienziato"], "La pioggia, una pianta che cresce, il ghiaccio che si scioglie: sono tutti fenomeni."),
      S("Che cosa vuol dire osservare?", ["Guardare con attenzione", "Guardare di sfuggita", "Chiudere gli occhi e pensare"], "Osservare è più che guardare: si fa attenzione ai particolari, usando i sensi e gli strumenti."),
      S("Che cosa fa lo scienziato nella seconda fase?", ["Si pone delle domande e fa delle ipotesi", "Esegue degli esperimenti", "Scopre la spiegazione"], "Dopo aver osservato, lo scienziato si chiede perché succede e prova a dare una risposta."),
      S("Che cos'è un'ipotesi?", ["Una possibile risposta, da controllare", "Una risposta sicuramente giusta", "Una domanda senza risposta"], "L'ipotesi è un'idea su come stanno le cose. Non si sa ancora se è giusta: va controllata."),
      S("Quale di queste è una domanda da scienziato?", ["Perché il ghiaccio si scioglie al sole?", "Che ore sono?", "Mi presti la gomma?"], "Una domanda da scienziato cerca il perché di un fenomeno."),
      S("Che cosa fa lo scienziato nella terza fase?", ["Esegue degli esperimenti", "Osserva un fenomeno", "Comunica la scoperta"], "Nella terza fase lo scienziato fa degli esperimenti per mettere alla prova l'ipotesi."),
      S("A che cosa serve un esperimento?", ["A controllare se l'ipotesi è giusta", "A divertirsi senza imparare niente", "A scegliere il colore del laboratorio"], "L'esperimento è una prova: dice se l'ipotesi è giusta o sbagliata."),
      S("Perché un esperimento si ripete più volte?", ["Per essere sicuri del risultato", "Perché la prima volta è sempre noioso", "Per consumare più materiale"], "Se il risultato è sempre lo stesso, lo scienziato può fidarsi di più."),
      S("Che cosa viene subito dopo l'osservazione?", ["Le domande e le ipotesi", "La comunicazione della scoperta", "La registrazione dei dati"], "Prima si osserva, poi ci si chiede perché e si fanno delle ipotesi."),
      S("Che cosa viene subito dopo le ipotesi?", ["Gli esperimenti", "L'osservazione del fenomeno", "La comunicazione della scoperta"], "Dopo aver fatto un'ipotesi, lo scienziato la mette alla prova con gli esperimenti."),
      V("Un'ipotesi è sempre giusta.", false, "Un'ipotesi è solo una possibile risposta: gli esperimenti diranno se è giusta."),
      V("Per osservare si possono usare i sensi e gli strumenti.", true, "Occhi, orecchie e mani aiutano a osservare. Anche la lente o il termometro."),
      V("Lo scienziato fa gli esperimenti prima di osservare il fenomeno.", false, "Prima si osserva e si fanno ipotesi. Gli esperimenti arrivano nella terza fase."),
      V("Gli esperimenti servono a controllare le ipotesi.", true, "Per questo il metodo scientifico si chiama anche metodo sperimentale.")
    ],
    scoperta: [
      S("Che cosa fa lo scienziato nella quarta fase?", ["Raccoglie e registra i dati", "Si pone delle domande", "Osserva un fenomeno"], "Durante l'esperimento lo scienziato raccoglie i dati e li scrive."),
      S("Che cosa sono i dati?", ["Misure e osservazioni raccolte durante l'esperimento", "I dadi per giocare", "Le domande dello scienziato"], "I dati sono le informazioni dell'esperimento: quanto è lungo, che colore ha, quanti giorni passano."),
      S("Dove si registrano i dati?", ["In tabelle, grafici o sul quaderno", "Solo nella memoria", "Da nessuna parte"], "Scrivere i dati serve a non dimenticarli e a confrontarli."),
      S("Perché lo scienziato registra i dati?", ["Per non dimenticarli e poterli confrontare", "Per riempire il quaderno", "Perché glielo chiede la mamma"], "I dati scritti si possono rileggere e confrontare per capire il fenomeno."),
      S("Che cosa fa lo scienziato nella quinta fase?", ["Scopre la spiegazione del fenomeno", "Esegue degli esperimenti", "Fa delle ipotesi"], "Studiando i dati, lo scienziato capisce perché il fenomeno succede."),
      S("Che cosa fa lo scienziato se scopre che la sua ipotesi era sbagliata?", ["Fa un'altra ipotesi e riprova", "Smette di fare lo scienziato", "Nasconde i dati"], "Sbagliare un'ipotesi non è un problema: si impara qualcosa e si prova con un'idea nuova."),
      S("Che cosa fa lo scienziato nella sesta fase?", ["Comunica la scoperta agli altri scienziati", "Raccoglie i dati", "Osserva un fenomeno"], "L'ultima fase è comunicare: raccontare la scoperta agli altri."),
      S("Perché è utile comunicare la scoperta?", ["Così gli altri possono controllarla e usarla", "Così nessuno la conosce", "Così lo scienziato può dimenticarla"], "Altri scienziati ripetono l'esperimento: se ottengono lo stesso risultato, la scoperta è confermata."),
      S("Che cosa viene subito dopo gli esperimenti?", ["Raccogliere e registrare i dati", "Osservare il fenomeno", "Porsi delle domande"], "Dopo l'esperimento, lo scienziato raccoglie e scrive i dati."),
      S("Che cosa viene subito prima della comunicazione della scoperta?", ["La scoperta della spiegazione", "L'osservazione del fenomeno", "Le domande e le ipotesi"], "Prima si scopre la spiegazione, poi la si comunica."),
      S("Quale di questi è un dato?", ["La piantina è alta 5 centimetri", "Mi piacciono le piantine", "Forse la piantina vuole il sole"], "Un dato è una misura o un'osservazione precisa. «Forse...» è un'ipotesi."),
      V("I dati si possono scrivere in una tabella.", true, "Le tabelle aiutano a mettere in ordine i dati e a confrontarli."),
      V("Lo scienziato tiene la sua scoperta segreta.", false, "Lo scienziato comunica la scoperta agli altri scienziati: è la sesta fase."),
      V("Studiando i dati lo scienziato scopre la spiegazione del fenomeno.", true, "I dati raccolti mostrano se l'ipotesi è giusta e spiegano il fenomeno."),
      V("Altri scienziati possono ripetere l'esperimento per controllarlo.", true, "Per questo è importante comunicare bene come si è fatto l'esperimento.")
    ],
    galileo: [
      S("Chi è considerato il padre della scienza moderna?", ["Galileo Galilei", "Marco Polo", "Giuseppe Verdi"], "Galileo Galilei è chiamato il padre della scienza moderna perché introdusse il metodo scientifico."),
      S("Di che nazione era Galileo Galilei?", ["Italiano", "Spagnolo", "Tedesco"], "Galileo era uno scienziato italiano, nato a Pisa."),
      S("In quale città nacque Galileo Galilei?", ["Pisa", "Venezia", "Napoli"], "Galileo nacque a Pisa, in Toscana, nel 1564."),
      S("Quale metodo introdusse Galileo Galilei?", ["Il metodo scientifico", "Il metodo per cucinare la pasta", "Il metodo per imparare a nuotare"], "Galileo introdusse il metodo scientifico, che gli scienziati usano ancora oggi."),
      S("Quale strumento perfezionò Galileo per osservare il cielo?", ["Il cannocchiale", "Il microscopio", "Il termometro"], "Galileo perfezionò il cannocchiale e lo puntò verso il cielo."),
      S("Che cosa capì Galileo del cannocchiale?", ["Che si poteva usare per osservare il cielo", "Che serviva solo per giocare", "Che non funzionava di notte"], "Galileo fu tra i primi a puntare il cannocchiale verso il cielo per studiarlo."),
      S("Quale strumento fu inventato da Galileo?", ["Il compasso", "La calcolatrice", "Il telefono"], "A Galileo dobbiamo l'invenzione del compasso."),
      S("Che cosa vide Galileo sulla Luna con il cannocchiale?", ["Delle montagne", "Delle città", "Dei laghi pieni d'acqua"], "Con il cannocchiale Galileo vide che la Luna ha montagne e crateri."),
      S("Quale pianeta osservò Galileo scoprendo quattro sue lune?", ["Giove", "La Terra", "Mercurio"], "Galileo vide quattro piccole lune che girano intorno a Giove."),
      S("Perché Galileo è chiamato «padre della scienza moderna»?", ["Perché introdusse il metodo scientifico", "Perché aveva tanti figli scienziati", "Perché era il più anziano degli scienziati"], "Con il metodo scientifico gli scienziati hanno un modo sicuro per arrivare alle conoscenze."),
      S("Che cosa si osserva con il cannocchiale?", ["Le cose lontane, come le stelle", "Le cose piccolissime, come i batteri", "La temperatura dell'aria"], "Il cannocchiale fa vedere vicine le cose lontane. Per le cose piccolissime serve il microscopio."),
      V("Galileo Galilei era uno scienziato italiano.", true, "Galileo nacque a Pisa nel 1564."),
      V("Galileo Galilei è uno scienziato dei giorni nostri.", false, "Galileo nacque nel 1564, più di 450 anni fa. Eppure il suo metodo si usa ancora oggi."),
      V("Galileo usò il cannocchiale per osservare il cielo.", true, "Galileo capì che il cannocchiale si poteva usare per studiare la Luna, i pianeti e le stelle."),
      V("Galileo non conosceva il metodo scientifico.", false, "Fu proprio Galileo a introdurre il metodo scientifico.")
    ]
  },

  extra: []   // le pagine «Le 6 fasi» e «In ordine» sono in fasi.js
};
