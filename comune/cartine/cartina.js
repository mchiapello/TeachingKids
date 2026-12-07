// Cartine mute dell'Italia, da usare in qualsiasi lezione (province oggi, regioni domani).
// Serve italia.js caricato prima di questo file, e cartina.css per l'aspetto.
//
// Uso:
//   const c = Cartina.disegna(contenitore, {
//     livello: "province",         // oppure "regioni": si toccano le regioni intere
//     zona: ["TO", "CN", ...],     // sigle (o nomi di regione) da mettere in primo piano;
//                                  // la cartina si avvicina a loro, il resto resta grigio
//     sigle: false,                // true = scrive le sigle sulla cartina
//     colori: true,                // false = tutte dello stesso colore (per i giochi)
//     tocca: (voce, elemento) => {} // voce = provincia o regione toccata
//   });
//   c.segna(sigla, "giusta")  c.pulisci()  c.mostraSigle(true)
const Cartina = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const COLORI = ["#f7c873", "#93cbe9", "#aad99c", "#f4a9a2", "#cbb5e8", "#f2dc8f"];

  const provincia = (sigla) => ITALIA.province.find((p) => p.s === sigla);
  const regione = (nome) => ITALIA.regioni.find((r) => r.n === nome);
  const provinceDi = (nomeRegione) => ITALIA.province.filter((p) => p.r === nomeRegione);

  function elemento(tag, attributi = {}) {
    const e = document.createElementNS(NS, tag);
    Object.entries(attributi).forEach(([k, v]) => e.setAttribute(k, v));
    return e;
  }

  // riquadro che contiene tutte le province date, con un po' di margine
  function riquadro(province) {
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
    province.forEach(({ b }) => {
      x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]);
      x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]);
    });
    const m = Math.max(x1 - x0, y1 - y0) * 0.08 + 4;
    return [x0 - m, y0 - m, x1 - x0 + 2 * m, y1 - y0 + 2 * m];
  }

  function disegna(contenitore, opzioni = {}) {
    const livello = opzioni.livello || "province";
    const colori = opzioni.colori !== false;
    const zona = new Set(opzioni.zona || ITALIA.province.map((p) => p.s));
    const inZona = (p) => zona.has(p.s) || zona.has(p.r);
    const vicine = ITALIA.province.filter(inZona);
    // tutta l'Italia: si usa la cartina intera, isole lontane comprese
    const [vx, vy, vw, vh] = vicine.length === ITALIA.province.length
      ? [-4, -4, ITALIA.larghezza + 8, ITALIA.altezza + 8]
      : riquadro(vicine);

    const svg = elemento("svg", {
      viewBox: `${vx} ${vy} ${vw} ${vh}`, class: "cartina", role: "img",
      "aria-label": "Cartina muta dell'Italia"
    });
    svg.style.setProperty("--carattere", Math.min(11, vw / 38) + "px");
    // il mare va oltre il riquadro: se la cartina è più larga o più alta, si vede anche lì
    svg.append(elemento("rect", { x: -2000, y: -2000, width: 5000, height: 5000, class: "mare" }),
      elemento("path", { d: ITALIA.esteri, class: "esteri" }));

    const fuori = elemento("g", { class: "fuori" });
    const dentro = elemento("g", { class: "dentro" });
    const forme = new Map();

    if (livello === "regioni") {
      ITALIA.regioni.forEach((r) => {
        const attiva = zona.has(r.n) || provinceDi(r.n).some(inZona);
        const e = elemento("path", { d: r.d, "data-voce": r.n });
        if (attiva) { if (colori) e.style.fill = COLORI[r.c]; forme.set(r.n, { e, voce: r }); dentro.append(e); }
        else fuori.append(e);
      });
    } else {
      ITALIA.province.forEach((p) => {
        const e = elemento("path", { d: p.d, "data-voce": p.s });
        if (inZona(p)) { if (colori) e.style.fill = COLORI[p.c]; forme.set(p.s, { e, voce: p }); dentro.append(e); }
        else fuori.append(e);
      });
    }
    const confini = elemento("g", { class: "confini" });
    ITALIA.regioni.forEach((r) => confini.append(elemento("path", { d: r.d })));

    const sigle = elemento("g", { class: "sigle" });
    if (livello === "province") {
      vicine.forEach((p) => {
        const t = elemento("text", { x: p.e[0], y: p.e[1] });
        t.textContent = p.s;
        sigle.append(t);
      });
    }
    svg.append(fuori, dentro, confini, sigle);
    contenitore.append(svg);

    if (opzioni.tocca) {
      svg.classList.add("toccabile");
      forme.forEach(({ e, voce }) => e.addEventListener("click", () => opzioni.tocca(voce, e)));
    }

    const api = {
      svg,
      segna(chiave, classe = "scelta") { forme.get(chiave)?.e.classList.add(classe); },
      pulisci() { forme.forEach(({ e }) => e.classList.remove("scelta", "giusta", "sbagliata", "cerca")); },
      mostraSigle(si) { svg.classList.toggle("con-sigle", si); }
    };
    api.mostraSigle(!!opzioni.sigle);
    return api;
  }

  return { disegna, provincia, regione, provinceDi, COLORI };
})();
