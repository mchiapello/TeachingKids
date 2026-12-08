// Motore comune a tutte le lezioni.
// Legge l'oggetto LEZIONE (definito in lezione.js) e costruisce la pagina.
// Il formato dei dati è descritto in .claude/skills/nuova-lezione/SKILL.md

const L = LEZIONE;
const ARGOMENTI = L.argomenti;
const GIOCHI = L.giochi || {};
const CHIAVE = "ragazzi-" + L.id;

// ---------- funzioni utili ----------
function mescola(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function crea(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

const soloTesto = (html) => crea(`<span>${html}</span>`).textContent;
const attributo = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const perId = (id) => document.getElementById(id);
const argomento = (id) => ARGOMENTI.find((a) => a.id === id);
const fattiDi = (a) => a.gruppi.flatMap((g) => g.fatti);

// ---------- struttura della pagina ----------
function costruisciPagina() {
  const t = L.tema || {};
  const stile = document.documentElement.style;
  const colori = { "--accento": t.accento, "--testa-1": t.testa?.[0], "--testa-2": t.testa?.[1], "--testa-3": t.testa?.[2], "--sole": t.evidenza };
  Object.entries(colori).forEach(([nome, valore]) => valore && stile.setProperty(nome, valore));

  document.title = soloTesto(L.titolo);
  const strati = Array.from({ length: 5 }, (_, i) =>
    `<i style="--s:${ARGOMENTI[i % ARGOMENTI.length].colore}"></i>`).join("");
  const voci = [
    ["studia", "📖", "Studia"],
    ...(L.extra || []).map((x) => [x.id, x.icona, x.nome]),
    ...(GIOCHI.ordine || GIOCHI.quale || GIOCHI.coppie ? [["gioca", "🎲", "Gioca"]] : []),
    ["quiz", "✅", "Quiz"],
    ["interroga", "🎤", "Interrogazione"],
    ["progressi", "⭐", "Progressi"]
  ];

  document.body.innerHTML = `
    <header>
      <a class="casa" href="../../index.html">🏠 Tutte le lezioni</a>
      <span class="occhiello">${L.occhiello}</span>
      <h1><span class="simbolo" aria-hidden="true">${L.icona}</span> ${L.titolo}</h1>
      <p>${L.sottotitolo}</p>
      <div class="strati" aria-hidden="true">${strati}</div>
    </header>
    <nav>${voci.map(([id, icona, nome]) => `<button data-pagina="${id}"><span>${icona}</span> ${nome}</button>`).join("")}</nav>
    <main id="contenuto"></main>`;
}

costruisciPagina();
const main = perId("contenuto");

const DOMANDE = ARGOMENTI.flatMap((a) =>
  (L.domande[a.id] || []).map((q) => ({ ...q, arg: a.id, id: a.id + "|" + q.d })));

// ---------- progressi (salvati nel browser) ----------
const nuoviProgressi = () => ({ risposte: {}, viste: {}, turno: 0, quante: 10, orale: {} });
let progressi = nuoviProgressi();
try {
  progressi = { ...progressi, ...JSON.parse(localStorage.getItem(CHIAVE)) };
} catch (e) { /* si continua senza salvataggio */ }

function salva() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(progressi)); } catch (e) {}
}

// ---------- elementi comuni ----------
function mostra(html) {
  fermaVoce();
  main.innerHTML = html;
}

function bottone(testo, azione, classe = "") {
  const b = crea(`<button class="${classe}">${testo}</button>`);
  b.onclick = azione;
  return b;
}

// immagine con didascalia e crediti
function illustrazione(chiave) {
  const f = L.immagini?.[chiave];
  if (!f) return "";
  const licenza = f.licenzaUrl
    ? `<a href="${f.licenzaUrl}" target="_blank" rel="noopener">${f.licenza}</a>`
    : f.licenza;
  const fonte = f.pagina ? ` · <a href="${f.pagina}" target="_blank" rel="noopener">fonte</a>` : "";
  return `
    <figure class="figura">
      <img class="illustrazione" src="${f.file}" width="${f.w}" height="${f.h}" alt="${attributo(f.descrizione)}">
      <figcaption>${f.descrizione}<small>${f.autore} · ${licenza}${fonte}</small></figcaption>
    </figure>`;
}

