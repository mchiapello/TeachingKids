// Converte i confini ISTAT (GeoJSON) in tracciati SVG semplificati, senza buchi tra le province.
// Serve solo per rifare italia.js (per esempio quando cambiano le province); il sito non lo usa.
// 1. Scarica da https://github.com/openpolis/geojson-italy (cartella geojson/)
//    limits_IT_provinces.geojson e limits_IT_regions.geojson
//    e da https://github.com/nvkelso/natural-earth-vector (cartella geojson/)
//    ne_10m_admin_0_countries.geojson (Stati vicini, pubblico dominio)
// 2. node costruisci.js limits_IT_provinces.geojson limits_IT_regions.geojson italia.js ne_10m_admin_0_countries.geojson
const fs = require("fs");
const [, , ingresso, ingressoRegioni, uscita, ingressoPaesi] = process.argv;
const geo = JSON.parse(fs.readFileSync(ingresso, "utf8"));
const geoR = JSON.parse(fs.readFileSync(ingressoRegioni, "utf8"));

const K = 100;                 // unità SVG per grado di latitudine
const COS = Math.cos(42 * Math.PI / 180);
const LON0 = 6.55, LAT0 = 47.15;
const Q = 0.25;                // griglia di quantizzazione
const TOLL = 0.55;             // tolleranza Douglas-Peucker
const ISOLA_MIN = 5;           // area minima (unità²) per tenere un'isola

const proietta = ([lon, lat]) => [
  Math.round(((lon - LON0) * COS * K) / Q) * Q,
  Math.round(((LAT0 - lat) * K) / Q) * Q
];
const chiave = (p) => p[0] + "," + p[1];

const NOMI = {
  "Valle d'Aosta/Vallée d'Aoste": "Aosta", "Bolzano/Bozen": "Bolzano",
  "Reggio nell'Emilia": "Reggio Emilia", "Monza e della Brianza": "Monza e Brianza"
};
const REGIONI = {
  "Valle d'Aosta/Vallée d'Aoste": "Valle d'Aosta", "Trentino-Alto Adige/Südtirol": "Trentino-Alto Adige"
};

// 1. proiezione e anelli
const forma = (f) => {
  const p = f.properties;
  const poligoni = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  const anelli = [];
  poligoni.forEach((pol) => pol.forEach((anello, i) => {
    const pts = [];
    anello.forEach((c) => {
      const q = proietta(c);
      if (!pts.length || chiave(pts[pts.length - 1]) !== chiave(q)) pts.push(q);
    });
    if (pts.length > 1 && chiave(pts[0]) === chiave(pts[pts.length - 1])) pts.pop();
    if (pts.length >= 3) anelli.push({ pts, buco: i > 0 });
  }));
  if (!p.prov_acr) return { regione: REGIONI[p.reg_name] || p.reg_name, codiceRegione: p.reg_istat_code_num, anelli };
  return {
    sigla: p.prov_acr, nome: NOMI[p.prov_name] || p.prov_name,
    regione: REGIONI[p.reg_name] || p.reg_name, codiceRegione: p.reg_istat_code_num,
    tipo: p.prov_tipo_uts, anelli
  };
};
const province = geo.features.map(forma);
const regioni = geoR.features.map(forma);
const forme = [...province, ...regioni];

const area = (pts) => {
  let a = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]);
  return a / 2;
};

// 2. per ogni vertice, quali province lo usano
const uso = new Map();
forme.forEach((pr, n) => pr.anelli.forEach((a) => a.pts.forEach((p) => {
  const k = chiave(p);
  if (!uso.has(k)) uso.set(k, new Set());
  uso.get(k).add(n);
})));
const firma = (p) => [...uso.get(chiave(p))].sort((a, b) => a - b).join(".");

// 3. Douglas-Peucker
function dp(pts, toll) {
  if (pts.length <= 2) return pts;
  const tieni = new Uint8Array(pts.length);
  tieni[0] = tieni[pts.length - 1] = 1;
  const pila = [[0, pts.length - 1]];
  while (pila.length) {
    const [a, b] = pila.pop();
    const [x1, y1] = pts[a], [x2, y2] = pts[b];
    const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
    let max = -1, im = -1;
    for (let i = a + 1; i < b; i++) {
      const [x, y] = pts[i];
      let d;
      if (l2 === 0) d = Math.hypot(x - x1, y - y1);
      else {
        const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / l2));
        d = Math.hypot(x - x1 - t * dx, y - y1 - t * dy);
      }
      if (d > max) { max = d; im = i; }
    }
    if (max > toll) { tieni[im] = 1; pila.push([a, im], [im, b]); }
  }
  return pts.filter((_, i) => tieni[i]);
}

