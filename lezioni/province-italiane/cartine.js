// Due pagine in più: «Cartine» (cartine mute da esplorare) ed «Esercizi» (giochi sulla cartina).
// Usa REGIONI e AREE di lezione.js e la cartina comune (comune/cartine/).
(() => {
  const PROVINCE = REGIONI.flatMap((r) => r.province.map(([sigla, nome, cm]) =>
    ({ sigla, nome, cm: !!cm, regione: r.nome, area: r.area })));
  const perSigla = (s) => PROVINCE.find((p) => p.sigla === s);

  // zone: tutta l'Italia, le quattro aree, le venti regioni
  const ZONE = [
    { id: "italia", nome: "Tutta l'Italia", icona: "🇮🇹", province: PROVINCE },
    ...AREE.map((a) => ({ id: a.id, nome: a.nome, icona: a.icona, colore: a.colore, province: PROVINCE.filter((p) => p.area === a.id) })),
    ...REGIONI.map((r) => ({ id: r.nome, nome: r.nome, icona: "📍", area: r.area, regione: true, province: PROVINCE.filter((p) => p.regione === r.nome) }))
  ];
  const zona = (id) => ZONE.find((z) => z.id === id);
  const MINIMO_ESERCIZI = 3;  // le regioni con meno province si allenano dentro la loro area
  let zonaCartine = "italia";
  let zonaEsercizi = "nord";

  // ---------- scelta della zona: prima l'area, poi (se vuoi) la regione ----------
  function sceltaZona(dove, { bottone }, attuale, scegli, minimo = 1) {
    const z = zona(attuale);
    const areaAperta = z.regione ? z.area : (z.id === "italia" ? null : z.id);
    dove.innerHTML = `<div class="riga zone-grandi"></div><div class="riga zone-regioni"></div>`;
    ZONE.filter((x) => !x.regione).forEach((x) => {
      const b = bottone(`${x.icona} ${x.id === "italia" ? x.nome : AREE.find((a) => a.id === x.id).breveNome}`, () => scegli(x.id));
      if (x.id === attuale || x.id === areaAperta) b.classList.add("attiva");
      dove.firstChild.append(b);
    });
    if (!areaAperta) return;
    ZONE.filter((x) => x.regione && x.area === areaAperta).forEach((x) => {
      const poche = x.province.length < minimo;
      const b = bottone(x.nome, () => scegli(x.id));
      if (x.id === attuale) b.classList.add("attiva");
      if (poche) { b.disabled = true; b.title = "Ha poche province: allenati con tutta l'area"; }
      dove.lastChild.append(b);
    });
  }

  // ---------- CARTINE: esplora la cartina muta ----------
  function cartine(contenitore, strumenti) {
    const { mostra, bottone, leggi } = strumenti;
    const z = zona(zonaCartine);
    const conSigle = contenitore.dataset.sigle === "si";
    mostra(`
      <h2>🗺️ Cartine mute</h2>
      <div class="scheda">
        <div id="zone"></div>
        <h3 class="centro titolo-zona">${z.icona} ${z.nome} <small>${z.province.length === 1 ? "1 provincia" : z.province.length + " province"}</small></h3>
        <div id="mappa"></div>
        <p class="centro info" id="info" aria-live="polite">Tocca una provincia per scoprire come si chiama e qual è la sua sigla.</p>
        <div class="riga" id="comandi"></div>
        <div class="etichette" id="elenco"></div>
      </div>`);
    sceltaZona(contenitore.querySelector("#zone"), strumenti, zonaCartine, (id) => { zonaCartine = id; cartine(contenitore, strumenti); });

    const info = contenitore.querySelector("#info");
    const etichette = new Map();
    const scegli = (p) => {
      mappa.pulisci();
      mappa.segna(p.sigla, "scelta");
      info.innerHTML = `<strong class="sigla">${p.sigla}</strong> ${p.nome}${p.cm ? " <small>(città metropolitana)</small>" : ""}<br><small>${p.regione}</small>`;
      etichette.forEach((b, s) => b.classList.toggle("attiva", s === p.sigla));
      if (window.speechSynthesis) leggi(p.nome);
    };
    const mappa = Cartina.disegna(contenitore.querySelector("#mappa"), {
      zona: z.province.map((p) => p.sigla), sigle: conSigle,
      tocca: (v) => scegli(perSigla(v.s))
    });

    const interruttore = bottone(conSigle ? "🙈 Nascondi le sigle" : "👀 Mostra le sigle", () => {
      contenitore.dataset.sigle = conSigle ? "no" : "si";
      cartine(contenitore, strumenti);
    }, "principale");
    contenitore.querySelector("#comandi").append(interruttore,
      bottone("🎯 Esercizi su questa cartina", () => {
        zonaEsercizi = z.province.length >= MINIMO_ESERCIZI ? zonaCartine : (z.area || "nord");
        document.querySelector('nav button[data-pagina="esercizi"]').click();
      }));

    // sotto la cartina, l'elenco delle province (non per tutta l'Italia: sarebbero 110)
    if (z.id !== "italia") {
      z.province.forEach((p) => {
        const b = bottone(`<strong>${p.sigla}</strong> ${p.nome}`, () => scegli(p));
        etichette.set(p.sigla, b);
        contenitore.querySelector("#elenco").append(b);
      });
    }
  }

  // ---------- ESERCIZI ----------
  const GIOCHI = [
    { id: "dove", nome: "📍 Dov'è?", spiega: "Leggi il nome o la sigla e tocca la provincia sulla cartina." },
    { id: "sigla", nome: "🔤 Che sigla ha?", spiega: "Guarda la provincia che lampeggia e scegli la sua sigla." },
    { id: "nome", nome: "🏷️ Come si chiama?", spiega: "Guarda la provincia che lampeggia e scegli il suo nome." },
    { id: "scrivi", nome: "✏️ Scrivi la sigla", spiega: "Leggi il nome e scrivi la sigla con due lettere." }
  ];
  const CHIAVE_RECORD = "ragazzi-province-italiane-record";
  const leggiRecord = () => { try { return JSON.parse(localStorage.getItem(CHIAVE_RECORD)) || {}; } catch (e) { return {}; } };
  function salvaRecord(chiave, punti) {
    const r = leggiRecord();
    if ((r[chiave] ?? -1) >= punti) return false;
    r[chiave] = punti;
    try { localStorage.setItem(CHIAVE_RECORD, JSON.stringify(r)); } catch (e) {}
    return true;
  }

  function esercizi(contenitore, strumenti) {
    const { mostra, bottone } = strumenti;
    if (zona(zonaEsercizi).province.length < MINIMO_ESERCIZI) zonaEsercizi = zona(zonaEsercizi).area;
    const z = zona(zonaEsercizi);
    const record = leggiRecord();
    mostra(`
      <h2>🎯 Esercizi sulla cartina</h2>
      <div class="scheda centro">
        <p>1️⃣ Scegli dove allenarti:</p>
        <div id="zone"></div>
        <h3 class="titolo-zona">${z.icona} ${z.nome} <small>${z.province.length} province</small></h3>
        <p>2️⃣ Scegli il gioco:</p>
        <div class="giochi-cartina" id="giochi"></div>
      </div>`);
    sceltaZona(contenitore.querySelector("#zone"), strumenti, zonaEsercizi,
      (id) => { zonaEsercizi = id; esercizi(contenitore, strumenti); }, MINIMO_ESERCIZI);
    GIOCHI.forEach((g) => {
      const r = record[`${z.id}|${g.id}`];
      contenitore.querySelector("#giochi").append(bottone(
        `<span>${g.nome}</span><small>${g.spiega}</small>${r === undefined ? "" : `<small class="record">⭐ Record: ${r}</small>`}`,
        () => partita(contenitore, strumenti, z, g)));
    });
  }

  // 3 risposte sbagliate: prima dalla stessa regione, poi dalla stessa area, poi da tutta l'Italia
  function sbagliate(p, zonaProvince, mescola) {
    const pool = [
      ...mescola(zonaProvince.filter((x) => x.regione === p.regione)),
      ...mescola(zonaProvince.filter((x) => x.regione !== p.regione)),
      ...mescola(PROVINCE.filter((x) => x.area === p.area)),
      ...mescola(PROVINCE)
    ];
    return pool.filter((x, i) => x !== p && pool.indexOf(x) === i).slice(0, 3);
  }

  function partita(contenitore, strumenti, z, gioco) {
    const { mostra, bottone, mescola } = strumenti;
    const carte = mescola(z.province).slice(0, 10);
    let n = 0;
    let punti = 0;

    function fine() {
      const nuovo = salvaRecord(`${z.id}|${gioco.id}`, punti);
      mostra(`
        <div class="scheda centro">
          <h2>${gioco.nome}: finito!</h2>
          <p class="voto">${punti} / ${carte.length}</p>
          <p>${punti === carte.length ? "🏆 Perfetto!" : punti >= carte.length * 0.8 ? "🌟 Molto bene!" : "💪 Guarda ancora le cartine e riprova."}</p>
          ${nuovo && punti ? "<p>⭐ Nuovo record!</p>" : ""}
          <div class="riga" id="dopo"></div>
        </div>`);
      contenitore.querySelector("#dopo").append(
        bottone("🔁 Rigioca", () => partita(contenitore, strumenti, z, gioco), "principale"),
        bottone("🎯 Altri esercizi", () => esercizi(contenitore, strumenti)),
        bottone("🗺️ Cartine", () => { zonaCartine = z.id; document.querySelector('nav button[data-pagina="cartine"]').click(); }));
    }

    function turno() {
      if (n === carte.length) return fine();
      const p = carte[n];
      // in «Dov'è?» a volte si dà il nome, a volte solo la sigla
      const conSigla = gioco.id === "dove" && Math.random() < 0.5;
      const richiesta = {
        dove: conSigla ? `Tocca la provincia con la sigla <strong class="sigla">${p.sigla}</strong>` : `Tocca la provincia di <strong>${p.nome}</strong>`,
        sigla: "Qual è la sigla della provincia che lampeggia?",
        nome: "Come si chiama la provincia che lampeggia?",
        scrivi: `Scrivi la sigla della provincia di <strong>${p.nome}</strong>`
      }[gioco.id];
      mostra(`
        <h2>${gioco.nome} (${n + 1}/${carte.length})</h2>
        <div class="barra"><div style="width:${(n / carte.length) * 100}%"></div></div>
        <div class="scheda">
          <p class="domanda">${richiesta}</p>
          <div class="riga" id="risposte"></div>
          <div id="mappa"></div>
          <div id="esito" aria-live="polite"></div>
          <div class="riga" id="dopo"></div>
        </div>`);
      const esito = contenitore.querySelector("#esito");
      const risposte = contenitore.querySelector("#risposte");
      let fatto = false;

      function chiudi(ok, testo) {
        fatto = true;
        if (ok) punti++;
        mappa.pulisci();
        mappa.segna(p.sigla, "giusta");
        esito.innerHTML = `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${testo}</p>`;
        const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
        contenitore.querySelector("#dopo").append(avanti);
        avanti.focus({ preventScroll: true });
      }
      const chi = `<strong>${p.sigla}</strong> è ${p.nome}, ${p.regione === "Marche" ? "nelle" : p.regione === "Lazio" ? "nel" : "in"} ${p.regione}.`;

      const mappa = Cartina.disegna(contenitore.querySelector("#mappa"), {
        zona: z.province.map((x) => x.sigla), colori: false,
        tocca: gioco.id !== "dove" ? null : (v, e) => {
          if (fatto) return;
          const ok = v.s === p.sigla;
          chiudi(ok, ok ? chi : `Hai toccato ${v.n} (${v.s}). ${chi} È quella in verde.`);
          if (!ok) e.classList.add("sbagliata");
        }
      });
      if (gioco.id !== "dove") mappa.segna(p.sigla, "cerca");

      if (gioco.id === "sigla" || gioco.id === "nome") {
        const campo = gioco.id === "sigla" ? "sigla" : "nome";
        const opzioni = mescola([p, ...sbagliate(p, z.province, mescola)]);
        opzioni.forEach((o) => {
          const b = bottone(o[campo], () => {
            if (fatto) return;
            [...risposte.children].forEach((x, i) => {
              x.disabled = true;
              if (opzioni[i] === p) x.classList.add("giusta");
            });
            if (o !== p) b.classList.add("sbagliata");
            chiudi(o === p, chi);
          });
          risposte.append(b);
        });
      }

      if (gioco.id === "scrivi") {
        const modulo = document.createElement("form");
        modulo.className = "scrivi-sigla";
        modulo.innerHTML = `<input class="casella" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Sigla" placeholder="??">`;
        const casella = modulo.firstChild;
        modulo.append(bottone("Controlla ✔️", () => {}, "principale"));
        modulo.onsubmit = (ev) => {
          ev.preventDefault();
          if (fatto || casella.value.trim().length < 2) return;
          const scritta = casella.value.trim().toUpperCase();
          const ok = scritta === p.sigla;
          casella.disabled = true;
          modulo.lastChild.disabled = true;
          casella.classList.add(ok ? "giusta" : "sbagliata");
          const altra = perSigla(scritta);
          chiudi(ok, ok ? chi : `${altra ? `${scritta} è la sigla di ${altra.nome}. ` : ""}${chi}`);
        };
        casella.oninput = () => (casella.value = casella.value.toUpperCase().replace(/[^A-Z]/g, ""));
        risposte.append(modulo);
        casella.focus({ preventScroll: true });
      }
    }
    turno();
  }

  LEZIONE.extra = [
    { id: "cartine", nome: "Cartine", icona: "🗺️", mostra: cartine },
    { id: "esercizi", nome: "Esercizi", icona: "🎯", mostra: esercizi }
  ];
})();
