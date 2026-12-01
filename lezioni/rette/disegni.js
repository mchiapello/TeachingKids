// Due pagine in più per la lezione sulle rette: «Disegni» e «Definizioni».
(() => {
  // il gioco «Disegni» ha due serie: coppie di rette oppure una sola linea
  const DUE_RETTE = [
    { id: "parallele", nome: "Parallele" },
    { id: "incidenti", nome: "Incidenti" },
    { id: "perpendicolari", nome: "Perpendicolari" }
  ];
  const UNA_LINEA = [
    { id: "retta", nome: "Retta" },
    { id: "semiretta", nome: "Semiretta" },
    { id: "segmento", nome: "Segmento" }
  ];
  const SPIEGA = {
    parallele: "Non si incontrano mai: sono parallele.",
    incidenti: "Si incontrano in un punto e le 4 parti non sono tutte uguali: sono incidenti.",
    perpendicolari: "Si incontrano e formano 4 parti uguali: sono perpendicolari.",
    retta: "La linea esce dal disegno da tutte e due le parti: non ha né inizio né fine. È una retta.",
    semiretta: "La linea parte da un punto e dall'altra parte esce dal disegno: ha un inizio ma non una fine. È una semiretta.",
    segmento: "La linea comincia e finisce in un punto: è un segmento."
  };
  const caso = (min, max) => min + Math.random() * (max - min);

  // due rette in un quadrato, girate a caso: così non sono sempre dritte
  // la linea che arriva fino al bordo continua; il pallino segna dove si ferma
  function linea(tipo) {
    const meta = caso(60, 95);
    const da = tipo === "retta" ? -220 : -meta;
    const a = tipo === "segmento" ? meta : 220;
    const punti = (tipo === "retta" ? [] : tipo === "semiretta" ? [da] : [da, a])
      .map((x) => `<circle cx="${x}" r="10" fill="#222"/>`).join("");
    return `<svg class="disegno" viewBox="-150 -150 300 300" role="img" aria-label="Disegno di una linea dritta">
      <g transform="rotate(${caso(0, 360)})"><line x1="${da}" x2="${a}" stroke="#1f5fa8" stroke-width="6"/>${punti}</g></svg>`;
  }

  function figura(tipo) {
    const giro = caso(0, 180);
    const retta = (angolo, spostamento, colore) =>
      `<line x1="-220" x2="220" y1="${spostamento}" y2="${spostamento}" transform="rotate(${angolo})" stroke="${colore}" stroke-width="6"/>`;
    let rette;
    if (tipo === "parallele") {
      const d = caso(25, 55);
      rette = retta(giro, -d, "#1f5fa8") + retta(giro, d, "#b3402a");
    } else {
      // le incidenti sono lontane da 90 gradi, per non confonderle con le perpendicolari
      const apertura = tipo === "perpendicolari" ? 90 : caso(30, 60) * (Math.random() < 0.5 ? 1 : -1);
      rette = retta(giro, 0, "#1f5fa8") + retta(giro + apertura, 0, "#b3402a");
    }
    return `<svg class="disegno" viewBox="-150 -150 300 300" role="img" aria-label="Disegno di due rette">${rette}</svg>`;
  }

  function disegni(contenitore, strumenti) {
    const { mostra, bottone } = strumenti;
    mostra(`
      <h2>📐 Guarda il disegno</h2>
      <div class="scheda centro">
        <p>Scegli che cosa riconoscere:</p>
        <div class="riga" id="scelte"></div>
      </div>`);
    contenitore.querySelector("#scelte").append(
      bottone("Due rette", () => gioco(contenitore, strumenti, DUE_RETTE), "principale"),
      bottone("Retta, semiretta o segmento", () => gioco(contenitore, strumenti, UNA_LINEA), "principale"));
  }

  function gioco(contenitore, strumenti, TIPI) {
    const { mostra, bottone, mescola } = strumenti;
    const una = TIPI === UNA_LINEA;
    const carte = mescola(TIPI.flatMap((t) => [t, t, t]));
    let n = 0;
    let punti = 0;

    function turno() {
      if (n === carte.length) {
        mostra(`
          <div class="scheda centro">
            <h2>Gioco finito!</h2>
            <p class="voto">${punti} / ${carte.length}</p>
            <p>${punti >= carte.length * 0.8 ? "🏆 Ottimo lavoro!" : "💪 Ripassa nella pagina Studia e riprova."}</p>
            <div class="riga" id="dopo"></div>
          </div>`);
        contenitore.querySelector("#dopo").append(
          bottone("🔁 Rigioca", () => gioco(contenitore, strumenti, TIPI), "principale"),
          bottone("📐 Altri disegni", () => disegni(contenitore, strumenti)));
        return;
      }
      const giusto = carte[n].id;
      let errore = false;
      mostra(`
        <h2>📐 ${una ? "Che cos'è?" : "Che rette sono?"} (${n + 1}/${carte.length})</h2>
        <div class="scheda centro">
          ${una ? linea(giusto) : figura(giusto)}
          <div class="riga" id="scelte"></div>
          <div id="esito" aria-live="polite"></div>
          <div class="riga" id="dopo"></div>
        </div>`);
      const scelte = contenitore.querySelector("#scelte");
      const esito = contenitore.querySelector("#esito");
      TIPI.forEach((t) => {
        const b = bottone(t.nome, () => {
          // vero ma non preciso: si può scegliere ancora, senza errore
          if (giusto === "perpendicolari" && t.id === "incidenti") {
            b.disabled = true;
            esito.innerHTML = `<p class="spiega">🤔 È vero, sono incidenti. Ma guarda le 4 parti: hanno un nome più preciso. Quale?</p>`;
            return;
          }
          const ok = t.id === giusto;
          errore = !ok;
          if (ok) punti++;
          [...scelte.children].forEach((x, i) => {
            x.disabled = true;
            if (TIPI[i].id === giusto) x.classList.add("giusta");
          });
          if (errore) b.classList.add("sbagliata");
          esito.innerHTML = `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${SPIEGA[giusto]}</p>`;
          const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
          contenitore.querySelector("#dopo").append(avanti);
          avanti.focus();
        });
        scelte.append(b);
      });
    }
    turno();
  }

  // si toccano i pezzi nell'ordine giusto per ricostruire la definizione
  const DEFINIZIONI = [
    ["Rette parallele", ["2 rette", "che non", "si incontrano", "mai"]],
    ["Rette incidenti", ["2 rette", "che si", "incontrano", "in un punto"]],
    ["Rette perpendicolari", ["2 rette", "incidenti", "che dividono", "il piano", "in 4 parti", "uguali"]],
    ["Semiretta", ["una parte", "di retta", "che ha un inizio", "ma non ha", "una fine"]],
    ["Segmento", ["una parte", "di retta", "compresa", "tra due punti"]]
  ];

  function definizioni(contenitore, strumenti) {
    const { mostra, bottone } = strumenti;
    mostra(`
      <h2>🧱 Ricostruisci la definizione</h2>
      <div class="scheda centro">
        <p>Scegli quale definizione:</p>
        <div class="riga" id="scelte"></div>
      </div>`);
    DEFINIZIONI.forEach((d) => contenitore.querySelector("#scelte").append(
      bottone(d[0], () => componi(contenitore, strumenti, d), "principale")));
  }

  function componi(contenitore, strumenti, [nome, pezzi]) {
    const { mostra, bottone, mescola } = strumenti;
    let prossimo = 0;
    let errori = 0;
    mostra(`
      <h2>🧱 ${nome}</h2>
      <div class="scheda centro">
        <p class="domanda" id="frase" aria-live="polite">${nome}:</p>
        <div class="riga" id="pezzi"></div>
        <p id="messaggio" aria-live="polite">Tocca i pezzi nell'ordine giusto.</p>
        <div class="riga" id="dopo"></div>
      </div>`);
    const messaggio = contenitore.querySelector("#messaggio");

    // i pezzi non devono mai comparire già in ordine
    let mescolati = mescola(pezzi);
    while (mescolati.join() === pezzi.join()) mescolati = mescola(pezzi);

    mescolati.forEach((pezzo) => {
      const b = bottone(pezzo, () => {
        contenitore.querySelectorAll(".sbagliata").forEach((x) => x.classList.remove("sbagliata"));
        if (pezzo !== pezzi[prossimo]) {
          errori++;
          b.classList.add("sbagliata");
          messaggio.textContent = "Non ancora… riprova!";
          return;
        }
        prossimo++;
        b.remove();
        contenitore.querySelector("#frase").textContent = `${nome}: ${pezzi.slice(0, prossimo).join(" ")}`;
        messaggio.textContent = "Giusto!";
        if (prossimo === pezzi.length) {
          contenitore.querySelector("#frase").textContent += ".";
          messaggio.textContent = errori
            ? `🎉 Finito! Errori: ${errori}. Ora ripetila ad alta voce.`
            : "🏆 Perfetto! Ora ripetila ad alta voce.";
          contenitore.querySelector("#dopo").append(
            bottone("🔁 Rifai", () => componi(contenitore, strumenti, [nome, pezzi])),
            bottone("🧱 Altra definizione", () => definizioni(contenitore, strumenti), "principale"));
        }
      });
      contenitore.querySelector("#pezzi").append(b);
    });
  }

  LEZIONE.extra = [
    { id: "disegni", nome: "Disegni", icona: "📐", mostra: disegni },
    { id: "definizioni", nome: "Definizioni", icona: "🧱", mostra: definizioni }
  ];
})();
