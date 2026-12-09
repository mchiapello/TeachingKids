// Due pagine in più per la lezione sui dinosauri: «Schede» e «Indovina».
(() => {
  const PERIODI = [
    { id: "Triassico", icona: "🦎", breve: "250 → 200 milioni", durata: 50, colore: "#b5651d", quando: "da circa 250 a 200 milioni di anni fa", nota: "Nascono i primi dinosauri." },
    { id: "Giurassico", icona: "🦕", breve: "200 → 145 milioni", durata: 55, colore: "#2f7a5a", quando: "da circa 200 a 145 milioni di anni fa", nota: "Vivono dinosauri giganteschi." },
    { id: "Cretaceo", icona: "🦖", breve: "145 → 65 milioni", durata: 80, colore: "#6a3d9a", quando: "da circa 145 a 65 milioni di anni fa", nota: "L'ultimo periodo dei dinosauri." }
  ];

  // misure indicative, prese dalle stime più comuni
  const DINO = [
    { nome: "Plateosauro", il: "il ", periodo: "Triassico", cibo: "erbivoro", zampe: 2, lungo: "circa 8 metri",
      frase: "Uno dei primi grandi erbivori. Camminava su 2 zampe e allungava il collo per mangiare le foglie." },
    { nome: "Celofisi", il: "il ", periodo: "Triassico", cibo: "carnivoro", zampe: 2, lungo: "circa 3 metri",
      frase: "Piccolo, magro e agile: uno dei primi dinosauri carnivori." },
    { nome: "Brachiosauro", il: "il ", periodo: "Giurassico", cibo: "erbivoro", zampe: 4, lungo: "più di 20 metri",
      frase: "Aveva un collo lunghissimo e arrivava alle foglie più alte degli alberi." },
    { nome: "Diplodoco", il: "il ", periodo: "Giurassico", cibo: "erbivoro", zampe: 4, lungo: "circa 25 metri",
      frase: "Collo e coda lunghissimi: era lungo come due autobus in fila." },
    { nome: "Stegosauro", il: "lo ", periodo: "Giurassico", cibo: "erbivoro", zampe: 4, lungo: "circa 9 metri",
      frase: "Aveva grandi placche sulla schiena e spuntoni sulla coda per difendersi." },
    { nome: "Allosauro", il: "l'", periodo: "Giurassico", cibo: "carnivoro", zampe: 2, lungo: "circa 9 metri",
      frase: "Il grande cacciatore del Giurassico, con denti aguzzi e artigli affilati." },
    { nome: "Triceratopo", il: "il ", periodo: "Cretaceo", cibo: "erbivoro", zampe: 4, lungo: "circa 9 metri",
      frase: "Aveva tre corna sulla testa e un grande collare d'osso." },
    { nome: "Anchilosauro", il: "l'", periodo: "Cretaceo", cibo: "erbivoro", zampe: 4, lungo: "circa 7 metri",
      frase: "Era coperto da una corazza e aveva una mazza d'osso in fondo alla coda." },
    { nome: "Tirannosauro", il: "il ", periodo: "Cretaceo", cibo: "carnivoro", zampe: 2, lungo: "circa 12 metri",
      frase: "Enorme e feroce, con una bocca piena di denti e zampe davanti cortissime." },
    { nome: "Velociraptor", il: "il ", periodo: "Cretaceo", cibo: "carnivoro", zampe: 2, lungo: "circa 2 metri",
      frase: "Piccolo come un tacchino, veloce, con un grande artiglio su ogni zampa posteriore." },
    { nome: "Spinosauro", il: "lo ", periodo: "Cretaceo", cibo: "carnivoro", zampe: 2, lungo: "circa 15 metri",
      frase: "Aveva una specie di vela sulla schiena e mangiava soprattutto pesci." }
  ];

  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const colorePeriodo = (p) => PERIODI.find((x) => x.id === p).colore;
  // foto da Wikimedia Commons: dati e crediti in LEZIONE.immagini, con chiave = nome in minuscolo
  const foto = (d) => LEZIONE.immagini[d.nome.toLowerCase()];
  const crediti = (f) => `${f.autore} · <a href="${f.licenzaUrl}" target="_blank" rel="noopener">${f.licenza}</a> · <a href="${f.pagina}" target="_blank" rel="noopener">fonte</a>`;
  const cibo = (d) => d.cibo === "erbivoro" ? "🌿 erbivoro, pacifico" : "🍖 carnivoro, feroce";

  function scheda(d) {
    return `
      <article class="dino" style="--c:${colorePeriodo(d.periodo)}">
        <figure class="dino-foto">
          <img src="${foto(d).file}" width="${foto(d).w}" height="${foto(d).h}" alt="${foto(d).descrizione}" loading="lazy">
          <figcaption>${crediti(foto(d))}</figcaption>
        </figure>
        <h3>${d.nome}</h3>
        <span class="periodo">${d.periodo}</span>
        <ul>
          <li>${cibo(d)}</li>
          <li>🦶 su ${d.zampe} zampe</li>
          <li>📏 ${d.lungo}</li>
        </ul>
        <p>${d.frase}</p>
        <button class="ascolta" data-nome="${d.nome}" aria-label="Ascolta: ${d.nome}">🔊</button>
      </article>`;
  }

  function schede(contenitore, strumenti, filtro = "tutti") {
    const { mostra, bottone, leggi } = strumenti;
    const elenco = DINO.filter((d) => filtro === "tutti" || d.periodo === filtro || d.cibo === filtro);
    mostra(`
      <h2>🦕 I dinosauri del Mesozoico</h2>
      <div class="scheda">
        <div class="mesozoico">
          ${PERIODI.map((p, i) => `
            <div class="fase" style="--c:${p.colore}">
              <strong>${i + 1}. ${p.id}</strong>
              <small>${p.quando}</small>
              <span>${p.nota}</span>
            </div>`).join("")}
        </div>
        <p class="centro piccolo">⏳ Il tempo va da sinistra a destra: prima il Triassico, ultimo il Cretaceo.</p>
      </div>
      <div class="riga" id="filtri"></div>
      <div class="dinos">${elenco.map(scheda).join("")}</div>`);
    const filtri = contenitore.querySelector("#filtri");
    [["tutti", "Tutti"], ...PERIODI.map((p) => [p.id, p.id]), ["erbivoro", "🌿 Erbivori"], ["carnivoro", "🍖 Carnivori"]]
      .forEach(([id, testo]) => filtri.append(
        bottone(testo, () => schede(contenitore, strumenti, id), id === filtro ? "principale" : "")));
    contenitore.querySelectorAll(".ascolta").forEach((b) => (b.onclick = () => {
      const d = DINO.find((x) => x.nome === b.dataset.nome);
      leggi(`${d.nome}. Visse nel ${d.periodo}. Era ${d.cibo}. Camminava su ${d.zampe} zampe. Era lungo ${d.lungo}. ${d.frase}`);
    }));
  }

  // per ogni dinosauro si chiede a caso il cibo, le zampe o il periodo
  const DOMANDE = [
    { testo: (d) => `Che cosa mangiava ${d.il}<strong>${d.nome.toLowerCase()}</strong>?`,
      scelte: ["erbivoro", "carnivoro"], nomi: { erbivoro: "🌿 Piante (erbivoro)", carnivoro: "🍖 Carne (carnivoro)" },
      giusta: (d) => d.cibo },
    { testo: (d) => `Su quante zampe camminava ${d.il}<strong>${d.nome.toLowerCase()}</strong>?`,
      scelte: [2, 4], nomi: { 2: "🦶 2 zampe", 4: "🦶🦶 4 zampe" },
      giusta: (d) => d.zampe },
    { testo: (d) => `In quale periodo visse ${d.il}<strong>${d.nome.toLowerCase()}</strong>?`,
      scelte: PERIODI.map((p) => p.id), nomi: Object.fromEntries(PERIODI.map((p) => [p.id, p.id])),
      giusta: (d) => d.periodo }
  ];

  function indovina(contenitore, strumenti) {
    const { mostra, bottone, mescola } = strumenti;
    const turni = mescola(DINO).slice(0, 10).map((d) => ({ d, q: DOMANDE[Math.floor(Math.random() * DOMANDE.length)] }));
    let n = 0;
    let punti = 0;

    function turno() {
      if (n === turni.length) {
        mostra(`
          <div class="scheda centro">
            <h2>Gioco finito!</h2>
            <p class="voto">${punti} / ${turni.length}</p>
            <p>${punti >= turni.length * 0.8 ? "🏆 Ottimo lavoro, paleontologo!" : "💪 Ripassa le schede e riprova."}</p>
            <div class="riga" id="dopo"></div>
          </div>`);
        contenitore.querySelector("#dopo").append(
          bottone("🔁 Rigioca", () => indovina(contenitore, strumenti), "principale"),
          bottone("🦕 Guarda le schede", () => schede(contenitore, strumenti)));
        return;
      }
      const { d, q } = turni[n];
      const giusta = q.giusta(d);
      mostra(`
        <h2>🎯 Indovina (${n + 1}/${turni.length})</h2>
        <div class="scheda centro">
          <img class="dino-grande" src="${foto(d).file}" width="${foto(d).w}" height="${foto(d).h}" alt="Foto: ${foto(d).descrizione}">
          <p class="crediti">${crediti(foto(d))}</p>
          <p class="domanda">${q.testo(d)}</p>
          <div class="riga" id="scelte"></div>
          <div id="esito" aria-live="polite"></div>
          <div class="riga" id="dopo"></div>
        </div>`);
      const scelte = contenitore.querySelector("#scelte");
      q.scelte.forEach((s) => {
        const b = bottone(q.nomi[s], () => {
          const ok = s === giusta;
          if (ok) punti++;
          [...scelte.children].forEach((x, i) => {
            x.disabled = true;
            if (q.scelte[i] === giusta) x.classList.add("giusta");
          });
          if (!ok) b.classList.add("sbagliata");
          contenitore.querySelector("#esito").innerHTML = `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong>
            ${cap(d.il)}${d.nome.toLowerCase()} visse nel ${d.periodo}, era ${d.cibo} e camminava su ${d.zampe} zampe. ${d.frase}</p>`;
          const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
          contenitore.querySelector("#dopo").append(avanti);
          avanti.focus();
        });
        scelte.append(b);
      });
    }
    turno();
  }

  // ---------- linee del tempo nella pagina Studia, argomento «Chi erano» ----------
  // Stesse ere, colori e date del modulo «Viaggio nel tempo» (ereGeologiche/dati.js).
  const ERE = [
    { nome: "Arcaica", icona: "🌋", breve: "4,5 miliardi → 540 milioni", colore: "#b3402a" },
    { nome: "Primaria", icona: "🐟", breve: "540 → 250 milioni", colore: "#1f6f9f" },
    { nome: "Secondaria", icona: "🦕", breve: "250 → 65 milioni", colore: "#2e7d46", dinosauri: true },
    { nome: "Terziaria", icona: "⛰️", breve: "65 → 2 milioni", colore: "#8a5a14" },
    { nome: "Quaternaria", icona: "🦣", breve: "2 milioni → oggi", colore: "#5b3f99" }
  ];

  const lineeDelTempo = () => `
    <section class="tempo">
      <h3>🕰️ Le ere della Terra</h3>
      <div class="ere">
        ${ERE.map((e, i) => `
          <div class="tessera${e.dinosauri ? " qui" : ""}" style="--c:${e.colore}">
            <span>${e.icona}</span>${i + 1}. ${e.nome}
            <small>${e.breve}</small>
          </div>`).join("")}
      </div>
      <div class="freccia">⏳ tanto tempo fa → oggi</div>
      <div class="lente">🔍 Ingrandiamo l'<strong>era secondaria</strong>, cioè il <strong>Mesozoico</strong>: l'era dei dinosauri</div>
      <div class="ere periodi">
        ${PERIODI.map((p, i) => `
          <div class="tessera" style="--c:${p.colore}">
            <span>${p.icona}</span>${i + 1}. ${p.id}
            <small>${p.breve}</small>
          </div>`).join("")}
      </div>
      <div class="freccia">⏳ inizio del Mesozoico → fine dei dinosauri</div>
      <p class="piccolo">📏 Quanto è durato ogni periodo?</p>
      <div class="proporzioni">
        ${PERIODI.map((p) => `<div style="--c:${p.colore}; flex:${p.durata} 1 0">${p.id}<small>circa ${p.durata} milioni di anni</small></div>`).join("")}
      </div>
    </section>`;

  // il motore disegna la pagina Studia: subito dopo, nell'argomento «Chi erano»,
  // le linee del tempo vanno sotto il riquadro
  new MutationObserver(() => {
    const main = document.querySelector("main");
    if (!main?.querySelector('[data-arg="chi"].scelta') || main.querySelector(".tempo")) return;
    main.querySelector(".argomento .riquadro")?.insertAdjacentHTML("afterend", lineeDelTempo());
  }).observe(document.documentElement, { childList: true, subtree: true });

  LEZIONE.extra = [
    { id: "schede", nome: "Schede", icona: "🦕", mostra: (c, s) => schede(c, s) },
    { id: "indovina", nome: "Indovina", icona: "🎯", mostra: indovina }
  ];
})();
