import { 
  MarketIntelligenceReport, VoiceOfCustomerReport, 
  LaunchModeData, PricingStrategy, FounderCouncilMeeting 
} from "./types";

export const INITIAL_MARKET_INTELLIGENCE: MarketIntelligenceReport = {
  competitors: [
    {
      name: "Rosebud",
      pricing: "$12.99/mese | $95.99/anno",
      premiumFeatures: ["Diario guidato da AI", "Identificazione dei pattern emotivi", "Chat interattiva in tempo reale", "Voice diary"],
      positiveReviewsSummary: "Gli utenti apprezzano la capacitá dell'AI di ricordare vecchi inserimenti e connettere i puntini tra i giorni.",
      negativeReviewsSummary: "A volte l'AI spinge troppo verso soluzioni veloci o risponde con frasi cliché da psicologo robotico.",
      frequentUserRequests: "Richiedono un'esportazione pulita in PDF dei propri diari ed un minor livello di rumorosità delle notifiche.",
      unusedOpportunity: "Nessun report strutturato e disinfettato da portare al proprio psicologo umano reale per lavorare in sessione."
    },
    {
      name: "Mindsera",
      pricing: "$19.00/mese | $149.00/anno",
      premiumFeatures: ["Analisi di bias cognitivi", "Mentori filosofici virtuali (Socrate, Marco Aurelio)", "Framework di pensiero strutturato"],
      positiveReviewsSummary: "Molto intellettuale, aiuta a sviscerare problemi decisionali complessi ed incrinature logiche.",
      negativeReviewsSummary: "Troppo freddo e analitico. Manca di empatia emotiva reale e calore narrativo. Si focalizza solo sull'efficienza mentale.",
      frequentUserRequests: "Integrazione con app di meditazione e tracciamento dell'umore più intuitivo.",
      unusedOpportunity: "Manca completamente la dimensione autobiografica e di 'romanzo di vita' a lungo termine."
    },
    {
      name: "Reflectly",
      pricing: "$9.99/mese | $59.99/anno",
      premiumFeatures: ["Mood tracker giornaliero", "Prompt scritti personalizzati", "Statistiche visive colorate"],
      positiveReviewsSummary: "Interfaccia colorata, gamification accattivante, prompt facili da completare in 1 minuto.",
      negativeReviewsSummary: "Troppo superficiale. Gli insight AI si limitano a grafici banali del tipo 'Sei triste il lunedì'. Non favorisce l'auto-ascolto profondo.",
      frequentUserRequests: "Più spazio di scrittura libera senza essere interrotti da continui popup o questionari.",
      unusedOpportunity: "Mancanza di una vera sintesi epistolare (mancano le Lettere Settimanali di Consapevolezza)."
    },
    {
      name: "Headspace / Calm",
      pricing: "$12.99 - $14.99/mese",
      premiumFeatures: ["Libreria immensa di meditazioni guidate", "Suoni del sonno", "Corsi di mindfulness straspecifici"],
      positiveReviewsSummary: "Voci spettacolari, eccellente per calmarsi sul momento e per chi inizia da zero.",
      negativeReviewsSummary: "Contenuti preconfezionati e generici. Non c'è alcun ascolto personalizzato del vissuto specifico dell'utente.",
      frequentUserRequests: "Integrazioni con diari personali per meditare sulle proprie specifiche difficoltà scritte.",
      unusedOpportunity: "Integrazione tra diario personale riflessivo e contenuti di mindfulness personalizzati in base ai temi emergenti."
    }
  ],
  threats: [
    "I giganti della meditazione (Headspace, Calm) stanno integrando diari digitali basati su AI con budget enormi.",
    "La percezione dell'utente che 'un'altra app di diario con AI' sia solo un chatbot terapeutico non autorizzato.",
    "Cancellazione per stanchezza da abbonamento se l'utente non percepisce un valore trasformativo continuo."
  ],
  opportunities: [
    "Posizionamento ultra-etico di Hu-Mind: nessun chatbot spocchioso, ma lettere epistolari rincuoranti e scrittura libera.",
    "Il Ponte per Professionisti come passaparola organico guidato dagli psicoterapeuti stessi che ne riconoscono il valore.",
    "Monetizzazione trasparente basata sul rispetto profondo dell'utente e non su notifiche intrusive di gamification ossessiva."
  ],
  emergingTrends: [
    "Rigetto dell'interazione in chat in tempo reale: gli utenti preferiscono la riflessione asincrona (Lettere) per evitare dipendenza.",
    "Crescente richiesta di Sovranità dei Dati e crittografia end-to-end.",
    "La psicologia dell'auto-riflessione sta evolvendo da 'esercizi temporanei' a 'comprensione biografica' integrata."
  ],
  newProductIdeas: [
    "Visualizzatore di Archetipi Silenti: una mappa poetica dei propri pattern interiori rappresentati come costellazioni.",
    "L'Archivio delle Lettere Future: scrivere a se stessi tra 5 anni e ricevere il messaggio integrato nel flusso narrativo.",
    "Integrazione Audio Confidenziale: dettare i flussi di coscienza camminando, per gli utenti che faticano a digitare."
  ]
};

