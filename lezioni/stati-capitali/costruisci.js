// Costruisce mondo.js (la cartina muta del mondo) dai dati di Natural Earth (pubblico dominio).
// Serve solo per rifare mondo.js (per esempio quando cambia un confine); il sito non lo usa.
// 1. Scarica da https://github.com/nvkelso/natural-earth-vector (cartella geojson/)
//    ne_50m_admin_0_countries.geojson e ne_10m_populated_places_simple.geojson
// 2. node costruisci.js ne_50m_admin_0_countries.geojson ne_10m_populated_places_simple.geojson mondo.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const [, , ingressoPaesi, ingressoCitta, uscita] = process.argv;
const paesi = JSON.parse(fs.readFileSync(ingressoPaesi, "utf8"));
const citta = JSON.parse(fs.readFileSync(ingressoCitta, "utf8"));
const codice = fs.readFileSync(path.join(__dirname, "lezione.js"), "utf8");
const { STATI, CONTINENTI } = vm.runInNewContext(codice + "\n;({ STATI, CONTINENTI })", {});
const elenco = new Set(STATI.map((s) => s.iso));

// proiezione di Miller: x in gradi di longitudine (da 168° ovest), y con le latitudini allargate verso i poli
const K = 3;                     // unità SVG per grado
const LON0 = -168;
const miller = (lat) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)) * 180 / Math.PI;
const YMAX = miller(84);
const Q = 0.05;                  // griglia di arrotondamento
const TOLL = 0.06;               // tolleranza Douglas-Peucker (unità SVG)
const giro = (x) => Math.round(x / Q) * Q;
const proietta = ([lon, lat]) => [giro((lon - LON0) * K), giro((YMAX - miller(Math.max(-60, lat))) * K)];
const numero = (x) => String(Math.round(x * 100) / 100);

// parti di altri territori che vanno con uno Stato
const UNISCI = { SOL: "SO", CYN: "CY", ALD: "FI" };
const codiceDi = (p) => {
  if (UNISCI[p.ADM0_A3]) return UNISCI[p.ADM0_A3];
  if (p.TYPE === "Dependency" || p.CONTINENT === "Antarctica") return null;
  return elenco.has(p.ISO_A2_EH) ? p.ISO_A2_EH : null;
};

function semplifica(pts) {
  if (pts.length < 4) return pts;
  const tieni = new Uint8Array(pts.length);
  tieni[0] = tieni[pts.length - 1] = 1;
  const pila = [[0, pts.length - 1]];
  while (pila.length) {
    const [a, b] = pila.pop();
    const [x1, y1] = pts[a], [x2, y2] = pts[b];
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1e-9;
    let max = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / l;
      if (d > max) { max = d; idx = i; }
    }
    if (max > TOLL && idx > 0) { tieni[idx] = 1; pila.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => tieni[i]);
}
const area = (pts) => {
  let a = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]);
  return Math.abs(a / 2);
};

// anelli di ogni feature, proiettati; le isole del Pacifico oltre i 180° vanno a destra
function anelli(f) {
  const g = f.geometry;
  const poligoni = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
  const out = [];
  poligoni.forEach((pol) => {
    const sposta = Math.max(...pol[0].map((c) => c[0])) < LON0 - 0.5 ? 360 : 0;
    if (Math.max(...pol[0].map((c) => c[1])) < -60) return;   // Antartide e isole vicine
    pol.forEach((anello) => {
      const pts = [];
      anello.forEach(([lon, lat]) => {
        const q = proietta([lon + sposta, lat]);
        const u = pts[pts.length - 1];
        if (!u || u[0] !== q[0] || u[1] !== q[1]) pts.push(q);
      });
      if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts.pop();
      if (pts.length >= 3) out.push(pts);
    });
  });
  return out;
}
const tracciato = (lista) => lista.map((pts) =>
  "M" + pts.map((p) => numero(p[0]) + " " + numero(p[1])).join("L") + "Z").join("");

const stati = {};
const altriAnelli = [];
paesi.features.forEach((f) => {
  const iso = codiceDi(f.properties);
  const lista = anelli(f);
  if (!iso) { altriAnelli.push(...lista); return; }
  const s = stati[iso] || (stati[iso] = { anelli: [], etichetta: null });
  s.anelli.push(...lista);
  if (!UNISCI[f.properties.ADM0_A3]) {
    let lon = f.properties.LABEL_X;
    if (lon < LON0) lon += 360;
    s.etichetta = proietta([lon, f.properties.LABEL_Y]);
  }
});

