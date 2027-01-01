// ============================================================
//  data/ripasso.js  —  video della sezione Ripasso
//  topic = argomento sotto cui il video compare in elenco
//  test = il quiz proposto a fine video (facoltativo)
// ============================================================
window.REVIEW = [
  {
    "subject": "scienze",
    "icon": "🧪",
    "color": "#0891b2",
    "items": [
      { "id": "map-chim-spiega", "sez": "mappa", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=green", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "chim-spiega", "sez": "leggi", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=green&sp=1", "pages": "Comincia da qui: 7 video brevi con i disegni, e lo stesso testo da leggere" },
      { "id": "chim-studia", "sez": "leggi", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=green", "pages": "Una parte al giorno, circa 10 minuti. Le domande tornano nei giorni dopo" },
      { "id": "chim-test", "sez": "es", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=green", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "chim-riass", "sez": "leggi", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "📖 Il riassunto e lo schema, con l’Agenda 2030 (2 fogli)", "pdf": "stampa/green-riassunto-schema.pdf", "pdfPages": 4, "pages": "Leggi una parte alla volta, nel giorno scritto accanto. Stampa fronte-retro" },
      { "id": "chim-appunti", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "✍️ I tuoi appunti: il foglio, le domande, il confronto", "html": "ripasso/appunti-green.html", "pages": "Dopo aver studiato le parti: prima il tuo foglio, poi gli appunti disegnati" },
      { "id": "chim-disegni-pdf", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "🖨️ Appunti disegnati, da stampare (2 pagine)", "pdf": "stampa/green-appunti-disegnati.pdf", "pdfPages": 2, "pages": "Da guardare dopo aver fatto il tuo foglio" },
      { "id": "appunti-bene-pdf", "topic": "Educazione civica · Green Chemistry (test di venerdì 8 gennaio)", "title": "🖨️ Appunti fatti bene: la scheda (1 pagina)", "pdf": "stampa/appunti-fatti-bene.pdf", "pdfPages": 1, "pages": "Sei passi e cinque controlli: va bene per tutte le materie" },
      { "id": "chim-v1", "topic": "Chimica · interrogazione", "title": "Ripasso lampo (video, 45 secondi)", "file": "video/scienze/chimica-ripasso-lampo.mp4", "dur": 44, "pages": "Tutto in 45 secondi", "test": "chim-verifica" },
      { "id": "chim-esempi", "topic": "Chimica · interrogazione", "title": "🎤 Il tutor con gli esempi: studio, ripasso veloce o interrogazione (ChatGPT con la voce)", "html": "ripasso/chimica-esempi-tutor.html", "pages": "Ogni idea parte da un esempio del libro: acqua di mare, ruggine, ghiaccio secco, pentola a pressione" },
      { "id": "chim-interr", "topic": "Chimica · interrogazione", "title": "🎤 Il tutor: studiamo insieme o interrogazione (ChatGPT con la voce)", "html": "ripasso/chimica-interrogazione.html", "pages": "Solo il tuo libro: un pezzo alla volta, oppure domande come all'orale" },
      { "id": "chim-mappa-html", "topic": "Chimica · interrogazione", "title": "🗺️ La mappa: tutto il programma a colpo d'occhio", "html": "ripasso/chimica-mappa.html", "pages": "Un concetto al centro, i rami intorno, un esempio del libro per ramo" },
      { "id": "chim-mappa-pdf", "topic": "Chimica · interrogazione", "title": "🗺️ La mappa da stampare (3 pagine, in orizzontale)", "pdf": "stampa/chimica-mappa.pdf", "pdfPages": 3, "pages": "Cap. 2, cap. 3 e le slide del prof: un foglio ciascuno" },
      { "id": "chim-mappa-disegnata", "topic": "Chimica · interrogazione", "title": "🎨 La mappa disegnata (2 pagine, con le figure)", "pdf": "stampa/chimica-mappa-disegnata.pdf", "pdfPages": 2, "pages": "Trasformazioni fisiche su un foglio, chimiche sull'altro: ogni ramo ha il suo disegno" },
      { "id": "chim-html", "topic": "Chimica · interrogazione", "title": "Slide da scorrere (telefono e PC)", "html": "ripasso/chimica-slide.html", "pages": "14 slide grandi, una idea alla volta" },
      { "id": "chim-pdf-1", "topic": "Chimica · interrogazione", "title": "Chimica a piccoli passi + scheda esercizi (14 pagine)", "pdf": "stampa/chimica-sintesi-esercizi.pdf", "pdfPages": 14, "pages": "Blocchi brevi con le definizioni del libro, poi la scheda da compilare e le soluzioni" },
      { "id": "chim-pdf-2", "topic": "Chimica · interrogazione", "title": "Da studiare: tutto il programma (16 pagine)", "pdf": "stampa/chimica-studio-completo.pdf", "pdfPages": 16, "pages": "Tutto il libro, con le definizioni parola per parola" },
      { "id": "chim-l1", "topic": "Chimica · interrogazione", "title": "Stati fisici, sostanze pure e miscele", "lesson": "chim-materia", "pages": "pp. 40-54", "test": "chim-fisiche" },
      { "id": "chim-l2", "topic": "Chimica · interrogazione", "title": "Passaggi di stato e metodi di separazione", "lesson": "chim-separazione", "pages": "pp. 55-63", "test": "chim-fisiche" },
      { "id": "chim-l3", "topic": "Chimica · interrogazione", "title": "Elementi, composti e teoria atomica", "lesson": "chim-atomi", "pages": "pp. 76-84", "test": "chim-chimiche" },
      { "id": "chim-l4", "topic": "Chimica · interrogazione", "title": "Le leggi di Lavoisier, Proust e Dalton", "lesson": "chim-leggi", "pages": "pp. 85-88, 99", "test": "chim-problemi" }
    ]
  },
  {
    "subject": "italiano",
    "icon": "✍️",
    "color": "#d97706",
    "items": [
      { "id": "map-verbi-test", "sez": "mappa", "topic": "Grammatica · verbi e analisi logica", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=grammatica", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "verbi-test", "sez": "es", "topic": "Grammatica · verbi e analisi logica", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=grammatica", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "ita-nomi-spiega", "sez": "leggi", "topic": "Grammatica · come sono formati i nomi", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=nomi&sp=1", "pages": "Comincia da qui: 6 video brevi con i disegni, e lo stesso testo da leggere. Libro pp. 247-255" },
      { "id": "ita-nomi-studia", "sez": "leggi", "topic": "Grammatica · come sono formati i nomi", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=nomi", "pages": "6 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "ita-nomi-test", "sez": "es", "topic": "Grammatica · come sono formati i nomi", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=nomi", "pages": "Disegni, parole che mancano, frasi da unire, risposte da scegliere" },
      { "id": "ita-nomi-mappa", "sez": "mappa", "topic": "Grammatica · come sono formati i nomi", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=nomi", "pages": "Tutto l’argomento in una mappa di 6 parti" },
      { "id": "ita-libro", "sez": "es", "topic": "Grammatica · come sono formati i nomi", "title": "📘 Esercizi di p. 249, 252 e 255: prima qui, poi sul quaderno", "html": "ripasso/scrivi.html#a=italianolibro", "pages": "Prima la regola, poi un esercizio simile a quello del libro, un passo alla volta. Poi fai quello del libro sul quaderno" },
      { "id": "map-nomi-test", "sez": "mappa", "topic": "Grammatica · nomi concreti e astratti (per giovedì 3 dicembre)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=grammatica&p=5", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "nomi-test", "sez": "es", "topic": "Grammatica · nomi concreti e astratti (per giovedì 3 dicembre)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=grammatica&p=5", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "map-favola-test", "sez": "mappa", "topic": "Antologia · la favola (per mercoledì 9 dicembre)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=favola", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "favola-test", "sez": "es", "topic": "Antologia · la favola (per mercoledì 9 dicembre)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=favola", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "gram-meteci", "topic": "Grammatica · analisi del verbo (per giovedì 10 dicembre)", "title": "✏️ I verbi dei «Meteci» (geostoria p. 192): la scheda", "html": "ripasso/grammatica-verbi-meteci.html", "pages": "I cinque passi dell'analisi, il paragrafo in 4 pezzi, un suggerimento per i verbi difficili" },
      { "id": "map-epica-spiega", "sez": "mappa", "topic": "Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=epica", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "epica-spiega", "sez": "leggi", "topic": "Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=epica&sp=1", "pages": "Comincia da qui: 8 video brevi con i disegni e le foto, e lo stesso testo da leggere" },
      { "id": "epica-studia", "sez": "leggi", "topic": "Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=epica", "pages": "Omero, la guerra di Troia, l’Iliade: 8 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "epica-test", "sez": "es", "topic": "Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=epica", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "epica-contesa", "topic": "Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)", "title": "⚔️ Achille contro Agamennone: la scheda per gli esercizi 10-14", "html": "ripasso/epica-contesa-achille.html", "pages": "Tutti i sogni del mondo – Epica, pp. 108-115: che cosa succede, chi è chi, potere e valore, un suggerimento per ogni esercizio" },
      { "id": "epica-contesa-pdf", "topic": "Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)", "title": "🖨️ Il ripasso da stampare (2 pagine)", "pdf": "stampa/epica-contesa-ripasso.pdf", "pdfPages": 2, "pages": "La storia, i personaggi, le chiavi di lettura, epiteti e patronimici. Gli esercizi si fanno sul libro" },
      { "id": "ant-favola-regole", "topic": "Antologia · la favola (per mercoledì 9 dicembre)", "title": "📄 Le regole della favola: la sintesi", "html": "ripasso/antologia-favola-regole.html", "pages": "pp. 133-136: che cos'è, le 4 caratteristiche di Fedro, gli autori, il messaggio del topo" },
      { "id": "ant-favola-regole-pdf", "topic": "Antologia · la favola (per mercoledì 9 dicembre)", "title": "🖨️ Le regole della favola da stampare (2 pagine)", "pdf": "stampa/antologia-favola-regole.pdf", "pdfPages": 2, "pages": "Fronte e retro" },
      { "id": "ant-favola", "topic": "Antologia · la favola (per mercoledì 9 dicembre)", "title": "📖 La favola e «Il topo di campagna e il topo di città»", "html": "ripasso/antologia-favola-topo.html", "pages": "Tutti i sogni del mondo, pp. 133-136: la regola, gli autori, il messaggio, un suggerimento per ogni esercizio" },
      { "id": "gram-nomi-ca", "sez": "leggi", "topic": "Grammatica · nomi concreti e astratti (per giovedì 3 dicembre)", "title": "✏️ Nomi concreti e astratti: la scheda (telefono)", "html": "ripasso/nomi-concreti-astratti.html", "pages": "La grammatica bella A, § 2.2, pp. 241-243: la regola, gli esempi del libro, i suggerimenti per gli esercizi" },
      { "id": "gram-html-1", "topic": "Grammatica · verbi e analisi logica", "title": "Verbi: tutti i modi e i tempi (essere, avere, mangiare)", "html": "ripasso/verbi-modi-tempi.html", "pages": "Pagina da telefono" },
      { "id": "gram-pdf-1", "topic": "Grammatica · verbi e analisi logica", "title": "Verbi da stampare (6 pagine)", "pdf": "stampa/verbi-essere-avere-mangiare.pdf", "pdfPages": 6, "pages": "Un modo per pagina" },
      { "id": "gram-pdf-3", "topic": "Grammatica · verbi e analisi logica", "title": "Verbi da stampare in orizzontale: una pagina per verbo (3 pagine)", "pdf": "stampa/verbi-una-pagina-per-verbo.pdf", "pdfPages": 3, "pages": "Essere, avere, mangiare: tutti i modi e i tempi su un foglio" },
      { "id": "gram-html-0", "topic": "Grammatica · verbi e analisi logica", "title": "⭐ Lo schema per la verifica (tutto in 2 pagine)", "html": "ripasso/verbi-schema.html", "pages": "Che cosa fare, modi e tempi, tutti gli altri argomenti, l'analisi del verbo" },
      { "id": "gram-pdf-0", "topic": "Grammatica · verbi e analisi logica", "title": "⭐ Lo schema per la verifica: da stampare (2 pagine)", "pdf": "stampa/verbi-schema-2-pagine.pdf", "pdfPages": 2, "pages": "Fronte e retro di un foglio A4" },
      { "id": "gram-pdf-5", "topic": "Grammatica · verbi e analisi logica", "title": "Verbi: tabelle e teoria insieme, da stampare (12 pagine)", "pdf": "stampa/verbi-tabelle-e-teoria.pdf", "pdfPages": 12, "pages": "Come è fatto un verbo, i modi con le tabelle, poi tutta la teoria" },
      { "id": "gram-html-3", "topic": "Grammatica · verbi e analisi logica", "title": "Verbi: le altre cose da sapere (dal libro)", "html": "ripasso/verbi-teoria.html", "pages": "Transitivi, forma, impersonali, copulativi, servili; analisi del verbo" },
      { "id": "gram-pdf-4", "topic": "Grammatica · verbi e analisi logica", "title": "Verbi, le altre cose da sapere: da stampare (6 pagine)", "pdf": "stampa/verbi-teoria-libro.pdf", "pdfPages": 6, "pages": "Una pagina per argomento, con le pagine del libro" },
      { "id": "gram-gpt-2", "topic": "Grammatica · verbi e analisi logica", "title": "🎤 Il tutor sui verbi: studiamo insieme o interrogazione (ChatGPT con la voce)", "html": "ripasso/verbi-tutor.html", "pages": "Tutto lo schema: modi e tempi, tipi di verbo, forma, verbi di servizio, analisi" },
      { "id": "gram-gpt-1", "topic": "Grammatica · verbi e analisi logica", "title": "🗣️ Verbi a voce con ChatGPT", "html": "ripasso/verbi-a-voce.html", "pages": "Ridire i tempi, riconoscerli, prova finale con il voto" },
      { "id": "gram-html-2", "topic": "Grammatica · verbi e analisi logica", "title": "I complementi e le loro domande", "html": "ripasso/complementi.html", "pages": "Pagina da telefono" },
      { "id": "gram-pdf-2", "topic": "Grammatica · verbi e analisi logica", "title": "Complementi da stampare (3 pagine)", "pdf": "stampa/complementi-analisi-logica.pdf", "pdfPages": 3, "pages": "Domanda ed esempio per ogni complemento" },
      { "id": "map-ant", "sez": "mappa", "topic": "Antologia · il testo narrativo", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=narrativo", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      {
        "id": "ant-pdf-3",
        "topic": "Antologia · il testo narrativo",
        "title": "Sintesi spiegata semplice (2 pagine)",
        "pdf": "stampa/antologia-semplice.pdf",
        "pdfPages": 2,
        "pages": "La sintesi con parole più semplici ed esempi"
      },
      {
        "id": "ant-pdf-4",
        "topic": "Antologia · il testo narrativo",
        "title": "Riassunto spiegato semplice (8 pagine)",
        "pdf": "stampa/antologia-riassunto-semplice.pdf",
        "pdfPages": 8,
        "pages": "Tutto il riassunto con parole più semplici"
      },
      {
        "id": "ant-pdf-2",
        "topic": "Antologia · il testo narrativo",
        "title": "Sintesi in 2 pagine",
        "pdf": "stampa/antologia-sintesi.pdf",
        "pdfPages": 2,
        "pages": "Tutto l'essenziale, schematizzato"
      },
      {
        "id": "ant-pdf-1",
        "topic": "Antologia · il testo narrativo",
        "title": "Riassunto completo (da stampare)",
        "pdf": "stampa/antologia-riassunto.pdf",
        "pdfPages": 7,
        "pages": "Tutte le pagine assegnate, con schemi e tabelle"
      },
      {
        "id": "ant-l0",
        "topic": "Antologia · il testo narrativo",
        "title": "Ripasso spiegato semplice (tutti gli argomenti)",
        "lesson": "ant-semplice",
        "pages": "pp. 4-104",
        "test": "ant-verifica"
      },
      {
        "id": "ant-l1",
        "topic": "Antologia · il testo narrativo",
        "title": "Il modello narrativo",
        "lesson": "ant-modello",
        "pages": "pp. 4-9 · 5 momenti, fabula e intreccio",
        "test": "ant-modello"
      },
      {
        "id": "ant-l2",
        "topic": "Antologia · il testo narrativo",
        "title": "Le sequenze e la durata",
        "lesson": "ant-sequenze",
        "pages": "pp. 22-27 e 37",
        "test": "ant-sequenze"
      },
      {
        "id": "ant-l3",
        "topic": "Antologia · il testo narrativo",
        "title": "Lo spazio e i personaggi",
        "lesson": "ant-spazio-personaggi",
        "pages": "pp. 50-51 e 58-60",
        "test": "ant-spazio-personaggi"
      },
      {
        "id": "ant-l4",
        "topic": "Antologia · il testo narrativo",
        "title": "Voce narrante e focalizzazione",
        "lesson": "ant-voce",
        "pages": "pp. 74-77 e 80-82",
        "test": "ant-voce"
      },
      {
        "id": "ant-l5",
        "topic": "Antologia · il testo narrativo",
        "title": "Pensieri e parole dei personaggi",
        "lesson": "ant-parole",
        "pages": "pp. 90-93",
        "test": "ant-parole"
      },
      {
        "id": "ant-l6",
        "topic": "Antologia · il testo narrativo",
        "title": "Gli stili narrativi",
        "lesson": "ant-stili",
        "pages": "pp. 100-104",
        "test": "ant-stili"
      }
    ]
  },
  {
    "subject": "storia",
    "icon": "🏛️",
    "color": "#dc2626",
    "items": [
      { "id": "map-sto-spiega", "sez": "mappa", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=storia", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "sto-spiega", "sez": "leggi", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=storia&sp=1", "pages": "Comincia da qui: 6 video brevi con i disegni, e lo stesso testo da leggere" },
      { "id": "sto-studia", "sez": "leggi", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=storia", "pages": "6 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "sto-test", "sez": "es", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=storia", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "sto-pers-riass", "sez": "leggi", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "📖 Il riassunto e lo schema (2 fogli)", "pdf": "stampa/persiane-riassunto-schema.pdf", "pdfPages": 4, "pages": "Per rileggere tutto sul foglio. Stampa fronte-retro" },
      { "id": "sto-pers-app", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "✍️ I tuoi appunti: il foglio, le domande, il confronto", "html": "ripasso/appunti-guerre-persiane.html", "pages": "Dopo aver studiato le parti: prima il tuo foglio, poi gli appunti disegnati" },
      { "id": "sto-pers-dis-pdf", "topic": "Le guerre persiane (per giovedì 7 gennaio)", "title": "🖨️ Appunti disegnati, da stampare (2 pagine)", "pdf": "stampa/persiane-appunti-disegnati.pdf", "pdfPages": 2, "pages": "Da guardare dopo aver fatto il tuo foglio" },
      { "id": "map-sparta-spiega", "sez": "mappa", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=sparta", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "sparta-spiega", "sez": "leggi", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=sparta&sp=1", "pages": "Comincia da qui: 6 video brevi con i disegni e le foto, e lo stesso testo da leggere" },
      { "id": "sparta-studia", "sez": "leggi", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=sparta", "pages": "Sparta, Atene fino a Solone e il confronto, slide e libro pp. 184-195: 6 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "sparta-test", "sez": "es", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=sparta", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "sto7-sintesi-html", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "📄 Sparta e Atene fino a Solone: la sintesi (telefono e PC)", "html": "ripasso/storia-cap7-sintesi.html", "pages": "pp. 184-195 e le slide del prof: tre gruppi sociali, rhétra di Licurgo, arconti, Dracone, Solone, confronto" },
      { "id": "sto7-sintesi-pdf", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "📄 La sintesi da stampare (5 pagine)", "pdf": "stampa/storia-cap7-sintesi.pdf", "pdfPages": 5, "pages": "Con 3 domande a voce per ogni parte" },
      { "id": "sto7-tutor", "topic": "Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)", "title": "🎤 Il tutor (ChatGPT con la voce): pezzi 11 e 12", "html": "ripasso/storia-interrogazione.html", "pages": "Stesso tutor di storia: scegli Sparta o Atene" },
      { "id": "map-poleis-spiega", "sez": "mappa", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=poleis", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "poleis-spiega", "sez": "leggi", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=poleis&sp=1", "pages": "Comincia da qui: 8 video brevi con i disegni e le foto, e lo stesso testo da leggere" },
      { "id": "poleis-studia", "sez": "leggi", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=poleis", "pages": "Da Creta alle colonie, slide e libro pp. 132-177: 8 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "poleis-test", "sez": "es", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=poleis", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "sto-interr-5", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "🎤 Il tutor: studiamo insieme o interrogazione (ChatGPT con la voce)", "html": "ripasso/storia-interrogazione.html", "pages": "Solo il libro e le slide del prof: un pezzo alla volta, oppure domande come all'orale" },
      { "id": "sto-tutor-fs", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "🎤 Fisica e storia: prima il ripasso, poi l'interrogazione (ChatGPT con la voce)", "html": "ripasso/fisica-storia-tutor.html", "pages": "Scegli la materia: ripasso pezzo per pezzo, poi 8 domande con il voto" },
      { "id": "sto-slide-5", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "Slide da scorrere (telefono e PC)", "html": "ripasso/storia-slide.html", "pages": "33 slide grandi, una idea alla volta, pp. 132-177" },
      { "id": "sto-sintesi-html", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "📄 La sintesi: tutto in breve (telefono e PC)", "html": "ripasso/storia-sintesi.html", "pages": "Linea del tempo, 6 parti, 3 domande a voce per ognuna" },
      { "id": "sto-sintesi-pdf", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "📄 La sintesi da stampare (8 pagine)", "pdf": "stampa/storia-cap5-6-sintesi.pdf", "pdfPages": 8, "pages": "Solo libro e slide del prof, con le differenze segnalate" },
      { "id": "sto-html-5", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "Lo schema: slide del prof e libro, un blocco alla volta", "html": "ripasso/storia-cap5-6.html", "pages": "pp. 130-149 e 156-177, con le domande ✋ e il ripasso a voce" },
      { "id": "sto-pdf-5", "topic": "Cap. 5-6 · Minoici, Micenei e Grecia delle poleis", "title": "Lo schema da stampare (11 pagine)", "pdf": "stampa/storia-cap5-6-schema.pdf", "pdfPages": 11, "pages": "pp. 130-149 e 156-177" },
      {
        "id": "sto-pdf-1",
        "topic": "Verifica di geostoria · Egizi, Ebrei, Fenici, demografia",
        "title": "Presentazione di ripasso (da sfogliare)",
        "pdf": "stampa/geostoria-ripasso-presentazione.pdf",
        "pdfPages": 32,
        "pages": "Libro pp. 64–77, 84–97, 110–123"
      },
      {
        "id": "sto-pdf-2",
        "topic": "Verifica di geostoria · Egizi, Ebrei, Fenici, demografia",
        "title": "Indice e mappe da stampare",
        "pdf": "stampa/geostoria-mappe-da-stampare.pdf",
        "pdfPages": 5,
        "pages": "Una mappa per argomento"
      },
      {
        "id": "sto-pdf-3",
        "topic": "Verifica di geostoria · Egizi, Ebrei, Fenici, demografia",
        "title": "Box di ripasso da ritagliare",
        "pdf": "stampa/geostoria-box-da-ritagliare.pdf",
        "pdfPages": 4,
        "pages": "32 box: concetti, date, parole"
      },
      {
        "id": "sto-pdf-4",
        "topic": "Verifica di geostoria · Egizi, Ebrei, Fenici, demografia",
        "title": "Domande aperte con la traccia (verifica scritta)",
        "pdf": "stampa/geostoria-domande-aperte-traccia.pdf",
        "pdfPages": 3,
        "pages": "17 domande, metodo e tracce"
      }
    ]
  },
  {
    "subject": "fisica",
    "icon": "🧲",
    "color": "#ea580c",
    "items": [
      { "id": "map-fis-scrivi", "sez": "mappa", "topic": "Cap. 2 · La misura di una grandezza", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=fisica", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "fis-scrivi", "sez": "es", "topic": "Cap. 2 · La misura di una grandezza", "title": "✍️ Esercizi da scrivere", "html": "ripasso/scrivi.html#a=fisica", "pages": "Scrivi nelle caselle, un passaggio alla volta. Con il foglio a quadretti per i calcoli" },
      { "id": "fis-spiega", "sez": "leggi", "topic": "Cap. 2 · La misura di una grandezza", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=fisica&sp=1", "pages": "Comincia da qui: 5 video brevi con i disegni, e lo stesso testo da leggere" },
      { "id": "fis-studia", "sez": "leggi", "topic": "Cap. 2 · La misura di una grandezza", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=fisica", "pages": "5 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "fis-test", "sez": "es", "topic": "Cap. 2 · La misura di una grandezza", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=fisica", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "fis-riass", "sez": "leggi", "topic": "Cap. 2 · La misura di una grandezza", "title": "📖 Il riassunto e lo schema (2 fogli)", "pdf": "stampa/fisica-riassunto-schema.pdf", "pdfPages": 4, "pages": "Per rileggere tutto sul foglio, pp. 51-59. Lo schema a pagina 4 si guarda dopo aver fatto il tuo. Stampa fronte-retro" },
      { "id": "fis-interr-m1", "topic": "Cap. 2 · La misura di una grandezza", "title": "🎤 Il tutor: studiamo insieme o interrogazione (ChatGPT con la voce)", "html": "ripasso/fisica-interrogazione.html", "pages": "Solo il tuo libro: un pezzo alla volta, oppure domande come all'orale" },
      { "id": "fis-tutor-fs", "topic": "Cap. 2 · La misura di una grandezza", "title": "🎤 Fisica e storia: prima il ripasso, poi l'interrogazione (ChatGPT con la voce)", "html": "ripasso/fisica-storia-tutor.html", "pages": "Scegli la materia: ripasso pezzo per pezzo, poi 8 domande con il voto" },
      { "id": "fis-libro", "sez": "es", "topic": "Cap. 2 · La misura di una grandezza", "title": "📘 Esercizi di p. 73 e 74: prima qui, poi sul quaderno", "html": "ripasso/scrivi.html#a=fisicalibro", "pages": "Per ogni esercizio del libro ce n’è uno simile, un passo alla volta. Poi fai quello del libro sul quaderno" },
      { "id": "fis-es-p73-pdf", "topic": "Cap. 2 · La misura di una grandezza", "title": "🖨️ Le regole per gli esercizi, da stampare (1 pagina)", "pdf": "stampa/fisica-regole-esercizi.pdf", "pdfPages": 1, "pages": "Come si scrive una misura, i tre passi, le cifre significative, l'incertezza relativa. Gli esercizi si fanno sul quaderno" },
      { "id": "fis-slide-m1", "topic": "Cap. 2 · La misura di una grandezza", "title": "Slide da scorrere (telefono e PC)", "html": "ripasso/fisica-slide.html", "pages": "27 slide grandi, una idea alla volta, pp. 51-59" },
      { "id": "fis-html-m1", "topic": "Cap. 2 · La misura di una grandezza", "title": "Strumenti, errori, incertezza, cifre significative, incertezza relativa (§1-6)", "html": "ripasso/fisica-misura.html", "pages": "pp. 51-59, con le domande ✋ e il ripasso a voce" },
      { "id": "fis-pdf-m1", "topic": "Cap. 2 · La misura di una grandezza", "title": "La misura di una grandezza: da stampare (10 pagine)", "pdf": "stampa/fisica-misura-sintesi.pdf", "pdfPages": 10, "pages": "pp. 51-59, con gli esercizi assegnati" },
      {
        "id": "fis-1",
        "topic": "Unità 0 · La matematica per cominciare",
        "title": "Proporzioni e percentuali",
        "file": "video/fisica/01-proporzioni-percentuali.mp4",
        "dur": 73,
        "pages": "p. 1–2",
        "test": "matematica-per-cominciare"
      },
      {
        "id": "fis-2",
        "topic": "Unità 0 · La matematica per cominciare",
        "title": "Le potenze di 10",
        "file": "video/fisica/02-potenze-di-10.mp4",
        "dur": 71,
        "pages": "p. 4",
        "test": "matematica-per-cominciare"
      },
      {
        "id": "fis-5",
        "topic": "Unità 0 · La matematica per cominciare",
        "title": "Equazioni e formule inverse",
        "file": "video/fisica/05-equazioni-formule.mp4",
        "dur": 77,
        "pages": "p. 8–10",
        "test": "matematica-per-cominciare"
      },
      {
        "id": "fis-6",
        "topic": "Unità 0 · La matematica per cominciare",
        "title": "Grafici e proporzionalità",
        "file": "video/fisica/06-grafici-proporzionalita.mp4",
        "dur": 73,
        "pages": "p. 14–20",
        "test": "matematica-per-cominciare"
      },
      {
        "id": "fis-7",
        "topic": "Unità 1 · Le grandezze fisiche",
        "title": "Grandezze, misura e SI",
        "file": "video/fisica/07-grandezze-misura.mp4",
        "dur": 72,
        "pages": "p. 23–26",
        "test": "grandezze-teoria"
      },
      {
        "id": "fis-3",
        "topic": "Unità 1 · Le grandezze fisiche",
        "title": "La notazione scientifica",
        "file": "video/fisica/03-notazione-scientifica.mp4",
        "dur": 65,
        "pages": "p. 27 e 41",
        "test": "grandezze-cap1-problemi"
      },
      {
        "id": "fis-4",
        "topic": "Unità 1 · Le grandezze fisiche",
        "title": "Approssimare e ordine di grandezza",
        "file": "video/fisica/04-approssimare-ordine-grandezza.mp4",
        "dur": 79,
        "pages": "p. 27–28",
        "test": "grandezze-cap1-problemi"
      },
      {
        "id": "fis-8",
        "topic": "Unità 1 · Le grandezze fisiche",
        "title": "Secondo, metro e massa",
        "file": "video/fisica/08-secondo-metro-massa.mp4",
        "dur": 67,
        "pages": "p. 29–32",
        "test": "fisica-definizioni"
      },
      {
        "id": "fis-9",
        "topic": "Unità 1 · Le grandezze fisiche",
        "title": "Area, volume e densità",
        "file": "video/fisica/09-area-volume-densita.mp4",
        "dur": 72,
        "pages": "p. 32–35",
        "test": "grandezze-cap1-problemi"
      }
    ]
  },
  {
    "subject": "matematica",
    "icon": "📐",
    "color": "#7c3aed",
    "items": [
      { "id": "map-g3", "sez": "mappa", "topic": "Geometria · cap. G3 Rette perpendicolari e parallele", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=g3", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "g3-spiega", "sez": "leggi", "topic": "Geometria · cap. G3 Rette perpendicolari e parallele", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=g3&sp=1", "pages": "Comincia da qui: 5 video brevi con i disegni, e lo stesso testo da leggere. Libro pp. G97-G113" },
      { "id": "g3-studia", "sez": "leggi", "topic": "Geometria · cap. G3 Rette perpendicolari e parallele", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=g3", "pages": "5 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "g3-test", "sez": "es", "topic": "Geometria · cap. G3 Rette perpendicolari e parallele", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=g3", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "g3-scrivi", "sez": "es", "topic": "Geometria · cap. G3 Rette perpendicolari e parallele", "title": "✍️ Esercizi da scrivere", "html": "ripasso/scrivi.html#a=g3", "pages": "Angoli, poligoni, triangoli rettangoli e due dimostrazioni guidate. Un passaggio alla volta" },
      { "id": "g3-libro", "sez": "es", "topic": "Geometria · cap. G3 Rette perpendicolari e parallele", "title": "📘 Esercizi di p. 132 e 133: prima qui, poi sul quaderno", "html": "ripasso/scrivi.html#a=g3libro", "pages": "Per ogni esercizio del libro ce n’è uno simile, un passo alla volta. Poi fai quello del libro sul quaderno" },
      { "id": "map-geo-scrivi", "sez": "mappa", "topic": "Geometria · cap. G2 Triangoli", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=triangoli", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "geo-spiega", "sez": "leggi", "topic": "Geometria · cap. G2 Triangoli", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=geometria&sp=1", "pages": "Comincia da qui: 6 video brevi con i disegni, e lo stesso testo da leggere" },
      { "id": "geo-studia", "sez": "leggi", "topic": "Geometria · cap. G2 Triangoli", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=geometria", "pages": "6 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "geo-scrivi", "sez": "es", "topic": "Geometria · cap. G2 Triangoli", "title": "✍️ Esercizi da scrivere", "html": "ripasso/scrivi.html#a=geometria", "pages": "Scrivi nelle caselle, un passaggio alla volta. Con il foglio a quadretti per i calcoli" },
      { "id": "geo-test", "sez": "es", "topic": "Geometria · cap. G2 Triangoli", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=geometria", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "map-crit-scrivi", "sez": "mappa", "topic": "Geometria euclidea · criteri di congruenza", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=triangoli&p=3", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "crit-spiega", "sez": "leggi", "topic": "Geometria euclidea · criteri di congruenza", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=geometria&sp=1", "pages": "Comincia da qui: 6 video brevi con i disegni, e lo stesso testo da leggere. I criteri sono la parte 4" },
      { "id": "crit-studia", "sez": "leggi", "topic": "Geometria euclidea · criteri di congruenza", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=geometria", "pages": "6 parti con i disegni. Le domande tornano nei giorni dopo. I criteri sono la parte 4" },
      { "id": "crit-scrivi", "sez": "es", "topic": "Geometria euclidea · criteri di congruenza", "title": "✍️ Esercizi da scrivere", "html": "ripasso/scrivi.html#a=geometria&p=3", "pages": "Scrivi nelle caselle, un passaggio alla volta. Con il foglio a quadretti per i calcoli" },
      { "id": "crit-test", "sez": "es", "topic": "Geometria euclidea · criteri di congruenza", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=geometria&p=3", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "map-ass-test", "sez": "mappa", "topic": "Geometria euclidea · cap. G1", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=triangoli&p=4", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "ass-spiega", "sez": "leggi", "topic": "Geometria euclidea · cap. G1", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=geometria&sp=1", "pages": "Comincia da qui: 6 video brevi con i disegni, e lo stesso testo da leggere. Gli assiomi sono le parti 5 e 6" },
      { "id": "ass-studia", "sez": "leggi", "topic": "Geometria euclidea · cap. G1", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=geometria", "pages": "6 parti con i disegni. Le domande tornano nei giorni dopo. Gli assiomi sono le parti 5 e 6" },
      { "id": "ass-test", "sez": "es", "topic": "Geometria euclidea · cap. G1", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=geometria&p=4", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "map-espr", "sez": "mappa", "topic": "Espressioni · da scrivere", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=espressioni", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "espr-spiega", "sez": "leggi", "topic": "Espressioni · da scrivere", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=espressioni&sp=1", "pages": "Comincia da qui: 5 video brevi con i disegni, e lo stesso testo da leggere" },
      { "id": "espr-studia", "sez": "leggi", "topic": "Espressioni · da scrivere", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=espressioni", "pages": "5 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "espr-scrivi", "sez": "es", "topic": "Espressioni · da scrivere", "title": "✍️ Esercizi da scrivere", "html": "ripasso/scrivi.html#a=espressioni", "pages": "Scrivi nelle caselle, un passaggio alla volta. Con il foglio a quadretti per i calcoli" },
      { "id": "geo-schema5", "topic": "Geometria · cap. G2 Triangoli", "title": "🌳 I triangoli in 5 passi: lo schema che cresce", "html": "ripasso/geometria-schema-5-passi.html", "pages": "4 giorni da circa 15 minuti, pp. G52-G59: impari il metodo con un argomento che sai già" },
      { "id": "geo-schema5-pdf", "topic": "Geometria · cap. G2 Triangoli", "title": "🖨️ I triangoli in 5 passi, da stampare (6 pagine)", "pdf": "stampa/geometria-schema-5-passi.pdf", "pdfPages": 6, "pages": "Il metodo in una pagina, i triangoli passo per passo, uno schema vuoto da fotocopiare" },
      { "id": "geo-isoscele", "topic": "Geometria · cap. G2 Triangoli", "title": "📐 Il triangolo isoscele: teoremi e dimostrazioni", "html": "ripasso/geometria-triangolo-isoscele.html", "pages": "Matematica multimediale.blu, §4 pp. G57-G59: le parole, il teorema e l'inverso passo per passo, bisettrice = mediana = altezza" },
      { "id": "geo-isoscele-pdf", "topic": "Geometria · cap. G2 Triangoli", "title": "🖨️ Il triangolo isoscele da stampare (3 pagine)", "pdf": "stampa/geometria-triangolo-isoscele.pdf", "pdfPages": 3, "pages": "Tutte le schermate su carta, con le dimostrazioni passo per passo" },
      { "id": "geo-angoli-tri", "topic": "Geometria · compito di mercoledì 16 dicembre", "title": "📐 Angoli e triangoli da riconoscere", "html": "ripasso/geometria-angoli-triangoli.html", "pages": "Libro pp. G8-G9, G17-G20, G52-G56: tipi di angolo, coppie di angoli, triangoli rispetto agli angoli e ai lati" },
      { "id": "geo-tutto-pdf", "topic": "Geometria · compito di mercoledì 16 dicembre", "title": "🖨️ Compito di geometria: tutto in un fascicolo (8 pagine)", "pdf": "stampa/geometria-compito-tutto.pdf", "pdfPages": 8, "pages": "Angoli, triangoli, gradi, assiomi e criteri, con gli esercizi: diviso in 7 parti, lunedì e martedì" },
      { "id": "geo-simulazione-pdf", "topic": "Geometria · compito di mercoledì 16 dicembre", "title": "🖨️ Simulazione della verifica (2 pagine)", "pdf": "stampa/geometria-simulazione.pdf", "pdfPages": 2, "pages": "Nove esercizi preparati da noi, come prova: angoli, gradi, assiomi e triangoli" },
      { "id": "geo-dimostrazione", "sez": "leggi", "topic": "Geometria · le dimostrazioni", "title": "✍️ Come si fa una dimostrazione", "html": "ripasso/geometria-come-si-dimostra.html", "pages": "Libro pp. G19-G20 e G33: i quattro passi, ipotesi e tesi, i «perché»; con i triangoli: il problema 6 del quaderno passo per passo" },
      { "id": "geo-gradi-es-pdf", "topic": "Geometria · gradi, primi e secondi", "title": "🖨️ Esercizi sui gradi da stampare (2 pagine)", "pdf": "stampa/geometria-gradi-esercizi.pdf", "pdfPages": 2, "pages": "Esercizi della prof di ripetizioni: passaggi tra gradi decimali e sessagesimali, operazioni con gradi, primi e secondi" },
      {
        "id": "vid-p01",
        "topic": "Inizia da qui",
        "title": "Perché studio matematica? (video)",
        "file": "video/matematica/perche-matematica.mp4",
        "dur": 80,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-0",
        "topic": "Inizia da qui",
        "title": "Perché studio matematica?",
        "lesson": "intro-matematica",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "vid-p02",
        "topic": "Basi delle medie",
        "title": "Perché le regole dei segni (video)",
        "file": "video/matematica/perche-segni.mp4",
        "dur": 57,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-1",
        "topic": "Basi delle medie",
        "title": "Perché le regole dei segni",
        "lesson": "intro-segni",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "bas-2",
        "topic": "Basi delle medie",
        "title": "Le regole dei segni (video)",
        "file": "video/matematica/00a-regole-dei-segni.mp4",
        "dur": 155,
        "pages": "Basi delle medie",
        "test": "segni-1"
      },
      {
        "id": "bas-1",
        "topic": "Basi delle medie",
        "title": "Le regole dei segni",
        "lesson": "segni",
        "pages": "Spiegazione a slide",
        "test": "segni-1"
      },
      {
        "id": "vid-p03",
        "topic": "Basi delle medie",
        "title": "Perché MCD e mcm (video)",
        "file": "video/matematica/perche-mcd-mcm.mp4",
        "dur": 70,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-2",
        "topic": "Basi delle medie",
        "title": "Perché MCD e mcm",
        "lesson": "intro-mcd",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "bas-4",
        "topic": "Basi delle medie",
        "title": "MCD e mcm (video)",
        "file": "video/matematica/00b-mcd-mcm.mp4",
        "dur": 155,
        "pages": "Basi delle medie",
        "test": "mcm-1"
      },
      {
        "id": "bas-3",
        "topic": "Basi delle medie",
        "title": "MCD e mcm",
        "lesson": "mcd-mcm",
        "pages": "Spiegazione a slide",
        "test": "mcm-1"
      },
      {
        "id": "vid-p04",
        "topic": "Numeri razionali · cap. 2",
        "title": "Perché le frazioni (video)",
        "file": "video/matematica/perche-frazioni.mp4",
        "dur": 49,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-3",
        "topic": "Numeri razionali · cap. 2",
        "title": "Perché le frazioni",
        "lesson": "intro-frazioni",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "vid-p05",
        "topic": "Numeri razionali · cap. 2",
        "title": "Perché le potenze (video)",
        "file": "video/matematica/perche-potenze.mp4",
        "dur": 53,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-4",
        "topic": "Numeri razionali · cap. 2",
        "title": "Perché le potenze",
        "lesson": "intro-potenze",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "vid-p06",
        "topic": "Numeri razionali · cap. 2",
        "title": "Perché decimali, proporzioni e percentuali (video)",
        "file": "video/matematica/perche-percentuali.mp4",
        "dur": 53,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-5",
        "topic": "Numeri razionali · cap. 2",
        "title": "Perché decimali, proporzioni e percentuali",
        "lesson": "intro-decimali",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "mat-1",
        "topic": "Numeri razionali · cap. 2",
        "title": "Che cos'è una frazione",
        "file": "video/matematica/01-che-cos-e-una-frazione.mp4",
        "dur": 60,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-2",
        "topic": "Numeri razionali · cap. 2",
        "title": "Frazioni equivalenti",
        "file": "video/matematica/02-frazioni-equivalenti.mp4",
        "dur": 72,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-3",
        "topic": "Numeri razionali · cap. 2",
        "title": "Proprietà invariantiva",
        "file": "video/matematica/03-proprieta-invariantiva.mp4",
        "dur": 48,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-4",
        "topic": "Numeri razionali · cap. 2",
        "title": "Dimostrazione 1",
        "file": "video/matematica/04-dimostrazione-1.mp4",
        "dur": 37,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-5",
        "topic": "Numeri razionali · cap. 2",
        "title": "Dimostrazione 2",
        "file": "video/matematica/05-dimostrazione-2.mp4",
        "dur": 43,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-6",
        "topic": "Numeri razionali · cap. 2",
        "title": "Semplificare e denominatore comune",
        "file": "video/matematica/06-semplificare-e-denominatore-comune.mp4",
        "dur": 57,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-7",
        "topic": "Numeri razionali · cap. 2",
        "title": "Numeri razionali",
        "file": "video/matematica/07-numeri-razionali.mp4",
        "dur": 52,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-8",
        "topic": "Numeri razionali · cap. 2",
        "title": "Retta e confronto",
        "file": "video/matematica/08-retta-e-confronto.mp4",
        "dur": 58,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-9",
        "topic": "Numeri razionali · cap. 2",
        "title": "Le quattro operazioni",
        "file": "video/matematica/09-le-quattro-operazioni.mp4",
        "dur": 67,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "mat-10",
        "topic": "Numeri razionali · cap. 2",
        "title": "Le potenze",
        "file": "video/matematica/10-le-potenze.mp4",
        "dur": 55,
        "pages": "Cap. 2",
        "test": "razionali-cap2"
      },
      {
        "id": "pdf-1",
        "topic": "Geometria e gradi · da stampare",
        "title": "PDF da stampare: assiomi, criteri, gradi",
        "pdf": "stampa/geometria-assiomi-criteri-gradi.pdf",
        "pdfPages": 9,
        "pages": "Riassunto con i disegni"
      },
      {
        "id": "html-1", "sez": "leggi",
        "topic": "Geometria e gradi · da stampare",
        "title": "Assiomi e criteri: studia, ripeti, ChatGPT",
        "html": "ripasso/assiomi-criteri.html",
        "pages": "Enunciati, carte da girare, prompt per l'interrogazione"
      },
      {
        "id": "pdf-2",
        "topic": "Geometria e gradi · da stampare",
        "title": "Interrogazione: i due criteri di congruenza",
        "pdf": "stampa/criteri-interrogazione.pdf",
        "pdfPages": 2,
        "pages": "Enunciati, dimostrazioni, domande del prof"
      },
      {
        "id": "vid-p07",
        "topic": "Geometria euclidea · cap. G1",
        "title": "Perché gli assiomi (video)",
        "file": "video/matematica/perche-assiomi.mp4",
        "dur": 46,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-6",
        "topic": "Geometria euclidea · cap. G1",
        "title": "Perché gli assiomi",
        "lesson": "intro-assiomi",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "ass-2",
        "topic": "Geometria euclidea · cap. G1",
        "title": "Gli assiomi con i disegni (video)",
        "file": "video/matematica/14-assiomi-con-disegni.mp4",
        "dur": 205,
        "pages": "Un disegno per assioma",
        "test": "assiomi-g1"
      },
      {
        "id": "ass-1",
        "topic": "Geometria euclidea · cap. G1",
        "title": "Gli assiomi con i disegni",
        "lesson": "assiomi-disegni",
        "pages": "Spiegazione a slide · un disegno per assioma",
        "test": "assiomi-g1"
      },
      {
        "id": "ass-4",
        "topic": "Geometria euclidea · cap. G1",
        "title": "Gli assiomi animati, passo per passo",
        "anim": "assiomi",
        "pages": "Tocca «Avanti» e guarda",
        "test": "assiomi-g1"
      },
      {
        "id": "ass-3",
        "topic": "Geometria euclidea · cap. G1",
        "title": "Gli assiomi in parole semplici (video)",
        "file": "video/matematica/15-assiomi-parole-semplici.mp4",
        "dur": 217,
        "pages": "Enunciato da studiare + spiegazione per capire",
        "test": "assiomi-g1"
      },
      {
        "id": "vid-p09",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "Perché i criteri di congruenza (video)",
        "file": "video/matematica/perche-criteri.mp4",
        "dur": 81,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-8",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "Perché i criteri di congruenza",
        "lesson": "intro-criteri",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "bma-1",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "Bisettrice, mediana, altezza",
        "lesson": "bisettrice-mediana-altezza",
        "pages": "Spiegazione a slide · dal quaderno",
        "test": "bma-1"
      },
      {
        "id": "cri-2",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "Primo e secondo criterio (video)",
        "file": "video/matematica/13-criteri-di-congruenza.mp4",
        "dur": 237,
        "pages": "Geometria euclidea",
        "test": "criteri-1"
      },
      {
        "id": "cri-1",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "Primo e secondo criterio di congruenza",
        "lesson": "criteri-congruenza",
        "pages": "Spiegazione a slide",
        "test": "criteri-1"
      },
      {
        "id": "cri-4",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "I criteri animati, passo per passo",
        "anim": "criteri",
        "pages": "Tocca «Avanti» e guarda",
        "test": "criteri-1"
      },
      {
        "id": "cri-3",
        "topic": "Geometria euclidea · criteri di congruenza",
        "title": "I criteri in parole semplici (video)",
        "file": "video/matematica/16-criteri-parole-semplici.mp4",
        "dur": 80,
        "pages": "Enunciato da studiare + spiegazione per capire",
        "test": "criteri-1"
      },
      {
        "id": "vid-p08",
        "topic": "Misura degli angoli",
        "title": "Perché gradi, primi e secondi (video)",
        "file": "video/matematica/perche-gradi.mp4",
        "dur": 48,
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "int-7",
        "topic": "Misura degli angoli",
        "title": "Perché gradi, primi e secondi",
        "lesson": "intro-gradi",
        "pages": "Introduzione · perché ti serve"
      },
      {
        "id": "mat-13",
        "topic": "Misura degli angoli",
        "title": "Gradi, primi e secondi (video)",
        "file": "video/matematica/12-gradi-primi-secondi.mp4",
        "dur": 229,
        "pages": "Misura degli angoli",
        "test": "gradi-1"
      },
      {
        "id": "mat-12",
        "topic": "Misura degli angoli",
        "title": "Gradi, primi e secondi",
        "lesson": "gradi-primi-secondi",
        "pages": "Spiegazione a slide",
        "test": "gradi-1"
      }
    ]
  },
  {
    "subject": "informatica",
    "icon": "💻",
    "color": "#0ea5e9",
    "items": [
      { "id": "inf-test", "sez": "es", "topic": "Numeri binari · conversioni", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=informatica", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      {
        "id": "inf-binario",
        "topic": "Numeri binari · conversioni",
        "title": "🔢 Da decimale a binario e ritorno",
        "html": "ripasso/informatica-conversioni-binario.html",
        "pages": "Dalla dispensa del prof: potenze di 2, divisioni successive, la prova. Esercizi guidati della Serie A"
      },
      {
        "id": "inf-1",
        "topic": "Modulo A1 · Informatica e computer",
        "title": "Informatica e computer",
        "file": "video/informatica/01-informatica-e-computer.mp4",
        "dur": 54,
        "pages": "Modulo A1"
      },
      {
        "id": "inf-2",
        "topic": "Modulo A1 · Informatica e computer",
        "title": "Il computer",
        "file": "video/informatica/02-il-computer.mp4",
        "dur": 60,
        "pages": "Modulo A1"
      },
      {
        "id": "inf-3",
        "topic": "Modulo A1 · Informatica e computer",
        "title": "Le aree dell'informatica",
        "file": "video/informatica/03-le-aree-dell-informatica.mp4",
        "dur": 63,
        "pages": "Modulo A1"
      },
      {
        "id": "inf-4",
        "topic": "Modulo A1 · Informatica e computer",
        "title": "Dato e informazione",
        "file": "video/informatica/04-dato-e-informazione.mp4",
        "dur": 61,
        "pages": "Modulo A1"
      }
    ]
  },
  {
    "subject": "scienze motorie",
    "icon": "🏃",
    "color": "#c2410c",
    "items": [
      { "id": "map-sm-test", "sez": "mappa", "topic": "Verifica di giovedì 10 dicembre", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=motorie", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "sm-test", "sez": "es", "topic": "Verifica di giovedì 10 dicembre", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=motorie", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "sm-scheda", "topic": "Verifica di giovedì 10 dicembre", "title": "🏃 Il linguaggio delle scienze motorie: la scheda", "html": "ripasso/scienze-motorie-linguaggio.html", "pages": "Assi, piani, atteggiamenti, posizioni, movimenti, ossa e muscoli (dalle slide del prof)" },
      { "id": "sm-scheda-pdf", "topic": "Verifica di giovedì 10 dicembre", "title": "🖨️ La scheda da stampare (3 pagine)", "pdf": "stampa/scienze-motorie-linguaggio.pdf", "pdfPages": 3, "pages": "Tutte le schermate su carta, con i nomi di ossa e muscoli" }
    ]
  },
  {
    "subject": "arte",
    "icon": "🏛️",
    "color": "#b45309",
    "items": [
      { "id": "arte-ant-test", "sez": "es", "topic": "Arte · interrogazione venerdì 4 dicembre", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=arteantica", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "map-arte-spiega", "sez": "mappa", "topic": "Arte · i Micenei (compiti per l’8 gennaio)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=arte", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "arte-spiega", "sez": "leggi", "topic": "Arte · i Micenei (compiti per l’8 gennaio)", "title": "▶️ Guarda o leggi la spiegazione", "html": "ripasso/studia.html#a=arte&sp=1", "pages": "Comincia da qui: 4 video brevi con i disegni e le foto, e lo stesso testo da leggere" },
      { "id": "arte-studia", "sez": "leggi", "topic": "Arte · i Micenei (compiti per l’8 gennaio)", "title": "🧠 Studia: leggi, copri e dillo, controlla", "html": "ripasso/studia.html#a=arte", "pages": "I Micenei, libro pp. 55-60: 4 parti con i disegni. Le domande tornano nei giorni dopo" },
      { "id": "arte-test", "sez": "es", "topic": "Arte · i Micenei (compiti per l’8 gennaio)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=arte", "pages": "Disegni e parole, frasi da completare, frasi da unire, risposte da scegliere. Dopo aver studiato" },
      { "id": "arte-tutor", "topic": "Arte · interrogazione venerdì 4 dicembre", "title": "🎤 Il tutor: studiamo insieme o interrogazione (ChatGPT con la voce)", "html": "ripasso/arte-tutor.html", "pages": "Arte cicladica e cretese pp. 48-54 (senza Micene) e ripasso dell'arte egizia" },
      { "id": "arte-mappa-html", "topic": "Arte · interrogazione venerdì 4 dicembre", "title": "🗺️ La mappa (telefono e PC)", "html": "ripasso/arte-mappa.html", "pages": "Cicladi e Creta su una pagina, Egizi sull'altra" },
      { "id": "arte-mappa-pdf", "topic": "Arte · interrogazione venerdì 4 dicembre", "title": "🗺️ La mappa da stampare (2 pagine, in orizzontale)", "pdf": "stampa/arte-mappa.pdf", "pdfPages": 2, "pages": "Un'opera del libro per ogni ramo" },
      { "id": "arte-sintesi-html", "topic": "Arte · interrogazione venerdì 4 dicembre", "title": "📄 La sintesi (telefono e PC)", "html": "ripasso/arte-sintesi.html", "pages": "Cicladi, Creta, ripasso Egizi: opere, date e classificazioni del libro" },
      { "id": "arte-sintesi-pdf", "topic": "Arte · interrogazione venerdì 4 dicembre", "title": "📄 La sintesi da stampare (4 pagine)", "pdf": "stampa/arte-sintesi.pdf", "pdfPages": 4, "pages": "Con 3 domande a voce per ogni parte" }
    ]
  },
  {
    "subject": "inglese",
    "icon": "🇬🇧",
    "color": "#7c3aed",
    "items": [
      { "id": "map-en-schede-test", "sez": "mappa", "topic": "Esercizi sulle schede dell’insegnante", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=schede", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "en-schede-test", "sez": "es", "topic": "Esercizi sulle schede dell’insegnante", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=inglese", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "map-myday-test", "sez": "mappa", "topic": "My day: vocaboli, ore, present simple (schede di dicembre)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=myday", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "myday-test", "sez": "es", "topic": "My day: vocaboli, ore, present simple (schede di dicembre)", "title": "❓ Test a domande", "html": "ripasso/allenati.html#a=inglese", "pages": "Frasi da completare, frasi da unire, risposte da scegliere" },
      { "id": "en-myday", "topic": "My day: vocaboli, ore, present simple (schede di dicembre)", "title": "🌳 My day: esercizi, e lo schema lo crei tu", "html": "ripasso/inglese-my-day.html", "pages": "4 giorni da circa 15 minuti: le azioni, le ore, he/she/it, il racconto" },
      { "id": "en-myday-pdf", "topic": "My day: vocaboli, ore, present simple (schede di dicembre)", "title": "🖨️ My day, da stampare (5 pagine)", "pdf": "stampa/inglese-my-day.pdf", "pdfPages": 5, "pages": "Gli stessi esercizi sul foglio, con lo schema da riempire" },
      { "id": "en-wordlist-146", "topic": "Word list p. 146 (per il 4 dicembre)", "title": "📝 Word list di p. 146 ed esercizio 1: la scheda", "html": "ripasso/inglese-word-list-p146.html", "pages": "New Identity A2-B1, p. 146: daily routines, smartphones, le ore, keep it real; un aiuto per le parole difficili" },
      { "id": "en-daily", "sez": "voce", "topic": "Daily routine · scheda del prof (1 dicembre)", "title": "🎧 Daily routine: ascolta, ripeti, racconta la tua giornata", "html": "ripasso/inglese-daily-routine.html", "pages": "Pearson pp. 39-42: dialogo, 12 azioni, usually, la giornata di Albert. Con gli audio" },
      { "id": "en-gt-1", "topic": "Grammar test · venerdì 27 novembre", "title": "Le regole, una scheda per argomento", "html": "ripasso/inglese-regole-schede.html", "pages": "To be, have got, 's, there is/are, articoli, possessivi, can, this/that, question words, adverbs of manner" },
      { "id": "en-gt-2", "topic": "Grammar test · venerdì 27 novembre", "title": "Le regole da ritagliare (4 fogli A4)", "pdf": "stampa/inglese-regole-da-ritagliare.pdf", "pdfPages": 4, "pages": "16 schede grandi, 4 per foglio" },
      { "id": "en-gt-3", "topic": "Grammar test · venerdì 27 novembre", "title": "⚽ Quiz rossonero (pagina da telefono)", "html": "ripasso/inglese-quiz-milan.html", "pages": "Scelta multipla, completa, riordina: con le notizie del Milan" },
      { "id": "en-gt-4", "topic": "Grammar test · venerdì 27 novembre", "title": "⚽ Quiz rossonero da stampare (3 pagine)", "pdf": "stampa/inglese-quiz-milan.pdf", "pdfPages": 3, "pages": "Le soluzioni le ha il papà" },
      {
        "id": "en-pdf-1",
        "topic": "Da stampare",
        "title": "Schede di esercizi (13 argomenti)",
        "pdf": "stampa/inglese-schede-esercizi.pdf",
        "pdfPages": 22,
        "pages": "Crocette, frasi da scrivere, tabelle, riordina"
      },
      {
        "id": "en-l1",
        "topic": "Ripasso generale di grammatica",
        "title": "To be e have got",
        "lesson": "en-be-have",
        "pages": "Forme, domande, risposte brevi, 's",
        "test": "en-be-have"
      },
      {
        "id": "en-l2",
        "topic": "Ripasso generale di grammatica",
        "title": "Plurali, articoli e possessivi",
        "lesson": "en-nomi",
        "pages": "Plurali, a / an, my / his / her, genitivo sassone",
        "test": "en-plurali"
      },
      {
        "id": "en-l3",
        "topic": "Ripasso generale di grammatica",
        "title": "Present simple e avverbi di frequenza",
        "lesson": "en-present-simple",
        "pages": "-s, don't / doesn't, domande, always / never, on / in / at",
        "test": "en-present-simple"
      },
      {
        "id": "en-l4",
        "topic": "Ripasso generale di grammatica",
        "title": "Present continuous e imperativo",
        "lesson": "en-continuous",
        "pages": "to be + -ing, love + -ing, Don't…!",
        "test": "en-continuous"
      },
      { "id": "map-en-mappe", "sez": "mappa", "topic": "Dalle mappe per ripassare (pp. 108-118)", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=mappe", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      { "id": "en-lettura", "sez": "leggi", "topic": "Leggere e capire un testo", "title": "📖 Impara a leggere un testo", "html": "ripasso/inglese-lettura.html", "pages": "Una lettura guidata, poi le parole dei tre testi. Una parte alla volta" },
      { "id": "map-en-read", "sez": "mappa", "topic": "Leggere e capire un testo", "title": "🗺️ La mappa con la voce", "html": "ripasso/sintesi.html#a=reading", "pages": "Tutto l’argomento in una mappa. Guarda il video, poi tocca quello che vuoi rivedere" },
      {
        "id": "en-l5",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "Pronomi, quantità e luoghi",
        "lesson": "en-quantita",
        "pages": "me / him, mine, some / any, there is, much / many, in / on / under",
        "test": "en-quantita"
      },
      {
        "id": "en-l6",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "Il passato",
        "lesson": "en-passato",
        "pages": "was / were, -ed, irregolari, didn't / did, past continuous",
        "test": "en-passato"
      },
      {
        "id": "en-l7",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "Il futuro",
        "lesson": "en-futuro",
        "pages": "present continuous, going to, will",
        "test": "en-futuro"
      },
      {
        "id": "en-l8",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "Comparativi e superlativi",
        "lesson": "en-confronti",
        "pages": "-er, more, as … as, the -est, the most",
        "test": "en-confronti"
      },
      {
        "id": "en-l9",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "I verbi modali",
        "lesson": "en-modali",
        "pages": "can, could, must, have to, should, may, shall",
        "test": "en-modali"
      },
      {
        "id": "en-l10",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "Present perfect",
        "lesson": "en-perfect",
        "pages": "have + participio, just, already, yet, ever",
        "test": "en-perfect"
      },
      {
        "id": "en-l11",
        "topic": "Dalle mappe per ripassare (pp. 108-118)",
        "title": "Passivo, ipotetico, indiretto",
        "lesson": "en-passivo",
        "pages": "is made, if…, say / tell",
        "test": "en-passivo"
      }
    ]
  }
];
