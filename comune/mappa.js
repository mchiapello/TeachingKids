// Pagina «Mappe»: mappa mentale e mappa concettuale della lezione.
//
// Mappa mentale: costruita da sola da lezione.js
//   centro = titolo · rami = argomenti · sotto-rami = gruppi · foglie = parole in <strong>.
//   Per scegliere a mano le parole di un gruppo: { titolo, fatti, mappa: ["parola", ...] }.
// Mappa concettuale: solo se la lezione ha il campo mappaConcettuale (concetti e legami
//   scritti a mano, vedi lezioni/metodo-scientifico/lezione.js). Ogni freccia è una frase.
//   larghezza (facoltativa): larghezza dei riquadri in pixel, 140 se manca.
//
// Livelli: Riassunto (tutto visibile), Facile (alcune caselle vuote), Difficile (molte),
// Muta (si ricorda da soli e poi si scopre).
// Si carica in index.html dopo lezione.js e prima di comune/motore.js.
(() => {
  const L = LEZIONE;
  const CM = L.mappaConcettuale;
  const TIPI = [["mentale", "🧠", "Mappa mentale"], ["concettuale", "🔗", "Mappa concettuale"]];
  const LIVELLI = [["riassunto", "📖", "Riassunto"], ["facile", "🟢", "Facile"], ["difficile", "🟠", "Difficile"], ["muta", "⚫", "Muta"]];
  const ALTO = 96;      // altezza di una riga della mappa concettuale, in pixel
  const LARGO = 860;    // larghezza della mappa concettuale, in pixel
  const STRETTO = matchMedia("(max-width: 700px)");

  const testo = (html) => {
    const d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent.replace(/\s+/g, " ").trim();
  };
  const attr = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const maiuscola = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const parole = (t) => t.toLowerCase().match(/\p{L}{4,}/gu) || [];
  // "👀 1. Osserva un fenomeno" → ["👀", "1. Osserva un fenomeno"]
  const dividi = (titolo) => {
    const m = titolo.match(/^([\p{Extended_Pictographic}\p{Emoji_Component}️‍]+)\s*(.*)$/u);
    return m && !/^\d/.test(m[1]) ? [m[1], m[2]] : ["", titolo];
  };

  function aiuto(tipo, livello) {
    if (tipo === "concettuale") {
      const centro = Object.keys(CM.concetti)[0];
      const [da, parola, a] = CM.legami.find((l) => l[0] === centro) || CM.legami[0];
      return {
        riassunto: `Leggi ogni freccia come una frase: «${maiuscola(CM.concetti[da][0])} ${parola} ${CM.concetti[a][0]}».`,
        facile: "Mancano alcuni concetti. Tocca una parola qui sotto, poi la casella dove va.",
        difficile: "Mancano tutti i concetti e alcune parole sulle frecce. Tocca una parola qui sotto, poi la casella dove va.",
        muta: "Per ogni casella, prova a dire ad alta voce che cosa c'è. Poi toccala per controllare."
      }[livello];
    }
    return {
      riassunto: "Ecco la lezione in breve. Leggila, poi prova un livello per vedere quanto ricordi.",
      facile: "Mancano alcune parole. Tocca una parola qui sotto, poi la casella dove va.",
      difficile: "Mancano tutte le parole! Tocca una parola qui sotto, poi la casella dove va.",
      muta: "Per ogni casella, prova a dire ad alta voce che cosa c'è. Poi toccala per controllare."
    }[livello];
  }

  // l'albero della mappa mentale
  function albero() {
    return L.argomenti.map((a) => {
      const viste = new Set();
      return {
        icona: a.icona, nome: a.nome, colore: a.colore,
        gruppi: a.gruppi.map((g) => {
          const [icona, titolo] = dividi(g.titolo);
          const foglie = g.mappa
            ? g.mappa.map((t) => ({ icona: "", testo: t }))
            : g.fatti.flatMap(([em, t]) =>
                [...t.matchAll(/<strong>(.*?)<\/strong>/g)].map((m) => ({ icona: em, testo: testo(m[1]) })));
          // una parola che ripete il titolo del gruppo non aggiunge niente
          const nelTitolo = new Set(parole(titolo));
          const utili = foglie.filter((f) => g.mappa || !parole(f.testo).every((p) => nelTitolo.has(p)));
          return {
            icona, titolo,
            foglie: (utili.length ? utili : foglie).filter((f) => {
              const k = f.testo.toLowerCase();
              if (!k || viste.has(k)) return false;
              viste.add(k);
              return true;
            })
          };
        })
      };
    });
  }

  let ridisegna = null;
  STRETTO.addEventListener("change", () => ridisegna?.());

  function pagina(contenitore, { bottone, mescola }) {
    const stato = (typeof progressi === "object" && progressi) || {};
    stato.mappa = { tipo: "mentale", livello: "riassunto", errori: {}, ...stato.mappa };
    const memoria = stato.mappa;
    if (!CM) memoria.tipo = "mentale";
    const registra = () => { if (typeof salva === "function") salva(); };
    let osservatore = null;

    // prima le cose sbagliate le altre volte, poi a caso
    const scegli = (elenco, quante, testoDi) =>
      mescola(elenco)
        .sort((a, b) => (memoria.errori[testoDi(b)] || 0) - (memoria.errori[testoDi(a)] || 0))
        .slice(0, quante);

    // una casella: visibile, vuota (da riempire) o coperta (livello Muta)
    const casella = (t, modo, classe = "") =>
      modo === "buco" ? `<button class="buco" data-t="${attr(t)}" data-classe="${classe}" aria-label="casella vuota"></button>`
      : modo === "coperta" ? `<button class="coperta" data-t="${attr(t)}" data-classe="${classe}" aria-label="casella coperta">?</button>`
      : `<span class="${classe}">${t}</span>`;

    function disegna() {
      osservatore?.disconnect();
      registra();
      const { tipo, livello } = memoria;
      const pulsanti = (elenco, chiave, scelto) => elenco.map(([id, icona, nome]) =>
        `<button data-${chiave}="${id}" aria-pressed="${id === scelto}">${icona} ${nome}</button>`).join("");

      contenitore.innerHTML = `
        <h2>🗺️ Mappe della lezione</h2>
        ${CM ? `<div class="mappa-livelli mappa-tipi" role="group" aria-label="Tipo di mappa">${pulsanti(TIPI, "tipo", tipo)}</div>` : ""}
        <div class="mappa-livelli" role="group" aria-label="Livello">${pulsanti(LIVELLI, "livello", livello)}</div>
        <p class="mappa-aiuto">${aiuto(tipo, livello)}</p>
        <div id="mappa-corpo"></div>
        <p class="centro mappa-esito" id="mappa-esito" aria-live="polite"></p>
        <div class="riga mappa-azioni" id="mappa-azioni"></div>`;

      contenitore.querySelectorAll("[data-tipo]").forEach((b) => (b.onclick = () => { memoria.tipo = b.dataset.tipo; disegna(); }));
      contenitore.querySelectorAll("[data-livello]").forEach((b) => (b.onclick = () => { memoria.livello = b.dataset.livello; disegna(); }));
      const corpo = contenitore.querySelector("#mappa-corpo");
      const esito = contenitore.querySelector("#mappa-esito");
      const azioni = contenitore.querySelector("#mappa-azioni");

      if (tipo === "concettuale") concettuale(corpo, livello);
      else mentale(corpo, livello);

      if (livello !== "riassunto") azioni.append(bottone("🔁 Ricomincia", disegna));
      azioni.append(bottone("🖨️ Stampa", () => print()));
      if (contenitore.querySelector(".buco")) gioca(esito, azioni);
      if (livello === "muta") tipo === "mentale" ? scopriGruppi(esito, azioni) : scopriCaselle(esito, azioni);
    }
    ridisegna = () => { if (contenitore.querySelector("#mappa-corpo")) disegna(); };

    // ---------- mappa mentale ----------
    function mentale(corpo, livello) {
      const rami = albero();
      const foglie = rami.flatMap((r) => r.gruppi.flatMap((g) => g.foglie));
      const vuote = new Set(
        livello === "difficile" ? foglie
        : livello === "facile" ? scegli(foglie, Math.max(3, Math.ceil(foglie.length / 3)), (f) => f.testo)
        : []);
      const muta = livello === "muta";

      let n = 0;
      const foglia = (f) =>
        `<li><span class="mappa-em">${f.icona}</span>${casella(f.testo, vuote.has(f) ? "buco" : "vista", "foglia")}</li>`;
      const gruppo = (g) => muta
        ? `<div class="mappa-gruppo nascosto" data-g="${n++}">
             <button class="scopri">❓ Che cosa ricordi?</button>
             <div class="dentro" hidden>
               <h4>${g.icona} ${g.titolo}</h4>
               <ul>${g.foglie.map(foglia).join("")}</ul>
               <div class="giudizio">Lo sapevi?
                 <button data-voto="1">👍 Sì</button><button data-voto="0.5">🤏 In parte</button><button data-voto="0">👎 No</button>
               </div>
             </div>
           </div>`
        : `<div class="mappa-gruppo"><h4>${g.icona} ${g.titolo}</h4><ul>${g.foglie.map(foglia).join("")}</ul></div>`;

      corpo.innerHTML = `
        <div class="mappa">
          <div class="mappa-centro">${L.icona} ${testo(L.titolo)}</div>
          <div class="mappa-rami">
            ${rami.map((r) => `
              <section class="mappa-ramo" style="--c:${r.colore}">
                <h3>${r.icona} ${r.nome}</h3>
                ${r.gruppi.map(gruppo).join("")}
              </section>`).join("")}
          </div>
        </div>`;
    }

    // ---------- mappa concettuale ----------
    function concettuale(corpo, livello) {
      const C = CM.concetti;
      const ids = Object.keys(C);
      const altri = ids.slice(1);   // il primo concetto resta sempre visibile
      const indici = CM.legami.map((_, i) => i);
      let nodiVuoti = [], legamiVuoti = [];
      if (livello === "facile") nodiVuoti = scegli(altri, Math.max(3, Math.ceil(altri.length / 3)), (id) => C[id][0]);
      if (livello === "difficile") {
        nodiVuoti = altri;
        legamiVuoti = scegli(indici, Math.ceil(indici.length / 2), (i) => CM.legami[i][1]);
      }
      const modoNodo = (id) => livello === "muta" && id !== ids[0] ? "coperta" : nodiVuoti.includes(id) ? "buco" : "vista";
      const modoLegame = (i) => livello === "muta" ? "coperta" : legamiVuoti.includes(i) ? "buco" : "vista";
      const nodo = (id, stile = "") =>
        `<div class="cnodo${modoNodo(id) === "vista" ? "" : " aperta"}" data-id="${id}" style="--c:${C[id][3] || "var(--accento)"};${stile}">${casella(C[id][0], modoNodo(id))}</div>`;
      const legame = (i, stile = "") =>
        `<div class="clegame${modoLegame(i) === "vista" ? "" : " aperta"}" data-l="${i}" style="${stile}">${casella(CM.legami[i][1], modoLegame(i))}</div>`;

      // sul telefono: una frase per ogni freccia
      if (STRETTO.matches) {
        corpo.innerHTML = `<ul class="cfrasi">${CM.legami.map(([da, , a], i) =>
          `<li>${nodo(da)}<span class="cfreccia">${legame(i)}<b aria-hidden="true">➜</b></span>${nodo(a)}</li>`).join("")}</ul>`;
        return;
      }

      const alto = (Math.max(...ids.map((id) => C[id][2])) + 1) * ALTO;
      corpo.innerHTML = `
        <div class="cmappa-scorri">
          <div class="cmappa" style="width:${LARGO}px;height:${alto}px;--larghezza:${CM.larghezza || 140}px">
            <svg class="cmappa-frecce" width="${LARGO}" height="${alto}" viewBox="0 0 ${LARGO} ${alto}" aria-hidden="true">
              <defs><marker id="cm-punta" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>
              <g></g>
            </svg>
            ${ids.map((id) => nodo(id, `left:${(C[id][1] / 100) * LARGO}px;top:${C[id][2] * ALTO + ALTO / 2}px`)).join("")}
            ${indici.map((i) => legame(i)).join("")}
          </div>
        </div>`;
      const box = corpo.querySelector(".cmappa");
      let attesa = 0;
      const aggiorna = () => { cancelAnimationFrame(attesa); attesa = requestAnimationFrame(() => frecce(box)); };
      osservatore = new ResizeObserver(aggiorna);
      box.querySelectorAll(".cnodo").forEach((x) => osservatore.observe(x));
      document.fonts?.ready.then(aggiorna);
    }

    // frecce tra i riquadri, con la parola-legame a metà
    function frecce(box) {
      if (!box.isConnected) return;
      const rb = box.getBoundingClientRect();
      const z = rb.width / LARGO || 1;
      const misura = (el) => {
        const r = el.getBoundingClientRect();
        const w = r.width / z, h = r.height / z;
        return { cx: (r.left - rb.left) / z + w / 2, cy: (r.top - rb.top) / z + h / 2, w, h };
      };
      // punto in cui la retta dal centro del riquadro verso (x, y) esce dal bordo
      const bordo = (A, x, y) => {
        const dx = x - A.cx, dy = y - A.cy;
        const s = Math.min(Math.abs((A.w / 2 + 4) / (dx || 1e-6)), Math.abs((A.h / 2 + 4) / (dy || 1e-6)));
        return [A.cx + dx * s, A.cy + dy * s];
      };
      box.querySelector("svg g").innerHTML = CM.legami.map(([da, , a, curva], i) => {
        const A = misura(box.querySelector(`.cnodo[data-id="${da}"]`));
        const B = misura(box.querySelector(`.cnodo[data-id="${a}"]`));
        let d, mx, my;
        if (curva) {
          const dx = B.cx - A.cx, dy = B.cy - A.cy, lungo = Math.hypot(dx, dy);
          const qx = (A.cx + B.cx) / 2 - (dy / lungo) * curva, qy = (A.cy + B.cy) / 2 + (dx / lungo) * curva;
          const p = bordo(A, qx, qy), q = bordo(B, qx, qy);
          d = `M${p} Q${qx},${qy} ${q}`;
          [mx, my] = [0.25 * p[0] + 0.5 * qx + 0.25 * q[0], 0.25 * p[1] + 0.5 * qy + 0.25 * q[1]];
        } else {
          const p = bordo(A, B.cx, B.cy), q = bordo(B, A.cx, A.cy);
          d = `M${p} L${q}`;
          [mx, my] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        }
        const et = box.querySelector(`.clegame[data-l="${i}"]`);
        et.style.left = mx + "px";
        et.style.top = my + "px";
        return `<path d="${d}" marker-end="url(#cm-punta)"/>`;
      }).join("");
    }

    // ---------- Facile e Difficile: si tocca una parola e poi la casella ----------
    function gioca(esito, azioni) {
      const buchi = [...contenitore.querySelectorAll(".buco")];
      const banca = document.createElement("div");
      banca.className = "mappa-banca";
      banca.innerHTML = "<p>Parole da rimettere al loro posto:</p><div></div>";
      contenitore.append(banca);
      let scelta = null;
      let errori = 0;
      let mancano = buchi.length;
      const sbagliate = new Set();

      mescola(buchi.map((b) => b.dataset.t)).forEach((t) => {
        const b = bottone(t, () => {
          contenitore.querySelectorAll(".preso").forEach((x) => x.classList.remove("preso"));
          scelta = scelta === b ? null : b;
          if (scelta) b.classList.add("preso");
        });
        b.dataset.t = t;
        banca.lastChild.append(b);
      });

      buchi.forEach((buco) => (buco.onclick = () => {
        contenitore.querySelectorAll(".buco.sbagliata").forEach((x) => x.classList.remove("sbagliata"));
        if (!scelta) { esito.textContent = "Prima tocca una parola qui sotto."; return; }
        if (scelta.dataset.t !== buco.dataset.t) {
          // conta come sbagliata la parola che non si sapeva dove mettere
          const t = scelta.dataset.t;
          errori++;
          sbagliate.add(t);
          memoria.errori[t] = (memoria.errori[t] || 0) + 1;
          registra();
          buco.classList.add("sbagliata");
          esito.textContent = "Non va qui, riprova!";
          return;
        }
        const t = buco.dataset.t;
        // messa giusta al primo colpo: la parola torna un po' meno spesso
        if (!sbagliate.has(t) && memoria.errori[t] && --memoria.errori[t] === 0) delete memoria.errori[t];
        registra();
        scopri(buco, "messa");
        scelta.remove();
        scelta = null;
        esito.textContent = "✅ Giusto!";
        if (--mancano === 0) {
          banca.remove();
          esito.textContent = errori
            ? `🎉 Mappa completata! Errori: ${errori}. Riprova: le parole sbagliate torneranno.`
            : "🏆 Mappa completata senza errori!";
          azioni.firstChild.classList.add("principale");
        }
      }));
    }

    // sostituisce una casella vuota o coperta con il suo testo
    function scopri(casella, classe) {
      const s = document.createElement("span");
      s.className = `${casella.dataset.classe} ${classe}`.trim();
      s.textContent = casella.dataset.t;
      casella.parentElement.classList.remove("aperta");
      casella.replaceWith(s);
    }

    // ---------- Muta, mappa concettuale: si scopre una casella alla volta ----------
    function scopriCaselle(esito, azioni) {
      const coperte = [...contenitore.querySelectorAll(".coperta")];
      let scoperte = 0;
      const conta = () => {
        esito.textContent = scoperte === coperte.length
          ? "🎉 Hai scoperto tutta la mappa! Ricominciala e prova a ricordare di più."
          : `Caselle scoperte: ${scoperte} su ${coperte.length}`;
      };
      coperte.forEach((c) => (c.onclick = () => { scopri(c, "scoperta"); scoperte++; conta(); }));
      azioni.prepend(bottone("👀 Mostra tutto", () => {
        contenitore.querySelectorAll(".coperta").forEach((c) => scopri(c, "scoperta"));
        scoperte = coperte.length;
        conta();
      }));
      conta();
    }

    // ---------- Muta, mappa mentale: un gruppo alla volta, e si dice se lo si sapeva ----------
    function scopriGruppi(esito, azioni) {
      const gruppi = [...contenitore.querySelectorAll(".mappa-gruppo")];
      const voti = {};
      gruppi.forEach((g) => {
        g.querySelector(".scopri").onclick = () => {
          g.classList.remove("nascosto");
          g.querySelector(".scopri").remove();
          g.querySelector(".dentro").hidden = false;
        };
        g.querySelectorAll("[data-voto]").forEach((b) => (b.onclick = () => {
          voti[g.dataset.g] = Number(b.dataset.voto);
          g.querySelector(".giudizio").innerHTML = ["👎 Da ripassare", "🤏 Quasi", "👍 Lo sapevi"][Number(b.dataset.voto) * 2];
          g.dataset.voto = b.dataset.voto;
          if (Object.keys(voti).length === gruppi.length) {
            const quota = Object.values(voti).reduce((s, v) => s + v, 0) / gruppi.length;
            esito.textContent = `Hai ricordato il ${Math.round(quota * 100)}% della mappa. ${
              quota >= 0.8 ? "🌟 Bravissimo!" : "💪 Ripassa i gruppi rossi e riprova."}`;
            azioni.firstChild.classList.add("principale");
          }
        }));
      });
    }

    disegna();
  }

  // subito dopo «Studia»
  (L.extra = L.extra || []).unshift({ id: "mappa", nome: "Mappe", icona: "🗺️", mostra: pagina });
})();
