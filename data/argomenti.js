// ============================================================
//  data/argomenti.js — come sono ordinati i materiali nella pagina «Materie»
//  Ogni argomento raccoglie materiali (data/ripasso.js) e quiz (data/registry.js).
//  - t: nome;  sub: capitolo o pagine
//  - fino: fino a questo giorno sta in «Adesso», poi passa da solo nell’archivio «Già fatti»
//  - fatto: true = argomento finito senza data: sta nell’archivio «Già fatti»
//  - per: (facoltativo) la data da mostrare, se è diversa da «fino»; "" = nessuna data
//  - da: (facoltativo) entra in «Adesso» solo da questo giorno
//  - compiti: (facoltativo) le parole del registro: [testo, id del materiale in ripasso.js oppure pagina da aprire]
//  - topics: valori di "topic" in ripasso.js;  tests: id dei quiz
//  Un topic o un quiz non elencato qui compare in fondo alla materia, in «Altro».
// ============================================================
window.ARGOMENTI = {
  "scienze": [
    { id: "green", compiti: [["Test di Ed. Civica (Scienze): La Green Chemistry", "chim-spiega"]], t: "Green Chemistry", sub: "Educazione civica, pp. 94-95", fino: "2027-01-08",
      topics: ["Educazione civica · Green Chemistry (test di venerdì 8 gennaio)"] },
    { id: "chimica", fatto: true, t: "La materia e le sue trasformazioni", sub: "Chimica, cap. 2 e 3", topics: ["Chimica · interrogazione"],
      tests: ["chim-fisiche", "chim-chimiche", "chim-problemi", "chim-verifica", "materia-cap2", "materia-cap2-problemi"] },
    { id: "misure", fatto: true, t: "Grandezze e misure", sub: "Cap. 1", tests: ["misure-cap1", "misure-cap1-problemi", "scienze-giochi"] }
  ],
  "storia": [
    { id: "persiane", compiti: [["Studiare da p. 214 a 220", "sto-spiega"]], t: "Le guerre persiane", sub: "Slide e libro, pp. 214-220", fino: "2027-01-21", per: "2027-01-07", topics: ["Le guerre persiane (per giovedì 7 gennaio)"] },
    { id: "poleis", compiti: [["Interrogazione di storia: storia greca, fino a Sparta e Atene", "poleis-spiega"]], t: "Minoici, Micenei e le poleis", sub: "Cap. 5 e 6", da: "2027-01-11", fino: "2027-01-21", topics: ["Cap. 5-6 · Minoici, Micenei e Grecia delle poleis"] },
    { id: "sparta", compiti: [["Interrogazione di storia: storia greca, fino a Sparta e Atene", "sparta-spiega"]], t: "Sparta e Atene", sub: "Cap. 7", da: "2027-01-15", fino: "2027-01-21", topics: ["Cap. 7 · Sparta e Atene (per mercoledì 9 e giovedì 10)"] },
    { id: "geostoria", fatto: true, t: "Egizi, Ebrei, Fenici, popolazione", sub: "Geostoria", topics: ["Verifica di geostoria · Egizi, Ebrei, Fenici, demografia"], tests: ["geostoria-unico"] },
    { id: "mesopotamia", fatto: true, t: "Le civiltà mesopotamiche", sub: "Cap. 2", tests: ["civilta-mesopotamiche", "civilta-mesopotamiche-giochi"] }
  ],
  "fisica": [
    { id: "misura", compiti: [["Verifica scritta: capitolo 2, misura e incertezza", "fis-spiega"]], t: "La misura di una grandezza", sub: "Cap. 2, pp. 51-59", fino: "2027-01-14", topics: ["Cap. 2 · La misura di una grandezza"] },
    { id: "grandezze", fatto: true, t: "Le grandezze fisiche", sub: "Unità 1", topics: ["Unità 1 · Le grandezze fisiche"], tests: ["grandezze-cap1-problemi", "grandezze-teoria", "fisica-definizioni", "fisica-giochi"] },
    { id: "matbase", fatto: true, t: "La matematica per cominciare", sub: "Unità 0", topics: ["Unità 0 · La matematica per cominciare"], tests: ["matematica-per-cominciare"] }
  ],
  "matematica": [
    { id: "g3", compiti: [["Studiare il capitolo G3", "g3-spiega"], ["Svolgere tutti gli esercizi a pagina 132 e 133", "g3-libro"]], t: "Rette perpendicolari e parallele", sub: "Geometria, cap. G3", fino: "2027-01-07", topics: ["Geometria · cap. G3 Rette perpendicolari e parallele"] },
    { id: "triangoli", t: "I triangoli", sub: "Geometria, cap. G2", fino: "2027-01-07", per: "",
      topics: ["Geometria · cap. G2 Triangoli", "Geometria · compito di mercoledì 16 dicembre", "Geometria · le dimostrazioni"], tests: ["geometria-simulazione"] },
    { id: "criteri", t: "I criteri di congruenza", sub: "Geometria", topics: ["Geometria euclidea · criteri di congruenza"], items: ["pdf-2"], tests: ["bma-1", "criteri-1", "criteri-2", "criteri-3"] },
    { id: "assiomi", t: "Gli assiomi", sub: "Geometria, cap. G1", topics: ["Geometria euclidea · cap. G1"], items: ["html-1", "pdf-1"], tests: ["assiomi-completa-1", "assiomi-completa-2", "assiomi-g1", "assiomi-g1-enunciati"] },
    { id: "espressioni", t: "Espressioni", sub: "Segni, frazioni, potenze: esercizi da scrivere", topics: ["Espressioni · da scrivere"], items: ["bas-1", "mat-6", "mat-9", "mat-10"] },
    { id: "gradi", fatto: true, t: "Gradi, primi e secondi", sub: "Misura degli angoli", topics: ["Misura degli angoli", "Geometria · gradi, primi e secondi"], tests: ["gradi-1", "gradi-2", "gradi-3"] },
    { id: "razionali", fatto: true, t: "Frazioni e numeri razionali", sub: "Cap. 2", topics: ["Numeri razionali · cap. 2"], tests: ["razionali-cap2", "razionali-cap2-calcoli", "razionali-cap2-decimali", "razionali-cap2-giochi"] },
    { id: "basi", fatto: true, t: "Le basi: segni, MCD e mcm", sub: "Dalle medie", topics: ["Inizia da qui", "Basi delle medie"], tests: ["diagnosi-basi", "segni-1", "segni-2", "segni-3", "mcm-1", "mcm-2", "mcm-3"] }
  ],
  "italiano": [
    { id: "formanomi", compiti: [["Fare gli esercizi a p. 249 n. 28 e 29; p. 252 n. 37; p. 255 n. 40 e 42", "ita-libro"]], t: "Come sono formati i nomi", sub: "Grammatica, pp. 247-255", fino: "2027-01-07", topics: ["Grammatica · come sono formati i nomi"] },
    { id: "epica", compiti: [["Interrogazione di epica: epica classica, Omero, guerra di Troia, Iliade", "epica-spiega"]], t: "Epica: Omero e l’Iliade", sub: "Libro, pp. 83-123", da: "2027-01-11", fino: "2027-01-19", topics: ["Epica · la contesa tra Achille e Agamennone (per mercoledì 9 dicembre)"] },
    { id: "verbi", t: "Verbi e complementi", sub: "Grammatica", topics: ["Grammatica · verbi e analisi logica", "Grammatica · analisi del verbo (per giovedì 10 dicembre)"] },
    { id: "nomi", t: "Nomi concreti e astratti", sub: "Grammatica, pp. 241-243", topics: ["Grammatica · nomi concreti e astratti (per giovedì 3 dicembre)"] },
    { id: "favola", t: "La favola", sub: "Antologia", topics: ["Antologia · la favola (per mercoledì 9 dicembre)"] },
    { id: "narrativo", t: "Il testo narrativo", sub: "Antologia", topics: ["Antologia · il testo narrativo"], tests: ["ant-modello", "ant-sequenze", "ant-spazio-personaggi", "ant-voce", "ant-parole", "ant-stili", "ant-verifica"] }
  ],
  "inglese": [
    { id: "myday", t: "My day", sub: "Vocaboli, ore, present simple", fino: "2027-01-31", per: "",
      topics: ["My day: vocaboli, ore, present simple (schede di dicembre)", "Daily routine · scheda del prof (1 dicembre)", "Word list p. 146 (per il 4 dicembre)"], tests: ["en-present-simple", "en-avverbi"] },
    { id: "schede", t: "Esercizi sulle schede", sub: "Dalle schede dell’insegnante: 12 parti", topics: ["Esercizi sulle schede dell’insegnante"], items: ["en-gt-1", "en-l1", "en-l2", "en-l3", "en-l4"] },
    { id: "regole", fatto: true, t: "Le regole di base", sub: "To be, have got, plurali, possessivi", topics: ["Grammar test · venerdì 27 novembre", "Da stampare", "Ripasso generale di grammatica"], tests: ["en-be-have", "en-plurali", "en-possessivi", "en-continuous", "en-verifica"] },
    { id: "mappe", t: "Passato, futuro e altri tempi", sub: "Dalle mappe, pp. 108-118", topics: ["Dalle mappe per ripassare (pp. 108-118)"], tests: ["en-quantita", "en-passato", "en-futuro", "en-confronti", "en-modali", "en-perfect", "en-passivo"] },
    { id: "reading", t: "Leggere e capire un testo", sub: "Reading", topics: ["Leggere e capire un testo"], tests: ["en-read-1", "en-read-2", "en-read-3"] }
  ],
  "informatica": [
    { id: "binario", fatto: true, t: "I numeri binari", sub: "Conversioni", topics: ["Numeri binari · conversioni"] },
    { id: "computer", fatto: true, t: "Informatica e computer", sub: "Modulo A1", topics: ["Modulo A1 · Informatica e computer"] }
  ],
  "arte": [ { id: "micenei", compiti: [["Studiare l’arte micenea da pag. 55 a pag. 60", "arte-spiega"], ["Tavola 02 e Tavola 03 (si fanno sul foglio)", "ripasso/tabella-di-lavoro.html#tutti"]], t: "I Micenei", sub: "Arte, pp. 55-60", da: "2027-01-03", fino: "2027-01-08", topics: ["Arte · i Micenei (compiti per l’8 gennaio)"] }, { id: "arte", fatto: true, t: "Cicladi, Creta, ripasso Egizi", sub: "Arte, pp. 48-54", topics: ["Arte · interrogazione venerdì 4 dicembre"] } ],
  "scienze motorie": [ { id: "motorie", t: "Il linguaggio delle scienze motorie", sub: "", topics: ["Verifica di giovedì 10 dicembre"] } ]
};
