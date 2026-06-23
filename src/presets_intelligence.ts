import { CompetitorCommunityIntelligence, IntelligenceTrend } from "./types";

export const INITIAL_INTELLIGENCE_VAULT: CompetitorCommunityIntelligence[] = [
  {
    id: "intel-1",
    timestamp: "2026-06-22T20:15:00Z",
    datasetName: "Disertori di Stoic & Daylio (r/Journaling)",
    competitorsInvolved: ["Stoic", "Daylio", "Reflectly"],
    communitiesInvolved: ["r/Journaling", "r/SelfImprovement"],
    rawContentSegment: "Modern journaling apps are basically mental checklists. It tells me my average mood is 3.2 on Tuesdays but does absolutely nothing to help me trace why I get anxious every time my manager posts a Slack update. I am sick of counting days to maintain a streak list. The moment I miss a day, I'm penalized with stressful warnings. I deleted everything. I want a calm reading space, not a gamified productivity trap.",
    competitorScorecard: [
      {
        area: "Tracker Quantitativo dell'Umore",
        status: "GREEN",
        observations: "Graficamente eccellente, i competitor offrono un'interfaccia impeccabile per la compilazione rapida dell'umore o del meteo giornaliero.",
        userVerbatimEvidence: "average mood is 3.2 on Tuesdays"
      },
      {
        area: "Profondità dell'Analisi Qualitativa",
        status: "RED",
        observations: "Fallimento sistemico nel correlare le cause reali profonde (es. ansia indotta da messaggi di lavoro) con l'umore registrato.",
        userVerbatimEvidence: "does absolutely nothing to help me trace why I get anxious every time my manager posts a Slack update"
      }
    ],
    communityInsightsReport: [
      {
        area: "Fatica da Gamification",
        status: "RED",
        observations: "Forte scontento per gli elementi coercitivi di design presi in prestito dalle app di produttività.",
        userVerbatimEvidence: "sick of counting days to maintain a streak list... gamified productivity trap"
      }
    ],
    featureGapAnalysis: [
      {
        area: "Esplorazione Tematica Asincrona",
        status: "RED",
        observations: "Le app esistenti pretendono interazione quotidiana guidata da notifiche, mancando un'elaborazione riflessiva settimanale a freddo.",
        userVerbatimEvidence: "penalized with stressful warnings. I deleted everything"
      }
    ],
    positioningAnalysis: [
      {
        area: "Ipocrisia del Benessere Coercitivo",
        status: "YELLOW",
        observations: "Promuovono la quiete mentale attraverso dinamiche ansiogene di accumulo continuo (streak).",
        userVerbatimEvidence: "calm reading space, not a gamified productivity trap"
      }
    ],
    userComplaintAnalysis: [
      {
        area: "Design Opprimente",
        status: "RED",
        observations: "Le notifiche di avviso streak mettono ansia anziché guarire, trasformando il diario in un lavoro d'ufficio.",
        userVerbatimEvidence: "streaks list... penalized with stressful warnings... feels like a chore"
      }
    ],
    churnAnalysis: [
      {
        area: "Abbandono da Penalità",
        status: "RED",
        observations: "La perdita accidentale di una streak azzera lo sforzo visibile e spinge l'utente alla disinstallazione immediata per frustrazione.",
        userVerbatimEvidence: "The moment I miss a day, I'm penalized with stressful warnings. I deleted everything"
      }
    ],
    emotionalLanguageAnalysis: [
      {
        area: "Pressione Temporale & Risentimento",
        status: "RED",
        observations: "Marcata espressione di stanchezza emotiva indotta da notifiche artificiali.",
        userVerbatimEvidence: "sick of, stressful warnings, anxious, productivity trap"
      }
    ],
    vocabularyAnalysis: [
      {
        area: "Glossario della Diserzione",
        status: "YELLOW",
        observations: "Uso di metafore legate al mondo del lavoro e alla prigionia digitale.",
        userVerbatimEvidence: "mental checklists, productivity trap, penalized"
      }
    ],
    huMindUniqueValue: "Hu-Mind può imporsi militarmente come l'antidoto alla Streak. Dichiarando apertamente l'assenza di contatori numerici di costanza e focalizzando il posizionamento sulla 'Lettera Settimanale speculare asincrona', Hu-Mind intercetta tutti gli utenti fuggiti da Stoic e Daylio stanchi delle liste di controllo mentali."
  },
  {
    id: "intel-2",
    timestamp: "2026-06-21T14:30:00Z",
    datasetName: "Ansia da Diagnosi & Chatbot AI (r/ADHD / r/Anxiety)",
    competitorsInvolved: ["Mindsera", "Rosebud", "Replika", "Wysa"],
    communitiesInvolved: ["r/ADHD", "r/Anxiety", "r/MentalHealth"],
    rawContentSegment: "I tried using those fancy AI journal apps that analyze your thoughts. It is so creepy. When I write about my ADHD struggle or executive dysfunction, the AI chatbot jumps in with generic bullet points and clinical diagnostics. 'It sounds like you are experiencing moderate depression.' Or 'Here are 4 tips to organize your desk.' I don't want a robot therapist or a cheerleader giving me empty, cheerful productivity hacks. It feels incredibly invalidating. I want to search and notice my own loops, not be analyzed by a mediocre machine that sounds like a corporate HR representative.",
    competitorScorecard: [
      {
        area: "Risposta AI istantanea",
        status: "GREEN",
        observations: "L'AI dei competitor risponde istantaneamente (meno di 1 secondo) producendo testi lunghi e ordinati.",
        userVerbatimEvidence: "AI chatbot jumps in... fancy AI journal apps"
      },
      {
        area: "Empatia e Rilevanza Linguistica",
        status: "RED",
        observations: "Le risposte preconfezionate ricordano il linguaggio ipocrita delle risorse umane aziendali, sminuendo il dolore.",
        userVerbatimEvidence: "mediocre machine that sounds like a corporate HR representative... empty, cheerful productivity hacks"
      }
    ],
    communityInsightsReport: [
      {
        area: "Rifiuto della Terapia Sostitutiva",
        status: "RED",
        observations: "I membri di r/ADHD e r/Anxiety rigettano l'algoritmo che fa finta di essere un terapeuta umano.",
        userVerbatimEvidence: "don't want a robot therapist... feels incredibly invalidating"
      }
    ],
    featureGapAnalysis: [
      {
        area: "Specchio Semantico Neutro",
        status: "RED",
        observations: "Nessun competitor offre uno specchio letterario puro; tutti tentano la diagnosi pseudoclinica frettolosa.",
        userVerbatimEvidence: "I want to search and notice my own loops, not be analyzed by a mediocre machine"
      }
    ],
    positioningAnalysis: [
      {
        area: "Manipolazione della Relazione Parasociale",
        status: "YELLOW",
        observations: "I chatbot tentano di fingersi caldi, ma scivolano all'istante in cliché di coaching spicciolo.",
        userVerbatimEvidence: "moderately depressed... cheerleader giving me empty, cheerful productivity hacks"
      }
    ],
    userComplaintAnalysis: [
      {
        area: "Invalidazione dell'Esperienza",
        status: "RED",
        observations: "Le liste puntatizzate di suggerimenti scavalcano la fase di ascolto e suonano insultanti per chi ha l'ADHD.",
        userVerbatimEvidence: "organize your desk... incredibly invalidating"
      }
    ],
    churnAnalysis: [
      {
        area: "Rigetto da Estraniamento",
        status: "RED",
        observations: "L'utente abbandona non appena percepisce l'algoritmo come invadente o pseudo-clinico.",
        userVerbatimEvidence: "creepy. When I write about my ADHD struggle... I ended up deleting"
      }
    ],
    emotionalLanguageAnalysis: [
      {
        area: "Senso di Alienazione",
        status: "RED",
        observations: "Uso di termini legati al grottesco o all'estraniamento robotico.",
        userVerbatimEvidence: "creepy, incredibly invalidating, mediocre machine, empty"
      }
    ],
    vocabularyAnalysis: [
      {
        area: "Lessico Anti-Coaching",
        status: "RED",
        observations: "Utilizzo di etichette spregiative per screditare l'AI dei competitor.",
        userVerbatimEvidence: "corporate HR representative, robot therapist, cheerleader, empty hacks"
      }
    ],
    huMindUniqueValue: "Qui Hu-Mind ha una prateria competitiva: il nostro bando tassativo delle risposte terapeutiche istantanee e l'adozione di un'analisi linguistica-letteraria neutra asincrona (la mente come testo letterario, non come malata da curare) risuona intimamente con r/ADHD e r/Anxiety, che odiano i chatbot-giocattolo pronti a dispensare elenchi puntati su come organizzare la scrivania."
  }
];

