// Due aggiunte per la lezione sull'era terziaria:
// la linea del tempo delle ere (in Studia, «La nuova Terra») e il gioco «Smista»
// (dinosauri o mammiferi?), che rifà la tabella del libro.
(() => {
  // ---------- linea del tempo ----------
  // Stesse ere, colori e date del modulo «Viaggio nel tempo» (ereGeologiche/dati.js).
  const ERE = [
    { nome: "Arcaica", icona: "🌋", breve: "4,5 miliardi → 540 milioni", colore: "#b3402a" },
    { nome: "Primaria", icona: "🐟", breve: "540 → 250 milioni", colore: "#1f6f9f" },
    { nome: "Secondaria", icona: "🦕", breve: "250 → 65 milioni", colore: "#2e7d46" },
    { nome: "Terziaria", icona: "🐒", breve: "65 → 2 milioni", colore: "#8a5a14", qui: true },
    { nome: "Quaternaria", icona: "🦣", breve: "2 milioni → oggi", colore: "#5b3f99" }
  ];

  const lineaDelTempo = () => `
    <section class="tempo">
      <h3>🕰️ Le ere della Terra</h3>
      <div class="ere">
        ${ERE.map((e, i) => `
          <div class="tessera${e.qui ? " qui" : ""}" style="--c:${e.colore}">
            <span>${e.icona}</span>${i + 1}. ${e.nome}
            <small>${e.breve}</small>
          </div>`).join("")}
      </div>
      <div class="freccia">⏳ tanto tempo fa → oggi</div>
      <p class="nota-tempo">L'era terziaria viene <strong>dopo</strong> l'era dei dinosauri e <strong>prima</strong> dell'era quaternaria, quella in cui viviamo noi. Dura <strong>63 milioni di anni</strong>.</p>
    </section>`;

  // il motore disegna la pagina Studia: subito dopo, in «La nuova Terra»,
  // la linea del tempo va sotto il riquadro
  new MutationObserver(() => {
    const main = document.querySelector("main");
    if (!main?.querySelector('[data-arg="terra"].scelta') || main.querySelector(".tempo")) return;
    main.querySelector(".argomento .riquadro")?.insertAdjacentHTML("afterend", lineaDelTempo());
  }).observe(document.documentElement, { childList: true, subtree: true });

  // ---------- smista: dinosauri o mammiferi? ----------
  const COLONNE = {
    dinosauri: { nome: "🦖 Dinosauri", titolo: "🦖 I dinosauri…" },
    mammiferi: { nome: "🐿️ Mammiferi", titolo: "🐿️ I mammiferi…" }
  };
  // [frase, colonna giusta, spiegazione]
  const CARTE = [
    ["avevano il sangue freddo", "dinosauri", "I dinosauri erano rettili, animali a sangue freddo."],
    ["avevano bisogno di grandi quantità di cibo", "dinosauri", "Erano enormi e dovevano mangiare tantissimo."],
    ["erano molto grandi e trovavano difficilmente un rifugio", "dinosauri", "Un animale gigante non si nasconde facilmente."],
    ["deponevano le uova", "dinosauri", "I dinosauri nascevano dalle uova, come i rettili di oggi."],
    ["si sono estinti", "dinosauri", "I dinosauri scomparvero alla fine dell'era secondaria."],
    ["avevano il sangue caldo", "mammiferi", "Il sangue caldo li aiutava a resistere al gelo."],
    ["resistevano meglio al gelo", "mammiferi", "Grazie al sangue caldo e alla pelliccia."],
    ["si sfamavano con poco", "mammiferi", "Bastava loro quello che trovavano."],
    ["erano piccoli e trovavano facilmente un rifugio", "mammiferi", "Essere piccoli era un vantaggio per ripararsi."],
    ["partoriscono i loro piccoli", "mammiferi", "I mammiferi non depongono le uova."],
    ["allattano i piccoli", "mammiferi", "La mamma nutre i piccoli con il suo latte."],
    ["hanno il corpo ricoperto di peli e pellicce", "mammiferi", "Quasi tutti i mammiferi hanno peli o pelliccia."],
    ["si prendono cura dei cuccioli finché sono autonomi", "mammiferi", "Li curano finché sanno cavarsela da soli."],
    ["si adattarono al nuovo ambiente", "mammiferi", "L'adattamento li fece sopravvivere."]
  ];

  function smista(contenitore, strumenti) {
    const { mostra, bottone, mescola } = strumenti;
    const carte = mescola(CARTE).slice(0, 10);
    const messe = { dinosauri: [], mammiferi: [] };
    let i = 0;
    let punti = 0;

    const tabella = () => `
      <div class="tabella">${Object.entries(COLONNE).map(([id, c]) => `
        <div class="colonna ${id}"><h3>${c.titolo}</h3>
          <ul>${messe[id].map((f) => `<li>${f}</li>`).join("")}</ul>
        </div>`).join("")}
      </div>`;

    const turno = () => {
      if (i === carte.length) {
        mostra(`
          <div class="scheda centro">
            <h2>Gioco finito!</h2>
            <p class="voto">${punti} / ${carte.length}</p>
            <p>${punti >= carte.length * 0.8 ? "🏆 Ottimo lavoro!" : "💪 Ripassa nella pagina Studia e riprova."}</p>
            ${tabella()}
            <div class="riga" id="dopo"></div>
          </div>`);
        contenitore.querySelector("#dopo").append(bottone("🔁 Rigioca", () => smista(contenitore, strumenti), "principale"));
        return;
      }
      const [frase, giusta, perche] = carte[i];
      mostra(`
        <h2>🧺 Smista (${i + 1}/${carte.length})</h2>
        <div class="scheda centro">
          <p>Di chi si parla? Dei <strong>dinosauri</strong> o dei <strong>mammiferi</strong>?</p>
          <p class="carta">«… ${frase}»</p>
          <div class="riga" id="scelte"></div>
          <div id="esito" aria-live="polite"></div>
          <div class="riga" id="dopo"></div>
          <div id="tabella">${tabella()}</div>
        </div>`);
      const scelte = contenitore.querySelector("#scelte");
      Object.entries(COLONNE).forEach(([id, c]) => {
        const b = bottone(c.nome, () => {
          const ok = id === giusta;
          if (ok) punti++;
          [...scelte.children].forEach((x, n) => {
            x.disabled = true;
            if (Object.keys(COLONNE)[n] === giusta) x.classList.add("giusta");
          });
          if (!ok) b.classList.add("sbagliata");
          messe[giusta].push(frase);
          contenitore.querySelector("#tabella").innerHTML = tabella();
          contenitore.querySelector("#esito").innerHTML =
            `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong> ${COLONNE[giusta].nome}: ${perche}</p>`;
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
    { id: "smista", nome: "Smista", icona: "🧺", mostra: smista }
  ];
})();
