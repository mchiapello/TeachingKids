// Modulo "L'evoluzione dell'uomo": testi, pagina di studio e giochi.

const UOMO = {
  id: "uomo",
  nome: "Evoluzione umana",
  icona: "🧑",
  immagine: "uomo-sapiens"
};

// In ordine di comparsa. inizio e fine sono in migliaia di anni fa.
const ANTENATI = [
  {
    id: "australopiteco", nome: "Australopiteco", icona: "🚶", colore: "#8a5a14",
    significato: "«scimmia del sud»",
    quando: "Da circa 4 milioni a 2 milioni di anni fa", breve: "4 milioni di anni fa",
    inizio: 4200, fine: 2000, dove: "In Africa",
    descrizione: "Foto di museo: il modello di Lucy, un australopiteco, e una bambina di oggi",
    corpo: ["Camminava su due gambe, ma sapeva ancora arrampicarsi sugli alberi.",
            "Era piccolo: alto poco più di un metro.",
            "Aveva il cervello piccolo, il corpo peloso e le braccia lunghe."],
    vita: ["Mangiava soprattutto frutta, foglie, semi e radici.",
           "Viveva in gruppo e si riparava anche sugli alberi.",
           "Forse usava sassi e bastoni così come li trovava."],
    curiosita: "Lo scheletro più famoso si chiama Lucy: è stato trovato in Etiopia nel 1974 e ha circa 3 milioni di anni.",
    indizio: "Cammino su due gambe, ma mi arrampico ancora bene sugli alberi."
  },
  {
    id: "habilis", nome: "Homo habilis", icona: "🪨", colore: "#5c7a1e",
    significato: "«uomo abile»",
    quando: "Da circa 2 milioni e mezzo a 1 milione e mezzo di anni fa", breve: "2,5 milioni di anni fa",
    inizio: 2400, fine: 1500, dove: "In Africa",
    descrizione: "Il volto di un Homo habilis ricostruito al computer",
    corpo: ["Aveva il cervello più grande di quello dell'australopiteco.",
            "Aveva mani capaci di afferrare bene gli oggetti.",
            "Camminava su due gambe."],
    vita: ["Fu tra i primi a costruire utensili, scheggiando le pietre.",
           "Mangiava vegetali e anche la carne di animali già morti.",
           "Viveva in piccoli gruppi e costruiva semplici ripari."],
    curiosita: "Scheggiare vuol dire colpire un sasso con un altro sasso per ottenere un bordo tagliente.",
    indizio: "Sono famoso perché scheggio le pietre per costruire i miei attrezzi."
  },
  {
    id: "erectus", nome: "Homo erectus", icona: "🔥", colore: "#b3402a",
    significato: "«uomo eretto», cioè che sta ben dritto",
    quando: "Da circa 1 milione e 800 mila a 100 mila anni fa", breve: "1,8 milioni di anni fa",
    inizio: 1800, fine: 110, dove: "In Africa, poi anche in Asia e in Europa",
    descrizione: "Modello di museo: un giovane Homo erectus con un lungo bastone",
    corpo: ["Stava ben dritto ed era alto quasi come noi.",
            "Aveva gambe lunghe, adatte a camminare per grandi distanze.",
            "Il suo cervello era più grande di quello di Homo habilis."],
    vita: ["Imparò a usare il fuoco.",
           "Costruiva l'amigdala, una pietra a forma di mandorla lavorata su due lati.",
           "Cacciava in gruppo.",
           "Fu il primo, per quanto sappiamo, a uscire dall'Africa."],
    curiosita: "L'amigdala era un attrezzo tuttofare: serviva per tagliare, scavare e raschiare.",
    indizio: "Ho imparato a usare il fuoco e ho fatto un lunghissimo viaggio fuori dall'Africa."
  },
  {
    id: "neanderthal", nome: "Uomo di Neanderthal", icona: "🧊", colore: "#1f6f9f",
    significato: "prende il nome dalla valle di Neander, in Germania",
    quando: "Da circa 400 mila a 40 mila anni fa", breve: "400 mila anni fa",
    inizio: 400, fine: 40, dove: "In Europa e in Asia",
    descrizione: "Modello di museo: il volto di un uomo di Neanderthal",
    corpo: ["Era basso e robusto, con molti muscoli.",
            "Aveva un naso grande e le sopracciglia sporgenti.",
            "Il suo corpo era adatto a sopportare il freddo."],
    vita: ["Si vestiva con le pelli degli animali.",
           "Viveva in grotte e ripari e accendeva il fuoco.",
           "Cacciava grandi animali con le lance.",
           "Seppelliva i morti e si prendeva cura dei malati."],
    curiosita: "Visse per un certo periodo insieme a Homo sapiens. Molte persone di oggi hanno ancora un pochino del suo DNA.",
    indizio: "Sono robusto, vivo nel freddo, mi vesto di pelli e seppellisco i morti."
  },
  {
    id: "sapiens", nome: "Homo sapiens", icona: "🎨", colore: "#5b3f99",
    significato: "«uomo sapiente»",
    quando: "Da circa 300 mila anni fa fino a oggi", breve: "300 mila anni fa",
    inizio: 300, fine: 0, dove: "Nato in Africa, poi in tutto il mondo",
    descrizione: "Persone preistoriche dipingono dei mammut in una grotta (quadro di circa cento anni fa)",
    corpo: ["Ha la fronte alta e il mento sporgente.",
            "Ha un cervello grande e molto sviluppato.",
            "È la nostra specie: siamo noi!"],
    vita: ["Parlava con un linguaggio ricco.",
           "Dipingeva le pareti delle grotte e creava ornamenti.",
           "Costruiva attrezzi di pietra, osso e corno, come aghi, ami, archi e frecce.",
           "Circa 10-12 mila anni fa iniziò a coltivare la terra, ad allevare animali e a costruire villaggi."],
    curiosita: "Alcuni libri dicono che comparve 200 mila anni fa: le scoperte più recenti arrivano a circa 300 mila.",
    indizio: "Dipingo nelle grotte, e più tardi imparo a coltivare i campi. Esisto ancora oggi!"
  }
];

