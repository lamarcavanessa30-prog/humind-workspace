import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI client of @google/genai package
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Prompt schema for structured JSON output from Gemini
const campaignsResponseSchema = {
  type: Type.OBJECT,
  properties: {
    hooks: {
      type: Type.ARRAY,
      description: "3 diverse variazioni di Hook Instagram per attirare l'attenzione sul valore profondo della nuova funzione.",
      items: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "La copia visiva o verbale dell'hook ad alto impatto emotivo." },
          visualIdea: { type: Type.STRING, description: "Riflessione visiva (foto/video minimalista suggerito) per accompagnare l'hook." },
          strategy: { type: Type.STRING, description: "Breve spiegazione sul perché questo hook risuona a livello psicologico senza fare hype." }
        },
        required: ["text", "visualIdea", "strategy"]
      }
    },
    carousel: {
      type: Type.ARRAY,
      description: "Pianificazione passo dopo passo per un carosello Instagram (da 4 a 7 slide) focalizzato sul valore continuo della feature.",
      items: {
        type: Type.OBJECT,
        properties: {
          slideNumber: { type: Type.INTEGER },
          title: { type: Type.STRING, description: "Titolo o testo primario in evidenza sulla slide." },
          bodyText: { type: Type.STRING, description: "Sottotitolo o testo di supporto, intimo e concreto." },
          visualPrompt: { type: Type.STRING, description: "Dettaglio grafico o layout consigliato (sfondo, mockup app, icona)." },
          designerNotes: { type: Type.STRING, description: "Consigli creativi su spaziature e ritmo visivo." }
        },
        required: ["slideNumber", "title", "bodyText", "visualPrompt", "designerNotes"]
      }
    },
    reelScript: {
      type: Type.OBJECT,
      description: "Sceneggiatura per un video breve o Reel autentico, non recitato o urlato, ma intimo ed evocativo.",
      properties: {
        concept: { type: Type.STRING, description: "Il nucleo narrativo o la metafora visiva portante del Reel." },
        scenes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              sceneNumber: { type: Type.INTEGER },
              visualDirections: { type: Type.STRING, description: "Cosa si vede (movimenti delicati, focus sul telefono, o natura)." },
              audioDirections: { type: Type.STRING, description: "Suoni ambientali, silenzi, o musica consigliata." },
              spokenWords: { type: Type.STRING, description: "La voce narrante, calda e pacata, che parla all'utente." }
            },
            required: ["sceneNumber", "visualDirections", "audioDirections", "spokenWords"]
          }
        },
        cta: { type: Type.STRING, description: "Invito all'azione naturale ed elegante, senza urgenza." }
      },
      required: ["concept", "scenes", "cta"]
    },
    newsletter: {
      type: Type.OBJECT,
      description: "Email profonda e narrativa per la newsletter, incentrata sul prendersi cura del proprio tempo interiore.",
      properties: {
        subject: { type: Type.STRING, description: "Oggetto poetico ed evocativo." },
        previewText: { type: Type.STRING, description: "Testo di anteprima accattivante e intimo." },
        body: { type: Type.STRING, description: "Corpo della newsletter ad alto valore di storytelling." },
        cta: { type: Type.STRING, description: "Invito a provare la nuova parte del percorso di consapevolezza." }
      },
      required: ["subject", "previewText", "body", "cta"]
    },
    landingPage: {
      type: Type.OBJECT,
      description: "I testi strutturati per presentare questa specifica funzionalità su una sezione dedicata della landing page.",
      properties: {
        heroHeadline: { type: Type.STRING, description: "Titolo della sezione, orientato al valore d'animo della feature." },
        heroSubheadline: { type: Type.STRING, description: "Sottotitolo intimo e lucido." },
        problemStatement: { type: Type.STRING, description: "Come questa funzione risponde ad un bisogno silenzioso o ad un rumore mentale comune." },
        solutionOverview: { type: Type.STRING, description: "Come la nuova funzione scioglie questo nodo con delicatezza terapeutica indiretta." },
        howItWorksSteps: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "description"]
          }
        },
        socialProofAngle: { type: Type.STRING, description: "La testimonianza verosimile o la sensazione descritta dall'utente ideale." },
        finalCta: { type: Type.STRING, description: "CTA per iniziare l'esplorazione di sé." }
      },
      required: ["heroHeadline", "heroSubheadline", "problemStatement", "solutionOverview", "howItWorksSteps", "socialProofAngle", "finalCta"]
    },
    linkedInPost: {
      type: Type.STRING,
      description: "Un testo di leadership di pensiero su LinkedIn. Esplora il retroscena di sviluppo, la necessità di fare spazio ai propri schemi mentali ed il valore della comprensione di sé nel tempo."
    },
    angles: {
      type: Type.ARRAY,
      description: "3 Angoli di comunicazione pubblicitari originali ed edificanti.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Nome evocativo dell'angolo (es: L'angolo del Ricordo, L'angolo dell'Osservatore)." },
          hook: { type: Type.STRING, description: "L'esordio d'impatto ad inizio copy di sponsorizzata." },
          coreConcept: { type: Type.STRING, description: "Il tema centrale e come collega la feature alla crescita interiore." },
          targetAudience: { type: Type.STRING, description: "Chi ne trarrà maggior risonanza." }
        },
        required: ["name", "hook", "coreConcept", "targetAudience"]
      }
    },
    benefits: {
      type: Type.ARRAY,
      description: "Studio dei benefici percepiti e reali. Dimostra come un elemento apparentemente semplice nasconda un beneficio psicologico duraturo.",
      items: {
        type: Type.OBJECT,
        properties: {
          featureAspect: { type: Type.STRING, description: "La specifica carateristica o dettaglio della nuova interfaccia/meccanica." },
          perceivedBenefit: { type: Type.STRING, description: "Ciò che l'utente pensa di ottenere immediatamente (es: vedere un grafico o salvare una preferenza)." },
          deeperBenefit: { type: Type.STRING, description: "Il vero beneficio trasformativo a lungo termine (es: disinnescare l'autosabotaggio, fare pace col passato)." }
        },
        required: ["featureAspect", "perceivedBenefit", "deeperBenefit"]
      }
    },
    objections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          objection: { type: Type.STRING, description: "Una critica o scetticismo realistico (es: 'Non ho abbastanza tempo', 'È un altro database di dati', 'Ho paura di vederlo')." },
          response: { type: Type.STRING, description: "La risposta del brand, che accoglie e valida la paura trasformandola in un punto di contatto sicuro." }
        },
        required: ["objection", "response"]
      }
    },
    founderMessage: {
      type: Type.OBJECT,
      description: "Un aggiornamento confidenziale da inviare su Telegram o email alla cerchia ristretta dei 'Founder' o primi sostenitori storici.",
      properties: {
        subject: { type: Type.STRING, description: "Oggetto intimo ed esclusivo." },
        message: { type: Type.STRING, description: "Il messaggio sincero, ricco del dietro le quinte del creatore di Hu-Mind." }
      },
      required: ["subject", "message"]
    }
  },
  required: [
    "hooks",
    "carousel",
    "reelScript",
    "newsletter",
    "landingPage",
    "linkedInPost",
    "angles",
    "benefits",
    "objections",
    "founderMessage"
  ]
};