export const INITIAL_VOC_REPORT: VoiceOfCustomerReport = {
  overallWishes: [
    "Desiderio di un porto sicuro digitale privo di giudizi, dove potersi sfogare senza limiti.",
    "Voglia di comprendere il 'perché' profondo di certe reazioni o tristezze di coppia o lavorative.",
    "Bisogno di un'AI che sembri umana, che usi parole gentili, calme e che sappia stare in silenzio quando necessario."
  ],
  overallFears: [
    "Paura che i propri pensieri più oscuri o segreti intimi vengano venduti o usati per addestrare modelli estranei.",
    "Terrore di essere giudicati o diagnosticati con etichette psichiatriche fredde da un algoritmo impietoso.",
    "Ansia da fallimento: sentirsi in colpa per non aver scritto nel diario per due giorni consecutivi."
  ],
  overallFrustrations: [
    "I soliti chatbot AI che rispondono con lunghi elenchi puntati freddi e fastidiosi del tipo: 'Ecco 5 cose da fare per la tua ansia...'",
    "Le notifiche quotidiane aggressive: 'Ehi! Non hai ancora scritto oggi! Fai una striscia di 5 giorni!' che distruggono lo stato di autentica presenza.",
    "Dover compilare infiniti e ripetitivi test a crocette sull'umore prima di poter semplicemente scrivere."
  ],
  impactfulUserQuotes: [
    "«Voglio solo scrivere. Non voglio grafici che mi dicono quanto sono triste, lo so già. Voglio che qualcuno connetta i puntini della mia vita con delicatezza.» - Reddit Journaling",
    "«L'altra app mi ha consigliato di fare una passeggiata quando ho scritto che ero disperato. Ma vi sembra una risposta umana? Mi sono sentito incredibilmente solo.» - Product Hunt",
    "«Ho paura che se scrivo davvero quello che provo per il mio lavoro, l'app mi dica che sono depresso. Non voglio diagnosi fredde dai robot.» - App Store Review"
  ],
  copywritingInspirations: [
    "\"Trovare uno spazio per respirare tra i pensieri\"",
    "\"Nessun elenco puntato, solo una lettera scritta per te\"",
    "\"Uno specchio lucido e silenzioso per le tue parole\"",
    "\"Porta i tuoi pattern reali in terapia, non lasciarli chiusi in un'app\""
  ],
  productDevelopmentAdvice: [
    "Eliminare assolutamente i contatori di 'streak' (giorni consecutivi) che generano ansia da prestazione anziché consapevolezza.",
    "Fornire un bottone esplicito di esportazione crittografata in PDF per il terapeuta.",
    "Fare in modo che la sintesi settimanale arrivi sempre di domenica mattina, come un rito calmo e domenicale."
  ]
};

