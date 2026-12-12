// Tutti i testi della lezione sono in questo file.
// Le domande sono costruite in fondo, a partire dall'elenco degli Stati.
// Stati: i 193 membri dell'ONU più Città del Vaticano e Kosovo (riconosciuti dall'Italia).
// Capitali aggiornate a dicembre 2026.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

// Ogni Stato: [codice ISO a due lettere, nome, capitale, articolo]
// L'articolo serve per le frasi: «la Francia», «della Francia», «di Cuba».
// box: il riquadro della cartina [longitudine ovest, latitudine nord, longitudine est, latitudine sud]
// (per le isole del Pacifico oltre i 180° la longitudine continua: 185 = 175 ovest)
const CONTINENTI = [
  { id: "europa", nome: "Europa", icona: "🏰", colore: "#2a5db0", in: "in Europa", box: [-25, 71.5, 60, 34],
    zone: [
      { id: "europa-nord", nome: "Europa del Nord", in: "nell'Europa del Nord", box: [-25, 71.5, 32, 53.5], stati: [
        ["IS", "Islanda", "Reykjavík", "l'"], ["NO", "Norvegia", "Oslo", "la"], ["SE", "Svezia", "Stoccolma", "la"],
        ["FI", "Finlandia", "Helsinki", "la"], ["DK", "Danimarca", "Copenaghen", "la"], ["EE", "Estonia", "Tallinn", "l'"],
        ["LV", "Lettonia", "Riga", "la"], ["LT", "Lituania", "Vilnius", "la"]] },
      { id: "europa-ovest", nome: "Europa occidentale", in: "nell'Europa occidentale", box: [-11, 59.5, 10, 41.5], stati: [
        ["GB", "Regno Unito", "Londra", "il"], ["IE", "Irlanda", "Dublino", "l'"], ["FR", "Francia", "Parigi", "la"],
        ["BE", "Belgio", "Bruxelles", "il"], ["NL", "Paesi Bassi", "Amsterdam", "i"], ["LU", "Lussemburgo", "Lussemburgo", "il"],
        ["MC", "Monaco", "Monaco", ""]] },
      { id: "europa-centro", nome: "Europa centrale", in: "nell'Europa centrale", box: [5, 55.5, 25, 45.5], stati: [
        ["DE", "Germania", "Berlino", "la"], ["CH", "Svizzera", "Berna", "la"], ["LI", "Liechtenstein", "Vaduz", "il"],
        ["AT", "Austria", "Vienna", "l'"], ["PL", "Polonia", "Varsavia", "la"], ["CZ", "Repubblica Ceca", "Praga", "la"],
        ["SK", "Slovacchia", "Bratislava", "la"], ["HU", "Ungheria", "Budapest", "l'"]] },
      { id: "europa-sud", nome: "Europa mediterranea", in: "nell'Europa mediterranea", box: [-11, 47, 36, 34], stati: [
        ["PT", "Portogallo", "Lisbona", "il"], ["ES", "Spagna", "Madrid", "la"], ["AD", "Andorra", "Andorra la Vella", ""],
        ["IT", "Italia", "Roma", "l'"], ["SM", "San Marino", "San Marino", ""], ["VA", "Vaticano", "Città del Vaticano", "il"],
        ["MT", "Malta", "La Valletta", ""], ["GR", "Grecia", "Atene", "la"], ["CY", "Cipro", "Nicosia", ""]] },
      { id: "europa-balcani", nome: "Penisola balcanica", in: "nella penisola balcanica", box: [13, 47, 23.5, 39.5], stati: [
        ["SI", "Slovenia", "Lubiana", "la"], ["HR", "Croazia", "Zagabria", "la"], ["BA", "Bosnia ed Erzegovina", "Sarajevo", "la"],
        ["RS", "Serbia", "Belgrado", "la"], ["ME", "Montenegro", "Podgorica", "il"], ["XK", "Kosovo", "Pristina", "il"],
        ["MK", "Macedonia del Nord", "Skopje", "la"], ["AL", "Albania", "Tirana", "l'"]] },
      { id: "europa-est", nome: "Europa orientale", in: "nell'Europa orientale", box: [20, 70, 60, 41], stati: [
        ["RU", "Russia", "Mosca", "la"], ["BY", "Bielorussia", "Minsk", "la"], ["UA", "Ucraina", "Kiev", "l'"],
        ["MD", "Moldavia", "Chișinău", "la"], ["RO", "Romania", "Bucarest", "la"], ["BG", "Bulgaria", "Sofia", "la"]] }
    ] },
  { id: "asia", nome: "Asia", icona: "🏯", colore: "#a8501a", in: "in Asia", box: [25, 56, 150, -11],
    zone: [
      { id: "asia-ovest", nome: "Medio Oriente e Caucaso", in: "nel Medio Oriente e nel Caucaso", box: [25, 44, 64, 29], stati: [
        ["TR", "Turchia", "Ankara", "la"], ["GE", "Georgia", "Tbilisi", "la"], ["AM", "Armenia", "Erevan", "l'"],
        ["AZ", "Azerbaigian", "Baku", "l'"], ["SY", "Siria", "Damasco", "la"], ["LB", "Libano", "Beirut", "il"],
        ["IL", "Israele", "Gerusalemme", ""], ["JO", "Giordania", "Amman", "la"], ["IQ", "Iraq", "Baghdad", "l'"],
        ["IR", "Iran", "Teheran", "l'"]] },
      { id: "asia-arabia", nome: "Penisola arabica", in: "nella penisola arabica", box: [34, 31, 60, 12], stati: [
        ["SA", "Arabia Saudita", "Riad", "l'"], ["KW", "Kuwait", "Kuwait City", "il"], ["BH", "Bahrein", "Manama", "il"],
        ["QA", "Qatar", "Doha", "il"], ["AE", "Emirati Arabi Uniti", "Abu Dhabi", "gli"], ["OM", "Oman", "Mascate", "l'"],
        ["YE", "Yemen", "Sana'a", "lo"]] },
      { id: "asia-centro", nome: "Asia centrale", in: "nell'Asia centrale", box: [46, 56, 88, 29], stati: [
        ["KZ", "Kazakistan", "Astana", "il"], ["UZ", "Uzbekistan", "Tashkent", "l'"], ["TM", "Turkmenistan", "Ashgabat", "il"],
        ["KG", "Kirghizistan", "Bishkek", "il"], ["TJ", "Tagikistan", "Dushanbe", "il"], ["AF", "Afghanistan", "Kabul", "l'"]] },
      { id: "asia-sud", nome: "Asia meridionale", in: "nell'Asia meridionale", box: [60, 37.5, 93, -1], stati: [
        ["PK", "Pakistan", "Islamabad", "il"], ["IN", "India", "Nuova Delhi", "l'"], ["NP", "Nepal", "Kathmandu", "il"],
        ["BT", "Bhutan", "Thimphu", "il"], ["BD", "Bangladesh", "Dacca", "il"], ["LK", "Sri Lanka", "Sri Jayawardenepura Kotte", "lo"],
        ["MV", "Maldive", "Malé", "le"]] },
      { id: "asia-est", nome: "Asia orientale", in: "nell'Asia orientale", box: [73, 54, 146, 18], stati: [
        ["CN", "Cina", "Pechino", "la"], ["MN", "Mongolia", "Ulan Bator", "la"], ["KP", "Corea del Nord", "Pyongyang", "la"],
        ["KR", "Corea del Sud", "Seul", "la"], ["JP", "Giappone", "Tokyo", "il"]] },
      { id: "asia-sudest", nome: "Sud-est asiatico", in: "nel Sud-est asiatico", box: [92, 28.5, 141.5, -11.5], stati: [
        ["MM", "Myanmar", "Naypyidaw", "il"], ["TH", "Thailandia", "Bangkok", "la"], ["LA", "Laos", "Vientiane", "il"],
        ["KH", "Cambogia", "Phnom Penh", "la"], ["VN", "Vietnam", "Hanoi", "il"], ["MY", "Malaysia", "Kuala Lumpur", "la"],
        ["SG", "Singapore", "Singapore", ""], ["ID", "Indonesia", "Giacarta", "l'"], ["BN", "Brunei", "Bandar Seri Begawan", "il"],
        ["PH", "Filippine", "Manila", "le"], ["TL", "Timor Est", "Dili", ""]] }
    ] },
  { id: "africa", nome: "Africa", icona: "🦁", colore: "#3b7a1e", in: "in Africa", box: [-26, 38, 64, -35.5],
    zone: [
      { id: "africa-nord", nome: "Africa del Nord", in: "nell'Africa del Nord", box: [-17.5, 38, 39, 8], stati: [
        ["MA", "Marocco", "Rabat", "il"], ["DZ", "Algeria", "Algeri", "l'"], ["TN", "Tunisia", "Tunisi", "la"],
        ["LY", "Libia", "Tripoli", "la"], ["EG", "Egitto", "Il Cairo", "l'"], ["SD", "Sudan", "Khartum", "il"]] },
      { id: "africa-ovest", nome: "Africa occidentale", in: "nell'Africa occidentale", box: [-26, 27.5, 16, 3.5], stati: [
        ["MR", "Mauritania", "Nouakchott", "la"], ["SN", "Senegal", "Dakar", "il"], ["GM", "Gambia", "Banjul", "il"],
        ["GW", "Guinea-Bissau", "Bissau", "la"], ["GN", "Guinea", "Conakry", "la"], ["SL", "Sierra Leone", "Freetown", "la"],
        ["LR", "Liberia", "Monrovia", "la"], ["CI", "Costa d'Avorio", "Yamoussoukro", "la"], ["GH", "Ghana", "Accra", "il"],
        ["TG", "Togo", "Lomé", "il"], ["BJ", "Benin", "Porto-Novo", "il"], ["BF", "Burkina Faso", "Ouagadougou", "il"],
        ["ML", "Mali", "Bamako", "il"], ["NE", "Niger", "Niamey", "il"], ["NG", "Nigeria", "Abuja", "la"],
        ["CV", "Capo Verde", "Praia", ""]] },
      { id: "africa-centro", nome: "Africa centrale", in: "nell'Africa centrale", box: [5, 24, 32, -14], stati: [
        ["TD", "Ciad", "N'Djamena", "il"], ["CM", "Camerun", "Yaoundé", "il"], ["CF", "Repubblica Centrafricana", "Bangui", "la"],
        ["GQ", "Guinea Equatoriale", "Ciudad de la Paz", "la"], ["GA", "Gabon", "Libreville", "il"],
        ["CG", "Repubblica del Congo", "Brazzaville", "la"], ["CD", "Repubblica Democratica del Congo", "Kinshasa", "la"],
        ["ST", "São Tomé e Príncipe", "São Tomé", ""]] },
      { id: "africa-est", nome: "Africa orientale", in: "nell'Africa orientale", box: [23, 19, 64, -27], stati: [
        ["SS", "Sudan del Sud", "Giuba", "il"], ["ER", "Eritrea", "Asmara", "l'"], ["ET", "Etiopia", "Addis Abeba", "l'"],
        ["DJ", "Gibuti", "Gibuti", ""], ["SO", "Somalia", "Mogadiscio", "la"], ["KE", "Kenya", "Nairobi", "il"],
        ["UG", "Uganda", "Kampala", "l'"], ["RW", "Ruanda", "Kigali", "il"], ["BI", "Burundi", "Gitega", "il"],
        ["TZ", "Tanzania", "Dodoma", "la"], ["SC", "Seychelles", "Victoria", "le"], ["KM", "Comore", "Moroni", "le"],
        ["MG", "Madagascar", "Antananarivo", "il"], ["MU", "Mauritius", "Port Louis", ""]] },
      { id: "africa-sud", nome: "Africa meridionale", in: "nell'Africa meridionale", box: [11, -4, 41, -35.5], stati: [
        ["AO", "Angola", "Luanda", "l'"], ["ZM", "Zambia", "Lusaka", "lo"], ["MW", "Malawi", "Lilongwe", "il"],
        ["MZ", "Mozambico", "Maputo", "il"], ["ZW", "Zimbabwe", "Harare", "lo"], ["BW", "Botswana", "Gaborone", "il"],
        ["NA", "Namibia", "Windhoek", "la"], ["ZA", "Sudafrica", "Pretoria", "il"], ["LS", "Lesotho", "Maseru", "il"],
        ["SZ", "Eswatini", "Mbabane", "l'"]] }
    ] },
  { id: "america", nome: "America", icona: "🗽", colore: "#a82848", in: "in America", box: [-170, 83, -30, -56],
    zone: [
      { id: "america-nord", nome: "America del Nord", in: "nell'America del Nord", box: [-170, 83, -50, 14], stati: [
        ["CA", "Canada", "Ottawa", "il"], ["US", "Stati Uniti", "Washington", "gli"], ["MX", "Messico", "Città del Messico", "il"]] },
      { id: "america-centro", nome: "America centrale", in: "nell'America centrale", box: [-93, 18.5, -77, 7], stati: [
        ["GT", "Guatemala", "Città del Guatemala", "il"], ["BZ", "Belize", "Belmopan", "il"], ["HN", "Honduras", "Tegucigalpa", "l'"],
        ["SV", "El Salvador", "San Salvador", ""], ["NI", "Nicaragua", "Managua", "il"], ["CR", "Costa Rica", "San José", "la"],
        ["PA", "Panama", "Città di Panama", ""]] },
      { id: "america-caraibi", nome: "Caraibi", in: "nei Caraibi", box: [-85, 27, -59, 10], stati: [
        ["CU", "Cuba", "L'Avana", ""], ["JM", "Giamaica", "Kingston", "la"], ["HT", "Haiti", "Port-au-Prince", ""],
        ["DO", "Repubblica Dominicana", "Santo Domingo", "la"], ["BS", "Bahamas", "Nassau", "le"],
        ["KN", "Saint Kitts e Nevis", "Basseterre", ""], ["AG", "Antigua e Barbuda", "Saint John's", ""],
        ["DM", "Dominica", "Roseau", "la"], ["LC", "Santa Lucia", "Castries", ""],
        ["VC", "Saint Vincent e Grenadine", "Kingstown", ""], ["BB", "Barbados", "Bridgetown", ""],
        ["GD", "Grenada", "Saint George's", ""], ["TT", "Trinidad e Tobago", "Port of Spain", ""]] },
      { id: "america-sud", nome: "America del Sud", in: "nell'America del Sud", box: [-82, 13, -34, -56], stati: [
        ["CO", "Colombia", "Bogotà", "la"], ["VE", "Venezuela", "Caracas", "il"], ["GY", "Guyana", "Georgetown", "la"],
        ["SR", "Suriname", "Paramaribo", "il"], ["EC", "Ecuador", "Quito", "l'"], ["PE", "Perù", "Lima", "il"],
        ["BR", "Brasile", "Brasilia", "il"], ["BO", "Bolivia", "Sucre", "la"], ["PY", "Paraguay", "Asunción", "il"],
        ["CL", "Cile", "Santiago del Cile", "il"], ["AR", "Argentina", "Buenos Aires", "l'"], ["UY", "Uruguay", "Montevideo", "l'"]] }
    ] },
  { id: "oceania", nome: "Oceania", icona: "🦘", colore: "#0f6f80", in: "in Oceania", box: [110, 12, 192, -48],
    zone: [
      { id: "oceania-sud", nome: "Australia, Nuova Zelanda e Melanesia", in: "tra l'Australia e la Melanesia", box: [112, 0, 182, -48], stati: [
        ["AU", "Australia", "Canberra", "l'"], ["NZ", "Nuova Zelanda", "Wellington", "la"], ["PG", "Papua Nuova Guinea", "Port Moresby", "la"],
        ["SB", "Isole Salomone", "Honiara", "le"], ["VU", "Vanuatu", "Port Vila", ""], ["FJ", "Figi", "Suva", "le"]] },
      { id: "oceania-isole", nome: "Micronesia e Polinesia", in: "tra le isole della Micronesia e della Polinesia", box: [130, 12, 190, -23], stati: [
        ["PW", "Palau", "Ngerulmud", ""], ["FM", "Micronesia", "Palikir", "la"], ["MH", "Isole Marshall", "Majuro", "le"],
        ["NR", "Nauru", "Yaren", ""], ["KI", "Kiribati", "Tarawa Sud", ""], ["TV", "Tuvalu", "Funafuti", ""],
        ["WS", "Samoa", "Apia", ""], ["TO", "Tonga", "Nuku'alofa", ""]] }
    ] }
];

