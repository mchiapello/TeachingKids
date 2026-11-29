// Tutti i testi del sito sono qui: per correggerli o adattarli al libro di scuola
// basta modificare questo file.
//
const ERE = [
  {
    id: "arcaica",
    nome: "Era arcaica",
    altroNome: "Archeozoica",
    icona: "🌋",
    colore: "#b3402a",
    descrizione: "La Terra appena nata, con lava, vulcani, fulmini e meteoriti (disegno al computer)",
    quando: "Da 4 miliardi e mezzo a 540 milioni di anni fa",
    quandoBreve: "4,5 miliardi → 540 milioni",
    durata: "circa 4 miliardi di anni: è la più lunga di tutte!",
    terra: [
      ["🔥", "All'inizio la Terra era una palla infuocata."],
      ["🪨", "Piano piano si raffreddò e si formò una crosta dura di roccia."],
      ["🌋", "C'erano tantissimi vulcani che buttavano fuori lava, gas e vapore."],
      ["🌧️", "Il vapore formò le nuvole: piovve per moltissimo tempo e nacquero gli oceani."]
    ],
    viventi: [
      ["🌊", "La vita nacque nell'acqua del mare."],
      ["🦠", "I primi esseri viventi erano batteri, piccolissimi e fatti di una sola cellula."],
      ["🌿", "Alcuni batteri, le alghe azzurre, iniziarono a produrre ossigeno."],
      ["🪼", "Alla fine dell'era comparvero i primi animali semplici, come spugne e meduse."]
    ],
    parole: "fuoco, vulcani, oceani, batteri"
  },
  {
    id: "primaria",
    nome: "Era primaria",
    altroNome: "Paleozoica",
    icona: "🐟",
    colore: "#1f6f9f",
    descrizione: "Modello di museo: un trilobite sul fondo del mare, tra coralli e conchiglie",
    quando: "Da 540 a 250 milioni di anni fa",
    quandoBreve: "540 → 250 milioni",
    durata: "circa 290 milioni di anni",
    terra: [
      ["🧩", "Le terre emerse si spostarono lentamente."],
      ["🗺️", "Alla fine si unirono in un unico grande continente: la Pangea."],
      ["🌳", "Crebbero enormi foreste di felci giganti."],
      ["⚫", "Le piante morte, sepolte per milioni di anni, diventarono carbone."]
    ],
    viventi: [
      ["🐚", "Il mare si riempì di invertebrati (animali senza scheletro interno), come i trilobiti."],
      ["🐟", "Comparvero i pesci, i primi animali vertebrati (con la colonna vertebrale)."],
      ["🌱", "Le piante conquistarono la terraferma, e arrivarono anche gli insetti."],
      ["🐸", "Alcuni animali uscirono dall'acqua: nacquero gli anfibi e poi i primi rettili."],
      ["💀", "L'era finì con una grande estinzione: moltissimi esseri viventi scomparvero."]
    ],
    parole: "Pangea, pesci, anfibi, foreste"
  },
  {
    id: "secondaria",
    nome: "Era secondaria",
    altroNome: "Mesozoica",
    icona: "🦕",
    colore: "#2e7d46",
    descrizione: "Un brontosauro sulla riva e due coccodrilli (quadro di circa cento anni fa)",
    quando: "Da 250 a 65 milioni di anni fa",
    quandoBreve: "250 → 65 milioni",
    durata: "circa 185 milioni di anni",
    terra: [
      ["✂️", "La Pangea si spezzò e i continenti iniziarono ad allontanarsi."],
      ["🌊", "Tra un continente e l'altro si formarono nuovi mari e oceani."],
      ["☀️", "Il clima era caldo quasi dappertutto."],
      ["☄️", "Alla fine dell'era un enorme meteorite colpì la Terra; ci furono anche grandi eruzioni."]
    ],
    viventi: [
      ["🦖", "Fu l'era dei rettili: i dinosauri dominavano la Terra."],
      ["🦅", "Altri rettili volavano (pterosauri) o nuotavano nel mare."],
      ["🐁", "Comparvero i primi mammiferi, piccoli come topolini."],
      ["🪶", "Comparvero i primi uccelli."],
      ["🌸", "C'erano tante conifere (come i pini) e spuntarono le prime piante con i fiori."],
      ["💀", "Alla fine dell'era i dinosauri si estinsero."]
    ],
    parole: "dinosauri, Pangea che si divide, meteorite"
  },
  {
    id: "terziaria",
    nome: "Era terziaria",
    altroNome: "Cenozoica",
    icona: "⛰️",
    colore: "#8a5a14",
    descrizione: "Disegno: un lago tra le foreste, con animali di milioni di anni fa",
    quando: "Da 65 a 2 milioni di anni fa",
    quandoBreve: "65 → 2 milioni",
    durata: "circa 63 milioni di anni",
    terra: [
      ["🌍", "I continenti si spostarono fino quasi alla posizione di oggi."],
      ["⛰️", "Scontrandosi, spinsero in alto le rocce: nacquero grandi catene di montagne."],
      ["🏔️", "Si formarono le Alpi, gli Appennini e l'Himalaya."],
      ["🌾", "Il clima diventò più fresco e secco, e si estesero le praterie."]
    ],
    viventi: [
      ["🐘", "Senza più dinosauri, i mammiferi si diffusero ovunque e diventarono anche molto grandi."],
      ["🐦", "Si diffusero molte specie di uccelli."],
      ["🌼", "Si diffusero le piante con i fiori e le erbe."],
      ["🐒", "Comparvero le scimmie."],
      ["🚶", "In Africa comparvero i primi ominidi, come l'australopiteco, che camminava su due gambe."]
    ],
    parole: "montagne, mammiferi, scimmie, australopiteco"
  },
  {
    id: "quaternaria",
    nome: "Era quaternaria",
    altroNome: "Neozoica",
    icona: "🦣",
    colore: "#5b3f99",
    descrizione: "Mammut lanosi nella neve (quadro di circa cento anni fa)",
    quando: "Da 2 milioni di anni fa fino a oggi",
    quandoBreve: "2 milioni → oggi",
    durata: "circa 2 milioni di anni: è la più breve, e ci viviamo dentro!",
    terra: [
      ["❄️", "Ci furono le glaciazioni: periodi di grande freddo, con i ghiacci che coprivano molte terre."],
      ["🌤️", "Tra una glaciazione e l'altra c'erano periodi più caldi."],
      ["🏞️", "Quando i ghiacci si sciolsero, si formarono molti laghi e il livello del mare salì."],
      ["🌍", "La Terra prese l'aspetto che vediamo oggi."]
    ],
    viventi: [
      ["🦣", "Vivevano animali adatti al freddo, come il mammut e il rinoceronte lanoso."],
      ["🐅", "C'era anche la tigre dai denti a sciabola."],
      ["🧑", "Comparve e si evolse l'essere umano (il genere Homo)."],
      ["🔥", "Gli esseri umani costruirono utensili e impararono a usare il fuoco."],
      ["🧠", "Per ultimo comparve l'Homo sapiens: la nostra specie."]
    ],
    parole: "glaciazioni, mammut, essere umano"
  }
];
