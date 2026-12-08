// Controlla i dati di una lezione.  Uso: node controlla.js <cartella-della-lezione>
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const cartella = path.resolve(process.argv[2] || ".");
const codice = fs.readFileSync(path.join(cartella, "lezione.js"), "utf8");
const L = vm.runInNewContext(codice + "\n;LEZIONE", {});
const errori = [];
const avvisi = [];
const serve = (condizione, messaggio) => condizione || errori.push(messaggio);
const doppioni = (lista) => lista.filter((x, i) => lista.indexOf(x) !== i);

serve(L.id === path.basename(cartella), `id "${L.id}" diverso dal nome della cartella`);
["icona", "occhiello", "titolo", "sottotitolo"].forEach((k) => serve(L[k], `manca ${k}`));
serve(L.argomenti?.length, "nessun argomento");

const ids = L.argomenti.map((a) => a.id);
serve(!doppioni(ids).length, `argomenti con id ripetuto: ${doppioni(ids)}`);
L.argomenti.forEach((a) => {
  ["id", "nome", "icona", "colore"].forEach((k) => serve(a[k], `${a.id}: manca ${k}`));
  serve(a.gruppi?.length && a.gruppi.every((g) => g.titolo && g.fatti?.length), `${a.id}: gruppi incompleti`);
  if (a.immagine) serve(L.immagini?.[a.immagine], `${a.id}: immagine "${a.immagine}" non definita`);
  const n = (L.domande[a.id] || []).length;
  serve(n, `${a.id}: nessuna domanda`);
  if (n < 15) avvisi.push(`${a.id}: solo ${n} domande (consigliate almeno 15)`);
});

Object.keys(L.domande).forEach((k) => serve(ids.includes(k), `domande per argomento inesistente: ${k}`));
const tutte = Object.values(L.domande).flat();
tutte.forEach((q) => {
  serve(q.d && q.s, `domanda senza testo o spiegazione: ${q.d}`);
  if (q.r) serve(q.r.length >= 2 && !doppioni(q.r).length, `risposte mancanti o ripetute: ${q.d}`);
  else serve(typeof q.vf === "boolean", `vero/falso senza valore: ${q.d}`);
});
serve(!doppioni(tutte.map((q) => q.d)).length, `domande ripetute: ${doppioni(tutte.map((q) => q.d))}`);

const G = L.giochi || {};
if (!(G.ordine || G.quale || G.coppie)) avvisi.push("nessun gioco: la pagina Gioca non compare");
if (G.ordine) serve(G.ordine.nome && G.ordine.istruzioni && ids.length > 1, "gioco ordine incompleto");
if (G.quale) serve(G.quale.nome && ids.length > 1, "gioco quale: servono nome e almeno 2 argomenti");
if (G.coppie) {
  const e = G.coppie.elenco || [];
  serve(G.coppie.nome && e.length >= 3, "gioco coppie: servono nome e almeno 3 coppie");
  serve(!doppioni(e.map((c) => c[0])).length && !doppioni(e.map((c) => c[1])).length, "gioco coppie: voci ripetute");
}

Object.entries(L.immagini || {}).forEach(([k, f]) => {
  ["file", "w", "h", "descrizione", "autore", "licenza"].forEach((c) => serve(f[c], `immagine ${k}: manca ${c}`));
  if (f.file) serve(fs.existsSync(path.join(cartella, f.file)), `immagine ${k}: file non trovato ${f.file}`);
});

const catalogo = path.join(cartella, "../../catalogo.js");
if (fs.existsSync(catalogo) && !fs.readFileSync(catalogo, "utf8").includes(`lezioni/${L.id}/`))
  avvisi.push("la lezione non è in catalogo.js");

avvisi.forEach((a) => console.log("AVVISO  " + a));
errori.forEach((e) => console.log("ERRORE  " + e));
console.log(`${ids.length} argomenti, ${tutte.length} domande, ${errori.length} errori, ${avvisi.length} avvisi`);
process.exit(errori.length ? 1 : 0);