const antenato = (id) => ANTENATI.find((a) => a.id === id);

function paginaUomo(id = ANTENATI[0].id) {
  const a = antenato(id);
  const i = ANTENATI.indexOf(a);
  const elenco = (frasi) => `<ul class="fatti">${frasi.map((t) => `<li><span>${a.icona}</span><span>${t}</span></li>`).join("")}</ul>`;
  const INIZIO = 4200;

  mostra(`
    <h2>🧬 L'evoluzione dell'uomo</h2>
    <div class="scheda">
      <p><strong>Evoluzione</strong> vuol dire che gli esseri viventi cambiano pochissimo alla volta, in un tempo lunghissimo.</p>
      <p><strong>Genere e specie</strong> sono un po' come cognome e nome: in <em>Homo sapiens</em>, <em>Homo</em> è il genere e <em>sapiens</em> la specie.
      Specie diverse dello stesso genere sono parenti stretti. L'australopiteco appartiene a un altro genere.</p>
      <p class="spiega">🌳 <strong>Attenzione!</strong> L'evoluzione non è una scala dritta, ma un albero con tanti rami: alcune specie sono vissute nello stesso periodo.
      E non discendiamo dalle scimmie di oggi: abbiamo con loro antenati comuni molto antichi.</p>
    </div>

    <div class="linea">
      ${ANTENATI.map((x, n) => `
        <button style="--c:${x.colore}" data-antenato="${x.id}">
          <span>${x.icona}</span>${n + 1}. ${x.nome}
          <small>${x.breve}</small>
        </button>`).join("")}
    </div>
    <div class="freccia">⏳ in ordine di comparsa</div>

    <article class="scheda era" style="--c:${a.colore}">
      ${illustrazione(`uomo-${a.id}`, a.descrizione)}
      <h2>${a.nome} <br><small>${a.significato}</small></h2>
      <div class="quando">🕰️ <strong>${a.quando}</strong><br>📍 ${a.dove}</div>
      <div class="colonne">
        <section><h3>🦴 Com'era</h3>${elenco(a.corpo)}</section>
        <section><h3>🛠️ Come viveva</h3>${elenco(a.vita)}</section>
      </div>
      <p class="spiega">💡 <strong>Lo sapevi?</strong> ${a.curiosita}</p>
      <div class="riga" id="azioni"></div>
    </article>

    <div class="scheda">
      <strong>📏 Quando sono vissuti?</strong>
      ${ANTENATI.map((x) => `
        <div class="vita">
          <span>${x.nome}</span>
          <div><i style="--c:${x.colore}; left:${((INIZIO - x.inizio) / INIZIO) * 100}%; width:${((x.inizio - x.fine) / INIZIO) * 100}%"></i></div>
        </div>`).join("")}
      <div class="vita"><span></span><div class="estremi"><small>4 milioni di anni fa</small><small>oggi</small></div></div>
      <small>Quando due strisce stanno una sopra l'altra, quelle specie sono vissute nello stesso periodo.</small>
    </div>

    <div class="scheda centro">
      <h3>Mettiti alla prova</h3>
      <div class="riga" id="prove"></div>
    </div>`);

  main.querySelector(`[data-antenato="${id}"]`).classList.add("scelta");
  // il cambio di scheda non riporta in cima alla pagina
  main.querySelectorAll("[data-antenato]").forEach((b) => (b.onclick = () => paginaUomo(b.dataset.antenato)));

  const azioni = document.getElementById("azioni");
  if (window.speechSynthesis) {
    const testo = [a.nome, a.quando, a.dove, "Com'era.", ...a.corpo, "Come viveva.", ...a.vita, a.curiosita].join(". ");
    azioni.append(bottone("🔊 Ascolta", () => leggi(testo)), bottone("⏹️ Stop", fermaVoce));
  }
  if (i < ANTENATI.length - 1) {
    azioni.append(bottone("Avanti nel tempo ➡️", () => {
      paginaUomo(ANTENATI[i + 1].id);
      main.querySelector(".era").scrollIntoView();
    }, "principale"));
  }

  document.getElementById("prove").append(
    bottone("✅ Quiz sull'evoluzione", () => vai("quiz", () => avviaQuiz(UOMO.id)), "principale"),
    bottone("🔢 Metti in ordine", () => { giocoAntenati(); scrollTo(0, 0); }),
    bottone("🕵️ Chi sono?", () => { giocoChiSono(); scrollTo(0, 0); })
  );
}

