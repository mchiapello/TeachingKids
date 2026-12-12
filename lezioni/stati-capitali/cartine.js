// Due pagine in più: «Cartine» (cartine mute da esplorare) ed «Esercizi» (giochi sulla cartina).
// Usa CONTINENTI, STATI e NOTE di lezione.js, MONDO di mondo.js e CartinaMondo di cartina-mondo.js.
(() => {
  const perIso = (iso) => STATI.find((s) => s.iso === iso);

  // zone: tutto il mondo, i cinque continenti, le parti di ogni continente
  const ZONE = [
    { id: "mondo", nome: "Tutto il mondo", icona: "🌍", stati: STATI },
    ...CONTINENTI.map((c) => ({ id: c.id, nome: c.nome, icona: c.icona, box: c.box, stati: STATI.filter((s) => s.continente === c) })),
    ...CONTINENTI.flatMap((c) => c.zone.map((z) => ({ id: z.id, nome: z.nome, icona: "📍", box: z.box, continente: c.id, parte: true,
      stati: STATI.filter((s) => s.zona === z) })))
  ];
  const zona = (id) => ZONE.find((z) => z.id === id);
  let zonaCartine = "mondo";
  let zonaEsercizi = "europa";

  // ---------- scelta della zona: prima il continente, poi (se vuoi) una sua parte ----------
  function sceltaZona(dove, { bottone }, attuale, scegli) {
    const z = zona(attuale);
    const aperto = z.parte ? z.continente : (z.id === "mondo" ? null : z.id);
    dove.innerHTML = `<div class="riga zone-grandi"></div><div class="riga zone-regioni"></div>`;
    ZONE.filter((x) => !x.parte).forEach((x) => {
      const b = bottone(`${x.icona} ${x.id === "mondo" ? "Mondo" : x.nome}`, () => scegli(x.id));
      if (x.id === attuale || x.id === aperto) b.classList.add("attiva");
      dove.firstChild.append(b);
    });
    if (!aperto) return;
    ZONE.filter((x) => x.parte && x.continente === aperto).forEach((x) => {
      const b = bottone(x.nome, () => scegli(x.id));
      if (x.id === attuale) b.classList.add("attiva");
      dove.lastChild.append(b);
    });
  }

  const vaiA = (pagina) => document.querySelector(`nav button[data-pagina="${pagina}"]`).click();

  // ---------- CARTINE: esplora la cartina muta ----------
  function cartine(contenitore, strumenti) {
    const { mostra, bottone, leggi } = strumenti;
    const z = zona(zonaCartine);
    const conNomi = contenitore.dataset.nomi === "si";
    mostra(`
      <h2>🗺️ Cartine mute</h2>
      <div class="scheda">
        <div id="zone"></div>
        <h3 class="centro titolo-zona">${z.icona} ${z.nome} <small>${z.stati.length} Stati</small></h3>
        <div id="mappa"></div>
        <p class="centro info" id="info" aria-live="polite">Tocca uno Stato per scoprire come si chiama e qual è la sua capitale.</p>
        <div class="riga" id="comandi"></div>
        <div class="etichette" id="elenco"></div>
      </div>`);
    sceltaZona(contenitore.querySelector("#zone"), strumenti, zonaCartine, (id) => { zonaCartine = id; cartine(contenitore, strumenti); });

    const info = contenitore.querySelector("#info");
    const etichette = new Map();
    const scegli = (s) => {
      mappa.pulisci();
      mappa.segna(s.iso, "scelta");
      mappa.capitale(s.iso, s.capitale);
      info.innerHTML = `${bandiera(s.iso)} <strong>${s.nome}</strong><br>Capitale: <strong class="sigla">${s.capitale}</strong><br><small>${s.continente.nome} · ${s.zona.nome}</small>`;
      etichette.forEach((b, iso) => b.classList.toggle("attiva", iso === s.iso));
      if (window.speechSynthesis) leggi(`${s.nome}. Capitale: ${s.capitale}`);
    };
    const mappa = CartinaMondo.disegna(contenitore.querySelector("#mappa"), {
      box: z.box, zona: z.stati.map((s) => s.iso),
      tocca: (v) => scegli(perIso(v.s))
    });
    // sul mondo intero i nomi non ci stanno: si mostrano solo nelle zone
    if (conNomi && z.id !== "mondo") mappa.mostraNomi(true, (iso) => perIso(iso).nome);

    const comandi = contenitore.querySelector("#comandi");
    if (z.id !== "mondo") {
      comandi.append(bottone(conNomi ? "🙈 Nascondi i nomi" : "👀 Mostra i nomi", () => {
        contenitore.dataset.nomi = conNomi ? "no" : "si";
        cartine(contenitore, strumenti);
      }, "principale"));
    }
    comandi.append(bottone("🎯 Esercizi su questa cartina", () => {
      zonaEsercizi = z.id === "mondo" ? "europa" : z.id;
      vaiA("esercizi");
    }));

    // sotto la cartina, l'elenco degli Stati (non per tutto il mondo: sarebbero 195)
    if (z.id !== "mondo") {
      [...z.stati].sort((a, b) => a.nome.localeCompare(b.nome, "it")).forEach((s) => {
        const b = bottone(`${bandiera(s.iso)} ${s.nome}`, () => scegli(s));
        etichette.set(s.iso, b);
        contenitore.querySelector("#elenco").append(b);
      });
    }
  }

  // ---------- ESERCIZI ----------
  const GIOCHI = [
    { id: "dove", nome: "📍 Dov'è?", spiega: "Leggi il nome e tocca lo Stato sulla cartina." },
    { id: "nome", nome: "🏷️ Che Stato è?", spiega: "Guarda lo Stato che lampeggia e scegli il suo nome." },
    { id: "capitale", nome: "🏛️ Qual è la capitale?", spiega: "Guarda lo Stato che lampeggia e scegli la sua capitale." },
    { id: "dichi", nome: "🔎 Di chi è la capitale?", spiega: "Leggi la capitale e tocca il suo Stato sulla cartina." },
    { id: "scrivi", nome: "✏️ Scrivi la capitale", spiega: "Leggi il nome dello Stato e scrivi la capitale." }
  ];
  const CHIAVE_RECORD = "ragazzi-stati-capitali-record";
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
    const z = zona(zonaEsercizi);
    const record = leggiRecord();
    mostra(`
      <h2>🎯 Esercizi sulla cartina</h2>
      <div class="scheda centro">
        <p>1️⃣ Scegli dove allenarti:</p>
        <div id="zone"></div>
        <h3 class="titolo-zona">${z.icona} ${z.nome} <small>${z.stati.length} Stati</small></h3>
        <p>2️⃣ Scegli il gioco:</p>
        <div class="giochi-cartina" id="giochi"></div>
      </div>`);
    sceltaZona(contenitore.querySelector("#zone"), strumenti, zonaEsercizi,
      (id) => { zonaEsercizi = id; esercizi(contenitore, strumenti); });
    GIOCHI.forEach((g) => {
      const r = record[`${z.id}|${g.id}`];
      contenitore.querySelector("#giochi").append(bottone(
        `<span>${g.nome}</span><small>${g.spiega}</small>${r === undefined ? "" : `<small class="record">⭐ Record: ${r}</small>`}`,
        () => partita(contenitore, strumenti, z, g)));
    });
  }

  // 3 risposte sbagliate: prima dalla stessa parte di continente, poi dallo stesso continente, poi dal mondo
  function sbagliate(s, statiZona, mescola) {
    const pool = [
      ...mescola(statiZona.filter((x) => x.zona === s.zona)),
      ...mescola(statiZona.filter((x) => x.continente === s.continente)),
      ...mescola(STATI.filter((x) => x.continente === s.continente)),
      ...mescola(STATI)
    ];
    return pool.filter((x, i) => x !== s && pool.indexOf(x) === i).slice(0, 3);
  }

  // per controllare la capitale scritta: senza maiuscole, accenti, spazi e apostrofi
  const pulito = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const giustaScritta = (s, testo) => [s.capitale, ...(ALTRI_NOMI[s.iso] || [])].some((c) => pulito(c) === pulito(testo));

  function partita(contenitore, strumenti, z, gioco) {
    const { mostra, bottone, mescola } = strumenti;
    const carte = mescola(z.stati).slice(0, 10);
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
        bottone("🗺️ Cartine", () => { zonaCartine = z.id; vaiA("cartine"); }));
    }

    function turno() {
      if (n === carte.length) return fine();
      const s = carte[n];
      const richiesta = {
        dove: `Tocca sulla cartina: <strong>${col(s)}</strong>`,
        nome: "Come si chiama lo Stato che lampeggia?",
        capitale: "Qual è la capitale dello Stato che lampeggia?",
        dichi: `<strong>${s.capitale}</strong> è la capitale di quale Stato? Toccalo sulla cartina.`,
        scrivi: `Scrivi la capitale ${di(s)}`
      }[gioco.id];
      const tocca = gioco.id === "dove" || gioco.id === "dichi";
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
      const chi = `${bandiera(s.iso)} <strong>${s.nome}</strong>: la capitale è <strong>${s.capitale}</strong>.${NOTE[s.iso] ? " " + NOTE[s.iso] : ""}`;

      function chiudi(ok, testo) {
        fatto = true;
        if (ok) punti++;
        mappa.pulisci();
        mappa.segna(s.iso, "giusta");
        mappa.capitale(s.iso, s.capitale);
        esito.innerHTML = `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${testo}</p>`;
        const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
        contenitore.querySelector("#dopo").append(avanti);
        avanti.focus({ preventScroll: true });
      }

      const mappa = CartinaMondo.disegna(contenitore.querySelector("#mappa"), {
        box: z.box, zona: z.stati.map((x) => x.iso), colori: false,
        tocca: !tocca ? null : (v, e) => {
          if (fatto) return;
          const ok = v.s === s.iso;
          chiudi(ok, ok ? chi : `Hai toccato ${perIso(v.s).nome}. ${chi} È quello in verde.`);
          if (!ok) {
            mappa.segna(v.s, "sbagliata");
            mappa.segna(s.iso, "giusta");
          }
        }
      });
      if (!tocca) mappa.segna(s.iso, "cerca");

      if (gioco.id === "nome" || gioco.id === "capitale") {
        const campo = gioco.id === "nome" ? "nome" : "capitale";
        const opzioni = mescola([s, ...sbagliate(s, z.stati, mescola)]);
        opzioni.forEach((o) => {
          const b = bottone(o[campo], () => {
            if (fatto) return;
            [...risposte.children].forEach((x, i) => {
              x.disabled = true;
              if (opzioni[i] === s) x.classList.add("giusta");
            });
            if (o !== s) b.classList.add("sbagliata");
            chiudi(o === s, o === s || campo === "nome" ? chi : `${o.capitale} è la capitale ${di(o)}. ${chi}`);
          });
          risposte.append(b);
        });
      }

      if (gioco.id === "scrivi") {
        const modulo = document.createElement("form");
        modulo.className = "scrivi-sigla";
        modulo.innerHTML = `<input class="casella casella-lunga" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Capitale" placeholder="Capitale">`;
        const casella = modulo.firstChild;
        modulo.append(bottone("Controlla ✔️", () => {}, "principale"));
        modulo.onsubmit = (ev) => {
          ev.preventDefault();
          if (fatto || !casella.value.trim()) return;
          const ok = giustaScritta(s, casella.value);
          casella.disabled = true;
          modulo.lastChild.disabled = true;
          casella.classList.add(ok ? "giusta" : "sbagliata");
          const altro = STATI.find((x) => x !== s && giustaScritta(x, casella.value));
          chiudi(ok, ok ? chi : `${altro ? `${altro.capitale} è la capitale ${di(altro)}. ` : ""}${chi}`);
        };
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
