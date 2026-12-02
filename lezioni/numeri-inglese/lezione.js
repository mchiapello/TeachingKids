// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// I giochi in più («Numeri», «Ascolta», «Scrivi») sono in numeri.js.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

// da un numero (0-100) alla parola inglese: serve alle domande e ai giochi
const PAROLE_BASE = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const PAROLE_DECINE = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const inglese = (n) => n === 100 ? "one hundred" : n < 20 ? PAROLE_BASE[n]
  : PAROLE_DECINE[Math.floor(n / 10)] + (n % 10 ? "-" + PAROLE_BASE[n % 10] : "");

// parola che si confonde: thirteen / thirty, fourteen / forty...
const simile = (n) => n >= 13 && n <= 19 ? inglese((n - 10) * 10) : n >= 30 && n <= 90 && n % 10 === 0 ? inglese(n / 10 + 10) : null;
const unica = (lista) => lista.filter((x, i) => lista.indexOf(x) === i);

// «Come si scrive il numero N?»: la parola giusta e due sbagliate ma plausibili
const comeSiScrive = (n, spiega, extra = []) => {
  const sbagliate = unica([simile(n), ...extra, inglese(n + 1), inglese(n - 1)]).filter((x) => x && x !== inglese(n));
  return S(`Come si scrive in inglese il numero ${n}?`, [inglese(n), sbagliate[0], sbagliate[1]], spiega || `${n} si scrive «${inglese(n)}».`);
};
// «Che numero è …?»: la cifra giusta e due sbagliate
const cheNumero = (n, altre, spiega) =>
  S(`Che numero è «${inglese(n)}»?`, [String(n), ...altre.map(String)], spiega || `«${inglese(n)}» è il numero ${n}.`);
