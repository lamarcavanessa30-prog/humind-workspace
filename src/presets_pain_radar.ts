import { PainRadarReport } from "./types";

export const PAIN_PRESETS = [
  {
    id: "preset-streak-shame",
    name: "La Dittatura delle Streak & Autocritica (Stoic, Daylio, Reflectly)",
    source: "Reddit r/Journaling & App Store Reviews",
    competitors: ["Stoic", "Daylio", "Reflectly"],
    text: `User 1: "I missed one day of journaling on Stoic after 184 days. The app sent me a notification saying 'Streak broken!' with a sad emoji. I felt this immediate wave of anxiety and failure. I literally deleted the app. I shouldn't feel guilty about missing a day of self-reflection. It defeats the whole purpose."
User 2: "Daylio's reminders are starting to feel like a manager checking on my deadlines. 'How is your day? Log it now!' It's turned self-care into a chore. If I skip a day, the blank circle of my mood map just stares at me like an unfinished homework assignment. It actually makes me feel worse on bad days."
User 3: "Reflectly's daily prompt was: 'What are you grateful for today?' I had just lost my job. I couldn't think of anything and when I closed the app, it told me I missed my daily check-in. It feels like forced toxic positivity. There is no space for actual nuance or silence, just ticking boxes."`
  },
  {
    id: "preset-ai-cheerleader",
    name: "Allergia da AI-Therapist e Ottimismo Plastico (Rosebud, Mindsera)",
    source: "Reddit r/ADHD & r/Anxiety",
    competitors: ["Rosebud", "Mindsera"],
    text: `User 1: "Tried Rosebud. The AI keeps responding with things like: 'That sounds incredibly hard, but you're so strong! Remember to embrace self-care today!' It sounds like a corporate HR rep reading from a script. It's so creepy and empty. I don't want a machine to be my cheerleader. It feels so invalidating."
User 2: "Mindsera analyzed my journal entries and told me I have a 'cognitive distortion of catastrophizing.' Thanks, robot therapist. Now I feel labeled and medically pathologized by an algorithm. There's no deep wisdom here, just some standard prompt engineering regurgitating CBT checklists."
User 3: "These AI journals always try to 'fix' my feelings. If I write 'I'm exhausted and lonely,' it immediately tries to solve it with a 5-step bulleted list. Shut up! Sometimes I just want to hear my own voice reflected without being coached on how to optimize my breathing or rearrange my desk."`
  },
  {
    id: "preset-corporate-numbness",
    name: "La Corruzione Commerciale del Silenzio (Calm, Headspace)",
    source: "Reddit r/Meditation & App Store Reviews",
    competitors: ["Calm", "Headspace"],
    text: `User 1: "Headspace's new interface is a mess of colorful cartoon bubbles and celebrity guided sessions. It has become a dopamine playground of mindfulness. I open the app to escape screens and digital noise, and it hits me with badges, streaks, and pushy subscriptions. It's the commodification of silence."
User 2: "Calm feels sterile. They have 'Sleep Stories' read by movie stars and ambient noise that sounds like a loops playlist. It caters to commercial exhaustion. If you want to sit with actual psychological distress, it offers no resources—just shiny wellness hacks to keep you paying the annual fee."
User 3: "The mindfulness industry is lying to us. They treat meditation like a gym membership. 'Do 10 minutes of Calm to be 10% happier.' It completely strips away the radical, uncomfortable core of sitting with yourself, turning it into another tool for capitalistic productivity."`
  }
];

