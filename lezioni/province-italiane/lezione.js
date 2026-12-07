// Tutti i testi della lezione sono in questo file.
// Le domande sono costruite in fondo, a partire dall'elenco delle regioni.
// Province e città metropolitane al 1° gennaio 2026 (fonte: ISTAT).
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

// province: [sigla, nome, "cm" se è una città metropolitana]
// capoluogo: sigla del capoluogo di regione
// di / in: per costruire le frasi («del Lazio», «nel Lazio»)
const REGIONI = [
  { nome: "Piemonte", area: "nord", capoluogo: "TO", di: "del Piemonte", in: "in Piemonte",
    province: [["AL", "Alessandria"], ["AT", "Asti"], ["BI", "Biella"], ["CN", "Cuneo"], ["NO", "Novara"], ["TO", "Torino", "cm"], ["VB", "Verbano-Cusio-Ossola"], ["VC", "Vercelli"]] },
  { nome: "Valle d'Aosta", area: "nord", capoluogo: "AO", di: "della Valle d'Aosta", in: "in Valle d'Aosta",
    province: [["AO", "Aosta"]] },
  { nome: "Lombardia", area: "nord", capoluogo: "MI", di: "della Lombardia", in: "in Lombardia",
    province: [["BG", "Bergamo"], ["BS", "Brescia"], ["CO", "Como"], ["CR", "Cremona"], ["LC", "Lecco"], ["LO", "Lodi"], ["MN", "Mantova"], ["MI", "Milano", "cm"], ["MB", "Monza e Brianza"], ["PV", "Pavia"], ["SO", "Sondrio"], ["VA", "Varese"]] },
  { nome: "Trentino-Alto Adige", area: "nord", capoluogo: "TN", di: "del Trentino-Alto Adige", in: "in Trentino-Alto Adige",
    province: [["BZ", "Bolzano"], ["TN", "Trento"]] },
  { nome: "Veneto", area: "nord", capoluogo: "VE", di: "del Veneto", in: "in Veneto",
    province: [["BL", "Belluno"], ["PD", "Padova"], ["RO", "Rovigo"], ["TV", "Treviso"], ["VE", "Venezia", "cm"], ["VR", "Verona"], ["VI", "Vicenza"]] },
  { nome: "Friuli-Venezia Giulia", area: "nord", capoluogo: "TS", di: "del Friuli-Venezia Giulia", in: "in Friuli-Venezia Giulia",
    province: [["GO", "Gorizia"], ["PN", "Pordenone"], ["TS", "Trieste"], ["UD", "Udine"]] },
  { nome: "Liguria", area: "nord", capoluogo: "GE", di: "della Liguria", in: "in Liguria",
    province: [["GE", "Genova", "cm"], ["IM", "Imperia"], ["SP", "La Spezia"], ["SV", "Savona"]] },
  { nome: "Emilia-Romagna", area: "nord", capoluogo: "BO", di: "dell'Emilia-Romagna", in: "in Emilia-Romagna",
    province: [["BO", "Bologna", "cm"], ["FE", "Ferrara"], ["FC", "Forlì-Cesena"], ["MO", "Modena"], ["PR", "Parma"], ["PC", "Piacenza"], ["RA", "Ravenna"], ["RE", "Reggio Emilia"], ["RN", "Rimini"]] },
  { nome: "Toscana", area: "centro", capoluogo: "FI", di: "della Toscana", in: "in Toscana",
    province: [["AR", "Arezzo"], ["FI", "Firenze", "cm"], ["GR", "Grosseto"], ["LI", "Livorno"], ["LU", "Lucca"], ["MS", "Massa-Carrara"], ["PI", "Pisa"], ["PT", "Pistoia"], ["PO", "Prato"], ["SI", "Siena"]] },
  { nome: "Umbria", area: "centro", capoluogo: "PG", di: "dell'Umbria", in: "in Umbria",
    province: [["PG", "Perugia"], ["TR", "Terni"]] },
  { nome: "Marche", area: "centro", capoluogo: "AN", di: "delle Marche", in: "nelle Marche",
    province: [["AN", "Ancona"], ["AP", "Ascoli Piceno"], ["FM", "Fermo"], ["MC", "Macerata"], ["PU", "Pesaro e Urbino"]] },
  { nome: "Lazio", area: "centro", capoluogo: "RM", di: "del Lazio", in: "nel Lazio",
    province: [["FR", "Frosinone"], ["LT", "Latina"], ["RI", "Rieti"], ["RM", "Roma", "cm"], ["VT", "Viterbo"]] },
  { nome: "Abruzzo", area: "sud", capoluogo: "AQ", di: "dell'Abruzzo", in: "in Abruzzo",
    province: [["CH", "Chieti"], ["AQ", "L'Aquila"], ["PE", "Pescara"], ["TE", "Teramo"]] },
  { nome: "Molise", area: "sud", capoluogo: "CB", di: "del Molise", in: "in Molise",
    province: [["CB", "Campobasso"], ["IS", "Isernia"]] },
  { nome: "Campania", area: "sud", capoluogo: "NA", di: "della Campania", in: "in Campania",
    province: [["AV", "Avellino"], ["BN", "Benevento"], ["CE", "Caserta"], ["NA", "Napoli", "cm"], ["SA", "Salerno"]] },
  { nome: "Puglia", area: "sud", capoluogo: "BA", di: "della Puglia", in: "in Puglia",
    province: [["BA", "Bari", "cm"], ["BT", "Barletta-Andria-Trani"], ["BR", "Brindisi"], ["FG", "Foggia"], ["LE", "Lecce"], ["TA", "Taranto"]] },
  { nome: "Basilicata", area: "sud", capoluogo: "PZ", di: "della Basilicata", in: "in Basilicata",
    province: [["MT", "Matera"], ["PZ", "Potenza"]] },
  { nome: "Calabria", area: "sud", capoluogo: "CZ", di: "della Calabria", in: "in Calabria",
    province: [["CZ", "Catanzaro"], ["CS", "Cosenza"], ["KR", "Crotone"], ["RC", "Reggio Calabria", "cm"], ["VV", "Vibo Valentia"]] },
  { nome: "Sicilia", area: "isole", capoluogo: "PA", di: "della Sicilia", in: "in Sicilia",
    province: [["AG", "Agrigento"], ["CL", "Caltanissetta"], ["CT", "Catania", "cm"], ["EN", "Enna"], ["ME", "Messina", "cm"], ["PA", "Palermo", "cm"], ["RG", "Ragusa"], ["SR", "Siracusa"], ["TP", "Trapani"]] },
  { nome: "Sardegna", area: "isole", capoluogo: "CA", di: "della Sardegna", in: "in Sardegna",
    province: [["CA", "Cagliari", "cm"], ["OT", "Gallura Nord-Est Sardegna"], ["VS", "Medio Campidano"], ["NU", "Nuoro"], ["OG", "Ogliastra"], ["OR", "Oristano"], ["SS", "Sassari", "cm"], ["CI", "Sulcis Iglesiente"]] }
];