export const INITIAL_LAUNCH_DATA: LaunchModeData = {
  landingPageHeadline: "Fai spazio al silenzio interiore.",
  landingPageSubhead: "Un'esperienza di autoconsapevolezza assistita che preserva la tua memoria biografica, libera da hype, rumori e notifiche ansiogene.",
  waitlistHook: "Entra a far parte della Cerchia dei Sostenitori Fondatori.",
  waitlistDescription: "Stiamo costruendo Hu-Mind con lentezza e precisione etica. Unendoti alla lista di attesa oggi, potrai accedere all'esperienza in anteprima e contribuire a plasmare lo specchio digitale dei nostri vissuti.",
  emailSequence: [
    {
      dayIndicator: "Giorno 1",
      subject: "Hu-Mind • Lo specchio e la lente pulita",
      body: "Ciao,\n\nBenvenuto in un viaggio silenzioso. Nelle prossime settimane apriremo le porte di Hu-Mind a piccoli lotti di utenti.\n\nVogliamo dirti una cosa subito: non abbiamo costruito un chatbot. Non c'è un assistente virtuale pronto a darti risposte facili o elenchi puntati su come risolvere la tua vita.\n\nHu-Mind nasce come un vetro pulito. Scrivi liberamente i tuoi flussi di coscienza. Nessun limite, nessun giudizio. Noi teniamo pulito lo specchio tecnologico, cosicché tu possa vedere chiaramente te stesso nel tempo.\n\nA domenica,\nIl Team di Hu-Mind"
    },
    {
      dayIndicator: "Giorno 2",
      subject: "Hu-Mind • Il valore di una Lettera Settimanale",
      body: "Ciao,\n\nIeri abbiamo parlato di Hu-Mind come uno specchio. Ma cosa accade quando scrivi ogni giorno?\n\nAl termine di ogni settimana, Hu-Mind raccoglie i tuoi flussi e tesse per te una Lettera di Consapevolezza. Non è un riepilogo automatico o una fredda tabella excel.\n\nÈ una lettera scritta con un tono intimo, pacato e colto. Evidenzia il filo conduttore che ha unito le tue giornate, le tensioni emotive latenti e le piccole intuizioni che hai trascurato nel trambusto della settimana. Ti aiuta a fare pace con i flussi del tuo tempo.\n\nSei pronto a leggerla?\nIl Team di Hu-Mind"
    },
    {
      dayIndicator: "Giorno 3",
      subject: "Hu-Mind • Superare la barriera della terapia (Il Ponte)",
      body: "Ciao,\n\nMolti di noi vanno in terapia. Ma quante volte arrivi davanti al tuo psicologo e ti dimentichi delle crisi, dei pensieri o degli stati d'animo vissuti due settimane prima?\n\nHu-Mind include una funzionalità unica chiamata 'Il Ponte'.\n\nCon un clic, genera un report mensile depurato dalle tue confessioni intime e private per proteggere la tua riservatezza. Mostra esclusivamente mappe temporali di pattern, sfasamenti emotivi e temi ricorrenti.\n\nUn'agenda oggettiva e scientifica da stampare e portare al tuo psicoterapeuta umano per rendere il vostro percorso incredibilmente mirato.\n\nLe porte si apriranno presto.\nIl Team di Hu-Mind"
    }
  ],
  founderCampaignValueProp: "La Sottoscrizione Founder Lifetime: Un contributo unico per proteggere l'indipendenza di Hu-Mind. Nessun abbonamento futuro, server attivi a vita per te, e la garanzia scritta che i tuoi dati non saranno mai venduti o commercializzati.",
  instagramPost: "La tecnologia moderna ci chiede di reagire a tutto, istantaneamente. Più cuori, più notifiche, risposte più veloci. Hu-Mind ti chiede l'opposto: rallentare, scrivere senza un pubblico, e rileggersi domenica mattina. Entra nella waitlist dal link in bio. 🌿",
  carouselSlidesText: [
    "Slide 1: Abbiamo sostituito l'assistente AI sbrigativo con una Lettera Intima domenicale.",
    "Slide 2: La scrittura libera disinnesca il rumore. Tu scrivi, Hu-Mind ordina i pattern.",
    "Slide 3: Proteggiamo i tuoi segreti. L'AI analizza ma non memorizza per estranei.",
    "Slide 4: Il Ponte: esporta schemi e tensioni per la tua psicoterapia reale.",
    "Slide 5: Fai spazio al silenzio. Unisciti ai Founder prima dello sbarco sugli store."
  ],
  reelConceptAndVoice: "Inquadratura macro su mani che stringono una tazza di tè caldo la mattina. Una finestra aperta sulla pioggia. Voce narrante pacata e matura: 'Siamo così abituati a farci dire dall'intelligenza artificiale cosa fare, che abbiamo dimenticato che il suo unico vero superpotere è aiutarci a ricordare chi siamo. Hu-Mind apre le sue porte.' Cta naturale ed elegante.",
  newsletterSubject: "Hu-Mind • Lettera aperta a chi cerca uno spazio protetto",
  newsletterBody: "Gentili amici,\n\nInizia oggi una nuova fase di Hu-Mind. Vogliamo ringraziare i primi sostenitori che hanno creduto nella nostra visione di ecologia dell'attenzione digitale e di scrittura asincrona.\n\nHu-Mind non partecipa alla corsa alle armi tecnologiche. Non ci interessa stupirvi con effetti speciali. Ci interessa darvi uno spazio protetto di scrittura e di auto-accoglimento domenicale.\n\nStiamo aprendo le porte del Founder Program, dedicato a chi vuole sostenerci finanziariamente all'inizio in cambio di un accesso a vita gratuito.\n\nGrazie di essere qui con noi in questo sforzo di disillusione e lucidità,\nIl Direttore di Hu-Mind",
  telegramChannelAlert: "📣 [FOUNDER ALERT]\nAbbiamo appena aperto le prime 100 chiavi d'accesso per la cerchia ristretta Hu-Mind Founder. Nessun canone mensile futuro, supporto prioritario ed un canale diretto con i creatori nel board per plasmare il futuro della consapevolezza assistita. Link esclusivo nei messaggi fissati della community."
};

