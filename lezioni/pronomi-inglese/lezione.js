// Tutti i testi della lezione sono in questo file.
// Domande: S("domanda", ["risposta GIUSTA", "sbagliata", "sbagliata"], "spiegazione")
//          V("frase da giudicare", true oppure false, "spiegazione")
// Le pagine in più («Tabella» e «Smista») sono in pronomi.js.
const S = (d, r, s) => ({ d, r, s });
const V = (d, vf, s) => ({ d, vf, s });

const LEZIONE = {
  id: "pronomi-inglese",
  icona: "🙋",
  occhiello: "English time!",
  titolo: "I pronomi <em>personali</em>",
  sottotitolo: "I, you, he, she, it, we, you, they: chi è chi?",
  tema: {
    accento: "#5b3fa0",
    testa: ["#1f1946", "#3b2f7a", "#c2185b"],
    evidenza: "#ffd24a"
  },

  argomenti: [
    {
      id: "io-tu", nome: "I e you", breveNome: "I · you", icona: "🙋", colore: "#c2185b",
      breve: "io e tu",
      riquadro: "<strong>I</strong> = io · <strong>you</strong> = tu",
      gruppi: [
        { titolo: "🙋 I = io", fatti: [
          ["🙋", "<strong>I</strong> vuol dire <strong>io</strong>."],
          ["💬", "Uso <strong>I</strong> quando <strong>parlo di me</strong>."],
          ["🔠", "<strong>I</strong> si scrive sempre con la <strong>lettera maiuscola</strong>, anche in mezzo alla frase."],
          ["9️⃣", "<strong>I</strong> am nine. = Io ho nove anni."]
        ] },
        { titolo: "👉 you = tu", fatti: [
          ["👉", "<strong>you</strong> vuol dire <strong>tu</strong>."],
          ["🤝", "Uso <strong>you</strong> quando <strong>parlo a un amico</strong>."],
          ["😊", "<strong>You</strong> are my friend. = Tu sei mio amico."]
        ] }
      ],
      parole: "I, io, you, tu",
      domandeOrali: ["Che cosa vuol dire I? Quando lo usi?", "Che cosa vuol dire you? Quando lo usi?", "Come si scrive I?"]
    },
    {
      id: "lui-lei", nome: "He e she", breveNome: "he · she", icona: "👫", colore: "#1f5fa8",
      breve: "lui e lei",
      riquadro: "<strong>he</strong> = lui · <strong>she</strong> = lei",
      gruppi: [
        { titolo: "👨 he = lui", fatti: [
          ["👨", "<strong>he</strong> vuol dire <strong>lui</strong>."],
          ["👦", "Uso <strong>he</strong> per <strong>un bambino</strong> o <strong>un uomo</strong>."],
          ["👨‍🍳", "<strong>The man</strong>, <strong>the chef</strong>, <strong>the boy</strong> → <strong>he</strong>."]
        ] },
        { titolo: "👩 she = lei", fatti: [
          ["👩", "<strong>she</strong> vuol dire <strong>lei</strong>."],
          ["👧", "Uso <strong>she</strong> per <strong>una bambina</strong> o <strong>una donna</strong>."],
          ["👵", "<strong>The granny</strong>, <strong>the teacher</strong>, <strong>Ann</strong> → <strong>she</strong>."],
          ["💡", "Anche per un nome di persona scelgo <strong>he</strong> o <strong>she</strong>: Ann è una bambina, quindi <strong>she</strong>."]
        ] }
      ],
      parole: "he, lui, she, lei",
      domandeOrali: ["Che cosa vuol dire he? Per chi lo usi?", "Che cosa vuol dire she? Per chi lo usi?", "Di' tre parole che vogliono he e tre che vogliono she."]
    },
    {
      id: "esso", nome: "It", breveNome: "it", icona: "🐶", colore: "#2e7d32",
      breve: "animali e cose",
      riquadro: "<strong>it</strong> = esso, essa: <strong>un animale o una cosa</strong>",
      gruppi: [
        { titolo: "🐶 it = esso, essa", fatti: [
          ["🐶", "<strong>it</strong> vuol dire <strong>esso</strong> o <strong>essa</strong>."],
          ["🌳", "Uso <strong>it</strong> per <strong>un animale</strong> o <strong>una cosa</strong>."],
          ["🎁", "<strong>The tree</strong>, <strong>the dog</strong>, <strong>the gift</strong> → <strong>it</strong>."],
          ["🍎", "In italiano le cose sono maschili o femminili (il libro, la mela). In inglese una cosa è sempre <strong>it</strong>."],
          ["☝️", "<strong>it</strong> vale per <strong>uno solo</strong>: un cane, un albero, un regalo."]
        ] }
      ],
      parole: "it, esso, essa, animale, cosa",
      domandeOrali: ["Che cosa vuol dire it? Quando lo usi?", "Di' tre parole che vogliono it.", "La mela in italiano è femminile: in inglese che pronome vuole?"]
    },
    {
      id: "plurale", nome: "We, you, they", breveNome: "we · you · they", icona: "👨‍👩‍👧", colore: "#a34b0c",
      breve: "noi, voi, loro",
      riquadro: "<strong>we</strong> = noi · <strong>you</strong> = voi · <strong>they</strong> = loro",
      gruppi: [
        { titolo: "👫 we e you", fatti: [
          ["👫", "<strong>we</strong> vuol dire <strong>noi</strong>: io + altri."],
          ["🧑‍🏫", "<strong>you</strong> vuol dire anche <strong>voi</strong>: lo uso quando <strong>parlo a più persone</strong>."],
          ["🔁", "<strong>you</strong> si scrive uguale per <strong>tu</strong> e per <strong>voi</strong>."]
        ] },
        { titolo: "🐱🐱 they = loro", fatti: [
          ["👨‍👩‍👧", "<strong>they</strong> vuol dire <strong>loro</strong>."],
          ["🐱", "Uso <strong>they</strong> per <strong>più persone, animali o cose</strong>."],
          ["🎒", "<strong>The cats</strong>, <strong>the bags</strong>, <strong>the cups</strong> → <strong>they</strong>."],
          ["🔚", "Spesso, quando sono tanti, la parola finisce con <strong>-s</strong>: cat → cats, bag → bags."]
        ] }
      ],
      parole: "we, noi, you, voi, they, loro",
      domandeOrali: ["Che cosa vuol dire we? E they?", "you vuol dire tu o voi?", "Di' tre parole che vogliono they."]
    }
  ],

  giochi: {
    quale: { nome: "Quale pronome?" },
    coppie: { nome: "English e italiano", elenco: [
      ["I", "io"], ["you", "tu"], ["he", "lui"], ["she", "lei"],
      ["it", "esso, essa"], ["we", "noi"], ["they", "loro"]
    ] }
  },

  immagini: {},

  domande: {
    "io-tu": [
      S("Come si dice «io» in inglese?", ["I", "you", "it"], "«Io» si dice I: lo uso quando parlo di me."),
      S("Che cosa vuol dire «I»?", ["io", "tu", "lui"], "I vuol dire io, come in «I am nine» (io ho nove anni)."),
      S("Come si dice «tu» in inglese?", ["you", "I", "we"], "«Tu» si dice you: lo uso quando parlo a un amico."),
      S("Che cosa vuol dire «you» quando parli a un amico?", ["tu", "io", "loro"], "Quando parlo a un amico, you vuol dire tu."),
      S("Quando usi «I»?", ["Quando parlo di me", "Quando parlo a un amico", "Quando parlo di un animale"], "I vuol dire io: lo uso quando parlo di me."),
      S("Quando usi «you» per una persona sola?", ["Quando parlo a un amico", "Quando parlo di me", "Quando parlo di una cosa"], "you vuol dire tu: lo uso quando parlo a un amico."),
      S("Completa: «___ am nine.» (Io ho nove anni.)", ["I", "You", "It"], "Io si dice I: «I am nine»."),
      S("Completa: «___ are my friend.» (Tu sei mio amico.)", ["You", "I", "She"], "Tu si dice you: «You are my friend»."),
      S("Come si scrive il pronome «I»?", ["Sempre con la lettera maiuscola", "Sempre con la lettera minuscola", "Con due lettere"], "I è una sola lettera e si scrive sempre maiuscola, anche in mezzo alla frase."),
      S("Parli alla tua compagna di banco e le dici «tu». Che parola usi?", ["you", "she", "I"], "Quando parlo a un'amica uso you, cioè tu."),
      S("Racconti che cosa hai fatto, cioè parli di te. Che pronome usi?", ["I", "you", "he"], "Quando parlo di me uso I, cioè io."),
      V("«I» vuol dire «io».", true, "Giusto: I = io. Lo uso quando parlo di me."),
      V("«you» vuol dire «lui».", false, "you vuol dire tu (o voi). Lui si dice he."),
      V("«I» si scrive con la lettera maiuscola anche in mezzo alla frase.", true, "Giusto: I è sempre maiuscola, in qualunque punto della frase."),
      V("Quando parlo di me uso «you».", false, "Quando parlo di me uso I. you lo uso quando parlo a un amico.")
    ],
    "lui-lei": [
      S("Come si dice «lui» in inglese?", ["he", "she", "it"], "Lui si dice he: lo uso per un bambino o un uomo."),
      S("Come si dice «lei» in inglese?", ["she", "he", "we"], "Lei si dice she: lo uso per una bambina o una donna."),
      S("Che cosa vuol dire «he»?", ["lui", "lei", "loro"], "he vuol dire lui, come per the man o the boy."),
      S("Che cosa vuol dire «she»?", ["lei", "lui", "noi"], "she vuol dire lei, come per the granny o Ann."),
      S("Quale pronome usi per «the man» (l'uomo)?", ["he", "she", "it"], "L'uomo è un maschio: the man → he."),
      S("Quale pronome usi per «the granny» (la nonna)?", ["she", "he", "they"], "La nonna è una donna: the granny → she."),
      S("Quale pronome usi per «the boy» (il bambino)?", ["he", "she", "it"], "Il bambino è un maschio: the boy → he."),
      S("Quale pronome usi per «Ann», una bambina?", ["she", "he", "it"], "Ann è una bambina: Ann → she."),
      S("Quale pronome usi per «the chef» con i baffi (il cuoco)?", ["he", "she", "they"], "Il cuoco con i baffi è un uomo: the chef → he."),
      S("La maestra (the teacher) è una donna. Quale pronome usi?", ["she", "he", "it"], "Per una donna uso she: the teacher → she."),
      S("Completa: «Look at the man! ___ is happy.» (Guarda l'uomo! Lui è felice.)", ["He", "She", "They"], "L'uomo è uno solo ed è un maschio: he."),
      V("«she» si usa per una bambina o una donna.", true, "Giusto: she = lei, per una bambina o una donna."),
      V("«he» si usa per una bambina.", false, "Per una bambina si usa she. he si usa per un bambino o un uomo."),
      V("Per «the boy» si usa «he».", true, "Giusto: il bambino è un maschio, quindi he."),
      V("Per «the granny» si usa «he».", false, "La nonna è una donna: si usa she.")
    ],
    esso: [
      S("Che cosa vuol dire «it»?", ["esso, essa", "lui", "loro"], "it vuol dire esso o essa: lo uso per un animale o una cosa."),
      S("Quando usi «it»?", ["Per un animale o una cosa", "Per un bambino o un uomo", "Per più persone"], "it si usa per un animale o una cosa, uno solo."),
      S("Quale pronome usi per «the tree» (l'albero)?", ["it", "he", "they"], "L'albero è una cosa: the tree → it."),
      S("Quale pronome usi per «the dog» (il cane)?", ["it", "he", "she"], "Il cane è un animale: the dog → it."),
      S("Quale pronome usi per «the gift» (il regalo)?", ["it", "they", "she"], "Il regalo è una cosa sola: the gift → it."),
      S("Quale pronome usi per «the apple» (la mela)?", ["it", "she", "they"], "La mela è una cosa: in inglese è it, anche se in italiano è femminile."),
      S("Quale pronome usi per «the cat» (il gatto)?", ["it", "they", "he"], "Un gatto solo è un animale: the cat → it. Tanti gatti (the cats) → they."),
      S("In italiano «la mela» è femminile. In inglese quale pronome vuole?", ["it", "she", "he"], "In inglese le cose sono sempre it: she si usa solo per bambine e donne."),
      S("Quale di queste parole vuole «it»?", ["the book", "the boy", "the granny"], "Il libro è una cosa: the book → it. the boy vuole he, the granny vuole she."),
      S("Quale di queste parole NON vuole «it»?", ["the teacher", "the dog", "the tree"], "La maestra è una persona: vuole she. Il cane e l'albero vogliono it."),
      S("Completa: «I have a ball. ___ is red.» (Ho una palla. È rossa.)", ["It", "She", "They"], "La palla è una cosa sola: it."),
      V("«it» si usa per un animale o una cosa.", true, "Giusto: it = esso, essa, per un animale o una cosa."),
      V("Per «the dog» si usa «they».", false, "Il cane è uno solo: si usa it. they si usa per tanti cani (the dogs)."),
      V("In inglese una cosa è sempre «it», anche se in italiano è femminile.", true, "Giusto: la mela, la palla, la casa… in inglese sono tutte it."),
      V("Per «Ann», una bambina, si usa «it».", false, "Ann è una bambina: si usa she. it è per animali e cose.")
    ],
    plurale: [
      S("Come si dice «noi» in inglese?", ["we", "they", "you"], "Noi si dice we: io + altri."),
      S("Che cosa vuol dire «they»?", ["loro", "noi", "voi"], "they vuol dire loro: più persone, animali o cose."),
      S("Come si dice «voi» in inglese?", ["you", "we", "they"], "Voi si dice you, come tu: si scrive uguale."),
      S("Quando usi «we»?", ["Quando parlo di me e di altri", "Quando parlo a più persone", "Quando parlo di una cosa"], "we vuol dire noi: io + altri."),
      S("Quando usi «you» per più persone?", ["Quando parlo a più persone", "Quando parlo di me", "Quando parlo di più animali"], "Quando parlo a più persone, you vuol dire voi."),
      S("Quale pronome usi per «the cats» (i gatti)?", ["they", "it", "we"], "I gatti sono tanti animali: the cats → they."),
      S("Quale pronome usi per «the bags» (gli zaini)?", ["they", "it", "she"], "Gli zaini sono tante cose: the bags → they."),
      S("Quale pronome usi per «the cups» (le tazze)?", ["they", "it", "you"], "Le tazze sono tante cose: the cups → they."),
      S("Quale pronome usi per «Ann and Tom» (Ann e Tom)?", ["they", "she", "he"], "Ann e Tom sono due persone: they."),
      S("Tu e i tuoi amici giocate insieme. Per dire «noi giochiamo» quale pronome usi?", ["we", "they", "you"], "Io + i miei amici = noi = we."),
      S("La maestra parla a tutta la classe e dice «voi». Che parola usa?", ["you", "we", "they"], "Quando parlo a più persone uso you, che vuol dire voi."),
      V("«they» si usa per più persone, animali o cose.", true, "Giusto: they = loro, per persone, animali o cose quando sono tanti."),
      V("«you» può voler dire «tu» oppure «voi».", true, "Giusto: you si scrive uguale per tu e per voi."),
      V("Per «the cups» si usa «it».", false, "Le tazze sono tante: si usa they. it vale per una cosa sola."),
      V("«we» vuol dire «loro».", false, "we vuol dire noi. Loro si dice they.")
    ]
  }
};