const AREE = [
  { id: "nord", nome: "Italia settentrionale", breveNome: "Nord", icona: "🏔️", colore: "#1f6f9f" },
  { id: "centro", nome: "Italia centrale", breveNome: "Centro", icona: "🏛️", colore: "#2b7a3b" },
  { id: "sud", nome: "Italia meridionale", breveNome: "Sud", icona: "☀️", colore: "#b3402a" },
  { id: "isole", nome: "Italia insulare", breveNome: "Isole", icona: "🏝️", colore: "#7a3fa0" }
];

// ---------- piccoli aiuti per costruire testi e domande ----------
const regioniDi = (area) => REGIONI.filter((r) => r.area === area);
const nomeDi = (sigla) => REGIONI.flatMap((r) => r.province).find((p) => p[0] === sigla)[1];
const ente = (p) => (p[2] ? "città metropolitana di " : "provincia di ") + p[1];
// province il cui nome non è quello di una sola città
const NON_CITTA = ["VB", "MB", "FC", "MS", "PU", "BT", "OT", "VS", "OG", "CI"];
const plurale = (n, uno, tanti) => `${n} ${n === 1 ? uno : tanti}`;
// prende n elementi diversi da «escluso», partendo dalla posizione dopo «da» (sempre gli stessi)
function altri(lista, escluso, da, n) {
  const pool = lista.filter((x) => x !== escluso);
  return Array.from({ length: Math.min(n, pool.length) }, (_, k) => pool[(da + k) % pool.length]);
}

function fatto(r, p) {
  const capoluogo = p[0] === r.capoluogo;
  return [capoluogo ? "⭐" : "📍",
    `<strong>${p[0]}</strong> ${p[1]}${p[2] ? " <small>(città metropolitana)</small>" : ""}`];
}

function argomentoDi(a) {
  const regioni = regioniDi(a.id);
  const quante = regioni.reduce((t, r) => t + r.province.length, 0);
  return {
    ...a,
    breve: `${plurale(regioni.length, "regione", "regioni")} · ${quante} province`,
    immagine: a.id,
    riquadro: `<strong>${plurale(regioni.length, "regione", "regioni")}</strong> e <strong>${quante} province</strong><br>⭐ = capoluogo di regione`,
    gruppi: regioni.map((r) => ({
      titolo: `${r.nome} <small>(${r.province.length})</small>`,
      fatti: r.province.map((p) => fatto(r, p))
    })),
    domandeOrali: [
      `Quali regioni ci sono nell'${a.nome}?`,
      "Per ogni regione, di' le province con la loro sigla.",
      "Qual è il capoluogo di ogni regione?"
    ]
  };
}