const sceltaArgomenti = () => ARGOMENTI.length < 2 ? "" : `
  <div class="linea">
    ${ARGOMENTI.map((a, i) => `
      <button style="--c:${a.colore}" data-arg="${a.id}">
        <span>${a.icona}</span>${GIOCHI.ordine ? `${i + 1}. ` : ""}${a.breveNome || a.nome}
        ${a.breve ? `<small>${a.breve}</small>` : ""}
      </button>`).join("")}
  </div>
  ${GIOCHI.ordine?.freccia ? `<div class="freccia">${GIOCHI.ordine.freccia}</div>` : ""}`;

// ---------- lettura ad alta voce ----------
function fermaVoce() {
  if (window.speechSynthesis) speechSynthesis.cancel();
}

function leggi(testo) {
  fermaVoce();
  const frase = new SpeechSynthesisUtterance(testo);
  frase.lang = L.lingua || "it-IT";
  frase.rate = 0.9;
  speechSynthesis.speak(frase);
}

// ---------- STUDIA ----------
function studia(id = ARGOMENTI[0].id) {
  const a = argomento(id);
  const i = ARGOMENTI.indexOf(a);
  const elenco = (fatti) =>
    `<ul class="fatti">${fatti.map(([icona, t]) => `<li><span>${icona}</span><span>${t}</span></li>`).join("")}</ul>`;

  mostra(`
    ${sceltaArgomenti()}
    <article class="scheda argomento" style="--c:${a.colore}">
      ${illustrazione(a.immagine)}
      <h2>${a.icona} ${a.nome}${a.altroNome ? `<small>(${a.altroNome})</small>` : ""}</h2>
      ${a.riquadro ? `<div class="riquadro">${a.riquadro}</div>` : ""}
      <div class="${a.gruppi.length > 1 ? "colonne" : ""}">
        ${a.gruppi.map((g) => `<section><h3>${g.titolo}</h3>${elenco(g.fatti)}</section>`).join("")}
      </div>
      ${a.parole ? `<p class="spiega">🔑 <strong>Parole da ricordare:</strong> ${a.parole}</p>` : ""}
      <div class="riga" id="azioni"></div>
    </article>`);

  main.querySelector(`[data-arg="${id}"]`)?.classList.add("scelta");
  main.querySelectorAll("[data-arg]").forEach((b) => (b.onclick = () => studia(b.dataset.arg)));

  const azioni = perId("azioni");
  if (window.speechSynthesis) {
    const testo = soloTesto([a.nome, a.riquadro || "",
      ...a.gruppi.flatMap((g) => [g.titolo, ...g.fatti.map((f) => f[1])])].join(". "))
      .replace(/\p{Extended_Pictographic}/gu, "");
    azioni.append(bottone("🔊 Ascolta", () => leggi(testo)), bottone("⏹️ Stop", fermaVoce));
  }
  azioni.append(bottone("✅ Quiz su questo argomento", () => vai("quiz", () => avviaQuiz(id)), "principale"));
  if (i < ARGOMENTI.length - 1) {
    azioni.append(bottone("Avanti ➡️", () => { studia(ARGOMENTI[i + 1].id); scrollTo(0, 0); }));
  }
}

// ---------- GIOCHI ----------
function gioca() {
  mostra(`<h2>🎲 Scegli un gioco</h2><div class="riga" id="giochi"></div>`);
  const elenco = perId("giochi");
  const aggiungi = (nome, azione) => elenco.append(bottone(nome, azione, "principale"));
  if (GIOCHI.ordine) aggiungi(`🔢 ${GIOCHI.ordine.nome}`, giocoOrdine);
  if (GIOCHI.quale) aggiungi(`🔎 ${GIOCHI.quale.nome}`, giocoQuale);
  if (GIOCHI.coppie) aggiungi(`🧩 ${GIOCHI.coppie.nome}`, giocoCoppie);
}

