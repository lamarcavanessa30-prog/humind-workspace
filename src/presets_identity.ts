export interface BrandTagline {
  text: string;
  category: "Poetico & Intimo" | "Clinico & Scientifico" | "Filosofico & Antidoto" | "Minimalista & Pratico";
  description: string;
}

export interface BrandSlogan {
  text: string;
  focus: string;
  usageContext: string;
}

export interface LogoConcept {
  id: string;
  name: string;
  iconDescription: string;
  geometryAndShape: string;
  colorPalette: string[];
  psychologicalEffect: string;
}

export interface CompetitorComparison {
  competitor: string;
  approach: string;
  weakSpot: string;
  huMindAdvantage: string;
}

export interface BrandIdentityData {
  appName: string;
  conceptIntro: string;
  taglines: BrandTagline[];
  slogans: BrandSlogan[];
  logoConcepts: LogoConcept[];
  psychologicalMeaning: {
    coreArchetype: string;
    subArchetype: string;
    cognitiveDecompression: string;
    emotionalResonance: string;
  };
  competitorComparison: CompetitorComparison[];
  recommendedChoice: {
    tagline: string;
    slogan: string;
    logoConceptName: string;
    reasoning: string;
    manifestoExcerpt: string;
  };
}

export const HU_MIND_BRAND_STRATEGY: BrandIdentityData = {
  appName: "Hu-Mind",
  conceptIntro: "Hu-Mind si posiziona come lo specchio lento e protetto della coscienza digitale. Rifiuta l'eccitazione artificiale dei chatbot performanti per abbracciare l'auto-ascolto sincero e non giudicante. Qui la tecnologia non si sostituisce all'uomo, ma ne lucida lo specchio interiore.",
  
  // 20 TAGLINE (divise equamente in 4 angoli strategici)
  taglines: [
    // Poetico & Intimo
    {
      text: "L'eco silenziosa dei tuoi pensieri.",
      category: "Poetico & Intimo",
      description: "Esprime l'intimità del diario scritto per sé, lontano dal rumore dei social."
    },
    {
      text: "Dove la tua mente ritrova la sua voce.",
      category: "Poetico & Intimo",
      description: "Pone l'accento sul recupero dell'identità personale nel caos digitale."
    },
    {
      text: "Scrivi per te, ricordati di chi sei.",
      category: "Poetico & Intimo",
      description: "Un invito poetico e umanista alla riscoperta della propria interiorità."
    },
    {
      text: "La traiettoria nitida dei tuoi silenzi.",
      category: "Poetico & Intimo",
      description: "Sottolinea la persistenza dei temi emotivi giorno dopo giorno, con delicatezza."
    },
    {
      text: "L'esame lucido del tuo rumore quotidiano.",
      category: "Poetico & Intimo",
      description: "Ritrae l'ambiente come spazio di disillusione e lucidità."
    },

    // Clinico & Scientifico (ma caldo)
    {
      text: "Mappatura narrativa per la comprensione di sé.",
      category: "Clinico & Scientifico",
      description: "Utilizza parole legate alla psico-educazione per dare autorevolezza scientifica."
    },
    {
      text: "L'analisi dei tuoi schemi emotivi nel tempo.",
      category: "Clinico & Scientifico",
      description: "Focalizzata sulla capacità dell'applicazione di rilevare i bias cognitivi."
    },
    {
      text: "Rivelare pattern mentali invisibili alla fretta.",
      category: "Clinico & Scientifico",
      description: "Evidenzia l'unione tra la psicologia clinica cognitiva e il ritmo di vita rallentato."
    },
    {
      text: "Dallo scritto al vissuto: la geometria delle tue abitudini.",
      category: "Clinico & Scientifico",
      description: "Si focalizza sulla strutturazione logica delle lettere di consapevolezza."
    },
    {
      text: "Tracciamento emotivo silente per una cognizione limpida.",
      category: "Clinico & Scientifico",
      description: "Adatta per un pubblico più clinico o accademico interessato al report 'Il Ponte'."
    },

    // Filosofico & Antidoto
    {
      text: "Le persone prima delle etichette",
      category: "Filosofico & Antidoto",
      description: "Il nucleo etico di Hu-Mind: rimettere l'essere umano, la sua complessità e il suo vissuto al di sopra di qualsiasi etichetta e diagnostica rigida."
    },
    {
      text: "La lucidità della presenza contro il sovraccarico digitale.",
      category: "Filosofico & Antidoto",
      description: "Dichiara esplicitamente la guerra psicologica all'infobesità contemporanea."
    },
    {
      text: "Intelligenza Artificiale al servizio dell'introspezione umana.",
      category: "Filosofico & Antidoto",
      description: "Ridefinisce il ruolo dell'AI: non un sostituto, ma un servitore dell'introspezione."
    },
    {
      text: "Il vetro pulito del tuo specchio interiore.",
      category: "Filosofico & Antidoto",
      description: "Ispirato al mastro documento, presenta Hu-Mind come trasparenza riflettente."
    },
    {
      text: "Rallentare la parola per guarire il pensiero.",
      category: "Filosofico & Antidoto",
      description: "Un inno alla lentezza della scrittura meditata rispetto alle chat istantanee."
    },
    {
      text: "L'antidoto al rumore della mente moderna.",
      category: "Filosofico & Antidoto",
      description: "Definisce l'app come uno specchio implacabile contro la distrazione superficiale."
    },

    // Minimalista & Pratico
    {
      text: "Dentro al caos c'è una logica",
      category: "Minimalista & Pratico",
      description: "Una confessione rassicurante e razionale: anche quando le parole sgorgano confuse, la scrittura rivela un'armonia sommersa."
    },
    {
      text: "Scrivi libero. Comprendi dopo.",
      category: "Minimalista & Pratico",
      description: "Incisiva e diretta: elimina l'ansia del foglio bianco e del giudizio immediato."
    },
    {
      text: "Il tuo romanzo personale, una settimana alla volta.",
      category: "Minimalista & Pratico",
      description: "Richiama l'architettura dei capitoli mensili e delle lettere settimanali."
    },
    {
      text: "Parola, Specchio, Disillusione.",
      category: "Minimalista & Pratico",
      description: "Rifiuta le false promesse di felicità preconfezionata proponendo solo una limpida specchiatura."
    },
    {
      text: "Un ponte sicuro tra la tua scrittura e la terapia.",
      category: "Minimalista & Pratico",
      description: "Posiziona l'app come ausilio concreto nel percorso con uno psicoterapeuta reale."
    },
    {
      text: "La tua mente, in parole chiare.",
      category: "Minimalista & Pratico",
      description: "La promessa più pura ed essenziale di chiarezza mentale immediata."
    }
  ],

  // 10 SLOGAN
  slogans: [
    {
      text: "Niente filtri, niente cuori. Solo tu e la tua penna.",
      focus: "Anti-social e Intimo",
      usageContext: "Social media marketing, Home page dell'app"
    },
    {
      text: "L'AI ti ascolta. Hu-Mind ti aiuta a riascoltarti.",
      focus: "Onestà Tecnologica",
      usageContext: "Campagne di lancio, intestazione Manifesto"
    },
    {
      text: "La tua vita non è un feed. Scrivi il tuo romanzo.",
      focus: "Narrativa vs Algoritmo",
      usageContext: "Cartellonistica, Copertine newsletter"
    },
    {
      text: "Un romanzo in cui l'unico autore sei tu.",
      focus: "Evoluzione scritta nel tempo",
      usageContext: "Presentazione dei Capitoli Mensili"
    },
    {
      text: "Le parole volano, Hu-Mind tesse la loro trama.",
      focus: "Strutturazione dei pattern",
      usageContext: "Landing page di presentazione delle Lettere Settimanali"
    },
    {
      text: "Non curiamo la tua mente, le diamo uno specchio nitido.",
      focus: "Etica Clinica & Limiti",
      usageContext: "Sezione Trasparenza, Note nel Piè di pagina"
    },
    {
      text: "Il silenzio che cercavi, nel palmo della tua mano.",
      focus: "Decompressione ed Essenzialità",
      usageContext: "Store d'applicazione (App Store / Google Play)"
    },
    {
      text: "Ogni parola è un tassello del tuo mosaico invisibile.",
      focus: "Pattern di lungo termine",
      usageContext: "Introduzione alla memoria semantica"
    },
    {
      text: "Esporta i vissuti, proteggi i tuoi segreti.",
      focus: "Privacy & Connessione terapeutica",
      usageContext: "Schermata di generazione del report 'Il Ponte'"
    },
    {
      text: "Prima del rumore, c'era il foglio bianco. Riaprilo.",
      focus: "Focus & Poesia della scrittura",
      usageContext: "Email di benvenuto per i nuovi iscritti"
    }
  ],

  // 10 CONCEPT LOGO
  logoConcepts: [
    {
      id: "concepto-1",
      name: "Lo Specchio Sdoppiato (Minimalista Riflettente)",
      iconDescription: "Due linee sottilissime e parallele che si incurvano l'una verso l'altra senza mai toccarsi, creando uno spazio racchiuso ed intimo.",
      geometryAndShape: "Una retta verticale rigida accostata a una linea curva organica, simboleggianti rispettivamente la tecnologia logica e l'anima umana emotiva.",
      colorPalette: ["#3D352E" /* Charcoal */, "#E6DFD5" /* Sand */],
      psychologicalEffect: "Evoca stabilità, bilanciamento psicofisico e riflessione non forzata."
    },
    {
      id: "concepto-2",
      name: "La Trama dell'Ordito (La Lettera Tessuta)",
      iconDescription: "Un monogramma a forma di lettera 'H' composto da filamenti che si intrecciano centralmente evocando un tessuto o una pagina di libro.",
      geometryAndShape: "Design reticolare con raccordi curvi, a riprendere l'idea dei fili sottili dei pensieri cuciti insieme dall'applicazione.",
      colorPalette: ["#A3785E" /* Warm Clay */, "#FBFBF9" /* Pure Cream */],
      psychologicalEffect: "Trasmette sicurezza, senso di coesione interna e cura artigianale delle proprie memorie."
    },
    {
      id: "concepto-3",
      name: "La Foglia di Salvia Sospesa (Natura e Silenzio)",
      iconDescription: "Una silhouette di singola foglia lanceolata di salvia stilizzata, orientata verso l'alto con un punto sottostante.",
      geometryAndShape: "Un ovale appuntito asimmetrico fluttuante sopra un cerchio perfetto, minimalista ed geometricamente pulito.",
      colorPalette: ["#4F5E52" /* Sage Moss */, "#F4F0EA" /* Ivory Sand */],
      psychologicalEffect: "Senso di quiete biologica, respiro profondo e assenza di ansia da prestazione."
    },
    {
      id: "concepto-4",
      name: "L'Eclissi Concava (La Luce Emergente)",
      iconDescription: "Un cerchio opaco d'argilla parzialmente sormontato da una mezzaluna di sabbia luminosa che ne rivela solo i contorni.",
      geometryAndShape: "Intersezione di due cerchi con offset calibrato, richiamando l'archetipo dell'integrazione dell'ombra psicologica.",
      colorPalette: ["#3D352E" /* Dark Coal */, "#BF9780" /* Soft Copper */],
      psychologicalEffect: "Profondità interiore, rispetto per il rimosso e accettazione delle proprie zone oscure."
    },
    {
      id: "concepto-5",
      name: "Il Ponte Lineare (Armonia Clinica)",
      iconDescription: "Un ponte a campata singola a filo di terra, composto da tre linee orizzontali accorciate che simboleggiano i passaggi del report.",
      geometryAndShape: "Segmenti retti paralleli che superano un vuoto astratto, trasmettendo l'idea di connessione protetta col proprio terapeuta.",
      colorPalette: ["#4A5A5C" /* Deep Slate */, "#E3DAC9" /* Ceramic Cream */],
      psychologicalEffect: "Affidabilità tecnica, rigore metodologico e tranquillità clinica."
    },
    {
      id: "concepto-6",
      name: "L'Anello Aperto di Zen (L'Incompiuto)",
      iconDescription: "Una spazzolata circolare ad inchiostro nero che non si chiude completamente, lasciando fluire l'aria all'interno.",
      geometryAndShape: "Una silhouette ad arco asimmetrico disegnata a mano, digitalizzata ed inserita in un quadrato pulito.",
      colorPalette: ["#3D352E" /* Charcoal */, "#FAF8F5" /* Paper White */],
      psychologicalEffect: "Accettazione dell'imperfezione, rifiuto del giudizio critico e fluidità emotiva."
    },
    {
      id: "concepto-7",
      name: "Il Prisma Trasparente (La Lente)",
      iconDescription: "Un triangolo equilatero dalle linee sottilissime nel quale entra una linea obliqua spezzata che ne esce sdoppiata e parallela.",
      geometryAndShape: "Poligoni geometrici vettoriali puri e spessori uniformi.",
      colorPalette: ["#2C3E3F" /* Pine Blue */, "#E6DFD5" /* Sand */],
      psychologicalEffect: "Comprensione intellettuale, ordine mentale e scomposizione delle preoccupazioni caotiche."
    },
    {
      id: "concepto-8",
      name: "La Clessidra Orizzontale (Il Tempo Rallentato)",
      iconDescription: "Una clessidra adagiata su un fianco, dove i granelli di sabbia si muovono lentamente in linea orizzontale anziché cadere vertiginosamente.",
      geometryAndShape: "Icona ad ampolle contrapposte simmetriche ad asse ruotato, con curve smussate.",
      colorPalette: ["#8C7355" /* Ochre Earth */, "#FDFBF7" /* Off-White */],
      psychologicalEffect: "Umanizzazione del tempo, disattivazione dell'urgenza e riconciliazione con l'attesa."
    },
    {
      id: "concepto-9",
      name: "Il Monolite Saggio (Ancoraggio)",
      iconDescription: "Un rettangolo di pietra verticale, con un angolo delicatamente smussato, che si erge solido su di una superficie sabbiosa.",
      geometryAndShape: "Un blocco solido geometrico con baricentro basso e linee smussate per attenuare la durezza.",
      colorPalette: ["#5C554F" /* Warm Gray */, "#D9C3B0" /* Soft Peach */],
      psychologicalEffect: "Presenza, radicamento emotivo nel presente, resistenza alle fluttuazioni dello stress."
    },
    {
      id: "concepto-10",
      name: "Le Tre Pietre in Equilibrio (Cairn)",
      iconDescription: "Tre piccoli ciottoli levigati dall'acqua sovrapposti in asse instabile ma bilanciato, a simboleggiare mente, corpo e parola.",
      geometryAndShape: "Tre ellissi organiche sovrapposte con baricentro allineato di precisione.",
      colorPalette: ["#3E4E50" /* Ocean Slate */, "#DFD5C6" /* Pebble Beige */, "#EFECE6" /* Pearl Cream */],
      psychologicalEffect: "Evoca pace interiore, armonia ecologica e la ricerca costante della stabilità."
    }
  ],

  // SIGNIFICATO PSICOLOGICO PROFONDO
  psychologicalMeaning: {
    coreArchetype: "Il Saggio (The Sage)",
    subArchetype: "L'Innocente / La Guida Protettiva (The Guardian / The Innocent)",
    cognitiveDecompression: "Hu-Mind agisce abbassando la carica allostatica generata dalla frammentazione dell'attenzione. Attraverso la scrittura non filtrata, l'utente esternalizza la memoria di lavoro (esternalizzazione cognitiva), riducendo i loop di rimuginio. L'assenza di metriche sociali (like, visualizzazioni, commenti) elimina l'attivazione del sistema dopaminergico legato all'approvazione, sostituendola con un sistema di ricompensa endogeno e autoriferito.",
    emotionalResonance: "L'uso della narrazione in terza persona, prodotta dalle Lettere Settimanali di Consapevolezza, attiva il fenomeno psicologico dell'auto-distanziamento salutare (self-distancing). Leggere la sintesi dei propri vissuti come se si trattasse della lettera di un amico saggio permette di ricomporre la propria coerenza identitaria, disattivando temporaneamente l'amigdala e stimolando le aree prefrontali dedicate all'introspezione e all'autocompassione etica."
  },

  // CONFRONTO CON I COMPETITOR
  competitorComparison: [
    {
      competitor: "Headspace / Calm",
      approach: "Meditazione guidata commerciale rapida, gamification spinta, tracking di strisce di utilizzo giornaliere ansiogene.",
      weakSpot: "Tratta la mente come una metrica da ottimizzare. Troppo rumore di notifiche e commercializzazione del relax.",
      huMindAdvantage: "Nessuna voce artificiale che ti dice come respirare. Hu-Mind ti dà uno spazio di silenzio e carta bianca, lavorando sulla tua reale ed esatta produzione verbale ed emotiva."
    },
    {
      competitor: "Notion / App di Note generiche",
      approach: "Foglio bianco organizzato in database e tabelle. Struttura iper-produttiva, analitica e fredda.",
      weakSpot: "Manca di empatia e comprensione. Diventa facilmente un altro dovere lavorativo da compilare o disorganizzare.",
      huMindAdvantage: "Non è un archivio di note ma una penna viva. Ti restituisce senso e trama unificata attraverso risonanze letterarie calde, senza chiederti di fare il database designer della tua vita."
    },
    {
      competitor: "Day One / Diario Digitale classico",
      approach: "Archiviazione cronologica di pensieri, foto e geolocalizzazioni per nostalgici del passato.",
      weakSpot: "Accatastamento asettico di ricordi. Non c'è un'analisi semantica o una restituzione ermeneutica dei propri pattern inconsci.",
      huMindAdvantage: "Non archivia passivamente, ma connette attivamente. Rileva i bias cognitivi nel tempo e tesse relazioni storiche tra ieri e oggi, proponendo lettere ed esportazioni cliniche pulite (Il Ponte)."
    }
  ],

  // SCELTA FINALE CONSIGLIATA
  recommendedChoice: {
    tagline: "Le persone prima delle etichette",
    slogan: "L'AI ti ascolta. Hu-Mind ti aiuta a riascoltarti.",
    logoConceptName: "L'Anello Aperto di Zen (L'Incompiuto)",
    reasoning: "Questa combinazione d'eccellenza unisce l'etica profonda di rimettere l'essere umano al di sopra di qualsiasi etichetta o diagnostica rigida ('Le persone prima delle etichette') con la sacralità imperfetta dell'Ensō Zen (l'Anello Aperto). Il logo dell'Ensō rappresenta l'attimo di quiete interiore e la bellezza dell'incompiutezza: accoglie il flusso asimmetrico e caotico delle parole offrendo uno spazio protetto di ascolto, senza racchiudere l'utente in formule prefissate.",
    manifestoExcerpt: "«Hu-Mind non è una cura, ma una presenza. Non ti chiede di essere felice, ma di essere presente. Scrivi la tua verità nuda, noi ne custodiamo la melodia profonda nel tempo, pronti a mostrartela ogni settimana come un dono di pura e limpida chiarezza.»"
  }
};