function domandeDi(area) {
  const domande = [];
  const regioni = regioniDi(area);
  const sigleArea = regioni.flatMap((r) => r.province.map((p) => p[0]));
  const nomiRegioni = [...regioni.map((r) => r.nome), ...REGIONI.map((r) => r.nome)]
    .filter((n, i, l) => l.indexOf(n) === i);
  let conta = 0;

  regioni.forEach((r, ir) => {
    const sigle = r.province.map((p) => p[0]);
    const vicine = (sigla, i, n) => {
      const stessa = altri(sigle, sigla, i, n);
      return [...stessa, ...altri(sigleArea.filter((s) => !sigle.includes(s)), null, i + ir * 3, n - stessa.length)];
    };
    const elenco = r.province.map((p) => `${p[1]} (${p[0]})`).join(", ");

    // domande sulla regione
    const cap = nomeDi(r.capoluogo);
    // le risposte sbagliate devono essere nomi di città (non «Medio Campidano» o «Monza e Brianza»)
    const citta = (s) => !NON_CITTA.includes(s);
    const altreCitta = [...altri(sigle.filter(citta), r.capoluogo, ir, 2),
      ...altri(sigleArea.filter((s) => citta(s) && !sigle.includes(s)), null, ir * 3, 2)].slice(0, 2);
    domande.push(S(`Qual è il capoluogo di regione ${r.di}?`,
      [cap, ...altreCitta.map(nomeDi)],
      `${cap} (${r.capoluogo}) è il capoluogo ${r.di}. È la città dove ha sede il governo della regione.`));
    const n = r.province.length;
    domande.push(S(`Quante province ci sono ${r.in}, contando anche le città metropolitane?`,
      [String(n), String(n + 1), String(n > 1 ? n - 1 : n + 2)],
      `${r.in[0].toUpperCase() + r.in.slice(1)} ${n === 1 ? "c'è" : "ci sono"} ${plurale(n, "provincia", "province")}: ${elenco}.`));

    // tre domande per ogni provincia
    r.province.forEach((p, i) => {
      const [sigla, nome] = p;
      domande.push(S(`Qual è la sigla della ${ente(p)}?`,
        [sigla, ...vicine(sigla, i, 2)],
        `La ${ente(p)} è ${r.in} e ha la sigla <strong>${sigla}</strong>.`));

      const regioniSbagliate = altri(nomiRegioni, r.nome, i, 2);
      domande.push(S(`In quale regione si trova la ${ente(p)}?`,
        [r.nome, ...regioniSbagliate],
        `${nome} (${sigla}) è una delle ${plurale(n, "provincia", "province")} ${r.di}. Il capoluogo di regione è ${cap}.`));

      // vero e falso alternati, per avere più o meno metà veri e metà falsi
      const vero = conta++ % 2 === 0;
      const falsa = vicine(sigla, i, 1)[0];
      domande.push(vero
        ? V(`${sigla} è la sigla della ${ente(p)}.`, true,
            `Esatto: <strong>${sigla}</strong> sta per ${nome}, ${r.in}.`)
        : V(`${falsa} è la sigla della ${ente(p)}.`, false,
            `${falsa} è la sigla di ${nomeDi(falsa)}. La sigla di ${nome} è <strong>${sigla}</strong>.`));
    });
  });
  return domande;
}

const LEZIONE = {
  id: "province-italiane",
  icona: "🗺️",
  occhiello: "Geografia · Le regioni d'Italia",
  titolo: "Le <em>province</em> d'Italia",
  sottotitolo: "Regione per regione: dove sono, come si chiamano e qual è la loro sigla",
  tema: {
    accento: "#1d6b8f",
    testa: ["#0c2a3d", "#165a78", "#2a8fa8"],
    evidenza: "#ffd24a"
  },

  argomenti: AREE.map(argomentoDi),

  giochi: {
    quale: { nome: "In quale parte d'Italia si trova?" },
    coppie: {
      nome: "Abbina sigla e provincia",
      elenco: REGIONI.flatMap((r) => r.province.map((p) => [p[0], p[1]]))
    }
  },

  immagini: Object.fromEntries(AREE.map((a) => [a.id, {
    file: `immagini/${a.id}.svg`,
    w: 1000,
    h: { nord: 659, centro: 1011, sud: 1191, isole: 843 }[a.id],
    descrizione: `${a.nome}: le province con la loro sigla. Le linee scure sono i confini tra le regioni.`,
    autore: "Confini: ISTAT, tramite openpolis/geojson-italy",
    licenza: "CC BY 4.0",
    licenzaUrl: "https://creativecommons.org/licenses/by/4.0/deed.it",
    pagina: "https://github.com/openpolis/geojson-italy"
  }])),

  domande: Object.fromEntries(AREE.map((a) => [a.id, domandeDi(a.id)]))
};