function giocoOrdine() {
  const G = GIOCHI.ordine;
  let prossima = 0;
  let errori = 0;
  mostra(`
    <h2>🔢 ${G.istruzioni}</h2>
    <div class="scheda">
      <div class="riga" id="carte"></div>
      <p class="centro" id="messaggio" aria-live="polite">Qual è il primo?</p>
      <div class="riga" id="dopo"></div>
    </div>`);
  const messaggio = perId("messaggio");

  mescola(ARGOMENTI).forEach((a) => {
    const b = bottone(`${a.icona} ${a.nome}`, () => {
      main.querySelectorAll(".sbagliata").forEach((x) => x.classList.remove("sbagliata"));
      if (a !== ARGOMENTI[prossima]) {
        errori++;
        b.classList.add("sbagliata");
        messaggio.textContent = "Non ancora… riprova!";
        return;
      }
      prossima++;
      b.textContent = `${prossima}. ${a.icona} ${a.nome}`;
      b.classList.add("giusta");
      b.disabled = true;
      messaggio.textContent = "Giusto!";
      if (prossima === ARGOMENTI.length) {
        messaggio.textContent = errori
          ? `🎉 Finito! Errori: ${errori}. Prova a farlo senza sbagliare.`
          : "🏆 Perfetto, nessun errore!";
        perId("dopo").append(bottone("🔁 Rigioca", giocoOrdine, "principale"));
      }
    });
    perId("carte").append(b);
  });
}

function fineGioco(punti, totale, ancora) {
  mostra(`
    <div class="scheda centro">
      <h2>Gioco finito!</h2>
      <p class="voto">${punti} / ${totale}</p>
      <p>${punti >= totale * 0.8 ? "🏆 Ottimo lavoro!" : "💪 Ripassa nella pagina Studia e riprova."}</p>
      <div class="riga" id="dopo"></div>
    </div>`);
  perId("dopo").append(bottone("🔁 Rigioca", ancora, "principale"), bottone("🎲 Altri giochi", gioca));
}

// Si legge un fatto e si sceglie a quale argomento appartiene.
// Un fatto con terzo valore false, es. ["🌊", "testo", false], è escluso dal gioco.
function giocoQuale() {
  const perArgomento = Math.ceil(10 / ARGOMENTI.length);
  const carte = mescola(ARGOMENTI.flatMap((a) =>
    mescola(fattiDi(a).filter((f) => f[2] !== false))
      .slice(0, perArgomento)
      .map(([, testo]) => ({ arg: a.id, testo }))));
  let n = 0;
  let punti = 0;

  function turno() {
    if (n === carte.length) return fineGioco(punti, carte.length, giocoQuale);
    const c = carte[n];
    mostra(`
      <h2>🔎 ${GIOCHI.quale.nome} (${n + 1}/${carte.length})</h2>
      <div class="scheda">
        <p class="domanda">${c.testo}</p>
        <div class="riga" id="scelte"></div>
        <p class="centro" id="messaggio" aria-live="polite"></p>
        <div class="riga" id="dopo"></div>
      </div>`);
    const scelte = perId("scelte");
    ARGOMENTI.forEach((a) => {
      const b = bottone(a.nome, () => {
        const ok = a.id === c.arg;
        if (ok) punti++;
        [...scelte.children].forEach((x, i) => {
          x.disabled = true;
          if (ARGOMENTI[i].id === c.arg) x.classList.add("giusta");
        });
        if (!ok) b.classList.add("sbagliata");
        perId("messaggio").textContent =
          ok ? "✅ Esatto!" : `❌ La risposta giusta è: ${argomento(c.arg).nome}.`;
        const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
        perId("dopo").append(avanti);
        avanti.focus();
      });
      scelte.append(b);
    });
  }
  turno();
}

