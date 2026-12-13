// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// La prima risposta è sempre quella giusta: il sito le mescola da solo.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

const LEZIONE = {
  id: "le-scienze",
  icona: "🔬",
  occhiello: "Osserva e chiediti perché",
  titolo: "Che cosa sono le <em>scienze</em>?",
  sottotitolo: "Impara che cosa studiano le scienze, chi è lo scienziato, chi sono i suoi aiutanti e quali strumenti usa",
  tema: {
    accento: "#0f6b6b",
    testa: ["#06282e", "#0d5257", "#178a86"],
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "scienze", nome: "Le scienze", icona: "🔎", colore: "#1b5fa6",
      breve: "i fenomeni",
      riquadro: "Le scienze studiano i <strong>fenomeni</strong>, cioè i fatti che accadono intorno a noi e che possiamo osservare.",
      gruppi: [
        { titolo: "🔍 Che cosa studiano", fatti: [
          ["👀", "Studiano i <strong>fenomeni</strong>: fatti che accadono intorno a noi.", false],
          ["🌧️", "La pioggia e la neve sono <strong>fenomeni naturali</strong>."],
          ["⚡", "Anche il vento e i fulmini sono <strong>fenomeni naturali</strong>."],
          ["🐿️", "Studiano anche la <strong>vita di animali e piante</strong>.", false],
          ["🔭", "I fenomeni sono fatti che possiamo <strong>osservare</strong>."]
        ] }
      ],
      domandeOrali: ["Che cosa sono le scienze?", "Che cosa sono i fenomeni?", "Fai degli esempi di fenomeni naturali.", "Che cos'altro studiano le scienze?"],
      parole: "scienze, fenomeni, osservare, fenomeni naturali"
    },
    {
      id: "scienziato", nome: "Lo scienziato e i suoi aiutanti", breveNome: "Lo scienziato", icona: "🧑‍🔬", colore: "#7a3b96",
      breve: "e i suoi aiutanti",
      riquadro: "Chi studia le scienze è lo <strong>scienziato</strong>. Lavora con altri scienziati, ciascuno <strong>specializzato</strong> in un compito.",
      gruppi: [
        { titolo: "❓ Che cosa fa", fatti: [
          ["🤔", "Studia <strong>perché</strong> accadono i fenomeni."],
          ["🗂️", "I fenomeni sono di <strong>varia natura</strong>, cioè di tanti tipi diversi.", false],
          ["👥", "Per questo esistono <strong>diversi tipi di scienziato</strong>.", false]
        ] },
        { titolo: "🤝 Con chi lavora", fatti: [
          ["🧑‍🤝‍🧑", "Lavora con <strong>altri scienziati</strong>."],
          ["🎯", "Ciascuno è <strong>specializzato in un compito</strong>.", false]
        ] },
        { titolo: "🌱 Vita, piante e animali", fatti: [
          ["🌿", "Il <strong>botanico</strong> studia le piante e il loro modo di vivere."],
          ["🧬", "Il <strong>biologo</strong> studia gli esseri viventi."],
          ["🦊", "Lo <strong>zoologo</strong> studia gli animali."]
        ] },
        { titolo: "🌍 Terra, sostanze e cielo", fatti: [
          ["🪨", "Il <strong>geologo</strong> studia la Terra e le rocce."],
          ["🧪", "Il <strong>chimico</strong> studia le sostanze e le loro trasformazioni."],
          ["🔭", "L'<strong>astronomo</strong> studia le stelle, i pianeti e gli altri corpi celesti."]
        ] }
      ],
      domandeOrali: ["Chi studia le scienze?", "Che cosa studiano gli scienziati?", "Perché esistono diversi tipi di scienziato?", "Con chi lavora lo scienziato?", "Che cosa studia il botanico?", "Che cosa studia il biologo?", "Che cosa studia lo zoologo?", "Che cosa studia il geologo?", "Che cosa studia il chimico?", "Che cosa studia l'astronomo?"],
      parole: "scienziato, specializzato, botanico, biologo, zoologo, geologo, chimico, astronomo"
    },
    {
      id: "strumenti", nome: "Gli strumenti dello scienziato", breveNome: "Gli strumenti", icona: "🔬", colore: "#a34a14",
      breve: "osservare e misurare",
      riquadro: "Gli scienziati <strong>osservano</strong> e <strong>misurano</strong> i fenomeni e fanno gli <strong>esperimenti</strong> grazie a degli strumenti adatti, e <strong>annotano</strong> ciò che scoprono.",
      gruppi: [
        { titolo: "📝 Che cosa fanno gli scienziati", fatti: [
          ["👀", "<strong>Osservano</strong> e <strong>misurano</strong> i fenomeni.", false],
          ["🧫", "Fanno gli <strong>esperimenti</strong> con strumenti adatti.", false],
          ["✏️", "<strong>Annotano</strong>, cioè scrivono, ciò che scoprono.", false]
        ] },
        { titolo: "🧰 Gli strumenti", mappa: ["microscopio", "lente di ingrandimento", "bilancia: massa", "termometro: temperatura", "cilindro graduato: volume", "telescopio"], fatti: [
          ["🔬", "Il <strong>microscopio</strong> permette di osservare dettagli e organismi troppo piccoli per essere visti a occhio nudo."],
          ["🔍", "La <strong>lente di ingrandimento</strong> ingrandisce piccoli particolari, come le venature di una foglia."],
          ["⚖️", "La <strong>bilancia</strong> misura la <strong>massa</strong> di un oggetto, per esempio in <strong>grammi</strong>."],
          ["🌡️", "Il <strong>termometro</strong> misura la <strong>temperatura</strong>."],
          ["🧪", "Il <strong>cilindro graduato</strong> misura il <strong>volume</strong> di un liquido, per esempio in <strong>millilitri</strong>."],
          ["🔭", "Il <strong>telescopio</strong> permette di osservare oggetti celesti lontani, come la Luna e i pianeti."]
        ] }
      ],
      domandeOrali: ["Che cosa fanno gli scienziati con gli strumenti?", "A che cosa servono il microscopio e la lente di ingrandimento?", "Che cosa misurano la bilancia, il termometro e il cilindro graduato?", "A che cosa serve il telescopio?"],
      parole: "osservare, misurare, esperimenti, annotare, massa, temperatura, volume"
    }
  ],

  // Mappa concettuale (comune/mappa.js). Ogni freccia si legge come una frase.
  // concetti: id: [testo, x in % della larghezza, riga, colore]; il primo è il centro.
  // legami: [da, parola-legame, a] e, per una freccia curva, lo scostamento in pixel.
  mappaConcettuale: {
    larghezza: 120,
    concetti: {
      scienze: ["Le scienze", 50, 0, "#1b5fa6"],
      fenomeni: ["fenomeni", 85, 0, "#1b5fa6"],
      esempi: ["pioggia, neve, vento, fulmini", 85, 1.5, "#1b5fa6"],
      scienziato: ["lo scienziato", 50, 1.5, "#7a3b96"],
      altri: ["altri scienziati", 15, 1.5, "#7a3b96"],
      tipi: ["botanico, biologo, zoologo, geologo, chimico, astronomo", 15, 3.1, "#7a3b96"],
      strumenti: ["strumenti", 50, 3, "#a34a14"],
      osservare: ["osservare", 25, 4.5, "#a34a14"],
      misurare: ["misurare", 75, 4.5, "#a34a14"],
      microscopio: ["microscopio", 8, 6.2, "#a34a14"],
      lente: ["lente di ingrandimento", 42, 6.2, "#a34a14"],
      telescopio: ["telescopio", 25, 7.6, "#a34a14"],
      bilancia: ["bilancia", 58, 6.2, "#a34a14"],
      termometro: ["termometro", 92, 6.2, "#a34a14"],
      cilindro: ["cilindro graduato", 75, 7.6, "#a34a14"]
    },
    legami: [
      ["scienze", "studiano i", "fenomeni"],
      ["fenomeni", "per esempio", "esempi"],
      ["scienze", "chi le studia è", "scienziato"],
      ["scienziato", "si chiede perché accadono i", "fenomeni"],
      ["scienziato", "lavora con", "altri"],
      ["altri", "ognuno ha un compito: c'è il", "tipi"],
      ["scienziato", "usa gli", "strumenti"],
      ["strumenti", "servono a", "osservare"],
      ["strumenti", "servono a", "misurare"],
      ["osservare", "le cose piccolissime con il", "microscopio"],
      ["osservare", "i particolari con la", "lente"],
      ["osservare", "le cose lontane con il", "telescopio"],
      ["misurare", "la massa con la", "bilancia"],
      ["misurare", "la temperatura con il", "termometro"],
      ["misurare", "il volume con il", "cilindro"]
    ]
  },

  giochi: {
    quale: { nome: "Di che cosa si parla?" },
    coppie: { nome: "Abbina scienziati e strumenti", elenco: [
      ["🌿 botanico", "le piante e il loro modo di vivere"],
      ["🧬 biologo", "gli esseri viventi"],
      ["🦊 zoologo", "gli animali"],
      ["🪨 geologo", "la Terra e le rocce"],
      ["🧪 chimico", "le sostanze e le loro trasformazioni"],
      ["🔭 astronomo", "stelle, pianeti e altri corpi celesti"],
      ["🔬 microscopio", "fa vedere organismi invisibili a occhio nudo"],
      ["🔍 lente di ingrandimento", "ingrandisce le venature di una foglia"],
      ["⚖️ bilancia", "misura la massa"],
      ["🌡️ termometro", "misura la temperatura"],
      ["🧪 cilindro graduato", "misura il volume di un liquido"],
      ["🔭 telescopio", "fa osservare la Luna da lontano"]
    ] }
  },

  immagini: {},

  domande: {
    scienze: [
      S("Che cosa studiano le scienze?", ["I fenomeni", "Le fiabe", "Le regole dei giochi"], "Le scienze studiano i fenomeni, cioè i fatti che accadono intorno a noi."),
      S("Che cosa sono i fenomeni studiati dalle scienze?", ["Fatti che accadono intorno a noi", "Storie inventate da qualcuno", "Disegni fatti sul quaderno"], "I fenomeni sono fatti che accadono intorno a noi e che possiamo osservare."),
      S("I fenomeni sono fatti che possiamo…", ["osservare", "inventare", "soltanto sognare"], "Osservare vuol dire guardare con attenzione quello che succede."),
      S("Quale di questi è un fenomeno naturale?", ["La pioggia", "Una bicicletta", "Un tavolo"], "La pioggia accade in natura: è un fenomeno naturale."),
      S("Tra queste cose, qual è un fenomeno della natura?", ["Il fulmine", "La lampadina", "Il campanello"], "Il fulmine è un fenomeno naturale. La lampadina e il campanello sono costruiti dalle persone."),
      S("Quale gruppo contiene solo fenomeni naturali?", ["Neve, vento, fulmini", "Neve, sedia, vento", "Zaino, pioggia, penna"], "Neve, vento e fulmini accadono in natura."),
      S("Quale di queste cose NON è un fenomeno naturale?", ["La costruzione di una casa", "La neve che cade", "Il vento che soffia"], "La casa la costruiscono le persone. La neve e il vento sono fenomeni naturali."),
      S("Oltre alla pioggia e al vento, che cosa studiano le scienze?", ["La vita di animali e piante", "Le regole del calcio", "Le avventure delle fiabe"], "Le scienze studiano anche come vivono gli animali e le piante."),
      S("Un fiore sboccia in giardino. Si può studiare con le scienze?", ["Sì, riguarda la vita delle piante", "No, le scienze studiano solo la pioggia", "No, perché succede in giardino"], "La vita delle piante è studiata dalle scienze."),
      S("Come si chiamano la pioggia, la neve, il vento e i fulmini?", ["Fenomeni naturali", "Corpi celesti", "Esseri viventi"], "Sono fenomeni naturali: fatti che accadono in natura."),
      V("Le scienze studiano i fatti che accadono intorno a noi.", true, "Questi fatti si chiamano fenomeni."),
      V("La neve è un fenomeno naturale.", true, "Come la pioggia, il vento e i fulmini."),
      V("Le scienze studiano solo la pioggia, la neve e il vento.", false, "Studiano anche tanti altri fenomeni, come la vita di animali e piante."),
      V("La vita degli animali non interessa alle scienze.", false, "Le scienze studiano la vita di animali e piante."),
      V("Il vento è un fenomeno che possiamo osservare.", true, "Per esempio vediamo le foglie che si muovono.")
    ],
    scienziato: [
      S("Chi studia le scienze?", ["Lo scienziato", "Il postino", "Il pittore"], "La persona che studia le scienze si chiama scienziato."),
      S("Che cosa vogliono capire gli scienziati?", ["Perché accadono i fenomeni", "Come si vince una partita", "Come finisce una fiaba"], "Gli scienziati si chiedono perché accadono i fenomeni."),
      S("Quale domanda si fa uno scienziato?", ["«Perché cade la pioggia?»", "«Quale gioco mi regalano?»", "«Di che colore è il mio zaino?»"], "Lo scienziato cerca il perché dei fenomeni."),
      S("Perché esistono diversi tipi di scienziato?", ["Perché i fenomeni sono di varia natura", "Perché gli scienziati vestono in modo diverso", "Perché esiste un solo fenomeno"], "Ci sono tanti tipi di fenomeni, quindi servono tanti tipi di scienziato."),
      S("Che cosa vuol dire che i fenomeni sono «di varia natura»?", ["Che sono di tanti tipi diversi", "Che sono tutti uguali", "Che accadono solo nel bosco"], "La pioggia e la vita di un animale, per esempio, sono fenomeni diversi."),
      S("Con chi lavora lo scienziato?", ["Con altri scienziati", "Sempre da solo", "Solo con i suoi animali"], "Lo scienziato lavora con altri scienziati."),
      S("Ogni scienziato che lavora in gruppo è specializzato in…", ["un compito", "tutti i compiti insieme", "nessun compito"], "Ciascuno è esperto del suo compito."),
      S("Che cosa vuol dire «specializzato in un compito»?", ["Esperto in un lavoro preciso", "Stanco di lavorare", "Capace solo di giocare"], "Uno scienziato specializzato conosce molto bene il suo compito."),
      S("Perché è utile che gli scienziati lavorino insieme?", ["Ognuno è esperto in un compito diverso", "Così nessuno deve studiare", "Così fanno tutti la stessa cosa"], "Insieme mettono in comune quello che sanno."),
      V("Chi studia le scienze si chiama scienziato.", true, "Ci sono tanti tipi di scienziato."),
      V("Esiste un solo tipo di scienziato.", false, "I fenomeni sono di varia natura, quindi esistono diversi tipi di scienziato."),
      V("Gli scienziati studiano perché accadono i fenomeni.", true, "Cercano di capire le cause di quello che succede."),
      V("Lo scienziato lavora sempre da solo.", false, "Lavora con altri scienziati."),
      V("Ogni scienziato del gruppo ha un compito in cui è specializzato.", true, "Per questo si aiutano tra loro."),
      V("I fenomeni sono tutti dello stesso tipo.", false, "I fenomeni sono di varia natura."),
      S("Che cosa studia il botanico?", ["Le piante e il loro modo di vivere", "Le stelle e i pianeti", "La Terra e le rocce"], "Il botanico è lo scienziato delle piante."),
      S("Che cosa studia il biologo?", ["Gli esseri viventi", "Le rocce", "I corpi celesti"], "Il biologo studia chi vive: per esempio persone, animali e piante."),
      S("Che cosa studia lo zoologo?", ["Gli animali", "Le rocce", "Le stelle"], "Pensa allo zoo: lì ci sono gli animali."),
      S("Che cosa studia il geologo?", ["La Terra e le rocce", "Gli animali", "Le stelle e i pianeti"], "Il geologo studia il nostro pianeta e le sue rocce."),
      S("Che cosa studia il chimico?", ["Le sostanze e le loro trasformazioni", "Gli animali e le loro tane", "I pianeti e le stelle"], "Una trasformazione è un cambiamento di una sostanza."),
      S("Che cosa studia l'astronomo?", ["Stelle, pianeti e altri corpi celesti", "Piante, fiori e alberi", "Rocce, sassi e montagne"], "I corpi celesti sono quelli che si trovano nel cielo, nello spazio."),
      S("Chi studia le piante?", ["Il botanico", "L'astronomo", "Il geologo"], "Il botanico studia le piante e come vivono."),
      S("Chi studia gli animali?", ["Lo zoologo", "Il geologo", "Il chimico"], "Lo zoologo è lo scienziato degli animali."),
      S("Hai trovato una roccia strana. Quale scienziato può studiarla?", ["Il geologo", "Lo zoologo", "L'astronomo"], "Il geologo studia la Terra e le rocce."),
      S("Vuoi sapere tutto su un pianeta. A chi chiedi?", ["All'astronomo", "Al botanico", "Allo zoologo"], "L'astronomo studia stelle, pianeti e altri corpi celesti."),
      S("Chi studia come una sostanza si trasforma?", ["Il chimico", "Lo zoologo", "L'astronomo"], "Il chimico studia le sostanze e le loro trasformazioni."),
      S("Chi studia gli esseri viventi?", ["Il biologo", "Il geologo", "L'astronomo"], "Esseri viventi vuol dire tutto ciò che vive."),
      V("L'astronomo studia le stelle.", true, "Studia anche i pianeti e gli altri corpi celesti."),
      V("Il botanico studia le rocce.", false, "Il botanico studia le piante. Le rocce le studia il geologo."),
      V("Lo zoologo studia gli animali.", true, "Per esempio dove vivono e che cosa mangiano."),
      V("Il geologo studia le stelle e i pianeti lontani.", false, "Li studia l'astronomo. Il geologo studia la Terra e le rocce."),
      V("Il chimico studia le sostanze e le loro trasformazioni.", true, "Una trasformazione è un cambiamento."),
      V("Il biologo studia soltanto i sassi.", false, "Il biologo studia gli esseri viventi, e i sassi non sono viventi.")
    ],
    strumenti: [
      S("Perché gli scienziati usano gli strumenti?", ["Per osservare, misurare e fare esperimenti", "Per inventare fiabe sui fenomeni", "Per far smettere di piovere"], "Con gli strumenti adatti studiano meglio i fenomeni."),
      S("Che cosa fanno gli scienziati con ciò che scoprono?", ["Lo annotano", "Lo cancellano", "Lo nascondono"], "Annotare vuol dire scrivere, per ricordare e far sapere agli altri."),
      S("Quale strumento fa vedere organismi troppo piccoli per l'occhio nudo?", ["Il microscopio", "Il telescopio", "La bilancia"], "«A occhio nudo» vuol dire senza usare strumenti."),
      S("Vuoi guardare meglio le venature di una foglia. Che cosa usi?", ["La lente di ingrandimento", "Il termometro", "Il cilindro graduato"], "La lente ingrandisce i piccoli particolari."),
      S("Che cosa misura la bilancia?", ["La massa di un oggetto", "La temperatura", "La lunghezza di una strada"], "La massa si può misurare, per esempio, in grammi."),
      S("In quale unità si può misurare la massa di un oggetto?", ["In grammi", "In millilitri", "In gradi"], "La massa si misura con la bilancia, per esempio in grammi."),
      S("Che cosa misura il termometro?", ["La temperatura", "La massa", "Il volume di un liquido"], "Il termometro dice quanto è caldo o freddo."),
      S("Vuoi sapere se l'acqua è calda o fredda con precisione. Che cosa usi?", ["Il termometro", "La bilancia", "La lente di ingrandimento"], "Il termometro misura la temperatura."),
      S("Che cosa misura il cilindro graduato?", ["Il volume di un liquido", "La temperatura di un liquido", "La massa di un sasso"], "Il volume è lo spazio occupato."),
      S("In quale unità si può misurare il volume di un liquido?", ["In millilitri", "In grammi", "In gradi"], "Il cilindro graduato ha le tacche, per esempio in millilitri."),
      S("Quale strumento si usa per osservare la Luna e i pianeti?", ["Il telescopio", "Il microscopio", "Il cilindro graduato"], "Il telescopio fa osservare oggetti celesti lontani."),
      S("Vuoi sapere quanti millilitri di acqua ci sono. Che cosa usi?", ["Il cilindro graduato", "La bilancia", "Il termometro"], "Il cilindro graduato misura il volume dei liquidi."),
      V("Il microscopio serve per osservare cose molto piccole.", true, "Fa vedere dettagli e organismi invisibili a occhio nudo."),
      V("Il telescopio serve per osservare i microbi in una goccia d'acqua.", false, "Per le cose piccolissime serve il microscopio. Il telescopio guarda gli oggetti celesti."),
      V("La bilancia misura la temperatura.", false, "La bilancia misura la massa. La temperatura la misura il termometro."),
      V("Il cilindro graduato misura il volume di un liquido.", true, "Per esempio in millilitri."),
      V("Gli scienziati annotano ciò che scoprono.", true, "Così non dimenticano le loro scoperte."),
      V("La lente di ingrandimento fa sembrare più piccole le cose.", false, "La lente le ingrandisce.")
    ]
  }
};
