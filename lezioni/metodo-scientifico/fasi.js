// Due pagine in più per la lezione sul metodo scientifico:
// «Le 6 fasi» (grafico e tabella) e «In ordine» (rimetti in fila le fasi).
(() => {
  const FASI = [
    { icona: "👀", nome: "Osserva un fenomeno", riga: ["Osserva", "il fenomeno"], colore: "#1b5fa6",
      fa: "Guarda con attenzione un fatto che accade, usando i sensi e gli strumenti.",
      esempio: "In giardino, dopo la pioggia, spuntano tante piantine." },
    { icona: "❓", nome: "Si pone delle domande e fa delle ipotesi", riga: ["Domande", "e ipotesi"], colore: "#7a3b96",
      fa: "Si chiede perché succede e prova a dare una risposta: l'ipotesi.",
      esempio: "Perché spuntano dopo la pioggia? Forse i semi hanno bisogno di acqua per germogliare." },
    { icona: "🧪", nome: "Esegue degli esperimenti", riga: ["Esegue gli", "esperimenti"], colore: "#b3402a",
      fa: "Prepara una prova per controllare se l'ipotesi è giusta, e la ripete.",
      esempio: "Metto dei semi di fagiolo in due vasetti uguali. Ne annaffio solo uno." },
    { icona: "📝", nome: "Raccoglie e registra i dati", riga: ["Raccoglie", "i dati"], colore: "#a35a00",
      fa: "Misura, osserva e scrive tutto in tabelle, grafici o sul quaderno.",
      esempio: "Ogni giorno scrivo in una tabella che cosa vedo nei due vasetti." },
    { icona: "💡", nome: "Scopre la spiegazione del fenomeno", riga: ["Scopre la", "spiegazione"], colore: "#1f7a4d",
      fa: "Studia i dati e capisce perché succede il fenomeno.",
      esempio: "Germogliano solo i semi annaffiati: per germogliare serve l'acqua." },
    { icona: "📣", nome: "Comunica la scoperta agli altri scienziati", riga: ["Comunica la", "scoperta"], colore: "#0f6b6b",
      fa: "Racconta la scoperta, così gli altri possono controllarla e usarla.",
      esempio: "Racconto l'esperimento ai compagni con un cartellone." }
  ];

  // grafico: le 6 fasi in cerchio, collegate da frecce
  function grafico() {
    const C = 300, R = 205, r = 64, gradi = Math.PI / 180;
    const punto = (ang, raggio = R) => [C + raggio * Math.cos(ang * gradi), C + raggio * Math.sin(ang * gradi)];
    const frecce = FASI.map((f, i) => {
      const da = -90 + i * 60 + 21, a = -90 + (i + 1) * 60 - 21;
      const [x1, y1] = punto(da), [x2, y2] = punto(a);
      const ultima = i === FASI.length - 1;
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}"
        class="arco${ultima ? " ricomincia" : ""}" marker-end="url(#punta)"/>`;
    }).join("");
    const nodi = FASI.map((f, i) => {
      const [x, y] = punto(-90 + i * 60);
      return `
        <g class="nodo">
          <circle cx="${x}" cy="${y}" r="${r}" fill="${f.colore}"/>
          <circle cx="${x + 46}" cy="${y - 46}" r="17" fill="#fff" stroke="${f.colore}" stroke-width="3"/>
          <text x="${x + 46}" y="${y - 40}" class="numero" fill="${f.colore}">${i + 1}</text>
          <text x="${x}" y="${y - 12}" class="emoji">${f.icona}</text>
          <text x="${x}" y="${y + 18}" class="etichetta">${f.riga[0]}</text>
          <text x="${x}" y="${y + 37}" class="etichetta">${f.riga[1]}</text>
        </g>`;
    }).join("");
    return `
      <svg class="ciclo" viewBox="0 0 600 600" role="img" aria-label="Grafico delle 6 fasi del metodo scientifico, in cerchio">
        <defs>
          <marker id="punta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#5d5a7d"/>
          </marker>
        </defs>
        ${frecce}
        <circle cx="${C}" cy="${C}" r="92" class="centro-ciclo"/>
        <text x="${C}" y="${C - 18}" class="emoji">🔬</text>
        <text x="${C}" y="${C + 16}" class="titolo-ciclo">Il metodo</text>
        <text x="${C}" y="${C + 38}" class="titolo-ciclo">scientifico</text>
        ${nodi}
      </svg>
      <ol class="catena" aria-hidden="true">
        ${FASI.map((f, i) => `<li style="--c:${f.colore}"><span>${f.icona}</span>${i + 1}. ${f.nome}</li>`).join("")}
      </ol>`;
  }

  function tabella() {
    return `
      <table class="fasi">
        <thead><tr><th>Fase</th><th>Che cosa fa lo scienziato</th><th>Esempio: i semi di fagiolo 🌱</th></tr></thead>
        <tbody>
          ${FASI.map((f, i) => `
            <tr style="--c:${f.colore}">
              <th scope="row"><span class="n">${i + 1}</span> ${f.icona} ${f.nome}</th>
              <td>${f.fa}</td>
              <td class="esempio">${f.esempio}</td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }

  function paginaFasi(contenitore, { mostra, bottone, leggi }) {
    mostra(`
      <h2 class="centro">📊 Le 6 fasi del metodo scientifico</h2>
      <div class="scheda">
        <h3 class="centro">Il grafico</h3>
        ${grafico()}
        <p class="centro piccolo">Segui le frecce dalla fase 1 alla fase 6. La freccia tratteggiata ricorda che ogni scoperta fa nascere nuove domande.</p>
      </div>
      <div class="scheda">
        <h3 class="centro">La tabella</h3>
        <p class="centro piccolo">Nell'ultima colonna c'è un esperimento che puoi fare anche tu.</p>
        ${tabella()}
        <div class="riga" id="azioni"></div>
      </div>`);
    const testo = FASI.map((f, i) => `Fase ${i + 1}. ${f.nome}. ${f.fa}`).join(" ");
    contenitore.querySelector("#azioni").append(
      bottone("🔊 Ascolta le fasi", () => leggi(testo)),
      bottone("🔊 Ascolta l'esempio", () => leggi(FASI.map((f) => f.esempio).join(" "))),
      bottone("⏹️ Stop", () => speechSynthesis.cancel()));
  }

  // gioco: tocca le fasi nell'ordine giusto (le fasi oppure l'esempio dei semi)
  function paginaOrdine(contenitore, strumenti, tipo = "fasi") {
    const { mostra, bottone, mescola } = strumenti;
    const testo = (f) => tipo === "fasi" ? `${f.icona} ${f.nome}` : f.esempio;
    let prossima = 0, errori = 0;
    mostra(`
      <h2 class="centro">🔢 Metti in ordine</h2>
      <div class="riga" id="tipo"></div>
      <div class="scheda">
        <p class="centro">${tipo === "fasi"
          ? "Tocca le 6 fasi del metodo scientifico, dalla prima all'ultima."
          : "Tocca le frasi dell'esperimento con i semi di fagiolo, nell'ordine giusto."}</p>
        <div class="ordina" id="carte"></div>
        <p class="centro" id="messaggio" aria-live="polite">Qual è la prima?</p>
        <div class="riga" id="dopo"></div>
      </div>`);
    const $ = (s) => contenitore.querySelector(s);
    [["fasi", "🧪 Le fasi"], ["esempio", "🌱 L'esempio dei semi"]].forEach(([id, nome]) =>
      $("#tipo").append(bottone(nome, () => paginaOrdine(contenitore, strumenti, id), id === tipo ? "principale" : "")));

    mescola(FASI).forEach((f) => {
      const b = bottone(testo(f), () => {
        contenitore.querySelectorAll(".sbagliata").forEach((x) => x.classList.remove("sbagliata"));
        if (f !== FASI[prossima]) {
          errori++;
          b.classList.add("sbagliata");
          $("#messaggio").textContent = "Non ancora… riprova!";
          return;
        }
        prossima++;
        b.textContent = `${prossima}. ${testo(f)}`;
        b.classList.add("giusta");
        b.style.order = prossima;
        b.disabled = true;
        $("#messaggio").textContent = "Giusto!";
        if (prossima === FASI.length) {
          $("#messaggio").textContent = errori
            ? `🎉 Finito! Errori: ${errori}. Prova a farlo senza sbagliare.`
            : "🏆 Perfetto, nessun errore!";
          $("#dopo").append(bottone("🔁 Rigioca", () => paginaOrdine(contenitore, strumenti, tipo), "principale"));
        }
      });
      b.style.order = 10;
      $("#carte").append(b);
    });
  }

  LEZIONE.extra.push(
    { id: "fasi", nome: "Le 6 fasi", icona: "📊", mostra: paginaFasi },
    { id: "ordine", nome: "In ordine", icona: "🔢", mostra: (c, s) => paginaOrdine(c, s) }
  );
})();