// Si abbina ogni elemento della colonna di sinistra a quello giusto di destra
function giocoCoppie() {
  const coppie = mescola(GIOCHI.coppie.elenco).slice(0, 6);
  let scelta = null;
  let fatte = 0;
  let errori = 0;
  mostra(`
    <h2>🧩 ${GIOCHI.coppie.nome}</h2>
    <div class="scheda">
      <div class="abbina"><div id="sinistra"></div><div id="destra"></div></div>
      <p class="centro" id="messaggio" aria-live="polite">Tocca una carta a sinistra, poi quella giusta a destra.</p>
      <div class="riga" id="dopo"></div>
    </div>`);
  const messaggio = perId("messaggio");

  mescola(coppie).forEach((c) => {
    const b = bottone(c[0], () => {
      main.querySelectorAll(".preso, .sbagliata").forEach((x) => x.classList.remove("preso", "sbagliata"));
      scelta = { coppia: c, bottone: b };
      b.classList.add("preso");
    });
    perId("sinistra").append(b);
  });
  mescola(coppie).forEach((c) => {
    const b = bottone(c[1], () => {
      main.querySelectorAll(".sbagliata").forEach((x) => x.classList.remove("sbagliata"));
      if (!scelta) { messaggio.textContent = "Prima tocca una carta a sinistra."; return; }
      if (scelta.coppia[1] !== c[1]) {
        errori++;
        b.classList.add("sbagliata");
        messaggio.textContent = "Non è questa, riprova!";
        return;
      }
      [b, scelta.bottone].forEach((x) => { x.classList.remove("preso"); x.classList.add("giusta"); x.disabled = true; });
      scelta = null;
      messaggio.textContent = "✅ Giusto!";
      if (++fatte === coppie.length) {
        messaggio.textContent = errori
          ? `🎉 Finito! Errori: ${errori}.`
          : "🏆 Perfetto, nessun errore!";
        perId("dopo").append(bottone("🔁 Rigioca", giocoCoppie, "principale"));
      }
    });
    perId("destra").append(b);
  });
}

// ---------- QUIZ ----------
const MINIMO = Math.min(10, DOMANDE.length);
const MASSIMO = Math.min(20, DOMANDE.length);

function quiz() {
  progressi.quante = Math.max(MINIMO, Math.min(MASSIMO, progressi.quante));
  mostra(`
    <h2>✅ Mettiti alla prova</h2>
    <div class="scheda centro">
      <label for="quante" class="domanda">Quante domande vuoi? <output id="numero">${progressi.quante}</output></label>
      <input type="range" id="quante" min="${MINIMO}" max="${MASSIMO}" step="1" value="${progressi.quante}">
      <p>Quiz completo, con domande su tutta la lezione:</p>
      <div class="riga" id="completo"></div>
      ${ARGOMENTI.length < 2 ? "" : `<hr><p>Oppure scegli un solo argomento:</p><div class="scelta-argomenti" id="singoli"></div>`}
    </div>`);
  const cursore = perId("quante");
  cursore.oninput = () => {
    progressi.quante = Number(cursore.value);
    perId("numero").textContent = progressi.quante;
    salva();
  };
  perId("completo").append(bottone("🚀 Quiz completo", () => avviaQuiz(), "principale"));
  if (ARGOMENTI.length < 2) return;
  ARGOMENTI.forEach((a) => {
    const nuove = DOMANDE.filter((q) => q.arg === a.id && !progressi.viste[q.id]).length;
    const f = L.immagini?.[a.immagine];
    const figura = f
      ? `<img src="${f.file}" alt="" style="object-position:${f.ritaglio || "center"}">`
      : `<b class="grande">${a.icona}</b>`;
    perId("singoli").append(bottone(
      `${figura}<span>${a.nome}</span><small>${nuove} domande nuove</small>`,
      () => avviaQuiz(a.id)));
  });
}

// Prima le domande mai viste, poi quelle sbagliate, poi quelle viste da più tempo
function scegli(lista, quante) {
  const priorita = (q) => {
    if (!progressi.viste[q.id]) return 0;
    return progressi.risposte[q.id] ? 2 : 1;
  };
  return mescola(lista)
    .sort((a, b) => priorita(a) - priorita(b) || (progressi.viste[a.id] || 0) - (progressi.viste[b.id] || 0))
    .slice(0, quante);
}

// Nel quiz completo le domande sono divise in parti (quasi) uguali tra gli argomenti
function preparaQuiz(idArg) {
  const quante = progressi.quante;
  const di = (id) => DOMANDE.filter((q) => q.arg === id);
  if (idArg) return mescola(scegli(di(idArg), quante));
  const base = Math.floor(quante / ARGOMENTI.length);
  const inPiu = mescola(ARGOMENTI).slice(0, quante % ARGOMENTI.length);
  return mescola(ARGOMENTI.flatMap((a) => scegli(di(a.id), base + (inPiu.includes(a) ? 1 : 0))));
}