export const INITIAL_INTELLIGENCE_TRENDS: IntelligenceTrend[] = [
  {
    id: "trend-1",
    title: "La Rivolta contro la Streak-Gamification",
    description: "I clienti stanchi fuggono da Daylio, Habitica e Stoic a causa della pressione inflitta per mantenere strisce giornaliere consecutive. Vedono l'esame interiore come un dovere dopaminergico ed ansioso.",
    category: "unmet_need",
    sentimentIndicator: "RED",
    evidenceQuotes: [
      "I am sick of counting days to maintain a streak",
      "I get penalized with stressful warnings and ended up deleting",
      "Writing feels like a chore"
    ]
  },
  {
    id: "trend-2",
    title: "Rigetto dei Robot-Psicologi AI",
    description: "Forte ondata di ostilità nei confronti dei chatbot AI generativi che simulano empatia pseudoclinica o offrono consigli paternalistici istantanei (l'effetto 'HR corporativo').",
    category: "competitor_weakness",
    sentimentIndicator: "RED",
    evidenceQuotes: [
      "I don't want a robot therapist",
      "incredibly invalidating AI cheerleader",
      "sounds like a corporate HR representative"
    ]
  },
  {
    id: "trend-3",
    title: "Mantra dei Grafici Emotivi Inutili",
    description: "Il tracciamento dei sentimenti basato su scale cartesiane da 1 a 5 o punteggi numerici medi sta venendo decostruito dagli utenti qualificati come privo di utilità strategica.",
    category: "unmet_need",
    sentimentIndicator: "YELLOW",
    evidenceQuotes: [
      "average mood is 3.4 on Wednesdays. What am I supposed to do with that?",
      "pretty but totally useless graphs"
    ]
  }
];