// altri modi giusti di scrivere una capitale (nel gioco «Scrivi la capitale»)
const ALTRI_NOMI = {
  SE: ["Stockholm"], DK: ["Copenhagen", "København"], VA: ["Vaticano"], MT: ["Valletta"], UA: ["Kyiv"],
  AM: ["Yerevan"], SA: ["Riyadh", "Riyad"], KW: ["Kuwait", "Al-Kuwait"], OM: ["Muscat"], YE: ["Sanaa"],
  TM: ["Ashgabad", "Aşgabat"], IN: ["New Delhi"], BD: ["Dhaka"], LK: ["Kotte"], CN: ["Beijing"],
  MN: ["Ulaanbaatar"], KR: ["Seoul"], ID: ["Jakarta"], EG: ["Cairo"], SD: ["Khartoum"], SS: ["Juba"],
  ET: ["Addis Ababa"], DJ: ["Djibouti"], SO: ["Mogadishu"], US: ["Washington DC"], MX: ["Mexico City"],
  GT: ["Guatemala"], PA: ["Panama"], CU: ["Avana", "Havana"], CL: ["Santiago"], KI: ["Tarawa"], TT: ["Port-of-Spain"],
  NA: ["Windhuk"], LU: ["Luxembourg"]
};

// curiosità sulla capitale, mostrate nelle spiegazioni
const NOTE = {
  NL: "Il governo e il re lavorano all'Aia, ma la capitale è Amsterdam.",
  CH: "Berna si chiama «città federale»: lì lavorano il governo e il parlamento.",
  VA: "È lo Stato più piccolo del mondo e si trova dentro la città di Roma.",
  TR: "Attenzione: non è Istanbul, la città più grande.",
  IL: "Israele considera Gerusalemme la sua capitale, ma molti Stati, Italia compresa, hanno l'ambasciata a Tel Aviv.",
  KZ: "Astana è la capitale dal 1997. Prima era Almaty.",
  IN: "Nuova Delhi è una parte della grande città di Delhi.",
  PK: "Islamabad è stata costruita apposta per essere la capitale. La città più grande è Karachi.",
  LK: "La città più grande è Colombo, dove lavora una parte del governo.",
  CN: "Attenzione: non è Shanghai, la città più grande.",
  MM: "Naypyidaw è la capitale dal 2005. Prima era Yangon.",
  VN: "La città più grande è Ho Chi Minh, che una volta si chiamava Saigon.",
  MY: "Il governo lavora a Putrajaya, una città nuova vicino a Kuala Lumpur.",
  ID: "Si sta costruendo una nuova città, Nusantara, ma per ora la capitale è ancora Giacarta.",
  MA: "La città più grande è Casablanca.",
  NG: "La città più grande è Lagos, che è stata la capitale fino al 1991.",
  CI: "La città più grande è Abidjan, che è stata la capitale fino al 1983.",
  BJ: "Il governo lavora a Cotonou, la città più grande.",
  GQ: "Ciudad de la Paz è la capitale da gennaio 2026. Prima era Malabo, che si trova su un'isola.",
  TZ: "La città più grande è Dar es Salaam, che era la capitale prima di Dodoma.",
  BI: "Gitega è la capitale dal 2019. Prima era Bujumbura.",
  ZA: "Il Sudafrica ha tre capitali: Pretoria (il governo), Città del Capo (il parlamento) e Bloemfontein (i tribunali). Di solito si studia Pretoria.",
  SZ: "Il parlamento si riunisce a Lobamba, vicino a Mbabane.",
  US: "Attenzione: non è New York, la città più grande.",
  CA: "Attenzione: non è Toronto, la città più grande.",
  BR: "Brasilia è stata costruita apposta ed è la capitale dal 1960. Prima era Rio de Janeiro.",
  BO: "Sucre è la capitale scritta nella Costituzione. Il governo però lavora a La Paz.",
  EC: "Quito è a circa 2.800 metri di altezza, sulle Ande.",
  AU: "Attenzione: non è Sydney, la città più grande. Canberra è stata costruita apposta per essere la capitale.",
  NZ: "Attenzione: non è Auckland, la città più grande.",
  NR: "Nauru non ha una capitale ufficiale: il governo lavora a Yaren.",
  PW: "Ngerulmud è la capitale dal 2006. Prima era Koror.",
  KI: "Kiribati è fatta di tanti atolli: il governo lavora a Tarawa Sud."
};