function giocoAntenati() {
  let prossimo = 0;
  let errori = 0;
  mostra(`
    <h2>🔢 Tocca gli antenati in ordine di comparsa</h2>
    <div class="scheda">
      <div class="riga" id="carte"></div>
      <p class="centro" id="messaggio" aria-live="polite">Chi è comparso per primo?</p>
      <div class="riga" id="dopo"></div>
    </div>`);
  const messaggio = document.getElementById("messaggio");

  mescola(ANTENATI).forEach((a) => {
    const b = bottone(`${a.icona} ${a.nome}`, () => {
      main.querySelectorAll(".sbagliata").forEach((x) => x.classList.remove("sbagliata"));
      if (a !== ANTENATI[prossimo]) {
        errori++;
        b.classList.add("sbagliata");
        messaggio.textContent = "Non ancora… ce n'è uno comparso prima. Riprova!";
        return;
      }
      prossimo++;
      b.textContent = `${prossimo}. ${a.icona} ${a.nome}`;
      b.classList.add("giusta");
      b.disabled = true;
      messaggio.textContent = `Giusto! ${a.quando}.`;
      if (prossimo === ANTENATI.length) {
        messaggio.textContent = errori ? `🎉 Finito! Errori: ${errori}.` : "🏆 Perfetto, nessun errore!";
        document.getElementById("dopo").append(
          bottone("🔁 Rigioca", giocoAntenati, "principale"),
          bottone("📖 Torna alle schede", () => vai("uomo"))
        );
      }
    });
    document.getElementById("carte").append(b);
  });
}

function giocoChiSono() {
  const turni = mescola(ANTENATI);
  let n = 0;
  let punti = 0;

  function turno() {
    if (n === turni.length) {
      mostra(`
        <div class="scheda centro">
          <h2>Gioco finito!</h2>
          <p class="voto">${punti} / ${turni.length}</p>
          <p>${punti >= 4 ? "🏆 Ottimo detective!" : "💪 Rileggi le schede e riprova."}</p>
          <div class="riga" id="dopo"></div>
        </div>`);
      document.getElementById("dopo").append(
        bottone("🔁 Rigioca", giocoChiSono, "principale"),
        bottone("📖 Torna alle schede", () => vai("uomo"))
      );
      return;
    }
    const giusto = turni[n];
    mostra(`
      <h2>🕵️ Chi sono? (${n + 1}/${turni.length})</h2>
      <div class="scheda">
        <p class="domanda">«${giusto.indizio}»</p>
        <div class="riga" id="scelte"></div>
        <p class="centro" id="messaggio" aria-live="polite"></p>
        <div class="riga" id="dopo"></div>
      </div>`);
    const scelte = document.getElementById("scelte");
    ANTENATI.forEach((a) => {
      const b = bottone(a.nome, () => {
        const ok = a === giusto;
        if (ok) punti++;
        [...scelte.children].forEach((x, i) => {
          x.disabled = true;
          if (ANTENATI[i] === giusto) x.classList.add("giusta");
        });
        if (!ok) b.classList.add("sbagliata");
        document.getElementById("messaggio").textContent = ok ? "✅ Esatto!" : `❌ Ero ${giusto.nome}.`;
        const avanti = bottone("Avanti ➡️", () => { n++; turno(); }, "principale");
        document.getElementById("dopo").append(avanti);
        avanti.focus();
      });
      scelte.append(b);
    });
  }
  turno();
}
