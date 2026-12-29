// ============================================================
//  data/verifiche.js
//  «Verifiche in arrivo»: in cima alla home, una scheda per ogni verifica
//  o interrogazione, con il ripasso e gli esercizi in ordine.
//  - date: il giorno della verifica (la scheda sparisce il giorno dopo);
//  - from: (facoltativo) la scheda compare solo da questo giorno;
//    senza date resta finché non si toglie da qui
//  - steps: passi in ordine; items = id di data/ripasso.js, tests = id dei quiz
// ============================================================

window.VERIFICHE = [
  {
    // page: la scheda apre direttamente una pagina e sta sempre per prima
    id:      "tabella-2gen",
    page:    "ripasso/tabella-di-lavoro.html",
    icon:    "✅",
    date:    "2027-01-21",
    title:   "Che cosa faccio oggi",
    what:    "Le attività del giorno, da spuntare quando hai finito",
    steps:   []
  },
  {
    id:      "civ-green-8gen",
    subject: "scienze",
    date:    "2027-01-08",
    title:   "Educazione civica: test sulla Green Chemistry",
    what:    "I 12 principi della chimica verde (libro di chimica, pp. 94-95)",
    when:    "venerdì 8 gennaio",
    steps: [
      { k: "Da lunedì 28 a giovedì 31 · Lo schema, giorni 1-4", d: "Un giorno alla volta, circa 15 minuti. Sul telefono o sul foglio",
        items: ["chim-riass", "chim-green5", "chim-green5-pdf"] },
      { k: "Mercoledì 6 · Il tuo foglio", d: "A libro chiuso fai i tuoi appunti, poi li migliori. Circa 20 minuti",
        items: ["chim-appunti", "appunti-bene-pdf"] },
      { k: "Giovedì 7 · Confronta e racconta", d: "Il tuo foglio, gli appunti disegnati e tre domande a voce",
        items: ["chim-appunti", "chim-disegni-pdf"] }
    ]
  },
  {
    id:      "fis-verifica-14gen",
    from:    "2027-01-02",
    subject: "fisica",
    date:    "2027-01-14",
    title:   "Fisica: verifica scritta",
    what:    "La misura e l'incertezza (cap. 2 fino a p. 59)",
    when:    "giovedì 14 gennaio",
    steps: [
      { k: "Da sabato 2 a lunedì 4 · Riassunto e schema, giorni 1-3", d: "Ogni giorno una parte del riassunto, poi un giorno dello schema. Sul telefono o sul foglio",
        items: ["fis-riass", "fis-schema5", "fis-schema5-pdf"] },
      { k: "Sabato 9 · Lo schema, poi esercizi", d: "Riassunto, parti 4 e 5. Il 4° giorno dello schema. Pausa. Poi le regole per gli esercizi, p. 73 n. 26 e p. 74 n. 29",
        items: ["fis-riass", "fis-schema5", "fis-es-p73-pdf", "fis-es-p73"] },
      { k: "Domenica 10 · A libro chiuso, poi esercizi", d: "Il 5° giorno dello schema. Pausa. Poi p. 73 n. 19 e 20",
        items: ["fis-schema5", "fis-es-p73"] },
      { k: "Lunedì 11 · A memoria", d: "Di nuovo il 5° giorno dello schema, a libro chiuso",
        items: ["fis-schema5"] },
      { k: "Martedì 12 e mercoledì 13", d: "Gli esercizi dove ti sei fermato. Poi un ripasso breve: lo schema a voce",
        items: ["fis-es-p73", "fis-schema5"] }
    ]
  },
  {
    id:      "epica-19gen",
    from:    "2027-01-15",
    subject: "italiano",
    date:    "2027-01-19",
    title:   "Epica: interrogazione",
    what:    "Omero, la guerra di Troia, l'Iliade",
    when:    "martedì 19 gennaio",
    steps: [
      { k: "Venerdì 15 · Omero e la guerra di Troia", d: "Dal libro. Leggi un pezzo, chiudi, dillo a voce" },
      { k: "Sabato 16 · La contesa", d: "Che cosa succede e chi è chi. Poi chiudi e racconta",
        items: ["epica-contesa", "epica-contesa-pdf"] },
      { k: "Domenica 17 · Gli altri brani", d: "Dal libro, quelli letti in classe: chi c'è, che cosa succede, come finisce" },
      { k: "Lunedì 18 · Racconta tutto a voce", d: "A libro chiuso" }
    ]
  },
  {
    id:      "sto-21gen",
    from:    "2027-01-15",
    subject: "storia",
    date:    "2027-01-21",
    title:   "Storia: interrogazione",
    what:    "Dai Minoici ad Atene",
    when:    "giovedì 21 gennaio",
    steps: [
      { k: "Da venerdì 15 a domenica 17 · Minoici, Micenei e poleis", d: "Due parti della sintesi al giorno. Leggi un pezzo, chiudi, dillo a voce",
        items: ["sto-sintesi-html"] },
      { k: "Lunedì 18 e martedì 19 · Sparta, poi Atene", d: "Una parte al giorno",
        items: ["sto7-sintesi-html"] },
      { k: "Mercoledì 20 · Prova con il tutor", d: "Una domanda alla volta, a voce",
        items: ["sto-interr-5", "sto7-tutor"] }
    ]
  },
  {
    id:      "piano-4",
    subject: "storia",
    date:    "2026-12-04",
    title:   "📅 Il piano · venerdì 4",
    what:    "Due cose brevi, 15 minuti l'una",
    when:    "piano di venerdì 4",
    steps: [
      { k: "1 · Storia: Sparta, prima parte", d: "Leggi solo la prima pagina della sintesi: perché sappiamo poco, come nasce Sparta, i tre gruppi sociali",
        items: ["sto7-sintesi-html"] },
      { k: "2 · Arte: la mappa", d: "10 minuti sulla mappa con le foto: guarda un ramo, coprilo, ridillo",
        items: ["arte-mappa-html"] }
    ]
  },
  {
    id:      "piano-5",
    from:    "2026-12-05",
    subject: "storia",
    date:    "2026-12-05",
    title:   "📅 Il piano · sabato 5",
    what:    "Inglese e Sparta: due cose da 15 minuti",
    when:    "piano di sabato 5",
    steps: [
      { k: "1 · Inglese", d: "Word list di p. 146: scrivi le traduzioni sul libro, poi l'esercizio 1",
        items: ["en-wordlist-146"] },
      { k: "2 · Storia: Sparta, seconda parte", d: "La vita dello spartiate, chi governa (rhétra di Licurgo), le donne. Leggi anche i riquadri verdi del prof",
        items: ["sto7-sintesi-html"] }
    ]
  },
  {
    id:      "piano-6",
    from:    "2026-12-06",
    subject: "scienze motorie",
    date:    "2026-12-06",
    title:   "📅 Il piano · domenica 6",
    what:    "Scienze motorie, Sparta a voce, le regole della favola",
    when:    "piano di domenica 6",
    steps: [
      { k: "1 · Scienze motorie", d: "Prima lettura della scheda: assi, piani, atteggiamenti, posizioni, movimenti. Prova a fare i movimenti con il corpo",
        items: ["sm-scheda"] },
      { k: "2 · Storia (5 minuti)", d: "Le 3 domande di Sparta alla fine della sintesi, a voce, senza guardare",
        items: ["sto7-sintesi-html"] },
      { k: "3 · Antologia (10 minuti)", d: "Le regole della favola: leggi la sintesi e rispondi alle 3 domande a voce",
        items: ["ant-favola-regole"] }
    ]
  },
  {
    id:      "piano-7",
    from:    "2026-12-07",
    subject: "storia",
    date:    "2026-12-07",
    title:   "📅 Il piano · lunedì 7",
    what:    "Epica e Sparta con il tutor",
    when:    "piano di lunedì 7",
    steps: [
      { k: "1 · Epica", d: "Esercizi a p. 115, n. 10, 11 e 12",
        items: ["epica-contesa"] },
      { k: "2 · Storia con il tutor", d: "ChatGPT con la voce: «Interrogazione», pezzo 11 (Sparta)",
        items: ["sto7-tutor"] }
    ]
  },
  {
    id:      "piano-8",
    from:    "2026-12-08",
    subject: "fisica",
    date:    "2026-12-08",
    title:   "📅 Il piano · martedì 8",
    what:    "Epica, Sparta a voce, fisica",
    when:    "piano di martedì 8",
    steps: [
      { k: "1 · Epica", d: "Esercizi a p. 115, n. 13 e 14",
        items: ["epica-contesa"] },
      { k: "2 · Storia a voce", d: "Le 3 domande di Sparta alla fine della sintesi, senza guardare",
        items: ["sto7-sintesi-html"] },
      { k: "3 · Fisica (se c'è tempo)", d: "Esercizi di p. 73: n. 19, 20, 26, 29 (il 29 è a p. 74; sono per giovedì). Comincia dal 26",
        items: ["fis-es-p73-pdf", "fis-es-p73"] }
    ]
  },
  {
    id:      "piano-9",
    from:    "2026-12-09",
    subject: "storia",
    date:    "2026-12-09",
    title:   "📅 Il piano · mercoledì 9",
    what:    "Per giovedì 10: Atene, verbi, scienze motorie",
    when:    "piano di mercoledì 9",
    steps: [
      { k: "Mattina", d: "5 minuti: ripassa Sparta prima di uscire",
        items: ["sto7-sintesi-html"] },
      { k: "1 · Storia: Atene fino a Solone", d: "pp. 191-195: leggi la seconda parte della sintesi",
        items: ["sto7-sintesi-html"] },
      { k: "2 · Grammatica", d: "p. 192 del libro di geostoria, paragrafo «I meteci»: sottolinea i verbi e analizzali (infinito, modo, tempo, persona, numero, transitivo o intransitivo, verbi di servizio)",
        items: ["gram-meteci"] },
      { k: "3 · Scienze motorie", d: "Ripassa la scheda e rispondi alle 3 domande finali: domani c'è la verifica",
        items: ["sm-scheda"] },
      { k: "4 · Fisica", d: "Gli esercizi di p. 73-74 (n. 19, 20, 26, 29), se martedì non li hai finiti",
        items: ["fis-es-p73-pdf", "fis-es-p73"] }
    ]
  },
  {
    id:      "inf-conversioni-14",
    from:    "2026-12-11",
    subject: "informatica",
    date:    "2026-12-14",
    title:   "💻 Esercizi sulle conversioni da consegnare",
    what:    "Scheda conversioni binario ↔ decimale: Serie A e Serie B, su foglio protocollo, con tutti i passaggi e la prova",
    when:    "lunedì 14 dicembre",
    steps: [
      { k: "Sabato 12", d: "Prima la scheda guidata. Poi la Serie A (6 esercizi) su foglio protocollo, con le tabelle e la prova",
        items: ["inf-binario"] },
      { k: "Domenica 13", d: "Serie B, esercizi 6-10 (da decimale a binario, il metodo più facile). Poi gli esercizi 1-5. Tieni davanti la tabella delle potenze di 2 fino a 8192",
        items: ["inf-binario"] }
    ]
  },
  {
    id:      "geo-compito-16",
    from:    "2026-12-11",
    subject: "matematica",
    date:    "2026-12-16",
    title:   "📐 Compito in classe di geometria",
    what:    "Angoli, gradi (con primi e secondi), assiomi e triangoli da riconoscere",
    when:    "mercoledì 16 dicembre, ore 10-11",
    steps: [
      { k: "Sabato 12", d: "Prima la scheda «Come si fa una dimostrazione». Poi il triangolo isoscele: il teorema, e la dimostrazione a voce senza guardare",
        items: ["geo-dimostrazione", "geo-isoscele", "geo-isoscele-pdf"] },
      { k: "Domenica 13", d: "Criteri di congruenza: di' a voce i due enunciati. Poi rifai da solo uno dei problemi già svolti (3, 6, 7 o 8), con ipotesi, tesi e conclusione",
        items: ["cri-1", "pdf-2"], tests: ["criteri-2"] },
      { k: "Lunedì 14", d: "Dal fascicolo, una parte alla volta con una pausa in mezzo. Parte 1: angoli. Parte 2: triangoli. Parte 3: gradi, le conversioni. Parte 4: assiomi da 1 a 5 a voce",
        items: ["geo-tutto-pdf", "geo-angoli-tri", "mat-12", "html-1"], tests: ["assiomi-completa-1", "gradi-1"] },
      { k: "Martedì 15", d: "Dal fascicolo. Parte 5: gradi, le operazioni. Parte 6: assiomi da 6 a 10. Parte 7: i due criteri e le domande a voce. Alla fine, dopo una pausa, la simulazione della verifica: sul foglio o qui nell'app",
        items: ["geo-tutto-pdf", "geo-simulazione-pdf", "html-1", "pdf-2"], tests: ["assiomi-completa-2", "geometria-simulazione", "assiomi-g1"] }
    ]
  },
  {
    id:      "fis-verifica-17",
    from:    "2026-12-10",
    subject: "fisica",
    date:    "2026-12-17",
    title:   "Fisica: verifica scritta",
    what:    "Misure di una grandezza fisica e incertezza di misura (cap. 2 fino a p. 59)",
    when:    "giovedì 17 dicembre",
    steps: [
      { k: "Venerdì 11", d: "Slide da 1 a metà: strumenti, portata, sensibilità, errori. Poi le domande ✋",
        items: ["fis-slide-m1", "fis-pdf-m1"] },
      { k: "Sabato 12", d: "Valore medio ed errore assoluto. Rifai l'esercizio 26 senza aiuti",
        items: ["fis-html-m1", "fis-es-p73"] },
      { k: "Lunedì 14", d: "Cifre significative e come si scrive una misura. Rifai il 20",
        items: ["fis-html-m1", "fis-es-p73"] },
      { k: "Martedì 15", d: "Incertezza relativa e percentuale. Rifai il 29 e il 19",
        items: ["fis-html-m1", "fis-es-p73"] },
      { k: "Mercoledì 16", d: "Con il tutor: fatti interrogare su tutto il capitolo e guarda il voto",
        items: ["fis-interr-m1"] }
    ]
  },
  {
    id:      "fis-cap2",
    subject: "fisica",
    date:    "2026-12-03",
    title:   "Fisica: capitolo 2",
    what:    "La misura di una grandezza: studiare fino a p. 59; esercizi p. 73 n. 19, 20, 26, 29",
    when:    "per giovedì 3 dicembre",
    steps: [
      { k: "1 · Scorri le slide", d: "Una idea alla volta, con la domanda ✋",
        items: ["fis-slide-m1"] },
      { k: "2 · Con il tutor", d: "Studia con lui un pezzo alla volta, oppure fatti interrogare",
        items: ["fis-interr-m1"] },
      { k: "Sul libro", d: "Esercizi di p. 73: n. 19, 20, 26 e 29." }
    ]
  },
  {
    id:      "ita-nomi",
    subject: "italiano",
    date:    "2026-12-03",
    title:   "Grammatica: nomi concreti e astratti",
    what:    "La grammatica bella A, § 2.2, pp. 241-243; esercizi p. 243 n. 9, 10, 11 e 13",
    when:    "per giovedì 3 dicembre",
    steps: [
      { k: "1 · La scheda", d: "La regola del libro in 8 schermate, poi i suggerimenti per gli esercizi",
        items: ["gram-nomi-ca"] },
      { k: "Sul libro", d: "Esercizi di p. 243: n. 9, 10, 11 e 13." }
    ]
  },
  {
    id:      "sci-chimica",
    subject: "scienze",
    date:    "2026-12-01",
    title:   "Interrogazione di chimica",
    what:    "Separazione, trasformazioni fisiche e chimiche, teorie della materia",
    when:    "iniziata venerdì 20 novembre; martedì 24 «ripassare per l'interrogazione»",
    steps: [
      { k: "1 · La mappa", d: "Il video di 45 secondi e la sintesi a piccoli passi letta tutta di seguito",
        items: ["chim-v1", "chim-pdf-1", "chim-html"] },
      { k: "2 · Studia", d: "Il programma completo, un blocco alla volta, con la domanda ✋ alla fine di ogni blocco",
        items: ["chim-pdf-2"] },
      { k: "3 · Ripassa a slide", d: "Quattro lezioni, una per argomento",
        items: ["chim-l1", "chim-l2", "chim-l3", "chim-l4"] },
      { k: "4 · Verificati", d: "Un test per parte, i problemi, poi la prova mista con domande sempre nuove",
        tests: ["chim-fisiche", "chim-chimiche", "chim-problemi", "chim-verifica", "materia-cap2-problemi"] },
      { k: "5 · Con il tutor", d: "Studia con lui un pezzo alla volta, dall'inizio alla fine; poi fatti interrogare. Rifallo nei giorni prima: ti dice che cosa è migliorato",
        items: ["chim-interr"] },
      { k: "Sul libro", d: "Ripassa p. 40-63 e studia p. 76-88; esercizi p. 99 n. 24 e 25, copiando i testi." }
    ]
  },
  {
    id:      "mat-criteri",
    subject: "matematica",
    title:   "Interrogazione di geometria",
    what:    "Assiomi e criteri di congruenza",
    when:    "venerdì 13 novembre, ore 10",
    date:    "2026-11-13",
    steps: [
      { k: "1 · Capisci",   d: "Le spiegazioni con i disegni e le animazioni",
        items: ["cri-1", "cri-4", "ass-1", "ass-4"] },
      { k: "2 · Studia",    d: "Un assioma per schermata, poi le carte da girare e ChatGPT che ti interroga",
        items: ["html-1", "pdf-2"] },
      { k: "3 · Verificati", d: "Fai gli esercizi finché arrivi sopra l'80%",
        tests: ["assiomi-g1-enunciati", "assiomi-g1", "criteri-1", "criteri-2", "criteri-3", "bma-1"] }
    ]
  },
  {
    id:      "en-grammar",
    subject: "inglese",
    title:   "Grammar test",
    what:    "To be, have got, possessive 's, there is/are, articles, possessive pronouns, can, this/that/these/those",
    when:    "venerdì 27 novembre, ore 11",
    date:    "2026-11-27",
    steps: [
      { k: "1 · Le regole", d: "Una scheda per argomento: leggila, poi ripetila a voce senza guardare",
        items: ["en-gt-1", "en-gt-2"] },
      { k: "2 · Il quiz rossonero", d: "Come la verifica: scelta multipla, completa le frasi, riordina le parole con il verbo giusto",
        items: ["en-gt-3", "en-gt-4"] },
      { k: "Compiti (dal registro)", d: "Studiare le regole di p. 136 e fare tutti gli esercizi delle pp. 142-143." }
    ]
  },
  {
    id:      "en-verifica",
    subject: "inglese",
    title:   "Reading comprehension test",
    what:    "Test di comprensione del testo",
    when:    "venerdì 13 novembre, ore 11",
    date:    "2026-11-13",
    steps: [
      { k: "1 · Allenati a leggere", d: "Tre testi brevi: leggi, poi rispondi. Con il tasto 📄 riapri il testo",
        tests: ["en-read-1", "en-read-2", "en-read-3"] },
      { k: "2 · Ripassa la grammatica", d: "Le lezioni a slide: aiutano a capire i testi",
        items: ["en-l1", "en-l2", "en-l3", "en-l4"] },
      { k: "3 · Esercitati", d: "Un test per argomento, poi la verifica mista con domande sempre nuove",
        tests: ["en-be-have", "en-plurali", "en-possessivi", "en-present-simple", "en-avverbi", "en-continuous", "en-verifica"] },
      { k: "4 · Sul foglio", d: "Le schede da stampare e le soluzioni per correggerle",
        items: ["en-pdf-1", "en-pdf-2"] },
      { k: "Se servono: gli argomenti delle mappe", d: "Quantità, passato, futuro, comparativi, modali, present perfect, passivo",
        items: ["en-l5", "en-l6", "en-l7", "en-l8", "en-l9", "en-l10", "en-l11"] }
    ]
  },
  {
    id:      "ita-antologia",
    subject: "italiano",
    title:   "Interrogazione di antologia",
    what:    "Il testo narrativo",
    when:    "mercoledì 18 novembre",
    date:    "2026-11-18",
    steps: [
      { k: "1 · Leggi la sintesi", d: "La sintesi e il riassunto, anche nella versione spiegata semplice",
        items: ["ant-pdf-3", "ant-pdf-4", "ant-pdf-2", "ant-pdf-1"] },
      { k: "2 · Studia a slide", d: "Un argomento per lezione, con le definizioni del libro",
        items: ["ant-l0", "ant-l1", "ant-l2", "ant-l3", "ant-l4", "ant-l5", "ant-l6"] },
      { k: "3 · Verificati", d: "Un test per argomento, poi la prova mista con domande sempre nuove",
        tests: ["ant-modello", "ant-sequenze", "ant-spazio-personaggi", "ant-voce", "ant-parole", "ant-stili", "ant-verifica"] },
      { k: "Sul libro", d: "Ripassa i brani assegnati (p. 61, 69, 84, 96, 113) e gli esercizi di p. 12, 31, 72 e 118. In classe: «Una barca nel bosco» e «Il viaggiatore dalla voce profonda». Per lo stesso giorno, epica p. 95-96." }
    ]
  },
  {
    id:      "ita-verbi",
    subject: "italiano",
    title:   "Verifica di grammatica",
    what:    "I verbi",
    when:    "mercoledì 25 novembre, ore 8",
    date:    "2026-11-25",
    steps: [
      { k: "0 · Lo schema", d: "Tutto quello da sapere in 2 pagine: da qui si parte",
        items: ["gram-html-0", "gram-pdf-0", "gram-pdf-5"] },
      { k: "1 · Le tabelle", d: "Tutti i modi e i tempi di essere, avere e mangiare; i complementi con la loro domanda",
        items: ["gram-html-1", "gram-pdf-1", "gram-pdf-3", "gram-html-2", "gram-pdf-2"] },
      { k: "2 · Ridillo a voce", d: "ChatGPT ti chiede i tempi e li ridici corretti; alla fine la prova con il voto",
        items: ["gram-gpt-2", "gram-gpt-1"] },
      { k: "3 · Le altre cose da sapere", d: "Transitivi e intransitivi, la forma del verbo, impersonali e copulativi, i verbi di servizio, l'analisi del verbo: dal libro",
        items: ["gram-html-3", "gram-pdf-4"] },
      { k: "Da studiare (dal registro)", d: "Libro di grammatica: p. 141-143 (le forme del verbo) e p. 175-176. Nessun materiale della prof sul registro. Le schede sono controllate sulle foto del libro, pp. 140-235." },
      { k: "Lezioni sul verbo", d: "Modo e tempo; indicativo e congiuntivo; condizionale e imperativo; modi indefiniti e gerundio; transitivi e intransitivi; la forma del verbo; impersonali, copulativi e predicativi; ausiliari, servili, fraseologici, causativi; analisi dei verbi; riepilogo (12 novembre)." },
      { k: "Esercizi già assegnati", d: "p. 144, 146, 158, 162, 164, 174, 177, 180, 187, 189, 195, 203, 207 e 210 (questi per martedì 17)." }
    ]
  },
  {
    id:      "sto-geo",
    subject: "storia",
    date:    "2026-12-01",   // nascosta: tolta dalla home il 02/12 su richiesta
    title:   "Verifica di geostoria",
    what:    "Egizi, Ebrei, Fenici, demografia",
    when:    "da recuperare: data da fissare",
    steps: [
      { k: "1 · Fai la verifica", d: "Ogni volta domande nuove, con 4 domande aperte alla fine come nel compito",
        tests: ["geostoria-unico"] },
      { k: "2 · Se sbagli, ripassa", d: "Presentazione, mappe e domande aperte con la traccia",
        items: ["sto-pdf-1", "sto-pdf-2", "sto-pdf-4"] }
    ]
  }
];