// Stati che stanno tra due continenti (o che si possono confondere)
const NOTE_CONTINENTE = {
  RU: "La Russia è in parte in Europa e in parte in Asia, ma la capitale Mosca è in Europa.",
  TR: "Una piccola parte della Turchia, con Istanbul, è in Europa; quasi tutto lo Stato è in Asia.",
  KZ: "Una piccola parte del Kazakistan è in Europa, ma quasi tutto lo Stato è in Asia.",
  CY: "Cipro è un'isola vicina all'Asia, ma fa parte dell'Unione europea: di solito si studia con l'Europa.",
  GE: "Alcuni atlanti mettono la Georgia in Europa: è proprio sul confine tra i due continenti.",
  AM: "Alcuni atlanti mettono l'Armenia in Europa: è vicina al confine tra i due continenti.",
  AZ: "Alcuni atlanti mettono l'Azerbaigian in Europa: è proprio sul confine tra i due continenti.",
  EG: "La penisola del Sinai, a est del canale di Suez, è già in Asia.",
  PA: "Panama è l'ultimo Stato dell'America centrale prima dell'America del Sud.",
  PG: "La Nuova Guinea è un'isola grande: la parte ovest è dell'Indonesia (Asia), la parte est è Papua Nuova Guinea (Oceania).",
  TL: "Timor Est è un'isola vicina all'Australia, ma fa parte del Sud-est asiatico."
};

