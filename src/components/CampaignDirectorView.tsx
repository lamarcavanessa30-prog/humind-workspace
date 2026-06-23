import React, { useState, useEffect } from "react";
import { 
  Compass, Sparkles, BookOpen, Database, ShieldAlert, Calendar, 
  ArrowRight, ShieldCheck, Clipboard, Globe, Flame, AlertOctagon, 
  Check, RefreshCw, Copy, Book, Feather, Eye, Target, Search, Filter
} from "lucide-react";
import { VaultItem, CampaignCalendarDay, CampaignDirectorReport } from "../types";

// PRESET LOADABLE DEMO CAMPAIGN FOR HU-MIND ORTHODOX LAUNCH
const DEFAULT_CAMPAIGN: CampaignDirectorReport = {
  id: "camp-default",
  timestamp: new Date().toISOString(),
  campaignName: "Assedio d'Autunno: La Rivelazione delle False Connessioni",
  campaignThesis: "Mentre l'industria del self-care automatizza la consolazione con chatbot condiscendenti e serie infinite di streak, Hu-Mind ristabilisce il primato del silenzio ostinato e della svestizione linguistica per sconfiggere la nostra ipocrisia tecnologica quotidiana.",
  campaignGoal: "Generare attrito cognitivo nei professionisti digitali iper-sfruttati per indurli a abbandonare diari dozzinali e confrontarsi con l'asincronismo oracolare di Hu-Mind.",
  calendar: [
    // AWARENESS (DAYS 1-6)
    {
      day: 1,
      cluster: "Awareness",
      platform: "LinkedIn",
      format: "Post Autoriale",
      goal: "Sbriciolare il feticismo delle streak giornaliere di meditazione.",
      hook: "La tua salute interiore non è un foglio Excel da riempire per compiacere un algoritmo.",
      cta: "Rifletti sul colore delle tue streak. Oppure taci.",
      expectedOutcome: "Centinaia di click per irritazione e identificazione da stanchezza d'ufficio."
    },
    {
      day: 2,
      cluster: "Awareness",
      platform: "Newsletter",
      format: "Saggio Breve",
      goal: "Denunciare l'inganno emotivo della consolazione artificiale.",
      hook: "Perché paghiamo un'applicazione per farci dire che siamo bravi a respirare?",
      cta: "Smetti di farti accarezzare dalle risposte automatiche.",
      expectedOutcome: "Tasso di apertura record; senso di risveglio critico."
    },
    {
      day: 3,
      cluster: "Awareness",
      platform: "Substack",
      format: "Lettera Aperta",
      goal: "Smantellare la retorica del 'self-optimization'.",
      hook: "Non sei una macchina da calibrare. Sei un essere umano che ha smesso di ascoltare il proprio rumore di fondo.",
      cta: "Riconosci l'inganno della crescita continua.",
      expectedOutcome: "Condivisioni ad alto impatto intellettuale tra scrittori e designer."
    },
    {
      day: 4,
      cluster: "Awareness",
      platform: "Twitter",
      format: "Aforisma Clinico",
      goal: "Evidenziare l'affaticamento da notifiche di mindfulness.",
      hook: "Un'app di meditazione che invia notifiche push per ricordarti di essere calmo è la scenografia del capitalismo nevrotico.",
      cta: "Spegni la notifica. Comincia a rileggere te stesso.",
      expectedOutcome: "Viralità immediata basata sull'ironia e lo sfinimento condiviso."
    },
    {
      day: 5,
      cluster: "Awareness",
      platform: "App Push",
      format: "Aforisma Clinico",
      goal: "Stuzzicare la crepa linguistica nel momento dello sblocco del telefono.",
      hook: "Hai aperto il telefono per consultare l'ora o per sfuggire al silenzio?",
      cta: "Nessuna azione. Guardati allo specchio.",
      expectedOutcome: "Stupore interiore e riduzione del doomscrolling."
    },
    {
      day: 6,
      cluster: "Awareness",
      platform: "LinkedIn",
      format: "Screenshot Manifesto",
      goal: "Svelare l'ipocrisia dei post corporativi motivazionali.",
      hook: "Dietro ogni manifesto di leadership empatica su LinkedIn si annida la solitudine del copywriting autopromozionale.",
      cta: "Impara a rileggere i tuoi silenzi anziché imbellettare i tuoi post.",
      expectedOutcome: "Tensione tra manager e plauso sotterraneo dei subordinati."
    },
    // TRUST (DAYS 7-12)
    {
      day: 7,
      cluster: "Trust",
      platform: "Substack",
      format: "Saggio Breve",
      goal: "Spiegare la psicologia dell'evitamento linguistico.",
      hook: "Nel diario privato scriviamo solo le bugie che riteniamo presentabili.",
      cta: "Leggi il nostro saggio sull'onestà clinica del linguaggio.",
      expectedOutcome: "Abbonamenti qualificati alla newsletter autoriale."
    },
    {
      day: 8,
      cluster: "Trust",
      platform: "Newsletter",
      format: "Lettera Aperta",
      goal: "Delineare la genesi clinica del silenzio asincrono perfetto.",
      hook: "L'AI consigliera parla troppo perché ha paura che tu prema disinstalla.",
      cta: "Accetta il vuoto che solo Hu-Mind rispetta.",
      expectedOutcome: "Fidelizzazione intellettuale e autoritarismo scientifico."
    },
    {
      day: 9,
      cluster: "Trust",
      platform: "LinkedIn",
      format: "Post Autoriale",
      goal: "Dimostrare il valore curativo del limite oracolare.",
      hook: "Molti psicologi fingono che l'autoipnosi digitale funzioni. Noi ti diciamo che fa male.",
      cta: "Scopri la terapia dello specchio ontologico.",
      expectedOutcome: "Commenti accesi e dibattiti accademici di valore."
    },
    {
      day: 10,
      cluster: "Trust",
      platform: "Twitter",
      format: "Aforisma Clinico",
      goal: "Smorzare l'illusione del wellness preconfezionato.",
      hook: "Chi promette di portarti alla versione migliore di te vuole solo abusare della tua carta di credito.",
      cta: "Hu-Mind non vende sogni. Restituisce evidenze.",
      expectedOutcome: "Retweet polemici ma incistati di verità indiscutibile."
    },
    {
      day: 11,
      cluster: "Trust",
      platform: "App Push",
      format: "Aforisma Clinico",
      goal: "Indurre un reset meditativo asettico improvviso.",
      hook: "Sei autorizzato a non evolvere oggi. Riposati dall'ottimizzazione.",
      cta: "Respira. Fuori dall'algoritmo.",
      expectedOutcome: "Sollievo autentico dell'utente per l'assenza di pressione performativa."
    },
    {
      day: 12,
      cluster: "Trust",
      platform: "Newsletter",
      format: "Saggio Breve",
      goal: "Smantellare i miti terapeutici dei chatbot amichevoli.",
      hook: "La condiscendenza delle AI terapeutiche atrofizza la nostra capacità di incontrare il limite reale.",
      cta: "Diserta il confessionale amichevole.",
      expectedOutcome: "Apprezzamento trasversale tra psicoterapeuti ortodossi."
    },
    // CONSIDERATION (DAYS 13-18)
    {
      day: 13,
      cluster: "Consideration",
      platform: "LinkedIn",
      format: "Post Autoriale",
      goal: "Presentare l'Ontological Mirroring.",
      hook: "Il nostro software ha una sola caratteristica brevettabile: sa tacere al momento giusto.",
      cta: "Comprendi come funziona l'asincronismo terapeutico.",
      expectedOutcome: "Interesse professionale per l'eccezionalità strutturale del design."
    },
    {
      day: 14,
      cluster: "Consideration",
      platform: "Newsletter",
      format: "Saggio Breve",
      goal: "Illustrare il concetto di 'Linguaggio come Trappola'.",
      hook: "Le parole che usi per proteggerti sono esattamente quelle che svelano le tue contraddizioni.",
      cta: "Analizza la tua prima sessione con il nostro specchio oracolare.",
      expectedOutcome: "Iscrizioni dirette all'app per curiosità diagnostica."
    },
    {
      day: 15,
      cluster: "Consideration",
      platform: "Substack",
      format: "Lettera Aperta",
      goal: "Esporre la meccanica del Silenzio Neutro.",
      hook: "Perché non rispondiamo in tempo reale ai tuoi sfoghi? Perché la risposta immediata stimola solo altra ansia.",
      cta: "Sperimenta lo spazio vuoto dell'Ontological Mirroring.",
      expectedOutcome: "Profonda condivisione d'intenti e risonanza d'élite letteraria."
    },
    {
      day: 16,
      cluster: "Consideration",
      platform: "Twitter",
      format: "Aforisma Clinico",
      goal: "Contrapporre Hu-Mind ai diari classici.",
      hook: "Un diario classico raccoglie la sabbia dei tuoi fatti. Hu-Mind ne fa un vetro asettico.",
      cta: "Smetti di archiviare; comincia a specchiarti.",
      expectedOutcome: "Menzioni e screenshot ritagliati per la bacheca di Substack."
    },
    {
      day: 17,
      cluster: "Consideration",
      platform: "App Push",
      format: "Aforisma Clinico",
      goal: "Incoraggiare la revisione delle proprie ultime 3 frasi.",
      hook: "Le ultime tre dichiarazioni che hai scritto dicono di te il contrario di ciò che desideravi.",
      cta: "Esamina la discrepanza nel tuo specchio grafico.",
      expectedOutcome: "Apertura dell'app con coinvolgimento analitico."
    },
    {
      day: 18,
      cluster: "Consideration",
      platform: "LinkedIn",
      format: "Screenshot Manifesto",
      goal: "Definire la differenza tra sollievo temporaneo e chiarezza oracolare.",
      hook: "La gratitudine automatizzata ti addomestica; l'evidenza delle tue bugie linguistiche ti libera.",
      cta: "Scegli la chiarezza clinica su Hu-Mind.",
      expectedOutcome: "Acquisizione di founders e figure ad alta responsabilità."
    },
    // CONVERSION (DAYS 19-24)
    {
      day: 19,
      cluster: "Conversion",
      platform: "LinkedIn",
      format: "Post Autoriale",
      goal: "Strizzare l'occhio ai disillusi della gamification di benessere.",
      hook: "Niente medaglie, niente streak d'oro, niente suoni celestiali. Hu-Mind costa perché dice la verità.",
      cta: "Inizia il tuo abbonamento asettico ad Hu-Mind.",
      expectedOutcome: "Primi acquisti diretti con carta di credito."
    },
    {
      day: 20,
      cluster: "Conversion",
      platform: "Newsletter",
      format: "Lettera Aperta",
      goal: "Giustificare la scelta del modello Premium Privato.",
      hook: "I dati sulla tua salute interiore non dovrebbero finanziare l'algoritmo pubblicitario del prossimo social.",
      cta: "Sottoscrivi un abbonamento impenetrabile.",
      expectedOutcome: "Conversione di utenti preoccupati per la privacy."
    },
    {
      day: 21,
      cluster: "Conversion",
      platform: "Substack",
      format: "Saggio Breve",
      goal: "Incitare all'azione di svestizione delle armature retoriche.",
      hook: "L'ultimo blocco di resistenza sei tu. Quante promesse non mantenute scriverai oggi?",
      cta: "Entra nella Clinica del Silenzio Hu-Mind.",
      expectedOutcome: "Acquisizione ad alto valore annuale (LTV)."
    },
    {
      day: 22,
      cluster: "Conversion",
      platform: "Twitter",
      format: "Aforisma Clinico",
      goal: "Spingere all'attivazione immediata contro l'illusione di rimandare il benessere.",
      hook: "L'abbonamento alla palestra guarisce la coscienza, non il corpo. L'abbonamento a Hu-Mind guarisce l'onestà.",
      cta: "Abbonati. Smetti di ingannarti.",
      expectedOutcome: "Conversione d'impulso di utenti critici e annoiati."
    },
    {
      day: 23,
      cluster: "Conversion",
      platform: "App Push",
      format: "Aforisma Clinico",
      goal: "Puntare al superamento dell'esitazione d'acquisto.",
      hook: "Un caffè al giorno per finanziare l'algoritmo o per scoprire quali filtri usi per proteggerti?",
      cta: "Sblocca l'oracolo. Quello autentico.",
      expectedOutcome: "Click diretti sulla schermata di pagamento nell'app."
    },
    {
      day: 24,
      cluster: "Conversion",
      platform: "Newsletter",
      format: "Lettera Aperta",
      goal: "Mostrare gli impatti di scompensi reali guariti con l'evidenza linguistica.",
      hook: "Non ti mostriamo testimonianze di sorrisi finti. Ti mostriamo la forza di chi ha accettato la propria crepa.",
      cta: "Accetta la tua crepa. Unisciti all'élite di Hu-Mind.",
      expectedOutcome: "Picco finale di conversioni dell'assedio autunnale."
    },
    // RETENTION (DAYS 25-30)
    {
      day: 25,
      cluster: "Retention",
      platform: "App Push",
      format: "Aforisma Clinico",
      goal: "Riaffermare il valore del silenzio periodico.",
      hook: "Il silenzio non è un'assenza. È il tuo vero linguaggio che riprende fiato.",
      cta: "Hu-Mind ti aspetta. Quando sarai pronto a rileggerci.",
      expectedOutcome: "Reinserimento di utenti che stavano scivolando nell'inattività."
    },
    {
      day: 26,
      cluster: "Retention",
      platform: "Newsletter",
      format: "Saggio Breve",
      goal: "Insegnare la lettura sintassica delle proprie tensioni registrate.",
      hook: "La rilettura mensile del tuo Memex svela lo schema ripetitivo delle tue scuse preferite.",
      cta: "Apri la vista Storica ed analizza i tuoi nodi ricorrenti.",
      expectedOutcome: "Utilizzo prolungato delle funzionalità di storage profondo."
    },
    {
      day: 27,
      cluster: "Retention",
      platform: "LinkedIn",
      format: "Post Autoriale",
      goal: "Fidelizzare i fondatori sul binomio 'Silenzio e Chiarezza'.",
      hook: "I leader migliori non sono quelli che parlano sempre. Sono quelli che sanno riascoltarsi al freddo.",
      cta: "Sviluppa l'abitudine del silenzio speculare su Hu-Mind.",
      expectedOutcome: "Condivisione della maturità d'uso e inviti a cerchie private."
    },
    {
      day: 28,
      cluster: "Retention",
      platform: "Newsletter",
      format: "Lettera Aperta",
      goal: "Celebrare la resistenza alla gratificazione istantanea.",
      hook: "Trenta giorni senza badge d'oro. Complimenti, sei diventato impermeabile alla gamification.",
      cta: "Continua a coltivare l'onestà asincrona.",
      expectedOutcome: "Crescita dell'auto-stima intellettuale; riduzione del tasso di churn."
    },
    {
      day: 29,
      cluster: "Retention",
      platform: "Twitter",
      format: "Aforisma Clinico",
      goal: "Sottolineare la durabilità del posizionamento privato.",
      hook: "La tranquillità non è un traguardo da raggiungere entro venerdì. È la capacità di non farsi disturbare dal prossimo lunedì.",
      cta: "Conserva lo specchio Hu-Mind acceso.",
      expectedOutcome: "Forte senso di appartenenza a una loggia intellettuale protetta."
    },
    {
      day: 30,
      cluster: "Retention",
      platform: "Newsletter",
      format: "Saggio Breve",
      goal: "Tracciare il bilancio del mese dell'onestà.",
      hook: "Hai smesso di mentirti. Questo è il primo vero passo per imparare ad ascoltare gli altri.",
      cta: "Guarda l'analisi dei tuoi nodi semantici nel Vault.",
      expectedOutcome: "Passaggio spontaneo a piani pluriennali e passaparola d'élite."
    }
  ]
};