const LEZIONE = {
  id: "numeri-inglese",
  icona: "🔢",
  occhiello: "English time!",
  titolo: "I numeri in <em>inglese</em>",
  sottotitolo: "Impara a dire e a scrivere i numeri da 1 a 100",
  tema: {
    accento: "#b02a37",
    testa: ["#14183f", "#27388a", "#b02a37"],
    evidenza: "#ffd24a"
  },

  argomenti: [
    {
      id: "uno-dieci", nome: "Da 1 a 10", breveNome: "1 – 10", icona: "1️⃣", colore: "#b02a37",
      breve: "one, two, three…",
      riquadro: "<strong>1 one · 2 two · 3 three · 4 four · 5 five · 6 six · 7 seven · 8 eight · 9 nine · 10 ten</strong>",
      gruppi: [
        { titolo: "🔢 Da 1 a 5", fatti: [
          ["1️⃣", "1 si scrive <strong>one</strong>."],
          ["2️⃣", "2 si scrive <strong>two</strong>: ha una <strong>w</strong> che non si sente."],
          ["3️⃣", "3 si scrive <strong>three</strong>: comincia con <strong>th</strong>."],
          ["4️⃣", "4 si scrive <strong>four</strong>."],
          ["5️⃣", "5 si scrive <strong>five</strong>."]
        ] },
        { titolo: "🔢 Da 6 a 10", fatti: [
          ["6️⃣", "6 si scrive <strong>six</strong>."],
          ["7️⃣", "7 si scrive <strong>seven</strong>."],
          ["8️⃣", "8 si scrive <strong>eight</strong>: dentro ci sono le lettere <strong>gh</strong> che non si sentono."],
          ["9️⃣", "9 si scrive <strong>nine</strong>."],
          ["🔟", "10 si scrive <strong>ten</strong>."]
        ] }
      ],
      parole: "one, two, three, four, five, six, seven, eight, nine, ten",
      domandeOrali: ["Conta da 1 a 10 in inglese.", "Come si scrive 8? E 2?"]
    },
    {
      id: "undici-venti", nome: "Da 11 a 20", breveNome: "11 – 20", icona: "🔟", colore: "#1f5fa8",
      breve: "eleven… twenty",
      riquadro: "Da 13 a 19 il numero finisce con <strong>-teen</strong>: thirteen, fourteen, fifteen…",
      gruppi: [
        { titolo: "🔢 11 e 12: parole speciali", fatti: [
          ["1️⃣", "11 si scrive <strong>eleven</strong>."],
          ["🕛", "12 si scrive <strong>twelve</strong>: come le 12 del mattino."]
        ] },
        { titolo: "🔢 Da 13 a 19: finiscono con -teen", fatti: [
          ["3️⃣", "13 si scrive <strong>thirteen</strong> (non «threeteen»)."],
          ["4️⃣", "14 si scrive <strong>fourteen</strong>: c'è la <strong>u</strong> di four."],
          ["5️⃣", "15 si scrive <strong>fifteen</strong> (non «fiveteen»)."],
          ["6️⃣", "16 si scrive <strong>sixteen</strong> e 17 si scrive <strong>seventeen</strong>."],
          ["8️⃣", "18 si scrive <strong>eighteen</strong> (una sola <strong>t</strong> dopo eigh) e 19 si scrive <strong>nineteen</strong>."]
        ] },
        { titolo: "🔢 20", fatti: [
          ["2️⃣", "20 si scrive <strong>twenty</strong>: finisce con <strong>-ty</strong>."]
        ] }
      ],
      parole: "eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty",
      domandeOrali: ["Conta da 11 a 20 in inglese.", "Come si scrive 13? E 15?"]
    },
    {
      id: "decine", nome: "Le decine", breveNome: "Decine", icona: "🔠", colore: "#2e7d32",
      breve: "twenty, thirty…",
      riquadro: "Le decine finiscono con <strong>-ty</strong>. Attenzione a <strong>thirteen</strong> (13) e <strong>thirty</strong> (30): sono diversi!",
      gruppi: [
        { titolo: "🔢 Da 20 a 50", fatti: [
          ["2️⃣", "20 si scrive <strong>twenty</strong>."],
          ["3️⃣", "30 si scrive <strong>thirty</strong>."],
          ["4️⃣", "40 si scrive <strong>forty</strong>: senza la <strong>u</strong> di four!"],
          ["5️⃣", "50 si scrive <strong>fifty</strong>."]
        ] },
        { titolo: "🔢 Da 60 a 100", fatti: [
          ["6️⃣", "60 si scrive <strong>sixty</strong> e 70 si scrive <strong>seventy</strong>."],
          ["8️⃣", "80 si scrive <strong>eighty</strong>."],
          ["9️⃣", "90 si scrive <strong>ninety</strong>: senza la <strong>e</strong> di nine."],
          ["💯", "100 si scrive <strong>one hundred</strong>."]
        ] }
      ],
      parole: "twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred",
      domandeOrali: ["Conta di dieci in dieci: ten, twenty… fino a one hundred.", "Come si scrive 40? E 90?"]
    },
    {
      id: "composti", nome: "Da 21 a 99", breveNome: "21 – 99", icona: "🧩", colore: "#7c3aed",
      breve: "decina + unità",
      riquadro: "Si scrive la <strong>decina</strong>, poi un <strong>trattino</strong>, poi l'<strong>unità</strong>: 34 = thirty<strong>-</strong>four.",
      gruppi: [
        { titolo: "🧩 Come si costruiscono", fatti: [
          ["➕", "Prima la decina, poi l'unità, con un trattino in mezzo."],
          ["2️⃣", "21 si scrive <strong>twenty-one</strong>."],
          ["3️⃣", "34 si scrive <strong>thirty-four</strong>."],
          ["4️⃣", "45 si scrive <strong>forty-five</strong>."],
          ["5️⃣", "56 si scrive <strong>fifty-six</strong>."]
        ] },
        { titolo: "🧩 Altri esempi", fatti: [
          ["6️⃣", "67 si scrive <strong>sixty-seven</strong>."],
          ["7️⃣", "78 si scrive <strong>seventy-eight</strong>."],
          ["8️⃣", "89 si scrive <strong>eighty-nine</strong>."],
          ["9️⃣", "99 si scrive <strong>ninety-nine</strong>."]
        ] }
      ],
      parole: "twenty-one, thirty-four, forty-five, fifty-six, sixty-seven, seventy-eight, eighty-nine, ninety-nine",
      domandeOrali: ["Come si dice 25? E 48?", "Come si dice 99? E 100?"]
    }
  ],

  giochi: {
    quale: { nome: "Di che gruppo di numeri si tratta?" },
    coppie: { nome: "Abbina il numero alla parola",
      elenco: [3, 7, 8, 12, 13, 15, 18, 20, 30, 40, 50, 90].map((n) => [inglese(n), String(n)]) }
  },

  immagini: {},

  domande: {
    "uno-dieci": [
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => comeSiScrive(n,
        n === 8 ? "8 si scrive «eight»: le lettere «gh» non si sentono ma ci sono." :
        n === 2 ? "2 si scrive «two»: la «w» non si sente ma c'è." : undefined)),
      ...[3, 5, 6, 8, 9].map((n) => cheNumero(n, [n + 1, n - 1])),
      S("Quale parola è scritta bene per il numero 8?", ["eight", "eigth", "eit"], "8 si scrive «eight»: e-i-g-h-t."),
      S("Quale parola è scritta bene per il numero 3?", ["three", "tree", "thre"], "3 si scrive «three»: t-h-r-e-e. «Tree» invece vuol dire albero!"),
      V("In inglese «four» significa 4.", true, "Four è il numero 4."),
      V("In inglese «six» significa 9.", false, "Six è il numero 6. Il 9 è «nine»."),
      V("In inglese «ten» significa 10.", true, "Ten è il numero 10."),
      V("In inglese «seven» significa 6.", false, "Seven è il numero 7. Il 6 è «six»."),
      V("«Two» si scrive con una «w».", true, "t-w-o: la «w» non si sente ma si scrive."),
      V("«Five» e «nine» finiscono tutti e due con la lettera «e».", true, "five e nine finiscono con «e».")
    ],
    "undici-venti": [
      ...[11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => comeSiScrive(n,
        n === 13 ? "13 si scrive «thirteen». «Thirty» è 30." :
        n === 15 ? "15 si scrive «fifteen». «Fifty» è 50." :
        n === 14 ? "14 si scrive «fourteen»: c'è la «u» come in four. «Forty» è 40." : undefined)),
      ...[11, 12, 14, 16, 18].map((n) => cheNumero(n, [n + 1, n - 1])),
      S("Quale parola è scritta bene per il numero 13?", ["thirteen", "threeteen", "thirten"], "13 si scrive «thirteen»: th-ir-teen."),
      S("Quale parola è scritta bene per il numero 15?", ["fifteen", "fiveteen", "fiftheen"], "15 si scrive «fifteen»: f-i-f-teen."),
      S("Quale parola è scritta bene per il numero 18?", ["eighteen", "eightteen", "eigtheen"], "18 si scrive «eighteen»: eigh + teen, con una sola «t» in mezzo."),
      V("Da 13 a 19 i numeri finiscono con «-teen».", true, "thirteen, fourteen, fifteen… finiscono tutti con -teen."),
      V("In inglese «twelve» significa 20.", false, "Twelve è 12. Il 20 è «twenty»."),
      V("In inglese «sixteen» significa 16.", true, "Sixteen è 16: six + teen."),
      V("In inglese «eleven» significa 10.", false, "Eleven è 11. Il 10 è «ten»."),
      V("In inglese «nineteen» significa 19.", true, "Nineteen è 19: nine + teen.")
    ],
    "decine": [
      ...[30, 40, 50, 60, 70, 80, 90].map((n) => comeSiScrive(n,
        n === 40 ? "40 si scrive «forty», senza la «u». «Fourteen» è 14." :
        n === 90 ? "90 si scrive «ninety», senza la «e» di nine." : undefined)),
      S("Come si scrive in inglese il numero 100?", ["one hundred", "one thousand", "one hundread"], "100 si scrive «one hundred»."),
      ...[30, 40, 50, 70, 90].map((n) => cheNumero(n, [n / 10 + 10, n + 1],
        `«${inglese(n)}» è ${n}. Non confonderlo con «${inglese(n / 10 + 10)}» che è ${n / 10 + 10}.`)),
      S("Quale parola è scritta bene per il numero 40?", ["forty", "fourty", "fortty"], "40 si scrive «forty»: non c'è la «u» di four."),
      S("Quale parola è scritta bene per il numero 90?", ["ninety", "ninty", "nineity"], "90 si scrive «ninety»: n-i-n-e-t-y."),
      V("Le decine (20, 30, 40…) finiscono con «-ty».", true, "twenty, thirty, forty… finiscono con -ty."),
      V("«Thirty» è il numero 13.", false, "Thirty è 30. Il 13 è «thirteen»."),
      V("«Fifty» è il numero 50.", true, "Fifty è 50. Il 15 è «fifteen»."),
      V("«Forty» si scrive con la «u», come four.", false, "Forty si scrive senza la «u»."),
      V("«One hundred» è il numero 100.", true, "One hundred è 100.")
    ],
    "composti": [
      comeSiScrive(21, "21 = twenty (20) + one (1): twenty-one.", ["twenty-two"]),
      S("Come si scrive in inglese il numero 34?", ["thirty-four", "forty-three", "thirty-five"], "34 = thirty (30) + four (4): thirty-four."),
      S("Come si scrive in inglese il numero 45?", ["forty-five", "fifty-four", "forty-four"], "45 = forty (40) + five (5): forty-five."),
      S("Come si scrive in inglese il numero 56?", ["fifty-six", "sixty-five", "fifty-five"], "56 = fifty (50) + six (6): fifty-six."),
      S("Come si scrive in inglese il numero 67?", ["sixty-seven", "seventy-six", "sixty-six"], "67 = sixty (60) + seven (7): sixty-seven."),
      S("Come si scrive in inglese il numero 78?", ["seventy-eight", "eighty-seven", "seventy-seven"], "78 = seventy (70) + eight (8): seventy-eight."),
      S("Come si scrive in inglese il numero 89?", ["eighty-nine", "ninety-eight", "eighty-eight"], "89 = eighty (80) + nine (9): eighty-nine."),
      S("Come si scrive in inglese il numero 99?", ["ninety-nine", "ninety-eight", "eighty-nine"], "99 = ninety (90) + nine (9): ninety-nine."),
      S("Come si scrive in inglese il numero 42?", ["forty-two", "twenty-four", "forty-one"], "42 = forty (40) + two (2): forty-two."),
      S("Come si scrive in inglese il numero 83?", ["eighty-three", "thirty-eight", "eighty-two"], "83 = eighty (80) + three (3): eighty-three."),
      S("Che numero è «sixty-two»?", ["62", "26", "61"], "sixty = 60 e two = 2: 62."),
      S("Che numero è «thirty-seven»?", ["37", "73", "36"], "thirty = 30 e seven = 7: 37."),
      S("Che numero è «ninety-one»?", ["91", "19", "90"], "ninety = 90 e one = 1: 91."),
      S("Come si scrive 45 nel modo giusto?", ["forty-five", "fourty-five", "forty five"], "Si scrive forty (senza «u»), un trattino e five."),
      S("Come si scrive 24 nel modo giusto?", ["twenty-four", "twentyfour", "twenty four"], "Tra la decina e l'unità c'è il trattino: twenty-four."),
      V("In inglese 25 si scrive «twenty-five».", true, "20 + 5 = twenty-five."),
      V("In inglese 54 si scrive «forty-five».", false, "54 è «fifty-four». «Forty-five» è 45."),
      V("Tra la decina e l'unità si scrive un trattino: sixty-three.", true, "Il trattino unisce la decina e l'unità."),
      V("In inglese 71 si scrive «seventeen».", false, "71 è «seventy-one». «Seventeen» è 17."),
      V("In inglese 99 si scrive «ninety-nine».", true, "90 + 9 = ninety-nine.")
    ]
  }
};
