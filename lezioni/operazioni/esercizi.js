// Pagine in più della lezione «Le operazioni»: esercizi in colonna.
// Addizioni, sottrazioni e moltiplicazioni sono generate a caso; le divisioni per ora sono «in arrivo».
// Le colonne si contano da destra: 0 = unità, 1 = decine, 2 = centinaia, 3 = migliaia.
(() => {
  const NOMI = ["Unità", "Decine", "Centinaia", "Migliaia", "Decine di migliaia", "Centinaia di migliaia"];
  const caso = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const cifre = (n) => String(n).split("").reverse().map(Number);
  const allinea = (n, W) => Array.from({ length: W }, (_, i) => (cifre(n)[i] ?? "") + "");

  // punteggio e livello scelto, salvati nel browser
  const CHIAVE = "ragazzi-operazioni-esercizi";
  let dati = {};
  try { dati = JSON.parse(localStorage.getItem(CHIAVE)) || {}; } catch (e) {}
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(dati)); } catch (e) {} };

  // ---------- passi della soluzione ----------

  // Somma in colonna di più righe (ogni riga: cifre da destra, undefined = casella vuota)
  function passiSomma(righe, W, riga, prima = "") {
    const passi = [];
    const riporti = Array(W).fill("");
    let r = 0;
    for (let i = 0; i < W; i++) {
      const termini = righe.map((x) => x[i]).filter((x) => x !== undefined);
      if (!termini.length && !r) break;
      const s = termini.reduce((a, b) => a + b, 0) + r;
      let t = `${prima}${NOMI[i]}: `;
      if (!termini.length) t += `c'è solo il riporto. Scrivi ${r}.`;
      else if (termini.length === 1 && !r) t += `c'è solo il ${s}. Scrivi ${s}.`;
      else {
        t += `${termini.join(" + ")}${r ? ` + ${r} di riporto` : ""} = ${s}. `;
        t += s >= 10 ? `Scrivi ${s % 10} e riporta ${Math.floor(s / 10)}.` : `Scrivi ${s}.`;
      }
      r = Math.floor(s / 10);
      if (r) riporti[i + 1] = String(r);
      passi.push({ celle: [[riga, i]], testo: t });
    }
    return { passi, riporti };
  }

  // Un numero per una cifra; spostamento 1 = seconda riga (moltiplica per le decine)
  function passiPer(A, m, W, riga, spostamento = 0, prima = "") {
    const passi = [];
    const riporti = Array(W).fill("");
    let r = 0;
    A.forEach((x, i) => {
      const p = x * m;
      const s = p + r;
      const col = i + spostamento;
      const ultima = i === A.length - 1;
      let t = `${prima}${x} × ${m} = ${p}${r ? `, più ${r} di riporto fa ${s}` : ""}. `;
      const celle = [[riga, col]];
      if (s >= 10 && !ultima) {
        t += `Scrivi ${s % 10} e riporta ${Math.floor(s / 10)}.`;
        riporti[col + 1] = String(Math.floor(s / 10));
      } else if (s >= 10) {
        t += `È l'ultima cifra: scrivi tutto il ${s}.`;
        celle.push([riga, col + 1]);
      } else t += `Scrivi ${s}.`;
      r = Math.floor(s / 10);
      passi.push({ celle, testo: t });
    });
    return { passi, riporti };
  }

  // ---------- costruzione degli esercizi ----------
  // Ogni esercizio: W colonne, righe da disegnare, riporti (aiuto), passi.
  // Riga: { tipo: "dato" | "linea" | "input", segno, cifre / atteso, fissi }

  function addizione(a, b) {
    const W = Math.max(String(a).length, String(b).length) + 1;
    const { passi, riporti } = passiSomma([cifre(a), cifre(b)], W, "r");
    return {
      W, passi, aiuto: riporti, testo: `${a} + ${b}`,
      righe: [
        { tipo: "dato", cifre: allinea(a, W) },
        { tipo: "dato", segno: "+", cifre: allinea(b, W) },
        { tipo: "linea" },
        { tipo: "input", id: "r", nome: "risultato", atteso: allinea(a + b, W) }
      ]
    };
  }

  function sottrazione(a, b) {
    const W = String(a).length;
    const A = cifre(a), B = cifre(b);
    const lunghezza = String(a - b).length;
    const nuove = Array(W).fill("");
    const passi = [];
    let prestito = 0;
    for (let i = 0; i < W; i++) {
      const x = A[i];
      const y = B[i];
      let su = x - prestito;
      let t = `${NOMI[i]}: `;
      if (prestito) {
        t += x === 0
          ? "lo 0 non aveva niente da prestare: ha chiesto alla cifra a sinistra, è diventato 10, ha prestato 1 ed è rimasto 9. "
          : `il ${x} ha prestato 1: ora è ${su}. `;
      }
      if (su < 0) { su += 10; prestito = 1; }
      else if (y !== undefined && su < y) {
        t += `${su} − ${y} non si può: chiedi in prestito 1 alla cifra a sinistra. Il ${su} diventa ${su + 10}. `;
        su += 10;
        prestito = 1;
      } else prestito = 0;
      if (su !== x) nuove[i] = String(su);
      const d = su - (y || 0);
      if (i >= lunghezza) t += "è uno 0 all'inizio del numero: non si scrive, lascia la casella vuota.";
      else if (y === undefined) t += `sotto non c'è niente: scrivi ${su}.`;
      else t += `${su} − ${y} = ${d}. Scrivi ${d}.`;
      passi.push({ celle: [["r", i]], testo: t });
    }
    return {
      W, passi, aiuto: nuove, barra: true, testo: `${a} − ${b}`,
      righe: [
        { tipo: "dato", cifre: allinea(a, W), minuendo: true },
        { tipo: "dato", segno: "−", cifre: allinea(b, W) },
        { tipo: "linea" },
        { tipo: "input", id: "r", nome: "risultato", atteso: allinea(a - b, W) }
      ]
    };
  }

  function perUnaCifra(a, m) {
    const W = String(a).length + 1;
    const { passi, riporti } = passiPer(cifre(a), m, W, "r");
    passi.forEach((p, i) => (p.testo = `${NOMI[i]}: ${p.testo}`));
    return {
      W, passi, aiuto: riporti, testo: `${a} × ${m}`,
      righe: [
        { tipo: "dato", cifre: allinea(a, W) },
        { tipo: "dato", segno: "×", cifre: allinea(m, W) },
        { tipo: "linea" },
        { tipo: "input", id: "r", nome: "risultato", atteso: allinea(a * m, W) }
      ]
    };
  }

  function perDueCifre(a, m) {
    const W = String(a).length + 2;
    const [u, d] = cifre(m);
    const A = cifre(a);
    const p1 = a * u;
    const p2 = a * d * 10;
    const riga1 = passiPer(A, u, W, "p1", 0, `Prima riga, per ${u}: `);
    const riga2 = passiPer(A, d, W, "p2", 1, `Seconda riga, per ${d}: `);
    riga2.passi[0].testo = `Seconda riga: ora moltiplichi per ${d}, cioè per ${d} decine. Sotto le unità c'è già il trattino. ` +
      riga2.passi[0].testo.replace(/^Seconda riga, per \d: /, "");
    const sotto = cifre(p2);
    sotto[0] = undefined; // il trattino
    const somma = passiSomma([cifre(p1), sotto], W, "r", "Somma delle due righe, ");
    return {
      W, passi: [...riga1.passi, ...riga2.passi, ...somma.passi], aiuto: Array(W).fill(""), testo: `${a} × ${m}`,
      righe: [
        { tipo: "dato", cifre: allinea(a, W) },
        { tipo: "dato", segno: "×", cifre: allinea(m, W) },
        { tipo: "linea" },
        { tipo: "input", id: "p1", nome: `prima riga, per ${u}`, atteso: allinea(p1, W) },
        { tipo: "input", id: "p2", nome: `seconda riga, per ${d}`, atteso: allinea(p2, W), fissi: { 0: "–" } },
        { tipo: "linea" },
        { tipo: "input", id: "r", nome: "risultato", segno: "=", atteso: allinea(a * m, W) }
      ]
    };
  }

  // ---------- numeri a caso, con almeno un riporto o un prestito ----------
  const riportoSomma = (a, b) => cifre(a).some((x, i) => x + (cifre(b)[i] || 0) >= 10);
  const prestitoSott = (a, b) => cifre(a).some((x, i) => x < (cifre(b)[i] || 0));
  function prova(genera, buono) {
    for (;;) {
      const n = genera();
      if (buono(...n)) return n;
    }
  }

  const OPERAZIONI = {
    addizioni: {
      titolo: "➕ Addizioni", colore: "#1f7a4d",
      istruzioni: "Parti dalle <strong>unità</strong>. Nelle caselline in alto puoi scrivere i <strong>riporti</strong>.",
      aiutoNome: "riporti",
      livelli: [
        { nome: "3 cifre", crea: () => addizione(...prova(() => [caso(100, 899), caso(100, 899)], riportoSomma)) },
        { nome: "4 cifre", crea: () => addizione(...prova(() => {
          const a = caso(1000, 8899);
          const b = Math.random() < 0.4 || 9999 - a < 1000 ? caso(100, 999) : caso(1000, 9999 - a);
          return [a, b];
        }, (a, b) => a + b <= 9999 && riportoSomma(a, b))) }
      ]
    },
    sottrazioni: {
      titolo: "➖ Sottrazioni", colore: "#b3402a",
      istruzioni: "Parti dalle <strong>unità</strong>. Nelle caselline in alto puoi scrivere i numeri nuovi dopo il <strong>prestito</strong>.",
      aiutoNome: "prestiti",
      livelli: [
        { nome: "3 cifre", crea: () => sottrazione(...prova(() => {
          const a = caso(200, 999);
          return [a, caso(100, a - 10)];
        }, prestitoSott)) },
        { nome: "4 cifre", crea: () => sottrazione(...prova(() => {
          const a = caso(1100, 9999);
          return [a, Math.random() < 0.4 ? caso(100, 999) : caso(1000, a - 10)];
        }, prestitoSott)) }
      ]
    },
    moltiplicazioni: {
      titolo: "✖️ Moltiplicazioni", colore: "#1f5fa8",
      istruzioni: "Parti dalle <strong>unità</strong>. Prima moltiplica, poi aggiungi il <strong>riporto</strong>.",
      aiutoNome: "riporti",
      livelli: [
        { nome: "Per 1 cifra", crea: () => perUnaCifra(...prova(() =>
          Math.random() < 0.25 ? [caso(1000, 3333), caso(2, 3)] : [caso(23, 999), caso(2, 9)],
          (a, m) => a * m >= 100 && a * m <= 9999 && cifre(a).some((x) => x * m >= 10))) },
        { nome: "Per 2 cifre", crea: () => perDueCifre(...prova(() =>
          [Math.random() < 0.5 ? caso(12, 99) : caso(100, 399), caso(1, 4) * 10 + caso(2, 9)],
          (a, m) => a * m <= 9999)) }
      ]
    }
  };

  // ---------- pagina degli esercizi ----------
  const QUANTE = [5, 10, 15];
  const TIMER = [0, 30, 20, 10]; // secondi per ogni operazione; 0 = nessun timer
  let orologio = null;
  const fermaOrologio = () => { clearInterval(orologio); orologio = null; };
  const risultato = (es) => es.righe.find((r) => r.id === "r").atteso.slice().reverse().join("");

  // gruppo di pulsanti in cui se ne sceglie uno solo
  function scelte(box, bottone, voci, scelta, cambia) {
    const segna = (v) => box.querySelectorAll("button").forEach((b, i) =>
      b.setAttribute("aria-pressed", String(voci[i][0] === v)));
    voci.forEach(([valore, nome]) => box.append(bottone(nome, () => { cambia(valore); segna(valore); })));
    segna(scelta);
  }

  // prima pagina: si sceglie come fare la serie
  function pagina(chiave, contenitore, strumenti) {
    const { mostra, bottone } = strumenti;
    const O = OPERAZIONI[chiave];
    const stato = (dati[chiave] = { livello: 0, quante: 10, timer: 0, giusti: 0, primo: 0, ...dati[chiave] });
    fermaOrologio();
    mostra(`
      <h2>${O.titolo}</h2>
      <div class="scheda centro esercizio" style="--c:${O.colore}">
        <p class="etichetta">Quante cifre?</p>
        <div class="riga livelli" id="s-livello"></div>
        <p class="etichetta">Quante operazioni?</p>
        <div class="riga livelli" id="s-quante"></div>
        <p class="etichetta">⏱️ Timer per ogni operazione</p>
        <div class="riga livelli" id="s-timer"></div>
        <p class="nota">Con il timer, se il tempo finisce l'operazione conta come sbagliata.</p>
        <hr>
        <div class="riga" id="via"></div>
        <p class="punteggio">⭐ Finora: <strong>${stato.giusti}</strong> operazioni giuste, <strong>${stato.primo}</strong> al primo colpo 🎯</p>
      </div>`);
    const $ = (s) => contenitore.querySelector(s);
    const cambia = (k) => (v) => { stato[k] = v; salva(); };
    scelte($("#s-livello"), bottone, O.livelli.map((l, i) => [i, l.nome]), stato.livello, cambia("livello"));
    scelte($("#s-quante"), bottone, QUANTE.map((n) => [n, String(n)]), stato.quante, cambia("quante"));
    scelte($("#s-timer"), bottone, TIMER.map((s) => [s, s ? `${s} secondi` : "Nessuno"]), stato.timer, cambia("timer"));
    $("#via").append(bottone("🚀 Inizia", () => serie(chiave, contenitore, strumenti), "principale"));
  }

  // una serie di operazioni; elenco = operazioni già pronte (per rifare quelle sbagliate)
  function serie(chiave, contenitore, strumenti, elenco) {
    const { mostra, bottone } = strumenti;
    const O = OPERAZIONI[chiave];
    const stato = dati[chiave];
    const totale = elenco ? elenco.length : stato.quante;
    const secondi = stato.timer;
    const esiti = [];
    let n = 0, es, tentativi, finito, scadenza;

    mostra(`
      <h2>${O.titolo}</h2>
      <div class="scheda centro esercizio" style="--c:${O.colore}">
        <p class="punteggio" id="numero"></p>
        <div class="barra"><div id="avanzamento"></div></div>
        ${secondi ? `<p class="tempo" id="tempo" aria-live="off">⏱️ <span id="secondi"></span></p>
          <div class="barra clessidra"><div id="clessidra"></div></div>` : ""}
        <p class="nota">${O.istruzioni}</p>
        <div class="conto" id="conto"></div>
        <div id="esito" aria-live="polite"></div>
        <div class="riga" id="azioni"></div>
      </div>`);
    const $ = (s) => contenitore.querySelector(s);
    const conto = $("#conto");

    const bControlla = bottone("✅ Controlla", controlla, "principale");
    const bAiuto = bottone("💡 Aiuto", aiuto);
    const bSoluzione = bottone("👀 Soluzione", () => chiudi("soluzione"));
    const bAvanti = bottone("Avanti ➡️", avanti, "principale");
    $("#azioni").append(bControlla, bAiuto, bSoluzione, bAvanti);

    const cella = (riga, col) => conto.querySelector(`[data-riga="${riga}"][data-col="${col}"]`);
    const caselle = () => [...conto.querySelectorAll("input.cella")];
    const giusta = (inp) => {
      const atteso = es.righe.find((r) => r.id === inp.dataset.riga).atteso[inp.dataset.col];
      return inp.value === atteso || (atteso === "" && inp.value === "0");
    };
    const messaggio = (html) => ($("#esito").innerHTML = html ? `<p class="spiega">${html}</p>` : "");

    // nella sottrazione si barra la cifra che ha prestato (non quella che ha solo ricevuto: 3 → 13)
    function barra(inp) {
      const cifra = conto.querySelector(`[data-sopra="${inp.dataset.col}"]`);
      if (!cifra) return;
      cifra.classList.toggle("barrata", inp.value !== "" && Number(inp.value) !== Number(cifra.textContent) + 10);
    }

    function disegna() {
      const W = es.W;
      let html = "";
      const vuota = '<span class="vuota"></span>';
      // le colonne vanno da sinistra (W-1) a destra (0)
      const colonne = (f) => Array.from({ length: W }, (_, k) => f(W - 1 - k)).join("");
      if (es.aiuto) {
        html += `<span class="segno"></span>` + colonne((c) =>
          `<input class="aiuto" data-col="${c}" inputmode="numeric" maxlength="2" autocomplete="off"
            aria-label="${O.aiutoNome}, ${NOMI[c].toLowerCase()}">`);
      }
      es.righe.forEach((r) => {
        if (r.tipo === "linea") { html += '<span class="linea"></span>'; return; }
        html += `<span class="segno">${r.segno || ""}</span>`;
        if (r.tipo === "dato") {
          html += colonne((c) => r.cifre[c] === "" ? vuota
            : `<span class="cifra" ${r.minuendo ? `data-sopra="${c}"` : ""}>${r.cifre[c]}</span>`);
        } else {
          html += colonne((c) => r.fissi?.[c] ? `<span class="cifra fisso">${r.fissi[c]}</span>`
            : `<input class="cella" data-riga="${r.id}" data-col="${c}" inputmode="numeric" maxlength="1"
                autocomplete="off" aria-label="${r.nome}, ${NOMI[c].toLowerCase()}">`);
        }
      });
      conto.style.setProperty("--w", W);
      conto.innerHTML = html;
    }

    function prossima() {
      if (n === totale) return fine();
      es = elenco ? elenco[n] : O.livelli[stato.livello].crea();
      tentativi = 0;
      finito = false;
      disegna();
      messaggio("");
      $("#numero").textContent = `Operazione ${n + 1} di ${totale}`;
      $("#avanzamento").style.width = `${(n / totale) * 100}%`;
      [bControlla, bAiuto, bSoluzione].forEach((b) => (b.disabled = false));
      bAvanti.hidden = true;
      const prima = es.righe.find((r) => r.tipo === "input");
      cella(prima.id, 0)?.focus({ preventScroll: true });
      if (secondi) {
        scadenza = Date.now() + secondi * 1000;
        fermaOrologio();
        orologio = setInterval(scorre, 100);
        scorre();
      }
    }

    // il timer: se si cambia pagina si ferma da solo
    function scorre() {
      if (!conto.isConnected) return fermaOrologio();
      const resta = Math.max(0, scadenza - Date.now());
      $("#secondi").textContent = `${Math.ceil(resta / 1000)} secondi`;
      $("#clessidra").style.width = `${(resta / (secondi * 1000)) * 100}%`;
      $("#tempo").classList.toggle("poco", resta <= Math.min(5000, secondi * 300));
      if (!resta) chiudi("tempo");
    }

    function avanti() { n++; prossima(); scrollTo({ top: contenitore.offsetTop - 10 }); }

    // spostarsi tra le caselle: dopo una cifra si va a sinistra, come quando si scrive il risultato
    conto.addEventListener("input", (e) => {
      const inp = e.target;
      const piccola = inp.classList.contains("aiuto");
      inp.value = inp.value.replace(/\D/g, "").slice(piccola ? -2 : -1);
      inp.classList.remove("ok", "ko", "mostrata");
      contenitore.querySelectorAll(".guida").forEach((x) => x.classList.remove("guida"));
      if (piccola) {
        if (es.barra) barra(inp);
        return;
      }
      if (inp.value) cella(inp.dataset.riga, Number(inp.dataset.col) + 1)?.focus();
    });
    conto.addEventListener("keydown", (e) => {
      const inp = e.target;
      if (!inp.matches("input")) return;
      const col = Number(inp.dataset.col);
      const stessa = (c) => inp.classList.contains("aiuto")
        ? conto.querySelector(`.aiuto[data-col="${c}"]`) : cella(inp.dataset.riga, c);
      if (e.key === "Enter") { e.preventDefault(); finito ? avanti() : controlla(); }
      else if (e.key === "Backspace" && !inp.value) { e.preventDefault(); stessa(col - 1)?.focus(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stessa(col + 1)?.focus(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stessa(col - 1)?.focus(); }
    });

    function controlla() {
      if (finito) return;
      tentativi++;
      let errori = 0;
      caselle().forEach((inp) => {
        const ok = giusta(inp);
        inp.classList.remove("mostrata");
        inp.classList.toggle("ok", ok && inp.value !== "");
        inp.classList.toggle("ko", !ok);
        if (!ok) errori++;
      });
      if (errori) {
        messaggio(`❌ Ci sono <strong>${errori}</strong> caselle da sistemare (in rosso). Correggile e controlla di nuovo, oppure chiedi un 💡 aiuto.`);
        return;
      }
      chiudi(tentativi === 1 ? "primo" : "giusta");
    }

    // spiega il primo passo non ancora fatto bene
    function aiuto() {
      contenitore.querySelectorAll(".guida").forEach((x) => x.classList.remove("guida"));
      const passo = es.passi.find((p) => p.celle.some(([r, c]) => !giusta(cella(r, c))));
      if (!passo) {
        return messaggio(caselle().every(giusta)
          ? "👍 Le caselle sono tutte giuste: premi <strong>Controlla</strong>."
          : "💡 Guarda le caselle più a sinistra: lì non va scritto niente.");
      }
      passo.celle.forEach(([r, c]) => cella(r, c)?.classList.add("guida"));
      cella(...passo.celle[0])?.focus({ preventScroll: true });
      messaggio(`💡 ${passo.testo}`);
    }

    function mostraSoluzione() {
      caselle().forEach((inp) => {
        inp.value = es.righe.find((r) => r.id === inp.dataset.riga).atteso[inp.dataset.col];
        inp.classList.remove("ok", "ko", "guida");
        inp.classList.add("mostrata");
      });
      conto.querySelectorAll(".aiuto").forEach((inp) => {
        inp.value = es.aiuto[inp.dataset.col];
        if (es.barra) barra(inp);
      });
    }

    // fine di un'operazione: primo, giusta, soluzione o tempo
    function chiudi(esito) {
      if (finito) return;
      finito = true;
      fermaOrologio();
      if (secondi) $("#tempo").classList.remove("poco");
      esiti.push({ es, esito });
      const bene = esito === "primo" || esito === "giusta";
      if (bene) {
        stato.giusti++;
        if (esito === "primo") stato.primo++;
        salva();
      } else mostraSoluzione();
      conto.querySelectorAll("input").forEach((x) => (x.readOnly = true));
      const passi = `<br>${es.passi.map((p) => "• " + p.testo).join("<br>")}`;
      messaggio({
        primo: "🏆 Perfetto, giusto al primo colpo!",
        giusta: "🎉 Giusto! Ce l'hai fatta.",
        soluzione: `Ecco come si fa ${es.testo}:${passi}`,
        tempo: `⏰ <strong>Tempo scaduto!</strong> Ecco come si fa ${es.testo}:${passi}`
      }[esito]);
      [bControlla, bAiuto, bSoluzione].forEach((b) => (b.disabled = true));
      bAvanti.textContent = n + 1 === totale ? "🏁 Risultato" : "Avanti ➡️";
      bAvanti.hidden = false;
      bAvanti.focus({ preventScroll: !bene });
    }

    function fine() {
      const giuste = esiti.filter((x) => x.esito === "primo" || x.esito === "giusta").length;
      const sbagliate = esiti.filter((x) => x.esito === "soluzione" || x.esito === "tempo");
      const quota = giuste / totale;
      const segno = { primo: "✅ 🎯", giusta: "✅", soluzione: "❌ 👀", tempo: "❌ ⏰" };
      mostra(`
        <h2>${O.titolo}</h2>
        <div class="scheda centro esercizio" style="--c:${O.colore}">
          <h2>Serie finita!</h2>
          <p class="voto">${giuste} / ${totale}</p>
          <p>${quota === 1 ? "🏆 Tutte giuste!" : quota >= 0.8 ? "🌟 Molto bene!" : quota >= 0.6 ? "🙂 Bene, ma puoi fare ancora meglio." : "💪 Usa l'aiuto e riprova: ce la puoi fare!"}</p>
          <ul class="riepilogo">${esiti.map(({ es, esito }) =>
            `<li><span>${segno[esito]}</span> ${es.testo} = <strong>${risultato(es)}</strong></li>`).join("")}</ul>
          <p class="nota">🎯 al primo colpo · 👀 soluzione guardata${secondi ? " · ⏰ tempo scaduto" : ""}</p>
          <div class="riga" id="dopo"></div>
        </div>`);
      const dopo = contenitore.querySelector("#dopo");
      if (sbagliate.length) {
        dopo.append(bottone("🎯 Rifai quelle sbagliate", () => serie(chiave, contenitore, strumenti, sbagliate.map((x) => x.es)), "principale"));
      }
      dopo.append(
        bottone("🔁 Un'altra serie", () => serie(chiave, contenitore, strumenti), sbagliate.length ? "" : "principale"),
        bottone("⚙️ Cambia", () => pagina(chiave, contenitore, strumenti)));
    }

    prossima();
  }

  function divisioni(contenitore, { mostra }) {
    mostra(`
      <h2>➗ Divisioni</h2>
      <div class="scheda centro">
        <p class="grande">🚧</p>
        <p class="domanda">In arrivo!</p>
        <p>Le divisioni le imparerai presto a scuola.<br>Quando le avrai fatte, qui troverai gli esercizi.</p>
        <p>Intanto ripassa bene le <a href="../../tabelline/index.html">tabelline</a>: ti serviranno!</p>
      </div>`);
  }

  LEZIONE.extra = [
    { id: "addizioni", nome: "Addizioni", icona: "➕", mostra: (c, s) => pagina("addizioni", c, s) },
    { id: "sottrazioni", nome: "Sottrazioni", icona: "➖", mostra: (c, s) => pagina("sottrazioni", c, s) },
    { id: "moltiplicazioni", nome: "Moltiplicazioni", icona: "✖️", mostra: (c, s) => pagina("moltiplicazioni", c, s) },
    { id: "divisioni", nome: "Divisioni", icona: "➗", mostra: divisioni }
  ];
})();
