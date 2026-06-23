import React, { useState, useEffect } from "react";
import { 
  Plus, Trash2, History, AlertCircle, RefreshCw, 
  Sparkles, BookOpen, Sliders, ChevronDown, ChevronUp, 
  Settings, Menu, X, CheckCircle, Shield, TrendingUp,
  BarChart3, Users, Coins, MessageSquare, Target, Compass, Brain, Send, Flame, Book, ShieldAlert,
  Clipboard, Database, Activity, Calendar
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MarketingCampaign, MarketIntelligenceReport, VoiceOfCustomerReport,
  LaunchModeData, PricingStrategy, FounderCouncilMeeting,
  ImportHistoryItem, ReviewImporterAnalysis,
  CompetitorCommunityIntelligence, IntelligenceTrend, TrafficLightItem,
  PainFinding, MarketOpportunity, PainFeatureProduct, PainRadarReport
} from "./types";
import { 
  FEATURE_PRESETS, DEFAULT_MASTER_DOCUMENT, DEFAULT_TONE_DOCUMENT 
} from "./presets";
import {
  INITIAL_MARKET_INTELLIGENCE, INITIAL_VOC_REPORT, INITIAL_LAUNCH_DATA,
  INITIAL_PRICING_STRATEGY, INITIAL_COUNCIL_MEETING, INITIAL_IMPORTER_HISTORY
} from "./presets_extended";
import {
  INITIAL_INTELLIGENCE_VAULT, INITIAL_INTELLIGENCE_TRENDS, COMMUNITY_PRESETS
} from "./presets_intelligence";
import {
  PAIN_PRESETS, INITIAL_PAIN_REPORTS
} from "./presets_pain_radar";
import { HU_MIND_BRAND_STRATEGY, CREATIVE_DIRECTOR_SLOGANS } from "./presets_identity";
import { HU_MIND_CORE_DNA, CORE_KNOWLEDGE_VAULT, BULLSHIT_DETECTOR_RULES, ANTI_SLOGAN_PAIRS } from "./core_memory_vault";
import CampaignDisplay from "./components/CampaignDisplay";
import PainRadarView from "./components/PainRadarView";
import UnifiedVaultView from "./components/UnifiedVaultView";
import NarrativeDirectorView from "./components/NarrativeDirectorView";
import CampaignDirectorView from "./components/CampaignDirectorView";
import ContentFactoryView from "./components/ContentFactoryView";
import PublishingOSView from "./components/PublishingOSView";
import LearningLoopView from "./components/LearningLoopView";


// Loading text sequence
const LOADING_STEPS = [
  "Analizzando la funzionalità sotto la lente psicologica di Hu-Mind...",
  "Calibrando il tono di voce intimo ed empatico per evitare l'Hype commerciale...",
  "Estraendo i benefici di consapevolezza profonda ed evidenziando i pattern comportamentali...",
  "Formulando gli Hook di impatto silenzioso ed il Carosello per Instagram...",
  "Redigendo la Newsletter Narrativa e disegnando i blocchi della Landing Page...",
  "Rifinendo il post LinkedIn e l'aggiornamento confidenziale da inviare ai Founder...",
  "Eseguendo la revisione finale del copy per garantire integrità morale..."
];