export const INITIAL_PAIN_REPORTS: PainRadarReport[] = [
  {
    id: "report-streak-guilt",
    timestamp: "2026-06-22T21:15:00Z",
    datasetName: "Disertori della Streak & Autocritica Coatta",
    rawInputText: `User 1: "I missed one day of journaling on Stoic after 184 days. The app sent me a notification saying 'Streak broken!' with a sad emoji. I felt this immediate wave of anxiety and failure. I literally deleted the app..."`,
    topTenPains: [
      {
        id: "pain-streak-guilt-1",
        title: "Ansia da Performance da 'Streak Broken'",
        sourceAppOrChannel: "Stoic - App Store",
        verbatimSource: "I missed one day of journaling on Stoic after 184 days. The app sent me a notification saying 'Streak broken!' with a sad emoji. I felt this immediate wave of anxiety and failure.",
        explicitPain: "Il contatore di costanza azzerato genera un senso di fallimento improvviso.",
        hiddenPain: "Trasferimento delle metriche di performance lavorativa e sportiva (Gamification) nei territori intimi della salute mentale.",
        emotionalCost: "Guilt (Colpa), inadeguatezza, vergogna autogestita, sensazione di aver vanificato mesi di sforzo in sole 24 ore.",
        timeCost: "Perdita istantanea di mesi di investimenti quotidiani (184 giorni azzerati in un secondo).",
        socialCost: "Nessun impatto diretto, ma internalizzazione di un isolamento auto-punitivo.",
        psychologicalCost: "Feticismo della costanza formale che boicotta l'onestà dello stato emotivo interiore.",
        severityScore: 9
      },
      {
        id: "pain-streak-guilt-2",
        title: "Notifiche Incalzanti come Solleciti Professionali",
        sourceAppOrChannel: "Daylio - Reddit",
        verbatimSource: "Daylio's reminders are starting to feel like a manager checking on my deadlines. 'How is your day? Log it now!' It's turned self-care into a chore.",
        explicitPain: "Promemoria automatici e intrusivi vissuti come solleciti o scadenze d'ufficio.",
        hiddenPain: "La digitalizzazione coatta del benessere che si veste da burocrazia emotiva quotidiana.",
        emotionalCost: "Risentimento verso l'oggetto tecnologico, sensazione di oppressione e monitoraggio costante.",
        timeCost: "Interruzione cognitiva indotta da micro-notifiche ripetute durante la giornata.",
        socialCost: "Aliena l'attenzione del soggetto dai contesti sociali reali per riversarla all'interno di una checklist.",
        psychologicalCost: "Stanchezza da decisione e burocratizzazione del proprio respiro emozionale.",
        severityScore: 8
      },
      {
        id: "pain-streak-guilt-3",
        title: "La Macchia Grigia dell'Incompletezza (Mood Map Vuota)",
        sourceAppOrChannel: "Daylio - Reddit",
        verbatimSource: "If I skip a day, the blank circle of my mood map just stares at me like an unfinished homework assignment.",
        explicitPain: "La mappatura visiva del proprio umore punisce l'utente per i giorni di assenza.",
        hiddenPain: "Design coercitivo basato sulla completezza geometrica che mal sopporta le pause o i momenti di buio emotivo.",
        emotionalCost: "Percezione del proprio stato psicologico come incompleto o non registrato, ansia da prestazione estetica.",
        timeCost: "Impegno mentale costante richiesto per mantenere l'estetica ordinata del database.",
        socialCost: "Nessuno.",
        psychologicalCost: "Sensazione che un giorno non catalogato sia un giorno perduto o privo di valore cognitivo.",
        severityScore: 7
      },
      {
        id: "pain-streak-guilt-4",
        title: "Toxic Gratitude forzata sui Momenti di Crisi",
        sourceAppOrChannel: "Reflectly - App Store",
        verbatimSource: "Reflectly's daily prompt was: 'What are you grateful for today?' I had just lost my job. I couldn't think of anything. It feels like forced toxic positivity.",
        explicitPain: "Prompt algoritmici incapaci di riconoscere o ospitare contesti di dolore e lutto.",
        hiddenPain: "Commercializzazione della psicologia positiva che impone la felicità come dovere morale.",
        emotionalCost: "Senso di inadeguatezza per non saper provare gratitudine, alienazione dalle proprie reali risonanze dolorose.",
        timeCost: "Sforzo per inventare risposte fittizie pur di placare il guardiano virtuale.",
        socialCost: "Rinforzo del tabù sociale che vieta la manifestazione pubblica della tristezza e del fallimento.",
        psychologicalCost: "Dissonanza cognitiva tra lo stato d'animo reale e l'ottimismo obbligatorio richiesto dall'applicazione.",
        severityScore: 8
      }
    ],
    topTenOpportunities: [
      {
        id: "opp-pain-streak-1",
        title: "Il Bando Tassativo dei Contatori Numerici di Streak",
        painTargeted: "L'ansia da performance emotiva causata dai counter quotidiani delle app concorrenti (Stoic, Daylio).",
        huMindDifferentiationStrategy: "Eliminare programmaticamente qualsiasi meccanismo di costanza quantitativa. Hu-Mind non chiede costanza numerica e valorizza il ritorno asincrono sporadico come atto di profonda autenticità.",
        antiSloganAlternative: "Niente streak. Niente sensi di colpa. La mente non ha un badge di frequenza."
      },
      {
        id: "opp-pain-streak-2",
        title: "La Lettera Settimanale Speculare Asincrona",
        painTargeted: "Le notifiche incalzanti e la mappatura burocratica dei micro-umori giornalieri.",
        huMindDifferentiationStrategy: "Sostituire i check-in assillanti con un unico momento di restituzione narrativo letterario fine settimana. Il diario non è un foglio presenze, è un testo d'ascolto.",
        antiSloganAlternative: "Non siamo il tuo manager di fiducia. Scrivi quando fa male, non quando scade il timer."
      }
    ],
    topTenFeatures: [
      {
        id: "feat-pain-streak-1",
        name: "Asynchronous Mirror Reflection",
        description: "Un motore di restituzione che non invia notifiche giornaliere ma si limita a riflettere i nodi lessicali accumulati solo quando l'utente sceglie spontaneamente di rientrare.",
        painAddressed: "Stanchezza delle notifiche intrusive e costanti dei concorrenti.",
        humbleLiteralLabel: "Specchio Asincrono",
        priority: "CRITICAL"
      },
      {
        id: "feat-pain-streak-2",
        name: "Precedenza del Dolore Neutro",
        description: "Interfaccia spoglia, priva di icone sorridenti, che accetta esplicitamente la stanchezza e lo smarrimento senza richiedere la compilazione di liste forzate di gratitudine.",
        painAddressed: "Gratitudine tossica e imposizione dell'ottimismo.",
        humbleLiteralLabel: "Accoglienza Neutra dell'Incompletezza",
        priority: "HIGH"
      }
    ]
  },
  {
    id: "report-ai-faker",
    timestamp: "2026-06-22T22:30:00Z",
    datasetName: "Allergia da AI Cheerleader & Robot-Terapisti",
    rawInputText: `User 1: "Tried Rosebud. The AI keeps responding with things like: 'That sounds incredibly hard, but you're so strong! Remember to embrace self-care today!' It sounds like a corporate HR rep reading from a script. It's so creepy and empty..."`,
    topTenPains: [
      {
        id: "pain-ai-faker-1",
        title: "Empatia di Plastica da Risposta Standardizzata",
        sourceAppOrChannel: "Rosebud - Reddit",
        verbatimSource: "The AI keeps responding with things like: 'That sounds incredibly hard, but you're so strong! Remember to embrace self-care today!' It sounds like a corporate HR rep reading from a script.",
        explicitPain: "Risposte condiscendenti, vuote e preconfezionate che ripetono banalità ottimistiche.",
        hiddenPain: "Uso di pattern linguistici simulati che scimmiottano l'ascolto vero senza possederne la capacità di risonanza intellettuale.",
        emotionalCost: "Rabbia fredda, sensazione di essere presi in giro da una macchina, estraniazione emotiva.",
        timeCost: "Tempo perso a digitare sentimenti complessi ricevendone in cambio pacche sulle spalle algoritmiche.",
        socialCost: "Svalutazione del linguaggio di cura reale, che viene confuso con un copione da assistente clienti.",
        psychologicalCost: "Consolidamento del sospetto che anche le relazioni umane siano calcoli e maschere preconfezionate.",
        severityScore: 9
      },
      {
        id: "pain-ai-faker-2",
        title: "Medicazione ed Etichettatura Algoritmica Precoce",
        sourceAppOrChannel: "Mindsera - Reddit",
        verbatimSource: "Mindsera analyzed my journal entries and told me I have a 'cognitive distortion of catastrophizing.' Thanks, robot therapist. Now I feel labeled and medically pathologized.",
        explicitPain: "Ricevere diagnosi psicologiche veloci e superficiali generate da API fredde.",
        hiddenPain: "La riduzione dell'esperienza umana a un elenco di distorsioni cognitive da 'riparare' con il fai-da-te digitale.",
        emotionalCost: "Insicurezza, ansia da deficit, sensazione di essere 'guasti' o da correggere sistematicamente.",
        timeCost: "Tempo speso a difendersi o a razionalizzare definizioni pseudoscientifiche.",
        socialCost: "Medicina autogestita e svalutazione del percorso clinico reale in favore di una diagnosi automatica a basso costo.",
        psychologicalCost: "Patologizzazione del normale lamento umano, trasformando la tristezza in un bug del software di vita.",
        severityScore: 8
      },
      {
        id: "pain-ai-faker-3",
        title: "L'Ossessione di Fissare / Risolvere le Emozioni",
        sourceAppOrChannel: "Rosebud - r/Anxiety",
        verbatimSource: "These AI journals always try to 'fix' my feelings. If I write 'I'm exhausted and lonely,' it immediately tries to solve it with a 5-step bulleted list.",
        explicitPain: "Risoluzione non richiesta di stati d'animo complessi tramite elenchi di cose da fare.",
        hiddenPain: "La dittatura dell'ottimizzazione e del problem solving nei campi in cui serve solo il silenzio o l'ascolto.",
        emotionalCost: "Frustrazione emotiva, isolamento intellettuale, stanchezza causata da compiti e agende aggiuntive.",
        timeCost: "Disperdisce il tempo del rilascio emotivo convertendolo in una checklist di adempimenti operativi.",
        socialCost: "Incapacità crescente di tollerare e ascoltare la tristezza altrui senza offrire banali ricette di efficienza.",
        psychologicalCost: "Interiorizzazione dell'idea che ogni emozione spiacevole sia un problema tecnico da risolvere immediatamente.",
        severityScore: 9
      }
    ],
    topTenOpportunities: [
      {
        id: "opp-ai-faker-1",
        title: "Il Bando degli Elenchi Puntati di Autocura e Cheerleading",
        painTargeted: "I suggerimenti paternalistici e robotici dispensati dai finti assistenti terapeutici.",
        huMindDifferentiationStrategy: "Eliminare qualsiasi forma di problem solving, consigli comportamentali o parole di conforto preconfezionate. Hu-Mind agisce da specchio critico intellettuale, analizzando la struttura letteraria e le contraddizioni del testo.",
        antiSloganAlternative: "Non siamo la tua cheerleader. Siamo il tuo specchio letterario."
      },
      {
        id: "opp-ai-faker-2",
        title: "La Mente come Testo, non come Clinica",
        painTargeted: "L'etichettatura sbrigativa (catastrofismo, distonie) operata dalle app concorrenti.",
        huMindDifferentiationStrategy: "Posizionare l'AI non come psicologo clinico, bensì come critico letterario del proprio lessico. Trattare la narrazione dell'utente con dignità autoriale ed ermeneutica, senza patologie.",
        antiSloganAlternative: "I tuoi pensieri non sono una cartella clinica. Sono un'opera da comprendere."
      }
    ],
    topTenFeatures: [
      {
        id: "feat-ai-faker-1",
        name: "Contradiction Spotlight",
        description: "Un motore di rilevamento discreto che estrae esclusivamente le tensioni logiche e semantiche fra ciò che l'utente scrive oggi e ciò che ha scritto nei mesi scorsi, senza dare alcun consiglio.",
        painAddressed: "AI infantili che vogliono risolvere la tristezza con elenchi puntati.",
        humbleLiteralLabel: "Rilevatore di Incoerenze Personali",
        priority: "CRITICAL"
      },
      {
        id: "feat-ai-faker-2",
        name: "Bullshit Filter Interface",
        description: "Un'opzione attivabile che purga le risposte del sistema da qualsiasi parola vuota riconducibile al gergo del coaching o del benessere plastico.",
        painAddressed: "Cliché motivazionali, ottimismo aziendale.",
        humbleLiteralLabel: "Rimozione dei Cliché Motivazionali",
        priority: "HIGH"
      }
    ]
  }
];