export interface CreativeDirectorSlogan {
  text: string;
  focus: string;
  truth: string;
  scores: {
    memorability: number;
    differentiation: number;
    founderPotential: number;
  };
  screenshotReason: string;
  unGenericCheck: string;
}

export const CREATIVE_DIRECTOR_SLOGANS: CreativeDirectorSlogan[] = [
  {
    text: "Dici a Siri come ti chiami. Ma ti ricordi chi sei?",
    focus: "Tecnologia vs Identità",
    truth: "Deleghiamo l'interazione intima a risponditori automatici standardizzati, perdendo l'auto-ascolto profondo.",
    scores: { memorability: 9, differentiation: 10, founderPotential: 9 },
    screenshotReason: "Fa sentire il contrasto ridicolo tra la dipendenza dagli assistenti vocali esterni e l'assoluta ignoranza interna.",
    unGenericCheck: "Nessuna parola vietata. Nessuna vuota promessa di crescita. Solo una domanda secca che toglie il fiato."
  },
  {
    text: "Passi ore ad addestrare l'algoritmo di TikTok. Ma la tua testa chi la allena?",
    focus: "Comportamento Digitale vs Scrittura Attiva",
    truth: "Investiamo un'energia cognitiva impressionante nel profilare i feed social, lasciando in totale abbandono i nostri pensieri reali.",
    scores: { memorability: 10, differentiation: 9, founderPotential: 10 },
    screenshotReason: "Perfetto per essere condiviso su Instagram o Twitter da sviluppatori o creativi affaticati dall'economia dell'attenzione.",
    unGenericCheck: "Oppone l'addestramento dell'algoritmo (gergo quotidiano reale) alla pigrizia emotiva della mente."
  },
  {
    text: "Nessuna chat con l'AI ti salverà da te stesso.",
    focus: "Il Paradosso del Compagno Virtuale",
    truth: "I chatbot compiacenti alimentano l'illusione di un dialogo terapeutico magico, quando solo tu puoi guardare la tua veridicità.",
    scores: { memorability: 10, differentiation: 10, founderPotential: 10 },
    screenshotReason: "Un'osservazione radicale e contro-corrente che rompe l'hype tecnologico ridicolo che circonda l'intelligenza artificiale.",
    unGenericCheck: "Demolisce frontalmente l'illusione delle chat-amichevoli 'salvifiche', elevando Hu-Mind a mero specchio inespressivo."
  },
  {
    text: "Scrivi un'email di scuse al capo in 5 minuti. Ma non trovi mai 2 minuti per dirti la verità.",
    focus: "La Sottomissione Aziendale",
    truth: "Siamo terrorizzati dall'errore sul lavoro e iper-veloci nelle formalità altrui, ma rinviamo all'infinito il nostro resoconto psichico.",
    scores: { memorability: 9, differentiation: 9, founderPotential: 9 },
    screenshotReason: "Condivisibile all'istante su LinkedIn da chiunque soffra di burnout da ufficio o sindrome dell'impostore.",
    unGenericCheck: "Usa la dinamica concreta dell'ufficio ('scuse al capo', 'email') invece della solita melensa spiritualità."
  },
  {
    text: "La tua banca conosce le tue spese. Google le tue ricerche. Tu cosa sai di te?",
    focus: "Sorveglianza vs Solitudine Conoscitiva",
    truth: "Il capitalismo della sorveglianza sa tutto di noi, mentre noi stessi andiamo avanti a tentoni ignorando i nostri loop mentali.",
    scores: { memorability: 10, differentiation: 10, founderPotential: 9 },
    screenshotReason: "Un parallelo formidabile tra la sorveglianza corporativa di massa e la nostra totale sottomissione inconscia.",
    unGenericCheck: "Aggredisce la pigrizia intellettuale associando giganti tecnologici mondiali all'analfabetismo emotivo personale."
  },
  {
    text: "Hai 500 amici online. Eppure alle tre di notte scrivi solo al motore di ricerca.",
    focus: "Solitudine Moderna",
    truth: "Il paradosso della iper-connessione ci rende incapaci di confidarci, portandoci a fare query disperate e solitarie su Google nella notte.",
    scores: { memorability: 10, differentiation: 9, founderPotential: 9 },
    screenshotReason: "Colpisce con una precisione chirurgica l'esatta sensazione di solitudine e disperazione del vuoto digitale notturno.",
    unGenericCheck: "Nessun accenno clinico, solo un'istantanea fotografica del comportamento notturno in cui tutti si riconoscono."
  },
  {
    text: "Non è un diaro segreto. È il libro che hai smesso di leggere: te stesso.",
    focus: "Scrittura Intima vs Infantilizzazione",
    truth: "Evitiamo di scrivere di noi perché associamo il diario a un vezzo infantile o adolescenziale, dimenticando che è l'unica vera mappa d'ascolto.",
    scores: { memorability: 9, differentiation: 9, founderPotential: 8 },
    screenshotReason: "Ribilancia l'idea del diario terapeutico restituendogli dignità letteraria ed intellettuale di altissimo livello.",
    unGenericCheck: "Sostituisce il sentimentalismo infantile con la metafora letteraria ed esistenziale della lettura personale."
  },
  {
    text: "Se un'app ti regala notifiche ogni 10 minuti, non ti sta curando. Ti sta usando.",
    focus: "Critica ai Giganti della Calma Commerciale",
    truth: "Le applicazioni di mindfulness commerciali ricreano lo stesso identico circolo dopaminergico dei social, per trattenerti a bordo.",
    scores: { memorability: 9, differentiation: 10, founderPotential: 10 },
    screenshotReason: "Un attacco feroce e intelligente alle grandi app di rilassamento che svela il loro inganno industriale.",
    unGenericCheck: "Si pone come l'antidoto fiero e silenzioso, a zero notifiche invasive, contro l'invadenza commerciale."
  },
  {
    text: "Stai ancora cercando la risposta fuori, come se non l'avessi già scritta ieri.",
    focus: "Presenza Temporale",
    truth: "Cerchiamo continuamente risposte preconfezionate da guru o psicologi esterni, ignorando che nel nostro passato si nascondono già tutte le chiavi d'accesso.",
    scores: { memorability: 9, differentiation: 9, founderPotential: 9 },
    screenshotReason: "Un promemoria di saggezza endogena che fa riflettere sulla potenza della propria scrittura nel tempo.",
    unGenericCheck: "Eradica il concetto di guru esterno, riportando il baricentro dell'esperienza sulla parsimonia di ascoltarsi."
  },
  {
    text: "L'algoritmo sa cosa vuoi comprare. Noi sappiamo solo come l'hai detto.",
    focus: "Analisi Semantica vs Profilazione Spia",
    truth: "I sistemi di AI moderni estraggono dati per venderti prodotti; Hu-Mind estrae risonanze linguistiche solo per farti comprendere il tuo umore.",
    scores: { memorability: 9, differentiation: 10, founderPotential: 9 },
    screenshotReason: "Definisce in modo impeccabile il posizionamento etico di Hu-Mind: l'AI come specchio semantico, mai come spia commerciale.",
    unGenericCheck: "Inscatola il contrasto tra l'AI predittiva e l'AI ermeneutica focalizzata interamente sulla forma del sentimento umano."
  }
];
