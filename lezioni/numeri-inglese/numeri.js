// Tre pagine in più per la lezione sui numeri in inglese:
// «Numeri» (tabellone 1-100), «Ascolta» (che numero senti?) e «Scrivi» (scrivi la parola).
(() => {
  const livelli = [
    { nome: "Da 1 a 10", numeri: Array.from({ length: 10 }, (_, i) => i + 1) },
    { nome: "Da 11 a 20", numeri: Array.from({ length: 10 }, (_, i) => i + 11) },
    { nome: "Le decine", numeri: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100] },
    { nome: "Da 21 a 99", numeri: Array.from({ length: 79 }, (_, i) => i + 21).filter((n) => n % 10) },
    { nome: "Tutti da 1 a 100", numeri: Array.from({ length: 100 }, (_, i) => i + 1) }
  ];
  const normale = (t) => t.toLowerCase().trim().replace(/\s*[-\s]\s*/g, "-");

  // legge una parola con voce inglese
  function parla(testo) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const f = new SpeechSynthesisUtterance(testo);
    f.lang = "en-GB";
    f.rate = 0.8;
    speechSynthesis.speak(f);
  }

  // ---------- tabellone ----------
  function tabellone(contenitore, { mostra, bottone }) {
    mostra(`
      <h2>🔢 Il tabellone dei numeri</h2>
      <div class="scheda centro">
        <p>Tocca un numero: lo vedi scritto in inglese e lo senti.</p>
        <p class="numero-grande" id="cifra">?</p>
        <p class="parola-grande" id="parola" aria-live="polite"></p>
        <div class="tabellone" id="griglia"></div>
      </div>`);
    for (let n = 1; n <= 100; n++) {
      contenitore.querySelector("#griglia").append(bottone(String(n), () => {
        contenitore.querySelector("#cifra").textContent = n;
        contenitore.querySelector("#parola").textContent = inglese(n);
        parla(inglese(n));
      }));
    }
  }

  // ---------- scelta del livello (comune ai due giochi) ----------
  function menu(contenitore, { mostra, bottone }, titolo, avvia) {
    mostra(`
      <h2>${titolo}</h2>
      <div class="scheda centro">
        <p>Scegli i numeri da allenare:</p>
        <div class="riga" id="scelte"></div>
      </div>`);
    livelli.forEach((l) => contenitore.querySelector("#scelte").append(bottone(l.nome, () => avvia(l), "principale")));
  }

  function fine(contenitore, strumenti, punti, totale, rigioca, altro) {
    const { mostra, bottone } = strumenti;
    mostra(`
      <div class="scheda centro">
        <h2>Gioco finito!</h2>
        <p class="voto">${punti} / ${totale}</p>
        <p>${punti >= totale * 0.8 ? "🏆 Ottimo lavoro!" : "💪 Ripassa nelle pagine Studia e Numeri e riprova."}</p>
        <div class="riga" id="dopo"></div>
      </div>`);
    contenitore.querySelector("#dopo").append(bottone("🔁 Rigioca", rigioca, "principale"), bottone("🔢 Altri numeri", altro));
  }

  // ---------- ascolta: che numero senti? ----------
  function ascolta(contenitore, strumenti) {
    const { mostra, bottone, mescola } = strumenti;
    menu(contenitore, strumenti, "👂 Che numero senti?", (livello) => gioca(livello));

    function gioca(livello) {
      const carte = mescola(livello.numeri).slice(0, 10);
      let i = 0;
      let punti = 0;
      const turno = () => {
        if (i === carte.length) return fine(contenitore, strumenti, punti, carte.length, () => gioca(livello), () => ascolta(contenitore, strumenti));
        const giusto = carte[i];
        const vicini = mescola(livello.numeri.filter((n) => n !== giusto)).slice(0, 2);
        mostra(`
          <h2>👂 Ascolta (${i + 1}/${carte.length})</h2>
          <div class="scheda centro">
            <div class="riga" id="voce"></div>
            <p>Che numero hai sentito?</p>
            <div class="riga" id="scelte"></div>
            <div id="esito" aria-live="polite"></div>
            <div class="riga" id="dopo"></div>
          </div>`);
        const ripeti = bottone("🔊 Ascolta", () => parla(inglese(giusto)), "principale");
        contenitore.querySelector("#voce").append(ripeti);
        if (!window.speechSynthesis) contenitore.querySelector("#esito").innerHTML = `<p class="spiega">Questo browser non sa leggere ad alta voce: usa il tabellone o gioca a «Scrivi».</p>`;
        parla(inglese(giusto));
        const scelte = contenitore.querySelector("#scelte");
        mescola([giusto, ...vicini]).forEach((n) => {
          const b = bottone(String(n), () => {
            const ok = n === giusto;
            if (ok) punti++;
            [...scelte.children].forEach((x) => { x.disabled = true; if (x.textContent === String(giusto)) x.classList.add("giusta"); });
            if (!ok) b.classList.add("sbagliata");
            contenitore.querySelector("#esito").innerHTML = `<p class="spiega"><strong>${ok ? "✅ Giusto!" : "❌ Non è così."}</strong> «${inglese(giusto)}» è ${giusto}.</p>`;
            const avanti = bottone("Avanti ➡️", () => { i++; turno(); }, "principale");
            contenitore.querySelector("#dopo").append(avanti);
            avanti.focus();
          });
          scelte.append(b);
        });
      };
      turno();
    }
  }

  // ---------- scrivi: scrivi la parola inglese ----------
  function scrivi(contenitore, strumenti) {
    const { mostra, bottone, mescola } = strumenti;
    menu(contenitore, strumenti, "✏️ Scrivi il numero in inglese", (livello) => gioca(livello));

    function gioca(livello) {
      const carte = mescola(livello.numeri).slice(0, 10);
      let i = 0;
      let punti = 0;
      const turno = () => {
        if (i === carte.length) return fine(contenitore, strumenti, punti, carte.length, () => gioca(livello), () => scrivi(contenitore, strumenti));
        const n = carte[i];
        const giusta = inglese(n);
        let tentativi = 0;
        mostra(`
          <h2>✏️ Scrivi (${i + 1}/${carte.length})</h2>
          <div class="scheda centro">
            <p class="numero-grande">${n}</p>
            <div class="riga"><button id="voce">🔊 Ascolta</button><button id="aiuto">💡 Aiutino</button></div>
            <input class="casella" id="risposta" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Scrivi il numero ${n} in inglese">
            <div class="riga"><button class="principale" id="controlla">Controlla</button></div>
            <div id="esito" aria-live="polite"></div>
            <div class="riga" id="dopo"></div>
          </div>`);
        const campo = contenitore.querySelector("#risposta");
        const esito = contenitore.querySelector("#esito");
        const controlla = contenitore.querySelector("#controlla");
        campo.focus();
        contenitore.querySelector("#voce").onclick = () => parla(giusta);
        contenitore.querySelector("#aiuto").onclick = () => {
          esito.innerHTML = `<p class="spiega">💡 Comincia con «${giusta[0]}» e ha ${giusta.replace(/-/g, "").length} lettere${giusta.includes("-") ? " (più il trattino)" : ""}.</p>`;
          campo.focus();
        };
        const chiudi = (ok, messaggio) => {
          campo.disabled = true;
          controlla.disabled = true;
          esito.innerHTML = `<p class="spiega"><strong>${messaggio}</strong> ${n} si scrive «${giusta}».</p>`;
          const avanti = bottone("Avanti ➡️", () => { i++; turno(); }, "principale");
          contenitore.querySelector("#dopo").append(avanti);
          avanti.focus();
        };
        const verifica = () => {
          if (!campo.value.trim()) return;
          tentativi++;
          if (normale(campo.value) === giusta) {
            if (tentativi === 1) punti++;
            chiudi(true, tentativi === 1 ? "✅ Giusto!" : "✅ Ci sei arrivato!");
          } else if (tentativi === 1) {
            esito.innerHTML = `<p class="spiega">🤔 Non è ancora giusto. Controlla le lettere e riprova!</p>`;
            campo.select();
          } else {
            chiudi(false, "❌ Non è così.");
          }
        };
        controlla.onclick = verifica;
        campo.onkeydown = (e) => { if (e.key === "Enter") verifica(); };
      };
      turno();
    }
  }

  LEZIONE.extra = [
    { id: "tabellone", nome: "Numeri", icona: "🔢", mostra: tabellone },
    { id: "ascolta", nome: "Ascolta", icona: "👂", mostra: ascolta },
    { id: "scrivi", nome: "Scrivi", icona: "✏️", mostra: scrivi }
  ];
})();
