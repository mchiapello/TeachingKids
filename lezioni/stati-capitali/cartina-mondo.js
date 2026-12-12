// Cartina muta del mondo (serve mondo.js caricato prima, e comune/cartine/cartina.css per l'aspetto).
//
// Uso:
//   const c = CartinaMondo.disegna(contenitore, {
//     box: [lonOvest, latNord, lonEst, latSud], // parte del mondo da mostrare
//     zona: ["IT", "FR", ...],    // Stati in primo piano; gli altri restano grigi
//     nomi: false,               // true = scrive i nomi degli Stati
//     colori: true,              // false = tutti dello stesso colore (per i giochi)
//     tocca: (stato, elemento) => {}
//   });
//   c.segna(iso, "giusta")  c.pulisci()  c.capitale(iso, "Parigi")  c.mostraNomi(true)
// Gli Stati troppo piccoli per essere toccati hanno anche un cerchietto.
const CartinaMondo = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const COLORI = ["#f7c873", "#93cbe9", "#aad99c", "#f4a9a2", "#cbb5e8", "#f2dc8f"];

  function elemento(tag, attributi = {}) {
    const e = document.createElementNS(NS, tag);
    Object.entries(attributi).forEach(([k, v]) => e.setAttribute(k, v));
    return e;
  }

  function disegna(contenitore, opzioni = {}) {
    const colori = opzioni.colori !== false;
    const zona = new Set(opzioni.zona || MONDO.stati.map((s) => s.s));
    const [o, n, e, s] = opzioni.box || [MONDO.lon0, 84, MONDO.lon0 + 360, -58];
    let [vx, vy, vw, vh] = [MONDO.x(o), MONDO.y(n), MONDO.x(e) - MONDO.x(o), MONDO.y(s) - MONDO.y(n)];
    // la cartina non deve essere troppo alta (telefono): al massimo un po' più alta che larga
    if (vh > vw * 1.25) { vx -= (vh / 1.25 - vw) / 2; vw = vh / 1.25; }
    const svg = elemento("svg", {
      viewBox: `${vx} ${vy} ${vw} ${vh}`, class: "cartina cartina-mondo", role: "img",
      "aria-label": "Cartina muta del mondo"
    });
    const carattere = vw / 42;
    svg.style.setProperty("--carattere", carattere + "px");
    svg.append(elemento("rect", { x: vx - vw, y: vy - vh, width: vw * 3, height: vh * 3, class: "mare" }),
      elemento("path", { d: MONDO.altri, class: "altri" }));

    const fuori = elemento("g", { class: "fuori" });
    const dentro = elemento("g", { class: "dentro" });
    const puntini = elemento("g", { class: "dentro puntini" });
    const forme = new Map();
    const piccolo = vw * 0.02;
    MONDO.stati.forEach((st) => {
      const p = elemento("path", { d: st.d, "data-voce": st.s });
      if (!zona.has(st.s)) { fuori.append(p); return; }
      const parti = [p];
      dentro.append(p);
      // Stato minuscolo: un cerchietto sopra, per poterlo vedere e toccare
      // (si guarda la superficie: gli arcipelaghi sono larghi ma fatti di isole minuscole); il cerchietto sta sulla capitale
      if (Math.sqrt(st.a) < piccolo) {
        const c = elemento("circle", { cx: st.k[0], cy: st.k[1], r: vw * 0.012, "data-voce": st.s });
        puntini.append(c);
        parti.push(c);
      }
      if (colori) parti.forEach((x) => (x.style.fill = COLORI[st.c]));
      forme.set(st.s, { parti, voce: st });
    });

    const nomi = elemento("g", { class: "sigle" });
    const capitali = elemento("g", { class: "capitali" });
    svg.append(fuori, dentro, puntini, capitali, nomi);
    contenitore.append(svg);

    if (opzioni.tocca) {
      svg.classList.add("toccabile");
      forme.forEach(({ parti, voce }) => parti.forEach((x) => x.addEventListener("click", () => opzioni.tocca(voce, x))));
    }

    const api = {
      svg,
      segna(iso, classe = "scelta") { forme.get(iso)?.parti.forEach((x) => x.classList.add(classe)); },
      pulisci() {
        forme.forEach(({ parti }) => parti.forEach((x) => x.classList.remove("scelta", "giusta", "sbagliata", "cerca")));
        capitali.replaceChildren();
      },
      // pallino della capitale, con il nome
      capitale(iso, nome) {
        const st = forme.get(iso)?.voce;
        if (!st) return;
        const [x, y] = st.k;
        capitali.append(elemento("circle", { cx: x, cy: y, r: carattere * 0.32 }));
        if (nome) {
          const t = elemento("text", { x, y: y - carattere * 0.75 });
          t.textContent = nome;
          capitali.append(t);
        }
      },
      // nomi degli Stati (tutti quelli in primo piano)
      mostraNomi(si, testo) {
        nomi.replaceChildren();
        svg.classList.toggle("con-sigle", si);
        if (!si) return;
        forme.forEach(({ voce, parti }) => {
          // sotto il cerchietto degli Stati minuscoli, per non coprirlo
          const [x, y] = parti.length > 1 ? [voce.k[0], voce.k[1] + carattere * 1.1] : voce.e;
          const t = elemento("text", { x, y });
          t.textContent = testo(voce.s);
          nomi.append(t);
        });
      }
    };
    return api;
  }

  return { disegna, COLORI };
})();