export const COMMUNITY_PRESETS = [
  {
    id: "preset-adhd-1",
    name: "Feedback r/ADHD — Mancanza di Executive Function",
    competitors: ["Rosebud", "Mindsera", "Stoic"],
    source: "r/ADHD",
    text: "I download these journaling apps hoping they'll clear my head. Instead, they demand 10 screens of cognitive load to set up. 'Pick your emojis! Write your 5 daily goals!' By day 3 I completely forget and my phone starts buzzing like an angry alarm clock. 'You've broken your chain! Write why!' It's insane. Why can't we have an app that doesn't scream at you or make you fill out forms? It's like they're built by hyperactive productivity gurus for other gurus, not for someone whose brain is already spinning at 1000mph. I just want a single clean text area and a quiet notification only once a week to tell me what patterns my words produced, without telling me to organize my room."
  },
  {
    id: "preset-autism-1",
    name: "Feedback r/Autism — L'artificialità del Chatbot",
    competitors: ["Replika", "Wysa", "Rosebud"],
    source: "r/AutisticAdults",
    text: "I hate interacting with conversational AI. It speaks with this creepy, toxic positivity that no real human displays. It's masking. It uses all the empty therapy talk like 'grief journey' or 'unconditional positive feedback'. Writing a entry shouldn't feel like negotiating with a customer service bot. It triggers my uncanny valley. I want to log my daily special interests and sensory overloads as raw telemetry without some silicon entity telling me how brave I am."
  },
  {
    id: "preset-daylio-1",
    name: "Recensioni App Store — Churn da Quantificazione",
    competitors: ["Daylio", "Reflectly"],
    source: "App Store",
    text: "Daylio has nice colors but my mood is not a number. Tracking 4/5 or 2/5 stars every day has turned my self-reflection into a cold spreadsheet. It's like counting my mental heartbeats. And for what? So the app can draw me a chart showing that Mondays are bad. That is not an insight, it is a calendar fact! I want a system that reads my actual descriptive written notes and connects them to my past. Help me read myself, don't draft charts like my boss's quarterly report."
  }
];