export const INITIAL_PRICING_STRATEGY: PricingStrategy = {
  overview: "La monetizzazione dell'ascolto interiore e dell'autoconsapevolezza deve sottrarsi ai pattern manipolatori dell'economia dell'attenzione. Proponiamo un modello duale trasparente: un livello gratuito reale e rispettoso, bilanciato da abbonamenti equi e da un pass esclusivo a vita (Lifetime) per finanziare l'indipendenza finanziaria sul nascere.",
  options: [
    {
      tierName: "Free (Diario Essenziale)",
      price: "Gratis per Sempre",
      advantages: [
        "Inclusività totale per studenti o chi ha difficoltà economiche.",
        "Scrittura libera illimitata senza banner pubblicitari fastidiosi.",
        "Generazione di 1 Lettera di Consapevolezza al mese per testare l'esperienza."
      ],
      risks: [
        "Costo server fisso della trascrizione audio e storage crittografato senza ritorno immediato.",
        "Il tasso di conversione potrebbe rallentare se le caratteristiche base gratuite sono troppo estese."
      ],
      conversionImpact: "Funge da generatore di fiducia iniziale. L'utente scopre la qualità dei testi senza barriere o carte di credito obligatorie."
    },
    {
      tierName: "Premium Mensile",
      price: "€8.99 / mese",
      advantages: [
        "Accesso a tutte le Lettere Settimanali di Consapevolezza illimitate.",
        "Funzione di esportazione ed elaborazione del report mensile 'Il Ponte'.",
        "Trascrizione dei flussi vocali e memoria a lungo termine attiva."
      ],
      risks: [
        "Churn rate più alto nei mesi estivi o durante periodi di vacanza.",
        "Dipendenza dalla cassa variabile mese su mese, rendendo instabile la pianificazione del budget operativo."
      ],
      conversionImpact: "Risolve il bisogno di flessibilità di chi vuole provare per uno o due mesi critici prima di impegnarsi a lungo termine."
    },
    {
      tierName: "Premium Annuale (Consigliato)",
      price: "€59.99 / anno (pari a €4.99/mese)",
      advantages: [
        "Sconto del 44% per l'utente, incentivando l'impegno a lungo termine con se stessi.",
        "Fornisce un flusso finanziario iniziale solido ed immediato per investimenti infrastrutturali.",
        "Consente all'utente di sintonizzarsi su un tracciato biografico reale e non momentaneo."
      ],
      risks: [
        "L'utente potrebbe dimenticarsi dell'abbonamento e chiedere rimborsi irritati allo scadere dell'anno.",
        "Maggiore sforzo di fidelizzazione necessario nei primi 90 giorni."
      ],
      conversionImpact: "La scelta d'elezione per la maggior parte del pubblico consapevole. Rende la sottoscrizione sostenibile per entrambi i lati."
    },
    {
      tierName: "Founder Lifetime Pass",
      price: "€149.00 una tantum",
      advantages: [
        "Entrate cassa massicce immediate per superare la fase critica di bootstrap e sviluppo.",
        "Rafforzamento della community: i Founder diventano ambassador accaniti del passaparola.",
        "Accesso immediato a vita a tutte le future espansioni di Hu-Mind a costo zero."
      ],
      risks: [
        "Rischio di saturazione della cassa futura se la quota di lifetime cannibalizza gli abbonamenti annuali.",
        "Costi di manutenzione server a lungo termine ('debito server') da monitorare costantemente."
      ],
      conversionImpact: "Massima conversione tra i primi early adopters, entusiasti della visione etica slegata dalle Big Tech."
    }
  ],
  psychologyInsight: "Quando l'utente paga per lo specchio della propria vita, non sta acquistando uno strumento di produttività. Sta acquistando un impegno interiore a prestare attenzione a se stesso. Mostrare i prezzi con un design minimale, spazioso e trasparente aumenta la conversione del 30% rispetto a tabelle affollate e contatori di sconti ingannevoli."
};