// 4. spezza ogni anello nei punti di giunzione e semplifica ogni tratto una volta sola
const cache = new Map();
function semplificaTratto(tratto) {
  const a = chiave(tratto[0]), b = chiave(tratto[tratto.length - 1]);
  const dritto = a < b || (a === b && chiave(tratto[1]) < chiave(tratto[tratto.length - 2]));
  const base = dritto ? tratto : [...tratto].reverse();
  const k = base.map(chiave).join(" ");
  if (!cache.has(k)) cache.set(k, dp(base, TOLL));
  const r = cache.get(k);
  return dritto ? r : [...r].reverse();
}

function semplificaAnello(pts) {
  const n = pts.length;
  const giunzioni = [];
  for (let i = 0; i < n; i++) {
    const f = firma(pts[i]);
    if (f !== firma(pts[(i + n - 1) % n]) || f !== firma(pts[(i + 1) % n])) giunzioni.push(i);
  }
  if (!giunzioni.length) {
    // anello intero senza vicini (isola): lo spezzo in due per la semplificazione
    let lontano = 0, max = -1;
    pts.forEach((p, i) => { const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (d > max) { max = d; lontano = i; } });
    const r1 = dp(pts.slice(0, lontano + 1), TOLL);
    const r2 = dp([...pts.slice(lontano), pts[0]], TOLL);
    return [...r1, ...r2.slice(1, -1)];
  }
  const out = [];
  for (let g = 0; g < giunzioni.length; g++) {
    const da = giunzioni[g], a = giunzioni[(g + 1) % giunzioni.length];
    const tratto = [];
    for (let i = da; ; i = (i + 1) % n) { tratto.push(pts[i]); if (i === a && tratto.length > 1) break; if (giunzioni.length === 1 && tratto.length > n) break; }
    const s = semplificaTratto(tratto);
    out.push(...s.slice(0, -1));
  }
  return out;
}

const fmt = (v) => String(Math.round(v * 10) / 10);
const percorso = (anelli) => anelli.map((a) => "M" + a.map((p) => fmt(p[0]) + " " + fmt(p[1])).join("L") + "Z").join("");

// punto per l'etichetta: il punto interno più lontano dai bordi (ricerca a griglia)
function dentro(x, y, anelli) {
  let c = false;
  anelli.forEach((pts) => {
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
  });
  return c;
}
function distanzaBordo(x, y, anelli) {
  let m = Infinity;
  anelli.forEach((pts) => {
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [x1, y1] = pts[j], [x2, y2] = pts[i];
      const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / l2));
      m = Math.min(m, Math.hypot(x - x1 - t * dx, y - y1 - t * dy));
    }
  });
  return m;
}
function etichetta(anelli) {
  const grande = anelli.reduce((a, b) => (Math.abs(area(b)) > Math.abs(area(a)) ? b : a));
  const xs = grande.map((p) => p[0]), ys = grande.map((p) => p[1]);
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let best = [(x0 + x1) / 2, (y0 + y1) / 2], bestD = -1;
  for (let giro = 0; giro < 3; giro++) {
    const passi = 30, sx = (x1 - x0) / passi, sy = (y1 - y0) / passi;
    for (let i = 0; i <= passi; i++) for (let j = 0; j <= passi; j++) {
      const x = x0 + i * sx, y = y0 + j * sy;
      if (!dentro(x, y, [grande])) continue;
      const d = distanzaBordo(x, y, [grande]);
      if (d > bestD) { bestD = d; best = [x, y]; }
    }
    x0 = best[0] - sx * 3; x1 = best[0] + sx * 3; y0 = best[1] - sy * 3; y1 = best[1] + sy * 3;
  }
  return best.map((v) => Math.round(v));
}

// colori: forme vicine con colori diversi (colorazione golosa, dalle forme con più vicini)
function colora(n, coppie) {
  const vicini = Array.from({ length: n }, () => new Set());
  coppie.forEach(([a, b]) => { if (a !== b) { vicini[a].add(b); vicini[b].add(a); } });
  const colore = new Array(n).fill(-1);
  [...Array(n).keys()].sort((a, b) => vicini[b].size - vicini[a].size).forEach((i) => {
    let c = 0;
    while ([...vicini[i]].some((j) => colore[j] === c)) c++;
    colore[i] = c;
  });
  return colore;
}
const NP = province.length;
const coppieP = [], coppieR = [];
uso.forEach((chi) => {
  const p = [...chi].filter((i) => i < NP);
  const r = [...new Set(p.map((i) => province[i].codiceRegione))];
  p.forEach((a) => p.forEach((b) => a < b && coppieP.push([a, b])));
  r.forEach((a) => r.forEach((b) => a < b && coppieR.push([a - 1, b - 1])));
});
const coloreP = colora(NP, coppieP);
const coloreR = colora(20, coppieR);
console.log("colori province", Math.max(...coloreP) + 1, "regioni", Math.max(...coloreR) + 1);