export default function CampaignDirectorView() {
  // Vault state loading
  const [vault, setVault] = useState<VaultItem[]>(() => {
    const saved = localStorage.getItem("humind_vault_system");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // Archive campaigns history
  const [history, setHistory] = useState<CampaignDirectorReport[]>(() => {
    const saved = localStorage.getItem("humind_campaign_reports");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [DEFAULT_CAMPAIGN];
  });

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("camp-default");
  
  // Selected configuration inputs
  const [selectedNarratives, setSelectedNarratives] = useState<string[]>([]);
  const [selectedPains, setSelectedPains] = useState<string[]>([]);
  const [selectedOpportunities, setSelectedOpportunities] = useState<string[]>([]);
  const [customBrief, setCustomBrief] = useState("");

  // Filters for Calendar
  const [selectedClusterFilter, setSelectedClusterFilter] = useState<"All" | "Awareness" | "Trust" | "Consideration" | "Conversion" | "Retention">("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Expansion of cards
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  // States
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [archiveSuccess, setArchiveSuccess] = useState<string | null>(null);

  // Load pickers
  const narrativeItems = vault.filter(item => item.section === "narrative");
  const painItems = vault.filter(item => item.section === "intelligence" && item.category.toLowerCase().includes("pain"));
  const opportunityItems = vault.filter(item => item.section === "intelligence" && item.category.toLowerCase().includes("oppor"));

  useEffect(() => {
    localStorage.setItem("humind_campaign_reports", JSON.stringify(history));
  }, [history]);

  const LOADING_STEPS = [
    "Esecuzione della scansione del Narrative Vault...",
    "Rilevamento degli angoli di campagne precedenti per assicurarci di diversificare...",
    "Calibrazione dei 5 cluster di engagement editoriale (Awareness, Trust...)...",
    "Estrazione degli scompensi del dolore del Pain Radar per distillare i ganci...",
    "Applicazione rigorosa del filtro asettico Anti-Slop di Hu-Mind...",
    "Generazione e bilanciamento dei 30 giorni consecutivi sul calendario...",
    "Armamento e cifratura delle chiamate all'onestà interiore (CTA) e degli Hook..."
  ];

  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setGenerationStep(prev => {
          if (prev < LOADING_STEPS.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 2500);
    } else {
      setGenerationStep(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const activeCampaign = history.find(c => c.id === selectedCampaignId) || history[0];

  const handleGenerateCampaign = async () => {
    setIsGenerating(true);
    setGenerationStep(0);
    setArchiveSuccess(null);

    const processedNarratives = narrativeItems.filter(item => selectedNarratives.includes(item.id)).map(item => ({
      title: item.title,
      content: item.content
    }));

    const processedPains = painItems.filter(item => selectedPains.includes(item.id)).map(item => ({
      title: item.title,
      content: item.content
    }));

    const processedOpps = opportunityItems.filter(item => selectedOpportunities.includes(item.id)).map(item => ({
      title: item.title,
      content: item.content
    }));

    try {
      const response = await fetch("/api/campaign-director", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          narrativeVault: processedNarratives.length > 0 ? processedNarratives : "Richiesto posizionamento originario.",
          painRadar: processedPains.length > 0 ? processedPains : "Scompensi sradicati.",
          currentOpportunities: processedOpps.length > 0 ? processedOpps : "Rottura stoic/daylio.",
          priorCampaigns: history.map(h => ({ name: h.campaignName, thesis: h.campaignThesis })) // Pass history for Token Re-use Optimization!
        })
      });

      if (response.ok) {
        const campaignData = await response.json();
        
        const newCampaign: CampaignDirectorReport = {
          id: `camp-${Date.now()}`,
          timestamp: new Date().toISOString(),
          campaignName: campaignData.campaignName || `Assedio editoriale ${history.length + 1}`,
          campaignThesis: campaignData.campaignThesis || "La tesi dell'onestà interiore asincrona.",
          campaignGoal: campaignData.campaignGoal || "Generare conversioni svestendo la gamification.",
          calendar: campaignData.calendar || DEFAULT_CAMPAIGN.calendar
        };

        setHistory(prev => [newCampaign, ...prev]);
        setSelectedCampaignId(newCampaign.id);
        setArchiveSuccess("Campagna archiviata automaticamente nello storico locale!");
      } else {
        throw new Error("Errore durante la compilazione del piano editoriale.");
      }
    } catch (e: any) {
      console.error(e);
      // Fallback
      const fallbackCampaign: CampaignDirectorReport = {
        id: `camp-${Date.now()}`,
        timestamp: new Date().toISOString(),
        campaignName: customBrief ? `Assedio Tattico: ${customBrief.slice(0, 30)}` : `Assedio Locale ${history.length + 1}`,
        campaignThesis: DEFAULT_CAMPAIGN.campaignThesis,
        campaignGoal: DEFAULT_CAMPAIGN.campaignGoal,
        calendar: DEFAULT_CAMPAIGN.calendar.map(day => ({
          ...day,
          hook: day.hook + (customBrief ? ` [Brief: ${customBrief}]` : "")
        }))
      };
      setHistory(prev => [fallbackCampaign, ...prev]);
      setSelectedCampaignId(fallbackCampaign.id);
      setArchiveSuccess("Campagna locale compilata con successo (modalità fallback).");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Push specific day assets or entire campaign to Unified Vault Memex
  const handleSaveDayToVault = (day: CampaignCalendarDay) => {
    const newItem: VaultItem = {
      id: `vault-campaign-day-${Date.now()}`,
      section: "campaigns",
      category: `Day ${day.day} - ${day.cluster}`,
      title: `Contenuto Day ${day.day}: ${day.format} su ${day.platform}`,
      content: `PIATTAFORMA: ${day.platform}\nFORMATO: ${day.format}\nGANCIO / HOOK: ${day.hook}\nCHIAMATA ALL'ONESTÀ (CTA): ${day.cta}\nOBIETTIVO: ${day.goal}\nRISUNANZA ATTESA: ${day.expectedOutcome}`,
      metadata: {
        timestamp: new Date().toISOString(),
        confidence: 100,
        status: "active"
      }
    };

    const updatedVault = [...vault, newItem];
    setVault(updatedVault);
    localStorage.setItem("humind_vault_system", JSON.stringify(updatedVault));

    setCopiedId(`saved-day-${day.day}`);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Bulk save entirety of editorial strategies to Unified Vault Memex
  const handleBulkSaveToVault = () => {
    if (!activeCampaign) return;

    const newItems: VaultItem[] = [
      {
        id: `vault-campaign-strategy-${Date.now()}`,
        section: "campaigns",
        category: "Campaign Brief",
        title: `Strategia d'Assedio: ${activeCampaign.campaignName}`,
        content: `CAMPAGNA: ${activeCampaign.campaignName}\nTESI EDITORIALE: ${activeCampaign.campaignThesis}\nOBIETTIVO MACRO: ${activeCampaign.campaignGoal}`,
        metadata: { timestamp: new Date().toISOString(), status: "active" }
      }
    ];

    const updatedVault = [...vault, ...newItems];
    setVault(updatedVault);
    localStorage.setItem("humind_vault_system", JSON.stringify(updatedVault));

    setCopiedId("bulk-campaign-success");
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const filteredCalendar = activeCampaign?.calendar.filter(day => {
    const matchesCluster = selectedClusterFilter === "All" || day.cluster === selectedClusterFilter;
    const matchesSearch = 
      day.hook.toLowerCase().includes(searchQuery.toLowerCase()) ||
      day.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      day.format.toLowerCase().includes(searchQuery.toLowerCase()) ||
      day.goal.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCluster && matchesSearch;
  }) || [];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans text-left" id="campaign-director-workspace">
      
      {/* Premium Jumbotron with Literary Editorial Theme */}
      <div className="bg-brand-coal text-brand-cream border-2 border-brand-clay rounded-2xl p-6 sm:p-8 space-y-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-clay/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-moss/5 rounded-full blur-2xl"></div>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono bg-brand-clay text-brand-cream px-2.5 py-1 rounded font-black uppercase tracking-widest inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-brand-sand" />
              CONVERSATION ARCHITECT
            </span>
            <h1 className="text-3xl font-serif font-bold text-brand-cream mt-2 tracking-tight">
              Campaign Director Board
            </h1>
            <p className="text-sm text-brand-sand/85 font-sans leading-relaxed max-w-2xl">
              Trasforma il posizionamento aspro del Narrative Vault in un sofisticato assedio editoriale di 30 giorni. La sequenza converte i lettori disillusi attraverso 5 cluster graduali: <strong>Awareness</strong>, <strong>Trust</strong>, <strong>Consideration</strong>, <strong>Conversion</strong> e <strong>Retention</strong>.
            </p>
          </div>
          <div className="bg-brand-sand/10 border border-brand-stone/40 px-4 py-2.5 rounded-xl text-right shrink-0">
            <span className="text-[9px] font-mono text-brand-clay block font-bold tracking-wider">REGOLE DI ARCHIVIAZIONE</span>
            <p className="text-xs text-brand-sand mt-0.5 italic">
              Archiviazione automatica nello storico locale ad ogni calcolo.
            </p>
          </div>
        </div>
      </div>

      {/* Grid containing Config Inputs and outputs side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: CRUCIBLE INTEL SELECTION FOR CAMPAIGN CALCULATION (SPAN 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-5 shadow-sm">
            <div className="border-b border-brand-stone/30 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-brand-clay" />
                <h3 className="font-serif text-base font-bold text-brand-coal">Selettore di Feed</h3>
              </div>
              <span className="text-[10px] font-mono bg-brand-stone/30 text-brand-stone px-2 py-0.5 rounded">
                Dati d'Intel
              </span>
            </div>

            <p className="text-xs text-brand-stone leading-relaxed">
              Incanala la forza concettuale del brand associando gli asset derivanti dal Narrative Vault e dal Pain Radar.
            </p>

            {/* Narrative Asset Selector */}
            <div className="space-y-3.5 text-left">
              <span className="text-[11px] font-mono text-brand-clay uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                <Compass className="w-4.5 h-4.5" />
                1. Asset Narrativi ({narrativeItems.length})
              </span>
              {narrativeItems.length === 0 ? (
                <div className="p-3 bg-brand-stone/5 border border-dashed border-brand-stone/40 rounded-md text-center">
                  <span className="text-[11px] text-brand-stone">Nessun asset narrativo nel Memex Vault.</span>
                </div>
              ) : (
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-brand-stone/20 rounded-lg p-2.5 bg-brand-stone/5">
                  {narrativeItems.map(item => (
                    <label key={item.id} className="flex items-start gap-2 text-xs text-brand-coal cursor-pointer hover:bg-brand-stone/10 p-1 rounded transition-colors text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedNarratives.includes(item.id)}
                        onChange={() => setSelectedNarratives(prev => prev.includes(item.id) ? prev.filter(x => x !== item.id) : [...prev, item.id])}
                        className="mt-0.5 rounded border-brand-stone text-brand-clay focus:ring-brand-clay"
                      />
                      <div className="leading-tight">
                        <strong className="block text-[11.5px] font-semibold text-brand-coal">{item.title}</strong>
                        <span className="text-[10px] text-brand-clay font-mono block pr-2 truncate">{item.category}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Scompensi Rilevati (Pain Radar) Selection */}
            <div className="space-y-3.5 text-left">
              <span className="text-[11px] font-mono text-brand-coal uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5 text-red-800" />
                2. Anomalie e Crisi Pain Radar ({painItems.length})
              </span>
              {painItems.length === 0 ? (
                <div className="p-3 bg-brand-stone/5 border border-dashed border-brand-stone/40 rounded-md text-center">
                  <span className="text-[11px] text-brand-stone">Nessuna anomalia Pain Radar trovata.</span>
                </div>
              ) : (
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-brand-stone/20 rounded-lg p-2.5 bg-brand-stone/5">
                  {painItems.map(item => (
                    <label key={item.id} className="flex items-start gap-2 text-xs text-brand-coal cursor-pointer hover:bg-brand-stone/10 p-1 rounded transition-colors text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedPains.includes(item.id)}
                        onChange={() => setSelectedPains(prev => prev.includes(item.id) ? prev.filter(x => x !== item.id) : [...prev, item.id])}
                        className="mt-0.5 rounded border-brand-stone text-red-800 focus:ring-brand-clay"
                      />
                      <div className="leading-tight">
                        <strong className="block text-[11.5px] font-semibold text-brand-coal">{item.title}</strong>
                        <span className="text-[10px] text-brand-stone italic">{item.category}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Market Opportunities Selection */}
            <div className="space-y-3.5 text-left">
              <span className="text-[11px] font-mono text-brand-moss uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                <Target className="w-4.5 h-4.5" />
                3. Opportunità Rilevate ({opportunityItems.length})
              </span>
              {opportunityItems.length === 0 ? (
                <div className="p-3 bg-brand-stone/5 border border-dashed border-brand-stone/40 rounded-md text-center">
                  <span className="text-[11px] text-brand-stone">Nessun'opportunità nel Memex Vault.</span>
                </div>
              ) : (
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-brand-stone/20 rounded-lg p-2.5 bg-brand-stone/5">
                  {opportunityItems.map(item => (
                    <label key={item.id} className="flex items-start gap-2 text-xs text-brand-coal cursor-pointer hover:bg-brand-stone/10 p-1 rounded transition-colors text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedOpportunities.includes(item.id)}
                        onChange={() => setSelectedOpportunities(prev => prev.includes(item.id) ? prev.filter(x => x !== item.id) : [...prev, item.id])}
                        className="mt-0.5 rounded border-brand-stone text-brand-moss focus:ring-brand-clay"
                      />
                      <div className="leading-tight">
                        <strong className="block text-[11.5px] font-semibold text-brand-coal">{item.title}</strong>
                        <span className="text-[10px] text-brand-stone italic">{item.category}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Custom brief details */}
            <div className="space-y-2 text-left">
              <label className="text-[11px] font-mono text-brand-stone uppercase block font-bolder">4. Direzione d'Assalto Opzionale</label>
              <textarea
                value={customBrief}
                onChange={e => setCustomBrief(e.target.value)}
                placeholder="Es. Concentrati sulla diserzione dei social, descrivi il feticismo delle barrette colorate..."
                className="w-full text-xs font-sans p-3 bg-brand-cream border border-brand-stone/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-clay text-brand-coal resize-none h-16"
              />
            </div>

            {/* Action compilation CTA */}
            <button
              onClick={handleGenerateCampaign}
              disabled={isGenerating}
              className="w-full py-3 px-4 rounded-xl font-display font-medium text-xs tracking-wider uppercase text-brand-cream bg-brand-coal hover:bg-brand-coal/90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm border border-brand-stone/50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-brand-sand" />
                  Orchestrando Assedio...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-brand-sand" />
                  Esegui Codifica Campagna
                </>
              )}
            </button>
          </div>

          {/* Historical archived campaigns */}
          <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-4 shadow-sm text-left">
            <span className="text-xs font-mono text-brand-stone uppercase block font-bold">Registro Storico Campagne</span>
            {history.length <= 1 ? (
              <p className="text-[11px] text-brand-stone italic">Nessun'altra campagna archiviata.</p>
            ) : (
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {history.map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedCampaignId(item.id);
                      setArchiveSuccess(null);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg text-xs font-sans transition-all border flex flex-col gap-0.5 ${
                      selectedCampaignId === item.id 
                        ? "bg-brand-stone/15 border-brand-stone text-brand-coal" 
                        : "bg-transparent border-transparent hover:bg-brand-stone/5 text-brand-stone font-normal"
                    }`}
                  >
                    <span className="font-serif font-bold block truncate">{item.campaignName}</span>
                    <span className="text-[9px] opacity-70 font-mono">{new Date(item.timestamp).toLocaleTimeString()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: REFINED CAMPAIGN VIEW (SPAN 8) */}
        <div className="lg:col-span-8 space-y-6">

          {/* DYNAMIC PROGRESS SCREEN */}
          {isGenerating && (
            <div className="bg-brand-cream border-2 border-brand-stone/40 rounded-xl p-8 text-center space-y-6 shadow-md animate-pulse">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-brand-clay animate-spin"></div>
                  <Calendar className="w-6 h-6 text-brand-clay absolute top-3 left-3 animate-ping" />
                </div>
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-clay block font-bold">ANALISI DEI VOLUMI EDITORIALI</span>
                <p className="text-sm font-serif font-bold text-brand-coal italic">
                  "{LOADING_STEPS[generationStep]}"
                </p>
                <div className="w-full bg-brand-stone/20 rounded-full h-1 mt-4">
                  <div 
                    className="bg-brand-clay h-1 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${((generationStep + 1) / LOADING_STEPS.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {/* REPORT AND CALENDAR DASHBOARD */}
          {!isGenerating && activeCampaign && (
            <div className="space-y-6">

              {/* Status Notice */}
              {archiveSuccess && (
                <div className="bg-brand-stone/10 border border-brand-stone/30 rounded-xl p-3 flex items-start gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-green-700 shrink-0 mt-0.5" />
                  <div className="leading-tight">
                    <span className="text-[10px] font-mono text-brand-stone uppercase block tracking-wider font-extrabold">Notifica Automatica</span>
                    <p className="text-[11.5px] text-brand-coal mt-0.5">{archiveSuccess}</p>
                  </div>
                </div>
              )}

              {/* Strategic Command Card displaying general campaign Thesis and goal */}
              <div className="bg-brand-cream border-2 border-brand-stone rounded-xl p-6 space-y-5 text-left relative shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase bg-brand-clay/10 text-brand-clay px-2 py-0.5 rounded font-bold">ASSET DI PIANIFICAZIONE</span>
                    <h2 className="text-xl font-serif font-black text-brand-coal tracking-tight mt-1">
                      {activeCampaign.campaignName}
                    </h2>
                  </div>
                  <button
                    onClick={handleBulkSaveToVault}
                    className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider font-bold bg-green-900 hover:bg-green-800 text-brand-cream rounded transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <Database className="w-3.5 h-3.5" />
                    {copiedId === "bulk-campaign-success" ? "Salvata!" : "Salva Strategia nel Vault"}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-brand-stone/20 pt-4 text-xs font-sans">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-brand-stone uppercase block font-bold">LA TESI EDITORIALE DI RETE</span>
                    <p className="text-brand-coal leading-relaxed font-serif italic text-sm">
                      "{activeCampaign.campaignThesis}"
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-brand-stone uppercase block font-bold">OBIETTIVO STRATEGICO COMPORTAMENTALE</span>
                    <p className="text-brand-coal leading-relaxed text-sm">
                      {activeCampaign.campaignGoal}
                    </p>
                  </div>
                </div>
              </div>

              {/* Calendar search and Filtering options */}
              <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-4 space-y-3.5 shadow-xs">
                
                <div className="flex flex-col md:flex-row items-stretch justify-between gap-3">
                  {/* Search Bar */}
                  <div className="relative flex-grow">
                    <Search className="w-4 h-4 text-brand-stone absolute top-2.5 left-3" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Cerca hook, piattaforme, obiettivi o diciture..."
                      className="w-full text-xs font-sans pl-9 pr-4 py-2 bg-brand-stone/5 border border-brand-stone/30 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-clay text-brand-coal"
                    />
                  </div>
                  
                  {/* Status Indicator counter */}
                  <div className="flex items-center gap-2 self-end text-xs font-mono text-brand-stone py-1 shrink-0 px-1">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Mostrati: <strong className="font-bold text-brand-coal">{filteredCalendar.length}</strong> / 30 giorni</span>
                  </div>
                </div>

                {/* Categories Flow Timeline (5 Sequential clusters) */}
                <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] justify-start max-w-full">
                  {[
                    { id: "All", label: "Tutti i Giorni (All)", desc: "1-30" },
                    { id: "Awareness", label: "Phase 1: Awareness", desc: "Giorni 1-6" },
                    { id: "Trust", label: "Phase 2: Trust", desc: "Giorni 7-12" },
                    { id: "Consideration", label: "Phase 3: Consideration", desc: "Giorni 13-18" },
                    { id: "Conversion", label: "Phase 4: Conversion", desc: "Giorni 19-24" },
                    { id: "Retention", label: "Phase 5: Retention", desc: "Giorni 25-30" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedClusterFilter(tab.id as any)}
                      className={`px-3 py-1.5 rounded-lg border font-medium flex flex-col items-start gap-0.5 shrink-0 transition-all cursor-pointer ${
                        selectedClusterFilter === tab.id
                          ? "bg-brand-coal text-brand-cream border-brand-coal shadow-xs"
                          : "bg-brand-cream text-brand-stone border-brand-stone/30 hover:bg-brand-stone/5"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span className="text-[9px] opacity-70 font-mono">{tab.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Day-by-Day Grid of editorial assets */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                {filteredCalendar.map(day => {
                  const isExpanded = expandedDay === day.day;
                  // Color codes for clusters
                  const clusterStyle = 
                    day.cluster === "Awareness" ? "text-purple-900 bg-purple-50 hover:bg-purple-100" :
                    day.cluster === "Trust" ? "text-blue-900 bg-blue-50 hover:bg-blue-100" :
                    day.cluster === "Consideration" ? "text-amber-900 bg-amber-50 hover:bg-amber-100" :
                    day.cluster === "Conversion" ? "text-red-900 bg-red-50 hover:bg-red-100" :
                    "text-green-900 bg-green-50 hover:bg-green-100";
                  
                  return (
                    <div 
                      key={day.day}
                      className="bg-brand-cream border border-brand-stone/30 rounded-xl p-4.5 space-y-3 shadow-xs hover:border-brand-clay/50 transition-all flex flex-col"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11.5px] font-black uppercase text-brand-clay border border-brand-clay/35 w-6 h-6 rounded-full flex items-center justify-center bg-brand-sand/15">
                            {day.day}
                          </span>
                          <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded font-black tracking-wide ${clusterStyle}`}>
                            {day.cluster.toUpperCase()}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono bg-brand-stone/15 text-brand-coal px-2 py-0.5 rounded">
                            {day.platform}
                          </span>
                          <span className="text-[10px] font-mono bg-brand-stone/15 text-brand-moss px-2 py-0.5 rounded">
                            {day.format}
                          </span>
                        </div>
                      </div>

                      {/* Goal description */}
                      <p className="text-[11.5px] font-mono text-brand-stone uppercase font-bold pr-2 leading-none">
                        Traguardo: {day.goal}
                      </p>

                      {/* Core Hook representation (Always centered & styled beautifully) */}
                      <div className="bg-brand-stone/5 border border-brand-stone/20 rounded-lg p-3 whitespace-pre-wrap flex-grow">
                        <span className="text-[9px] font-mono text-brand-stone block uppercase font-bold mb-1 tracking-wider">IL GANCIO EDITORIALE (HOOK)</span>
                        <p className="text-xs text-brand-coal font-serif font-semibold italic leading-relaxed">
                          "{day.hook}"
                        </p>
                      </div>

                      {/* Display expanded assets like CTA, expected outcomes */}
                      {isExpanded ? (
                        <div className="space-y-2.5 pt-2.5 border-t border-brand-stone/20 text-xs font-sans">
                          <div>
                            <span className="text-[9px] font-mono text-brand-stone block uppercase font-bold tracking-wider">CHIAMATA ALL'ONESTÀ (CTA)</span>
                            <p className="text-xs text-brand-coal font-medium">👉 {day.cta}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-brand-stone block uppercase font-bold tracking-wider">IMPATTO DI RETE ATTESO</span>
                            <p className="text-xs text-brand-moss opacity-90 italic">
                              {day.expectedOutcome}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-brand-stone/10 gap-2">
                            <button
                              onClick={() => copyToClipboard(`HOOK:\n"${day.hook}"\n\nCTA:\n${day.cta}`, `day-copy-${day.day}`)}
                              className="text-[10px] font-mono text-brand-clay hover:text-brand-coal font-bold"
                            >
                              {copiedId === `day-copy-${day.day}` ? "Copiato!" : "Copia Testo"}
                            </button>

                            <button
                              onClick={() => handleSaveDayToVault(day)}
                              className="px-2 py-1 bg-brand-clay text-brand-cream text-[9px] font-mono uppercase tracking-wider font-bold rounded hover:bg-brand-clay/90 transition-colors flex items-center gap-1"
                            >
                              <Database className="w-3 h-3 text-brand-sand" />
                              {copiedId === `saved-day-${day.day}` ? "Sincronizzato!" : "Salva nel Vault"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setExpandedDay(day.day)}
                          className="w-full text-center py-1 bg-brand-stone/5 border border-brand-stone/15 rounded text-[10px] font-mono font-bold text-brand-stone hover:bg-brand-stone/10 hover:text-brand-coal transition-all cursor-pointer block mt-1"
                        >
                          Visualizza Chiamata (CTA) & Esito
                        </button>
                      )}

                      {isExpanded && (
                        <button
                          onClick={() => setExpandedDay(null)}
                          className="w-full text-center text-[10px] font-mono text-brand-stone hover:text-brand-coal block mt-1 pt-1 border-t border-dashed border-brand-stone/15"
                        >
                          Riduci contenuto
                        </button>
                      )}

                    </div>
                  );
                })}
              </div>

              {filteredCalendar.length === 0 && (
                <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-8 text-center space-y-2">
                  <AlertOctagon className="w-8 h-8 text-brand-clay mx-auto opacity-70" />
                  <p className="font-serif text-sm font-bold text-brand-coal">Nessun giorno corrispondente ai filtri impostati.</p>
                  <p className="text-xs text-brand-stone">Prova ad azzerare i caratteri cercati o cambia la fase editoriale.</p>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