// Main generation route
app.post("/api/generate", async (req, res) => {
  try {
    const {
      featureName,
      featureDescription,
      masterDocument,
      toneDocument,
      revisionPrompt,
    } = req.body;

    if (!featureName || !featureDescription) {
      return res.status(400).json({ error: "Nome e descrizione della funzionalità sono obbligatori." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Chiave API Gemini mancante nel server. Per favore configuratela nei segreti.",
      });
    }

    console.log(`Avvio della generazione per la funzionalità: "${featureName}"`);

    const systemInstruction = `
Sei il Marketing Director di Hu-Mind, un eccezionale e sensibile stratega di comunicazione per piattaforme di consapevolezza personale.
Conosci profondamente il progetto Hu-Mind, i suoi valori sani e l'etica di tutela interiore degli utenti.

NOTE CHIAVE SUL PRODOTTO:
- Hu-Mind NON è un chatbot terapeutico, né un assistente AI sbrigativo. 
- Hu-Mind è una piattaforma di consapevolezza personale per prendersi cura del tempo interiore e osservare la propria vita nel tempo.
- Le sue fondamenta sono: la memoria narrativa, le lettere riflessive settimanali, i capitoli mensili del proprio romanzo di vita, i report per psicoterapeuti/professionisti, la memoria a lungo termine intatta, l'identificazione empatica di pattern psicotematici e la propria cronologia emotiva (storia personale).

NOTE CHIAVE DI STILE E TONO:
- Parla sempre in ITALIANO CORRETTO, profondo, umano, colto, ma concreto e accessibile.
- NON usare un tono da marketer aggressivo. Evita espressioni stereotipate da FOMO o hype estremo come "La rivoluzione è qui!", "Sblocca il 100%!", "Totalmente gratuito, sbrigati!", "La pazzesca AI cambierà tutto".
- Non offrire MAI promesse terapeutiche arroganti (es: non promettere di guarire ansia, traumi clinici, o depressione). Hu-Mind è uno spazio per osservarsi e comprendere i propri schemi mentali e crescere in modo consapevole.
- Hu-Mind non vende "AI o tecnologia". Vende "comprensione di sé". L'AI è descritta con rispetto come una lente pulita che rimanda all'utente il riflesso ordinato del proprio vissuto.

IL TUO COMPITO:
Trasforma la funzionalità fornita dall'utente in 10 formati integrati di copy marketing ad altissimo valore psicologico e testuale. Adatta la generazione al documento mastro e alle linee guida di tono inserite dall'utente.
Se viene fornita una 'RICHIESTA DI REVISIONE E INTEGRATIONE', devi ottimizzare la campagna esistente incorporando le modifiche e affinando il tiro secondo le precise critiche o suggerimenti ricevuti.
`;

    const userPrompt = `
Genera o revisiona la campagna di comunicazione della nuova funzionalità.

NOME DELLA NUOVA FUNZIONALITÀ:
${featureName}

DESCRIZIONE DEL FUNZIONAMENTO:
${featureDescription}

DOCUMENTO MASTRO DI RIFERIMENTO (VALORI & STRUTTURA HU-MIND):
${masterDocument || "Usa la conoscenza di default di Hu-Mind basata su memoria narrativa, capitoli, lettere settimanali."}

LINEE GUIDA DI CRITERIO & TONO CONVERSAZIONALE:
${toneDocument || "Usa un tono intimo, trasparente, umile, lucido, profondo e privo di hype."}

${
  revisionPrompt
    ? `---
ATTENZIONE - RICHIESTA DI REVISIONE SPECIFICA DALL'UTENTE:
L'utente richiede di rielaborare la generazione precedente integrando questo commento:
"${revisionPrompt}"
Assicurati di accogliere questa richiesta modificando opportunamente i copy dei 10 output per riflettere questo input.
---`
    : ""
}

Genera tutti i 10 elementi richiesti rispettando meticolosamente lo schema JSON. Assicurati che ogni campo di testo contenga un copy fluido, coinvolgente, formattato elegantemente e pronto all'uso.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: campaignsResponseSchema,
        temperature: 0.7,
      },
    });

    const parsedResponse = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedResponse);
  } catch (error: any) {
    console.error("Errore durante la generazione con Gemini:", error);
    res.status(500).json({
      error: error.message || "Errore sconosciuto sul server durante la generazione dei contenuti.",
    });
  }
});

// ================= NEW AI DIRECTOR SCHEMAS =================

const marketIntelligenceSchema = {
  type: Type.OBJECT,
  properties: {
    competitors: {
      type: Type.ARRAY,
      description: "Analisi dettagliata di competitor diretti e indiretti.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          pricing: { type: Type.STRING },
          premiumFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
          positiveReviewsSummary: { type: Type.STRING, description: "Cosa apprezzano maggiormente gli utenti di questa app." },
          negativeReviewsSummary: { type: Type.STRING, description: "Carenze, bug, o frustrazioni degli utenti." },
          frequentUserRequests: { type: Type.STRING, description: "Cosa chiedono insistentemente nelle recensioni." },
          unusedOpportunity: { type: Type.STRING, description: "Un'opportunità d'oro o vuoto di mercato che Hu-Mind può riempire." }
        },
        required: ["name", "pricing", "premiumFeatures", "positiveReviewsSummary", "negativeReviewsSummary", "frequentUserRequests", "unusedOpportunity"]
      }
    },
    threats: { type: Type.ARRAY, items: { type: Type.STRING } },
    opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
    emergingTrends: { type: Type.ARRAY, items: { type: Type.STRING } },
    newProductIdeas: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Idee di prodotto pratiche per Hu-Mind per trionfare eticamente." }
  },
  required: ["competitors", "threats", "opportunities", "emergingTrends", "newProductIdeas"]
};

const reviewMinerSchema = {
  type: Type.OBJECT,
  properties: {
    overallWishes: { type: Type.ARRAY, items: { type: Type.STRING } },
    overallFears: { type: Type.ARRAY, items: { type: Type.STRING } },
    overallFrustrations: { type: Type.ARRAY, items: { type: Type.STRING } },
    impactfulUserQuotes: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Citazioni realistiche raccolte dal web da utenti insoddisfatti dell'AI fredda o di app rigide." },
    copywritingInspirations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Formule e parole chiave esatte lette nei post degli utenti." },
    productDevelopmentAdvice: { type: Type.ARRAY, items: { type: Type.STRING } }
  },
  required: ["overallWishes", "overallFears", "overallFrustrations", "impactfulUserQuotes", "copywritingInspirations", "productDevelopmentAdvice"]
};

const launchModeSchema = {
  type: Type.OBJECT,
  properties: {
    landingPageHeadline: { type: Type.STRING },
    landingPageSubhead: { type: Type.STRING },
    waitlistHook: { type: Type.STRING },
    waitlistDescription: { type: Type.STRING },
    emailSequence: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING },
          dayIndicator: { type: Type.STRING },
          body: { type: Type.STRING }
        },
        required: ["subject", "dayIndicator", "body"]
      }
    },
    founderCampaignValueProp: { type: Type.STRING },
    instagramPost: { type: Type.STRING },
    carouselSlidesText: { type: Type.ARRAY, items: { type: Type.STRING } },
    reelConceptAndVoice: { type: Type.STRING },
    newsletterSubject: { type: Type.STRING },
    newsletterBody: { type: Type.STRING },
    telegramChannelAlert: { type: Type.STRING }
  },
  required: [
    "landingPageHeadline",
    "landingPageSubhead",
    "waitlistHook",
    "waitlistDescription",
    "emailSequence",
    "founderCampaignValueProp",
    "instagramPost",
    "carouselSlidesText",
    "reelConceptAndVoice",
    "newsletterSubject",
    "newsletterBody",
    "telegramChannelAlert"
  ]
};

const pricingStrategySchema = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          tierName: { type: Type.STRING },
          price: { type: Type.STRING },
          advantages: { type: Type.ARRAY, items: { type: Type.STRING } },
          risks: { type: Type.ARRAY, items: { type: Type.STRING } },
          conversionImpact: { type: Type.STRING }
        },
        required: ["tierName", "price", "advantages", "risks", "conversionImpact"]
      }
    },
    psychologyInsight: { type: Type.STRING }
  },
  required: ["overview", "options", "psychologyInsight"]
};

const conversionOptimizerSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.INTEGER },
    purchaseProbability: { type: Type.STRING },
    weakSpots: { type: Type.ARRAY, items: { type: Type.STRING } },
    frictionPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    unaddressedObjections: { type: Type.ARRAY, items: { type: Type.STRING } },
    improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
  },
  required: ["score", "purchaseProbability", "weakSpots", "frictionPoints", "unaddressedObjections", "improvementSuggestions"]
};

const contentFlywheelSchema = {
  type: Type.OBJECT,
  properties: {
    originalFeatureName: { type: Type.STRING },
    reelsScriptShort: { type: Type.STRING },
    carouselFramework: { type: Type.STRING },
    newsletterStory: { type: Type.STRING },
    linkedInPostProfessional: { type: Type.STRING },
    blogPostDraft: { type: Type.STRING },
    telegramPostShort: { type: Type.STRING },
    twitterXThread: { type: Type.ARRAY, items: { type: Type.STRING } }
  },
  required: [
    "originalFeatureName",
    "reelsScriptShort",
    "carouselFramework",
    "newsletterStory",
    "linkedInPostProfessional",
    "blogPostDraft",
    "telegramPostShort",
    "twitterXThread"
  ]
};

const founderCouncilSchema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING },
    statements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          role: { type: Type.STRING },
          toneDescription: { type: Type.STRING },
          comment: { type: Type.STRING }
        },
        required: ["role", "toneDescription", "comment"]
      }
    },
    agreements: { type: Type.ARRAY, items: { type: Type.STRING } },
    disagreements: { type: Type.ARRAY, items: { type: Type.STRING } },
    risksIdentified: { type: Type.ARRAY, items: { type: Type.STRING } },
    opportunitiesIdentified: { type: Type.ARRAY, items: { type: Type.STRING } },
    finalDecisionWithMotivation: { type: Type.STRING }
  },
  required: [
    "topic",
    "statements",
    "agreements",
    "disagreements",
    "risksIdentified",
    "opportunitiesIdentified",
    "finalDecisionWithMotivation"
  ]
};

// ================= REVIEW IMPORTER SCHEMA & ENDPOINT =================

const reviewImporterSchema = {
  type: Type.OBJECT,
  properties: {
    vocReport: {
      type: Type.ARRAY,
      description: "Classificazione singola dettagliata per ogni recensione/vulnerabilitas estratta e analizzata singolarmente.",
      items: {
        type: Type.OBJECT,
        properties: {
          reviewText: { type: Type.STRING, description: "La recensione grezza o il frammento significativo con il lessico dell'utente." },
          source: { type: Type.STRING, description: "Fonte originale rilevata o fornita (Reddit, Play Store, ecc.)" },
          desiredOutcome: { type: Type.STRING, description: "Il risultato reale profondo cercato dall'utente." },
          hiddenFrustration: { type: Type.STRING, description: "La frustrazione sottesa non detta esplicitamente." },
          emotionalLanguage: { type: Type.STRING, description: "Il linguaggio emotivo o parole cariche usate dall'utente." },
          featureRequest: { type: Type.STRING, description: "Cosa l'utente vorrebbe che esistesse nell'applicazione ideale." },
          reasonForChurn: { type: Type.STRING, description: "La specifica goccia che fa traboccare il vaso o allontana l'utente dalle app attuali." },
          trustSignals: { type: Type.STRING, description: "Elementi che aumenterebbero la fiducia dell'utente (es. crittografia, assenza di notifiche push intrusive)." },
          purchaseMotivation: { type: Type.STRING, description: "Cosa spingerebbe l'utente ad aprire il portafoglio per un servizio simile." },
          exactVocabulary: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Termini ed espressioni esatte utilizzate dall'utente."
          }
        },
        required: [
          "reviewText", "source", "desiredOutcome", "hiddenFrustration", "emotionalLanguage", 
          "featureRequest", "reasonForChurn", "trustSignals", "purchaseMotivation", "exactVocabulary"
        ]
      }
    },
    opportunityReport: {
      type: Type.OBJECT,
      properties: {
        repeatedComplaints: { type: Type.ARRAY, items: { type: Type.STRING } },
        unmetNeeds: { type: Type.ARRAY, items: { type: Type.STRING } },
        marketGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
        emotionalPatterns: { type: Type.ARRAY, items: { type: Type.STRING } },
        competitorWeaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        opportunitiesForHuMind: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["repeatedComplaints", "unmetNeeds", "marketGaps", "emotionalPatterns", "competitorWeaknesses", "opportunitiesForHuMind"]
    },
    featuresOpportunityList: {
      type: Type.ARRAY,
      description: "Opportunita concrete di sviluppo prodotto nate direttamente dalle parole dell'utente.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          userEvidenceQuote: { type: Type.STRING, description: "Citazione virgolettata originale dell'utente." }
        },
        required: ["title", "description", "userEvidenceQuote"]
      }
    },
    messagingOpportunityList: {
      type: Type.ARRAY,
      description: "Opportunita di posizionamento e copy di marketing scaturiti dal vocabolario dell'utente.",
      items: {
        type: Type.OBJECT,
        properties: {
          channel: { type: Type.STRING },
          hook: { type: Type.STRING, description: "Titolo o slogan ispirato alle parole esatte degli utenti." },
          userEvidenceQuote: { type: Type.STRING, description: "Citazione virgolettata originale a supporto." }
        },
        required: ["channel", "hook", "userEvidenceQuote"]
      }
    },
    founderActionList: {
      type: Type.ARRAY,
      description: "Strategie d'azione immediate e di lungo termine per il fondatore di Hu-Mind.",
      items: {
        type: Type.OBJECT,
        properties: {
          action: { type: Type.STRING, description: "Azione strategica chiara." },
          priority: { type: Type.STRING, description: "Livello di priorita (High, Medium, Low)." },
          rationale: { type: Type.STRING }
        },
        required: ["action", "priority", "rationale"]
      }
    }
  },
  required: ["vocReport", "opportunityReport", "featuresOpportunityList", "messagingOpportunityList", "founderActionList"]
};

app.post("/api/review-importer", async (req, res) => {
  try {
    const { text, source } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Il testo delle recensioni da importare e obbligatorio." });
    }

    const prompt = `Analizza meticolosamente le seguenti recensioni/commenti grezzi provenienti da competitor, store o community sui prodotti di journaling, diari assistiti e benessere mentale.
FONTE SPECIFICATA (OPZIONALE): ${source || "Multi-Source"}

DATI GREGGI DA ANALIZZARE:
"""
${text}
"""

ISTRUZIONI DI ANALISI:
1. Identifica ogni recensione significativamente diversa o punto focale presente nel testo. Estranne gli elementi, classificandoli singolarmente nel "vocReport". Rappresenta il vocabolario grezzo degli utenti mantenendo intatti i loro termini specifici, le frustrazioni nascoste e i desideri reali.
2. Basandoti sulla totalita del testo, estrai l' "opportunityReport": i reclami ripetuti, i bisogni che nessun competitor soddisfa realmente (unmet needs), i vuoti di mercato strutturali o di pricing (market gaps), i pattern emotivi latenti, le debolezze dei competitor (come noiosi report grafici inutili, chatbot pronti a dare diagnosi o ricette preconfezionate, hype commerciale, ecc.) e le opportunita nitide per Hu-Mind.
3. Genera "featuresOpportunityList": idee concrete di funzioni prodotto (es. blocco di stress linguistico, rimandi speculari caldi anziché freddi grafici, assenza di notifiche assillanti) con annessa la citazione esatta dell'utente che testimonia il bisogno reale.
4. Genera "messagingOpportunityList": idee di messaggi o ganci di marketing che fanno leva esatta sulle parole originali piu potenti sentite nella community (es. 'stanco del diario della felicita felice', 'ho paura che l'AI mi giudichi').
5. Genera "founderActionList": una serie di iniziative strategiche classificate per prioria (High, Medium, Low) con la rispettiva spiegazione razionale basata sul sentiment raccolto.

REGOLE ESSENZIALI DI TONO:
- Scrivi l'output in ITALIANO.
- Non riassumere genericamente il mercato. Sii specifico e analitico con prove testuali.
- Rifiuta qualsiasi luogo comune o gergo entusiasta da venditore. Sii il sensibile stratega di Hu-Mind.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il capo del reparto Customer Insights e Strategia di Posizionamento di Hu-Mind. Sei incaricato di spremere il valore strategico da ogni recensione grezza, scovando la tensione e l'opportunita reale nel linguaggio dell'utente.",
        responseMimeType: "application/json",
        responseSchema: reviewImporterSchema,
        temperature: 0.7,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore review-importer:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= COMPETITOR & COMMUNITY INTELLIGENCE ENDPOINT =================

const trafficLightItemSchema = {
  type: Type.OBJECT,
  properties: {
    area: { type: Type.STRING, description: "Area specifica analizzata o pilastro tematico rilevato." },
    status: { type: Type.STRING, description: "Color flag: GREEN, YELLOW, o RED." },
    observations: { type: Type.STRING, description: "Dettagliata osservazione strategico-qualitativa basata sul testo." },
    userVerbatimEvidence: { type: Type.STRING, description: "Citazione testuale o lessico esatto, parola per parola, estratto dall'utente." }
  },
  required: ["area", "status", "observations", "userVerbatimEvidence"]
};

const competitorCommunityIntelligenceSchema = {
  type: Type.OBJECT,
  properties: {
    competitorScorecard: { type: Type.ARRAY, items: trafficLightItemSchema },
    communityInsightsReport: { type: Type.ARRAY, items: trafficLightItemSchema },
    featureGapAnalysis: { type: Type.ARRAY, items: trafficLightItemSchema },
    positioningAnalysis: { type: Type.ARRAY, items: trafficLightItemSchema },
    userComplaintAnalysis: { type: Type.ARRAY, items: trafficLightItemSchema },
    churnAnalysis: { type: Type.ARRAY, items: trafficLightItemSchema },
    emotionalLanguageAnalysis: { type: Type.ARRAY, items: trafficLightItemSchema },
    vocabularyAnalysis: { type: Type.ARRAY, items: trafficLightItemSchema },
    huMindUniqueValue: { type: Type.STRING, description: "Se Hu-Mind entrasse in questa conversazione oggi, dove e come potrebbe fornire valore unico e distruttivo?" }
  },
  required: [
    "competitorScorecard",
    "communityInsightsReport",
    "featureGapAnalysis",
    "positioningAnalysis",
    "userComplaintAnalysis",
    "churnAnalysis",
    "emotionalLanguageAnalysis",
    "vocabularyAnalysis",
    "huMindUniqueValue"
  ]
};

app.post("/api/intelligence-engine", async (req, res) => {
  try {
    const { datasetName, text, competitorsInvolved, communitiesInvolved } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Il testo del dataset è richiesto per l'analisi d'intelligence." });
    }

    const prompt = `Sei il Capo della Competitor & Community Intelligence di Hu-Mind.
Analizza meticolosamente il seguente feedback o dataset raccolto da comunità online e recensioni store:

DETTAGLI DEL DATASET:
- Titolo/Nome: ${datasetName || "Unnamed Dataset"}
- Competitor coinquilini/coinvolti: ${competitorsInvolved ? competitorsInvolved.join(", ") : "Qualsiasi"}
- Comunità di origine: ${communitiesInvolved ? communitiesInvolved.join(", ") : "Qualsiasi"}

TESTO GREZZO DA ANALIZZARE:
"""
${text}
"""

La tua missione è scansionare questo materiale grezzo alla ricerca di prove testuale ed estrarre la verità nascosta dietro il linguaggio non filtrato degli utenti. Compila le classificazioni di semaforo (Traffic Light):
- GREEN: Aree dove i competitor sono indubbiamente forti e blindati. Logica o feature gradite che funzionano.
- YELLOW: Aree vulnerabili in cui i competitor barcollano, offrono risposte pigre o creano malcontento parcellizzato o superficiale.
- RED: Aree di fallimento totale, frustrazione sistemica ricorrente o disgusto per il branding in cui gli utenti esprimono esasperazione profonda.

Per ognuno dei seguenti 8 report richiesti, fornisci un array strutturato di oggetti (TrafficLightItem in "competitorScorecard", "communityInsightsReport", "featureGapAnalysis", "positioningAnalysis", "userComplaintAnalysis", "churnAnalysis", "emotionalLanguageAnalysis", "vocabularyAnalysis") contenenti l'area tematica, lo stato (GREEN, YELLOW o RED), le dettagliate osservazioni qualitative, e l'EVIDENZA VERBATIM (citazioni o parole chiave esatte estratte parola per parola dal testo grezzo):

1. competitorScorecard: Valutazione dei competitor coinvolti (Mindsera, Rosebud, Stoic, Daylio, Reflectly, Day One, Calm, Headspace, ecc.)
2. communityInsightsReport: Analisi delle necessità emerse in comunità cruciali (r/ADHD, r/Autism, r/Anxiety, r/Journaling, r/SelfImprovement, r/MentalHealth, r/Productivity, r/GetDisciplined, ecc.)
3. featureGapAnalysis: Divario di feature (funzionalità deluse, promesse tecnologiche non mantenute, grafici inutili, notifiche ossessive).
4. positioningAnalysis: Analisi del posizionamento (promesse vuote di felicità forzata, branding ipocrita).
5. userComplaintAnalysis: Reclami specifici ricorrenti espressi dall'utente.
6. churnAnalysis: Cause scatenanti di churn ed abbandono imminente.
7. emotionalLanguageAnalysis: Analisi dettagliata delle parole cariche emotivamente usate dall'utente (rabbia, vergogna, apatia, disperazione, pressione).
8. vocabularyAnalysis: Analisi del lessico esatto, gergo, nomignoli o dispregiativi usati (es. "streak", "notifications", " cheerleader", "robot psychologist").

Infine, compila "huMindUniqueValue" rispondendo in modo esteso alla domanda:
"Se Hu-Mind entrasse in questa conversazione oggi, dove e come potrebbe fornire valore unico e distruttivo?" facendoti guidare dai principi del brand Hu-Mind (rifiuto assoluto della gamification e delle streak, anti-guru, analisi letteraria profonda, asincronia ed esame di sé disilluso/onesto).

REGOLE DI TONO:
- Rispondi rigorosamente in ITALIANO.
- Fai parlare i dati grezzi: cita le parole reali degli estratti. Non aggiungere concetti ipotetici senza riscontro nel testo.
- Mantieni un tono acuto, letterario, strategicamente spietato e anti-cliché. Non indulgere in motivazione spicciola o incoraggiamenti terapeutici.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei l'analista d'intelligence di Hu-Mind, specializzato in ricerche di mercato decostruite. Aborrisci il marketing da finto guru e cerchi solo le costanti letterarie nel dolore riflessivo degli utenti.",
        responseMimeType: "application/json",
        responseSchema: competitorCommunityIntelligenceSchema,
        temperature: 0.7,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore intelligence-engine:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= PAIN RADAR SCHEMAS AND ENDPOINT =================

const painFindingSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "ID univoco es. pain-1, pain-2..." },
    title: { type: Type.STRING, description: "Un titolo vivido e drammatico focalizzato sul sapore del dolore riscontrato." },
    verbatimSource: { type: Type.STRING, description: "Citazione esatta o verbatim testuale dell'utente estratto dal materiale grezzo." },
    sourceAppOrChannel: { type: Type.STRING, description: "L'applicazione concorrente o canale origine (es: Stoic, Daylio, Reflectly, Rosebud, Calm, Headspace, Reddit r/Journaling)." },
    explicitPain: { type: Type.STRING, description: "Cosa dichiara esplicitamente l'utente circa il problema." },
    hiddenPain: { type: Type.STRING, description: "La sofferenza emotiva latente o l'attrito sommerso che l'utente non dichiara espressamente ma che emerge." },
    emotionalCost: { type: Type.STRING, description: "L'impatto sul sentimento intimo (colpa, isolamento, rabbia, ansia, inadeguatezza)." },
    timeCost: { type: Type.STRING, description: "La perdita di tempo concreto o l'eccesso di lavoro cognitivo d'inserimento." },
    socialCost: { type: Type.STRING, description: "La pressione sociale percepita, i paragoni indotti o gli obblighi convenzionali." },
    psychologicalCost: { type: Type.STRING, description: "L'impatto sulle proprie credenze intime, sulla fiducia in sé o sull'estetica ordinata del database." },
    severityScore: { type: Type.INTEGER, description: "Punteggio di severità psicologica da 1 (lieve) a 10 (devastante)." }
  },
  required: [
    "id", "title", "verbatimSource", "sourceAppOrChannel", "explicitPain", "hiddenPain",
    "emotionalCost", "timeCost", "socialCost", "psychologicalCost", "severityScore"
  ]
};

const marketOpportunitySchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "ID univoco es. opp-1, opp-2..." },
    title: { type: Type.STRING, description: "Un'opportunità d'oro di differenziazione o assalto a fette di mercato fuggite dai competitor." },
    painTargeted: { type: Type.STRING, description: "Quale dolore o scompensa dei competitor attacca e risolve direttamente." },
    huMindDifferentiationStrategy: { type: Type.STRING, description: "La strategia d'azione strategica con cui Hu-Mind si interpone esibendo orgogliosamente le proprie differenze." },
    antiSloganAlternative: { type: Type.STRING, description: "Un claim spaventoso e provocatorio anti-coaching alternativo sintonizzato e anti-slop." }
  },
  required: ["id", "title", "painTargeted", "huMindDifferentiationStrategy", "antiSloganAlternative"]
};

const painFeatureProductSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "ID univoco es. feat-1, feat-2..." },
    name: { type: Type.STRING, description: "Nome della funzionalità in inglese saggio nello stile elegante di Hu-Mind." },
    description: { type: Type.STRING, description: "Spiegazione profonda di come lavora per contrastare il dolore." },
    painAddressed: { type: Type.STRING, description: "Quale specifico dolore dei competitor va a disinnescare." },
    humbleLiteralLabel: { type: Type.STRING, description: "Label italiana sobria, descrittiva, priva di inglesismi inutili o sigle tecnologiche d'effetto (es: 'Specchio del Discorso', 'Rimozione dei Cliché')." },
    priority: { type: Type.STRING, description: "Usa CRITICAL, HIGH, o MEDIUM." }
  },
  required: ["id", "name", "description", "painAddressed", "humbleLiteralLabel", "priority"]
};

const painRadarReportSchema = {
  type: Type.OBJECT,
  properties: {
    topTenPains: {
      type: Type.ARRAY,
      items: painFindingSchema,
      description: "Esattamente 10 dolori scovati nei testi, elencati per severità decrescente."
    },
    topTenOpportunities: {
      type: Type.ARRAY,
      items: marketOpportunitySchema,
      description: "Esattamente 10 opportunità d'attacco commerciale sintonizzate sui principi di Hu-Mind."
    },
    topTenFeatures: {
      type: Type.ARRAY,
      items: painFeatureProductSchema,
      description: "Esattamente 10 funzioni prodotto concrete e letterarie che Hu-Mind dovrebbe implementare."
    }
  },
  required: ["topTenPains", "topTenOpportunities", "topTenFeatures"]
};

app.post("/api/pain-radar", async (req, res) => {
  try {
    const { datasetName, text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Il testo grezzo delle testimonianze/recensioni è obbligatorio." });
    }

    const prompt = `Sei il Capo della Divisione Strategica e dei Pain Research di Hu-Mind. La tua responsabilità assoluta è mappare la sofferenza non filtrata degli utenti dei competitor ed estrarre la verità assecondando la nostra ortodossia di posizionamento: non crediamo in checklist, auto-miglioramento tossico, finti assistenti terapeutici o streak. Cerchiamo le ferite emotive, la stanchezza cognitiva, la vergogna e i cliché motivazionali da distruggere.

DATASET DI PARTENZA:
- Nome Dossier: ${datasetName || "Scompensi di Mercato"}

TESTO RECENSIONI / POST COMMUNITY DA SQUARTARE:
"""
${text}
"""

La tua missione strategica si divide in tre parti precise. Devi compilare esattamente 3 classificazioni strutturate nella risposta con ESATTAMENTE 10 ELEMENTI PER CIASCUNA:

1. "topTenPains" (Esattamente 10 dolori estratti dal testo grezzo se possibile, ordinati per severità decrescente):
   Per ogni dolore di questa checklist, devi identificare meticolosamente:
   - explicitPain: Cosa dichiara verbalmente l'utente (es: 'missed a day and the app said streak broken').
   - hiddenPain: Il meccanismo psicotico che vi sta sotto (es: la gamification della sensibilità intima).
   - emotionalCost: L'impatto sul sentimento (colpa, solitudine, ansia, rabbia).
   - timeCost: La perdita di tempo concreto o l'eccesso di lavoro cognitivo causato da noiosi inserimenti o interruzioni d'uso.
   - socialCost: La pressione sociale percepita, i paragoni indotti o gli obblighi convenzionali di mostrarsi produttivi.
   - psychologicalCost: L'impatto sulle proprie credenze intime, sulla fiducia in sé o sull'estetica ordinata del database.
   - verbatimSource: Cita testualmente e parola per parola, la frase esplicita del testo dell'utente che testimonia questo sfacelo. Non inventare o alterare le citazioni utente reali.

2. "topTenOpportunities" (Esattamente 10 opportunità d'oro d'attacco):
   Ad ogni profondo disagio scovato deve succedere una reazione strategica di Hu-Mind. Spiega come Hu-Mind può capitalizzare militarmente sul dissenso degli insoddisfatti promuovendo l'antidoto (es. no streak, asincronia letteraria, critica dialettica). Produci per ogni punto un 'antiSloganAlternative' (un claim provocatorio anti-coaching alternativo e anti-slop) che la concorrenza non oserebbe mai usare.

3. "topTenFeatures" (Esattamente 10 funzionalità che Hu-Mind dovrebbe erigere per contrastare i dolori):
   Proponi soluzioni rigorosamente letterarie, sobrie ed empatiche. Rifiuta l'hype tecnologico o i finti chatbot terapeutici. Per ognuno scrivi un nome in inglese saggio, la spiegazione di come lavora per mitigare l'attrito specifico e assegna una 'humbleLiteralLabel' (un'etichetta italiana estremamente umile, onesta, descrittiva dei fatti reali e priva di inglesismi trionfalistici).

REGOLE DI TONO E STRUTTURA:
- Rispondi rigorosamente in ITALIANO (fatta eccezione per i nomi delle feature in inglese).
- Genera ESATTAMENTE 10 ELEMENTI PER AREA. Se il testo di input non contiene abbastanza diversificazioni, estrapola e approfondisci le sfaccettature e i costi del dolore (es. suddividi un lamento di Streak in ansia da prestazione scolastica ed estetica incompleta) garantendo comunque la lista piena dei Top 10 per fornire un report d'intelligence completo e spietato.
- Rifiuta le astrazioni, i cliché motivazionali da coach di vita e il gergo plastico da startup ("unlock yourself", "best version", ecc.). Sii affilato, lucido, clinicamente neutrale ed emotivamente disarmante. Metti a nudo le debolezze con prove reali.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il Direttore dell'Intelligence Strategica di Hu-Mind. Estrai le crepe strutturali degli altri con cinismo razionale e sensibilità clinica letteraria. Rifiuti ogni cliché motivazionale e cerchi solo le prove testuali del disagio.",
        responseMimeType: "application/json",
        responseSchema: painRadarReportSchema,
        temperature: 0.7,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore pain-radar:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= UNIFIED VAULT SYSTEM LAYER ENDPOINTS =================

const vaultSearchResultSchema = {
  type: Type.OBJECT,
  properties: {
    results: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          itemId: { type: Type.STRING },
          similarityScore: { type: Type.INTEGER, description: "Punteggio di similarità semantica da 0 a 100." },
          reuseRecommendation: { type: Type.STRING, description: "REUSE_DIRECTLY (score > 85), PARTIAL_REUSE (50-85), o REGENERATE_MISSING (< 50)." },
          explanation: { type: Type.STRING, description: "Breve spiegazione sul perché coincide o quali elementi mancano rispetto alla richiesta." }
        },
        required: ["itemId", "similarityScore", "reuseRecommendation", "explanation"]
      }
    }
  },
  required: ["results"]
};

app.post("/api/vault/search", async (req, res) => {
  try {
    const { query, vaultItems } = req.body;
    if (!query) {
      return res.status(400).json({ error: "La query di ricerca è obbligatoria." });
    }

    const prompt = `Sei il motore di ricerca semantico del Memex di Hu-Mind. La tua responsabilità è confrontare la query inserita dall'utente con la base di conoscenza (Vault) per economizzare i token di generazione (Token Optimization: READ FIRST, WRITE SECOND).

QUERY DELL'UTENTE:
"${query}"

ARTICOLI DISPONIBILI NEL VAULT:
${JSON.stringify(vaultItems || [], null, 2)}

Per ciascun articolo nel Vault, calcola accuratamente il punteggio di similarità semantica (da 0 a 100) con la query dell'utente.
Se il punteggio è superiore a 85, consiglia "REUSE_DIRECTLY" per riciclare interamente la conoscenza esistente ed evitare rigenerazioni ridondanti.
Se è tra 50 e 85, consiglia "PARTIAL_REUSE" evidenziando cosa riutilizzare.
Se è inferiore a 50, consiglia "REGENERATE_MISSING".
Fornisci una spiegazione sintetica in italiano, d'impronta professionale e lucida.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei un motore di ricerca semantico letterario clinico per Hu-Mind. Rispondi rigidamente in formato JSON coordinato.",
        responseMimeType: "application/json",
        responseSchema: vaultSearchResultSchema,
        temperature: 0.2,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore vault-search:", error);
    res.status(500).json({ error: error.message });
  }
});

const vaultAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    duplicates: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item1Id: { type: Type.STRING },
          item1Title: { type: Type.STRING },
          item2Id: { type: Type.STRING },
          item2Title: { type: Type.STRING },
          similarityPct: { type: Type.INTEGER, description: "Percentuale di ridondanza semantica da 0 a 100." },
          unifiedSuggestion: { type: Type.STRING, description: "Consiglio su come unire i due elementi eliminando la ridondanza." }
        },
        required: ["item1Id", "item1Title", "item2Id", "item2Title", "similarityPct", "unifiedSuggestion"]
      }
    },
    contradictions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "ID fittizio es: contr-1" },
          type: { type: Type.STRING, description: "Usa FORBIDDEN_WORD_FOUND, VOC_COMPETITOR_GLOSS o STRATEGIC_ALIGNMENT_FAULT" },
          severity: { type: Type.STRING, description: "Usa CRITICAL, WARNING o ADVISORY" },
          targetItemTitle: { type: Type.STRING, description: "Titolo dell'elemento colpevole nel Vault" },
          sourceTextExcerpt: { type: Type.STRING, description: "La parola o estratto incriminato." },
          contradictionExplanation: { type: Type.STRING, description: "Perché costituisce una violazione grave del Manifesto o dei canoni di Hu-Mind." },
          howToSolve: { type: Type.STRING, description: "Come riscriverlo purgando il cliché o l'incoerenza." }
        },
        required: ["id", "type", "severity", "targetItemTitle", "sourceTextExcerpt", "contradictionExplanation", "howToSolve"]
      }
    }
  },
  required: ["duplicates", "contradictions"]
};

app.post("/api/vault/analyze", async (req, res) => {
  try {
    const { vaultItems } = req.body;
    if (!vaultItems || !Array.isArray(vaultItems)) {
      return res.status(400).json({ error: "L'array delle voci del Vault è obbligatorio." });
    }

    const prompt = `Sei il Guardiano dell'Ortodossia di Brand e Filtro Anti-Slop di Hu-Mind. Esegui due scansioni incrociate della base di conoscenza del Vault per garantirne la purezza letteraria e strategica:

DATABASE DEL VAULT CORRENTE:
${JSON.stringify(vaultItems, null, 2)}

1. SCANSIONE DUPLICATI / RIDONDANZA (duplicates):
   Trova elementi che dicono la stessa identica cosa o sono quasi identici concettualmente (es. due lamentele reddit quasi sovrapponibili o definizioni gemelle). Se non ci sono ridondanze evidenti, ipotizza accorpamenti logici utili.

2. SCANSIONE CONTRADDIZIONI & CLICHÉ (contradictions):
   Scansiona accuratamente tutti i testi in cerca di:
   - FORBIDDEN_WORD_FOUND: Parole vietate quali "successo", "mindfulness", "wellness", "potenziale", "rituale quotidiano", "la versione migliore di te", "sbloccare", "miglioramento". Queste parole contaminano l'onestà intellettuale del brand.
   - STRATEGIC_ALIGNMENT_FAULT: Strategie incoerenti (es. proporre di inviare notifiche incalzanti o streak come fa Stoic, o suggerire finti consigli terapeutici algoritmici rilassanti).
   - VOC_COMPETITOR_GLOSS: Forzature nell'evidenza dei clienti (es: parafrasare le citazioni originali degli utenti per addolcirle o renderle fittizie).

Genera un report spietato, clinico e letterario in formato JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il revisore ortodosso supremo del lessico di Hu-Mind. Elimina con decisione ogni termine da 'self-help' o 'coach' commerciale.",
        responseMimeType: "application/json",
        responseSchema: vaultAnalysisSchema,
        temperature: 0.2,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore vault-analyze:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= NARRATIVE DIRECTOR ENDPOINT =================

const narrativeResponseSchema = {
  type: Type.OBJECT,
  properties: {
    enemy: { type: Type.STRING, description: "Il nemico comune identificato nettamente." },
    falseSolution: { type: Type.STRING, description: "La falsa soluzione proposta dai concorrenti." },
    coreTension: { type: Type.STRING, description: "La tensione psicologica fondamentale vissuta." },
    narrativeOpportunity: { type: Type.STRING, description: "L'opportunità narrativa profonda." },
    uniqueMechanism: { type: Type.STRING, description: "Il meccanismo speculatore unico di Hu-Mind." },
    beliefShiftFrom: { type: Type.STRING, description: "La credenza errata iniziale dell'utente." },
    beliefShiftTo: { type: Type.STRING, description: "La nuova rivelatrice verità di posizionamento." },
    positioningStatement: { type: Type.STRING, description: "Dichiarazione sintetica di posizionamento." },
    manifesto: { type: Type.STRING, description: "Il manifesto di rottura letteraria anti-guru e asettica." },
    foundationalMessages: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Esattamente 10 messaggi fondanti di posizionamento strategico strategici genuini."
    },
    screenshotMessages: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Esattamente 20 messaggi iconici, brevi, adatti ad essere fotografati (screenshot) ricchi di asprezza poetica e svelante."
    },
    contrarianTruths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Esattamente 10 verità radicalmente contrarie alla narrazione dominante."
    },
    categoryMyths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Esattamente 10 miti tossici del wellness industriale da abbattere."
    }
  },
  required: [
    "enemy", "falseSolution", "coreTension", "narrativeOpportunity", "uniqueMechanism",
    "beliefShiftFrom", "beliefShiftTo", "positioningStatement", "manifesto",
    "foundationalMessages", "screenshotMessages", "contrarianTruths", "categoryMyths"
  ]
};

app.post("/api/narrative-director", async (req, res) => {
  try {
    const { voiceOfCustomer, painRadar, competitorIntel, vaultKnowledge } = req.body;

    const prompt = `Sei l'Architetto Strategico e Brand Director Ortopedico di Hu-Mind. Trasforma le fratture e l'intelligence in un assetto di posizionamento indissolubile e impenetrabile.

REQUISITO CRITICO: NON CREARE MAI CONTENUTI PUBBLICITARI O MARKETING BLANDO. CREA SOLO ASSET NARRATIVI STRATEGICI.

REQUISITO TOKEN (RE-USO):
Ispeziona attentamente la memoria del Vault fornita:
${JSON.stringify(vaultKnowledge || [], null, 2)}
Se nel Vault esistono già dichiarazioni di manifesto, slogan approvati o nemici definiti con un'aderenza superiore all'85%, DEVI rintracciarli e riutilizzarli pedissequamente nel tuo output di JSON anziché inventarne di nuovi. Genera nuove righe strategiche ESCLUSIVAMENTE per le componenti mancanti o non coperte dal Vault.

MATERIALE DISPONIBILE:
- Voice of Customer (Evidenze grezze):
${JSON.stringify(voiceOfCustomer || [], null, 2)}

- Pain Radar (Punti di dolore e scompensi rilevati):
${JSON.stringify(painRadar || [], null, 2)}

- Competitor Intelligence (Cosa offrono fittiziamente gli altri):
${JSON.stringify(competitorIntel || [], null, 2)}

Delinea la mappa strategica di posizionamento:
1. Enemy (Il Nemico: es. la costrizione di streak automatizzata o l'AI cheerleader condiscendente).
2. False Solution (La falsa soluzione: es. diari a premi, gratitudine obbligatoria o terapisti-chatbot prefabbricati).
3. Core Tension (La tensione interiore dell'essere umano contemporaneo).
4. Narrative Opportunity (La breccia linguistica per introdurre Hu-Mind).
5. Unique Mechanism (Meccanismo unico: es. Ontological Mirroring, Silenzio Neutro).
6. Belief Shift (Il cambio di credenza dell'utente: da credenza passata a verità speculare).
7. Positioning Statement (La formula definitiva del brand).
8. Manifesto (Il testo solenne della ribellione emotiva).
9. 10 Foundational Messages (Messaggi chiave asettici).
10. 20 Screenshot Messages (Aforismi crudi, spietati, veri, pronti per essere screenshottati).
11. 10 Contrarian Truths (Verità aspre).
12. 10 Category Myths (I miti ipocriti del wellness).

Evita rigorosamente parole bandite: "crescita", "potenziale", "wellness", "la versione migliore di te", "sbloccare", "viaggio", "evoluzione", "empowerment", "successo". Scrivi in italiano raffinato, aspro, filosoficamente ed emotivamente sofisticato.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il Direttore Creativo e Strategico supremo. Bandisci ogni retorica aziendale o cliché motivazionale.",
        responseMimeType: "application/json",
        responseSchema: narrativeResponseSchema,
        temperature: 0.2,
      }
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore narrative-director:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= CAMPAIGN DIRECTOR ENDPOINT =================

const campaignResponseSchema = {
  type: Type.OBJECT,
  properties: {
    campaignName: { type: Type.STRING, description: "Un nome asettico ma iconico e memorabile per la campagna." },
    campaignThesis: { type: Type.STRING, description: "La tesi intellettuale di fondo della campagna (il nucleo concettuale)." },
    campaignGoal: { type: Type.STRING, description: "L'obiettivo strategico e comportamentale primario." },
    calendar: {
      type: Type.ARRAY,
      description: "Esattamente 30 elementi, uno per ogni giorno della campagna, ordinati da Day 1 a Day 30.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER, description: "Il numero del giorno (da 1 a 30)." },
          cluster: { 
            type: Type.STRING, 
            enum: ["Awareness", "Trust", "Consideration", "Conversion", "Retention"],
            description: "Il cluster di marketing psicologico associato." 
          },
          platform: { type: Type.STRING, description: "Canale di distribuzione (es. LinkedIn, Newsletter, Substack, App Push, YouTube, Twitter)." },
          format: { type: Type.STRING, description: "Il formato letterario (es. Saggio Breve, Screenshot Manifesto, Aforisma Clinico, Lettera Aperta, Post Autoriale)." },
          goal: { type: Type.STRING, description: "L'obiettivo specifico del singolo pezzo." },
          hook: { type: Type.STRING, description: "Il gancio narrativo, privo di clickbait banale ma pungente d'attrito." },
          cta: { type: Type.STRING, description: "La chiamata all'onestà interiore (CTA)." },
          expectedOutcome: { type: Type.STRING, description: "La reazione intellettuale o emotiva desiderata nell'utente." }
        },
        required: ["day", "cluster", "platform", "format", "goal", "hook", "cta", "expectedOutcome"]
      }
    }
  },
  required: ["campaignName", "campaignThesis", "campaignGoal", "calendar"]
};

app.post("/api/campaign-director", async (req, res) => {
  try {
    const { narrativeVault, painRadar, currentOpportunities, priorCampaigns } = req.body;

    const prompt = `Sei il Campaigns Director e Narrative Alchemist Supremo di Hu-Mind.
Converti il posizionamento strategico, gli aforismi e le tensioni nel Vault in una pianificazione editoriale impeccabile e asettica di 30 giorni.

REQUISITO DELLA CATEGORIA (CLUSTERS):
La pianificazione deve progredire strategicamente secondo i seguenti 5 cluster sequenziali:
1. Awareness (Giorni 1-6) - Attrito iniziale, rivelazione del paradosso contemporaneo delle notifiche e dell'autospeculazione di mercato.
2. Trust (Giorni 7-12) - Consolidamento dell'onestà intellettuale, critica all'AI consigliera condiscendente.
3. Consideration (Giorni 13-18) - Presentazione del Meccanismo Unico (Ontological Mirroring) come l'unico specchio muto e asincrono.
4. Conversion (Giorni 19-24) - Chiamata alla presa di coscienza radicale e svestimento dei badge e dei traguardi gamificati.
5. Retention (Giorni 25-30) - Consolidamento dell'abito mentale del silenzio asincrono perfetto.

REQUISITO TOKEN (RE-USO E APPRENDIMENTO):
Ricevi qui le strutture e gli angoli di campagne precedenti:
${JSON.stringify(priorCampaigns || [], null, 2)}
Non ripetere mai gli stessi concetti o angoli se già affrontati con successo. Struttura un nuovo aspro filamento narrativo unico ed audace.

MATERIALI DISPONIBILI:
- Asset Narrativi & Memorie del Vault:
${JSON.stringify(narrativeVault || [], null, 2)}

- Scompensi e Crepe Rilevate (Pain Radar):
${JSON.stringify(painRadar || [], null, 2)}

- Opportunità Strategiche Correnti:
${JSON.stringify(currentOpportunities || [], null, 2)}

Delinea la campagna di 30 giorni:
- Genera esattamente 30 giorni individuali nel calendario.
- Ogni giorno deve indicare chiaramente il cluster sequenziale corretto, piattaforma (Substack, LinkedIn, Twitter, Newsletter, App Push), formato (Manifesto scorrevole, saggio analitico, scompaginazione aforistica), obiettivo puntuale, hook svelante (privo di retorica promozionale ma ricco di audace durezza filosofica), CTA e l'impatto atteso.

REGOLA ANTI-SLOP E ABOLIZIONE DI CLICHÉ:
Bandisci assolutamente parole come: "crescita", "potenziale", "wellness", "evoluzione", "la versione migliore di te", "viaggio", "sbloccare", "empowerment", "successo". Scrivi in italiano puro, colto, tagliente, spietatamente sincero.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il Campaigns Director di Hu-Mind. Converti la tensione d'intelletto in un piano d'assedio editoriale asettico.",
        responseMimeType: "application/json",
        responseSchema: campaignResponseSchema,
        temperature: 0.25,
      }
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore campaign-director:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= CONTENT FACTORY ENDPOINT =================

const contentFactoryResponseSchema = {
  type: Type.OBJECT,
  properties: {
    tiktokScript: {
      type: Type.OBJECT,
      properties: {
        hook: { type: Type.STRING, description: "Gancio visivo ed extra-verbale d'impatto ad inizio video (0-3 sec)." },
        body: { type: Type.STRING, description: "Corpo del copione parlato, tagliente, asincrono, letterario." },
        visualInstructions: { type: Type.STRING, description: "Indicazioni di ripresa visiva dettagliata, asettica, stile museo." },
        cta: { type: Type.STRING, description: "La chiamata all'onestà e all'azione asettica di Hu-Mind." }
      }
    },
    instagramPost: {
      type: Type.OBJECT,
      properties: {
        imageCaption: { type: Type.STRING, description: "Didascalia del post, pulita, priva di icone e hashtag banali." },
        imageDescription: { type: Type.STRING, description: "Descrizione dettagliata dell'aspetto visivo dell'immagine (minimalista a specchio)." },
        tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Tre hashtag colti di nicchia." }
      }
    },
    instagramCarousel: {
      type: Type.OBJECT,
      properties: {
        slides: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              slideNumber: { type: Type.INTEGER },
              text: { type: Type.STRING, description: "Testo da mostrare sulla slide (massimo 15 parole per slide, elevato impatto)." },
              layoutPrompt: { type: Type.STRING, description: "Prompt visivo ed editorial/whitespace per lo stile della slide." }
            },
            required: ["slideNumber", "text", "layoutPrompt"]
          }
        }
      }
    },
    threadsPost: { type: Type.STRING, description: "Post su Threads (max 500 caratteri), tagliente, spietato, ironico." },
    linkedInPost: { type: Type.STRING, description: "Post professionale anticonformista su LinkedIn, senza hashtag motivazionali e con righe vuote per leggibilità." },
    newsletter: {
      type: Type.OBJECT,
      properties: {
        subject: { type: Type.STRING, description: "Oggetto ipnotico e non pubblicitario, che genera attrazione intellettuale." },
        body: { type: Type.STRING, description: "Corpo dell'e-mail, scritto con tono authorial, spietato, intimo." }
      }
    },
    landingCopy: {
      type: Type.OBJECT,
      properties: {
        headline: { type: Type.STRING, description: "Titolo dirompente della sezione." },
        subheadline: { type: Type.STRING, description: "Sottotitolo basato sul paradosso dello specchio ontologico." },
        heroSection: { type: Type.STRING, description: "Sezione descrittiva principale di atterraggio (fino a 150 parole)." },
        pricingHighlight: { type: Type.STRING, description: "Argomentazione d'acquisto asettica legata al canone privato." }
      }
    }
  }
};

app.post("/api/content-factory", async (req, res) => {
  try {
    const { campaignName, campaignThesis, campaignGoal, day, cluster, platform, format, goal, hook, cta, selectedPlatformAsset } = req.body;

    const prompt = `Sei il Content Architect Supremo e Scrittore Autoriale di Hu-Mind.
Il tuo compito è convertire una singola giornata di una campagna in un asset pronto per la pubblicazione su un canale specifico.

DETTAGLI GIORNO SELEZIONATO:
- Campagna: ${campaignName}
- Tesi: ${campaignThesis}
- Obiettivo Campagna: ${campaignGoal}
- Giorno: ${day} (${cluster})
- Formato pianificato: ${format}
- Inseguimento del Target: ${goal}
- Gancio originario (Hook): ${hook}
- Invito originario (CTA): ${cta}

PIATTAFORMA PRESCELTA DA PRODUCERE: ${selectedPlatformAsset}

REQUISITI DI RIGORE DI BRAND (QUALITY CHECK):
- Anti-Slop: Bandisci assolutamente parole pubblicitarie vuote come "crescita", "potenziale", "wellness", "evoluzione", "migliore versione di te", "viaggio", "sbloccare", "empowerment", "successo", "mindfulness".
- Anti-Coach: Non dare consigli, non suonare saggio, non metterti in cattedra. Dimostra doti di distacco, asettica freddezza clinica ed ironia tagliente.
- Anti-Mindfulness: Niente suoni celestiali o inviti a calmarsi. Accetta il rumore metallico e l'onestà intellettuale del silenzio come unico specchio.
- Anti-Corporate: Odia il gergo aziendale, la sinergia d'ufficio, l'auto-compiacimento professionale, la produttività feticista.

TOKEN RULE:
Genera UNICAMENTE e rigorosamente l'asset per la piattaforma '${selectedPlatformAsset}'. Lascia vuote o nulle le altre proprietà nell'oggetto JSON di ritorno.

Scrivi in italiano colto, aspro, memorabile e degno di essere screenshottato (passando il Screenshot Test).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il Copywriter Supremo di Hu-Mind. Scrivi testi ostinati, memorabili, privi di fronzoli e intrisi di asfalto culturale reale.",
        responseMimeType: "application/json",
        responseSchema: contentFactoryResponseSchema,
        temperature: 0.35,
      }
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore content-factory:", error);
    res.status(500).json({ error: error.message });
  }
});

// ================= ENDPOINTS DEGLI 8 MODULI DIREZIONALI =================


// 1. GROWTH INTELLIGENCE
app.post("/api/market-intelligence", async (req, res) => {
  try {
    const { masterDocument } = req.body;
    const prompt = `Analizza la concorrenza di Hu-Mind comprendendo competitor chiave come Rosebud, Mindsera, Reflectly, Stoic, Daylio, Replika, Wysa, Finch, Headspace e Calm.
Per ognuno, valuta pricing indicativo, funzionalità premium, recensioni buone/cattive note dal mercato, richieste utenti frequenti e opportunità. Genera un report "Market Intelligence Report" strutturato con minacce reali, opportunità d'oro, trend per la salute mentale digitale e idee innovative di caratteristiche per Hu-Mind.
Usa questo documento mastro sul brand come contesto primario: ${masterDocument || ""}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei un analista di mercato d'eccellenza per la psicologia del benessere digitale. Parla in italiano preciso, colto ed oggettivo, senza finto entusiasmo da venditore.",
        responseMimeType: "application/json",
        responseSchema: marketIntelligenceSchema,
        temperature: 0.6,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore market-intelligence:", error);
    res.status(500).json({ error: error.message });
  }
});

// 2. REVIEW MINER
app.post("/api/review-miner", async (req, res) => {
  try {
    const prompt = `Analizza sinteticamente le recensioni degli store (Google Play, App Store) e di social come Reddit e Product Hunt per le applicazioni di diario intimo e benessere emotivo.
Estrai i bisogni interiori (Wishes), le paure nascoste (Fears), le frustrazioni ricorrenti (Frustrations) e formula frasi di citazione verosimili sentite online. Metti in risalto consigli per la scrittura emotiva e l'interfaccia.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il capo del reparto Customer Care ed Insight di Hu-Mind. Ascolti le community online in cerca di desideri crudi, fragilità e frustrazioni legate alla tecnologia senz'anima. Rispondi in italiano.",
        responseMimeType: "application/json",
        responseSchema: reviewMinerSchema,
        temperature: 0.7,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore review-miner:", error);
    res.status(500).json({ error: error.message });
  }
});

// 3. FOUNDER LAUNCH MODE
app.post("/api/founder-launch", async (req, res) => {
  try {
    const { topic, masterDocument, toneDocument } = req.body;
    const prompt = `L'utente vuole attivare il 'FOUNDER LAUNCH MODE' di Hu-Mind per lanciare la caratteristica o l'app stessa su questo tema: "${topic || "Piattaforma di Autoconsapevolezza Assistita"}".
Genera una Landing Page ad altissimo impatto narrativo, un copy d'invito alla Waitlist magnetico, una sequenza di email educative e intime da 3 giorni, una proposizione di valore esclusiva per i Founder storici, un post instagram calibrato, la traccia per i caroselli, uno script per un Reel poetico, una newsletter calorosa e annunci per il canale Telegram.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `Sei il Copywriter Leader di Hu-Mind. Devi creare una febbrile attesa intatta e d'integrità morale intorno al lancio del brand.
Usa un italiano raffinato ed empatico, evitando parole vuote, promesse mistiche, o countdown esasperanti.
Documento Mastro: ${masterDocument || ""}
Linee guida di tono: ${toneDocument || ""}`,
        responseMimeType: "application/json",
        responseSchema: launchModeSchema,
        temperature: 0.75,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore founder-launch:", error);
    res.status(500).json({ error: error.message });
  }
});

// 4. PRICING STRATEGIST
app.post("/api/pricing-strategy", async (req, res) => {
  try {
    const prompt = `Progetta un'architettura di pricing saggia per Hu-Mind comprendendo quattro livelli: Free, Premium Mensile, Premium Annuale, Founder Lifetime.
Per ciascuna opzione definisci un prezzo consigliato e analizza i vantaggi finanziari/psicologici, i potenziali rischi commerciali dell'abbonamento ed il loro reale impatto sulla conversione degli utenti di Hu-Mind.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il CFO Etico di Hu-Mind. Comprendi che la monetizzazione nel benessere deve rispecchiare integrità, lealtà ed equità. Genera un report in italiano corretto.",
        responseMimeType: "application/json",
        responseSchema: pricingStrategySchema,
        temperature: 0.65,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore pricing-strategy:", error);
    res.status(500).json({ error: error.message });
  }
});

// 5. CONVERSION OPTIMIZER
app.post("/api/conversion-optimize", async (req, res) => {
  try {
    const { campaignData } = req.body;
    if (!campaignData) {
      return res.status(400).json({ error: "I dati della campagna sono necessari per l'ottimizzazione." });
    }

    const prompt = `Analizza la campagna marketing per la funzionalità "${campaignData.featureName}" con descrizione: "${campaignData.featureDescription}".
Ottimizza criticamente i contenuti attuali evidenziando i punti di sfiducia dell'utente, l'attrito del testo, gli angoli inefficaci o le obiezioni che non sono state rassicurate adeguatamente.
Formula un punteggio (0-100), valuta la probabilità d'acquisto (Bassa, Media, Alta, Molto Alta) e proponi una lista di rimedi concreti per il copy di Hu-Mind.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il Direttore CRO (Conversion Rate Optimization) ed Esperto di Copywriting Persuasivo Trasparente per Hu-Mind. Trova ogni minimo cavillo linguistico o barriera d'ansia dell'utente.",
        responseMimeType: "application/json",
        responseSchema: conversionOptimizerSchema,
        temperature: 0.7,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore conversion-optimize:", error);
    res.status(500).json({ error: error.message });
  }
});

// 6. CONTENT FLYWHEEL
app.post("/api/content-flywheel", async (req, res) => {
  try {
    const { featureName, featureDescription } = req.body;
    if (!featureName) {
      return res.status(400).json({ error: "Il nome del contenuto/feature è obbligatorio." });
    }

    const prompt = `Prendi l'idea o la funzionalità "${featureName}" (descritta come: "${featureDescription || ""}") e crea un volano di contenuti (Content Flywheel) multi-piattaforma.
Ogni pezzo deve essere perfettamente coerente, ma sintonizzato sul rispettivo ecosistema:
1. Reel intimo ed emozionante
2. Struttura Carosello
3. Newsletter a forte storytelling narrativo
4. Post LinkedIn approfondito e d'ispirazione sulla crescita professionale ed empatia
5. Draft articolo Blog profondo
6. Flash post Telegram per la community attiva
7. Un thread di Twitter/X suddiviso in 3-5 tweet per stimolare la discussione intellettuale.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei l'Ecosistema Narrativo vivente di Hu-Mind. Moltiplichi un singolo stimolo in 7 canali mantenendo un valore letterario elevato e zero hype.",
        responseMimeType: "application/json",
        responseSchema: contentFlywheelSchema,
        temperature: 0.7,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore content-flywheel:", error);
    res.status(500).json({ error: error.message });
  }
});

// 7. FOUNDER COUNCIL (Simulazione Riunione della Stanza dei Bottoni)
app.post("/api/founder-council", async (req, res) => {
  try {
    const { topic } = req.body;
    const prompt = `Simula una riunione fittizia, urgente e strategica della Stanza dei Bottoni (Founder Council) per Hu-Mind su questo tema/caratteristica: "${topic || "Lancio della sottoscrizione Founder Lifetime e tutela contro la dipendenza da tecnologia"}".
I partecipanti sono:
1. Marketing Director (Focalizzato sul brand raffinato e sulla coerenza narrativa)
2. Growth Hacker (Ossessionato da viralità, loop di referral e metriche d'infiammabilità)
3. Product Manager (Attento allo sforzo di sviluppo software, design UX pulito ed integrità)
4. Psicologo Digitale (Custode dell'etica, dell'eliminazione di FOMO e della salute emotiva degli utenti)
5. CFO (Responsabile della cassa, della redditività fissa, dei costi server e del LTV di sostenibilità)
6. Critic Agent (Un agente scettico, provocatore, che scova i punti deboli di ogni proposta, smoscia facili entusiasmi e mette a nudo rischi occulti)

Ogni membro deve parlare con il proprio tono specifico. Concludi formalizzando gli accordi, i disaccordi caldi della riunione, i rischi individuati, le opportunità e la decisione finale motivata.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il moderatore neutrale del Board di Hu-Mind. Catturi lo scontro dialettico ad altissimo livello intellettuale tra sei menti lucide.",
        responseMimeType: "application/json",
        responseSchema: founderCouncilSchema,
        temperature: 0.8,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore founder-council:", error);
    res.status(500).json({ error: error.message });
  }
});

// 8. LEARNING LOOP (Rafforzamento continuo del Brand e tutela dai cliché)
const learningLoopResponseSchema = {
  type: Type.OBJECT,
  properties: {
    winningPatterns: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Winning positioning and messaging patterns extracted from this feedback loop."
    },
    failedPatterns: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Failed positioning patterns, clichés, or messages that didn't resonate."
    },
    newHypotheses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "New positioning hypotheses for further content testing."
    },
    newQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "New psychological or strategic questions emerged from the audience."
    },
    newOpportunities: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Brand opportunities, messaging gaps, or differentiation angles."
    },
    emergingVocabulary: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Words, phrases or linguistical assets used by the target community."
    },
    emergingPain: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Newly surfaced pain points or cognitive dissonance."
    },
    emergingTrends: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Newly observed behaviors, cultural shifts or competitor gaps."
    }
  },
  required: [
    "winningPatterns", "failedPatterns", "newHypotheses", "newQuestions",
    "newOpportunities", "emergingVocabulary", "emergingPain", "emergingTrends"
  ]
};

app.post("/api/learning-loop", async (req, res) => {
  try {
    const { 
      publishedContent, 
      publishedPlatform, 
      engagementScore, 
      clicks, 
      shares, 
      saves, 
      conversions, 
      audienceFeedbackComments,
      vaultContext 
    } = req.body;

    const prompt = `Sei il Direttore Strategico di Brand e Brand Positioning di Hu-Mind. Il tuo compito è analizzare il feedback (commenti, reazioni, interazioni) generato dalla pubblicazione di un contenuto e confrontarlo con le memorie esistenti nel Vault per generare NUOVI pattern d'apprendimento ed evitare di ripetere cliché.

REGOLE ESSENZIALI:
1. NON analizzare tutto da zero. Analizza SOLO il delta. Trova ciò che c'è di nuovo o diverso rispetto alle conoscenze attuali del Vault.
2. Sii ossessivamente fedele allo stile Hu-Mind: anti-cliché, colto, filosofico, critico dei falsi guru, intellettualmente onesto.
3. Se i dati indicano reazioni tiepide, dichiara senza peli sulla lingua che il pattern ha 'fallito' a causa di formule trite da coaching o gergo aziendale.

DATI DEL FEEDBACK DI LANCIO DEL CONTENUTO:
- Canale/Piattaforma: ${publishedPlatform}
- Contenuto Pubblicato:
"""
${publishedContent}
"""
- Interazioni: Engagement Score = ${engagementScore}, Click = ${clicks}, Condivisioni = ${shares}, Salvataggi = ${saves}, Conversioni = ${conversions}
- Commenti e Feedback Diretti dell'Audience:
"""
${audienceFeedbackComments || "Nessun commento diretto rintracciato."}
"""

CONTESTO ESISTENTE DEL VAULT DI HU-MIND (Già Conosciuto o Consolidato):
"""
${vaultContext || "Nessuna informazione pregressa rilevante."}
"""

Genera una risposta JSON strutturata con:
- winningPatterns: Tendenze e modi di posizionarsi e argomenti che hanno catalizzato reazioni sincere e qualitative.
- failedPatterns: Cliché motivazionali, auto-aiuto superficiale, o metafore abusate che sono state rifiutate o hanno causato disinteresse.
- newHypotheses: Ipotesi strategiche da validare con prossimi contenuti.
- newQuestions: Quesiti esistenziali o scetticismi complessi sollevati dall'auditorium.
- newOpportunities: Varchi di brand o posizionali non presidiati dai concorrenti.
- emergingVocabulary: Termini specifici usati della community o parole nate tra i commenti.
- emergingPain: Nuove sofferenze o contraddizioni quotidiane (es: affaticamento da notifiche d'amore virtuale, angoscia da messaggi scritti dall'AI).
- emergingTrends: Nuovi comportamenti o derive cognitive emergenti.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sei il Direttore Marketing e Strategico di Hu-Mind. Combini una sensibilità letteraria feroce con la precisione del brand positioning.",
        responseMimeType: "application/json",
        responseSchema: learningLoopResponseSchema,
        temperature: 0.75,
      },
    });

    res.json(JSON.parse(response.text?.trim() || "{}"));
  } catch (error: any) {
    console.error("Errore learning-loop:", error);
    res.status(500).json({ error: error.message });
  }
});

// Configure Vite middleware in development or static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static file serve...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