let punti = 0, maxX = 0, maxY = 0;
const risultato = province.map((pr, indice) => {
  const anelli = pr.anelli
    .map((a) => ({ ...a, s: semplificaAnello(a.pts) }))
    .filter((a) => a.s.length >= 3 && Math.abs(area(a.s)) >= (a.buco ? ISOLA_MIN * 2 : ISOLA_MIN))
    .map((a) => a.s);
  punti += anelli.reduce((t, a) => t + a.length, 0);
  anelli.flat().forEach(([x, y]) => { maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); });
  // il riquadro ignora le isole piccole e lontane (Lampedusa, Pantelleria...) per non rimpicciolire la cartina
  const maxArea = Math.max(...anelli.map((a) => Math.abs(area(a))));
  const principali = anelli.filter((a) => Math.abs(area(a)) >= maxArea * 0.1);
  const xs = principali.flat().map((p) => p[0]), ys = principali.flat().map((p) => p[1]);
  return {
    s: pr.sigla, n: pr.nome, r: pr.regione, cr: pr.codiceRegione, t: pr.tipo, c: coloreP[indice],
    d: percorso(anelli), e: etichetta(anelli),
    b: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map((v) => Math.round(v))
  };
});

// regioni: contorni ricavati dagli stessi tratti delle province
const risultatoRegioni = regioni.map((rg) => ({
  n: rg.regione, cr: rg.codiceRegione, c: coloreR[rg.codiceRegione - 1],
  d: percorso(rg.anelli.map((a) => ({ ...a, s: semplificaAnello(a.pts) }))
    .filter((a) => a.s.length >= 3 && Math.abs(area(a.s)) >= ISOLA_MIN).map((a) => a.s))
})).sort((a, b) => a.cr - b.cr);

// Stati vicini: solo per colorare la terra fuori dall'Italia (si disegnano sotto, con un bordo spesso
// dello stesso colore che copre le piccole differenze rispetto ai confini ISTAT)
const VICINI = ["FRA", "CHE", "AUT", "SVN", "HRV", "SMR", "MCO", "LIE", "DEU", "BIH", "MNE", "ALB", "GRC", "TUN", "MLT", "DZA", "LBY", "SRB", "HUN", "KOS", "MKD", "CZE", "SVK"];
function ritaglia(pts, x0, y0, x1, y1) {
  const lati = [
    (p) => p[0] >= x0, (p) => p[0] <= x1, (p) => p[1] >= y0, (p) => p[1] <= y1
  ];
  const incrocio = (a, b, k) => {
    const [ax, ay] = a, [bx, by] = b;
    if (k < 2) { const x = k === 0 ? x0 : x1; const t = (x - ax) / (bx - ax); return [x, ay + t * (by - ay)]; }
    const y = k === 2 ? y0 : y1; const t = (y - ay) / (by - ay); return [ax + t * (bx - ax), y];
  };
  let out = pts;
  lati.forEach((dentro, k) => {
    const ing = out; out = [];
    ing.forEach((c, i) => {
      const prec = ing[(i + ing.length - 1) % ing.length];
      if (dentro(c)) { if (!dentro(prec)) out.push(incrocio(prec, c, k)); out.push(c); }
      else if (dentro(prec)) out.push(incrocio(prec, c, k));
    });
  });
  return out;
}
let esteri = "";
if (ingressoPaesi) {
  const paesi = JSON.parse(fs.readFileSync(ingressoPaesi, "utf8"));
  paesi.features.filter((f) => VICINI.includes(f.properties.ADM0_A3)).forEach((f) => {
    const poligoni = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    poligoni.forEach((pol) => {
      const pts = ritaglia(pol[0].map(proietta), -400, -400, maxX + 400, maxY + 400);
      if (pts.length < 3) return;
      const s = dp([...pts, pts[0]], 0.8).slice(0, -1);
      if (s.length >= 3 && Math.abs(area(s)) >= ISOLA_MIN) esteri += "M" + s.map((p) => fmt(p[0]) + " " + fmt(p[1])).join("L") + "Z";
    });
  });
}

const W = Math.ceil(maxX) + 4;
const H = Math.ceil(maxY) + 4;
const testo = `// Cartina dell'Italia: province e città metropolitane (110 al 1° gennaio 2026).
// Confini: ISTAT, dal repository openpolis/geojson-italy (CC BY 4.0), semplificati.
// Stati vicini (esteri): Natural Earth, pubblico dominio.
// File generato da costruisci.js (nella stessa cartella): non modificarlo a mano.
// s = sigla, n = nome, r = regione, cr = codice ISTAT della regione, t = tipo,
// c = colore (0-5, diverso dai vicini), d = tracciato SVG (le regioni hanno solo n, cr, c e d), e = punto per la sigla, b = riquadro [x0, y0, x1, y1]
const ITALIA = {
  larghezza: ${W}, altezza: ${H},
  esteri: "${esteri}",
  regioni: [
${risultatoRegioni.map((r) => "    " + JSON.stringify(r)).join(",\n")}
  ],
  province: [
${risultato.map((p) => "    " + JSON.stringify(p)).join(",\n")}
  ]
};
`;
fs.writeFileSync(uscita, testo);
console.log("province", risultato.length, "punti", punti, "byte", testo.length, "dim", W, H);
