// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// La prima risposta è sempre quella giusta: il sito le mescola da solo.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

const LEZIONE = {
  id: "nome-cartella",              // uguale al nome della cartella, unico
  icona: "💧",
  occhiello: "Frase breve che incuriosisce",
  titolo: "Il ciclo dell'<em>acqua</em>",  // <em> = parola colorata
  sottotitolo: "Che cosa imparerai",
  tema: {
    accento: "#1668c4",             // pulsanti: scuro abbastanza per il testo bianco
    testa: ["#0b2a4a", "#14598c", "#2c93c9"], // sfumatura dell'intestazione
    evidenza: "#ffc83d"
  },

  argomenti: [
    {
      id: "primo", nome: "Primo argomento", icona: "☀️", colore: "#b3402a",
      breve: "poche parole",        // facoltativo, nel pulsante di scelta
      riquadro: "<strong>Idea principale</strong>", // facoltativo
      // immagine: "primo",         // facoltativo, chiave di immagini
      gruppi: [
        { titolo: "🔍 Che cosa succede", fatti: [
          ["☀️", "Prima frase del primo argomento."],
          ["🌡️", "Seconda frase del primo argomento."],
          ["💨", "Terza frase del primo argomento."]
        ] }
      ],
      parole: "parola, parola"
    },
    {
      id: "secondo", nome: "Secondo argomento", icona: "☁️", colore: "#1f6f9f",
      gruppi: [
        { titolo: "🔍 Che cosa succede", fatti: [
          ["☁️", "Prima frase del secondo argomento."],
          ["❄️", "Seconda frase del secondo argomento."],
          ["🌬️", "Terza frase del secondo argomento."]
        ] }
      ],
      parole: "parola, parola"
    }
  ],

  giochi: {
    // "ordine" solo se gli argomenti hanno una successione (tempo, altitudine, fasi...)
    ordine: { nome: "Metti in ordine", istruzioni: "Tocca le fasi nell'ordine giusto", freccia: "inizio → fine" },
    quale: { nome: "Di che argomento si tratta?" },
    coppie: { nome: "Abbina", elenco: [["parola A", "significato A"], ["parola B", "significato B"], ["parola C", "significato C"], ["parola D", "significato D"]] }
  },

  immagini: {
    // primo: { file: "immagini/primo.jpg", w: 1280, h: 850, descrizione: "…", autore: "…",
    //          licenza: "CC BY-SA 4.0", licenzaUrl: "https://…", pagina: "https://…" }
  },

  domande: {
    primo: [
      S("Domanda di esempio sul primo argomento?", ["Giusta", "Sbagliata", "Altra sbagliata"], "Spiegazione."),
      V("Frase di esempio sul primo argomento.", true, "Spiegazione.")
    ],
    secondo: [
      S("Domanda di esempio sul secondo argomento?", ["Giusta", "Sbagliata", "Altra sbagliata"], "Spiegazione."),
      V("Frase di esempio sul secondo argomento.", false, "Spiegazione.")
    ]
  }
};