function avviaQuiz(idArg, elenco) {
  const domande = elenco || preparaQuiz(idArg);
  progressi.turno++;
  const errate = [];
  let n = 0;

  function domanda() {
    if (n === domande.length) return risultato();
    const q = domande[n];
    const opzioni = q.r
      ? mescola(q.r.map((testo, i) => ({ testo, ok: i === 0 })))
      : [{ testo: "👍 Vero", ok: q.vf }, { testo: "👎 Falso", ok: !q.vf }];

    // nel quiz completo non si mostra il nome dell'argomento: suggerirebbe la risposta
    const titolo = idArg ? argomento(idArg).nome : "Quiz";
    mostra(`
      <h2>${titolo}: domanda ${n + 1} di ${domande.length}</h2>
      <div class="barra"><div style="width:${(n / domande.length) * 100}%"></div></div>
      <div class="scheda">
        <p class="domanda">${q.r ? "" : "Vero o falso? "}${q.d}</p>
        <div class="risposte" id="risposte"></div>
        <div id="esito" aria-live="polite"></div>
        <div class="riga" id="dopo"></div>
      </div>`);
    const risposte = perId("risposte");
    opzioni.forEach((o) => {
      const b = bottone(o.testo, () => {
        [...risposte.children].forEach((x, i) => {
          x.disabled = true;
          if (opzioni[i].ok) x.classList.add("giusta");
        });
        if (!o.ok) { b.classList.add("sbagliata"); errate.push(q); }
        progressi.risposte[q.id] = o.ok;
        progressi.viste[q.id] = progressi.turno;
        salva();
        perId("esito").innerHTML =
          `<p class="spiega"><strong>${o.ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${q.s}</p>`;
        const avanti = bottone("Avanti ➡️", () => { n++; domanda(); }, "principale");
        perId("dopo").append(avanti);
        avanti.focus();
      });
      risposte.append(b);
    });
  }

  function risultato() {
    const giuste = domande.length - errate.length;
    const quota = giuste / domande.length;
    const giudizio =
      quota === 1 ? "🏆 Perfetto!"
      : quota >= 0.8 ? "🌟 Molto bene!"
      : quota >= 0.6 ? "🙂 Bene, ma puoi fare ancora meglio."
      : "💪 Ripassa le schede e riprova: ce la puoi fare!";
    const ripasso = ARGOMENTI.filter((a) => errate.some((q) => q.arg === a.id));

    mostra(`
      <div class="scheda centro">
        <h2>Risultato</h2>
        <p class="voto">${giuste} / ${domande.length}</p>
        <p>${giudizio}</p>
        ${ripasso.length ? "<p>📖 Da ripassare:</p>" : ""}
        <div class="riga" id="ripasso"></div>
        <hr>
        <div class="riga" id="dopo"></div>
      </div>`);
    ripasso.forEach((a) =>
      perId("ripasso").append(bottone(`${a.icona} ${a.nome}`, () => vai("studia", () => studia(a.id)))));
    const dopo = perId("dopo");
    if (errate.length) {
      dopo.append(bottone("🎯 Rifai solo quelle sbagliate", () => avviaQuiz(idArg, mescola(errate)), "principale"));
    }
    dopo.append(
      bottone("🆕 Altre domande", () => avviaQuiz(idArg)),
      bottone("🔁 Cambia quiz", quiz));
  }

  domanda();
}

// ---------- INTERROGAZIONE ----------
function interroga() {
  mostra(`
    <h2>🎤 Interrogazione</h2>
    <div class="scheda centro">
      <p>Come a scuola: racconta un argomento <strong>ad alta voce</strong>, poi controlla con un adulto cosa hai detto.</p>
      <div class="riga" id="scelte"></div>
    </div>`);
  const scelte = perId("scelte");
  ARGOMENTI.forEach((a) => scelte.append(bottone(`${a.icona} ${a.nome}`, () => racconta(a.id))));
  if (ARGOMENTI.length > 1) {
    scelte.append(bottone("🎲 A sorpresa", () => racconta(mescola(ARGOMENTI)[0].id), "principale"));
  }
}