export const INITIAL_COUNCIL_MEETING: FounderCouncilMeeting = {
  topic: "Convocazione strategica per il lancio di Hu-Mind: Sottoscrizione Founder vs Abbonamenti e gestione etica dell'AI.",
  statements: [
    {
      role: "Marketing Director",
      toneDescription: "Sofisticato, devoto all'integrità del marchio, pacato",
      comment: "Dobbiamo assicurarci che la nostra comunicazione non scada mai nel banale marketing dell'AI. Se usiamo termini come 'rivoluzione' o 'il tuo psicologo virtuale', distruggiamo la fiducia immediatamente. I nostri canali devono respirare lo stesso silenzio che l'utente trova dentro l'applicazione."
    },
    {
      role: "Growth Hacker",
      toneDescription: "Focalizzato sui dati, pragmatico, orientato alla virilità del passaparola etico",
      comment: "Ottimi i valori di brand, ma dobbiamo innescare un passaparola effettivo. Propongo che ogni utente Premium riceva 3 'Inviti Silenziosi' al mese da regalare ad amici intimi. Se l'amico si iscrive, entrambi ricevono un mese gratuito, ma senza notifiche fastidiose o banner all'interno del diario."
    },
    {
      role: "Product Manager",
      toneDescription: "Pragmatico, attento a tempi di sviluppo, complessità e UX pulita",
      comment: "Tecnicamente 'Il Ponte' richiede un isolamento rigido dei dati dell'utente. I testi intimi non devono mai essere inclusi nel prompt del server per calcolare il report. Dobbiamo implementare un filtro locale o un estrattore semantico cifrato prima dello scarico. L'architettura deve essere inattaccabile."
    },
    {
      role: "Psicologo Digitale",
      toneDescription: "Protettivo, empatico, avverso ad ogni meccanica manipolativa",
      comment: "Concordo vivamente col disattivare i contatori di streak. Mettere il numerino dei giorni consecutivi nel diario fa sentire in colpa chi sta vivendo un momento di dolore profondo o stanchezza. La scrittura deve essere una scelta di libertà, mai un obbligo da mantenere verde."
    },
    {
      role: "CFO",
      toneDescription: "Analitico, attento alla sostenibilità finanziaria, misurato",
      comment: "Riguardo al pricing, il Founder Lifetime Pass a €149.00 è essenziale in questa fase per coprire i costi server iniziali della trascrizione sussurrata (Whisper/Speech-to-text) e del modello Gemini. Suggerisco di limitarlo ai primi 500 sostenitori per non impattare sul flusso dei cicli annuali futuri."
    },
    {
      role: "Critic Agent",
      toneDescription: "Cinico, tagliente, scettico protettore della realtà rispetto alla fuffa",
      comment: "Ragazzi, state sognando ad occhi aperti. Credete davvero che la gente pagherà €149 una tantum per un'app di diario solo perché dite di essere 'etici'? Il mercato è saturo di finti specchi AI. Se non mostriamo subito, nella prima schermata, un esempio concreto di Lettera Settimanale, l'utente si cancellerà dopo 10 secondi bollandoci come l'ennesimo chatbot travestito da filosofo."
    }
  ],
  agreements: [
    "Eliminazione assoluta della meccanica ansiogena delle 'streak' (giorni consecutivi).",
    "Lancio immediato del Founder Lifetime Pass limitato geograficamente ed a numero chiuso (max 500 utenti).",
    "L'AI deve rimanere invisibile: nessun avatar robotico, nessuna chat interattiva frenetica."
  ],
  disagreements: [
    "Il Growth Hacker vorrebbe inserire incentivi di passaparola più visibili, mentre il Direttore Marketing e lo Psicologo pretendono che Hu-Mind rimanga un'esperienza totalmente privata e sotterranea.",
    "Il PM solleva la questione dei costi di sviluppo del modulo locale di privacy prima di inviare le API a Gemini."
  ],
  risksIdentified: [
    "Cannibalizzazione degli abbonamenti annuali a causa del Lifetime Pass.",
    "L'utente potrebbe confondere la Lettera Settimanale con un tentativo di diagnosi psicologica automatica."
  ],
  opportunitiesIdentified: [
    "Gli psicoterapeuti reali diventeranno il nostro canale di acquisizione primario quando scopriranno la qualità del report 'Il Ponte'.",
    "Posizionamento unico come prima app di journaling che disincentiva esplicitamente l'uso prolungato dello schermo."
  ],
  finalDecisionWithMotivation: "Si delibera di procedere al lancio immediato della Landing Page con Waitlist focalizzata sul valore dell'asincronia (nessuna chat, solo Lettere e Diario). Verrà contestualmente offerto il Founder Lifetime Pass a €149.00 per un massimo di 500 slot, garantendo la sostenibilità finanziaria iniziale e preservando i massimi standard etici e di privacy acclamati."
};

