// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// La prima risposta è sempre quella giusta: il sito le mescola da solo.
// Le schede dei singoli dinosauri e il gioco «Indovina» sono in dinosauri.js.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

const LEZIONE = {
  id: "dinosauri",
  icona: "🦖",
  occhiello: "Un viaggio di milioni di anni",
  titolo: "I <em>dinosauri</em>",
  sottotitolo: "Scopri chi erano i dinosauri, quando vissero, che cosa mangiavano e come camminavano",
  tema: {
    accento: "#2f6b3a",
    testa: ["#10261a", "#1f4d2e", "#3d7f45"],
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "chi", immagine: "chi", nome: "Chi erano i dinosauri", breveNome: "Chi erano", icona: "🦕", colore: "#8a5a12",
      breve: "rettili del Mesozoico",
      riquadro: "I dinosauri erano grandi <strong>rettili</strong> che vissero sulla Terra <strong>milioni di anni fa</strong>, nel <strong>Mesozoico</strong>.",
      gruppi: [
        { titolo: "🦎 Che cosa erano", fatti: [
          ["🦖", "Erano grandi <strong>rettili</strong>.", false],
          ["🌍", "Vissero sulla Terra <strong>milioni di anni fa</strong>.", false],
          ["⏳", "Vissero nel <strong>Mesozoico</strong>, un periodo lunghissimo della storia della Terra.", false],
          ["📛", "Il loro nome significa <strong>lucertola terribile</strong>.", false]
        ] },
        { titolo: "🕰️ I tre periodi del Mesozoico", mappa: ["era secondaria", "Triassico", "Giurassico", "Cretaceo", "si estinsero", "gli esseri umani: molto dopo"], fatti: [
          ["🦕", "Il Mesozoico si chiama anche <strong>era secondaria</strong>: viene dopo l'era primaria e prima dell'era terziaria.", false],
          ["1️⃣", "Prima viene il <strong>Triassico</strong>: nascono i primi dinosauri.", false],
          ["2️⃣", "Poi il <strong>Giurassico</strong>: vivono dinosauri giganteschi.", false],
          ["3️⃣", "Infine il <strong>Cretaceo</strong>: l'ultimo periodo dei dinosauri.", false],
          ["☄️", "Alla fine del Cretaceo i dinosauri si <strong>estinsero</strong>, cioè scomparvero.", false],
          ["🧑", "Gli esseri umani sono arrivati <strong>molto dopo</strong>: non hanno mai visto un dinosauro vivo.", false]
        ] },
        { titolo: "🦶 Due modi di vivere", fatti: [
          ["🌿", "Alcuni erano <strong>erbivori</strong> e pacifici, altri <strong>carnivori</strong> e feroci.", false],
          ["🚶", "Alcuni camminavano su <strong>2 zampe</strong>, altri su <strong>4 zampe</strong>.", false]
        ] }
      ],
      domandeOrali: ["Chi erano i dinosauri?", "Quando vissero i dinosauri?", "Che cosa significa il nome dinosauro?", "Quali sono i tre periodi del Mesozoico, in ordine?", "Che cosa mangiavano i dinosauri?", "Come camminavano i dinosauri?"],
      parole: "rettili, Mesozoico, lucertola terribile, Triassico, Giurassico, Cretaceo, estinti"
    },
    {
      id: "erbivori", immagine: "erbivori", nome: "I dinosauri erbivori", breveNome: "Gli erbivori", icona: "🌿", colore: "#2f7a2f",
      breve: "mangiavano piante",
      riquadro: "Gli <strong>erbivori</strong> mangiavano <strong>piante</strong>: foglie, rami, felci. Erano <strong>pacifici</strong>, ma sapevano difendersi.",
      gruppi: [
        { titolo: "🌱 Come erano", fatti: [
          ["🥬", "Mangiavano solo <strong>piante</strong>.", false],
          ["🕊️", "Erano <strong>pacifici</strong>: non cacciavano altri animali.", false],
          ["🐘", "Molti camminavano su <strong>4 zampe</strong>.", false],
          ["🛡️", "Per difendersi avevano <strong>corna</strong>, <strong>corazze</strong> o <strong>code</strong> robuste.", false]
        ] },
        { titolo: "🦕 Alcuni esempi", fatti: [
          ["🦒", "Il <strong>brachiosauro</strong> (Giurassico) aveva un collo lunghissimo e arrivava alle foglie più alte."],
          ["🦕", "Il <strong>diplodoco</strong> (Giurassico) aveva un collo e una coda lunghissimi."],
          ["🔺", "Lo <strong>stegosauro</strong> (Giurassico) aveva grandi placche sulla schiena e spuntoni sulla coda."],
          ["🦏", "Il <strong>triceratopo</strong> (Cretaceo) aveva tre corna sulla testa."],
          ["🐢", "L'<strong>anchilosauro</strong> (Cretaceo) era coperto da una corazza e aveva una mazza in fondo alla coda."],
          ["🌳", "Il <strong>plateosauro</strong> (Triassico) era uno dei primi grandi erbivori."]
        ] }
      ],
      domandeOrali: ["Che cosa mangiavano gli erbivori?", "Com'erano i dinosauri erbivori?", "Come si difendevano gli erbivori?", "Fai degli esempi di dinosauri erbivori e di' in che periodo vissero."],
      parole: "erbivori, pacifici, brachiosauro, diplodoco, stegosauro, triceratopo, anchilosauro, plateosauro"
    },
    {
      id: "carnivori", immagine: "carnivori", nome: "I dinosauri carnivori", breveNome: "I carnivori", icona: "🦖", colore: "#b3261e",
      breve: "mangiavano carne",
      riquadro: "I <strong>carnivori</strong> mangiavano <strong>carne</strong>: cacciavano altri animali. Erano <strong>feroci</strong>.",
      gruppi: [
        { titolo: "🥩 Come erano", fatti: [
          ["🍖", "Mangiavano <strong>carne</strong>: erano cacciatori.", false],
          ["😠", "Erano <strong>feroci</strong>.", false],
          ["🏃", "Camminavano su <strong>2 zampe</strong> e potevano correre veloci.", false],
          ["🦷", "Avevano <strong>denti aguzzi</strong> e <strong>artigli</strong> affilati.", false]
        ] },
        { titolo: "🦖 Alcuni esempi", fatti: [
          ["👑", "Il <strong>tirannosauro</strong> (Cretaceo) era enorme, con una bocca piena di denti e zampe davanti cortissime."],
          ["🪶", "Il <strong>velociraptor</strong> (Cretaceo) era piccolo e veloce, con un grande artiglio su ogni zampa posteriore."],
          ["⛵", "Lo <strong>spinosauro</strong> (Cretaceo) aveva una specie di vela sulla schiena e mangiava molti pesci."],
          ["🗡️", "L'<strong>allosauro</strong> (Giurassico) era il grande cacciatore del suo tempo."],
          ["🦎", "Il <strong>celofisi</strong> (Triassico) era piccolo, magro e agile: uno dei primi dinosauri carnivori."]
        ] }
      ],
      domandeOrali: ["Che cosa mangiavano i carnivori?", "Com'erano i dinosauri carnivori?", "Come camminavano i carnivori?", "Fai degli esempi di dinosauri carnivori e di' in che periodo vissero."],
      parole: "carnivori, feroci, tirannosauro, velociraptor, spinosauro, allosauro, celofisi"
    }
  ],

  // Mappa concettuale (comune/mappa.js). Ogni freccia si legge come una frase.
  // concetti: id: [testo, x in % della larghezza, riga, colore]; il primo è il centro.
  // legami: [da, parola-legame, a] e, per una freccia curva, lo scostamento in pixel.
  mappaConcettuale: {
    larghezza: 130,
    concetti: {
      dino: ["I dinosauri", 50, 0, "#8a5a12"],
      rettili: ["rettili", 14, 0, "#8a5a12"],
      nome: ["lucertola terribile", 86, 0, "#8a5a12"],
      erbivori: ["erbivori", 27, 1.6, "#2f7a2f"],
      carnivori: ["carnivori", 73, 1.6, "#b3261e"],
      piante: ["piante", 9, 3.2, "#2f7a2f"],
      difesa: ["corna, corazze e code", 40, 3.2, "#2f7a2f"],
      armi: ["denti aguzzi e artigli", 60, 3.2, "#b3261e"],
      carne: ["carne", 91, 3.2, "#b3261e"],
      triceratopo: ["triceratopo", 30, 4.7, "#2f7a2f"],
      tirannosauro: ["tirannosauro", 70, 4.7, "#b3261e"],
      mesozoico: ["Mesozoico", 50, 4.8, "#8a5a12"],
      triassico: ["Triassico", 20, 6.4, "#8a5a12"],
      giurassico: ["Giurassico", 50, 6.4, "#8a5a12"],
      cretaceo: ["Cretaceo", 80, 6.4, "#8a5a12"],
      estinti: ["si estinsero", 80, 7.9, "#8a5a12"]
    },
    legami: [
      ["dino", "erano grandi", "rettili"],
      ["dino", "il loro nome significa", "nome"],
      ["dino", "potevano essere", "erbivori"],
      ["dino", "oppure", "carnivori"],
      ["erbivori", "mangiavano", "piante"],
      ["erbivori", "si difendevano con", "difesa"],
      ["difesa", "come quelle del", "triceratopo"],
      ["carnivori", "cacciavano con", "armi"],
      ["carnivori", "mangiavano", "carne"],
      ["armi", "come quelli del", "tirannosauro"],
      ["dino", "vissero nel", "mesozoico"],
      ["mesozoico", "comincia con il", "triassico"],
      ["mesozoico", "poi viene il", "giurassico"],
      ["mesozoico", "finisce con il", "cretaceo"],
      ["cretaceo", "alla fine, i dinosauri", "estinti"]
    ]
  },

  giochi: {
    quale: { nome: "Chi erano, erbivori o carnivori?" },
    coppie: { nome: "Abbina il dinosauro", elenco: [
      ["🦏 triceratopo", "tre corna sulla testa"],
      ["🦒 brachiosauro", "collo lunghissimo per le foglie alte"],
      ["🔺 stegosauro", "placche sulla schiena"],
      ["🐢 anchilosauro", "corazza e mazza sulla coda"],
      ["👑 tirannosauro", "zampe davanti cortissime"],
      ["⛵ spinosauro", "vela sulla schiena"],
      ["🪶 velociraptor", "grande artiglio sulle zampe"],
      ["📛 dinosauro", "lucertola terribile"],
      ["⏳ Mesozoico", "l'era dei dinosauri"]
    ] }
  },

  immagini: {
    plateosauro: {"file": "immagini/plateosauro.jpg", "w": 1000, "h": 595, "descrizione": "Ricostruzione a grandezza naturale di un plateosauro.", "autore": "Rjcastillo", "licenza": "CC BY-SA 4.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Plateosaurus,_Expo_Dinosaurios_2023_-_A740934.jpg"},
    celofisi: {"file": "immagini/celofisi.jpg", "w": 959, "h": 632, "descrizione": "Scheletro di celofisi in un museo.", "autore": "Matt Celeskey from Albuquerque", "licenza": "CC BY-SA 2.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Coelophysis_(1).jpg"},
    brachiosauro: {"file": "immagini/brachiosauro.jpg", "w": 1000, "h": 837, "descrizione": "Scheletro di brachiosauro davanti al Field Museum di Chicago: guarda quanto è lungo il collo.", "autore": "Matt Wedel", "licenza": "CC BY 3.0", "licenzaUrl": "https://creativecommons.org/licenses/by/3.0", "pagina": "https://commons.wikimedia.org/wiki/File:Brachiosaurus_mount.jpg"},
    diplodoco: {"file": "immagini/diplodoco.jpg", "w": 1000, "h": 750, "descrizione": "Scheletro di diplodoco al Museo di Storia Naturale di Londra.", "autore": "Fernando Losada Rodríguez", "licenza": "CC BY-SA 4.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Diplodocus_(replica).001_-_London.JPG"},
    stegosauro: {"file": "immagini/stegosauro.jpg", "w": 1000, "h": 995, "descrizione": "Scheletro di stegosauro con le placche sulla schiena.", "autore": "Jeremy Knight", "licenza": "CC BY 2.0", "licenzaUrl": "https://creativecommons.org/licenses/by/2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Stegosaurus_(Natural_History_Museum,_London).jpg"},
    allosauro: {"file": "immagini/allosauro.jpg", "w": 750, "h": 550, "descrizione": "Scheletro di allosauro in un museo.", "autore": "Sheep81, Creoqueteamo", "licenza": "CC BY-SA 3.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/3.0", "pagina": "https://commons.wikimedia.org/wiki/File:Allosaurus_SDNHM_(1).jpg"},
    triceratopo: {"file": "immagini/triceratopo.jpg", "w": 1000, "h": 759, "descrizione": "Scheletro di triceratopo con le sue tre corna.", "autore": "Allie_Caulfield, MathKnight", "licenza": "CC BY-SA 3.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/3.0", "pagina": "https://commons.wikimedia.org/wiki/File:LA-Triceratops_mount-2.jpg"},
    anchilosauro: {"file": "immagini/anchilosauro.jpg", "w": 1000, "h": 750, "descrizione": "Ricostruzione di un anchilosauro in un museo: guarda la corazza.", "autore": "jasonwoodhead23", "licenza": "CC BY 2.0", "licenzaUrl": "https://creativecommons.org/licenses/by/2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Royal_Alberta_museum_Ankylosaurus.jpg"},
    tirannosauro: {"file": "immagini/tirannosauro.jpg", "w": 1000, "h": 564, "descrizione": "Ricostruzione a grandezza naturale di un tirannosauro.", "autore": "Marcin Polak from Warszawa / Warsaw, Polska / Poland", "licenza": "CC BY 2.0", "licenzaUrl": "https://creativecommons.org/licenses/by/2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Feathered_Tyrannosaurus_model.jpg"},
    velociraptor: {"file": "immagini/velociraptor.jpg", "w": 1000, "h": 667, "descrizione": "Scheletro di velociraptor.", "autore": "Kabacchi", "licenza": "CC BY 2.0", "licenzaUrl": "https://creativecommons.org/licenses/by/2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Velociraptor_mount.jpg"},
    spinosauro: {"file": "immagini/spinosauro.jpg", "w": 1000, "h": 750, "descrizione": "Ricostruzione di uno spinosauro con la vela sulla schiena.", "autore": "Jordiferrer", "licenza": "CC BY-SA 4.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Spinosaurus_-_Museu_Blau_-_2016_-_01.jpg"},
    chi: {"file": "immagini/chi.jpg", "w": 1000, "h": 750, "descrizione": "Un tirannosauro (carnivoro) accanto a un triceratopo (erbivoro), al museo di Los Angeles.", "autore": "Matthew Dillon", "licenza": "CC BY 2.0", "licenzaUrl": "https://creativecommons.org/licenses/by/2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Tyrannosaurus_and_Triceratops_at_Natural_History_Museum_of_Los_Angeles_County.jpg"},
    erbivori: {"file": "immagini/erbivori.jpg", "w": 1000, "h": 663, "descrizione": "Scheletro di diplodoco, un grande erbivoro, al Carnegie Museum di Pittsburgh.", "autore": "ScottRobertAnselmo", "licenza": "CC BY-SA 3.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/3.0", "pagina": "https://commons.wikimedia.org/wiki/File:CM_Diplodocus.jpg"},
    carnivori: {"file": "immagini/carnivori.jpg", "w": 1000, "h": 667, "descrizione": "Sue, lo scheletro di tirannosauro del Field Museum di Chicago.", "autore": "Evolutionnumber9", "licenza": "CC BY-SA 4.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/4.0", "pagina": "https://commons.wikimedia.org/wiki/File:FMNH_SUE_Trex.jpg"}
  },

  domande: {
    chi: [
      S("Che animali erano i dinosauri?", ["Rettili", "Mammiferi", "Pesci"], "I dinosauri erano grandi rettili, come lo sono oggi lucertole, serpenti e coccodrilli."),
      S("Quando vissero i dinosauri sulla Terra?", ["Milioni di anni fa", "Cento anni fa", "Ai tempi dei nonni"], "Vissero milioni di anni fa: un tempo lunghissimo, difficile da immaginare."),
      S("In quale era vissero i dinosauri?", ["Nel Mesozoico", "Nel Medioevo", "Nell'età della pietra"], "L'era dei dinosauri si chiama Mesozoico."),
      S("Che cosa significa il nome «dinosauro»?", ["Lucertola terribile", "Uccello gigante", "Drago volante"], "Dinosauro viene da due parole del greco antico: «terribile» e «lucertola»."),
      S("Con quale altro nome si chiama il Mesozoico?", ["Era secondaria", "Era primaria", "Era quaternaria"], "Il Mesozoico è l'era secondaria: viene dopo l'era primaria e prima della terziaria."),
      S("Quale periodo viene per primo nel Mesozoico?", ["Il Triassico", "Il Giurassico", "Il Cretaceo"], "L'ordine è Triassico, Giurassico, Cretaceo. Nel Triassico comparvero i primi dinosauri."),
      S("Quale periodo del Mesozoico sta in mezzo?", ["Il Giurassico", "Il Triassico", "Il Cretaceo"], "Prima il Triassico, poi il Giurassico, infine il Cretaceo."),
      S("In quale periodo finisce l'epoca dei dinosauri?", ["Nel Cretaceo", "Nel Triassico", "Nel Giurassico"], "Il Cretaceo è l'ultimo periodo del Mesozoico: alla sua fine i dinosauri si estinsero."),
      S("Qual è l'ordine giusto dei periodi del Mesozoico?", ["Triassico, Giurassico, Cretaceo", "Cretaceo, Triassico, Giurassico", "Giurassico, Cretaceo, Triassico"], "Un trucco: T, G, C. Triassico, Giurassico, Cretaceo."),
      S("Che cosa vuol dire che i dinosauri si estinsero?", ["Che scomparvero per sempre", "Che diventarono più grandi", "Che andarono a vivere nel mare"], "Estinguersi vuol dire scomparire: oggi non ci sono più dinosauri come il tirannosauro."),
      S("Su quante zampe camminavano i dinosauri?", ["Alcuni su 2, altri su 4", "Tutti su 2", "Tutti su 6"], "C'erano dinosauri che camminavano su 2 zampe e altri su 4 zampe."),
      S("Che cosa mangiavano i dinosauri?", ["Alcuni piante, altri carne", "Tutti solo erba", "Tutti solo pesci"], "Alcuni dinosauri erano erbivori, altri carnivori."),
      S("Come erano di solito i dinosauri erbivori?", ["Pacifici", "Feroci", "Velenosi"], "Gli erbivori erano pacifici: non cacciavano altri animali."),
      V("I dinosauri erano rettili.", true, "Sì: erano grandi rettili, parenti lontani delle lucertole e dei coccodrilli."),
      V("Il nome «dinosauro» significa «lucertola terribile».", true, "Giusto: «dino» vuol dire terribile e «sauro» vuol dire lucertola."),
      V("I primi esseri umani cacciavano i dinosauri.", false, "Non è vero: gli esseri umani sono arrivati milioni di anni dopo la scomparsa dei dinosauri."),
      V("Il Giurassico viene prima del Triassico.", false, "No: prima viene il Triassico, poi il Giurassico e infine il Cretaceo."),
      V("Tutti i dinosauri camminavano su 4 zampe.", false, "No: alcuni camminavano su 4 zampe, altri su 2."),
      V("I dinosauri vissero nel Mesozoico.", true, "Sì: il Mesozoico è l'era dei dinosauri, divisa in Triassico, Giurassico e Cretaceo.")
    ],
    erbivori: [
      S("Che cosa mangiavano i dinosauri erbivori?", ["Piante", "Carne", "Sassi"], "Erbivoro vuol dire che mangia erba e piante."),
      S("Com'era il carattere dei dinosauri erbivori?", ["Pacifico", "Feroce", "Cattivo"], "Gli erbivori non cacciavano: erano pacifici."),
      S("Quale di questi dinosauri era erbivoro?", ["Il triceratopo", "Il tirannosauro", "Il velociraptor"], "Il triceratopo mangiava piante e si difendeva con le sue tre corna."),
      S("Quale dinosauro aveva tre corna sulla testa?", ["Il triceratopo", "Il diplodoco", "Lo stegosauro"], "«Triceratopo» vuol dire proprio «faccia con tre corna»."),
      S("Quale dinosauro aveva un collo lunghissimo per arrivare alle foglie più alte?", ["Il brachiosauro", "L'anchilosauro", "Il triceratopo"], "Il brachiosauro alzava il collo come una giraffa gigante."),
      S("Quale dinosauro aveva grandi placche sulla schiena?", ["Lo stegosauro", "Il brachiosauro", "Il plateosauro"], "Lo stegosauro aveva placche sulla schiena e spuntoni sulla coda."),
      S("Quale dinosauro era coperto da una corazza, con una mazza sulla coda?", ["L'anchilosauro", "Il diplodoco", "Il brachiosauro"], "L'anchilosauro sembrava un carro armato: la mazza della coda lo difendeva dai carnivori."),
      S("In quale periodo visse il triceratopo?", ["Nel Cretaceo", "Nel Triassico", "Nel Giurassico"], "Il triceratopo visse nel Cretaceo, alla fine dell'epoca dei dinosauri."),
      S("In quale periodo visse lo stegosauro?", ["Nel Giurassico", "Nel Cretaceo", "Nel Triassico"], "Lo stegosauro visse nel Giurassico, come il brachiosauro e il diplodoco."),
      S("In quale periodo visse il plateosauro?", ["Nel Triassico", "Nel Giurassico", "Nel Cretaceo"], "Il plateosauro visse nel Triassico ed era uno dei primi grandi erbivori."),
      S("Su quante zampe camminava il brachiosauro?", ["Su 4 zampe", "Su 2 zampe", "Su 6 zampe"], "I grandi erbivori dal collo lungo, come il brachiosauro, camminavano su 4 zampe robuste."),
      S("Come si difendevano molti erbivori dai carnivori?", ["Con corna, corazze o code robuste", "Cacciando per primi", "Volando via"], "Gli erbivori non attaccavano, ma sapevano difendersi bene."),
      V("Il diplodoco era un dinosauro erbivoro.", true, "Sì: il diplodoco mangiava piante e aveva collo e coda lunghissimi."),
      V("Gli erbivori cacciavano altri dinosauri.", false, "No: gli erbivori mangiavano piante. A cacciare erano i carnivori."),
      V("L'anchilosauro visse nel Cretaceo.", true, "Sì: l'anchilosauro visse nel Cretaceo, come il triceratopo."),
      V("Lo stegosauro aveva tre corna sulla testa.", false, "No: lo stegosauro aveva placche sulla schiena. Le tre corna erano del triceratopo."),
      V("Il brachiosauro visse nel Giurassico.", true, "Sì: il brachiosauro è uno dei giganti del Giurassico.")
    ],
    carnivori: [
      S("Che cosa mangiavano i dinosauri carnivori?", ["Carne", "Foglie", "Frutta"], "Carnivoro vuol dire che mangia carne."),
      S("Com'era il carattere dei dinosauri carnivori?", ["Feroce", "Pacifico", "Timido"], "I carnivori erano feroci: dovevano cacciare per mangiare."),
      S("Quale di questi dinosauri era carnivoro?", ["Il tirannosauro", "Il triceratopo", "Lo stegosauro"], "Il tirannosauro era un grande cacciatore."),
      S("Su quante zampe camminavano i grandi dinosauri carnivori?", ["Su 2 zampe", "Su 4 zampe", "Su 8 zampe"], "I carnivori come il tirannosauro camminavano sulle 2 zampe posteriori."),
      S("Quale dinosauro carnivoro aveva le zampe davanti cortissime?", ["Il tirannosauro", "Il velociraptor", "Il celofisi"], "Il tirannosauro era enorme, ma le sue zampe davanti erano cortissime."),
      S("Quale dinosauro aveva una specie di vela sulla schiena e mangiava molti pesci?", ["Lo spinosauro", "L'allosauro", "Il velociraptor"], "Lo spinosauro viveva vicino all'acqua e si nutriva soprattutto di pesci."),
      S("Quale dinosauro era piccolo e veloce, con un grande artiglio sulle zampe?", ["Il velociraptor", "Il tirannosauro", "Lo spinosauro"], "Il velociraptor era grande più o meno come un tacchino, ma era un cacciatore agile."),
      S("In quale periodo visse il tirannosauro?", ["Nel Cretaceo", "Nel Giurassico", "Nel Triassico"], "Il tirannosauro visse nel Cretaceo, l'ultimo periodo dei dinosauri."),
      S("In quale periodo visse l'allosauro?", ["Nel Giurassico", "Nel Cretaceo", "Nel Triassico"], "L'allosauro era il grande cacciatore del Giurassico."),
      S("In quale periodo visse il celofisi?", ["Nel Triassico", "Nel Giurassico", "Nel Cretaceo"], "Il celofisi visse nel Triassico: è uno dei primi dinosauri carnivori."),
      S("Che cosa avevano i carnivori per cacciare?", ["Denti aguzzi e artigli affilati", "Corna e corazza", "Placche sulla schiena"], "Denti e artigli servivano per catturare le prede."),
      S("Quale gruppo contiene solo dinosauri carnivori?", ["Tirannosauro, velociraptor, allosauro", "Tirannosauro, triceratopo, allosauro", "Diplodoco, velociraptor, stegosauro"], "Tirannosauro, velociraptor e allosauro mangiavano carne."),
      V("Il velociraptor era un dinosauro carnivoro.", true, "Sì: il velociraptor cacciava piccoli animali."),
      V("Il tirannosauro visse nel Giurassico.", false, "No: il tirannosauro visse nel Cretaceo. Nel Giurassico il grande cacciatore era l'allosauro."),
      V("I dinosauri carnivori erano pacifici.", false, "No: i carnivori erano feroci. Pacifici erano gli erbivori."),
      V("Lo spinosauro visse nel Cretaceo.", true, "Sì: lo spinosauro visse nel Cretaceo, come il tirannosauro e il velociraptor."),
      V("Il tirannosauro camminava su 4 zampe.", false, "No: camminava sulle 2 zampe posteriori. Quelle davanti erano cortissime.")
    ]
  }
};