// ---------- piccoli aiuti per costruire testi e domande ----------
const STATI = CONTINENTI.flatMap((c) => c.zone.flatMap((z) => z.stati.map(([iso, nome, capitale, art]) =>
  ({ iso, nome, capitale, art, zona: z, continente: c }))));
const PREPOSIZIONI = { "la": "della ", "il": "del ", "l'": "dell'", "lo": "dello ", "i": "dei ", "gli": "degli ", "le": "delle ", "": "di " };
const di = (s) => PREPOSIZIONI[s.art] + s.nome;                         // «della Francia»
const col = (s) => (s.art ? s.art + (s.art.endsWith("'") ? "" : " ") : "") + s.nome; // «la Francia»
const maiuscola = (t) => t[0].toUpperCase() + t.slice(1);
const bandiera = (iso) => String.fromCodePoint(...[...iso].map((l) => 0x1f1e6 + l.charCodeAt(0) - 65));
// prende n elementi diversi da «escluso», partendo dalla posizione dopo «da» (sempre gli stessi)
function altri(lista, escluso, da, n) {
  const pool = lista.filter((x) => x !== escluso);
  return Array.from({ length: Math.min(n, pool.length) }, (_, k) => pool[(da + k) % pool.length]);
}
// n Stati simili a s: prima della stessa zona, poi dello stesso continente
function vicini(s, da, n) {
  const zona = STATI.filter((x) => x.zona === s.zona);
  const cont = STATI.filter((x) => x.continente === s.continente && x.zona !== s.zona);
  return [...altri(zona, s, da, n), ...altri(cont, null, da * 3, n)].slice(0, n);
}

