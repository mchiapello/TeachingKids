// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// La prima risposta è sempre quella giusta: il sito le mescola da solo.
// La linea del tempo delle ere e il gioco «Smista» sono in terziaria.js.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

const LEZIONE = {
  id: "era-terziaria",
  icona: "🐒",
  occhiello: "Dopo i dinosauri",
  titolo: "L'era terziaria: i <em>mammiferi</em>",
  sottotitolo: "Scopri com'era la Terra dopo i dinosauri, perché i mammiferi sopravvissero e come sono fatti",
  tema: {
    accento: "#8a5a14",
    testa: ["#2a1a06", "#5e3d10", "#9a6a22"],
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "terra", immagine: "terra", nome: "La Terra dopo i dinosauri", breveNome: "La nuova Terra", icona: "🌳", colore: "#8a5a14",
      breve: "alberi, mammiferi, uccelli",
      riquadro: "L'<strong>era terziaria</strong> va da <strong>65</strong> a <strong>2 milioni di anni fa</strong>: dura <strong>63 milioni di anni</strong>. I protagonisti sono le <strong>scimmie</strong>.",
      gruppi: [
        { titolo: "🌍 Dopo i dinosauri", mappa: ["estinzione dei dinosauri", "alberi: faggi e querce", "mammiferi più numerosi", "uccelli", "scimmie"], fatti: [
          ["☄️", "Dopo l'<strong>estinzione dei dinosauri</strong> la Terra cambiò.", false],
          ["🌳", "La Terra si ricoprì di nuovo di <strong>alberi</strong> di grandi dimensioni."],
          ["🍂", "Tra questi alberi c'erano i <strong>faggi</strong> e le <strong>querce</strong>."],
          ["🐿️", "I <strong>mammiferi</strong> sopravvissuti diventarono sempre più <strong>numerosi</strong>.", false],
          ["🐦", "Anche gli <strong>uccelli</strong> sopravvissuti diventarono sempre più numerosi."],
          ["🐒", "I protagonisti dell'era terziaria sono le <strong>scimmie</strong>."]
        ] },
        { titolo: "🌟 Il Ginkgo biloba, l'albero «dinosauro»", fatti: [
          ["🌿", "Il <strong>Ginkgo biloba</strong> è un albero sopravvissuto fino ai giorni nostri."],
          ["🦕", "È un vero <strong>fossile vivente</strong>: i primi comparvero circa <strong>245 milioni di anni fa</strong>."],
          ["🟡", "In autunno le foglie cadute formano un <strong>tappeto giallo brillante</strong>, che sembra oro."],
          ["🪭", "Viste da vicino, le foglie sembrano minuscoli <strong>ventagli</strong>."]
        ] }
      ],
      domandeOrali: ["Quando inizia e quando finisce l'era terziaria?", "Quanto dura l'era terziaria?", "Com'era la Terra dopo l'estinzione dei dinosauri?", "Quali animali diventarono sempre più numerosi?", "Chi sono i protagonisti dell'era terziaria?", "Perché il Ginkgo biloba è chiamato «fossile vivente»?"],
      parole: "era terziaria, estinzione, faggi, querce, mammiferi, uccelli, scimmie, Ginkgo biloba, fossile vivente"
    },
    {
      id: "sopravvivenza", immagine: "sopravvivenza", nome: "Perché i mammiferi sopravvissero", breveNome: "Perché sopravvissero", icona: "🛡️", colore: "#1f6f9f",
      breve: "i 5 motivi",
      riquadro: "🔬 <strong>Che cos'è l'adattamento ambientale?</strong><br>L'<strong>adattamento ambientale</strong> è la capacità degli organismi di <strong>sopravvivere nel luogo in cui abitano</strong>.<br>Per esempio, un animale con una pelliccia folta è adattato a vivere dove fa freddo.<br><br>I mammiferi svilupparono strategie e caratteristiche fisiche per <strong>adattarsi al nuovo ambiente</strong>. Per questo, rispetto ai dinosauri, potevano <strong>resistere meglio ai cambiamenti climatici</strong>. I motivi sono <strong>5</strong>: il sangue caldo, le dimensioni, il rifugio, l'alimentazione e la cura dei cuccioli.",
      gruppi: [
        { titolo: "🛡️ I 5 motivi per cui i mammiferi resistettero meglio", mappa: ["sangue caldo", "più piccoli", "rifugio", "si sfamano con poco", "cura dei cuccioli"], fatti: [
          ["🌡️", "<strong>1. Il sangue caldo.</strong> I mammiferi hanno il <strong>sangue caldo</strong>: il loro corpo resta caldo anche quando fuori fa freddo. Per questo resistevano meglio ai <strong>cambiamenti climatici</strong>, anche al <strong>gelo</strong>. I dinosauri invece erano rettili, animali a <strong>sangue freddo</strong>: quando faceva freddo, il loro corpo si raffreddava."],
          ["🐭", "<strong>2. Le dimensioni.</strong> I mammiferi erano <strong>più piccoli</strong> dei dinosauri. Un animale piccolo si nasconde e si ripara più facilmente. I dinosauri, così grandi, faticavano a trovare un posto dove stare al riparo."],
          ["🕳️", "<strong>3. Il rifugio.</strong> Proprio perché erano piccoli, i mammiferi trovavano facilmente un <strong>rifugio</strong> per ripararsi: una tana, una buca, una grotta, un tronco cavo. Lì stavano al sicuro dal <strong>freddo</strong>, dal cattivo tempo e dai <strong>pericoli</strong>."],
          ["🥕", "<strong>4. L'alimentazione.</strong> I mammiferi riuscivano a <strong>sfamarsi con poco</strong>, con quello che trovavano. Ogni specie mangiava <strong>cibi diversi</strong>: chi foglie, radici e germogli, chi carne, chi un po' di tutto. Così non mangiavano tutti la stessa cosa e il cibo bastava. I dinosauri invece avevano bisogno di <strong>grandi quantità di cibo</strong>."],
          ["🍼", "<strong>5. La cura dei cuccioli.</strong> I mammiferi partorivano i piccoli, li <strong>allattavano</strong> e li proteggevano finché diventavano <strong>autonomi</strong>, cioè capaci di difendersi e di procurarsi il cibo da soli. Protetti dai genitori, più cuccioli riuscivano a crescere e a sopravvivere."]
        ] }
      ],
      domandeOrali: ["Perché i mammiferi resistettero meglio ai cambiamenti climatici? Di' i 5 motivi.", "Che cosa vuol dire avere il sangue caldo? Perché aiutò i mammiferi?", "Perché essere piccoli era un vantaggio?", "Dove trovavano rifugio i mammiferi, e da che cosa li proteggeva?", "Perché il modo di mangiare dei mammiferi li aiutò?", "Perché la cura dei cuccioli li aiutò a sopravvivere?", "Che cos'è l'adattamento ambientale?"],
      parole: "adattamento ambientale, cambiamenti climatici, sangue caldo, sangue freddo, gelo, dimensioni, rifugio, alimentazione, sfamarsi, cura dei cuccioli"
    },
    {
      id: "mammiferi", immagine: "mammiferi", nome: "Come sono i mammiferi", breveNome: "Come sono", icona: "🍼", colore: "#7a3b96",
      breve: "cuccioli, latte, pelliccia",
      riquadro: "I mammiferi <strong>partoriscono</strong> i loro piccoli, li <strong>allattano</strong> e se ne prendono cura. Quasi tutti hanno il corpo ricoperto di <strong>peli</strong> e <strong>pellicce</strong>.",
      gruppi: [
        { titolo: "👶 I cuccioli", fatti: [
          ["🥚", "A differenza dei dinosauri, i mammiferi <strong>non depongono le uova</strong>."],
          ["🐣", "I mammiferi <strong>partoriscono</strong> i loro piccoli."],
          ["🍼", "La mamma <strong>allatta</strong> i piccoli, cioè dà loro il suo latte."],
          ["🤱", "Si prendono cura dei piccoli finché diventano <strong>autonomi</strong>: capaci di difendersi e di procurarsi il cibo da soli."],
          ["🧥", "Quasi tutti hanno il corpo ricoperto di <strong>peli</strong> e <strong>pellicce</strong>."]
        ] },
        { titolo: "🍽️ Che cosa mangiano", fatti: [
          ["🌱", "Alcuni mangiano <strong>foglie, radici e germogli</strong>."],
          ["🥩", "Altri mangiano la <strong>carne</strong>."],
          ["🥗", "Altri ancora mangiano <strong>un po' di tutto</strong>."]
        ] }
      ],
      domandeOrali: ["I mammiferi depongono le uova?", "Che cosa vuol dire allattare?", "Fino a quando i mammiferi si prendono cura dei piccoli?", "Come è ricoperto il corpo dei mammiferi?", "Che cosa mangiano i mammiferi?"],
      parole: "partorire, allattare, autonomi, peli, pellicce, foglie, radici, germogli"
    }
  ],

  // Mappa concettuale (comune/mappa.js). Ogni freccia si legge come una frase.
  // concetti: id: [testo, x in % della larghezza, riga, colore]; il primo è il centro.
  // legami: [da, parola-legame, a] e, per una freccia curva, lo scostamento in pixel.
  mappaConcettuale: {
    larghezza: 130,
    concetti: {
      era: ["era terziaria", 50, 0, "#8a5a14"],
      estinzione: ["estinzione dei dinosauri", 13, 0, "#8a5a14"],
      scimmie: ["scimmie", 87, 0, "#8a5a14"],
      alberi: ["grandi alberi: faggi e querce", 25, 1.7, "#8a5a14"],
      ginkgo: ["Ginkgo biloba", 10, 3.3, "#8a5a14"],
      fossile: ["fossile vivente", 10, 4.9, "#8a5a14"],
      mammiferi: ["mammiferi", 58, 3.6, "#7a3b96"],
      partoriscono: ["partoriscono e allattano", 26, 3.6, "#7a3b96"],
      peli: ["peli e pellicce", 58, 5.2, "#7a3b96"],
      caldo: ["sangue caldo", 90, 1.8, "#1f6f9f"],
      piccoli: ["più piccoli", 90, 2.7, "#1f6f9f"],
      rifugio: ["un rifugio", 90, 3.6, "#1f6f9f"],
      poco: ["poco cibo", 90, 4.5, "#1f6f9f"],
      cuccioli: ["i cuccioli", 90, 5.4, "#1f6f9f"]
    },
    legami: [
      ["estinzione", "dà inizio all'", "era"],
      ["era", "ha come protagoniste le", "scimmie"],
      ["era", "vede la Terra coperta di", "alberi"],
      ["alberi", "fino a oggi è arrivato il", "ginkgo"],
      ["ginkgo", "è un", "fossile"],
      ["era", "vede moltiplicarsi i", "mammiferi"],
      ["mammiferi", "non depongono uova, ma", "partoriscono"],
      ["mammiferi", "hanno il corpo coperto di", "peli"],
      ["mammiferi", "hanno il", "caldo"],
      ["mammiferi", "sono", "piccoli"],
      ["mammiferi", "trovano", "rifugio"],
      ["mammiferi", "si sfamano con", "poco"],
      ["mammiferi", "proteggono", "cuccioli"]
    ]
  },

  giochi: {
    quale: { nome: "Di che cosa si parla?" },
    coppie: { nome: "Abbina parola e significato", elenco: [
      ["🌡️ sangue caldo", "aiuta a resistere al gelo"],
      ["🍼 allattare", "dare il latte ai piccoli"],
      ["🤱 autonomi", "capaci di cavarsela da soli"],
      ["🌿 Ginkgo biloba", "fossile vivente"],
      ["🔬 adattamento", "capacità di sopravvivere dove si abita"],
      ["🕳️ rifugio", "posto dove ripararsi"],
      ["🐒 scimmie", "protagoniste dell'era terziaria"],
      ["☄️ estinzione", "scomparsa di una specie"]
    ] }
  },

  immagini: {
    terra: {"file": "immagini/terra.jpg", "w": 750, "h": 1000, "descrizione": "Un Ginkgo biloba in autunno: le sue foglie diventano gialle come l'oro.", "autore": "Benjamin Ceci", "licenza": "Pubblico dominio", "pagina": "https://commons.wikimedia.org/wiki/File:A_golden_Ginkgo_biloba_in_autumn.jpg"},
    sopravvivenza: {"file": "immagini/sopravvivenza.jpg", "w": 1000, "h": 619, "descrizione": "Una volpe nella neve: il sangue caldo e la pelliccia aiutano i mammiferi a resistere al gelo.", "autore": "Veikkovart", "licenza": "CC BY-SA 4.0", "licenzaUrl": "https://creativecommons.org/licenses/by-sa/4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Red_fox_in_snow,_Estonia.jpg"},
    mammiferi: {"file": "immagini/mammiferi.jpg", "w": 752, "h": 1000, "descrizione": "Una mamma macaco allatta il suo piccolo.", "autore": "Krishna k. sahh", "licenza": "CC0", "licenzaUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "pagina": "https://commons.wikimedia.org/wiki/File:Rhesus_macaque_nursing_an_infant_on_a_forest_floor_in_Shivapuri.jpg"}
  },

  domande: {
    terra: [
      S("Quando inizia l'era terziaria?", ["65 milioni di anni fa", "2 milioni di anni fa", "245 milioni di anni fa"], "L'era terziaria inizia 65 milioni di anni fa, dopo l'estinzione dei dinosauri."),
      S("Quando finisce l'era terziaria?", ["2 milioni di anni fa", "65 milioni di anni fa", "100 anni fa"], "L'era terziaria finisce 2 milioni di anni fa. Poi comincia l'era quaternaria."),
      S("Quanto dura l'era terziaria?", ["Circa 63 milioni di anni", "Circa 63 anni", "Circa 4 miliardi di anni"], "Da 65 a 2 milioni di anni fa passano 63 milioni di anni."),
      S("Quale era viene subito prima dell'era terziaria?", ["L'era secondaria", "L'era quaternaria", "L'era arcaica"], "Prima c'è l'era secondaria, quella dei dinosauri. Poi viene la terziaria."),
      S("Chi sono i protagonisti dell'era terziaria?", ["Le scimmie", "I dinosauri", "I primi pesci"], "Nell'era terziaria i protagonisti sono le scimmie, che sono mammiferi."),
      S("Che cosa successe sulla Terra dopo l'estinzione dei dinosauri?", ["Si ricoprì di nuovo di grandi alberi", "Diventò tutta un deserto", "Fu coperta per sempre dal ghiaccio"], "La Terra si ricoprì di nuovo di alberi di grandi dimensioni."),
      S("Quali alberi crescevano nell'era terziaria?", ["Faggi e querce", "Palme di plastica", "Solo cactus"], "Il libro ricorda i faggi e le querce: alberi grandi."),
      S("Quali animali diventarono sempre più numerosi nell'era terziaria?", ["I mammiferi e gli uccelli", "I dinosauri", "I trilobiti"], "I mammiferi e gli uccelli sopravvissuti diventarono sempre più numerosi."),
      S("Quale albero di quei tempi è arrivato fino ai giorni nostri?", ["Il Ginkgo biloba", "Il baobab di plastica", "L'albero di Natale"], "Il Ginkgo biloba è sopravvissuto fino a oggi."),
      S("Perché il Ginkgo biloba è chiamato «fossile vivente»?", ["Perché esiste da tantissimo tempo ed è ancora vivo", "Perché è fatto di pietra", "Perché cresce solo nei musei"], "Il Ginkgo esisteva già 245 milioni di anni fa e cresce ancora oggi."),
      S("Quando comparvero i primi Ginkgo biloba?", ["Circa 245 milioni di anni fa", "Circa 2 milioni di anni fa", "Circa 100 anni fa"], "I primi Ginkgo comparvero circa 245 milioni di anni fa, quando c'erano già i dinosauri."),
      S("Che cosa formano in autunno le foglie cadute del Ginkgo?", ["Un tappeto giallo brillante", "Un tappeto blu", "Un mucchio di neve"], "Le foglie gialle sembrano un tappeto d'oro ai piedi dell'albero."),
      S("A che cosa somigliano le foglie del Ginkgo viste da vicino?", ["A minuscoli ventagli", "A piccole stelle", "A cuori rossi"], "Le foglie del Ginkgo hanno la forma di piccoli ventagli."),
      V("L'era terziaria viene dopo l'era dei dinosauri.", true, "Sì: viene dopo l'era secondaria, quando i dinosauri si erano già estinti."),
      V("Nell'era terziaria i dinosauri erano i protagonisti.", false, "No: i dinosauri si erano estinti. I protagonisti sono le scimmie."),
      V("Il Ginkgo biloba esiste ancora oggi.", true, "Sì: è sopravvissuto fino ai giorni nostri, per questo è un fossile vivente."),
      V("Dopo l'estinzione dei dinosauri sulla Terra non crebbero più alberi.", false, "No: la Terra si ricoprì di nuovo di grandi alberi, come faggi e querce.")
    ],
    sopravvivenza: [
      S("Perché i mammiferi riuscirono a sopravvivere?", ["Si adattarono al nuovo ambiente", "Erano più grandi dei dinosauri", "Vivevano solo nello spazio"], "Svilupparono strategie e caratteristiche fisiche per adattarsi al nuovo ambiente."),
      S("Che cos'è l'adattamento ambientale?", ["La capacità di sopravvivere nel luogo in cui si abita", "Il modo di costruire una casa", "Un tipo di albero"], "Un animale adattato riesce a vivere bene nel suo ambiente."),
      S("Un animale riesce a sopravvivere bene nel luogo in cui abita. Come si dice?", ["Che è adattato al suo ambiente", "Che è estinto", "Che è a sangue freddo"], "L'adattamento ambientale è proprio la capacità di sopravvivere nel luogo in cui si abita."),
      V("Un animale con una pelliccia folta è adattato a vivere dove fa freddo.", true, "Sì: la pelliccia lo tiene al caldo. È un esempio di adattamento ambientale."),
      S("Che tipo di sangue hanno i mammiferi?", ["Sangue caldo", "Sangue freddo", "Nessun sangue"], "I mammiferi hanno il sangue caldo, come noi."),
      S("Che tipo di sangue hanno i rettili?", ["Sangue freddo", "Sangue caldo", "Sangue blu"], "I rettili, come i dinosauri, sono animali a sangue freddo."),
      S("Perché il sangue caldo aiutò i mammiferi?", ["Resistevano meglio al gelo e ai cambiamenti del clima", "Li faceva diventare giganti", "Li faceva volare"], "Con il sangue caldo i mammiferi sopportavano anche il freddo."),
      S("Perché essere piccoli era un vantaggio per i mammiferi?", ["Trovavano più facilmente un rifugio", "Potevano mangiare i dinosauri", "Non avevano mai fame"], "Un animale piccolo trova più facilmente un posto dove ripararsi."),
      S("Di quanto cibo avevano bisogno i dinosauri?", ["Di grandi quantità", "Di pochissimo", "Di niente"], "I dinosauri erano grandi e avevano bisogno di tanto cibo."),
      S("Come riuscivano a sfamarsi i mammiferi?", ["Con quel poco che trovavano", "Solo con tanta carne", "Solo con il latte per tutta la vita"], "I mammiferi riuscivano a sfamarsi anche con poco."),
      S("Quale di queste cose aiutò i mammiferi a sopravvivere?", ["La cura dei cuccioli", "Le uova giganti", "Il sangue freddo"], "Il libro dice che aiutarono le dimensioni, il modo di mangiare e la cura dei cuccioli."),
      S("Secondo il libro, perché si estinsero i dinosauri?", ["Avevano il sangue freddo e bisogno di tanto cibo", "Erano troppo piccoli", "Mangiavano troppo poco"], "Il sangue freddo e il bisogno di tanto cibo li misero in difficoltà."),
      S("Che cosa vuol dire «rifugio»?", ["Un posto dove ripararsi", "Un tipo di cibo", "Un albero dell'era terziaria"], "Un rifugio può essere una tana, una buca o un cespuglio."),
      S("Quale di queste è una caratteristica dei mammiferi che li aiutò?", ["Erano più piccoli dei dinosauri", "Avevano il sangue freddo", "Avevano bisogno di tantissimo cibo"], "Essere piccoli li aiutò a trovare rifugio."),
      S("Che cosa vuol dire che i mammiferi hanno il sangue caldo?", ["Il loro corpo resta caldo anche quando fuori fa freddo", "Il loro sangue bolle", "Hanno sempre la febbre"], "Il corpo dei mammiferi si mantiene caldo da solo, anche d'inverno."),
      S("Che cosa succedeva al corpo dei dinosauri quando faceva freddo?", ["Si raffreddava", "Si scaldava di più", "Diventava piccolo"], "I dinosauri erano a sangue freddo: con il freddo il loro corpo si raffreddava."),
      S("Dove trovavano rifugio i piccoli mammiferi?", ["In tane, buche, grotte e tronchi cavi", "Sulle nuvole", "Dentro le uova dei dinosauri"], "Erano piccoli, quindi entravano in tanti nascondigli."),
      S("Da che cosa li proteggeva il rifugio?", ["Dal freddo, dal cattivo tempo e dai pericoli", "Dalla fame", "Dalla luce della luna"], "Nel rifugio i mammiferi stavano al sicuro e al caldo."),
      S("Perché era utile che ogni specie di mammiferi mangiasse cibi diversi?", ["Non mangiavano tutti la stessa cosa e il cibo bastava", "Così diventavano giganti", "Così non dovevano mai mangiare"], "Chi mangiava foglie, chi carne, chi un po' di tutto: il cibo bastava per tutti."),
      S("Perché la cura dei cuccioli aiutò i mammiferi a sopravvivere?", ["Protetti dai genitori, più cuccioli crescevano", "I cuccioli nascevano già grandi", "I cuccioli cacciavano i dinosauri"], "I genitori allattavano e proteggevano i piccoli finché erano autonomi."),
      S("Quale di questi NON è uno dei motivi per cui i mammiferi resistettero meglio?", ["Erano più grandi dei dinosauri", "Avevano il sangue caldo", "Si prendevano cura dei cuccioli"], "I mammiferi erano più piccoli dei dinosauri, e questo fu un vantaggio."),
      V("Il rifugio proteggeva i mammiferi dal freddo e dai pericoli.", true, "Sì: in una tana o in una buca stavano al riparo."),
      V("I mammiferi lasciavano soli i cuccioli appena nati.", false, "No: li allattavano e li proteggevano finché diventavano autonomi, e così più cuccioli sopravvivevano."),
      V("I mammiferi resistevano meglio al gelo dei dinosauri.", true, "Sì: grazie al sangue caldo resistevano meglio al freddo."),
      V("I dinosauri erano animali a sangue caldo.", false, "No: erano rettili, animali a sangue freddo."),
      V("I mammiferi avevano bisogno di grandi quantità di cibo, più dei dinosauri.", false, "No: i mammiferi riuscivano a sfamarsi con poco. A loro bastava quello che trovavano."),
      V("Ogni specie di mammiferi si nutriva con cibi diversi.", true, "Sì: chi mangiava foglie, chi carne, chi un po' di tutto."),
      V("I mammiferi erano più grandi dei dinosauri.", false, "No: erano più piccoli, e per questo trovavano più facilmente un rifugio.")
    ],
    mammiferi: [
      S("Come nascono i piccoli dei mammiferi?", ["La mamma li partorisce", "Escono da un uovo", "Crescono sugli alberi"], "I mammiferi partoriscono i loro piccoli: non depongono le uova."),
      S("Che cosa vuol dire «allattare»?", ["Dare il proprio latte ai piccoli", "Insegnare a nuotare", "Costruire un nido"], "La mamma dei mammiferi nutre i piccoli con il suo latte."),
      S("Fino a quando i mammiferi si prendono cura dei piccoli?", ["Finché diventano autonomi", "Solo per un'ora", "Non se ne prendono cura"], "I genitori li curano finché sanno difendersi e trovare il cibo da soli."),
      S("Che cosa vuol dire che un cucciolo è «autonomo»?", ["Sa difendersi e procurarsi il cibo da solo", "Dorme tutto il giorno", "Non ha ancora i peli"], "Un cucciolo autonomo non ha più bisogno dei genitori."),
      S("Come è ricoperto il corpo di quasi tutti i mammiferi?", ["Di peli e pellicce", "Di squame", "Di piume"], "Peli e pellicce sono tipici dei mammiferi. Le squame le hanno i rettili, le piume gli uccelli."),
      S("In che cosa i mammiferi sono diversi dai dinosauri?", ["Non depongono le uova", "Hanno il sangue freddo", "Sono tutti giganti"], "I dinosauri deponevano le uova, i mammiferi partoriscono i piccoli."),
      S("Quali di questi cibi mangiano alcuni mammiferi?", ["Foglie, radici e germogli", "Sassi e sabbia", "Plastica e vetro"], "Alcuni mammiferi si nutrono di parti delle piante."),
      S("Un mammifero che mangia un po' di tutto mangia…", ["sia piante sia carne", "solo foglie", "solo carne"], "Alcuni mammiferi mangiano un po' di tutto, come facciamo noi."),
      S("Quale di questi animali è un mammifero?", ["La scimmia", "Il coccodrillo", "La lucertola"], "La scimmia partorisce i piccoli, li allatta e ha i peli. Coccodrillo e lucertola sono rettili."),
      S("Tra volpe, serpente e tartaruga, quale è un mammifero?", ["La volpe", "Il serpente", "La tartaruga"], "La volpe ha la pelliccia e allatta i cuccioli: è un mammifero."),
      S("Una mamma macaco dà il latte al suo piccolo. Che animale è il macaco?", ["Un mammifero", "Un rettile", "Un uccello"], "Solo i mammiferi allattano i piccoli. Il macaco è una scimmia."),
      S("Che cosa imparano i piccoli prima di diventare autonomi?", ["A difendersi e a procurarsi il cibo", "A deporre le uova", "A cambiare colore"], "Quando sanno difendersi e trovare il cibo, possono vivere da soli."),
      V("I mammiferi depongono le uova.", false, "No: i mammiferi partoriscono i loro piccoli."),
      V("La mamma dei mammiferi allatta i suoi piccoli.", true, "Sì: li nutre con il suo latte."),
      V("Quasi tutti i mammiferi hanno peli o pelliccia.", true, "Sì: peli e pellicce sono tipici dei mammiferi e li tengono al caldo."),
      V("Tutti i mammiferi mangiano solo carne.", false, "No: alcuni mangiano piante, altri carne, altri un po' di tutto."),
      V("I mammiferi abbandonano i piccoli appena nati.", false, "No: se ne prendono cura finché diventano autonomi.")
    ]
  }
};