// capitali: si cerca la città con quel nome nello Stato giusto; se manca, coordinate scritte qui
const NOME_INGLESE = {
  IT: "Rome", FR: "Paris", BO: "Sucre", ZA: "Pretoria", CI: "Yamoussoukro", BJ: "Porto-Novo", TZ: "Dodoma",
  BI: "Gitega", LK: "Sri Jawewardenepura Kotte", PW: "Ngerulmud", NR: "Yaren", SS: "Juba", GQ: "Ciudad de la Paz"
};
const A_MANO = {   // [latitudine, longitudine]
  GQ: [1.57, 10.82], NR: [-0.547, 166.921], PW: [7.5, 134.624], BI: [-3.427, 29.925], LK: [6.89, 79.92],
  SS: [4.85, 31.6], TZ: [-6.163, 35.752], BJ: [6.497, 2.605]
};
const capitali = {};
STATI.forEach((s) => {
  const nel = citta.features.map((f) => f.properties).filter((p) => p.iso_a2 === s.iso || (s.iso === "XK" && p.adm0_a3 === "KOS"));
  let c = NOME_INGLESE[s.iso] && nel.find((p) => p.name === NOME_INGLESE[s.iso] || p.nameascii === NOME_INGLESE[s.iso]);
  if (!c && !A_MANO[s.iso]) c = nel.find((p) => p.adm0cap === 1);
  const [lat, lon] = c ? [c.latitude, c.longitude] : A_MANO[s.iso] || [];
  if (lat === undefined) throw new Error("capitale non trovata: " + s.iso + " " + s.capitale);
  capitali[s.iso] = proietta([lon < LON0 ? lon + 360 : lon, lat]);
  if (!c) console.log("capitale a mano:", s.iso, s.capitale);
});

// semplificazione: si tolgono le isolette, ma ogni Stato tiene almeno il suo pezzo più grande
const voci = STATI.map((s) => {
  const st = stati[s.iso];
  if (!st) throw new Error("Stato senza confini: " + s.iso + " " + s.nome);
  const semplici = st.anelli.map(semplifica).filter((p) => p.length >= 3);
  const maggiore = Math.max(...semplici.map(area));
  const tenuti = semplici.filter((p) => area(p) >= 0.03 || area(p) === maggiore);
  // Stati minuscoli (Vaticano, Tuvalu): nessuna forma, la cartina mostrerà solo un cerchietto
  const xs = tenuti.length ? tenuti.flat().map((p) => p[0]) : [st.etichetta[0]];
  const ys = tenuti.length ? tenuti.flat().map((p) => p[1]) : [st.etichetta[1]];
  return { s: s.iso, a: Number(numero(tenuti.reduce((t, p) => t + area(p), 0))), d: tracciato(tenuti), e: st.etichetta.map(numero).map(Number), k: capitali[s.iso].map(numero).map(Number),
    b: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(numero).map(Number) };
});
const altri = tracciato(altriAnelli.map(semplifica).filter((p) => p.length >= 3 && area(p) >= 0.03));

// colori: Stati vicini (riquadri che si toccano) con colori diversi
const tocca = (a, b) => a.b[0] <= b.b[2] + 1 && b.b[0] <= a.b[2] + 1 && a.b[1] <= b.b[3] + 1 && b.b[1] <= a.b[3] + 1;
[...voci].sort((a, b) => (b.b[2] - b.b[0]) * (b.b[3] - b.b[1]) - (a.b[2] - a.b[0]) * (a.b[3] - a.b[1])).forEach((v) => {
  const usati = new Set(voci.filter((x) => x !== v && x.c !== undefined && tocca(v, x)).map((x) => x.c));
  v.c = [0, 1, 2, 3, 4, 5].find((c) => !usati.has(c)) ?? 0;
});

const testo = `// Cartina muta del mondo: ${voci.length} Stati.
// Confini e capitali: Natural Earth (naturalearthdata.com), pubblico dominio, semplificati.
// File generato da costruisci.js (nella stessa cartella): non modificarlo a mano.
// Proiezione di Miller: x = (longitudine + 168) * ${K}; per le latitudini si usa MONDO.y(lat).
// s = codice ISO, a = area (unità²), c = colore (0-5), d = tracciato SVG, e = punto per il nome, k = capitale, b = riquadro [x0, y0, x1, y1]
const MONDO = {
  larghezza: ${360 * K}, altezza: ${Math.round((YMAX - miller(-60)) * K)}, k: ${K}, lon0: ${LON0}, ymax: ${YMAX},
  x(lon) { return (lon - this.lon0) * this.k; },
  y(lat) { return (this.ymax - 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)) * 180 / Math.PI) * this.k; },
  altri: ${JSON.stringify(altri)},
  stati: [
${voci.map((v) => "    " + JSON.stringify(v)).join(",\n")}
  ]
};
`;
fs.writeFileSync(uscita, testo);
console.log(`${voci.length} Stati, ${(testo.length / 1024).toFixed(0)} KB`);
