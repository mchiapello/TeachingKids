// Due pagine in più per la lezione sui pronomi personali:
// «Tabella» (inglese, italiano, quando lo uso) e «Smista» (he, she, it o they?).
(() => {
  const TABELLA = [
    ["I", "io", "parlo di me"],
    ["you", "tu", "parlo a un amico"],
    ["he", "lui", "un bambino, un uomo"],
    ["she", "lei", "una bambina, una donna"],
    ["it", "esso, essa", "un animale o una cosa"],
    ["we", "noi", "io + altri"],
    ["you", "voi", "parlo a più persone"],
    ["they", "loro", "più persone, animali o cose"]
  ];

  // figure da smistare: [emoji, nome inglese, nome italiano, pronome]
  const FIGURE = [
    ["👨", "The man", "l'uomo", "he"],
    ["👨‍🍳", "The chef", "il cuoco", "he"],
    ["👦", "The boy", "il bambino", "he"],
    ["👴", "The grandpa", "il nonno", "he"],
    ["🤴", "The king", "il re", "he"],
    ["👵", "The granny", "la nonna", "she"],
    ["👩‍🏫", "The teacher", "la maestra", "she"],
    ["👧", "Ann", "Ann, una bambina", "she"],
    ["👸", "The queen", "la regina", "she"],
    ["👩", "The mum", "la mamma", "she"],
    ["🌳", "The tree", "l'albero", "it"],
    ["🐶", "The dog", "il cane", "it"],
    ["🎁", "The gift", "il regalo", "it"],
    ["🍎", "The apple", "la mela", "it"],
    ["⚽", "The ball", "la palla", "it"],
    ["🐱", "The cat", "il gatto", "it"],
    ["🐱🐱🐱", "The cats", "i gatti", "they"],
    ["🎒🎒🎒", "The bags", "gli zaini", "they"],
    ["☕☕", "The cups", "le tazze", "they"],
    ["🐶🐶", "The dogs", "i cani", "they"],
    ["👧👦", "Ann and Tom", "Ann e Tom", "they"],
    ["🍎🍎🍎", "The apples", "le mele", "they"]
  ];
  const PRONOMI = ["he", "she", "it", "they"];
  const PERCHE = {
    he: "è un bambino o un uomo",
    she: "è una bambina o una donna",
    it: "è un animale o una cosa, uno solo",
    they: "sono tanti: persone, animali o cose"
  };

  // legge con voce inglese
  function parla(testo) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const f = new SpeechSynthesisUtterance(testo);
    f.lang = "en-GB";
    f.rate = 0.8;
    speechSynthesis.speak(f);
  }

  // ---------- tabella ----------
  function tabella(contenitore, { mostra }) {
    mostra(`
      <h2>📋 Personal pronouns</h2>
      <div class="scheda">
        <p>Tocca la parola inglese per sentirla.</p>
        <table class="pronomi">
          <thead><tr><th>English</th><th>Italiano</th><th>Quando lo uso</th></tr></thead>
          <tbody>${TABELLA.map(([en, it, quando], i) =>
            `<tr><td><button class="parola-en" data-i="${i}">🔊 ${en}</button></td><td>${it}</td><td>${quando}</td></tr>`).join("")}</tbody>
        </table>
      </div>`);
    contenitore.querySelectorAll(".parola-en").forEach((b) => { b.onclick = () => parla(TABELLA[b.dataset.i][0]); });
  }

  // ---------- smista: he, she, it o they? ----------
  function smista(contenitore, strumenti) {
    const { mostra, bottone, mescola } = strumenti;
    const carte = mescola(FIGURE).slice(0, 10);
    const colonne = { he: [], she: [], it: [], they: [] };
    let i = 0;
    let punti = 0;

    const riepilogo = () => `
      <div class="colonne">${PRONOMI.map((p) => `
        <div class="colonna"><h3>${p[0].toUpperCase() + p.slice(1)}</h3>
          ${colonne[p].map(([e, n]) => `<div class="cartina"><span>${e}</span>${n}</div>`).join("")}
        </div>`).join("")}
      </div>`;

    const turno = () => {
      if (i === carte.length) {
        mostra(`
          <div class="scheda centro">
            <h2>Gioco finito!</h2>
            <p class="voto">${punti} / ${carte.length}</p>
            <p>${punti >= carte.length * 0.8 ? "🏆 Ottimo lavoro!" : "💪 Ripassa la tabella e riprova."}</p>
            ${riepilogo()}
            <div class="riga" id="dopo"></div>
          </div>`);
        contenitore.querySelector("#dopo").append(bottone("🔁 Rigioca", () => smista(contenitore, strumenti), "principale"));
        return;
      }
      const [emoji, nome, italiano, giusto] = carte[i];
      mostra(`
        <h2>🧺 Smista (${i + 1}/${carte.length})</h2>
        <div class="scheda centro">
          <p>In quale colonna va? <strong>He</strong>, <strong>she</strong>, <strong>it</strong> o <strong>they</strong>?</p>
          <div class="figura"><span class="figura-emoji">${emoji}</span><span class="figura-nome">${nome}</span></div>
          <div class="riga" id="voce"></div>
          <div class="riga" id="scelte"></div>
          <div id="esito" aria-live="polite"></div>
          <div class="riga" id="dopo"></div>
          <div id="colonne">${riepilogo()}</div>
        </div>`);
      contenitore.querySelector("#voce").append(bottone("🔊 Ascolta", () => parla(nome)));
      const scelte = contenitore.querySelector("#scelte");
      PRONOMI.forEach((p) => {
        const b = bottone(p[0].toUpperCase() + p.slice(1), () => {
          const ok = p === giusto;
          if (ok) punti++;
          [...scelte.children].forEach((x) => { x.disabled = true; if (x.textContent.toLowerCase() === giusto) x.classList.add("giusta"); });
          if (!ok) b.classList.add("sbagliata");
          colonne[giusto].push([emoji, nome]);
          contenitore.querySelector("#colonne").innerHTML = riepilogo();
          contenitore.querySelector("#esito").innerHTML =
            `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${nome} (${italiano}) → <strong>${giusto}</strong>: ${PERCHE[giusto]}.</p>`;
          const avanti = bottone("Avanti ➡️", () => { i++; turno(); }, "principale");
          contenitore.querySelector("#dopo").append(avanti);
          avanti.focus();
        }, "principale");
        scelte.append(b);
      });
    };
    turno();
  }

  LEZIONE.extra = [
    { id: "tabella", nome: "Tabella", icona: "📋", mostra: tabella },
    { id: "smista", nome: "Smista", icona: "🧺", mostra: smista }
  ];
})();