function argomentoDi(c) {
  const stati = STATI.filter((s) => s.continente === c);
  return {
    id: c.id, nome: c.nome, icona: c.icona, colore: c.colore,
    breve: `${stati.length} Stati`,
    riquadro: `<strong>${stati.length} Stati</strong> ${c.in}, divisi in <strong>${c.zone.length} zone</strong>`,
    gruppi: c.zone.map((z) => ({
      titolo: `${z.nome} <small>(${z.stati.length})</small>`,
      fatti: z.stati.map(([iso, nome, capitale]) => [bandiera(iso), `<strong>${nome}</strong> · ${capitale}`])
    })),
    domandeOrali: [
      ...c.zone.map((z) => `Quali Stati ci sono ${z.in}? Per ognuno, di' la capitale.`),
      `Sulla cartina muta, indica gli Stati che si trovano ${c.in} e di' la loro capitale.`
    ]
  };
}

function domandeDi(c) {
  const domande = [];
  const stati = STATI.filter((s) => s.continente === c);
  const nomiContinenti = CONTINENTI.map((x) => x.nome);
  stati.forEach((s, i) => {
    const nota = NOTE[s.iso] ? " " + NOTE[s.iso] : "";
    const dove = `${maiuscola(col(s))} si trova ${s.zona.in}.`;
    const simili = vicini(s, i, 2);

    domande.push(S(`Qual è la capitale ${di(s)}?`,
      [s.capitale, ...simili.map((x) => x.capitale)],
      `La capitale ${di(s)} è <strong>${s.capitale}</strong>.${nota} ${dove}`));

    // se la capitale ha lo stesso nome dello Stato la domanda sarebbe troppo facile
    if (s.capitale !== s.nome) {
      domande.push(S(`${s.capitale} è la capitale di quale Stato?`,
        [s.nome, ...simili.map((x) => x.nome)],
        `${s.capitale} è la capitale ${di(s)}.${nota} ${dove}`));
    }

    domande.push(S(`In quale continente si trova ${col(s)}?`,
      [c.nome, ...altri(nomiContinenti, c.nome, i, 2)],
      `${maiuscola(col(s))} è ${c.in}, ${s.zona.in}. ${NOTE_CONTINENTE[s.iso] || `La sua capitale è ${s.capitale}.`}`));

    // vero e falso alternati, per avere più o meno metà veri e metà falsi
    const falsa = vicini(s, i + 1, 1)[0];
    domande.push(i % 2 === 0
      ? V(`${s.capitale} è la capitale ${di(s)}.`, true,
          `Esatto: <strong>${s.capitale}</strong> è la capitale ${di(s)}.${nota}`)
      : V(`${falsa.capitale} è la capitale ${di(s)}.`, false,
          `${falsa.capitale} è la capitale ${di(falsa)}. La capitale ${di(s)} è <strong>${s.capitale}</strong>.${nota}`));
  });
  return domande;
}

const LEZIONE = {
  id: "stati-capitali",
  icona: "🌍",
  occhiello: "Geografia · Il mondo",
  titolo: "Stati e <em>capitali</em> del mondo",
  sottotitolo: "Continente per continente: dove sono gli Stati e qual è la loro capitale",
  tema: {
    accento: "#1d5f8f",
    testa: ["#0b2236", "#164e72", "#2a86a8"],
    evidenza: "#ffd24a"
  },

  argomenti: CONTINENTI.map(argomentoDi),

  giochi: {
    quale: { nome: "In quale continente si trova?" },
    coppie: {
      nome: "Abbina lo Stato alla capitale",
      // senza gli Stati che hanno lo stesso nome della capitale (sarebbero troppo facili)
      elenco: STATI.filter((s) => s.capitale !== s.nome).map((s) => [s.nome, s.capitale])
    }
  },

  domande: Object.fromEntries(CONTINENTI.map((c) => [c.id, domandeDi(c)]))
};