function racconta(id) {
  const a = argomento(id);
  const tracce = a.domandeOrali || a.gruppi.map((g) => g.titolo);
  mostra(`
    <article class="scheda argomento centro" style="--c:${a.colore}">
      ${illustrazione(a.immagine)}
      <h2>${a.icona} Parlami di: ${a.nome}</h2>
      <p>Prova a rispondere ad alta voce:</p>
      <p class="domanda">${tracce.join("<br>")}</p>
      <div class="riga" id="dopo"></div>
    </article>`);
  perId("dopo").append(bottone("👀 Ho finito, controlliamo", () => controlla(id), "principale"));
}

function controlla(id) {
  const a = argomento(id);
  const gruppo = (titolo, punti) =>
    `<h3>${titolo}</h3>` +
    punti.map((t) => `<label class="punto"><input type="checkbox"><span>${t}</span></label>`).join("");

  mostra(`
    <article class="scheda argomento" style="--c:${a.colore}">
      <h2>${a.icona} ${a.nome}: cosa hai detto?</h2>
      <p class="centro">Metti una spunta su quello che hai raccontato.</p>
      ${a.gruppi.map((g) => gruppo(g.titolo, g.fatti.map((f) => f[1]))).join("")}
      <div id="esito" aria-live="polite"></div>
      <div class="riga" id="dopo"></div>
    </article>`);

  perId("dopo").append(
    bottone("⭐ Calcola il risultato", () => {
      const caselle = [...main.querySelectorAll("input")];
      const quota = caselle.filter((c) => c.checked).length / caselle.length;
      progressi.orale[id] = Math.round(quota * 100);
      salva();
      perId("esito").innerHTML = `<p class="spiega">Hai ricordato il <strong>${progressi.orale[id]}%</strong>. ${
        quota >= 0.8 ? "🌟 Ottima interrogazione!" : "💪 Rileggi i punti senza spunta e riprova."}</p>`;
    }, "principale"),
    bottone("🎤 Un'altra interrogazione", interroga));
}

// ---------- PROGRESSI ----------
function paginaProgressi() {
  mostra(`
    <h2>⭐ I miei progressi</h2>
    ${ARGOMENTI.map((a) => {
      const domande = DOMANDE.filter((q) => q.arg === a.id);
      const giuste = domande.filter((q) => progressi.risposte[q.id]).length;
      const orale = progressi.orale[a.id];
      // un argomento è "imparato" con almeno l'80% delle domande giuste
      return `
        <div class="scheda" style="--c:${a.colore}">
          <strong>${a.icona} ${a.nome}</strong> ${domande.length && giuste >= domande.length * 0.8 ? "🏅 Imparato!" : ""}
          <div class="barra"><div style="width:${(giuste / (domande.length || 1)) * 100}%"></div></div>
          <div>Quiz: ${giuste} domande giuste su ${domande.length}<br>
          Interrogazione: ${orale === undefined ? "non ancora fatta" : orale + "%"}</div>
        </div>`;
    }).join("")}
    <div class="riga" id="dopo"></div>`);
  perId("dopo").append(
    bottone("🗑️ Ricomincia da zero", () => {
      if (!confirm("Vuoi cancellare tutti i progressi?")) return;
      progressi = nuoviProgressi();
      salva();
      paginaProgressi();
    }));
}

// ---------- navigazione ----------
const PAGINE = { studia: () => studia(), gioca, quiz, interroga, progressi: paginaProgressi };
// pagine speciali di una singola lezione: mostra(contenitore, strumenti)
(L.extra || []).forEach((x) => {
  PAGINE[x.id] = () => { mostra(""); x.mostra(main, { mostra, bottone, mescola, leggi }); };
});

function vai(nome, azione = PAGINE[nome]) {
  document.querySelectorAll("nav button").forEach((b) =>
    b.classList.toggle("attivo", b.dataset.pagina === nome));
  azione();
  scrollTo(0, 0);
}

document.querySelectorAll("nav button").forEach((b) => (b.onclick = () => vai(b.dataset.pagina)));
vai("studia");