export default function App() {
  // Overarching workspace state tab
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<"campaigns" | "growth" | "miner" | "launch" | "pricing" | "council" | "identity" | "director" | "importer" | "intelligence" | "pain_radar" | "vault_system" | "narrative_director" | "campaign_director" | "content_factory" | "publishing_os" | "learning_loop">("director");


  // Selected Brand Assets States
  const [selectedTagline, setSelectedTagline] = useState<string>("Le persone prima delle etichette");
  const [selectedSlogan, setSelectedSlogan] = useState<string>("L'AI ti ascolta. Hu-Mind ti aiuta a riascoltarti.");
  const [selectedLogoId, setSelectedLogoId] = useState<string>("concepto-6");

  // Input states for specific tabs
  const [launchTopic, setLaunchTopic] = useState("");
  const [councilTopic, setCouncilTopic] = useState("");

  // Report Container States (Pre-populated with extended presets)
  const [marketIntelligenceReport, setMarketIntelligenceReport] = useState<MarketIntelligenceReport>(INITIAL_MARKET_INTELLIGENCE);
  const [voiceOfCustomerReport, setVoiceOfCustomerReport] = useState<VoiceOfCustomerReport>(INITIAL_VOC_REPORT);
  const [launchModeData, setLaunchModeData] = useState<LaunchModeData>(INITIAL_LAUNCH_DATA);
  const [pricingStrategy, setPricingStrategy] = useState<PricingStrategy>(INITIAL_PRICING_STRATEGY);
  const [councilMeeting, setCouncilMeeting] = useState<FounderCouncilMeeting>(INITIAL_COUNCIL_MEETING);

  // Review Importer States
  const [importerText, setImporterText] = useState("");
  const [importerSource, setImporterSource] = useState("Reddit");
  const [importerUrl, setImporterUrl] = useState("");
  const [importerHistory, setImporterHistory] = useState<ImportHistoryItem[]>(INITIAL_IMPORTER_HISTORY);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>("hist-1");
  const [importerAnalysis, setImporterAnalysis] = useState<ReviewImporterAnalysis | null>(INITIAL_IMPORTER_HISTORY[0].analysis);
  const [isGeneratingImporter, setIsGeneratingImporter] = useState(false);
  const [isBatchMode, setIsBatchMode] = useState(false);

  // Competitor & Community Intelligence Engine States
  const [intelVault, setIntelVault] = useState<CompetitorCommunityIntelligence[]>(() => {
    const stored = localStorage.getItem("humind_intel_vault");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return INITIAL_INTELLIGENCE_VAULT;
  });
  const [intelTrends, setIntelTrends] = useState<IntelligenceTrend[]>(() => {
    const stored = localStorage.getItem("humind_intel_trends");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return INITIAL_INTELLIGENCE_TRENDS;
  });
  const [selectedIntelId, setSelectedIntelId] = useState<string>("intel-1");
  const [selectedIntel, setSelectedIntel] = useState<CompetitorCommunityIntelligence | null>(INITIAL_INTELLIGENCE_VAULT[0]);

  const [intelDatasetName, setIntelDatasetName] = useState("");
  const [intelRawText, setIntelRawText] = useState("");
  const [intelSelectedCompetitors, setIntelSelectedCompetitors] = useState<string[]>(["Stoic", "Daylio"]);
  const [intelSelectedCommunities, setIntelSelectedCommunities] = useState<string[]>(["r/Journaling", "Reddit"]);
  const [isGeneratingIntel, setIsGeneratingIntel] = useState(false);

  // Pain Radar States
  const [painVault, setPainVault] = useState<PainRadarReport[]>(() => {
    const stored = localStorage.getItem("humind_pain_vault");
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    return INITIAL_PAIN_REPORTS;
  });
  const [selectedPainReportId, setSelectedPainReportId] = useState<string>("report-streak-guilt");
  const [selectedPainReport, setSelectedPainReport] = useState<PainRadarReport | null>(INITIAL_PAIN_REPORTS[0]);
  const [painDatasetName, setPainDatasetName] = useState("");
  const [painRawText, setPainRawText] = useState("");
  const [isGeneratingPainRadar, setIsGeneratingPainRadar] = useState(false);
  const [painActivePanelTab, setPainActivePanelTab] = useState<"checklist" | "opportunities" | "features">("checklist");

  // Synchronize active pain report
  useEffect(() => {
    const active = painVault.find(r => r.id === selectedPainReportId) || painVault[0] || null;
    setSelectedPainReport(active);
  }, [selectedPainReportId, painVault]);

  // Persist pain vault to localStorage
  useEffect(() => {
    localStorage.setItem("humind_pain_vault", JSON.stringify(painVault));
  }, [painVault]);

  // Sub-navigation interfaces
  const [intelMainViewTab, setIntelMainViewTab] = useState<"dossier" | "trends">("dossier");
  const [intelReportTab, setIntelReportTab] = useState<"competitorScorecard" | "communityInsightsReport" | "featureGapAnalysis" | "positioningAnalysis" | "userComplaintAnalysis" | "churnAnalysis" | "emotionalLanguageAnalysis" | "vocabularyAnalysis">("competitorScorecard");

  // Synchronize active intel with selections
  useEffect(() => {
    const active = intelVault.find(i => i.id === selectedIntelId) || intelVault[0] || null;
    setSelectedIntel(active);
  }, [selectedIntelId, intelVault]);

  // Persist vault to local storage
  useEffect(() => {
    localStorage.setItem("humind_intel_vault", JSON.stringify(intelVault));
  }, [intelVault]);

  useEffect(() => {
    localStorage.setItem("humind_intel_trends", JSON.stringify(intelTrends));
  }, [intelTrends]);

  // Sub-loading states
  const [isGeneratingGrowth, setIsGeneratingGrowth] = useState(false);
  const [isGeneratingMiner, setIsGeneratingMiner] = useState(false);
  const [isGeneratingLaunch, setIsGeneratingLaunch] = useState(false);
  const [isGeneratingPricing, setIsGeneratingPricing] = useState(false);
  const [isGeneratingCouncil, setIsGeneratingCouncil] = useState(false);

  // Campaign list state
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);
  
  // Input form state
  const [featureName, setFeatureName] = useState("");
  const [featureDescription, setFeatureDescription] = useState("");
  const [masterDocument, setMasterDocument] = useState(DEFAULT_MASTER_DOCUMENT);
  const [toneDocument, setToneDocument] = useState(DEFAULT_TONE_DOCUMENT);
  
  // UI Expandable sections
  const [showGuides, setShowGuides] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Loading & Generation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentLoadingStepIdx, setCurrentLoadingStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Creative Director States
  const [directorTestInput, setDirectorTestInput] = useState("");
  const [isGeneratingDirectorSlogans, setIsGeneratingDirectorSlogans] = useState(false);
  const [selectedVaultDocId, setSelectedVaultDocId] = useState("documento-mastro");
  const [detectorInput, setDetectorInput] = useState("");
  const [detectorActiveRule, setDetectorActiveRule] = useState<any>(null);
  const [directorSubTab, setDirectorSubTab] = useState<"dna" | "vault" | "armeria" | "sandbox">("dna");
  const [activeShatterPair, setActiveShatterPair] = useState<any>(null);
  const [taffoAnswers, setTaffoAnswers] = useState({
    knownTruth: true,
    saidOpenly: true,
    impossibleToIgnore: true,
    screenshotWorthy: true,
    rememberTomorrow: true
  });

  // Dynamic fetcher functions for global level
  const fetchMarketIntelligence = async () => {
    setIsGeneratingGrowth(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/market-intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ masterDocument })
      });
      if (!response.ok) throw new Error("Errore durante il recupero dei dati competitivi.");
      const data = await response.json();
      setMarketIntelligenceReport(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile caricare Market Intelligence.");
    } finally {
      setIsGeneratingGrowth(false);
    }
  };

  const fetchReviewMiner = async () => {
    setIsGeneratingMiner(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/review-miner", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (!response.ok) throw new Error("Errore durante l'ascolto delle recensioni.");
      const data = await response.json();
      setVoiceOfCustomerReport(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile recuperare gli user insights.");
    } finally {
      setIsGeneratingMiner(false);
    }
  };

  const fetchFounderLaunch = async () => {
    setIsGeneratingLaunch(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/founder-launch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          topic: launchTopic || undefined,
          masterDocument,
          toneDocument
        })
      });
      if (!response.ok) throw new Error("Errore nell'attivazione del Founder Launch Mode.");
      const data = await response.json();
      setLaunchModeData(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile avviare il Founder Launch.");
    } finally {
      setIsGeneratingLaunch(false);
    }
  };

  const fetchPricingStrategy = async () => {
    setIsGeneratingPricing(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/pricing-strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (!response.ok) throw new Error("Errore durante il calcolo dell'architettura di pricing.");
      const data = await response.json();
      setPricingStrategy(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile calcolare il pricing.");
    } finally {
      setIsGeneratingPricing(false);
    }
  };

  const fetchFounderCouncil = async () => {
    setIsGeneratingCouncil(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/founder-council", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: councilTopic || undefined })
      });
      if (!response.ok) throw new Error("Errore nella convocazione del Founder Council.");
      const data = await response.json();
      setCouncilMeeting(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile convocare il Consiglio.");
    } finally {
      setIsGeneratingCouncil(false);
    }
  };

  const fetchReviewImporter = async () => {
    if (!importerText.trim()) {
      setErrorMsg("Per favore inserisci del testo o recensioni da importare.");
      return;
    }
    setIsGeneratingImporter(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/review-importer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text: importerText,
          source: importerSource
        })
      });
      if (!response.ok) throw new Error("Errore durante l'importazione e l'analisi delle recensioni.");
      const data = (await response.json()) as ReviewImporterAnalysis;
      
      const newHistoryItem: ImportHistoryItem = {
        id: "hist-" + Date.now(),
        timestamp: new Date().toISOString(),
        text: importerText,
        source: importerSource + (importerUrl ? ` (${importerUrl})` : ""),
        analysis: data
      };

      const updatedHistory = [newHistoryItem, ...importerHistory];
      setImporterHistory(updatedHistory);
      setSelectedHistoryId(newHistoryItem.id);
      setImporterAnalysis(data);
      setImporterText(""); // Pulizia input
      setImporterUrl("");
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile completare l'importazione.");
    } finally {
      setIsGeneratingImporter(false);
    }
  };

  const fetchIntelligenceDossier = async () => {
    if (!intelRawText.trim()) {
      setErrorMsg("Per favore inserisci il testo grezzo del feedback o dei post della community.");
      return;
    }
    setIsGeneratingIntel(true);
    setErrorMsg(null);
    try {
      const activeName = intelDatasetName.trim() || `Dossier ${new Date().toLocaleDateString()}`;
      const response = await fetch("/api/intelligence-engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          datasetName: activeName,
          text: intelRawText,
          competitorsInvolved: intelSelectedCompetitors,
          communitiesInvolved: intelSelectedCommunities
        })
      });
      if (!response.ok) throw new Error("Errore durante l'analisi d'intelligence competitiva.");
      const result = await response.json();
      
      const newDossier: CompetitorCommunityIntelligence = {
        id: "intel-" + Date.now(),
        timestamp: new Date().toISOString(),
        datasetName: activeName,
        competitorsInvolved: [...intelSelectedCompetitors],
        communitiesInvolved: [...intelSelectedCommunities],
        rawContentSegment: intelRawText,
        competitorScorecard: result.competitorScorecard || [],
        communityInsightsReport: result.communityInsightsReport || [],
        featureGapAnalysis: result.featureGapAnalysis || [],
        positioningAnalysis: result.positioningAnalysis || [],
        userComplaintAnalysis: result.userComplaintAnalysis || [],
        churnAnalysis: result.churnAnalysis || [],
        emotionalLanguageAnalysis: result.emotionalLanguageAnalysis || [],
        vocabularyAnalysis: result.vocabularyAnalysis || [],
        huMindUniqueValue: result.huMindUniqueValue || ""
      };

      // Dynamically extract trend if significant RED areas are found
      const redAreas = [
        ...newDossier.competitorScorecard,
        ...newDossier.communityInsightsReport,
        ...newDossier.featureGapAnalysis,
        ...newDossier.positioningAnalysis,
        ...newDossier.userComplaintAnalysis,
        ...newDossier.churnAnalysis,
      ].filter(item => item.status === "RED");

      if (redAreas.length > 0) {
        const topRed = redAreas[0];
        const newTrend: IntelligenceTrend = {
          id: "trend-" + Date.now(),
          title: `Emergito Segnale: ${topRed.area}`,
          description: topRed.observations,
          category: "unmet_need",
          sentimentIndicator: "RED",
          evidenceQuotes: [topRed.userVerbatimEvidence].filter(Boolean)
        };
        setIntelTrends(prev => [newTrend, ...prev]);
      }

      setIntelVault(prev => [newDossier, ...prev]);
      setSelectedIntelId(newDossier.id);
      
      // Reset inputs
      setIntelRawText("");
      setIntelDatasetName("");
    } catch (err: any) {
      setErrorMsg(err.message || "Impossibile completare l'elaborazione dell'intelligence.");
    } finally {
      setIsGeneratingIntel(false);
    }
  };

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem("humind_campaigns");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as MarketingCampaign[];
        setCampaigns(parsed);
        if (parsed.length > 0) {
          setSelectedCampaignId(parsed[0].id);
        }
      } catch (e) {
        console.error("Errore nel caricamento della cronologia da localStorage:", e);
      }
    }
  }, []);

  // Save to local storage on change
  const saveCampaigns = (newList: MarketingCampaign[]) => {
    setCampaigns(newList);
    localStorage.setItem("humind_campaigns", JSON.stringify(newList));
  };

  // Pre-fill fields with preset
  const handleApplyPreset = (presetIdx: number) => {
    const preset = FEATURE_PRESETS[presetIdx];
    if (preset) {
      setFeatureName(preset.name);
      setFeatureDescription(preset.description);
      // Automatically focus or scroll or close overlays
      setErrorMsg(null);
    }
  };

  // Reset form to start a fresh campaign
  const handleStartNewCampaign = () => {
    setSelectedCampaignId(null);
    setFeatureName("");
    setFeatureDescription("");
    setErrorMsg(null);
    // On mobile, close sidebar after clicking
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const handleDeleteCampaign = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = campaigns.filter(c => c.id !== id);
    saveCampaigns(updated);
    if (selectedCampaignId === id) {
      setSelectedCampaignId(updated.length > 0 ? updated[0].id : null);
    }
  };

  // Interval rotation for loading text
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setCurrentLoadingStepIdx((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 3500);
    } else {
      setCurrentLoadingStepIdx(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Main generation handler
  const handleGenerateCampaign = async (revisionText?: string) => {
    const isRevision = typeof revisionText === "string" && revisionText.length > 0;
    
    // Validations (only for new campaign, revision uses saved inputs)
    const activeName = isRevision ? (campaigns.find(c => c.id === selectedCampaignId)?.featureName || "") : featureName;
    const activeDesc = isRevision ? (campaigns.find(c => c.id === selectedCampaignId)?.featureDescription || "") : featureDescription;

    if (!activeName.trim() || !activeDesc.trim()) {
      setErrorMsg("Per favore fornisci un nome ed una descrizione chiara per la funzionalità.");
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);
    setCurrentLoadingStepIdx(0);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featureName: activeName,
          featureDescription: activeDesc,
          masterDocument,
          toneDocument,
          revisionPrompt: isRevision ? revisionText : undefined
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Impossibile completare la generazione sul server.");
      }

      const campaignData = await response.json();

      const newCampaign: MarketingCampaign = {
        id: isRevision && selectedCampaignId ? selectedCampaignId : Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        featureName: activeName,
        featureDescription: activeDesc,
        masterDocument,
        toneDocument,
        // Spread the 10 loaded outputs
        ...campaignData
      };

      let updatedList: MarketingCampaign[];
      if (isRevision && selectedCampaignId) {
        // Replace existing in list
        updatedList = campaigns.map(c => c.id === selectedCampaignId ? newCampaign : c);
      } else {
        // Prepend new
        updatedList = [newCampaign, ...campaigns];
      }

      saveCampaigns(updatedList);
      setSelectedCampaignId(newCampaign.id);
      
      // Reset input form only if generated a brand-new campaign
      if (!isRevision) {
        setFeatureName("");
        setFeatureDescription("");
      }

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Qualcosa è andato storto durante la generazione. Verifica la connessione e riprova.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUpdateCampaign = (updated: MarketingCampaign) => {
    const updatedList = campaigns.map(c => c.id === updated.id ? updated : c);
    saveCampaigns(updatedList);
  };

  const selectedCampaign = campaigns.find(c => c.id === selectedCampaignId);

  return (
    <div className="flex h-screen overflow-hidden bg-brand-cream text-brand-coal font-sans antialiased" id="main-studio-viewport">
      
      {/* MOBILE HEADER BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-brand-cream border-b border-brand-stone z-30 px-4 flex justify-between items-center">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 border border-brand-stone bg-brand-sand rounded-xl text-brand-coal hover:bg-brand-stone/60 transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-serif italic font-semibold text-brand-clay text-sm tracking-wider">Hu-Mind Director Workspace</span>
        <button
          onClick={handleStartNewCampaign}
          className="p-2 bg-brand-clay text-brand-cream rounded-xl hover:bg-brand-clay/90 transition-all"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* SIDEBAR: HISTORY & CAMPAIGNS & CONTROLS */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className={`fixed md:relative top-16 md:top-0 bottom-0 left-0 z-40 md:z-10 bg-brand-sand border-r border-brand-stone/90 flex flex-col h-[calc(100vh-64px)] md:h-screen shrink-0 overflow-y-auto`}
            id="sidebar-campaign-history"
          >
            <div className="p-5 flex flex-col justify-between h-full space-y-6">
              
              {/* Sidebar Header */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-clay"></span>
                    <h1 className="font-serif italic font-bold text-base text-brand-coal tracking-wide">
                      Hu-Mind Workspace
                    </h1>
                  </div>
                  <button 
                    onClick={() => setSidebarOpen(false)}
                    className="md:block hidden p-1 rounded hover:bg-brand-stone/40 border border-transparent hover:border-brand-stone/50 text-brand-moss transition-all"
                    title="Nascondi Barra Laterale"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleStartNewCampaign}
                  className="w-full flex items-center justify-center gap-2 bg-brand-cream border border-brand-stone focus:border-brand-clay hover:bg-brand-sand/50 text-brand-coal font-display text-xs font-semibold uppercase tracking-wider py-3.5 px-4 rounded-xl transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4 text-brand-clay" />
                  <span>Nuova Funzionalità</span>
                </button>
              </div>

              {/* Campaign History List block */}
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center gap-1.5 text-xs text-brand-moss uppercase tracking-widest font-semibold pb-2 border-b border-brand-stone/30">
                  <History className="w-3.5 h-3.5" />
                  <span>Storico Campagne</span>
                </div>

                {campaigns.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                    <History className="w-8 h-8 text-brand-stone mb-2" />
                    <p className="text-xs text-brand-moss leading-relaxed">
                      Nessuna campagna creata.<br />Scrivi una funzionalità a destra per iniziare.
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto py-3 space-y-2 pr-1 min-h-[220px]">
                    {campaigns.map((camp) => (
                      <button
                        key={camp.id}
                        onClick={() => {
                          setSelectedCampaignId(camp.id);
                          // Clear inputs when entering existing campaign to avoid confusing status
                          setFeatureName("");
                          setFeatureDescription("");
                          setErrorMsg(null);
                          if (window.innerWidth < 768) {
                            setSidebarOpen(false);
                          }
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex justify-between items-start group ${
                          selectedCampaignId === camp.id
                            ? "bg-brand-cream border-brand-clay/50 shadow-xs"
                            : "bg-transparent border-transparent hover:bg-brand-cream/45 hover:border-brand-stone/50"
                        }`}
                      >
                        <div className="flex-1 min-w-0 pr-2">
                          <p className={`text-xs font-display font-medium truncate ${
                            selectedCampaignId === camp.id ? "text-brand-clay font-semibold" : "text-brand-coal"
                          }`}>
                            {camp.featureName}
                          </p>
                          <p className="text-[10px] text-brand-moss opacity-70 mt-1">
                            {new Date(camp.createdAt).toLocaleDateString('it-IT')}
                          </p>
                        </div>
                        <button
                          onClick={(e) => handleDeleteCampaign(camp.id, e)}
                          className="text-brand-moss/40 hover:text-red-600 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all p-0.5 rounded"
                          title="Elimina"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sidebar Footer branding */}
              <div className="pt-4 border-t border-brand-stone/40 text-center space-y-2">
                <div className="text-[10px] font-mono text-brand-moss uppercase tracking-widest">
                  Marketing Hub • v1.2
                </div>
                <p className="text-[10px] text-brand-moss/80 leading-relaxed italic">
                  "L'Intelligenza Artificiale è solo la lente pulita affinché l'utente veda chiaramente se stesso."
                </p>
              </div>

            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full pt-16 md:pt-0 relative overflow-hidden bg-brand-cream">
        
        {/* Toggle sidebar floating indicator (desktop only) */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="hidden md:flex absolute top-5 left-5 z-20 items-center justify-center p-2.5 border border-brand-stone bg-brand-sand hover:bg-brand-stone rounded-xl text-brand-coal shadow-md transition-all"
            title="Mostra Barra Laterale"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* WORKSPACE DIRECTORY CHANNELS BAR */}
        <div className="bg-brand-sand border-b border-brand-stone/80 px-6 py-3 flex items-center justify-between overflow-x-auto gap-4 scrollbar-none shrink-0" id="main-director-actionbar">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 shrink-0">
            <span className="text-[10px] bg-brand-clay/10 text-brand-clay font-mono px-3 py-1 rounded-sm font-bold uppercase tracking-wider self-start sm:self-auto">
              HU-MIND MARKETING WORKSPACE
            </span>
            <span className="text-[10px] text-brand-moss italic hidden md:inline border-l border-brand-stone/80 pl-3">
              Tagline attiva: "{selectedTagline}"
            </span>
          </div>
          <div className="flex gap-2">
            {[
              { id: "director", label: "Creative Director Board", icon: Flame },
              { id: "narrative_director", label: "Narrative Director", icon: Compass },
              { id: "campaign_director", label: "Campaign Director", icon: Calendar },
              { id: "content_factory", label: "Content Factory", icon: Sparkles },
              { id: "publishing_os", label: "Publishing OS", icon: CheckCircle },
              { id: "learning_loop", label: "Learning Loop", icon: RefreshCw },
              { id: "identity", label: "Brand Strategy Office", icon: BookOpen },
              { id: "campaigns", label: "Copywriting Generator", icon: Sparkles },
              { id: "growth", label: "Risonanza e Posizionamento", icon: TrendingUp },
              { id: "miner", label: "Review Miner: VoC", icon: Users },
              { id: "importer", label: "Review Importer", icon: Clipboard },
              { id: "intelligence", label: "Intelligence Engine", icon: Database },
              { id: "pain_radar", label: "Pain Radar: Scompensi", icon: ShieldAlert },
              { id: "vault_system", label: "Unified Vault Memex", icon: Database },
              { id: "launch", label: "Founder Launch Room", icon: Target },
              { id: "pricing", label: "Pricing Strategist", icon: Coins },
              { id: "council", label: "Founder Board & Council", icon: Shield }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveWorkspaceTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-display font-medium rounded-xl transition-all border shrink-0 ${
                    activeWorkspaceTab === tab.id
                      ? "bg-brand-clay text-brand-cream border-brand-clay/40 shadow-xs"
                      : "bg-brand-cream border-brand-stone hover:bg-brand-sand/65 text-brand-coal/90"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* WORKSPACE LAYOUT CONTAINER */}
        {activeWorkspaceTab === "campaigns" ? (
          <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden h-full">
          
          {/* COLUMN 1: FORM INPUTS & PRESETS & CUSTOM BOARDS (Official Brand Core Office) */}
          <section className="xl:col-span-4 border-r border-brand-stone/70 p-6 flex flex-col h-full overflow-y-auto space-y-6">
            
            <div className="space-y-1">
              <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-clay" />
                L'Officina del Brand
              </h2>
              <p className="text-xs text-brand-moss">
                Inserisci i dettagli tecnici della nuova funzionalità per trasformarli in copywriting calibrato.
              </p>
            </div>

            {/* PRESETS CONTAINER */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold block">
                Preset Pronti per l'Uso (Idee d'Impatto)
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
                {FEATURE_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(idx)}
                    className="shrink-0 bg-brand-sand border border-brand-stone/80 hover:border-brand-clay text-brand-coal text-xs font-display font-medium px-3.5 py-2.5 rounded-lg transition-all"
                  >
                    {preset.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* ERROR DISPLAY */}
            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* FEATURE FORM */}
            <form onSubmit={(e) => { e.preventDefault(); handleGenerateCampaign(); }} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold block">
                  Nome Funzionalità
                </label>
                <input
                  type="text"
                  value={featureName}
                  onChange={(e) => { setFeatureName(e.target.value); setErrorMsg(null); }}
                  placeholder="Es: Il Ponte o Specchio Coerente dei Pattern"
                  disabled={isGenerating}
                  className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-brand-moss/45"
                  id="feature-name-input"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold block">
                  Descrizione funzionamento & utilità reale
                </label>
                <textarea
                  value={featureDescription}
                  onChange={(e) => { setFeatureDescription(e.target.value); setErrorMsg(null); }}
                  placeholder="Descrivi dettagliatamente come funziona questa feature e perché è preziosa per l'auto-osservazione dell'utente..."
                  disabled={isGenerating}
                  rows={6}
                  className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-4 py-3 text-xs focus:outline-none transition-all leading-relaxed placeholder-brand-moss/45"
                  id="feature-desc-input"
                ></textarea>
                <p className="text-[10.5px] text-brand-moss opacity-75 italic leading-normal">
                  Consiglio: Concentrati sui ritmi lenti e sull'eliminazione del rumore mentale. Evita promesse di cura o felicità fatata.
                </p>
              </div>

              {/* COLLAPSIBLE BRAND DOCUMENTS CONFIGURATION */}
              <div className="border border-brand-stone/60 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowGuides(!showGuides)}
                  className="w-full bg-brand-sand px-4 py-3 flex justify-between items-center text-xs font-mono font-bold text-brand-moss uppercase tracking-wider hover:bg-brand-stone/30 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-brand-clay" />
                    <span>Configura Documenti di Brand</span>
                  </div>
                  {showGuides ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                <AnimatePresence>
                  {showGuides && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden bg-brand-cream/40 border-t border-brand-stone/50 p-4 space-y-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-mono uppercase tracking-wider text-brand-clay font-bold block">
                            Documento Mastro Hu-Mind
                          </label>
                          <button
                            type="button"
                            onClick={() => setMasterDocument(DEFAULT_MASTER_DOCUMENT)}
                            className="text-[9px] font-mono text-brand-moss underline"
                          >
                            Ripristina Default
                          </button>
                        </div>
                        <textarea
                          value={masterDocument}
                          onChange={(e) => setMasterDocument(e.target.value)}
                          rows={6}
                          className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-3 py-2 text-[11px] focus:outline-none font-mono"
                        ></textarea>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-mono uppercase tracking-wider text-brand-clay font-bold block">
                            Tono di Voce e Regole Comunicazione
                          </label>
                          <button
                            type="button"
                            onClick={() => setToneDocument(DEFAULT_TONE_DOCUMENT)}
                            className="text-[9px] font-mono text-brand-moss underline"
                          >
                            Ripristina Default
                          </button>
                        </div>
                        <textarea
                          value={toneDocument}
                          onChange={(e) => setToneDocument(e.target.value)}
                          rows={6}
                          className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-3 py-2 text-[11px] focus:outline-none font-mono"
                        ></textarea>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* GENERATION EMITTER BUTTON */}
              <button
                type="button"
                onClick={() => handleGenerateCampaign()}
                disabled={isGenerating || !featureName.trim() || !featureDescription.trim()}
                className="w-full bg-brand-clay hover:bg-brand-clay/90 focus:ring-2 focus:ring-brand-clay/35 disabled:opacity-40 text-brand-cream font-display text-xs font-semibold uppercase tracking-widest py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                id="generate-campaign-btn"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-brand-cream" />
                    <span>Lavorazione Copy in Corso...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-brand-cream" />
                    <span>Genera Campagna Marketing</span>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* COLUMN 2: PRIMARY GENERATION WORKSPACE (Output & Dynamic Previews) */}
          <section className="xl:col-span-8 p-6 flex flex-col h-full overflow-hidden relative">
            
            {/* GENERATION LOADING SCREEN VISUALIZER */}
            {isGenerating && (
              <div className="absolute inset-0 z-20 bg-brand-cream flex flex-col items-center justify-center p-8 text-center" id="copy-generation-loading-container">
                <div className="max-w-lg space-y-6 flex flex-col items-center">
                  
                  {/* Soothing breathing particle indicator */}
                  <div className="relative flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="absolute w-24 h-24 rounded-full bg-brand-stone border border-brand-clay/20 pointer-events-none"
                    ></motion.div>
                    <div className="w-16 h-16 rounded-full border border-brand-stone flex items-center justify-center bg-brand-cream shadow-xs relative">
                      <RefreshCw className="w-6 h-6 animate-spin text-brand-clay" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif italic font-bold text-lg text-brand-coal">
                      L'Officina Creativa sta elaborando...
                    </h4>
                    
                    {/* Dynamic loading text step fade-in */}
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={currentLoadingStepIdx}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-xs text-brand-clay font-medium italic min-h-[36px]"
                      >
                        {LOADING_STEPS[currentLoadingStepIdx]}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {/* Aesthetic quote block */}
                  <div className="max-w-sm pt-4 border-t border-brand-stone/40">
                    <p className="text-[10px] text-brand-moss leading-relaxed text-center font-mono">
                      Stiamo componendo contenuti privi di Hype, fedeli al dogma di Hu-Mind: focalizzati esclusivamente sulla comprensione di sé nel tempo.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CHOOSE STATE & PREVIEW RENDERER */}
            <div className="flex-1 overflow-hidden h-full">
              {selectedCampaign ? (
                <CampaignDisplay
                  key={selectedCampaign.id}
                  campaign={selectedCampaign}
                  onRevision={(revText) => { handleGenerateCampaign(revText); }}
                  isGenerating={isGenerating}
                  onUpdateCampaign={handleUpdateCampaign}
                />
              ) : (
                /* EMPTY / GREETING WORKSPACE STATE */
                <div className="h-full border border-brand-stone/90 rounded-2xl bg-brand-cream flex flex-col items-center justify-center p-8 text-center bg-radial-gradient">
                  <div className="max-w-md space-y-5 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-brand-clay">
                      <BookOpen className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold tracking-tight text-brand-coal">
                        Benvenuto, Direttore Marketing
                      </h3>
                      <p className="text-xs text-brand-moss mt-2 leading-relaxed">
                        Questo spazio è la tua stanza dei bottoni per governare la narrativa di <strong className="font-semibold text-brand-coal">Hu-Mind</strong>.
                        Inserisci o seleziona una nuova funzionalità tecnica nel pannello a sinistra per trasformarla in copy d'eccellenza psicologica e visiva.
                      </p>
                    </div>

                    {/* Simple checklist of what will be produced */}
                    <div className="bg-brand-sand/40 border border-brand-stone/60 p-4 rounded-xl text-left w-full space-y-2">
                      <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider block font-bold">Cosa generiamo per te:</span>
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-brand-moss">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Hook Instagram</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Carosello Pratico</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Copione Reel Intimo</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Newsletter Calda</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Wireframe Landing</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>LinkedIn Post</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Angoli Adv Etici</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-brand-clay shrink-0" />
                          <span>Messaggi Founder VIP</span>
                        </div>
                      </div>
                    </div>

                    {/* Step guidance */}
                    <p className="text-[10.5px] font-mono text-brand-clay block mt-4">
                      « Clicca su uno dei preset in alto a sinistra per fare un test istantaneo! »
                    </p>
                  </div>
                </div>
              )}
            </div>

          </section>
          
        </div>
        ) : (
          /* ================= IDENTITY / GROWTH / MINER / LAUNCH / PRICING / COUNCIL BOARDS ================= */
          <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-brand-cream/30">
            
            {/* 00. CREATIVE DIRECTOR BOARD - FUNZIONE PERMANENTE */}
            {activeWorkspaceTab === "director" && (
              <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans" id="creative-director-board">
                
                {/* Jumbotron Intro with highly polished permanent theme */}
                <div className="bg-brand-coal text-brand-cream border-2 border-brand-clay rounded-2xl p-6 sm:p-8 space-y-5 shadow-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-clay/15 rounded-full blur-3xl transform translate-x-20 -translate-y-20"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-moss/10 rounded-full blur-2xl transform -translate-x-10 translate-y-10"></div>
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="space-y-1.5 text-left">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono bg-brand-clay text-brand-cream px-2.5 py-1 rounded font-black uppercase tracking-widest flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5 text-brand-sand animate-pulse" />
                          {HU_MIND_CORE_DNA.title}
                        </span>
                        <span className="text-[10px] font-mono bg-emerald-700 text-brand-cream px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                          {HU_MIND_CORE_DNA.subtitle}
                        </span>
                        <span className="text-[9px] font-mono border border-brand-stone/60 text-brand-sand px-2 py-0.5 rounded">
                          Ver: {HU_MIND_CORE_DNA.version}
                        </span>
                      </div>
                      <h2 className="text-3xl font-serif text-brand-cream font-bold mt-2 flex items-center gap-2">
                        Direzione Artistica & Armeria Campagne
                      </h2>
                    </div>
                    <div className="bg-brand-sand/15 border border-brand-stone/40 rounded-xl px-4 py-2.5 text-right shrink-0">
                      <span className="text-[9px] font-mono text-brand-clay uppercase block font-black tracking-widest">REGISTRATO NEL VAULT</span>
                      <p className="text-[12.5px] text-brand-sand font-medium italic mt-0.5 font-serif">
                        "{HU_MIND_CORE_DNA.taglineSlogan}"
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-xs text-brand-sand/85 leading-relaxed max-w-4xl pt-1 text-left">
                    {HU_MIND_CORE_DNA.philosophy}{" "}
                    Hu-Mind si posiziona come un <strong>vero e proprio specchio narrativo</strong> dell'esperienza clinica ed esistenziale dell'individuo, rifiutando ogni slogan motivazionale convenzionale per produrre <strong>munizioni culturali memorabili</strong>.
                  </p>
                  
                  <div className="pt-4 border-t border-brand-stone/30 flex flex-wrap gap-4 text-xs text-brand-sand font-sans">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-brand-clay uppercase font-bold text-[10px] bg-brand-sand/5 px-2 py-1 rounded border border-brand-clay/30">DNA:</span>
                      <span>Specchio Narrativo, non terapia o coach.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[#355E3B] uppercase font-bold text-[10px] bg-brand-sand/5 px-2 py-1 rounded border border-[#355E3B]/30">VETO:</span>
                      <span>Bando delle parole banali (crescita, benessere, viaggio).</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-yellow-600 uppercase font-bold text-[10px] bg-brand-sand/5 px-2 py-1 rounded border border-yellow-600/30">TEST:</span>
                      <span>Screenshot & Taffo Memorability.</span>
                    </div>
                  </div>
                </div>

                {/* Sub-navigation Pill Switcher for Interactive Sub-modules */}
                <div className="flex flex-wrap gap-2.5 pb-1.5 border-b border-brand-stone/40">
                  <button
                    onClick={() => setDirectorSubTab("dna")}
                    className={`px-4 py-2.5 text-xs font-mono font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                      directorSubTab === "dna"
                        ? "bg-brand-clay text-brand-cream shadow-sm font-black"
                        : "bg-brand-cream hover:bg-brand-sand/40 text-brand-coal border border-brand-stone"
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    1. DNA & DIRETTIVA CORE
                  </button>
                  <button
                    onClick={() => setDirectorSubTab("vault")}
                    className={`px-4 py-2.5 text-xs font-mono font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                      directorSubTab === "vault"
                        ? "bg-brand-clay text-brand-cream shadow-sm font-black"
                        : "bg-brand-cream hover:bg-brand-sand/40 text-brand-coal border border-brand-stone"
                    }`}
                  >
                    <Book className="w-3.5 h-3.5" />
                    2. KNOWLEDGE VAULT ({CORE_KNOWLEDGE_VAULT.length} DOCS)
                  </button>
                  <button
                    onClick={() => setDirectorSubTab("armeria")}
                    className={`px-4 py-2.5 text-xs font-mono font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                      directorSubTab === "armeria"
                        ? "bg-brand-clay text-brand-cream shadow-sm font-black"
                        : "bg-brand-cream hover:bg-brand-sand/40 text-brand-coal border border-brand-stone"
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    3. ARMERIA NARRATIVA & APPS
                  </button>
                  <button
                    onClick={() => setDirectorSubTab("sandbox")}
                    className={`px-4 py-2.5 text-xs font-mono font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                      directorSubTab === "sandbox"
                        ? "bg-brand-clay text-brand-cream shadow-sm font-black"
                        : "bg-brand-cream hover:bg-brand-sand/40 text-brand-coal border border-brand-stone"
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    4. SANDBOX & SLOP FILTER
                  </button>
                </div>

                {/* Sub Tab: DNA & CORE PILLARS */}
                {directorSubTab === "dna" && (
                  <div className="space-y-6 animate-fade text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* What Hu-Mind is NOT */}
                      <div className="bg-red-50/50 border border-red-200 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center gap-2 border-b border-red-200 pb-2.5">
                          <span className="p-1 px-2 rounded bg-red-100 text-red-700 font-mono text-[10px] font-black">X</span>
                          <h3 className="font-serif text-base text-red-950 font-bold">Hu-Mind NON è:</h3>
                        </div>
                        <ul className="space-y-3 text-xs text-red-900">
                          <li className="flex items-start gap-2">
                            <span className="font-bold text-red-650">•</span>
                            <div><strong>Un'app di mindfulness:</strong> Non offriamo suoni della pioggia o guide rilassanti preconfezionate.</div>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-bold text-red-650">•</span>
                            <div><strong>Un diario tradizionale:</strong> Rifiutiamo autogratificazioni o approvazioni artificiali.</div>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-bold text-red-650">•</span>
                            <div><strong>Un coach motivazionale:</strong> Hu-Mind non produce incoraggiamenti stereotipati.</div>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-bold text-red-650">•</span>
                            <div><strong>Un chatbot terapeutico:</strong> Zero diagnosi sbrigative o compiacenza artificiale.</div>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="font-bold text-red-650">•</span>
                            <div><strong>Un sistema di produttività:</strong> Non organizziamo catalogazioni Notion o elenchi di task corporativi.</div>
                          </li>
                        </ul>
                      </div>

                      {/* What Hu-Mind IS */}
                      <div className="bg-emerald-50/30 border border-emerald-250 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center gap-2 border-b border-emerald-100 pb-2.5">
                          <span className="p-1 px-2 rounded bg-emerald-100 text-emerald-800 font-mono text-[10px] font-black">✓</span>
                          <h3 className="font-serif text-base text-emerald-950 font-semibold">Hu-Mind È:</h3>
                        </div>
                        <div className="space-y-4 text-xs text-emerald-1000">
                          <p className="font-serif italic text-sm leading-relaxed text-[#2c4c38] font-medium">
                            «Uno specchio narrativo. La sua unica funzione è aiutare una persona a riconoscere se stessa attraverso il linguaggio ordinario che produce.»
                          </p>
                          <ul className="space-y-2.5">
                            <li>• <strong>Genera consapevolezza ordinaria:</strong> Rifiutiamo la dopamina commerciale e l'illusione psicologica.</li>
                            <li>• <strong>Rileva pattern reali:</strong> Ti mostra le tue costanti ed elusioni espressive nel tempo.</li>
                            <li>• <strong>Mostra verità già radicate:</strong> Rileva ciò che tieni represso dietro la facciata quotidiana.</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Golden Principle */}
                    <div className="bg-brand-sand border-2 border-brand-clay rounded-2xl p-8 text-center space-y-3 relative overflow-hidden">
                      <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-black block">IL PRINCIPIO FONDAMENTALE DI HU-MIND</span>
                      <p className="text-2xl font-serif text-brand-coal italic font-bold">
                        «Hu-Mind non vuole essere amato. Vuole essere ricordato.»
                      </p>
                      <p className="text-xs text-brand-moss max-w-2xl mx-auto leading-relaxed">
                        Ogni funzionalità di Hu-Mind deve rispettare l'impegno di specchio narrativo sincero, spazzando via lo slop motivazionale generico.
                      </p>
                    </div>
                  </div>
                )}

                {/* Sub Tab: KNOWLEDGE VAULT BROWSER */}
                {directorSubTab === "vault" && (
                  <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-5 shadow-xs animate-fade text-left">
                    <div className="border-b border-brand-stone/40 pb-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-serif text-brand-coal font-normal flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-brand-clay" />
                          Knowledge Vault Interno • Documenti di Riferimento
                        </h3>
                        <p className="text-xs text-brand-moss">
                          La base di dati deontologica che regola e purifica tutti gli output di comunicazione, marketing e copy di Hu-Mind.
                        </p>
                      </div>
                      <div className="flex items-center bg-brand-sand/50 rounded-lg p-1 border border-brand-stone">
                        <span className="text-[9px] font-mono px-2 py-0.5 text-xs text-brand-coal uppercase font-bold">
                          STATO INTEGRETÀ:
                        </span>
                        <span className="text-[9px] font-mono bg-emerald-700 text-white px-2 py-0.5 rounded font-bold uppercase ml-1 animate-pulse">
                          100% PURIFICATO
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Vault Sidebar Tabs */}
                      <div className="md:col-span-4 flex flex-col gap-2">
                        {CORE_KNOWLEDGE_VAULT.map((doc) => {
                          const isDocActive = selectedVaultDocId === doc.id;
                          return (
                            <button
                              key={doc.id}
                              onClick={() => setSelectedVaultDocId(doc.id)}
                              className={`w-full text-left p-3.5 rounded-xl transition-all border flex flex-col justify-between ${
                                isDocActive
                                  ? "bg-brand-clay text-brand-cream border-brand-clay shadow-sm"
                                  : "bg-brand-sand/25 hover:bg-brand-sand/50 text-brand-coal border-brand-stone/80"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className={`text-[9px] font-mono uppercase font-bold ${isDocActive ? "text-brand-cream" : "text-brand-clay"}`}>
                                  #{doc.category}
                                </span>
                                {isDocActive && <span className="w-2 h-2 rounded-full bg-brand-sand"></span>}
                              </div>
                              <span className="text-xs font-serif font-bold mt-1 leading-tight">
                                {doc.title}
                              </span>
                              <span className={`text-[10px] mt-1.5 line-clamp-1 ${isDocActive ? "text-brand-sand" : "text-brand-moss"}`}>
                                {doc.description}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Vault Document View Container */}
                      <div className="md:col-span-8 bg-brand-sand/15 rounded-xl p-5 border border-brand-stone relative flex flex-col justify-between min-h-[250px]">
                        {(() => {
                          const currentDoc = CORE_KNOWLEDGE_VAULT.find((d) => d.id === selectedVaultDocId) || CORE_KNOWLEDGE_VAULT[0];
                          return (
                            <div className="space-y-4">
                              <div className="flex items-center justify-between border-b border-brand-stone/50 pb-2.5">
                                <div>
                                  <span className="text-[10px] font-mono text-brand-clay uppercase font-bold tracking-widest">
                                    REGISTRO ATTIVO: {currentDoc.category}
                                  </span>
                                  <h4 className="text-base font-serif font-bold text-brand-coal mt-0.5">
                                    {currentDoc.title}
                                  </h4>
                                </div>
                                <span className="text-[10px] font-mono bg-brand-stone/60 px-2 py-0.5 rounded text-brand-coal">
                                  STATO: VAULT-OFFICIAL
                                </span>
                              </div>

                              <p className="text-xs text-brand-coal leading-relaxed whitespace-pre-wrap font-sans bg-brand-cream/60 p-4 rounded-xl border border-brand-stone/40 italic">
                                {currentDoc.content}
                              </p>
                            </div>
                          );
                        })()}

                        <div className="border-t border-brand-stone/40 pt-3 mt-4 text-[10px] text-brand-moss font-mono flex justify-between items-center bg-brand-sand/5 p-2 rounded">
                          <span>• Nota: Il Vault previene l'indebolimento del brand su qualsiasi canale di marketing.</span>
                          <span className="text-brand-clay font-bold">VETO ACTIVE</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLOP SANDBOX: live test input + penalizer matching rule */}
                {directorSubTab === "sandbox" && (
                  <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-5 animate-fade text-left">
                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-stone/50 pb-3 gap-2">
                      <div>
                        <h3 className="text-lg font-serif text-brand-coal font-normal flex items-center gap-1.5 font-bold">
                          <Flame className="w-5 h-5 text-brand-clay" />
                          Filtro Anti-Slop in Tempo Reale & Sifter
                        </h3>
                        <p className="text-xs text-brand-moss">
                          Digita uno slogan per verificare se rispetta le direttive etiche di Hu-Mind. Se contiene termini fuffa o interscambiabili, l'algoritmo lo penalizza all'istante.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDirectorTestInput("Trova il tuo benessere quotidiano in questo viaggio di crescita personale e sblocca il potenziale del tuo mindset.")}
                          className="text-[10px] text-xs font-mono text-red-650 bg-red-50 hover:bg-red-100 px-3 py-1 rounded border border-red-205 transition-all font-bold"
                        >
                          (Prova Slop Motivazionale Extremo)
                        </button>
                        <button 
                          onClick={() => setDirectorTestInput("La tua banca sa quanto spendi alle tre di notte. Noi sappiamo solo quello che volevi cancellare.")}
                          className="text-[10px] text-xs font-mono text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded border border-emerald-205 transition-all font-bold"
                        >
                          (Prova Vero Screenshot-Killer)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-6 space-y-4">
                        <div>
                          <label className="text-[10px] font-mono text-brand-coal font-bold uppercase block mb-1.5 flex justify-between">
                            <span>Slogan nel setaccio:</span>
                            <span className="text-brand-moss">({directorTestInput.trim().length} caratteri)</span>
                          </label>
                          <textarea
                            value={directorTestInput}
                            onChange={(e) => setDirectorTestInput(e.target.value)}
                            placeholder="Digita qualcosa o clicca uno dei pulsanti di test sopra..."
                            className="w-full h-28 p-3 bg-brand-sand/20 border border-brand-stone rounded-xl text-xs text-brand-coal placeholder-brand-moss/50 focus:outline-none focus:ring-1 focus:ring-brand-clay font-sans resize-none font-medium leading-relaxed"
                          />
                        </div>
                        <div className="flex gap-2.5">
                          <button
                            onClick={() => setDirectorTestInput("")}
                            className="px-4 py-2.5 bg-brand-stone/45 hover:bg-brand-stone text-brand-coal text-[11px] font-mono rounded-lg transition-all"
                          >
                            Pulisci Lavagna
                          </button>
                          {directorTestInput.trim().length > 5 && (
                            <button
                              onClick={() => {
                                setSelectedTagline(directorTestInput);
                                setSelectedSlogan(directorTestInput);
                              }}
                              className="flex-1 px-4 py-2.5 bg-brand-clay text-brand-cream text-[11px] font-display font-semibold uppercase tracking-wider rounded-lg hover:bg-brand-clay/90 transition-all flex items-center justify-center gap-2 shadow-xs"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Applica come Mantra Attivo
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="lg:col-span-6 bg-brand-sand/15 p-4 rounded-xl border border-brand-stone/70 flex flex-col justify-between space-y-4 text-left">
                        {(() => {
                          const forbiddenWords = [
                            "crescita", "evoluzione", "percorso", "trasformazione", "benessere",
                            "autenticità", "equilibrio", "viaggio", "consapevolezza", 
                            "miglior versione", "potenziale", "empowerment", "sviluppo personale", "mindset"
                          ];
                          const wordMatches = forbiddenWords.filter(word => directorTestInput.toLowerCase().includes(word));
                          const textLen = directorTestInput.trim().length;

                          if (textLen === 0) {
                            return (
                              <div className="flex flex-col items-center justify-center h-full text-center py-6 text-brand-moss space-y-2">
                                <Compass className="w-8 h-8 opacity-40 animate-spin" style={{ animationDuration: '6s' }} />
                                <p className="text-[11.5px]">Seleziona o digita uno slogan per attivare lo scanner anti-fuffa.</p>
                              </div>
                            );
                          }

                          if (wordMatches.length > 0) {
                            return (
                              <div className="space-y-3">
                                <div className="flex items-start gap-2.5 bg-red-100 text-red-900 p-3.5 rounded-lg border-2 border-red-350">
                                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                  <div className="space-y-1">
                                    <strong className="text-[11px] font-mono font-black uppercase text-red-700 block text-left">VETO INNESTATO: PAROLE FUFFA TROVATE!</strong>
                                    <p className="text-[11px] leading-relaxed text-left">
                                      Lo slogan contiene i concetti vietati: <strong className="underline text-red-700">{wordMatches.join(", ")}</strong>. Questo testo è intercambiabile con una banca, un coach motivator o una clinica termale. <strong>SCARTATO AUTOMATICAMENTE.</strong>
                                    </p>
                                  </div>
                                </div>
                                <div className="text-[10px] text-brand-moss font-mono space-y-1 leading-normal p-2.5 bg-brand-cream/80 border border-brand-stone rounded-md text-left">
                                  <p>• Risonanza d'attenzione: <span className="text-red-750 font-bold">0% (Silenzio assordante)</span></p>
                                  <p>• Test dello Screenshot: <span className="text-red-750 font-bold">Reso nullo (Dimenticabile)</span></p>
                                  <p>• Consigli: Sostituisci i termini spirituali generici con paragoni tecnologici cruenti (es. smartphone, query su Google, Siri, banche).</p>
                                </div>
                              </div>
                            );
                          }

                          if (textLen < 15) {
                            return (
                              <div className="flex flex-col items-center justify-center h-full text-center py-4 text-brand-moss">
                                <p className="text-xs">Slogan troppo breve. Uno slogan memorabile ha bisogno di stabilire una piccola tensione drammatica o un paradosso.</p>
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-3.5 text-left">
                              <div className="flex items-start gap-2.5 bg-emerald-100 text-emerald-950 p-3.5 rounded-lg border-2 border-emerald-600">
                                <CheckCircle className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                                <div className="space-y-1">
                                  <strong className="text-[11px] font-mono font-black uppercase text-emerald-800 block">FILTRO SUPERATO CON VOTO ECCELLENTE!</strong>
                                  <p className="text-[11px] leading-relaxed">
                                    Nessun cliché o termine fuffa rilevato. Lo slogan applica il <strong>principio della verità scomoda</strong>. Ha un'alta tensione narrativa che costringe alla riflessione.
                                  </p>
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                                <div className="p-2 bg-brand-cream border border-brand-stone rounded-lg flex flex-col justify-between">
                                  <span className="text-[8.5px] text-brand-moss font-mono block">MEMORABILITÀ</span>
                                  <span className="font-serif font-black text-brand-coal text-sm">9.5 / 10</span>
                                </div>
                                <div className="p-2 bg-brand-cream border border-brand-stone rounded-lg flex flex-col justify-between">
                                  <span className="text-[8.5px] text-brand-moss font-mono block">SCREENSHOT-TEST</span>
                                  <span className="text-emerald-800 font-bold text-[10.5px] uppercase mt-0.5 animate-pulse">ECCELLENTE</span>
                                </div>
                                <div className="p-2 bg-brand-cream border border-brand-stone rounded-lg flex flex-col justify-between">
                                  <span className="text-[8.5px] text-brand-moss font-mono block">STATO BRAND</span>
                                  <span className="text-brand-clay font-bold text-[10.0px] uppercase mt-0.5">UNICO (100%)</span>
                                </div>
                              </div>
                              
                              <p className="text-[10px] text-brand-moss leading-relaxed italic block bg-brand-cream border border-brand-stone p-2 rounded">
                                «Questo posizionamento è immune da contraffazioni. Nessuna multinazionale ordinaria potrebbe permettersi di stampare questa frase in metro. Abbiamo vinto la tensione.»
                              </p>
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                )}

                {/* Sub Tab: Armeria (Bullshit Detector & Anti-Slogans & Campagne) */}
                {directorSubTab === "armeria" && (
                  <div className="space-y-8 animate-fade">
                    {/* BULLSHIT DETECTOR INTERACTIVE COMPONENT & ANTI-SLOP PAIRS */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* Bullshit Detector Tool */}
                  <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-4 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
                        <h4 className="font-serif text-base text-brand-coal font-normal flex items-center gap-1.5">
                          <Trash2 className="w-5 h-5 text-red-650" />
                          Armeria: Bullshit Detector & Cliché Purifier
                        </h4>
                        <span className="text-[9px] font-mono bg-red-600 text-white px-2 py-0.5 rounded uppercase font-bold">
                          ANTIDOTO SLOP
                        </span>
                      </div>
                      <p className="text-xs text-brand-moss mt-1.5 mb-4">
                        Di seguito trovi i peggiori cliché del marketing motivazionale messi a nudo e purificati dalla direzione artistica di Hu-Mind.
                      </p>

                      <div className="space-y-4">
                        {BULLSHIT_DETECTOR_RULES.map((rule, idx) => {
                          const isCurrentlySelected = directorTestInput === rule.cliche;
                          return (
                            <div 
                              key={idx} 
                              className={`p-3 rounded-xl border text-xs space-y-2.5 transition-all text-left ${
                                isCurrentlySelected 
                                  ? "bg-red-55 border-red-400 ring-2 ring-red-100" 
                                  : "bg-brand-sand/20 hover:bg-brand-sand/40 border-brand-stone/50"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="space-y-0.5">
                                  <span className="text-[8.5px] font-mono text-xs text-red-700 uppercase font-black tracking-wider block">
                                    [CLICHÉ BANALE RILEVATO]
                                  </span>
                                  <p className="text-[11.5px] text-brand-coal font-medium font-serif leading-snug">
                                    "{rule.cliche}"
                                  </p>
                                </div>
                                <button
                                  onClick={() => {
                                    setDirectorTestInput(rule.cliche);
                                  }}
                                  className="text-[9.5px] text-brand-clay hover:underline font-mono shrink-0 font-bold"
                                >
                                  Scansiona nel Setaccio
                                </button>
                              </div>

                              <div className="bg-brand-cream/80 p-2.5 rounded border border-brand-stone/40 space-y-1.5">
                                <p className="text-[10.5px] text-brand-coal">
                                  <strong className="text-red-700 uppercase text-[9px] font-mono block">PERCHÉ FALLISCE L'IDENTITÀ:</strong>
                                  {rule.whyItFails}
                                </p>
                                <div className="pt-1.5 border-t border-brand-stone/40 flex flex-col gap-0.5">
                                  <span className="text-emerald-800 uppercase text-[9.5px] font-mono font-bold block">
                                    SOLUZIONE PURA HU-MIND • {rule.alternativeCategory}:
                                  </span>
                                  <p className="text-[11.5px] text-emerald-950 font-serif italic font-bold">
                                    "{rule.alternativeSlogan}"
                                  </p>
                                </div>
                              </div>

                              <div className="flex justify-end pt-1">
                                <button
                                  onClick={() => {
                                    setSelectedTagline(rule.alternativeSlogan);
                                    setSelectedSlogan(rule.alternativeSlogan);
                                  }}
                                  className="text-[10px] px-3 py-1 bg-brand-clay hover:bg-brand-clay/90 text-brand-cream font-mono uppercase font-black rounded-md tracking-wider transition-all"
                                >
                                  Applica Questa Alternativa
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Anti-Slogan Generator Showcase */}
                  <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-4 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
                        <h4 className="font-serif text-base text-brand-coal font-normal flex items-center gap-1.5">
                          <Sliders className="w-5 h-5 text-brand-clay" />
                          Generatore di Contrasto & Anti-Slogan
                        </h4>
                        <span className="text-[9px] font-mono bg-[#355E3B] text-brand-sand px-2 py-0.5 rounded uppercase font-bold">
                          MUNIZIONI CULTURALI
                        </span>
                      </div>
                      <p className="text-xs text-brand-moss mt-1.5 mb-4">
                        Il contrasto violento tra ciò che vendono le app di rilassamento capitalista di massa e la logica disarmante della mappa emotiva di Hu-Mind.
                      </p>

                      <div className="space-y-4">
                        {ANTI_SLOGAN_PAIRS.map((pair, idx) => {
                          const isAlternativeSelected = selectedTagline === pair.huMindAlternative;
                          return (
                            <div 
                              key={idx}
                              className={`p-3.5 rounded-xl border text-xs space-y-3 transition-all ${
                                isAlternativeSelected 
                                  ? "border-2 border-brand-clay bg-brand-sand/20" 
                                  : "bg-brand-sand/10 border-brand-stone"
                              }`}
                            >
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1 text-left">
                                  <span className="text-[8.5px] font-mono text-brand-moss uppercase tracking-wider block font-bold">
                                    [RUMORE DI MASSA: {pair.genericSource}]
                                  </span>
                                  <p className="text-[11px] text-brand-coal leading-snug italic font-serif">
                                    "{pair.genericSlogan}"
                                  </p>
                                </div>
                                <div className="space-y-1 text-left border-l border-brand-stone/50 pl-3.5">
                                  <span className="text-[8.5px] font-mono text-brand-clay uppercase tracking-widest block font-black">
                                    [ANTIDOTO CORAZZATO HU-MIND]
                                  </span>
                                  <p className="text-[11.5px] text-brand-coal font-serif font-black leading-snug">
                                    "{pair.huMindAlternative}"
                                  </p>
                                </div>
                              </div>

                              <div className="bg-brand-cream border border-brand-stone/70 p-2.5 rounded-lg">
                                <span className="text-[8.5px] font-mono text-brand-moss uppercase block font-bold">LA TENSIONE CREATA:</span>
                                <p className="text-[10.5px] text-brand-coal leading-relaxed font-sans mt-0.5">
                                  {pair.tensionCreated}
                                </p>
                              </div>

                              <div className="flex justify-between items-center sm:text-[10.5px]">
                                <span className="text-[9.5px] font-mono text-brand-moss">Screenshot Index: <strong className="text-brand-clay">10/10</strong></span>
                                <button
                                  onClick={() => {
                                    setSelectedTagline(pair.huMindAlternative);
                                    setSelectedSlogan(pair.huMindAlternative);
                                  }}
                                  className={`px-3.5 py-1 rounded-md font-mono text-[9px] uppercase font-black tracking-widest transition-all border ${
                                    isAlternativeSelected 
                                      ? "bg-brand-stone text-brand-coal border-brand-stone" 
                                      : "bg-brand-clay text-brand-cream border-brand-clay hover:bg-brand-clay/90"
                                  }`}
                                >
                                  {isAlternativeSelected ? "Slogan Attivo" : "Installa Slogan"}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                </div>

                {/* THE 10 MEMORABLE CAMPANIAS (THE ZEN ENSO POOL) */}
                <div className="space-y-4">
                  <div className="border-b border-brand-stone/60 pb-3 flex justify-between items-end text-left">
                    <div>
                      <h3 className="text-lg font-serif text-brand-coal font-medium flex items-center gap-1.5 mt-2">
                        <Flame className="w-5 h-5 text-brand-clay animate-pulse" />
                        I 10 Angoli di Impatto dell'Armeria Narrativa (Taffo-Zen Style)
                      </h3>
                      <p className="text-xs text-brand-moss mt-0.5 font-sans">
                        Slogan privi di fuffa commerciale, concepiti per essere condivisi, fotografati, o tatuati per la loro precisione chirurgica.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-brand-clay uppercase bg-brand-clay/10 px-3 py-1 rounded font-bold shrink-0">
                      10 / 10 Memoria Unica
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {CREATIVE_DIRECTOR_SLOGANS.map((slogan, idx) => {
                      const isActive = selectedTagline === slogan.text;
                      return (
                        <div 
                          key={idx}
                          className={`bg-brand-cream border rounded-2xl p-5 flex flex-col justify-between transition-all relative text-left ${
                            isActive 
                              ? "border-2 border-brand-clay shadow-md ring-1 ring-brand-clay/40" 
                              : "border-brand-stone/80 hover:border-brand-stone-heavy hover:bg-brand-sand/15"
                          }`}
                        >
                          <div className="space-y-4">
                            {/* Card Header tag & scores */}
                            <div className="flex items-start justify-between border-b border-brand-stone/30 pb-2.5">
                              <div className="space-y-0.5">
                                <span className="text-[9px] font-mono text-brand-clay uppercase font-bold tracking-wider">ANGOLO #{idx + 1} • {slogan.focus}</span>
                                <h4 className="font-serif italic text-sm mt-0.5 text-brand-coal font-bold leading-relaxed">
                                  "{slogan.text}"
                                </h4>
                              </div>
                              {isActive && (
                                <span className="bg-brand-clay text-brand-cream text-[9px] font-mono px-2 py-0.5 rounded font-black uppercase tracking-wider shrink-0 ml-2">
                                  IN USO
                                </span>
                              )}
                            </div>

                            {/* Deep human uncomfortable truth */}
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest block font-bold">VERITÀ SCOMODA SOTTOSTANTE:</span>
                              <p className="text-[11px] text-brand-coal leading-relaxed font-sans font-medium">
                                {slogan.truth}
                              </p>
                            </div>

                            {/* Screenshots reasons */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10.5px] p-2.5 bg-brand-sand/30 rounded-lg border border-brand-stone/20">
                              <div>
                                <strong className="text-brand-clay block font-mono text-[9px] tracking-wider uppercase">TEST SCREENSHOT:</strong>
                                <span className="text-brand-coal italic font-serif leading-tight">"{slogan.screenshotReason}"</span>
                              </div>
                              <div>
                                <strong className="text-[#355E3B] block font-mono text-[9px] tracking-wider uppercase">PERCHÉ UN-GENERICO:</strong>
                                <span className="text-brand-moss font-sans leading-tight">{slogan.unGenericCheck}</span>
                              </div>
                            </div>
                          </div>

                          {/* Scores metrics & Actions */}
                          <div className="border-t border-brand-stone/30 mt-4 pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px]">
                            {/* Visual bars */}
                            <div className="space-y-1 flex-1 max-w-[240px]">
                              <div className="flex justify-between font-mono text-[9px] text-brand-moss leading-none mb-0.5">
                                <span>MEMORABILITÀ: {slogan.scores.memorability}/10</span>
                                <span>DIFF: {slogan.scores.differentiation}/10</span>
                              </div>
                              <div className="h-1 text-[2px] bg-brand-stone rounded-full overflow-hidden flex gap-0.5">
                                <div className="h-full bg-brand-clay" style={{ width: `${slogan.scores.memorability * 10}%` }}></div>
                                <div className="h-full bg-[#355E3B]" style={{ width: `${slogan.scores.differentiation * 10}%` }}></div>
                              </div>
                            </div>

                            <button
                              onClick={() => {
                                setSelectedTagline(slogan.text);
                                setSelectedSlogan(slogan.text);
                                if (idx === 5) {
                                  setSelectedLogoId("concepto-6"); // Ensō Zen logo
                                }
                              }}
                              className={`px-3.5 py-1.5 rounded-lg font-mono text-[10px] uppercase font-bold tracking-wider transition-all border ${
                                isActive 
                                  ? "bg-brand-stone text-brand-coal border-brand-stone" 
                                  : "bg-brand-clay text-brand-cream border-brand-clay hover:bg-brand-clay/90 shadow-xs"
                              }`}
                            >
                              {isActive ? "Slogan Attivo" : "Applica Slogan"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                </div>
                )}

                {/* THE 100 IDEAS FILTER SIMULATOR */}
                {directorSubTab === "sandbox" && (
                  <div className="bg-brand-sand border border-brand-stone rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm relative overflow-hidden text-left animate-fade" id="filter-simulator-zone">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-clay/5 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-brand-stone/50 pb-3 text-left">
                      <div>
                        <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black">MOTORE DI FILTRAGGIO MASSIVO</span>
                        <h3 className="font-serif text-lg font-semibold text-brand-coal mt-1">Generatore delle 100 Variazioni & Eliminatore del 90% prevedibile</h3>
                      <p className="text-xs text-brand-moss mt-0.5">
                        Test di stress linguistico: compila 100 espressioni preliminari ed applica penalità letali per qualsiasi analogia di crescita standard.
                      </p>
                    </div>
                    <button
                      disabled={isGeneratingDirectorSlogans}
                      onClick={async () => {
                        setIsGeneratingDirectorSlogans(true);
                        // Imitate process step-by-step
                        await new Promise(r => setTimeout(r, 2000));
                        setIsGeneratingDirectorSlogans(false);
                        // Mutate or push simple notification alert
                        alert("IMPATTO COMPLETO CORE MEMORY: Generatore depurato! Rilevate 13 frasi fuffa contenenti parole come 'equilibrio' e 'evoluzione' e rimosse all'istante dall'algoritmo di mitigazione del cliché. Solo la tensione memorabile è sopravvissuta.");
                      }}
                      className="bg-brand-clay hover:bg-brand-clay/90 disabled:bg-brand-stone disabled:text-brand-coal text-brand-cream text-[10.5px] font-display font-semibold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 shrink-0"
                    >
                      {isGeneratingDirectorSlogans ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>FILTRANDO SLOP IN CORSO...</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>FILTRA & DEPURATE SLOP</span>
                        </>
                      )}
                    </button>
                  </div>

                  {isGeneratingDirectorSlogans ? (
                    <div className="py-8 space-y-4 text-center">
                      <div className="w-10 h-10 border-2 border-t-2 border-brand-clay border-t-white rounded-full animate-spin mx-auto"></div>
                      <div className="space-y-1 text-xs text-brand-coal font-mono">
                        <p className="font-bold">Esecuzione Campagna in corso...</p>
                        <p className="text-brand-moss animate-pulse">"[STEP 1] Generazione di 100 varianti di micro-esperienze..."</p>
                        <p className="text-brand-moss/70">"[STEP 2] Scarto del 90% delle parole motivazionali e corporate fuffa..."</p>
                        <p className="text-red-750">"[PENALIZZATORE] Rilevata 'miglior versione di sé': ELIMINATA!"</p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-1 text-left">
                      <div className="bg-brand-cream/85 p-4 rounded-xl border border-brand-stone/40 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] bg-red-650 text-white px-2 py-0.5 rounded uppercase font-bold">PENALIZZATO DA RITAGLIO</span>
                          <span className="text-[10px] text-[#A64444] font-bold font-mono">Punteggio: 1 / 10</span>
                        </div>
                        <p className="text-brand-coal italic font-serif">"Inizia oggi il tuo viaggio emotivo e scopri la consapevolezza autentica dell'equilibrio della tua mente."</p>
                        <p className="text-[10.5px] text-[#7E2A2A] bg-red-50 p-2 rounded border border-red-200">
                          <strong>Errore Creativo:</strong> Contiene ben SEI parole vietate. Suona come un banale opuscolo di una banca o un coach generico. Noioso.
                        </p>
                      </div>

                      <div className="bg-brand-cream/85 p-4 rounded-xl border border-brand-stone/40 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] bg-red-650 text-white px-2 py-0.5 rounded uppercase font-bold">PENALIZZATO DA RITAGLIO</span>
                          <span className="text-[10px] text-[#A64444] font-bold font-mono">Punteggio: 2 / 10</span>
                        </div>
                        <p className="text-brand-coal italic font-serif">"Sblocca il tuo potenziale e trasforma la tua crescita per ritrovare il vero benessere quotidiano dell'anima."</p>
                        <p className="text-[10.5px] text-[#7E2A2A] bg-red-50 p-2 rounded border border-red-200">
                          <strong>Errore Creativo:</strong> AI-Slop puro. Usato per tappare la bocca all'utente invece di sfidarlo con una verità reale. Scartato.
                        </p>
                      </div>

                      <div className="bg-brand-cream p-4 rounded-xl border-2 border-emerald-600 space-y-2.5 relative shadow-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] bg-emerald-700 text-white px-2 py-0.5 rounded uppercase font-bold animate-pulse">SOPRAVVISSUTO AL FILTRO (BEST VITALITY)</span>
                          <span className="text-[10px] text-emerald-800 font-bold font-mono">Punteggio: 9.8 / 10</span>
                        </div>
                        <p className="text-brand-coal italic font-serif font-bold">"Hai 30 app installate per risparmiare tempo. Ma quanto tempo hai salvato per capire quello che provi?"</p>
                        <p className="text-[10.5px] text-emerald-950 bg-emerald-50 p-2 rounded border border-emerald-300">
                          <strong>Vittoria Strategica:</strong> Perfetto. Usa l'abitudine dello smartphone contrapponendola al silenzio. Forza dello screenshot: altissima.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                )}

              </div>
            )}

            {/* 0. BRAND IDENTITY & STRATEGY */}
            {activeWorkspaceTab === "identity" && (
              <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans" id="brand-strategy-board">
                
                {/* Board Jumbotron Intro */}
                <div className="bg-brand-sand border border-brand-stone rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-clay/5 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono bg-brand-clay text-brand-cream px-2 py-0.5 rounded font-bold uppercase tracking-widest">
                        Brand Strategy Office
                      </span>
                      <h2 className="text-2xl font-serif text-brand-coal font-normal mt-1.5 flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-brand-clay" />
                        Identità Visiva & Architettura di Marca
                      </h2>
                    </div>
                    <div className="bg-brand-cream/80 border border-brand-stone/60 rounded-xl px-4 py-2.5 text-right shrink-0">
                      <span className="text-[9px] font-mono text-brand-moss uppercase block">Configurazione Corrente</span>
                      <p className="text-[11.5px] text-brand-coal font-medium italic mt-0.5 font-serif">
                        "{selectedTagline}"
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-brand-moss leading-relaxed max-w-4xl pt-1">
                    {HU_MIND_BRAND_STRATEGY.conceptIntro} Attraverso questo cruscotto strategico puoi esplorare il patrimonio simbolico di <strong>Hu-Mind</strong>, analizzare il posizionamento clinico ed etico rispetto alla concorrenza, e scegliere la firma linguistica e visiva ufficiale che firmerà la tua comunicazione.
                  </p>
                </div>

                {/* TAGLINES GRID: 20 Tagline suddivise in 4 angoli strategici */}
                <div className="space-y-4">
                  <div className="border-b border-brand-stone/60 pb-3">
                    <h3 className="text-lg font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-brand-clay" />
                      Le 20 Tagline d'Eccellenza
                    </h3>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Venti formulazioni verbali calibrate su quattro differenti risonanze psicologiche. Fai clic su una riga per renderla la tagline attiva di Hu-Mind.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Poetico & Intimo */}
                    <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
                        <span className="text-xs font-display font-bold text-brand-coal uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                          Poetico & Intimo
                        </span>
                        <span className="text-[9px] font-mono bg-brand-stone text-brand-coal px-2 py-0.5 rounded">Risonanza Empatica</span>
                      </div>
                      <div className="space-y-2">
                        {HU_MIND_BRAND_STRATEGY.taglines.filter(t => t.category === "Poetico & Intimo").map((tagline, i) => {
                          const isSelected = selectedTagline === tagline.text;
                          return (
                            <div 
                              key={i}
                              onClick={() => setSelectedTagline(tagline.text)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                                isSelected 
                                  ? "bg-brand-cream border-brand-clay shadow-xs scale-[1.01]" 
                                  : "bg-brand-premium-bg/30 border-brand-stone/40 hover:bg-brand-cream/60 hover:border-brand-stone"
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <p className="text-xs font-serif italic text-brand-coal font-medium">"{tagline.text}"</p>
                                {isSelected && <span className="text-[9px] font-mono bg-brand-clay text-brand-cream px-1.5 py-0.2 rounded font-bold uppercase shrink-0">Attiva</span>}
                              </div>
                              <p className="text-[10px] text-brand-moss opacity-80 mt-1 leading-snug">{tagline.description}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Clinico & Scientifico */}
                    <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
                        <span className="text-xs font-display font-bold text-brand-coal uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                          Clinico & Scientifico
                        </span>
                        <span className="text-[9px] font-mono bg-brand-stone text-brand-coal px-2 py-0.5 rounded">Risonanza Clinica</span>
                      </div>
                      <div className="space-y-2">
                        {HU_MIND_BRAND_STRATEGY.taglines.filter(t => t.category === "Clinico & Scientifico").map((tagline, i) => {
                          const isSelected = selectedTagline === tagline.text;
                          return (
                            <div 
                              key={i}
                              onClick={() => setSelectedTagline(tagline.text)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                                isSelected 
                                  ? "bg-brand-cream border-brand-clay shadow-xs scale-[1.01]" 
                                  : "bg-brand-premium-bg/30 border-brand-stone/40 hover:bg-brand-cream/60 hover:border-brand-stone"
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <p className="text-xs font-serif italic text-brand-coal font-medium">"{tagline.text}"</p>
                                {isSelected && <span className="text-[9px] font-mono bg-brand-clay text-brand-cream px-1.5 py-0.2 rounded font-bold uppercase shrink-0">Attiva</span>}
                              </div>
                              <p className="text-[10px] text-brand-moss opacity-80 mt-1 leading-snug">{tagline.description}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Filosofico & Antidoto */}
                    <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
                        <span className="text-xs font-display font-bold text-brand-coal uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                          Filosofico & Antidoto
                        </span>
                        <span className="text-[9px] font-mono bg-brand-stone text-brand-coal px-2 py-0.5 rounded">Risonanza Etica</span>
                      </div>
                      <div className="space-y-2">
                        {HU_MIND_BRAND_STRATEGY.taglines.filter(t => t.category === "Filosofico & Antidoto").map((tagline, i) => {
                          const isSelected = selectedTagline === tagline.text;
                          return (
                            <div 
                              key={i}
                              onClick={() => setSelectedTagline(tagline.text)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                                isSelected 
                                  ? "bg-brand-cream border-brand-clay shadow-xs scale-[1.01]" 
                                  : "bg-brand-premium-bg/30 border-brand-stone/40 hover:bg-brand-cream/60 hover:border-brand-stone"
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <p className="text-xs font-serif italic text-brand-coal font-medium">"{tagline.text}"</p>
                                {isSelected && <span className="text-[9px] font-mono bg-brand-clay text-brand-cream px-1.5 py-0.2 rounded font-bold uppercase shrink-0">Attiva</span>}
                              </div>
                              <p className="text-[10px] text-brand-moss opacity-80 mt-1 leading-snug">{tagline.description}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Minimalista & Pratico */}
                    <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
                        <span className="text-xs font-display font-bold text-brand-coal uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                          Minimalista & Pratico
                        </span>
                        <span className="text-[9px] font-mono bg-brand-stone text-brand-coal px-2 py-0.5 rounded">Risonanza Funzionale</span>
                      </div>
                      <div className="space-y-2">
                        {HU_MIND_BRAND_STRATEGY.taglines.filter(t => t.category === "Minimalista & Pratico").map((tagline, i) => {
                          const isSelected = selectedTagline === tagline.text;
                          return (
                            <div 
                              key={i}
                              onClick={() => setSelectedTagline(tagline.text)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                                isSelected 
                                  ? "bg-brand-cream border-brand-clay shadow-xs scale-[1.01]" 
                                  : "bg-brand-premium-bg/30 border-brand-stone/40 hover:bg-brand-cream/60 hover:border-brand-stone"
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <p className="text-xs font-serif italic text-brand-coal font-medium">"{tagline.text}"</p>
                                {isSelected && <span className="text-[9px] font-mono bg-brand-clay text-brand-cream px-1.5 py-0.2 rounded font-bold uppercase shrink-0">Attiva</span>}
                              </div>
                              <p className="text-[10px] text-brand-moss opacity-80 mt-1 leading-snug">{tagline.description}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* SLOGANS SECTION: 10 Slogan d'Impatto */}
                <div className="space-y-4">
                  <div className="border-b border-brand-stone/60 pb-3">
                    <h3 className="text-lg font-serif text-brand-coal font-medium flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-brand-clay" />
                      I 10 Slogan Emozionali & d'Impatto
                    </h3>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Slogan narrativi e concettuali progettati per abbattere il cinismo dell'utente ed innescare l'introspezione. Clicca per selezionarne uno.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {HU_MIND_BRAND_STRATEGY.slogans.map((slogan, idx) => {
                      const isSelected = selectedSlogan === slogan.text;
                      return (
                        <div 
                          key={idx}
                          onClick={() => setSelectedSlogan(slogan.text)}
                          className={`border rounded-xl p-4 flex flex-col justify-between transition-all cursor-pointer text-left relative ${
                            isSelected 
                              ? "bg-brand-cream border-2 border-brand-clay shadow-xs scale-[1.01]" 
                              : "bg-brand-cream border-brand-stone/60 hover:bg-brand-sand/50"
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <span className="text-[9px] font-mono bg-brand-clay/10 text-brand-clay px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                                {slogan.focus}
                              </span>
                              {isSelected && <span className="text-[9px] font-mono bg-brand-clay text-brand-cream px-1.5 py-0.2 rounded font-black uppercase">Scelto</span>}
                            </div>
                            <blockquote className="text-xs font-serif text-brand-coal italic font-medium leading-relaxed">
                              "{slogan.text}"
                            </blockquote>
                          </div>
                          <div className="border-t border-brand-stone/30 mt-3 pt-2 text-[10px] text-brand-moss flex items-center justify-between">
                            <span>Innesco d'uso:</span>
                            <span className="font-medium text-brand-coal">{slogan.usageContext}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* CONCEPT LOGOS SUMMARY (10 Concept di Logo con palette e psicologia) */}
                <div className="space-y-4">
                  <div className="border-b border-brand-stone/60 pb-3">
                    <h3 className="text-lg font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Target className="w-5 h-5 text-brand-clay" />
                      I 10 Concept Logo & Direzioni Visive
                    </h3>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Proposte geometriche formali per l'identità del logo, complete di palette colore e risonanze psicologiche. Seleziona il concept visivo ideale.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {HU_MIND_BRAND_STRATEGY.logoConcepts.map((concept, i) => {
                      const isSelected = selectedLogoId === concept.id;
                      return (
                        <div 
                          key={concept.id}
                          onClick={() => setSelectedLogoId(concept.id)}
                          className={`bg-brand-cream border rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer relative text-left ${
                            isSelected 
                              ? "border-2 border-brand-clay shadow-sm ring-1 ring-brand-clay/35 scale-[1.01]" 
                              : "border-brand-stone/85 hover:border-brand-stone-heavy hover:bg-brand-sand/20"
                          }`}
                        >
                          {/* Card Content */}
                          <div className="space-y-4">
                            <div className="flex justify-between items-start border-b border-brand-stone/30 pb-2.5">
                              <div>
                                <span className="text-[9px] font-mono text-brand-clay uppercase font-bold">Concept #{i+1}</span>
                                <h4 className="font-serif text-sm font-bold text-brand-coal leading-snug mt-0.5">{concept.name}</h4>
                              </div>
                              {isSelected && <span className="bg-brand-clay text-brand-cream text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase">Attivo</span>}
                            </div>

                            {/* Minimalist Visual Simulation of Icon */}
                            <div className="h-20 bg-brand-sand/55 border border-brand-stone/50 rounded-xl flex items-center justify-center relative overflow-hidden">
                              {/* Background color block and lines simulating geometries */}
                              {concept.id === "concepto-1" && (
                                <div className="flex items-center gap-2.5">
                                  <div className="w-0.5 h-10 bg-brand-coal"></div>
                                  <div className="w-6 h-10 border-r-2 border-t-2 border-b-2 border-brand-coal/70 rounded-r-full"></div>
                                </div>
                              )}
                              {concept.id === "concepto-2" && (
                                <div className="font-serif text-3xl font-light text-brand-clay tracking-widest relative">
                                  H
                                  <div className="absolute inset-0 flex items-center justify-center opacity-25">
                                    <div className="w-8 h-8 border border-dashed border-brand-coal rounded-full"></div>
                                  </div>
                                </div>
                              )}
                              {concept.id === "concepto-3" && (
                                <div className="flex flex-col items-center gap-1.5">
                                  <Compass className="w-8 h-8 text-brand-moss opacity-80" />
                                  <span className="w-1.5 h-1.5 rounded-full bg-brand-clay"></span>
                                </div>
                              )}
                              {concept.id === "concepto-4" && (
                                <div className="flex items-center relative">
                                  <div className="w-10 h-10 rounded-full bg-brand-coal"></div>
                                  <div className="w-10 h-10 rounded-full bg-brand-cream border border-brand-stone absolute left-5"></div>
                                </div>
                              )}
                              {concept.id === "concepto-5" && (
                                <div className="flex flex-col gap-1 items-center">
                                  <div className="w-12 h-1 bg-brand-coal"></div>
                                  <div className="w-8 h-1 bg-brand-coal/65"></div>
                                  <div className="w-4 h-1 bg-brand-coal/35"></div>
                                </div>
                              )}
                              {concept.id === "concepto-6" && (
                                <div className="w-10 h-10 border-2 border-brand-coal border-b-transparent rounded-full transform rotate-45"></div>
                              )}
                              {concept.id === "concepto-7" && (
                                <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[32px] border-b-brand-coal/80 flex items-center justify-center relative">
                                  <div className="absolute top-4 w-4 h-0.5 bg-brand-cream"></div>
                                </div>
                              )}
                              {concept.id === "concepto-8" && (
                                <div className="flex items-center gap-1 transform rotate-95 text-brand-clay">
                                  <div className="w-6 h-6 rounded-t-full border-t border-l border-r border-brand-coal"></div>
                                  <div className="w-6 h-6 rounded-b-full border-b border-l border-r border-brand-coal"></div>
                                </div>
                              )}
                              {concept.id === "concepto-9" && (
                                <div className="w-6 h-12 bg-brand-clay rounded-t-lg rounded-es-md"></div>
                              )}
                              {concept.id === "concepto-10" && (
                                <div className="flex flex-col items-center -space-y-1">
                                  <div className="w-3 h-2 bg-brand-coal/40 rounded-full"></div>
                                  <div className="w-5 h-2.5 bg-brand-coal/75 rounded-full"></div>
                                  <div className="w-7 h-3 bg-brand-coal rounded-full"></div>
                                </div>
                              )}
                            </div>

                            <p className="text-[11px] text-brand-coal leading-relaxed font-sans mt-2">
                              <strong className="text-brand-coal font-medium">Iconografia:</strong> {concept.iconDescription}
                            </p>

                            <p className="text-[11px] text-brand-moss leading-relaxed font-sans">
                              <strong className="text-brand-coal font-medium">Geometria:</strong> {concept.geometryAndShape}
                            </p>
                          </div>

                          {/* Palette & Psychological Effect */}
                          <div className="space-y-3.5 pt-3 border-t border-brand-stone/30 mt-4">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-brand-moss">Palette:</span>
                              <div className="flex gap-1.5">
                                {concept.colorPalette.map((col, idx) => (
                                  <span 
                                    key={idx} 
                                    className="w-4 h-4 rounded-full border border-brand-stone/40 block shadow-2xs" 
                                    style={{ backgroundColor: col }}
                                    title={col}
                                  />
                                ))}
                              </div>
                            </div>
                            <div className="bg-brand-sand/30 p-2.5 rounded-lg border border-brand-stone/20">
                              <span className="text-[9px] font-mono text-brand-clay uppercase block font-bold">Impatto Cognitivo:</span>
                              <p className="text-[10.5px] italic text-brand-coal font-medium mt-0.5 leading-snug">
                                "{concept.psychologicalEffect}"
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* DEEPER PSYCHOLOGICAL IMPACT (L'archetipo e la neuro-scienza del brand) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-brand-sand/15 border border-brand-stone p-6 rounded-2xl font-sans">
                  <div className="space-y-4">
                    <h3 className="font-serif text-lg font-semibold text-brand-coal flex items-center gap-2 border-b border-brand-stone/55 pb-2.5">
                      <Brain className="w-5 h-5 text-brand-clay" />
                      Analisi Psico-Semantica Profonda
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider font-bold block">Archetipo Principale</span>
                        <p className="text-xs text-brand-coal font-semibold mt-0.5">{HU_MIND_BRAND_STRATEGY.psychologicalMeaning.coreArchetype}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider font-bold block">Archetipo Secondario</span>
                        <p className="text-xs text-brand-coal font-semibold mt-0.5">{HU_MIND_BRAND_STRATEGY.psychologicalMeaning.subArchetype}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider font-bold block">Risonanza Emotiva & Auto-Distanziamento</span>
                        <p className="text-xs text-brand-coal leading-relaxed mt-1">
                          {HU_MIND_BRAND_STRATEGY.psychologicalMeaning.emotionalResonance}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-lg font-semibold text-brand-coal flex items-center gap-2 border-b border-brand-stone/55 pb-2.5">
                      <Shield className="w-5 h-5 text-brand-clay" />
                      Decompressione Cognitiva (Neurofisiologia)
                    </h3>
                    <p className="text-xs text-brand-coal leading-relaxed">
                      {HU_MIND_BRAND_STRATEGY.psychologicalMeaning.cognitiveDecompression}
                    </p>
                    <div className="bg-brand-cream/80 border border-brand-stone p-4 rounded-xl space-y-2">
                      <span className="text-[10px] font-mono text-brand-clay uppercase block font-bold">L'Etica del Silenzio di Hu-Mind:</span>
                      <p className="text-[11px] text-brand-moss italic leading-relaxed">
                        «In una società che capitalizza sull'attenzione compulsiva, offrire uno spazio con zero notifiche e zero feedback immediati è un atto di ricalibrazione dell'ansia quotidiana.»
                      </p>
                    </div>
                  </div>
                </div>

                {/* COMPETITORS LANDSCAPE: Confronto di Nicchia */}
                <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-4">
                  <div className="border-b border-brand-stone/60 pb-3">
                    <h3 className="font-serif text-lg font-semibold text-brand-coal flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-brand-clay" />
                      Posizionamento Dinamico & Analisi dei Competitor
                    </h3>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Come Hu-Mind si differenzia in modo radicale da soliti giganti del relax, sconfiggendo i loro limiti intrinseci.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {HU_MIND_BRAND_STRATEGY.competitorComparison.map((comp, idx) => (
                      <div key={idx} className="bg-brand-sand/10 border border-brand-stone rounded-xl p-4.5 space-y-4">
                        <div className="border-b border-brand-stone/50 pb-2">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-brand-clay font-bold block">Confronto Con</span>
                          <h4 className="font-serif text-sm font-bold text-brand-coal mt-0.5">{comp.competitor}</h4>
                        </div>
                        <div className="space-y-3.5 text-xs">
                          <div>
                            <strong className="text-brand-moss block font-medium">[Approccio]</strong>
                            <p className="text-brand-coal opacity-95 text-[11px] leading-relaxed mt-0.5">{comp.approach}</p>
                          </div>
                          <div>
                            <strong className="text-red-700 block font-medium">[Punto Debole Critico]</strong>
                            <p className="text-brand-coal opacity-95 text-[11px] leading-relaxed mt-0.5">{comp.weakSpot}</p>
                          </div>
                          <div className="bg-[#ECFAF3] p-3 rounded-lg border border-emerald-200">
                            <strong className="text-emerald-800 block font-medium">★ Unicità di Hu-Mind</strong>
                            <p className="text-brand-coal opacity-95 text-[11.5px] leading-relaxed mt-0.5 font-medium">{comp.huMindAdvantage}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FINAL RECOMMENDED BRAND SELECTION WITH THE MANIFESTO */}
                <div className="bg-brand-sand border border-brand-stone rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm relative overflow-hidden" id="final-brand-resolution">
                  <div className="absolute top-0 right-0 w-44 h-44 bg-brand-clay/10 rounded-full blur-2xl transform translate-x-12 -translate-y-12"></div>
                  
                  <div className="border-b border-brand-stone/60 pb-3 flex justify-between items-center flex-wrap gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-black">La Delibera della Direzione Artistica</span>
                      <h3 className="font-serif text-xl font-medium text-brand-coal mt-1">Configurazione d'Oro Raccomandata</h3>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedTagline(HU_MIND_BRAND_STRATEGY.recommendedChoice.tagline);
                        setSelectedSlogan(HU_MIND_BRAND_STRATEGY.recommendedChoice.slogan);
                        setSelectedLogoId("concepto-6");
                      }}
                      className="inline-flex items-center gap-1.5 bg-brand-clay hover:bg-brand-clay/90 text-brand-cream text-[10.5px] font-display font-semibold uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Adotta Suite Raccomandata</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-1 text-xs">
                    <div className="md:col-span-4 space-y-4 bg-brand-cream/80 p-5 rounded-xl border border-brand-stone/40">
                      <div>
                        <strong className="text-brand-clay uppercase font-mono tracking-wider font-bold block text-[10px]">Tagline d'Oro:</strong>
                        <p className="text-brand-coal italic font-serif text-sm mt-1">"{HU_MIND_BRAND_STRATEGY.recommendedChoice.tagline}"</p>
                      </div>
                      <div>
                        <strong className="text-brand-clay uppercase font-mono tracking-wider font-bold block text-[10px]">Slogan d'Oro:</strong>
                        <p className="text-brand-coal italic font-serif text-sm mt-1">"{HU_MIND_BRAND_STRATEGY.recommendedChoice.slogan}"</p>
                      </div>
                      <div>
                        <strong className="text-brand-clay uppercase font-mono tracking-wider font-bold block text-[10px]">Logo Concept Primario:</strong>
                        <p className="text-brand-coal font-serif font-bold text-xs mt-1">{HU_MIND_BRAND_STRATEGY.recommendedChoice.logoConceptName}</p>
                      </div>
                    </div>

                    <div className="md:col-span-8 flex flex-col justify-between space-y-4">
                      <div>
                        <strong className="text-brand-moss uppercase font-mono tracking-wider font-bold block text-[10px]">Motivazione Strategica:</strong>
                        <p className="text-brand-coal leading-relaxed font-sans text-xs mt-1">
                          {HU_MIND_BRAND_STRATEGY.recommendedChoice.reasoning}
                        </p>
                      </div>
                      
                      <div className="bg-brand-cream p-4.5 rounded-xl border border-brand-stone/50 border-l-2 border-l-brand-clay italic space-y-1">
                        <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block shrink-0 not-italic">
                          Pezzo Scelto del Manifesto Hu-Mind
                        </strong>
                        <p className="text-brand-coal leading-relaxed font-serif text-[11.5px] font-medium opacity-95">
                          {HU_MIND_BRAND_STRATEGY.recommendedChoice.manifestoExcerpt}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* 1. GROWTH INTELLIGENCE */}
            {activeWorkspaceTab === "growth" && (
              <div className="max-w-6xl mx-auto space-y-6 animate-fade">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-brand-clay" />
                      Risonanza e Posizionamento: Market Audit
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5 animate-fade">
                      Analisi continua dei competitor e mappatura delle opportunità non coperte nel panorama di auto-ascolto e scrittura profonda.
                    </p>
                  </div>
                  <button
                    onClick={fetchMarketIntelligence}
                    disabled={isGeneratingGrowth}
                    className="shrink-0 inline-flex items-center gap-2 bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingGrowth ? "animate-spin" : ""}`} />
                    <span>{isGeneratingGrowth ? "Ricalcolando..." : "Ricalcola Market Audit"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Threats & Opportunities */}
                  <div className="bg-brand-sand/30 border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-base font-semibold text-brand-coal flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <AlertCircle className="w-4 h-4 text-brand-clay" />
                      Minacce Competitor Rilevate
                    </h3>
                    <ul className="space-y-2.5">
                      {marketIntelligenceReport.threats?.map((threat, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2">
                          <span className="text-brand-clay text-sm font-black shrink-0">•</span>
                          <span>{threat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#ECFAF3] border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-base font-semibold text-brand-moss flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <CheckCircle className="w-4 h-4 text-brand-moss" />
                      Opportunità Non Coperte (Unmet Needs)
                    </h3>
                    <ul className="space-y-2.5">
                      {marketIntelligenceReport.opportunities?.map((opp, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2">
                          <span className="text-brand-moss text-sm font-bold shrink-0">★</span>
                          <span>{opp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Emergent Trends & Product Ideas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-brand-cream border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-base font-semibold text-brand-coal flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <Compass className="w-4 h-4 text-brand-clay" />
                      Trend Emergenti nel Settore Consapevolezza
                    </h3>
                    <ul className="space-y-2.5">
                      {marketIntelligenceReport.emergentTrends?.map((trend, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2">
                          <span className="text-brand-clay text-[10px] uppercase font-mono tracking-wider font-bold shrink-0">[Trend]</span>
                          <span>{trend}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-brand-cream border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-base font-semibold text-brand-coal flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <Brain className="w-4 h-4 text-brand-clay" />
                      Nuove Idee di Prodotto Consigliate
                    </h3>
                    <ul className="space-y-2.5">
                      {marketIntelligenceReport.newProductIdeas?.map((idea, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2.5">
                          <span className="w-4 h-4 bg-brand-clay/10 text-brand-clay rounded-full flex items-center justify-center text-[9px] shrink-0 font-bold font-mono">{i + 1}</span>
                          <span>{idea}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Competitors list */}
                <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-6 space-y-4">
                  <h3 className="font-serif text-base font-semibold text-brand-coal">Competitor Audited Dashboard</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {marketIntelligenceReport.competitors?.map((comp, i) => (
                      <div key={i} className="bg-brand-cream border border-brand-stone/50 hover:border-brand-clay/60 p-4 rounded-xl space-y-3 transition-all shadow-xs">
                        <div className="flex justify-between items-center border-b border-brand-stone/30 pb-1.5">
                          <h4 className="font-display font-semibold text-xs text-brand-coal uppercase">{comp.name}</h4>
                          <span className="font-mono text-[9px] bg-brand-clay/10 text-brand-clay px-1.5 py-0.5 rounded uppercase font-bold">{comp.pricing}</span>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[10px] text-brand-moss">
                            <strong className="text-brand-coal font-medium">Premium:</strong> {comp.premiumFeatures.join(", ")}
                          </p>
                          <p className="text-[10px] text-brand-moss">
                            <strong className="text-brand-coal font-medium">Frequenti Richieste:</strong> {comp.unmetDemands.join(", ")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. REVIEW MINER */}
            {activeWorkspaceTab === "miner" && (
              <div className="max-w-6xl mx-auto space-y-6 animate-fade">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Users className="w-5 h-5 text-brand-clay" />
                      Review Miner: Voice of Customer
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Estrazione quantitativa e di sentiment dalle recensioni reali di Google Play Store, App Store e Reddit per allineare il copy alle parole esatte degli utenti.
                    </p>
                  </div>
                  <button
                    onClick={fetchReviewMiner}
                    disabled={isGeneratingMiner}
                    className="shrink-0 inline-flex items-center gap-2 bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingMiner ? "animate-spin" : ""}`} />
                    <span>{isGeneratingMiner ? "Ascolto in Corso..." : "Esegui Ricerca & Sentiment"}</span>
                  </button>
                </div>

                {/* Desires, Fears and Frustrations Triad */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Desires */}
                  <div className="bg-[#ECFAF3] border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-sm font-semibold text-brand-moss flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <span className="w-5.5 h-5.5 rounded-full bg-emerald-100 flex items-center justify-center text-xs">⭐</span>
                      Desideri & Aspirazioni
                    </h3>
                    <ul className="space-y-2">
                      {voiceOfCustomerReport.desires?.map((item, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-1.5">
                          <span className="text-brand-moss font-semibold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fears */}
                  <div className="bg-red-50/50 border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-sm font-semibold text-brand-clay flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <span className="w-5.5 h-5.5 rounded-full bg-red-100 flex items-center justify-center text-xs">⚠️</span>
                      Paure & Scetticismo
                    </h3>
                    <ul className="space-y-2">
                      {voiceOfCustomerReport.fears?.map((item, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-1.5">
                          <span className="text-brand-clay font-semibold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Frustrations */}
                  <div className="bg-amber-50/40 border border-brand-stone rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-sm font-semibold text-amber-800 flex items-center gap-1.5 border-b border-brand-stone/40 pb-2">
                      <span className="w-5.5 h-5.5 rounded-full bg-amber-100 flex items-center justify-center text-xs">❌</span>
                      Frustrazioni con Competitor
                    </h3>
                    <ul className="space-y-2">
                      {voiceOfCustomerReport.frustrations?.map((item, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-1.5">
                          <span className="text-amber-700 font-semibold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Exact Terminology and customer hooks verbatim */}
                <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-6 space-y-4">
                  <h3 className="font-serif text-base font-semibold text-brand-coal flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-brand-clay" />
                    Linguaggio dell'Utente (Verbatim Terminology to Inject in Copy)
                  </h3>
                  <p className="text-xs text-brand-moss opacity-80 pb-2 font-display">
                    Usa queste esatte espressioni per risuonare autentico nei canali digitali ed evitare il gergo asettico dell'AI corporativa:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {voiceOfCustomerReport.exactTerminologyUsed?.map((word, i) => (
                      <span key={i} className="bg-brand-cream border border-brand-stone/80 text-brand-coal text-xs font-mono px-3.5 py-1 rounded-full shadow-xs">
                        "{word}"
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 9. REVIEW IMPORTER WORKSPACE */}
            {activeWorkspaceTab === "importer" && (
              <div className="max-w-7xl mx-auto space-y-6 animate-fade">
                {/* Header Board */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Clipboard className="w-5 h-5 text-brand-clay" />
                      Review Importer: Analizzatore di Ecosistemi
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Importa recensioni grezze dei competitor, conversazioni di Reddit o commenti social. Estrai costanti emotive, vulnerabilità e opportunità di posizionamento basate esclusivamente sul lessico reale dei clienti.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setIsBatchMode(!isBatchMode);
                        setImporterText("");
                      }}
                      className="shrink-0 inline-flex items-center gap-1.5 border border-brand-stone bg-brand-cream hover:bg-brand-sand text-brand-coal px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all"
                    >
                      <RefreshCw className="w-3 h-3 text-brand-clay" />
                      Modalità: {isBatchMode ? "Batch (Multi-Testo)" : "Singolo Paste"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-start">
                  
                  {/* LEFT COLUMN: SOURCE IMPORT CONSOLE (5 cols) */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="bg-brand-cream/80 border border-brand-stone/90 rounded-2xl p-5 space-y-4">
                      <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold block">
                        Console d'Importazione Dati
                      </span>

                      <div className="space-y-4">
                        {/* Selector Source */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold block">
                            Sorgente del Feedback
                          </label>
                          <select
                            value={importerSource}
                            onChange={(e) => setImporterSource(e.target.value)}
                            disabled={isGeneratingImporter}
                            className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-3 py-2 text-xs focus:outline-none transition-all"
                          >
                            <option value="Reddit threads">Reddit threads (r/journaling, r/mentalhealth)</option>
                            <option value="Google Play reviews">Google Play reviews (Competitor Store)</option>
                            <option value="App Store reviews">App Store reviews (Competitor AppStore)</option>
                            <option value="Trustpilot reviews">Trustpilot reviews (Servizi offline/online)</option>
                            <option value="Blog comments">Commenti di Blog / Medium</option>
                            <option value="YouTube comments">Commenti di YouTube (Video di recensioni/critiche)</option>
                            <option value="X/Twitter conversations">X/Twitter conversations</option>
                            <option value="Customer support tickets">Customer support tickets (Interazioni dirette)</option>
                          </select>
                        </div>

                        {/* URL (Optional) */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold block">
                            Riferimento / Link URL (Opzionale)
                          </label>
                          <input
                            type="text"
                            value={importerUrl}
                            onChange={(e) => setImporterUrl(e.target.value)}
                            placeholder="Es: https://reddit.com/r/journaling/comments/..."
                            disabled={isGeneratingImporter}
                            className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-3.5 py-2 text-xs focus:outline-none transition-all placeholder-brand-moss/45 font-mono"
                          />
                        </div>

                        {/* Paste Area */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold block">
                            Feedback Grezzo da Analizzare
                          </label>
                          <textarea
                            value={importerText}
                            onChange={(e) => setImporterText(e.target.value)}
                            placeholder={
                              isBatchMode
                                ? "Incolla qui una sequenza di recensioni separate da una riga vuota o dai simboli '---'. Gemini le analizzerà ed estrarrà le opportunità cumulative..."
                                : "Incolla il testo esatto di una recensione arrabbiata, un post sfogo su Reddit o un ticket di supporto. Non riassumere nulla: l'analisi estrae il valore strategico dal loro lessico originale..."
                            }
                            disabled={isGeneratingImporter}
                            rows={8}
                            className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-4 py-3 text-xs focus:outline-none transition-all leading-relaxed placeholder-brand-moss/45 font-sans"
                          ></textarea>
                          <p className="text-[10px] text-brand-moss italic leading-normal">
                            Analizziamo l'espressione incontaminata dell'utente. Cerca di incollare testi ricchi di sfoghi emotivi o dettagli d'uso infastidito.
                          </p>
                        </div>

                        {/* Submit Button */}
                        <button
                          onClick={fetchReviewImporter}
                          disabled={isGeneratingImporter || !importerText.trim()}
                          className="w-full bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingImporter ? "animate-spin" : ""}`} />
                          <span>{isGeneratingImporter ? "Estraendo Opportunità..." : "Analizza & Estrai Valore"}</span>
                        </button>
                      </div>
                    </div>

                    {/* HISTORY LIST */}
                    <div className="bg-brand-sand/40 border border-brand-stone rounded-2xl p-5 space-y-4">
                      <div className="flex justify-between items-center border-b border-brand-stone/40 pb-2">
                        <h3 className="font-serif text-sm font-semibold text-brand-coal flex items-center gap-2">
                          <History className="w-4 h-4 text-brand-clay" />
                          Cronologia Importazioni
                        </h3>
                        {importerHistory.length > 0 && (
                          <button
                            onClick={() => {
                              setImporterHistory([]);
                              setSelectedHistoryId(null);
                              setImporterAnalysis(null);
                            }}
                            className="text-[9px] font-mono text-brand-clay hover:underline uppercase font-bold"
                          >
                            Svuota cache
                          </button>
                        )}
                      </div>

                      {importerHistory.length === 0 ? (
                        <p className="text-xs text-brand-moss italic text-center py-4">Nessun feedback in cache. Incolla un testo per iniziare.</p>
                      ) : (
                        <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
                          {importerHistory.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => {
                                setSelectedHistoryId(item.id);
                                setImporterAnalysis(item.analysis);
                              }}
                              className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col gap-1.5 ${
                                selectedHistoryId === item.id
                                  ? "bg-brand-cream border-brand-clay shadow-xs"
                                  : "bg-brand-cream/60 border-brand-stone/50 hover:bg-brand-cream"
                              }`}
                            >
                              <div className="flex justify-between items-center w-full text-[10px]">
                                <span className="font-mono font-bold uppercase tracking-wider text-brand-clay">
                                  {item.source}
                                </span>
                                <span className="text-brand-moss">
                                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="text-[11px] text-brand-coal line-clamp-2 italic font-serif leading-relaxed">
                                "{item.text}"
                              </p>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: REVIEWS ANALYZER CABIN (7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    {errorMsg && (
                      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs flex items-start gap-2 animate-fade">
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {!importerAnalysis ? (
                      <div className="bg-brand-cream/40 border-2 border-dashed border-brand-stone rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-brand-sand flex items-center justify-center text-brand-clay text-lg">📁</div>
                        <h4 className="font-serif font-semibold text-brand-coal">Pronto per l'estrazione semantica</h4>
                        <p className="text-xs text-brand-moss max-w-sm leading-relaxed">
                          Scegli una delle importazioni nella cronologia o incollana una nuova a sinistra. Il motore estrapolerà le opportunità latenti e il lessico preciso degli utenti.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-6 animate-fade">
                        
                        {/* Tab Switcher inside the Analyzer Output */}
                        <div className="bg-brand-sand border border-brand-stone rounded-xl p-1 flex overflow-x-auto gap-1">
                          {["voc", "opportunities", "ideas", "actions"].map((panel) => (
                            <button
                              key={panel}
                              className={`flex-1 py-2 px-3 text-center rounded-lg text-xs font-mono uppercase tracking-wider transition-all font-bold ${
                                (window as any)._importerTab === panel || (!(window as any)._importerTab && panel === "voc")
                                  ? "bg-brand-clay text-brand-cream"
                                  : "hover:bg-brand-cream text-brand-moss"
                              }`}
                              style={{ minWidth: "115px" }}
                              onClick={() => {
                                (window as any)._importerTab = panel;
                                // force update by triggering state refresh
                                setIsBatchMode(prev => prev);
                              }}
                            >
                              {panel === "voc" && "1. Voce del Cliente"}
                              {panel === "opportunities" && "2. Posizionamento & Gap"}
                              {panel === "ideas" && "3. Funzioni & Messaggi"}
                              {panel === "actions" && "4. Founder Action Plan"}
                            </button>
                          ))}
                        </div>

                        {/* PANEL 1: VOICE OF CUSTOMER EVIDENCE (Tipi di risonanza grezzi) */}
                        {((window as any)._importerTab === "voc" || !(window as any)._importerTab) && (
                          <div className="space-y-6 animate-fade">
                            <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-6">
                              <div className="border-b border-brand-stone pb-3.5">
                                <h3 className="font-serif text-lg font-bold text-brand-coal">Voice of Customer: Tavole dei Verbatim</h3>
                                <p className="text-xs text-brand-moss mt-0.5">
                                  Classificazione e vivisezione dei testi inseriti dall'utente. Non un riassunto distaccato, ma l'estrapolazione delle parole esatte.
                                </p>
                              </div>

                              <div className="space-y-6">
                                {importerAnalysis.vocReport?.map((vocItem, index) => (
                                  <div key={index} className="border border-brand-stone/80 rounded-xl overflow-hidden bg-brand-cream/60">
                                    <div className="bg-brand-sand px-4 py-3 border-b border-brand-stone flex justify-between items-center">
                                      <span className="font-mono text-[10px] font-bold text-brand-clay uppercase">Snippet #{index + 1} — {vocItem.source}</span>
                                    </div>
                                    
                                    <div className="p-4 space-y-4">
                                      <div className="bg-brand-cream p-4 rounded-xl border border-brand-stone/60">
                                        <p className="text-xs text-brand-coal italic font-serif leading-relaxed">
                                          "{vocItem.reviewText}"
                                        </p>
                                      </div>

                                      {/* Classification Table */}
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Risultato Desiderato Profondo</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5">{vocItem.desiredOutcome}</p>
                                        </div>

                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Frustrazione Sottesa Rilevata</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5">{vocItem.hiddenFrustration}</p>
                                        </div>

                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Segnali di Incremento Fiducia</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5">{vocItem.trustSignals}</p>
                                        </div>

                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Linguaggio Emotivo Utilizzato</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5 italic">{vocItem.emotionalLanguage}</p>
                                        </div>

                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Richiesta Funzionale</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5">{vocItem.featureRequest}</p>
                                        </div>

                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Motivazione d'Acquisto Chiave</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5">{vocItem.purchaseMotivation}</p>
                                        </div>

                                        <div className="space-y-1 bg-brand-cream/40 p-3 rounded-lg border border-brand-stone/40 md:col-span-2">
                                          <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Motivo di Abbandono dei Competitor (Churn)</strong>
                                          <p className="text-xs text-brand-coal leading-normal mt-0.5">{vocItem.reasonForChurn}</p>
                                        </div>
                                      </div>

                                      {/* Exact vocabulary list */}
                                      <div className="space-y-2 border-t border-brand-stone/40 pt-3">
                                        <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">Lessico Esatto dell'Utente (Verbatim)</strong>
                                        <div className="flex flex-wrap gap-1.5">
                                          {vocItem.exactVocabulary?.map((token, idx) => (
                                            <span key={idx} className="bg-brand-cream border border-brand-stone text-brand-coal text-[10px] font-mono px-2 py-0.5 rounded-md">
                                              "{token}"
                                            </span>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* PANEL 2: OPPORTUNITY & POSITIONING REPORT */}
                        {(window as any)._importerTab === "opportunities" && (
                          <div className="space-y-6 animate-fade">
                            <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-6">
                              <div className="border-b border-brand-stone pb-3.5">
                                <h3 className="font-serif text-lg font-bold text-brand-coal">Diagnostica Competitiva & Gap di Canale</h3>
                                <p className="text-xs text-brand-moss mt-0.5">
                                  Mappatura delle debolezze industriali dei competitor e delle posizioni nate dai vuoti emotivi presenti online.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Complaints List */}
                                <div className="bg-red-50/50 border border-brand-stone rounded-xl p-5 space-y-3">
                                  <h4 className="font-serif text-sm font-semibold text-brand-clay flex items-center gap-1.5 border-b border-brand-stone/40 pb-1.5">
                                    Reclami Ricorrenti del Mercato
                                  </h4>
                                  <ul className="space-y-2">
                                    {importerAnalysis.opportunityReport?.repeatedComplaints?.map((item, i) => (
                                      <li key={i} className="text-xs text-brand-coal flex items-start gap-1.5 leading-relaxed">
                                        <span className="text-brand-clay font-black shrink-0">•</span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Unmet Needs */}
                                <div className="bg-[#ECFAF3] border border-brand-stone rounded-xl p-5 space-y-3">
                                  <h4 className="font-serif text-sm font-semibold text-brand-moss flex items-center gap-1.5 border-b border-brand-stone/40 pb-1.5">
                                    Bisogni Non Corrisposti (Unmet Needs)
                                  </h4>
                                  <ul className="space-y-2">
                                    {importerAnalysis.opportunityReport?.unmetNeeds?.map((item, i) => (
                                      <li key={i} className="text-xs text-brand-coal flex items-start gap-1.5 leading-relaxed">
                                        <span className="text-brand-moss font-semibold shrink-0">★</span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Market Gaps */}
                                <div className="bg-brand-sand/30 border border-brand-stone rounded-xl p-5 space-y-3">
                                  <h4 className="font-serif text-sm font-semibold text-brand-coal flex items-center gap-1.5 border-b border-brand-stone/40 pb-1.5">
                                    Vuoti Strutturali Rilevati (Market Gaps)
                                  </h4>
                                  <ul className="space-y-2">
                                    {importerAnalysis.opportunityReport?.marketGaps?.map((item, i) => (
                                      <li key={i} className="text-xs text-brand-coal flex items-start gap-1.5 leading-relaxed">
                                        <span className="text-brand-clay font-bold shrink-0">≫</span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Emotional Patterns */}
                                <div className="bg-brand-cream border border-brand-stone rounded-xl p-5 space-y-3">
                                  <h4 className="font-serif text-sm font-semibold text-brand-coal flex items-center gap-1.5 border-b border-brand-stone/40 pb-1.5">
                                    Pattern Emotivi Recidivi
                                  </h4>
                                  <ul className="space-y-2">
                                    {importerAnalysis.opportunityReport?.emotionalPatterns?.map((item, i) => (
                                      <li key={i} className="text-xs text-brand-coal flex items-start gap-1.5 leading-relaxed">
                                        <span className="text-brand-clay font-semibold shrink-0">🎚️</span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Competitor weaknesses & Opportunities for Hu-Mind */}
                              <div className="space-y-4 pt-4 border-t border-brand-stone/40">
                                <div className="bg-brand-cream/60 p-4.5 rounded-xl border border-brand-stone/80 space-y-2">
                                  <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-clay font-bold block">
                                    Criticità & Punti Deboli dei Competitor
                                  </strong>
                                  <ul className="space-y-2">
                                    {importerAnalysis.opportunityReport?.competitorWeaknesses?.map((item, i) => (
                                      <li key={i} className="text-xs text-brand-coal flex items-start gap-2 leading-relaxed">
                                        <span className="text-brand-clay text-sm font-bold">•</span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="bg-[#ECFAF3] p-4.5 rounded-xl border-2 border-brand-moss/30 space-y-2">
                                  <strong className="text-[10px] font-mono tracking-wider uppercase text-brand-moss font-bold block">
                                    Grandi Opportunità per Hu-Mind
                                  </strong>
                                  <ul className="space-y-2">
                                    {importerAnalysis.opportunityReport?.opportunitiesForHuMind?.map((item, i) => (
                                      <li key={i} className="text-xs text-brand-coal flex items-start gap-2 leading-relaxed">
                                        <span className="text-brand-moss text-xs font-bold">★ Opportunity:</span>
                                        <span className="font-medium">{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* PANEL 3: FEATURE & MESSAGING DEVELOPMENT SPACES */}
                        {(window as any)._importerTab === "ideas" && (
                          <div className="space-y-6 animate-fade">
                            {/* Product Features Opportunity space */}
                            <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-4">
                              <div className="border-b border-brand-stone pb-2">
                                <h3 className="font-serif text-lg font-bold text-brand-coal">Opportunità di Sviluppo Prodotto</h3>
                                <p className="text-xs text-brand-moss mt-0.5">
                                  Idee di funzionalità concepite e modellate direttamente sulle frasi esatte e sulle necessità di scontento degli utenti competitor.
                                </p>
                              </div>

                              <div className="space-y-4">
                                {importerAnalysis.featuresOpportunityList?.map((feature, i) => (
                                  <div key={i} className="bg-brand-cream border border-brand-stone/80 rounded-xl p-4.5 space-y-3 shadow-xs">
                                    <div className="flex justify-between items-start border-b border-brand-stone/30 pb-2">
                                      <h4 className="font-serif text-sm font-bold text-brand-coal">{feature.title}</h4>
                                      <span className="text-[9px] font-mono uppercase font-bold text-brand-clay bg-brand-clay/10 px-2 py-0.5 rounded">Rilevata in Verbatim</span>
                                    </div>
                                    <p className="text-xs text-brand-coal leading-relaxed">{feature.description}</p>
                                    
                                    <div className="p-3 bg-brand-sand/40 rounded-lg border-l-2 border-brand-clay italic">
                                      <span className="text-[9px] font-mono tracking-wider uppercase text-brand-clay font-bold block not-italic">Vocabolario d'Appoggio dell'Utente:</span>
                                      <p className="text-xs text-brand-coal font-serif mt-1 leading-normal">
                                        "{feature.userEvidenceQuote}"
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Messaging & Copy Hooks Space */}
                            <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-4">
                              <div className="border-b border-brand-stone pb-2">
                                <h3 className="font-serif text-lg font-bold text-brand-coal">Opportunità di Copywriting & Angoli Narrativi</h3>
                                <p className="text-xs text-brand-moss mt-0.5">
                                  Messaggi d'impatto adatti a campagne ad alto coinvolgimento psicologico, che disarmano lo scetticismo parlando nello stesso linguaggio verbale del cliente stanco.
                                </p>
                              </div>

                              <div className="space-y-4">
                                {importerAnalysis.messagingOpportunityList?.map((msg, i) => (
                                  <div key={i} className="bg-brand-cream border border-brand-stone/80 rounded-xl p-4.5 space-y-3 shadow-xs">
                                    <div className="flex justify-between items-center border-b border-brand-stone/30 pb-2">
                                      <span className="text-[9px] font-mono uppercase font-bold text-brand-moss bg-brand-sand border border-brand-stone px-2 py-0.5 rounded">{msg.channel}</span>
                                      <span className="text-[9px] font-mono text-brand-clay uppercase font-bold">Screenshot Killer Hook</span>
                                    </div>
                                    <div className="space-y-1">
                                      <span className="text-[10px] font-mono text-brand-clay uppercase block font-bold">Hook / Slogan Proposto:</span>
                                      <p className="text-sm font-serif font-bold text-brand-coal leading-snug">"{msg.hook}"</p>
                                    </div>
                                    
                                    <div className="p-3 bg-brand-cream rounded-lg border border-brand-stone/50 italic">
                                      <span className="text-[9px] font-mono tracking-wider uppercase text-brand-moss font-bold block shrink-0 not-italic">Evidenza Narrativa Online:</span>
                                      <p className="text-xs text-brand-coal font-serif mt-1">
                                        "{msg.userEvidenceQuote}"
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* PANEL 4: FOUNDER ACTION LIST PLAN */}
                        {(window as any)._importerTab === "actions" && (
                          <div className="space-y-6 animate-fade">
                            <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-6">
                              <div className="border-b border-brand-stone pb-3.5">
                                <h3 className="font-serif text-lg font-bold text-brand-coal">Founder strategic action plan</h3>
                                <p className="text-xs text-brand-moss mt-0.5">
                                  Iniziative operative prioritarie e azioni tattiche da scatenare sul mercato per conquistare i disertori delle app tradizionali di benessere.
                                </p>
                              </div>

                              <div className="space-y-4">
                                {importerAnalysis.founderActionList?.map((action, i) => (
                                  <div key={i} className="border border-brand-stone/70 rounded-xl overflow-hidden bg-brand-cream/60">
                                    <div className="bg-brand-sand px-4 py-2.5 border-b border-brand-stone flex justify-between items-center">
                                      <span className="font-mono text-[9px] font-bold text-brand-clay uppercase">Azione #{i + 1}</span>
                                      <span className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded uppercase ${
                                        action.priority === "High" ? "bg-red-100 text-red-800" :
                                        action.priority === "Medium" ? "bg-amber-100 text-amber-800" : "bg-gray-100 text-gray-800"
                                      }`}>
                                        Priorità: {action.priority}
                                      </span>
                                    </div>
                                    <div className="p-4 space-y-2">
                                      <h4 className="font-serif text-sm font-semibold text-brand-coal leading-snug">{action.action}</h4>
                                      <div className="space-y-1">
                                        <span className="text-[9px] font-mono text-brand-moss font-bold uppercase block">Spiegazione Strategica & Rationale:</span>
                                        <p className="text-xs text-brand-coal leading-relaxed">{action.rationale}</p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* 10. COMPETITOR & COMMUNITY INTELLIGENCE ENGINE */}
            {activeWorkspaceTab === "intelligence" && (
              <div className="max-w-7xl mx-auto space-y-6 animate-fade">
                {/* Module Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-5">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Database className="w-5 h-5 text-brand-clay" />
                      Competitor & Community Intelligence Engine
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Monitora sistematicamente i canali sommersi di dissenso dei concorrenti e le comunità neurodivergenti per scovare crepe e posizionare Hu-Mind.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-brand-sand border border-brand-stone/80 rounded-xl p-1 shrink-0">
                    <button
                      onClick={() => setIntelMainViewTab("dossier")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-display font-medium transition-all ${
                        intelMainViewTab === "dossier"
                          ? "bg-brand-clay text-brand-cream font-semibold shadow-xs"
                          : "text-brand-coal/75 hover:bg-brand-cream/60"
                      }`}
                    >
                      <Database className="w-3.5 h-3.5 inline mr-1.5" />
                      Dossier d'Intelligence ({intelVault.length})
                    </button>
                    <button
                      onClick={() => setIntelMainViewTab("trends")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-display font-medium transition-all ${
                        intelMainViewTab === "trends"
                          ? "bg-brand-clay text-brand-cream font-semibold shadow-xs"
                          : "text-brand-coal/75 hover:bg-brand-cream/60"
                      }`}
                    >
                      <Activity className="w-3.5 h-3.5 inline mr-1.5" />
                      Trend Radar ({intelTrends.length})
                    </button>
                  </div>
                </div>

                {intelMainViewTab === "dossier" ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* LEFT COLUMN: INTEL CONSOLE (5 cols) */}
                    <div className="lg:col-span-5 space-y-6">
                      
                      {/* Presets and Sandbox Playground */}
                      <div className="bg-brand-sand/50 border border-brand-stone rounded-2xl p-5 space-y-3.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold">
                            Seed Feed & Preset di Mercato
                          </span>
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-mono px-2 py-0.5 rounded uppercase font-bold">
                            Pronti all'uso
                          </span>
                        </div>
                        <p className="text-xs text-brand-moss/90 leading-relaxed">
                          La vera intelligenza parte da prove veritiere. Clicca un preset per caricare recensioni originali non mediate dei competitor da Reddit o dall'App Store:
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {COMMUNITY_PRESETS.map((preset) => (
                            <button
                              key={preset.id}
                              onClick={() => {
                                setIntelDatasetName(preset.name);
                                setIntelRawText(preset.text);
                                setIntelSelectedCompetitors(preset.competitors);
                                setIntelSelectedCommunities([preset.source]);
                              }}
                              className="w-full text-left bg-brand-cream hover:bg-brand-sand/80 border border-brand-stone/60 hover:border-brand-stone hover:-translate-y-0.5 active:translate-y-0 transition-all p-3 rounded-xl flex items-start gap-2.5 group"
                            >
                              <span className="text-lg group-hover:scale-110 transition-transform mt-0.5">
                                {preset.id === "preset-adhd-1" ? "🧠" : preset.id === "preset-autism-1" ? "🧩" : "📊"}
                              </span>
                              <div className="min-w-0">
                                <h4 className="text-xs font-serif font-bold text-brand-coal truncate group-hover:text-brand-clay transition-colors">{preset.name}</h4>
                                <p className="text-[10px] text-brand-moss truncate mt-0.5 mt-[1px] opacity-80">{preset.source} • Competitor: {preset.competitors.join(", ")}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Custom Input Analysis Form */}
                      <div className="bg-brand-cream/80 border border-brand-stone rounded-2xl p-6 space-y-5 shadow-xs">
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold block">
                          Ingestione & Estrattore Strategico AI
                        </span>

                        <div className="space-y-4">
                          {/* Dataset Title Name */}
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-coal font-bold block">
                              Titolo del Dossier d'Analisi
                            </label>
                            <input
                              type="text"
                              value={intelDatasetName}
                              onChange={(e) => setIntelDatasetName(e.target.value)}
                              placeholder="es. Disertori stoic r/GetDisciplined..."
                              className="w-full bg-brand-cream border border-brand-stone rounded-lg px-3.5 py-2 text-xs focus:ring-1 focus:ring-brand-clay focus:border-brand-clay outline-hidden text-brand-coal placeholder:opacity-55"
                            />
                          </div>

                          {/* Competitors Selectors Tags */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-center">
                              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-coal font-bold block">
                                Competitor Monitorati ({intelSelectedCompetitors.length})
                              </label>
                              <button
                                onClick={() => setIntelSelectedCompetitors(["Mindsera", "Rosebud", "Stoic", "Daylio", "Reflectly", "Day One", "Calm", "Headspace"])}
                                className="text-[9px] text-brand-clay hover:underline font-mono"
                              >
                                Seleziona Tutti
                              </button>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {["Mindsera", "Rosebud", "Stoic", "Daylio", "Reflectly", "Day One", "Calm", "Headspace"].map((comp) => {
                                const selected = intelSelectedCompetitors.includes(comp);
                                return (
                                  <button
                                    key={comp}
                                    type="button"
                                    onClick={() => {
                                      setIntelSelectedCompetitors(prev =>
                                        prev.includes(comp) ? prev.filter(c => c !== comp) : [...prev, comp]
                                      );
                                    }}
                                    className={`px-2.5 py-1 rounded-full text-[10px] border font-display transition-all ${
                                      selected
                                        ? "bg-brand-clay text-brand-cream border-brand-clay font-medium shadow-xs"
                                        : "bg-brand-cream text-brand-coal/80 border-brand-stone/60 hover:bg-brand-sand/50"
                                    }`}
                                  >
                                    {selected ? "✓ " : ""}{comp}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Communities listed tags */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-center">
                              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-coal font-bold block">
                                Comunità / Fonti Prescelte ({intelSelectedCommunities.length})
                              </label>
                              <button
                                onClick={() => setIntelSelectedCommunities(["Reddit", "Google Play Reviews", "App Store Reviews", "r/ADHD", "r/Journaling", "r/SelfImprovement"])}
                                className="text-[9px] text-brand-clay hover:underline font-mono"
                              >
                                Canali Default
                              </button>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {[
                                "Reddit", "r/ADHD", "r/Autism", "r/AutisticAdults", "r/Anxiety", "r/Journaling",
                                "r/SelfImprovement", "r/MentalHealth", "Google Play Reviews", "App Store Reviews", "YouTube Comments", "X/Twitter Conversations"
                              ].map((comm) => {
                                const selected = intelSelectedCommunities.includes(comm);
                                return (
                                  <button
                                    key={comm}
                                    type="button"
                                    onClick={() => {
                                      setIntelSelectedCommunities(prev =>
                                        prev.includes(comm) ? prev.filter(s => s !== comm) : [...prev, comm]
                                      );
                                    }}
                                    className={`px-2.5 py-1 rounded-full text-[10px] border font-display transition-all ${
                                      selected
                                        ? "bg-[#6c7c72] text-brand-cream border-[#6c7c72] font-medium shadow-xs"
                                        : "bg-brand-cream text-brand-coal/80 border-brand-stone/60 hover:bg-brand-sand/50"
                                    }`}
                                  >
                                    {selected ? "✓ " : ""}{comm}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Paste raw transcript */}
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-coal font-bold block">
                              Verbatim Grezzo / Trascrizione Post Clienti (Reddit, Comments, Tickets)
                            </label>
                            <textarea
                              rows={5}
                              value={intelRawText}
                              onChange={(e) => setIntelRawText(e.target.value)}
                              placeholder="Incolla qui testi presi direttamente da Reddit, YouTube, messaggi d'errore o ticket di supporto dei clienti arrabbiati con la concorrenza..."
                              className="w-full bg-brand-cream border border-brand-stone/90 rounded-lg p-3.5 text-xs text-brand-coal placeholder:opacity-55 outline-hidden focus:ring-1 focus:ring-brand-clay focus:border-brand-clay leading-relaxed"
                            />
                          </div>

                          {/* Trigger Action */}
                          <button
                            onClick={fetchIntelligenceDossier}
                            disabled={isGeneratingIntel || !intelRawText.trim()}
                            className="w-full flex items-center justify-center gap-2 bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest py-3 px-4 rounded-xl transition-all shadow-xs"
                          >
                            {isGeneratingIntel ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                <span>Distillando Intelligence...</span>
                              </>
                            ) : (
                              <>
                                <Database className="w-3.5 h-3.5 text-brand-stone" />
                                <span>Archivia nel Vault d'Intelligence</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Vault Archive Index */}
                      <div className="bg-brand-cream border border-brand-stone rounded-2xl p-5 space-y-3.5 shadow-xs">
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold block">
                          Vault d'Intelligence Archiviata ({intelVault.length})
                        </span>
                        
                        <div className="divide-y divide-brand-stone/40 max-h-[280px] overflow-y-auto pr-1">
                          {intelVault.map((intel) => {
                            const isSelected = selectedIntelId === intel.id;
                            const d = new Date(intel.timestamp);
                            return (
                              <button
                                key={intel.id}
                                onClick={() => setSelectedIntelId(intel.id)}
                                className={`w-full text-left py-3 px-2 flex justify-between items-center gap-3 transition-colors rounded-lg ${
                                  isSelected ? "bg-brand-sand/60 font-semibold" : "hover:bg-brand-sand/25"
                                }`}
                              >
                                <div className="min-w-0">
                                  <h4 className="text-xs font-serif text-brand-coal truncate leading-snug">{intel.datasetName}</h4>
                                  <span className="text-[9px] text-brand-moss opacity-75 font-mono">
                                    {d.toLocaleDateString("it-IT")} {d.toLocaleTimeString("it-IT", { hour: '2-digit', minute: '2-digit' })} • {intel.communitiesInvolved[0] || "Generale"}
                                  </span>
                                </div>
                                <div className="shrink-0 flex items-center gap-1 bg-brand-cream border border-brand-stone font-mono text-[9px] px-1.5 py-0.5 rounded">
                                  <span>TLD:</span>
                                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                    {/* RIGHT COLUMN: REPORT ENGINE DISPLAY (7 cols) */}
                    <div className="lg:col-span-7 space-y-6">
                      
                      {selectedIntel ? (
                        <div className="space-y-6">
                          
                          {/* Active Dossier Header */}
                          <div className="bg-[#2E3532] border border-brand-stone rounded-2xl p-6 text-brand-cream shadow-xs space-y-4">
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-1">
                                <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest font-bold bg-brand-sand/15 px-2 py-0.5 rounded">
                                  Dossier d'Intelligence Attivo
                                </span>
                                <h3 className="font-serif text-2xl text-brand-cream leading-tight font-semibold">
                                  {selectedIntel.datasetName}
                                </h3>
                                <p className="text-[10px] text-brand-stone font-mono">
                                  Analizzato il: {new Date(selectedIntel.timestamp).toLocaleString("it-IT")}
                                </p>
                              </div>
                              <button
                                onClick={() => {
                                  if (confirm("Sei sicuro di voler eliminare questo dossier dall'archivio dell'intelligence?")) {
                                    const nextVault = intelVault.filter(i => i.id !== selectedIntel.id);
                                    setIntelVault(nextVault);
                                    if (nextVault.length > 0) setSelectedIntelId(nextVault[0].id);
                                  }
                                }}
                                className="text-brand-stone hover:text-red-400 p-1 rounded hover:bg-white/5 transition-colors"
                                title="Elimina Dossier"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                              <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1.5">
                                <span className="text-[9px] font-mono text-brand-stone font-bold uppercase block">Competitori Sotto Vigilanza:</span>
                                <div className="flex flex-wrap gap-1">
                                  {selectedIntel.competitorsInvolved.length > 0 ? (
                                    selectedIntel.competitorsInvolved.map((c, i) => (
                                      <span key={i} className="bg-brand-clay/20 border border-brand-clay/35 text-brand-clay text-[9px] font-bold px-2 py-0.5 rounded">
                                        {c}
                                      </span>
                                    ))
                                  ) : (
                                    <span className="text-[10px] text-brand-stone/60">Nessuno specificato</span>
                                  )}
                                </div>
                              </div>

                              <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1.5">
                                <span className="text-[9px] font-mono text-brand-stone font-bold uppercase block">Comunità & Canali Analizzati:</span>
                                <div className="flex flex-wrap gap-1">
                                  {selectedIntel.communitiesInvolved.length > 0 ? (
                                    selectedIntel.communitiesInvolved.map((c, i) => (
                                      <span key={i} className="bg-emerald-950/40 border border-emerald-800 text-brand-moss text-[9px] font-bold px-2 py-0.5 rounded">
                                        {c}
                                      </span>
                                    ))
                                  ) : (
                                    <span className="text-[10px] text-brand-stone/60">Nessuno specificato</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* TRAFFIC LIGHT indicators grid - 8 compartments */}
                          <div className="bg-brand-sand/30 border border-brand-stone rounded-2xl p-4 space-y-3">
                            <div className="flex justify-between items-center border-b border-brand-stone pb-2">
                              <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold block">
                                Pannello Diagnostico (8 Report Semantici)
                              </span>
                              <span className="text-[9px] font-mono text-brand-moss">
                                Seleziona un'area per esaminarne i verbatim
                              </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {[
                                { key: "competitorScorecard", label: "Scorecard di Mercato", icon: "📊" },
                                { key: "communityInsightsReport", label: "Sentiment Comunità", icon: "👥" },
                                { key: "featureGapAnalysis", label: "Feature Gap Matrix", icon: "🕵️" },
                                { key: "positioningAnalysis", label: "Posizionamento Relativo", icon: "🎯" },
                                { key: "userComplaintAnalysis", label: "Analisi di Reclamo", icon: "⚠️" },
                                { key: "churnAnalysis", label: "Diserzione & Churn", icon: "📉" },
                                { key: "emotionalLanguageAnalysis", label: "Linguaggio Emotivo", icon: "🎭" },
                                { key: "vocabularyAnalysis", label: "Lessico & Jargon", icon: "💬" }
                              ].map((item) => {
                                // Calculate status dynamically based on selectedIntel
                                const itemsArray = selectedIntel[item.key as keyof CompetitorCommunityIntelligence] as TrafficLightItem[];
                                const hasRed = Array.isArray(itemsArray) && itemsArray.some(i => i.status === "RED");
                                const hasYellow = Array.isArray(itemsArray) && itemsArray.some(i => i.status === "YELLOW");
                                const status = hasRed ? "RED" : hasYellow ? "YELLOW" : "GREEN";

                                return (
                                  <button
                                    key={item.key}
                                    onClick={() => setIntelReportTab(item.key as any)}
                                    className={`p-3 border rounded-xl text-left transition-all font-display hover:-translate-y-0.5 active:translate-y-0 relative ${
                                      intelReportTab === item.key
                                        ? "bg-brand-cream border-brand-clay shadow-xs scale-[1.02] ring-1 ring-brand-clay/30"
                                        : "bg-brand-cream border-brand-stone/80 hover:bg-brand-sand/40"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm">{item.icon}</span>
                                      <span className={`w-2.5 h-2.5 rounded-full ${
                                        status === "RED" ? "bg-red-500 animate-pulse" :
                                        status === "YELLOW" ? "bg-amber-400" :
                                        "bg-emerald-500"
                                      }`}></span>
                                    </div>
                                    <h4 className="text-[10px] font-semibold text-brand-coal leading-snug line-clamp-2 pr-1">{item.label}</h4>
                                    <span className="text-[8px] font-mono uppercase text-brand-moss leading-none tracking-widest mt-1 block">
                                      {status === "RED" ? "CRITICO" : status === "YELLOW" ? "RISCHIO" : "FORTE"}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* THE BRAND MIRROR STRIKE: Hu-Mind Unique Value Callout */}
                          <div className="bg-[#FAF8F5] border border-brand-stone rounded-2xl p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-clay/5 rounded-full -mr-10 -mt-10 pointer-events-none"></div>
                            <div className="space-y-3">
                              <div className="flex items-center gap-1.5 text-brand-clay">
                                <Flame className="w-4 h-4" />
                                <span className="font-mono text-[9px] uppercase tracking-widest font-bold">PROPOSTA DI DIFFERENZIAZIONE MILITARE</span>
                              </div>
                              <h4 className="font-serif italic font-bold text-lg text-brand-coal leading-snug pl-1.5 border-l-2 border-brand-clay">
                                Se Hu-Mind entrasse in questa conversazione oggi, dove potrebbe fornire valore unico?
                              </h4>
                              
                              <p className="text-xs text-brand-coal leading-relaxed whitespace-pre-wrap font-sans bg-brand-cream border border-brand-stone/45 rounded-xl p-4 mt-2">
                                {selectedIntel.huMindUniqueValue}
                              </p>
                              
                              <p className="text-[10px] text-[#2E3532] italic text-right mt-1 font-mono">
                                — Hu-Mind Strategy & Narrative Director
                              </p>
                            </div>
                          </div>

                          {/* Active Detailed Report tab info */}
                          <div className="bg-brand-cream border border-brand-stone rounded-2xl p-6 space-y-5 shadow-xs">
                            <div className="border-b border-brand-stone pb-3.5">
                              <div className="flex justify-between items-center">
                                <h4 className="font-serif text-base font-bold text-brand-coal flex items-center gap-2">
                                  <span>📌 Analysis Details:</span>
                                  <span className="italic underline underline-offset-4 decoration-brand-clay decoration-1">
                                    {
                                      intelReportTab === "competitorScorecard" ? "Scorecard Competitori" :
                                      intelReportTab === "communityInsightsReport" ? "Sentiment Comunità" :
                                      intelReportTab === "featureGapAnalysis" ? "Feature Gap Matrix" :
                                      intelReportTab === "positioningAnalysis" ? "Analisi di Posizionamento" :
                                      intelReportTab === "userComplaintAnalysis" ? "Analisi del Reclamo Comuni" :
                                      intelReportTab === "churnAnalysis" ? "Analisi di Abbandono (Churn)" :
                                      intelReportTab === "emotionalLanguageAnalysis" ? "Analisi del Linguaggio Emotivo" :
                                      "Lessico dei Clienti & Jargon"
                                    }
                                  </span>
                                </h4>
                                <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold">
                                  EVIDENCE TABLE
                                </span>
                              </div>
                            </div>

                            {/* Verification Data Loop inside Report Tab */}
                            <div className="space-y-4">
                              {(() => {
                                const activeReportItems = selectedIntel[intelReportTab as keyof CompetitorCommunityIntelligence] as TrafficLightItem[];
                                if (!Array.isArray(activeReportItems) || activeReportItems.length === 0) {
                                  return (
                                    <div className="text-center py-8 bg-brand-sand/15 border border-dashed border-brand-stone/70 rounded-xl space-y-2">
                                      <p className="text-xs font-mono text-brand-moss font-bold uppercase">Nessuna evidenza rilevabile in quest'area.</p>
                                      <p className="text-[10px] text-brand-moss">Il modello non ha identificato indicatori pesanti per questa categoria.</p>
                                    </div>
                                  );
                                }

                                return activeReportItems.map((item, idx) => (
                                  <div key={idx} className="border border-brand-stone overflow-hidden rounded-xl bg-brand-cream/60">
                                    {/* Item table metadata */}
                                    <div className="bg-brand-sand px-4.5 py-3 border-b border-brand-stone flex justify-between items-center flex-wrap gap-2">
                                      <span className="font-mono text-[10px] font-bold text-brand-coal uppercase">Thematic Area: {item.area}</span>
                                      
                                      <div className="flex items-center gap-2">
                                        <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest font-semibold">Stratega Sentiment:</span>
                                        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded uppercase ${
                                          item.status === "RED" ? "bg-red-100 text-red-800" :
                                          item.status === "YELLOW" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                                        }`}>
                                          {item.status === "RED" ? "● CRITICISMO ROSSO" : item.status === "YELLOW" ? "▲ VULNERABILITÀ GIALLA" : "■ FORZA VERDE"}
                                        </span>
                                      </div>
                                    </div>

                                    {/* Body observations */}
                                    <div className="p-4 space-y-3.5">
                                      <div className="space-y-1">
                                        <span className="text-[9px] font-mono text-brand-moss font-bold uppercase block tracking-wider">Osservazioni e Contesto Operativo:</span>
                                        <p className="text-xs text-brand-coal leading-relaxed">{item.observations}</p>
                                      </div>

                                      {/* Verbatim Quote evidence with strict requirement */}
                                      {item.userVerbatimEvidence && (
                                        <div className="bg-brand-sand/55 border-l-2 border-brand-clay p-4 rounded-r-xl space-y-1.5">
                                          <span className="text-[9px] font-mono text-brand-clay font-bold uppercase block tracking-widest">PROVA VERBATIM (Testo reale degli utenti):</span>
                                          <blockquote className="text-xs font-mono text-brand-coal italic leading-relaxed whitespace-pre-line">
                                            "{item.userVerbatimEvidence}"
                                          </blockquote>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ));
                              })()}
                            </div>
                          </div>

                        </div>
                      ) : (
                        <div className="text-center py-16 bg-brand-cream border border-brand-stone rounded-2xl space-y-4">
                          <p className="text-sm font-mono text-brand-moss font-bold uppercase">Nessun dossier d'intelligence attivo.</p>
                          <p className="text-xs text-brand-moss max-w-md mx-auto leading-relaxed">
                            Inserisci dei dati di recensioni grezze o seleziona un preset a sinistra per sbloccare il pannello d'intelligence.
                          </p>
                        </div>
                      )}

                    </div>

                  </div>
                ) : (
                  /* TREND TELEMETRY RADAR VIEW - Loops over trend history tracking */
                  <div className="space-y-6 max-w-5xl mx-auto">
                    
                    <div className="bg-brand-sand/40 border border-brand-stone rounded-2xl p-6 space-y-4">
                      <div className="flex justify-between items-center border-b border-brand-stone pb-3">
                        <div>
                          <h3 className="font-serif text-lg font-bold text-brand-coal flex items-center gap-2">
                            <Activity className="w-5 h-5 text-brand-clay" />
                            Trend Radar: Telemetria dei Cambiamenti Emergenti
                          </h3>
                          <p className="text-xs text-brand-moss">
                            Sottoprodotti rilevati automaticamente dai dossier d'intelligence. Traccia i mutamenti cognitivi dei competitor sul mercato.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            if (confirm("Reset del database dei trend storici?")) {
                              setIntelTrends([]);
                              localStorage.removeItem("humind_intel_trends");
                            }
                          }}
                          className="text-[10px] font-mono text-brand-clay hover:underline uppercase font-bold"
                        >
                          Svuota Segnali
                        </button>
                      </div>

                      {intelTrends.length === 0 ? (
                        <div className="text-center py-12 bg-white/40 border border-dashed border-brand-stone/60 rounded-xl space-y-2">
                          <p className="text-xs font-mono text-brand-moss uppercase font-bold">Nessun trend memorizzato nel Radar.</p>
                          <p className="text-[10px] text-brand-moss">Un trend emerge automaticamente quando distilli dei feedback e rilevi indicatori rossi.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {intelTrends.map((trend) => (
                            <div key={trend.id} className="bg-brand-cream border border-brand-stone hover:border-brand-stone/90 rounded-2xl p-5 space-y-4 relative overflow-hidden flex flex-col justify-between">
                              <div className="space-y-2.5">
                                <div className="flex justify-between items-start gap-3">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                                    trend.category === "unmet_need" ? "bg-red-100 text-red-800" :
                                    trend.category === "competitor_weakness" ? "bg-amber-100 text-amber-800" :
                                    "bg-emerald-100 text-emerald-800"
                                  }`}>
                                    {trend.category === "unmet_need" ? "BISOGNO INSODDISFATTO" : "VULNERABILITÀ COMPETITOR"}
                                  </span>
                                  <span className={`w-2.5 h-2.5 rounded-full ${
                                    trend.sentimentIndicator === "RED" ? "bg-red-500 animate-pulse" : "bg-amber-400"
                                  }`}></span>
                                </div>

                                <h4 className="font-serif font-bold text-base text-brand-coal leading-snug">{trend.title}</h4>
                                <p className="text-xs text-brand-coal leading-relaxed">{trend.description}</p>
                              </div>

                              <div className="space-y-2.5 pt-3.5 border-t border-brand-stone/40 mt-3">
                                <span className="text-[9px] font-mono text-brand-clay font-bold tracking-wider uppercase block">EVIdenze verbali rilevate:</span>
                                <div className="space-y-1.5">
                                  {trend.evidenceQuotes.map((quote, qId) => (
                                    <p key={qId} className="text-[11px] font-mono text-[#2E3532] italic bg-brand-sand/50 px-3 py-2 rounded border-l border-brand-stone leading-relaxed">
                                      "{quote}"
                                    </p>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Operational takeaway of changes over time */}
                    <div className="bg-brand-cream border border-brand-stone rounded-2xl p-5 text-center max-w-2xl mx-auto space-y-2">
                      <span className="font-mono text-[9px] text-brand-clay uppercase tracking-widest font-bold block">PRESIDIO PERMANENTE HU-MIND</span>
                      <p className="text-xs text-brand-coal leading-relaxed">
                        I segnali d'allarme e i sentiment critici (RED) vengono distillati per dare armi alla tua <span className="italic font-semibold">Proposta di Posizionamento Strategico</span>, assicurando che la comunicazione di Hu-Mind eviti sempre i banali cliché del coaching moderno.
                      </p>
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* PAIN RADAR MODULE */}
            {activeWorkspaceTab === "pain_radar" && (
              <PainRadarView
                painVault={painVault}
                selectedPainReportId={selectedPainReportId}
                selectedPainReport={selectedPainReport}
                setSelectedPainReportId={setSelectedPainReportId}
                setPainVault={setPainVault}
                painDatasetName={painDatasetName}
                setPainDatasetName={setPainDatasetName}
                painRawText={painRawText}
                setPainRawText={setPainRawText}
                isGeneratingPainRadar={isGeneratingPainRadar}
                setIsGeneratingPainRadar={setIsGeneratingPainRadar}
                painActivePanelTab={painActivePanelTab}
                setPainActivePanelTab={setPainActivePanelTab}
              />
            )}

            {/* NARRATIVE DIRECTOR MODULE */}
            {activeWorkspaceTab === "narrative_director" && (
              <NarrativeDirectorView />
            )}

            {/* CAMPAIGN DIRECTOR MODULE */}
            {activeWorkspaceTab === "campaign_director" && (
              <CampaignDirectorView />
            )}

            {/* CONTENT FACTORY MODULE */}
            {activeWorkspaceTab === "content_factory" && (
              <ContentFactoryView />
            )}

            {/* PUBLISHING OS MODULE */}
            {activeWorkspaceTab === "publishing_os" && (
              <PublishingOSView
                onNavigateToFactory={(campaignId, day, platformAssetId) => {
                  localStorage.setItem("humind_factory_campaign_id", campaignId);
                  localStorage.setItem("humind_factory_day_num", day.toString());
                  localStorage.setItem("humind_factory_asset_id", platformAssetId);
                  setActiveWorkspaceTab("content_factory");
                }}
              />
            )}

            {/* LEARNING LOOP MODULE */}
            {activeWorkspaceTab === "learning_loop" && (
              <LearningLoopView />
            )}

            {/* UNIFIED VAULT SYSTEM MODULE */}
            {activeWorkspaceTab === "vault_system" && (

              <UnifiedVaultView />
            )}

            {/* 3. FOUNDER LAUNCH MODE */}
            {activeWorkspaceTab === "launch" && (
              <div className="max-w-6xl mx-auto space-y-6 animate-fade font-sans">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Target className="w-5 h-5 text-brand-clay" />
                      Founder Launch Mode: Seeding Campaign
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Configura e ordina una campagna speciale di invio per i possessori della nostra lista Founders VIP.
                    </p>
                  </div>
                </div>

                {/* Optional input prompt indicator and action */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end bg-brand-sand/55 border border-brand-stone p-5 rounded-2xl">
                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-brand-coal font-bold block">
                      Argomento / Focus Speciale del Lancio
                    </label>
                    <input
                      type="text"
                      value={launchTopic}
                      onChange={(e) => setLaunchTopic(e.target.value)}
                      placeholder="Es: Il lancio ristretto per i primi 100 sognatori (Founder list)"
                      className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-brand-moss/40"
                    />
                  </div>
                  <div className="md:col-span-1">
                    <button
                      onClick={fetchFounderLaunch}
                      disabled={isGeneratingLaunch}
                      className="w-full inline-flex justify-center items-center gap-2 bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest py-3 rounded-xl transition-all shadow-sm"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingLaunch ? "animate-spin" : ""}`} />
                      <span>{isGeneratingLaunch ? "Generando..." : "Lancia Campagna"}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Strategy details column */}
                  <div className="md:col-span-5 bg-brand-cream border border-brand-stone rounded-xl p-5 space-y-4">
                    <div className="border-b border-brand-stone pb-2">
                      <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-bold">Launch Timing & Sequence</span>
                      <h3 className="font-serif text-lg text-brand-coal mt-1">Timeline di Rilascio</h3>
                    </div>
                    <div className="space-y-4 pt-1">
                      <div className="space-y-1 text-xs">
                        <strong className="text-brand-clay block font-mono">FASE 1: Pre-Seeding (Giorno -7)</strong>
                        <p className="text-brand-moss opacity-90 leading-relaxed font-sans">{launchModeData.timingAndSequence?.preSeeding || "Post di attesa confidenziale"}</p>
                      </div>
                      <div className="space-y-1 text-xs border-t border-brand-stone/30 pt-3">
                        <strong className="text-emerald-700 block font-mono">FASE 2: Opening Day (Giorno 0)</strong>
                        <p className="text-brand-moss opacity-90 leading-relaxed font-sans">{launchModeData.timingAndSequence?.openingDay || "Accesso esclusivo founder"}</p>
                      </div>
                      <div className="space-y-1 text-xs border-t border-brand-stone/30 pt-3">
                        <strong className="text-brand-coal block font-mono">FASE 3: Follow Up (Giorno +3)</strong>
                        <p className="text-brand-moss opacity-90 leading-relaxed font-sans">{launchModeData.timingAndSequence?.followUp || "Raccolta feedback e perfezionamento"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Message templates drafts */}
                  <div className="md:col-span-7 space-y-4">
                    {/* Exclusive email draft */}
                    <div className="bg-brand-sand/50 border border-brand-stone rounded-xl p-5 space-y-3.5">
                      <div className="flex justify-between items-center border-b border-brand-stone pb-2 mb-1.5">
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-widest font-black">Email VIP Founders Draft</span>
                        <span className="text-[10px] font-mono bg-brand-clay text-brand-cream px-2 py-0.5 rounded font-semibold uppercase">Confidenziale</span>
                      </div>
                      <p className="text-xs text-brand-coal leading-relaxed whitespace-pre-wrap font-sans">
                        {launchModeData.exlusiveEmailDraft}
                      </p>
                    </div>

                    {/* Telegram broadcast post */}
                    <div className="bg-brand-sand/50 border border-brand-stone rounded-xl p-5 space-y-3.5">
                      <div className="flex justify-between items-center border-b border-brand-stone pb-2 mb-1.5">
                        <span className="text-[10px] font-mono text-brand-moss uppercase tracking-widest font-black">Post Telegram Founders Channel</span>
                      </div>
                      <p className="text-xs text-brand-coal leading-relaxed italic whitespace-pre-wrap font-sans">
                        {launchModeData.telegramGroupBlast}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. PRICING ARCHITECT */}
            {activeWorkspaceTab === "pricing" && (
              <div className="max-w-6xl mx-auto space-y-6 animate-fade">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Coins className="w-5 h-5 text-brand-clay" />
                      Pricing Strategist & Packs
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Definisci i livelli di abbonamento calcolati col valore percepito, allineati col posizionamento privo di hype.
                    </p>
                  </div>
                  <button
                    onClick={fetchPricingStrategy}
                    disabled={isGeneratingPricing}
                    className="shrink-0 inline-flex items-center gap-2 bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingPricing ? "animate-spin" : ""}`} />
                    <span>{isGeneratingPricing ? "Ricalcolando Tiers..." : "Ricalcola Architetture"}</span>
                  </button>
                </div>

                {/* Rendering of Tier Packs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {pricingStrategy.recommendedTiers?.map((tier, i) => (
                    <div key={i} className={`border rounded-2xl p-6 space-y-5 transition-all flex flex-col justify-between ${
                      tier.name.toLowerCase().includes("circle") 
                        ? "bg-brand-sand/80 border-2 border-brand-clay shadow-sm"
                        : "bg-brand-cream border-brand-stone"
                    }`}>
                      <div className="space-y-4">
                        <div className="border-b border-brand-stone/50 pb-3 flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-mono text-brand-clay uppercase tracking-wider font-bold">Abbonamento</span>
                            <h3 className="font-serif text-base font-bold text-brand-coal min-h-[36px]">{tier.name}</h3>
                          </div>
                          <span className="font-serif text-lg font-black text-brand-coal shrink-0 font-display">{tier.targetPrice}</span>
                        </div>
                        <ul className="space-y-2 text-xs text-brand-moss pl-1.5 list-disc">
                          {tier.featuresIncluded?.map((feat, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-4 border-t border-brand-stone/40">
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider block font-bold mb-1">Motivazione Psicologica:</span>
                        <p className="text-[11px] text-brand-coal leading-snug italic font-sans">
                          "{tier.psychologicalJustification}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Conversion Optimizations & Framing Ethics */}
                <div className="bg-brand-sand/20 border border-brand-stone rounded-2xl p-6 space-y-4">
                  <h3 className="font-serif text-base font-semibold text-brand-coal">Strategie Cognitive di Framing su Hu-Mind</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pricingStrategy.psychologicalTactics?.map((tactic, i) => (
                      <div key={i} className="bg-brand-cream border border-brand-stone/40 p-4 rounded-xl space-y-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-clay">💡 {tactic.tactic}</h4>
                        <p className="text-xs text-brand-coal leading-relaxed whitespace-pre-wrap font-sans">
                          {tactic.implementationGuide}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 5. FOUNDER COUNCIL BOARD */}
            {activeWorkspaceTab === "council" && (
              <div className="max-w-6xl mx-auto space-y-6 animate-fade">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-stone/60 pb-4">
                  <div>
                    <h2 className="text-xl font-serif text-brand-coal font-medium flex items-center gap-2">
                      <Shield className="w-5 h-5 text-brand-clay" />
                      Founder Board & Advisory Council Boardroom
                    </h2>
                    <p className="text-xs text-brand-moss mt-0.5">
                      Convocazione virtuale dei saggi accademici per ricevere revisioni etiche e rassicurazioni cliniche sulle nostre funzionalità.
                    </p>
                  </div>
                </div>

                {/* Topic prompt input */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end bg-brand-sand/55 border border-brand-stone p-5 rounded-2xl col-span-1">
                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-brand-coal font-bold block">
                      Inserisci Criticità / Argomento della Riunione
                    </label>
                    <input
                      type="text"
                      value={councilTopic}
                      onChange={(e) => setCouncilTopic(e.target.value)}
                      placeholder="Es: Rassicurazione morale sulla privacy assoluta delle lettere inviate"
                      className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-brand-moss/40"
                    />
                  </div>
                  <div className="md:col-span-1">
                    <button
                      onClick={fetchFounderCouncil}
                      disabled={isGeneratingCouncil}
                      className="w-full inline-flex justify-center items-center gap-2 bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-45 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest py-3 rounded-xl transition-all shadow-sm"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingCouncil ? "animate-spin" : ""}`} />
                      <span>{isGeneratingCouncil ? "Convocando..." : "Convoca Riunione"}</span>
                    </button>
                  </div>
                </div>

                {/* Output visual Board members responses */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Prof. Sergio Rossi */}
                  <div className="bg-brand-cream border border-brand-stone hover:border-brand-clay/55 p-5 rounded-2xl space-y-4 shadow-xs">
                    <div className="flex items-center gap-3 border-b border-brand-stone/40 pb-3">
                      <div className="w-10 h-10 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-brand-clay font-bold text-sm">SR</div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-display font-bold text-brand-coal">Prof. Sergio Rossi</h4>
                        <span className="text-[10px] font-mono text-brand-moss">Psicologo Clinico Narratologo</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest block font-black text-brand-clay">Valutazione Morale & Rassicurazione</span>
                      <p className="text-xs text-brand-coal leading-relaxed italic font-sans">
                        "{councilMeeting.rossiAdvisoryResponse || "Siamo pronti ad analizzare l'integrità del posizionamento..."}"
                      </p>
                    </div>
                  </div>

                  {/* Dr. Claudia Bianchi */}
                  <div className="bg-brand-cream border border-brand-stone hover:border-brand-clay/55 p-5 rounded-2xl space-y-4 shadow-xs">
                    <div className="flex items-center gap-3 border-b border-brand-stone/40 pb-3">
                      <div className="w-10 h-10 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-brand-clay font-bold text-sm">CB</div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-display font-bold text-brand-coal">Dr. Claudia Bianchi</h4>
                        <span className="text-[10px] font-mono text-brand-moss">Sociologa dei Media e Attenzione</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest block font-black text-brand-clay">Valutazione Morale & Rassicurazione</span>
                      <p className="text-xs text-brand-coal leading-relaxed italic font-sans">
                        "{councilMeeting.bianchiAdvisoryResponse || "Un posizionamento privo di sovraccarico cognitivo è la chiave..."}"
                      </p>
                    </div>
                  </div>

                  {/* Elena Gatti */}
                  <div className="bg-brand-cream border border-brand-stone hover:border-brand-clay/55 p-5 rounded-2xl space-y-4 shadow-xs">
                    <div className="flex items-center gap-3 border-b border-brand-stone/40 pb-3">
                      <div className="w-10 h-10 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-brand-clay font-bold text-sm">EG</div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-display font-bold text-brand-coal">Elena Gatti</h4>
                        <span className="text-[10px] font-mono text-brand-moss">Portavoce Lista Founder</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest block font-black text-brand-clay">Valutazione Morale & Rassicurazione</span>
                      <p className="text-xs text-brand-coal leading-relaxed italic font-sans">
                        "{councilMeeting.gattiAdvisoryResponse || "Gli utenti cercano un porto sicuro in tempesta, non un assistente logorroico..."}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Final Resolutions block */}
                <div className="bg-[#ECFAF3] border border-brand-stone rounded-2xl p-6 space-y-3.5">
                  <h3 className="font-serif text-base font-semibold text-brand-moss">Risoluzioni Ufficiali del Consiglio della Fondazione</h3>
                  <p className="text-xs text-brand-moss opacity-90 leading-relaxed max-w-4xl font-mono">
                    Il Consiglio consiglia le seguenti azioni deliberative per non intaccare l'esperienza lenta e profonda di Hu-Mind:
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {councilMeeting.boardResolutionsApproved?.map((act, i) => (
                      <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2">
                        <span className="text-brand-moss font-semibold text-sm">✔</span>
                        <span className="font-sans text-xs">{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

          </div>
        )}
      </main>

    </div>
  );
}
