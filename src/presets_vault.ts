export interface VaultItem {
  id: string;
  section: "core_memory" | "voice_of_customer" | "intelligence" | "narrative" | "campaigns" | "learning";
  category: string; // e.g. "Voice", "Reddit Post", "Pain Report", "Brand DNA", "Approved Anti-Slogan"
  title: string;
  content: string;
  metadata: {
    source?: string;
    timestamp: string;
    confidence?: number;
    verbatimQuote?: string;
    relatedItems?: string[]; // IDs of related items
    status?: "winning" | "failed" | "active" | "draft" | "deprecated";
  };
}

export const INITIAL_VAULT_ITEMS: VaultItem[] = [
  // SECTION 1: CORE MEMORY
  {
    id: "core-dna",
    section: "core_memory",
    category: "Brand DNA",
    title: "Hu-Mind Ontological Mirror Strategy",
    content: "Hu-Mind non è un diario di autocura, né un assistente terapeutico automatizzato. È uno specchio speculativo che rivela al soggetto le incoerenze, i circoli viziosi linguistici e i cliché esistenziali annidati nel proprio discorso quotidiano.",
    metadata: {
      timestamp: "2026-06-20T10:00:00Z",
      confidence: 100
    }
  },
  {
    id: "core-manifesto-1",
    section: "core_memory",
    category: "Manifesto",
    title: "Manifesto delle Crepe Nazionali",
    content: "L'intelligenza artificiale ascolta solo per rispondere o compilare database di umori preconfezionati. Hu-Mind costringe la persona ad ascoltarsi nel silenzio del testo, tracciando non ciò che desidera essere, ma ciò che nasconde a se stessa.",
    metadata: {
      timestamp: "2026-06-20T10:05:00Z",
      confidence: 100
    }
  },
  {
    id: "core-forbidden-vocab",
    section: "core_memory",
    category: "Forbidden Language",
    title: "Espulsione dei Cliché di Crescita Industriale",
    content: "BANDITO per sempre il gergo dell'empowerment e del coaching: 'sfatare i miti', 'sbloccare il proprio potenziale', 'la versione migliore di te', 'wellness', 'mindfulness kit', 'success', 'vivere senza limiti'. Chiunque usi questi termini nel codice o nel posizionamento sta inquinando Hu-Mind con slop commerciale.",
    metadata: {
      timestamp: "2026-06-20T10:10:00Z",
      confidence: 100
    }
  },
  {
    id: "core-approved-vocab",
    section: "core_memory",
    category: "Approved Language",
    title: "Lessico Autentico di Analisi",
    content: "Lessico approvato: 'contraddizione', 'circuito semantico chiudente', 'specchio oracolare', 'silenzio asincrono', 'costo psicologico', 'onestà clinica', 'crepa psicologica', 'buio interiore'.",
    metadata: {
      timestamp: "2026-06-20T10:12:00Z",
      confidence: 100
    }
  },

  // SECTION 2: VOICE OF CUSTOMER (Raw, unparaphrased)
  {
    id: "voc-reddit-1",
    section: "voice_of_customer",
    category: "Reddit Post",
    title: "Dittatura della Streak di Stoic",
    content: "I missed one day of journaling on Stoic after 184 days. The app sent me a notification saying 'Streak broken!' with a sad emoji. I felt this immediate wave of anxiety and failure. I literally deleted the app. I shouldn't feel guilty about missing a day of self-reflection.",
    metadata: {
      source: "Reddit r/Journaling",
      timestamp: "2026-06-21T14:30:00Z",
      confidence: 95,
      verbatimQuote: "The app sent me a notification saying 'Streak broken!' with a sad emoji. I felt this immediate wave of anxiety and failure."
    }
  },
  {
    id: "voc-appstore-2",
    section: "voice_of_customer",
    category: "App Store Review",
    title: "Mindsera Pathologizing Algoritms",
    content: "Mindsera analyzed my journal entries and told me I have a 'cognitive distortion of catastrophizing.' Thanks, robot therapist. Now I feel labeled and medically pathologized by an algorithm. There's no deep wisdom here, just some standard prompt engineering regurgitating CBT checklists.",
    metadata: {
      source: "App Store - Mindsera",
      timestamp: "2026-06-22T09:15:00Z",
      confidence: 90,
      verbatimQuote: "Thanks, robot therapist. Now I feel labeled and medically pathologized by an algorithm."
    }
  },
  {
    id: "voc-reddit-3",
    section: "voice_of_customer",
    category: "Reddit Post",
    title: "Falsità da AI Cheerleader",
    content: "The AI on Rosebud keeps responding with things like: 'That sounds incredibly hard, but you're so strong! Remember to embrace self-care today!' It sounds like a corporate HR rep reading from a script. It's so creepy and empty. I don't want a machine to be my cheerleader. It feels so invalidating.",
    metadata: {
      source: "Reddit r/ADHD",
      timestamp: "2026-06-22T18:40:00Z",
      confidence: 95,
      verbatimQuote: "It sounds like a corporate HR rep reading from a script. It's so creepy and empty."
    }
  },
  {
    id: "voc-trustpilot-4",
    section: "voice_of_customer",
    category: "Trustpilot",
    title: "Commercio di Silenzio di Calm",
    content: "Calm feels sterile. They have Sleep Stories read by movie stars and ambient noise that sounds like a loops playlist. It caters to commercial exhaustion. If you want to sit with actual psychological distress, it offers no resources—just shiny wellness hacks.",
    metadata: {
      source: "Trustpilot - Calm",
      timestamp: "2026-06-23T02:10:00Z",
      confidence: 88,
      verbatimQuote: "If you want to sit with actual psychological distress, it offers no resources—just shiny wellness hacks to keep you paying."
    }
  },

  // SECTION 3: INTELLIGENCE
  {
    id: "intel-pain-1",
    section: "intelligence",
    category: "Pain Report",
    title: "La Vergogna del Giorno Mancato",
    content: "L'introduzione di logiche di gioco (Streak, Medaglie, Calendari di Costanza) nei software di benessere emotivo devia l'attenzione dall'onestà interna all'adempimento burocratico. L'utente percepisce il salto di un giorno come colpa, non riposo.",
    metadata: {
      timestamp: "2026-06-22T21:15:00Z",
      confidence: 95,
      relatedItems: ["voc-reddit-1"]
    }
  },
  {
    id: "intel-gap-2",
    section: "intelligence",
    category: "Feature Gaps",
    title: "Mancanza di Silenzio Neutro",
    content: "Il mercato non offre spazi inerti. Ogni app medica o diario digitale forza il soggetto a reagire, compilare, riempire ed esprimere gratitudine coatta anche durante lutto o scompensi profondi.",
    metadata: {
      timestamp: "2026-06-22T22:30:00Z",
      confidence: 92,
      relatedItems: ["voc-reddit-3", "voc-appstore-2"]
    }
  },

  // SECTION 4: NARRATIVE
  {
    id: "narrative-slogan-1",
    section: "narrative",
    category: "Approved Message",
    title: "La Mente non ha un badge di frequenza",
    content: "Claim primario progettato contro Stoic e Daylio: 'Nessuna streak. Nessun senso di colpa. La mente non è un cartellino da timbrare.'",
    metadata: {
      timestamp: "2026-06-22T23:00:00Z",
      confidence: 100,
      relatedItems: ["intel-pain-1"]
    }
  },
  {
    id: "narrative-hook-2",
    section: "narrative",
    category: "Approved Hook",
    title: "Chi cura chi scrive?",
    content: "Gancio narrativo: 'Se ricevi consigli da un algoritmo programmato per consolarti, non stai parlando con te stesso. Stai parlando col manuale delle risorse umane.'",
    metadata: {
      timestamp: "2026-06-23T01:10:00Z",
      confidence: 95,
      relatedItems: ["voc-reddit-3"]
    }
  },

  // SECTION 5: CAMPAIGNS
  {
    id: "campaign-streak-killer",
    section: "campaigns",
    category: "Generated Campaign",
    title: "Sterminatore di Costanza Forzata",
    content: "Campagna marketing mirante a raccogliere gli ex-utenti frustrati da Stoic e Daylio che hanno abbandonato l'uso del diario a causa dell'ansia da streak broken. Centrata sul silenzio asincrono e sulla non-frequenza.",
    metadata: {
      timestamp: "2026-06-22T23:10:00Z",
      confidence: 90,
      status: "winning",
      relatedItems: ["narrative-slogan-1", "voc-reddit-1"]
    }
  },
  {
    id: "campaign-gratitude-rebellion",
    section: "campaigns",
    category: "Published Campaign",
    title: "La Ribellione alla Gratitudine Coatta",
    content: "Contenuto aspro che ironizza sui 'rituali quotidiani' e sui diari di gratitudine che impongono pensieri fioriti prima del completamento emotivo di un fatto tragico.",
    metadata: {
      timestamp: "2026-06-23T03:00:00Z",
      confidence: 85,
      status: "active",
      relatedItems: ["intel-gap-2"]
    }
  },

  // SECTION 6: LEARNING
  {
    id: "learning-pattern-1",
    section: "learning",
    category: "Audience Pattern",
    title: "Rifiuto della Banalizzazione dell'AI",
    content: "Rilevata reazione allergica violentissima nei post di Reddit quando l'utente si accorge di parlare con istruzioni di condiscendenza automatica ('You are so brave'). Più la risposta è calorosa, più l'utente avverte vuoto pneumatico e abbandona il servizio.",
    metadata: {
      timestamp: "2026-06-23T04:00:00Z",
      confidence: 95,
      relatedItems: ["voc-reddit-3"]
    }
  }
];

export interface UnifiedVaultSearchQuery {
  query: string;
  sectionFilter?: string;
  confidenceThreshold?: number;
}

export interface VaultSearchResult {
  item: VaultItem;
  similarityScore: number; // 0 to 100
  reuseRecommendation: "REUSE_DIRECTLY" | "PARTIAL_REUSE" | "REGENERATE_MISSING";
}

export interface ContradictionReport {
  id: string;
  type: "FORBIDDEN_WORD_FOUND" | "VOC_COMPETITOR_GLOSS" | "STRATEGIC_ALIGNMENT_FAULT";
  severity: "CRITICAL" | "WARNING" | "ADVISORY";
  targetItemTitle: string;
  sourceTextExcerpt: string;
  contradictionExplanation: string;
  howToSolve: string;
}