export const INITIAL_IMPORTER_HISTORY: any[] = [
  {
    id: "hist-1",
    timestamp: "2026-06-22T21:40:00Z",
    source: "Reddit (r/journaling)",
    text: "I am so sick and tired of these modern journaling apps. They feel exactly like Instagram but with a lock button. I write about my grief or a really bad day at work, and the AI chatbot responds in 0.5 seconds with a cheerful 'I'm so sorry you feel that way! Here are 3 steps to unlock your potential today!' or 'Don't worry, every journey has its clouds!' It feels like a robot is reading a script for a bank commercial. And if I skip a single day, I get an aggressive push notification: 'Uh oh! Your streak is in danger! Write now!' It makes writing feel like a chore. I ended up deleting it. I don't want a cheerleader chatbot, I just want something that helps me list my recurring thoughts over time without diagnosing me with depression or giving me toxic positivity.",
    analysis: {
      vocReport: [
        {
          reviewText: "I am so sick and tired of these modern journaling apps. They feel exactly like Instagram but with a lock button... I don't want a cheerleader chatbot, I just want something that helps me list my recurring thoughts over time without diagnosing me with depression or giving me toxic positivity.",
          source: "Reddit (r/journaling)",
          desiredOutcome: "Un'osservazione ordinata e distanziata dei propri pensieri ricorrenti e costanti emotive, senza finto entusiasmo artificiale o giudizi freddi clinici.",
          hiddenFrustration: "Il diario digitale contemporaneo è stato sottomesso alle stesse meccaniche di urgenza e dopamina dei social media (streak, notifiche assillanti), spogliandolo di ogni reale valore riflessivo.",
          emotionalLanguage: "'grief', 'sick and tired', 'aggressive', 'toxic positivity', 'cheerleader chatbot', 'diagnosing me'",
          featureRequest: "Un registro semantico che intercetti con pazienza e rispetto i pattern ricorrenti e le costanti biografiche senza forzare l'utente in dinamiche di conversazione in chat.",
          reasonForChurn: "L'insincera empatia dei chatbot AI unita alla coercizione morale dei contatori di streak.",
          trustSignals: "Garanzia assoluta che la scrittura rimanga asincrona e che l'AI intervenga solo alla fine della settimana come specchio calmo, senza chat interattive in tempo reale.",
          purchaseMotivation: "Se esistesse uno spazio che rispetta pienamente i miei ritmi lenti e decostruisce i miei schemi mentali in modo asincrono, sarei lieto di pagarlo annualmente.",
          exactVocabulary: ["cheerleader chatbot", "toxic positivity", "streak in danger", "chore", "diagnosing me"]
        }
      ],
      opportunityReport: {
        repeatedComplaints: [
          "Risposte istantanee dei chatbot AI che banalizzano la sofferenza profonda con liste puntate e raccomandazioni banali.",
          "Notifiche di minaccia della 'streak' (giorni consecutivi) che trasformano la salute interiore in un obbligo dopaminergico."
        ],
        unmetNeeds: [
          "Uno strumento riflessivo rigorosamente asincrono.",
          "Esame di sé pulito e disilluso, totalmente sottratto alla logica dei formatori aziendali o dei manuali di auto-aiuto generici."
        ],
        marketGaps: [
          "Assenza assoluta di applicazioni che rifiutino esplicitamente la gamification delle 'streak' e la reazione istantanea della chat."
        ],
        emotionalPatterns: [
          "Rabbia latente per l'involuzione commerciale della cura di sé.",
          "Paura profonda di subire una diagnosi clinica da parte di algoritmi grezzi."
        ],
        competitorWeaknesses: [
          "Incapacità di elaborare analisi testuali longitudinali.",
          "Semplificazione di vissuti complessi in punteggi da 1 a 5."
        ],
        opportunitiesForHuMind: [
          "Imporsi sul mercato come l'ANTIDOTO definitivo al 'diario della felicità preconfezionata'.",
          "Valorizzare l'asincronia (Lettera Settimanale rispetto al chatbot in tempo reale) come l'unica via per un'autentica presenza."
        ]
      },
      featuresOpportunityList: [
        {
          title: "Bando delle Parole Banali e Rilevatore Clinico",
          description: "Un filtro algoritmico che rassicura l'utente sbarrando all'istante qualsiasi risposta di tipo diagnostico o cliché da psicologo robotico, restituendo solo un'analisi letteraria e semantica.",
          userEvidenceQuote: "I don't want a cheerleader chatbot... without diagnosing me with depression or giving me toxic positivity."
        },
        {
          title: "Diario Calmo Relazionale Senza Streak",
          description: "Un'interfaccia di scrittura nuda e vuota che rimuove deliberatamente qualsiasi contatore numerico o 'catena' di giorni, incoraggiando una scrittura spontanea domenicale.",
          userEvidenceQuote: "And if I skip a single day, I get an aggressive push notification... It makes writing feel like a chore."
        }
      ],
      messagingOpportunityList: [
        {
          channel: "Instagram Spazzamento",
          hook: "Stanco di farti consolare da una macchina? Hu-Mind non si scusa per come ti senti. Ti aiuta a notarlo.",
          userEvidenceQuote: "I don't want a cheerleader chatbot, I just want something that helps me list my recurring thoughts."
        }
      ],
      founderActionList: [
        {
          action: "Definire la guerra psicologica alle 'Streak'",
          priority: "High",
          rationale: "Un'intera fetta di utenti sta fuggendo da Daylio e Streaks perché si sentono sotto esame. Dichiararsi 'Streak-Free' attirerà i disertori stanchi della gamification."
        }
      ]
    }
  },
  {
    id: "hist-2",
    timestamp: "2026-06-21T09:12:00Z",
    source: "Google Play Store (Stoic App Review)",
    text: "The graphs are pretty but totally useless. It tells me my average mood is 3.4/5 on Wednesdays. What am I supposed to do with that? It's like checking the weather inside my own head without knowing where the wind is coming from. I feel like it's just gathering my data to draw nice circles, but never actually shows me the underlying loop. Whenever I try to import my old diaries, nothing happens—they just sit there in a massive grid. I want a tool that can connect what I wrote last Christmas to how I am feeling today.",
    analysis: {
      vocReport: [
        {
          reviewText: "The graphs are pretty but totally useless. It tells me my mood is 3.4/5 on Wednesdays... It's like checking the weather inside my own head without knowing where the wind is coming from.",
          source: "Google Play Store (Stoic App Review)",
          desiredOutcome: "Collegare frammenti sparsi di memoria su orizzonti temporali lunghi per rilevare la traiettoria profonda (le costanti ricorrenti) anziché freddi punteggi matematici.",
          hiddenFrustration: "I competitor visualizzano i dati emotivi come se fossero contapassi (statistiche numeriche sterili), dimenticando che un'emozione non è misurabile in percentuale.",
          emotionalLanguage: "'pretty but totally useless', 'checking the weather inside my own head', 'just gathering my data'",
          featureRequest: "Un 'Romanzo Biografico Continuativo' o un modulo memonico automatico che connetta i diari di mesi fa con quelli odierni.",
          reasonForChurn: "Mancanza di insight qualitativi e amnesia progressiva dell'app che trasforma il diario in un accumulo inerte di testi.",
          trustSignals: "Nessun grafico cartesiano banale dell'umore. Trattare la mente come letteratura, non come matematica o telemetria.",
          purchaseMotivation: "Pagherai volentieri per un'intelligenza capace di dirmi: 'Ti ricordi di cosa avevi terrore lo scorso Natale? È la stessa sensazione di stamattina, e si attiva sempre quando ricevi quell'email.'",
          exactVocabulary: ["pretty but totally useless", "checking the weather", "underlying loop", "massive grid"]
        }
      ],
      opportunityReport: {
        repeatedComplaints: [
          "Grafici cartesiani e numerici dell'umore totalmente sterili e privi di utilità reale.",
          "Amnesia delle applicazioni che trattano ogni giorno come una tabula rasa scorrelata dal passato."
        ],
        unmetNeeds: [
          "Collegamento narrativo e semantico continuo tra ricordi distanti (Memoria Leggendaria a Lungo Termine)."
        ],
        marketGaps: [
          "Assenza di architetture di diario incentrate sulla 'riorganizzazione della vita come un romanzo continuativo'."
        ],
        emotionalPatterns: [
          "Disorientamento emotivo guidato dalla quantificazione selvaggia della salute mentale (quantified self)."
        ],
        competitorWeaknesses: [
          "Incapacità di elaborare analisi testuali longitudinali.",
          "Semplificazione di vissuti complessi in punteggi da 1 a 5."
        ],
        opportunitiesForHuMind: [
          "Consolidare la superiorità della nostra 'Memoria Narrativa a Lungo Termine'.",
          "Reinventare il report settimanale rifiutando i grafici per favorire il testo continuativo."
        ]
      },
      featuresOpportunityList: [
        {
          title: "Il Ponte delle Ricorrenze Temporali",
          description: "Un modulo di scansione retrospettiva che scova i punti di contatto tra la scrittura odierna e i diari dello scorso anno, tracciando i cerchi che si chiudono.",
          userEvidenceQuote: "I want a tool that can connect what I wrote last Christmas to how I am feeling today."
        }
      ],
      messagingOpportunityList: [
        {
          channel: "Newsletter di Lancio",
          hook: "La tua mente non è un contapassi. Basta quantificare l'umore. Comincia a leggerti davvero.",
          userEvidenceQuote: "The graphs are pretty but totally useless. It's like checking the weather inside my own head."
        }
      ],
      founderActionList: [
        {
          action: "Bocciare i grafici e proporre mappe di archetipi",
          priority: "High",
          rationale: "La frustrazione descritta come 'pretty but totally useless' è diffusissima. Venderci come 'l'app di diario senza grafici cartesiani' crea un posizionamento d'élite intellettuale estremamente polarizzante."
        }
      ]
    }
  }
];

