// Elenco delle app mostrate nella pagina iniziale, divise per classe elementare
// (classe "bonus": lezioni in più, che non sono di una classe precisa; vanno in fondo).
// Le più nuove in cima. "come" è la spiegazione mostrata sotto «Come funziona».
const CATALOGO = [
  { classe: 3, titolo: "L'era terziaria: i mammiferi", materia: "Storia", icona: "🐒", colore: "#8a5a14", link: "lezioni/era-terziaria/index.html",
    come: [
      "<strong>📖 Studia:</strong> guarda la linea del tempo delle ere e leggi com'era la Terra dopo i dinosauri, perché i mammiferi sopravvissero e come sono fatti, oppure ascolta.",
      "<strong>🗺️ Mappe:</strong> ripassa con la mappa mentale e con la mappa concettuale, dove ogni freccia è una frase. Scegli il livello: riassunto, facile, difficile o muta, e stampala se vuoi.",
      "<strong>🧺 Smista:</strong> leggi una frase e decidi se parla dei dinosauri o dei mammiferi, come nella tabella del libro.",
      "<strong>🎲 Gioca:</strong> abbina ogni parola al suo significato, oppure indovina di che cosa si parla.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: "bonus", titolo: "Stati e capitali del mondo", materia: "Geografia", icona: "🌍", colore: "#1d5f8f", link: "lezioni/stati-capitali/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi gli Stati di ogni continente con la loro capitale, divisi in zone più piccole.",
      "<strong>🗺️ Cartine:</strong> scegli il mondo, un continente o una sua parte e tocca la cartina muta: vedi il nome dello Stato e dove si trova la capitale.",
      "<strong>🎯 Esercizi:</strong> trova uno Stato sulla cartina, riconosci quello che lampeggia, scegli o scrivi la sua capitale, oppure trova lo Stato di una capitale.",
      "<strong>🎲 Gioca:</strong> abbina gli Stati alle capitali, oppure indovina in quale continente si trova uno Stato.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 3, titolo: "Le operazioni", materia: "Matematica", icona: "🧮", colore: "#5a3db0", link: "lezioni/operazioni/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi come si fanno addizioni, sottrazioni e moltiplicazioni in colonna, con il riporto e il prestito.",
      "<strong>🗺️ Mappe:</strong> ripassa con la mappa mentale della lezione. Scegli il livello: riassunto, facile, difficile o muta, e stampala se vuoi.",
      "<strong>➕ Addizioni, ➖ Sottrazioni, ✖️ Moltiplicazioni:</strong> scegli quante cifre, quante operazioni (5, 10 o 15) e se vuoi un timer da 30, 20 o 10 secondi. Poi fai i conti in colonna, partendo dalle unità.",
      "<strong>💡 Aiuto</strong> ti spiega il passo che ti manca, <strong>👀 Soluzione</strong> ti mostra tutto il conto.",
      "<strong>➗ Divisioni:</strong> arrivano presto, quando le farai a scuola.",
      "<strong>🎲 Gioca:</strong> abbina le parole delle operazioni al loro significato, oppure indovina di quale operazione si parla.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 3, titolo: "Il metodo scientifico", materia: "Scienze", icona: "🧪", colore: "#2b4c9a", link: "lezioni/metodo-scientifico/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi che cos'è il metodo scientifico, le sue 6 fasi e chi era Galileo Galilei, oppure ascolta.",
      "<strong>🗺️ Mappe:</strong> ripassa con la mappa mentale e con la mappa concettuale, dove ogni freccia è una frase. Scegli il livello: riassunto, facile, difficile o muta, e stampala se vuoi.",
      "<strong>📊 Le 6 fasi:</strong> guarda il grafico e la tabella delle fasi, con un esperimento sui semi che puoi fare anche tu.",
      "<strong>🔢 In ordine:</strong> rimetti in fila le 6 fasi, oppure le frasi dell'esperimento.",
      "<strong>🎲 Gioca:</strong> abbina ogni parola al suo significato, oppure indovina di che cosa si parla.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 3, titolo: "I pronomi personali", materia: "Inglese", icona: "🙋", colore: "#5b3fa0", link: "lezioni/pronomi-inglese/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi che cosa vogliono dire I, you, he, she, it, we, you, they e quando si usano.",
      "<strong>📋 Tabella:</strong> guarda la tabella inglese, italiano e «quando lo uso». Tocca la parola inglese per sentirla.",
      "<strong>🧺 Smista:</strong> guarda la figura e scegli la colonna giusta: he, she, it o they.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 3, titolo: "I dinosauri", materia: "Storia", icona: "🦖", colore: "#2f6b3a", link: "lezioni/dinosauri/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi chi erano i dinosauri, i periodi del Mesozoico e gli esempi di erbivori e carnivori, oppure ascolta.",
      "<strong>🗺️ Mappe:</strong> ripassa con la mappa mentale e con la mappa concettuale, dove ogni freccia è una frase. Scegli il livello: riassunto, facile, difficile o muta, e stampala se vuoi.",
      "<strong>🦕 Schede:</strong> guarda la scheda di ogni dinosauro: periodo, che cosa mangiava, su quante zampe camminava.",
      "<strong>🎯 Indovina:</strong> rispondi su cibo, zampe e periodo di un dinosauro.",
      "<strong>🎲 Gioca:</strong> abbina ogni dinosauro alla sua caratteristica, oppure indovina di che cosa si parla.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 5, titolo: "Le province d'Italia", materia: "Geografia", icona: "🗺️", colore: "#1d6b8f", link: "lezioni/province-italiane/index.html",
    come: [
      "<strong>📖 Studia:</strong> guarda la cartina con le sigle e leggi le province di ogni regione, divise in Nord, Centro, Sud e Isole.",
      "<strong>🗺️ Cartine:</strong> scegli una zona o una regione e tocca la cartina muta per scoprire nome e sigla di ogni provincia.",
      "<strong>🎯 Esercizi:</strong> trova le province sulla cartina, riconosci quella che lampeggia o scrivi la sua sigla.",
      "<strong>🎲 Gioca:</strong> abbina sigle e province, oppure indovina in quale parte d'Italia si trova una provincia.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 3, titolo: "I numeri in inglese", materia: "Inglese", icona: "🔢", colore: "#b02a37", link: "lezioni/numeri-inglese/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi come si scrivono i numeri da 1 a 100 in inglese: da 1 a 10, da 11 a 20, le decine e i numeri come thirty-four.",
      "<strong>🔢 Numeri:</strong> tocca un numero del tabellone: lo vedi scritto in inglese e lo senti.",
      "<strong>👂 Ascolta:</strong> senti un numero in inglese e scegli quale è.",
      "<strong>✏️ Scrivi:</strong> guarda il numero e scrivilo in inglese, lettera per lettera.",
      "<strong>🎲 Gioca:</strong> abbina ogni numero alla sua parola.",
      "<strong>✅ Quiz</strong> e <strong>🎤 Interrogazione</strong> per ripassare, <strong>⭐ Progressi</strong> per vedere quanto hai imparato."
    ] },
  { classe: 3, titolo: "Che cosa sono le scienze?", materia: "Scienze", icona: "🔬", colore: "#0f6b6b", link: "lezioni/le-scienze/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi che cosa studiano le scienze, chi è lo scienziato, chi sono i suoi aiutanti e quali strumenti usa, oppure ascolta.",
      "<strong>🗺️ Mappe:</strong> ripassa con la mappa mentale e con la mappa concettuale, dove ogni freccia è una frase. Scegli il livello: riassunto, facile, difficile o muta, e stampala se vuoi.",
      "<strong>🎲 Gioca:</strong> abbina scienziati e strumenti a quello che fanno, oppure indovina di che cosa si parla.",
      "<strong>✅ Quiz:</strong> scegli quante domande fare. Alla fine puoi rifare quelle sbagliate.",
      "<strong>🎤 Interrogazione:</strong> rispondi ad alta voce, poi controlla con un adulto.",
      "<strong>⭐ Progressi:</strong> mostra che cosa hai già imparato."
    ] },
  { classe: 3, titolo: "Le rette", materia: "Geometria", icona: "📐", colore: "#1f5fa8", link: "lezioni/rette/index.html",
    come: [
      "<strong>📖 Studia:</strong> leggi le definizioni di rette parallele, incidenti e perpendicolari, semirette e segmenti, oppure ascoltale.",
      "<strong>🗺️ Mappe:</strong> ripassa con la mappa mentale e con la mappa concettuale, dove ogni freccia è una frase. Scegli il livello: riassunto, facile, difficile o muta, e stampala se vuoi.",
      "<strong>📐 Disegni:</strong> guarda il disegno e scegli come si chiama.",
      "<strong>🧱 Definizioni:</strong> metti in ordine i pezzi per ricostruire la definizione.",
      "<strong>🎲 Gioca:</strong> abbina ogni nome alla sua definizione.",
      "<strong>✅ Quiz:</strong> scegli quante domande fare. Alla fine puoi rifare quelle sbagliate.",
      "<strong>🎤 Interrogazione:</strong> di' la definizione ad alta voce, poi controlla con un adulto.",
      "<strong>⭐ Progressi:</strong> mostra che cosa hai già imparato."
    ] },
  { classe: 3, titolo: "I verbi", materia: "Italiano", icona: "🔤", colore: "#7c3aed", link: "Verbi/index.html",
    come: [
      "<strong>📖 Studio:</strong> scegli o scrivi un verbo e guarda come si coniuga, modo per modo.",
      "<strong>✏️ Esercizio:</strong> scegli il verbo, il modo e i tempi da allenare.",
      "Puoi rispondere scegliendo tra più risposte oppure completando le 6 persone."
    ] },
  { classe: 3, titolo: "La galassia delle tabelline", materia: "Matematica", icona: "🪐", colore: "#e0583c", link: "tabelline/index.html",
    come: [
      "<strong>Pianeti:</strong> ogni pianeta è una tabellina. Toccane uno e scegli come giocare.",
      "<strong>🚀 Explorer</strong> per imparare, <strong>📅 Missione del Giorno</strong> per ripassare, <strong>⚡ Speed Run</strong> per fare più risposte che puoi in 60 secondi.",
      "<strong>⚔️ Boss Battle:</strong> con almeno 8 risposte giuste su 10 conquisti il pianeta ★.",
      "<strong>🎯 Allenamento libero:</strong> scegli tabelline, numero di domande e timer. Se serve, puoi tenere la tabellina in vista.",
      "<strong>🏆 Galaxy Cup:</strong> domande miste da tutte le tabelline.",
      "<strong>✏️ Allenamento e verifica</strong> (in fondo alla mappa): esercizi, verifica di 20 domande e statistiche.",
      "<strong>📊 Progressi:</strong> monete, medaglie, giorni di fila e mappa delle tabelline da ripassare."
    ] },
  { classe: 3, titolo: "Viaggio nel Tempo", materia: "Scienze", icona: "🌍", colore: "#5b3df5", link: "ereGeologiche/index.html",
    come: [
      "<strong>📖 Studia:</strong> scegli un'era, leggi la scheda o ascoltala.",
      "<strong>🧬 L'uomo:</strong> le schede sull'evoluzione umana, con i giochi «Metti in ordine» e «Chi sono?».",
      "<strong>🎲 Gioca:</strong> metti in ordine le ere oppure indovina in quale era succede un fatto.",
      "<strong>✅ Quiz:</strong> scegli quante domande fare, su tutto o su un solo argomento. Alla fine puoi rifare quelle sbagliate.",
      "<strong>🎤 Interrogazione:</strong> racconta un'era ad alta voce, poi con un adulto segna che cosa hai detto.",
      "<strong>⭐ Progressi:</strong> mostra che cosa hai già imparato."
    ] },
  { classe: 3, titolo: "Piante e animali della montagna", materia: "Geografia", icona: "⛰️", colore: "#14598c", link: "PianteAnimaliMontagna/index.html",
    come: [
      "<strong>📖 Studia:</strong> tocca un pezzo della montagna per scoprire animali e piante di quell'altezza. Puoi anche ascoltare.",
      "<strong>🧩 Dove vivo?</strong> guarda la carta e tocca il punto giusto della montagna.",
      "<strong>❓ Quiz:</strong> rispondi alle domande e ripeti quelle sbagliate.",
      "<strong>🎤 Interrogazione:</strong> rispondi a voce; poi un adulto controlla e dice com'è andata."
    ] },
  { classe: 1, titolo: "Leggo le sillabe", materia: "Italiano", icona: "📚", colore: "#7c3aed", link: "Sillabe/leggo-le-sillabe.html",
    come: [
      "Scegli le consonanti, quante prove fare e uno dei tre giochi.",
      "<strong>Leggo io:</strong> leggi ad alta voce con l'aiuto di un adulto. 4 livelli, dalle sillabe alle parole di 2, 3 e 4 sillabe.",
      "<strong>Ascolto e scelgo:</strong> ascolta la sillaba e toccala.",
      "<strong>Imparo:</strong> l'app mostra la sillaba e la legge piano."
    ] }
];
