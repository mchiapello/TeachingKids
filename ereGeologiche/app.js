const main = document.getElementById("contenuto");
const CHIAVE = "ere-geologiche-progressi";

// l'identificativo usa il testo: così si possono aggiungere domande senza perdere i progressi
DOMANDE.forEach((q) => (q.id = q.era + "|" + q.d));

// ---------- progressi (salvati nel browser) ----------
const nuoviProgressi = () => ({ risposte: {}, viste: {}, turno: 0, quante: 10, orale: {} });
let progressi = nuoviProgressi();
try {
  progressi = { ...progressi, ...JSON.parse(localStorage.getItem(CHIAVE)) };
} catch (e) { /* si continua senza salvataggio */ }

function salva() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(progressi)); } catch (e) {}
}

// ---------- funzioni utili ----------
const era = (id) => ERE.find((e) => e.id === id);
// un argomento di quiz è un'era oppure il modulo sull'evoluzione umana
const ARGOMENTI = [...ERE, UOMO];
const argomento = (id) => ARGOMENTI.find((a) => a.id === id);

function mescola(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const maiuscola = (t) => t.charAt(0).toUpperCase() + t.slice(1);

function crea(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function mostra(html) {
  fermaVoce();
  main.innerHTML = html;
}

function bottone(testo, azione, classe = "") {
  const b = crea(`<button class="${classe}">${testo}</button>`);
  b.onclick = azione;
  return b;
}

const puntiEra = (id) => {
  const domande = DOMANDE.filter((q) => q.era === id);
  const giuste = domande.filter((q) => progressi.risposte[q.id]).length;
  // l'era è "imparata" con almeno l'80% delle domande giuste
  return { giuste, totale: domande.length, imparata: giuste >= domande.length * 0.8 };
};

// immagine con didascalia e crediti (i dati delle immagini sono in foto.js)
function illustrazione(chiave, descrizione) {
  const f = FOTO[chiave];
  const licenza = f.licenzaUrl
    ? `<a href="${f.licenzaUrl}" target="_blank" rel="noopener">${f.licenza}</a>`
    : f.licenza;
  return `
    <figure class="figura">
      <img class="illustrazione" src="${f.file}" width="${f.w}" height="${f.h}" alt="${descrizione}">
      <figcaption>${descrizione}
        <small>${f.autore} · ${licenza} · <a href="${f.pagina}" target="_blank" rel="noopener">Wikimedia Commons</a></small>
      </figcaption>
    </figure>`;
}

const lineaDelTempo = () => `
  <div class="linea">
    ${ERE.map((e, i) => `
      <button style="--c:${e.colore}" data-era="${e.id}">
        <span>${e.icona}</span>${i + 1}. ${e.nome.replace("Era ", "")}
        <small>${e.quandoBreve}</small>
      </button>`).join("")}
  </div>
  <div class="freccia">⏳ tanto tempo fa → oggi</div>`;

// ---------- lettura ad alta voce ----------
function fermaVoce() {
  if (window.speechSynthesis) speechSynthesis.cancel();
}

function leggi(testo) {
  fermaVoce();
  const frase = new SpeechSynthesisUtterance(testo);
  frase.lang = "it-IT";
  frase.rate = 0.9;
  speechSynthesis.speak(frase);
}

// ---------- STUDIA ----------
function studia(id = ERE[0].id) {
  const e = era(id);
  const i = ERE.indexOf(e);
  const elenco = (fatti) =>
    `<ul class="fatti">${fatti.map(([icona, t]) => `<li><span>${icona}</span><span>${t}</span></li>`).join("")}</ul>`;

  mostra(`
    ${lineaDelTempo()}
    <article class="scheda era" style="--c:${e.colore}">
      ${illustrazione(e.id, e.descrizione)}
      <h2>${e.icona} ${e.nome} <br><small>(${e.altroNome})</small></h2>
      <div class="quando">🕰️ <strong>${e.quando}</strong><br>Durata: ${e.durata}</div>
      <div class="colonne">
        <section><h3>🌍 Cosa succede alla Terra</h3>${elenco(e.terra)}</section>
        <section><h3>🐾 Cosa succede ai viventi</h3>${elenco(e.viventi)}</section>
      </div>
      <p class="spiega">🔑 <strong>Parole da ricordare:</strong> ${e.parole}</p>
      <div class="riga" id="azioni"></div>
    </article>
    <div class="scheda">
      <strong>📏 Quanto è durata ogni era?</strong>
      <div class="proporzioni">
        ${ERE.map((x, n) => `<div title="${x.nome}" style="--c:${x.colore}; flex:${[3960, 290, 185, 63, 2][n]} 1 0"></div>`).join("")}
      </div>
      <small>I colori sono quelli della linea del tempo. L'era arcaica occupa quasi tutto lo spazio; la quaternaria è così breve che si vede appena!</small>
    </div>`);

  main.querySelector(`[data-era="${id}"]`).classList.add("scelta");
  main.querySelectorAll("[data-era]").forEach((b) => (b.onclick = () => studia(b.dataset.era)));

  const azioni = document.getElementById("azioni");
  if (window.speechSynthesis) {
    const testo = [e.nome, e.quando, "Cosa succede alla Terra.", ...e.terra.map((f) => f[1]),
      "Cosa succede agli esseri viventi.", ...e.viventi.map((f) => f[1])].join(". ");
    azioni.append(bottone("🔊 Ascolta", () => leggi(testo)), bottone("⏹️ Stop", fermaVoce));
  }
  azioni.append(bottone("✅ Quiz su questa era", () => vai("quiz", () => avviaQuiz(id)), "principale"));
  if (i < ERE.length - 1) {
    azioni.append(bottone("Era successiva ➡️", () => { studia(ERE[i + 1].id); scrollTo(0, 0); }));
  }
}

// ---------- GIOCHI ----------
function gioca() {
  mostra(`<h2>🎲 Scegli un gioco</h2><div class="riga" id="giochi"></div>`);
  document.getElementById("giochi").append(
    bottone("🔢 Metti in ordine le ere", giocoOrdine, "principale"),
    bottone("🔎 In quale era succede?", () => giocoQuale(), "principale")
  );
}

function giocoOrdine() {
  let prossima = 0;
  let errori = 0;
  mostra(`
    <h2>🔢 Tocca le ere dalla più antica alla più recente</h2>
    <div class="scheda">
      <div class="riga" id="carte"></div>
      <p class="centro" id="messaggio" aria-live="polite">Qual è la prima?</p>
      <div class="riga" id="dopo"></div>
    </div>`);
  const messaggio = document.getElementById("messaggio");

  mescola(ERE).forEach((e) => {
    const b = bottone(`${e.icona} ${e.nome}`, () => {
      main.querySelectorAll(".sbagliata").forEach((x) => x.classList.remove("sbagliata"));
      if (e !== ERE[prossima]) {
        errori++;
        b.classList.add("sbagliata");
        messaggio.textContent = "Non ancora… ce n'è una più antica. Riprova!";
        return;
      }
      prossima++;
      b.textContent = `${prossima}. ${e.icona} ${e.nome}`;
      b.classList.add("giusta");
      b.disabled = true;
      messaggio.textContent = `Giusto! ${e.quando}.`;
      if (prossima === ERE.length) {
        messaggio.textContent = errori
          ? `🎉 Finito! Errori: ${errori}. Prova a farlo senza sbagliare.`
          : "🏆 Perfetto, nessun errore!";
        document.getElementById("dopo").append(bottone("🔁 Rigioca", giocoOrdine, "principale"));
      }
    });
    document.getElementById("carte").append(b);
  });
}

function giocoQuale() {
  // due fatti per ogni era, scelti a caso (esclusi quelli che valgono per più ere)
  const carte = mescola(ERE.flatMap((e) =>
    mescola([...e.terra, ...e.viventi].filter(([, t]) => !t.includes("grande estinzione")))
      .slice(0, 2)
      .map(([icona, testo]) => ({ era: e.id, icona, testo }))
  ));
  let n = 0;
  let punti = 0;

  function turno() {
    if (n === carte.length) {
      mostra(`
        <div class="scheda centro">
          <h2>Gioco finito!</h2>
          <p class="voto">${punti} / ${carte.length}</p>
          <p>${punti >= 8 ? "🏆 Bravissimo, conosci bene le ere!" : "💪 Ripassa nella pagina Studia e riprova."}</p>
          <div class="riga" id="dopo"></div>
        </div>`);
      document.getElementById("dopo").append(bottone("🔁 Rigioca", giocoQuale, "principale"));
      return;
    }
    const c = carte[n];
    // l'icona dell'era non viene mostrata per non suggerire la risposta
    mostra(`
      <h2>🔎 In quale era succede? (${n + 1}/${carte.length})</h2>
      <div class="scheda">
        <p class="domanda">${maiuscola(c.testo.replace("Alla fine dell'era ", ""))}</p>
        <div class="riga" id="scelte"></div>
        <p class="centro" id="messaggio" aria-live="polite"></p>
        <div class="riga" id="dopo"></div>
      </div>`);
    const scelte = document.getElementById("scelte");
    ERE.forEach((e) => {
      const b = bottone(e.nome, () => {
        const ok = e.id === c.era;
        if (ok) punti++;
        [...scelte.children].forEach((x, i) => {
          x.disabled = true;
          if (ERE[i].id === c.era) x.classList.add("giusta");
        });
        if (!ok) b.classList.add("sbagliata");
        document.getElementById("messaggio").textContent =
          ok ? "✅ Esatto!" : `❌ Era l'${era(c.era).nome.toLowerCase()}.`;
        const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
        document.getElementById("dopo").append(avanti);
        avanti.focus();
      });
      scelte.append(b);
    });
  }
  turno();
}

// ---------- QUIZ ----------
const MINIMO = 10;
const MASSIMO = 20;

function quiz() {
  mostra(`
    <h2>✅ Mettiti alla prova</h2>
    <div class="scheda centro">
      <label for="quante" class="domanda">Quante domande vuoi? <output id="numero">${progressi.quante}</output></label>
      <input type="range" id="quante" min="${MINIMO}" max="${MASSIMO}" step="1" value="${progressi.quante}">
      <p>Quiz completo, con domande su tutte le ere:</p>
      <div class="riga" id="completo"></div>
      <hr>
      <p>Oppure scegli un solo argomento:</p>
      <div class="scelta-ere" id="singole"></div>
    </div>`);
  const cursore = document.getElementById("quante");
  cursore.oninput = () => {
    progressi.quante = Number(cursore.value);
    document.getElementById("numero").textContent = progressi.quante;
    salva();
  };
  document.getElementById("completo").append(bottone("🚀 Quiz completo", () => avviaQuiz(), "principale"));
  ARGOMENTI.forEach((e) => {
    const nuove = DOMANDE.filter((q) => q.era === e.id && !progressi.viste[q.id]).length;
    const f = FOTO[e.immagine || e.id];
    document.getElementById("singole").append(bottone(
      `<img src="${f.file}" alt="" style="object-position:${f.ritaglio || "center"}"><span>${e.nome}</span><small>${nuove} domande nuove</small>`,
      () => avviaQuiz(e.id)
    ));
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

// Nel quiz completo le domande sono divise in parti (quasi) uguali tra le ere
function preparaQuiz(idEra) {
  const quante = progressi.quante;
  const dellEra = (id) => DOMANDE.filter((q) => q.era === id);
  if (idEra) return mescola(scegli(dellEra(idEra), quante));
  const base = Math.floor(quante / ERE.length);
  const inPiu = mescola(ERE).slice(0, quante % ERE.length);
  return mescola(ERE.flatMap((e) => scegli(dellEra(e.id), base + (inPiu.includes(e) ? 1 : 0))));
}

function avviaQuiz(idEra, elenco) {
  const domande = elenco || preparaQuiz(idEra);
  progressi.turno++;
  const errate = [];
  let n = 0;

  function domanda() {
    if (n === domande.length) return risultato();
    const q = domande[n];
    const opzioni = q.r
      ? mescola(q.r.map((testo, i) => ({ testo, ok: i === 0 })))
      : [{ testo: "👍 Vero", ok: q.vf }, { testo: "👎 Falso", ok: !q.vf }];

    // nel quiz completo non si mostra il nome dell'era: suggerirebbe la risposta
    const titolo = idEra ? argomento(idEra).nome : "Quiz";
    mostra(`
      <h2>${titolo}: domanda ${n + 1} di ${domande.length}</h2>
      <div class="barra"><div style="width:${(n / domande.length) * 100}%"></div></div>
      <div class="scheda">
        <p class="domanda">${q.vf === undefined ? "" : "Vero o falso? "}${q.d}</p>
        <div class="risposte" id="risposte"></div>
        <div id="esito" aria-live="polite"></div>
        <div class="riga" id="dopo"></div>
      </div>`);
    const risposte = document.getElementById("risposte");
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
        document.getElementById("esito").innerHTML =
          `<p class="spiega"><strong>${o.ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${q.s}</p>`;
        const avanti = bottone("Avanti ➡️", () => { n++; domanda(); }, "principale");
        document.getElementById("dopo").append(avanti);
        avanti.focus();
      });
      risposte.append(b);
    });
  }

  function risultato() {
    const giuste = domande.length - errate.length;
    const quota = giuste / domande.length;
    const giudizio =
      quota === 1 ? "🏆 Perfetto! Sei un vero scienziato!"
      : quota >= 0.8 ? "🌟 Molto bene!"
      : quota >= 0.6 ? "🙂 Bene, ma puoi fare ancora meglio."
      : "💪 Ripassa le schede e riprova: ce la puoi fare!";
    const ripasso = ARGOMENTI.filter((e) => errate.some((q) => q.era === e.id));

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
    ripasso.forEach((e) =>
      document.getElementById("ripasso").append(
        bottone(`${e.icona} ${e.nome}`, () =>
          e === UOMO ? vai("uomo") : vai("studia", () => studia(e.id)))
      )
    );
    const dopo = document.getElementById("dopo");
    if (errate.length) {
      dopo.append(bottone("🎯 Rifai solo quelle sbagliate", () => avviaQuiz(idEra, mescola(errate)), "principale"));
    }
    dopo.append(
      bottone("🆕 Altre domande", () => avviaQuiz(idEra)),
      bottone("🔁 Cambia quiz", quiz)
    );
  }

  domanda();
}

// ---------- INTERROGAZIONE ----------
function interroga() {
  mostra(`
    <h2>🎤 Interrogazione</h2>
    <div class="scheda centro">
      <p>Come a scuola: racconta un'era <strong>ad alta voce</strong>, poi controlla con un adulto cosa hai detto.</p>
      <div class="riga" id="scelte"></div>
    </div>`);
  const scelte = document.getElementById("scelte");
  ERE.forEach((e) => scelte.append(bottone(`${e.icona} ${e.nome}`, () => racconta(e.id))));
  scelte.append(bottone("🎲 A sorpresa", () => racconta(mescola(ERE)[0].id), "principale"));
}

function racconta(id) {
  const e = era(id);
  mostra(`
    <article class="scheda era centro" style="--c:${e.colore}">
      ${illustrazione(e.id, e.descrizione)}
      <h2>Parlami dell'${e.nome.toLowerCase()}</h2>
      <p>Prova a rispondere ad alta voce:</p>
      <p class="domanda">🕰️ Quando è avvenuta?<br>🌍 Cosa è successo alla Terra?<br>🐾 Cosa è successo agli esseri viventi?</p>
      <div class="riga" id="dopo"></div>
    </article>`);
  document.getElementById("dopo").append(
    bottone("👀 Ho finito, controlliamo", () => controlla(id), "principale")
  );
}

function controlla(id) {
  const e = era(id);
  const gruppo = (titolo, punti) =>
    `<h3>${titolo}</h3>` +
    punti.map((t) => `<label class="punto"><input type="checkbox"><span>${t}</span></label>`).join("");

  mostra(`
    <article class="scheda era" style="--c:${e.colore}">
      <h2>${e.icona} ${e.nome}: cosa hai detto?</h2>
      <p class="centro">Metti una spunta su quello che hai raccontato.</p>
      ${gruppo("🕰️ Quando", [e.quando])}
      ${gruppo("🌍 La Terra", e.terra.map((f) => f[1]))}
      ${gruppo("🐾 Gli esseri viventi", e.viventi.map((f) => f[1]))}
      <div id="esito" aria-live="polite"></div>
      <div class="riga" id="dopo"></div>
    </article>`);

  const dopo = document.getElementById("dopo");
  dopo.append(
    bottone("⭐ Calcola il risultato", () => {
      const caselle = [...main.querySelectorAll("input")];
      const quota = caselle.filter((c) => c.checked).length / caselle.length;
      progressi.orale[id] = Math.round(quota * 100);
      salva();
      document.getElementById("esito").innerHTML = `<p class="spiega">Hai ricordato il <strong>${progressi.orale[id]}%</strong>. ${
        quota >= 0.8 ? "🌟 Ottima interrogazione!" : "💪 Rileggi i punti senza spunta e riprova."}</p>`;
    }, "principale"),
    bottone("🎤 Un'altra interrogazione", interroga)
  );
}

// ---------- PROGRESSI ----------
function paginaProgressi() {
  mostra(`
    <h2>⭐ I miei progressi</h2>
    ${ARGOMENTI.map((e) => {
      const { giuste, totale, imparata } = puntiEra(e.id);
      const orale = progressi.orale[e.id];
      return `
        <div class="scheda" style="--c:${e.colore}">
          <strong>${e.icona} ${e.nome}</strong> ${imparata ? "🏅 Imparata!" : ""}
          <div class="barra"><div style="width:${(giuste / totale) * 100}%"></div></div>
          <div>Quiz: ${giuste} domande giuste su ${totale}<br>
          ${e === UOMO ? "" : "Interrogazione: " + (orale === undefined ? "non ancora fatta" : orale + "%")}</div>
        </div>`;
    }).join("")}
    <div class="riga" id="dopo"></div>`);
  document.getElementById("dopo").append(
    bottone("🗑️ Ricomincia da zero", () => {
      if (!confirm("Vuoi cancellare tutti i progressi?")) return;
      progressi = nuoviProgressi();
      salva();
      paginaProgressi();
    })
  );
}

// ---------- navigazione ----------
const PAGINE = { studia: () => studia(), uomo: () => paginaUomo(), gioca, quiz, interroga, progressi: paginaProgressi };

function vai(nome, azione = PAGINE[nome]) {
  document.querySelectorAll("nav button").forEach((b) =>
    b.classList.toggle("attivo", b.dataset.pagina === nome)
  );
  azione();
  scrollTo(0, 0);
}

document.querySelectorAll("nav button").forEach((b) => (b.onclick = () => vai(b.dataset.pagina)));
vai("studia");
