import React, { useState, useEffect } from "react";
import { 
  CheckCircle, Shield, AlertTriangle, Play, FileText, Mail, Layers, 
  MessageSquare, Eye, Layout, Plus, Trash2, CheckCircle2, 
  ExternalLink, ListFilter, ArrowRight, ShieldCheck, Sparkles, RefreshCw
} from "lucide-react";
import { VaultItem, CampaignDirectorReport, CampaignCalendarDay, ContentFactoryAsset, PublishingQueueItem } from "../types";

// FALLBACK CAMPAIGN IN CASE CALENDAR HISTORY IS EMPTY
const DEFAULT_CAMPAIGN: CampaignDirectorReport = {
  id: "camp-default",
  timestamp: new Date().toISOString(),
  campaignName: "Assedio d'Autunno: La Rivelazione delle False Connessioni",
  campaignThesis: "Mentre l'industria del self-care automatizza la consolazione con chatbot condiscendenti e serie infinite di streak, Hu-Mind ristabilisce il primato del silenzio ostinato e della svestizione linguistica per sconfiggere la nostra ipocrisia tecnologica quotidiana.",
  campaignGoal: "Generare attrito cognitivo nei professionisti digitali iper-sfruttati per indurli a abbandonare diari dozzinali e confrontarsi con l'asincronismo oracolare di Hu-Mind.",
  calendar: [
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
    }
  ]
};

// Maps technical calendar platform strings (e.g. "LinkedIn") to Content Factory platform asset dropdown IDs (e.g. "LinkedIn Post")
const PLATFORM_MAP: Record<string, string> = {
  "LinkedIn": "LinkedIn Post",
  "Newsletter": "Newsletter",
  "Substack": "Newsletter",
  "Twitter": "Threads Post",
  "Instagram": "Instagram Post",
  "TikTok": "TikTok Reel",
  "Threads": "Threads Post",
  "App Push": "Threads Post"
};

interface PublishingOSViewProps {
  onNavigateToFactory?: (campaignId: string, day: number, platformAssetId: string) => void;
}

export default function PublishingOSView({ onNavigateToFactory }: PublishingOSViewProps) {
  // campaigns list from localStorage
  const [campaigns] = useState<CampaignDirectorReport[]>(() => {
    const saved = localStorage.getItem("humind_campaign_reports");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [DEFAULT_CAMPAIGN];
  });

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(campaigns[0]?.id || "camp-default");

  // Publishing Queue state
  const [queue, setQueue] = useState<PublishingQueueItem[]>(() => {
    const saved = localStorage.getItem("humind_publishing_queue");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // Stored generated assets dictionary
  const [factoryLibrary, setFactoryLibrary] = useState<Record<string, ContentFactoryAsset>>(() => {
    const saved = localStorage.getItem("humind_factory_library");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {};
  });

  // Track layout filters (Draft, Ready, Published, Archived, All)
  const [activeTrackFilter, setActiveTrackFilter] = useState<"All" | "Draft" | "Ready" | "Published" | "Archived">("All");
  
  // Extra filter parameters
  const [priorityFilter, setPriorityFilter] = useState<"All" | "High" | "Medium" | "Low">("All");
  const [approvalFilter, setApprovalFilter] = useState<"All" | "Needs Review" | "Approved" | "Rejected">("All");

  // Manual Item Form states
  const [isAddingManual, setIsAddingManual] = useState(false);
  const [formDay, setFormDay] = useState(1);
  const [formPlatform, setFormPlatform] = useState("LinkedIn Post");
  const [formFormat, setFormFormat] = useState("Post Autoriale");
  const [formPriority, setFormPriority] = useState<"High" | "Medium" | "Low">("Medium");

  // Preview target asset modal or drawer
  const [previewItem, setPreviewItem] = useState<PublishingQueueItem | null>(null);

  // Sync state changes back to LocalStorage
  useEffect(() => {
    localStorage.setItem("humind_publishing_queue", JSON.stringify(queue));
  }, [queue]);

  const activeCampaign = campaigns.find(c => c.id === selectedCampaignId) || campaigns[0] || DEFAULT_CAMPAIGN;

  // Import calendar days from active campaign to populate queue automatically
  const handleImportCalendar = () => {
    if (!activeCampaign || !activeCampaign.calendar) return;

    // Filter out existing ones to prevent key clash duplicate
    const existingKeys = new Set(queue.map(q => `${q.campaignId}-${q.day}-${q.platform}`));

    const importedItems: PublishingQueueItem[] = [];

    activeCampaign.calendar.forEach(calDay => {
      // Map platform text to asset type
      const targetPlatformAssetId = PLATFORM_MAP[calDay.platform] || "LinkedIn Post";
      const key = `${activeCampaign.id}-${calDay.day}-${targetPlatformAssetId}`;

      // If already exists, ignore
      if (existingKeys.has(key)) return;

      // Check if an asset is already built in Content Factory
      const hasAsset = !!factoryLibrary[key];

      const newItem: PublishingQueueItem = {
        id: `pub-${activeCampaign.id}-${calDay.day}-${targetPlatformAssetId}`,
        campaignId: activeCampaign.id,
        campaignName: activeCampaign.campaignName,
        day: calDay.day,
        platform: targetPlatformAssetId,
        format: calDay.format,
        priority: calDay.day <= 3 ? "High" : "Medium", // High priority for initial days
        approvalStatus: hasAsset ? "Approved" : "Needs Review",
        publicationStatus: hasAsset ? "Ready" : "Draft",
        checklist: {
          antiSlop: hasAsset, // Standard pre-check if generated
          antiCoach: hasAsset,
          antiMindfulness: hasAsset,
          antiCorporate: hasAsset
        }
      };

      importedItems.push(newItem);
    });

    if (importedItems.length > 0) {
      setQueue(prev => [...prev, ...importedItems]);
    }
  };

  // Add individual manual publication item
  const handleAddManualItem = (e: React.FormEvent) => {
    e.preventDefault();

    const key = `${selectedCampaignId}-${formDay}-${formPlatform}`;
    const hasAsset = !!factoryLibrary[key];

    const newItem: PublishingQueueItem = {
      id: `pub-manual-${Date.now()}`,
      campaignId: selectedCampaignId,
      campaignName: activeCampaign.campaignName,
      day: formDay,
      platform: formPlatform,
      format: formFormat,
      priority: formPriority,
      approvalStatus: "Needs Review",
      publicationStatus: hasAsset ? "Ready" : "Draft",
      checklist: {
        antiSlop: false,
        antiCoach: false,
        antiMindfulness: false,
        antiCorporate: false
      }
    };

    setQueue(prev => [...prev, newItem]);
    setIsAddingManual(false);
  };

  // Toggle specific quality checks inside the list or drawer
  const toggleChecklist = (itemId: string, checkName: "antiSlop" | "antiCoach" | "antiMindfulness" | "antiCorporate") => {
    setQueue(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          checklist: {
            ...item.checklist,
            [checkName]: !item.checklist[checkName]
          }
        };
      }
      return item;
    }));
  };

  // Update Item Property
  const updateItemStatus = (itemId: string, status: "Draft" | "Ready" | "Published" | "Archived") => {
    setQueue(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, publicationStatus: status };
      }
      return item;
    }));
  };

  const updateItemApproval = (itemId: string, approval: "Needs Review" | "Approved" | "Rejected") => {
    setQueue(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, approvalStatus: approval };
      }
      return item;
    }));
  };

  const updateItemPriority = (itemId: string, priority: "High" | "Medium" | "Low") => {
    setQueue(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, priority };
      }
      return item;
    }));
  };

  const handleDeleteItem = (itemId: string) => {
    setQueue(prev => prev.filter(item => item.id !== itemId));
    if (previewItem?.id === itemId) {
      setPreviewItem(null);
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Sei sicuro di voler svuotare interamente la coda di pubblicazione?")) {
      setQueue([]);
      setPreviewItem(null);
    }
  };

  // Filter Queue list
  const filteredQueue = queue.filter(item => {
    // Campaign filter (only items belonging to currently selected campaign)
    if (item.campaignId !== selectedCampaignId) return false;

    // Track Filter
    if (activeTrackFilter !== "All" && item.publicationStatus !== activeTrackFilter) return false;

    // Priority filter
    if (priorityFilter !== "All" && item.priority !== priorityFilter) return false;

    // Approval filter
    if (approvalFilter !== "All" && item.approvalStatus !== approvalFilter) return false;

    return true;
  });

  // Calculate stats for campaign
  const campaignQueue = queue.filter(item => item.campaignId === selectedCampaignId);
  const totalCount = campaignQueue.length;
  const draftCount = campaignQueue.filter(q => q.publicationStatus === "Draft").length;
  const readyCount = campaignQueue.filter(q => q.publicationStatus === "Ready").length;
  const publishedCount = campaignQueue.filter(q => q.publicationStatus === "Published").length;
  const archivedCount = campaignQueue.filter(q => q.publicationStatus === "Archived").length;

  // Track missing assets count (where asset in library doesn't match key)
  const linkedAssetsCount = campaignQueue.filter(item => {
    const key = `${item.campaignId}-${item.day}-${item.platform}`;
    return !!factoryLibrary[key];
  }).length;
  
  const missingCount = totalCount - linkedAssetsCount;

  // Retrieve stored asset contents
  const getAssetContent = (item: PublishingQueueItem): { previewTitle: string; displayBody: string } | null => {
    const key = `${item.campaignId}-${item.day}-${item.platform}`;
    const asset = factoryLibrary[key];
    if (!asset) return null;

    if (item.platform === "LinkedIn Post" && asset.linkedInPost) {
      return { previewTitle: "LinkedIn Post Autoriale", displayBody: asset.linkedInPost };
    }
    if (item.platform === "Threads Post" && asset.threadsPost) {
      return { previewTitle: "Threads Post Friction", displayBody: asset.threadsPost };
    }
    if (item.platform === "Newsletter" && asset.newsletter) {
      return { 
        previewTitle: `Newsletter: ${asset.newsletter.subject}`, 
        displayBody: asset.newsletter.body 
      };
    }
    if (item.platform === "Instagram Post" && asset.instagramPost) {
      return { 
        previewTitle: "Instagram Post Manifesto", 
        displayBody: `Composizione visiva:\n${asset.instagramPost.imageDescription}\n\nDidascalia:\n${asset.instagramPost.imageCaption}\n\nTags: ${asset.instagramPost.tags.join(", ")}` 
      };
    }
    if (item.platform === "Instagram Carousel" && asset.instagramCarousel) {
      return { 
        previewTitle: "Instagram Slide Carousel (Slides)", 
        displayBody: asset.instagramCarousel.slides.map(s => `[Slide ${s.slideNumber}]\nTesto: ${s.text}\nLayout: ${s.layoutPrompt}`).join("\n\n") 
      };
    }
    if (item.platform === "TikTok Reel" && asset.tiktokScript) {
      return { 
        previewTitle: "TikTok Reel Script", 
        displayBody: `GANCIO (Hook):\n${asset.tiktokScript.hook}\n\nCOPIANO (Body):\n${asset.tiktokScript.body}\n\nESTETICA (Visual):\n${asset.tiktokScript.visualInstructions}\n\nINTEGRITÀ (CTA):\n${asset.tiktokScript.cta}` 
      };
    }
    if (item.platform === "Landing Copy" && asset.landingCopy) {
      return { 
        previewTitle: "Landing Wireframe Copy", 
        displayBody: `HEADLINE: ${asset.landingCopy.headline}\n\nSUBHEADLINE:\n${asset.landingCopy.subheadline}\n\nHERO COPY:\n${asset.landingCopy.heroSection}\n\nPREZZO CHIAVE:\n${asset.landingCopy.pricingHighlight}` 
      };
    }

    return { previewTitle: "Contenuto Personalizzato", displayBody: "Nessun testo generato salvato." };
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans text-left" id="publishing-os-root">
      
      {/* Jumbotron Header */}
      <div className="bg-brand-coal text-brand-cream border-2 border-brand-clay rounded-2xl p-6 sm:p-8 space-y-4 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-85 h-85 bg-brand-clay/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-45 h-45 bg-brand-moss/5 rounded-full blur-2xl"></div>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono bg-brand-moss text-brand-cream px-2.5 py-1 rounded font-black uppercase tracking-widest inline-flex items-center gap-1.5 animate-pulse">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-sand" />
              PUBLISHING OS INTERACTIVE
            </span>
            <h1 className="text-3xl font-serif font-bold text-brand-cream mt-2 tracking-tight">
              Publishing OS: Executing Content
            </h1>
            <p className="text-sm text-brand-sand/85 font-sans leading-relaxed max-w-2xl">
              Trasforma il copywriting pianificato in vera esecuzione. Monitora la coda dei canali, effettua revisioni di rigore letterario e traccia l'avanzamento dei tuoi lanci senza cadere in inutili cliché commerciali.
            </p>
          </div>
        </div>
      </div>

      {/* CORE CAMPAIGN DROPDOWN & ACCELERATED ACTION CONTROLS */}
      <div className="bg-brand-cream border border-brand-stone/40 p-5 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div className="space-y-1">
          <label className="text-[10px] font-mono text-brand-stone uppercase block font-bold tracking-wider">Campagna Sottoposta a Controllo</label>
          <select
            value={selectedCampaignId}
            onChange={e => {
              setSelectedCampaignId(e.target.value);
              setActiveTrackFilter("All");
              setPreviewItem(null);
            }}
            className="text-xs font-sans p-2 bg-brand-stone/5 border border-brand-stone/30 rounded-lg text-brand-coal font-bold focus:outline-none focus:ring-1 focus:ring-brand-clay cursor-pointer max-w-md"
          >
            {campaigns.map(c => (
              <option key={c.id} value={c.id}>{c.campaignName}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleImportCalendar}
            className="px-4 py-2 bg-brand-coal hover:bg-brand-coal/90 text-brand-cream font-mono text-[10px] uppercase font-bold rounded-lg tracking-wider border border-brand-stone/40 flex items-center gap-2 transition-all cursor-pointer"
            title="Importa automaticamente tutti i giorni definiti nel piano della Campagna"
          >
            <RefreshCw className="w-3.5 h-3.5 text-brand-sand" />
            Importa Piano Campagna
          </button>

          <button
            onClick={() => setIsAddingManual(true)}
            className="px-4 py-2 bg-brand-cream hover:bg-brand-stone/10 text-brand-coal font-mono text-[10px] uppercase font-black rounded-lg tracking-wider border border-brand-stone/45 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-brand-clay" />
            Aggiungi Manualmente
          </button>

          {queue.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-850 font-mono text-[10px] uppercase font-bold rounded-lg tracking-wider border border-red-200 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-700" />
              Svuota
            </button>
          )}
        </div>
      </div>

      {/* STATS COUNT OVERVIEW PANELS */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        
        <div className="bg-brand-cream border border-brand-stone/30 rounded-lg p-3.5 shadow-xs">
          <span className="text-[9px] font-mono text-brand-stone uppercase block font-bold">In Coda</span>
          <span className="text-2xl font-serif font-black text-brand-coal block mt-1">{totalCount}</span>
        </div>

        <div className="bg-amber-50 border border-amber-300 rounded-lg p-3.5">
          <span className="text-[9px] font-mono text-amber-700 uppercase block font-bold">Bozze (Draft)</span>
          <span className="text-2xl font-serif font-black text-amber-900 block mt-1">{draftCount}</span>
        </div>

        <div className="bg-emerald-55/15 border border-emerald-300 rounded-lg p-3.5">
          <span className="text-[9px] font-mono text-emerald-800 uppercase block font-bold">Pronto (Ready)</span>
          <span className="text-2xl font-serif font-black text-emerald-950 block mt-1">{readyCount}</span>
        </div>

        <div className="bg-brand-coal text-brand-cream rounded-lg p-3.5">
          <span className="text-[9px] font-mono text-brand-clay uppercase block font-black">Pubblicati</span>
          <span className="text-2xl font-serif font-black text-brand-cream block mt-1">{publishedCount}</span>
        </div>

        <div className="bg-brand-stone/15 rounded-lg p-3.5">
          <span className="text-[9px] font-mono text-brand-stone uppercase block font-semibold">Archiviati</span>
          <span className="text-2xl font-serif font-bold text-brand-coal block mt-1">{archivedCount}</span>
        </div>

        <div className={`rounded-lg p-3.5 border ${missingCount > 0 ? "bg-red-50 border-red-300" : "bg-green-50 border-green-300"}`}>
          <span className={`text-[9px] font-mono uppercase block font-bold ${missingCount > 0 ? "text-red-700" : "text-green-700"}`}>Asset Mancanti</span>
          <span className={`text-2xl font-serif font-black block mt-1 ${missingCount > 0 ? "text-red-900 animate-pulse" : "text-green-900"}`}>
            {missingCount} / {totalCount}
          </span>
        </div>

      </div>

      {/* CORE WORKSPACE GRID PANEL (LEFT: Platform Queue, RIGHT: Premium Interactive Checkers & Asset Viewer) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: THE QUEUE MANAGER (SPAN 7) */}
        <div className="lg:col-span-7 space-y-6">

          {/* ADD MANUAL DIALOG COMPONENT */}
          {isAddingManual && (
            <div className="bg-brand-cream border-2 border-brand-stone rounded-xl p-5 shadow-sm space-y-4 animate-fade">
              <div className="flex justify-between items-center border-b border-brand-stone/20 pb-2">
                <span className="font-serif text-sm font-bold text-brand-coal">Aggiungi Asset Manuale alla Coda</span>
                <button onClick={() => setIsAddingManual(false)} className="text-brand-stone hover:text-brand-coal font-mono text-xs">Annulla</button>
              </div>

              <form onSubmit={handleAddManualItem} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-brand-stone uppercase font-bold">Giorno del Calendario (1-30)</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={formDay}
                    onChange={e => setFormDay(Number(e.target.value))}
                    className="w-full p-2 bg-brand-stone/5 border border-brand-stone/35 rounded-md text-brand-coal font-bold text-xs"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-brand-stone uppercase font-bold">Canale / Piattaforma</label>
                  <select
                    value={formPlatform}
                    onChange={e => setFormPlatform(e.target.value)}
                    className="w-full p-2 bg-brand-stone/5 border border-brand-stone/35 rounded-md text-brand-coal text-xs"
                  >
                    <option value="LinkedIn Post">LinkedIn Autoriale</option>
                    <option value="Newsletter">Newsletter / Substack</option>
                    <option value="Instagram Carousel">Instagram Carousel</option>
                    <option value="Instagram Post">Instagram Manifesto</option>
                    <option value="Threads Post">Threads Friction</option>
                    <option value="TikTok Reel">TikTok Reel Script</option>
                    <option value="Landing Copy">Landing Wireframe Copy</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-brand-stone uppercase font-bold">Tipologia Formato</label>
                  <input
                    type="text"
                    value={formFormat}
                    onChange={e => setFormFormat(e.target.value)}
                    placeholder="Esempio: Post Autoriale, Lettera, ecc."
                    className="w-full p-2 bg-brand-stone/5 border border-brand-stone/35 rounded-md text-brand-coal text-xs"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-brand-stone uppercase font-bold">Priorità</label>
                  <select
                    value={formPriority}
                    onChange={e => setFormPriority(e.target.value as any)}
                    className="w-full p-2 bg-brand-stone/5 border border-brand-stone/35 rounded-md text-brand-coal text-xs font-bold"
                  >
                    <option value="High">🔴 Alta (High)</option>
                    <option value="Medium">🟡 Media (Medium)</option>
                    <option value="Low">⚪ Bassa (Low)</option>
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-brand-coal hover:bg-brand-coal/90 text-brand-cream text-[10px] font-mono uppercase tracking-wider font-bold rounded-lg cursor-pointer"
                  >
                    Aggiungi alla Coda di Pubblicazione
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* QUEUE FILTERING NAVIGATION BAR */}
          <div className="bg-brand-cream border border-brand-stone/35 rounded-xl p-4 space-y-4">
            
            {/* Main status Track filters */}
            <div className="flex flex-wrap items-center justify-between border-b border-brand-stone/20 pb-3 gap-2">
              <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none select-none">
                {(["All", "Draft", "Ready", "Published", "Archived"] as const).map(track => {
                  const num = track === "All" 
                    ? totalCount 
                    : track === "Draft" ? draftCount
                    : track === "Ready" ? readyCount
                    : track === "Published" ? publishedCount
                    : archivedCount;

                  const isSelected = activeTrackFilter === track;
                  return (
                    <button
                      key={track}
                      onClick={() => {
                        setActiveTrackFilter(track);
                        setPreviewItem(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
                        isSelected 
                          ? "bg-brand-clay text-brand-cream border-brand-clay font-bold shadow-xs" 
                          : "bg-brand-stone/5 border-transparent text-brand-stone hover:bg-brand-stone/10"
                      }`}
                    >
                      {track === "All" ? "Tutto (All)" : track} ({num})
                    </button>
                  );
                })}
              </div>
              <span className="text-[10px] font-mono text-brand-stone uppercase font-bold flex items-center gap-1">
                <ListFilter className="w-3.5 h-3.5" />
                Filtri Attivi
              </span>
            </div>

            {/* Sub filter dropdowns row */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-brand-stone uppercase">Priorità</span>
                <select
                  value={priorityFilter}
                  onChange={e => setPriorityFilter(e.target.value as any)}
                  className="w-full p-1.5 bg-brand-stone/5 border border-brand-stone/20 rounded text-brand-coal text-[11px]"
                >
                  <option value="All">Tutte le Priorità</option>
                  <option value="High">🔴 Alta (High)</option>
                  <option value="Medium">🟡 Media (Medium)</option>
                  <option value="Low">⚪ Bassa (Low)</option>
                </select>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-mono text-brand-stone uppercase">Approvazione</span>
                <select
                  value={approvalFilter}
                  onChange={e => setApprovalFilter(e.target.value as any)}
                  className="w-full p-1.5 bg-brand-stone/5 border border-brand-stone/20 rounded text-brand-coal text-[11px]"
                >
                  <option value="All">Qualsiasi Stato</option>
                  <option value="Needs Review">Needs Review</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

          </div>

          {/* QUEUE LIST CONTAINER */}
          {filteredQueue.length === 0 ? (
            <div className="bg-brand-cream border border-brand-stone/30 border-dashed rounded-xl p-12 text-center space-y-4">
              <span className="text-2xl block">📦</span>
              <div>
                <h4 className="font-serif text-sm font-bold text-brand-coal">Coda Vuota in Questa Tratta</h4>
                <p className="text-xs text-brand-stone max-w-sm mx-auto mt-1 leading-relaxed">
                  Nessun elemento pianificato corrisponde ai filtri impostati. Importa il piano della campagna o inserisci nuovi canali manualmente.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQueue.map(item => {
                const key = `${item.campaignId}-${item.day}-${item.platform}`;
                const hasAsset = !!factoryLibrary[key];
                const isSelectedForPreview = previewItem?.id === item.id;

                return (
                  <div
                    key={item.id}
                    className={`bg-brand-cream border rounded-xl overflow-hidden shadow-xs transition-all text-left ${
                      isSelectedForPreview 
                        ? "border-brand-clay ring-1 ring-brand-clay/30 bg-white" 
                        : "border-brand-stone/30 hover:border-brand-stone/50 bg-brand-cream"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-brand-stone/15">
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold bg-brand-stone text-brand-cream px-2 py-0.5 rounded">
                            GIORNO {item.day}
                          </span>
                          <span className="text-xs font-serif font-black text-brand-coal">
                            {item.platform}
                          </span>
                          <span className="text-[10px] text-brand-stone/75 font-sans">• {item.format}</span>
                        </div>
                        <p className="text-[10.5px] text-brand-stone font-sans truncate max-w-sm" title={item.campaignName}>
                          Campagna: {item.campaignName}
                        </p>
                      </div>

                      {/* Manual priority select indicator */}
                      <div className="flex items-center gap-2 select-none">
                        <select
                          value={item.priority}
                          onChange={e => updateItemPriority(item.id, e.target.value as any)}
                          className="text-[10px] font-mono border-0 bg-transparent text-brand-coal cursor-pointer font-bold focus:ring-0 p-0"
                        >
                          <option value="High">🔴 High</option>
                          <option value="Medium">🟡 Medium</option>
                          <option value="Low">⚪ Low</option>
                        </select>

                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1 text-red-500 hover:bg-stone-100 rounded"
                          title="Elimina"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                    {/* Quality Checklist and Actions Strip */}
                    <div className="bg-brand-stone/5 px-4 py-3 flex flex-wrap justify-between items-center gap-3 border-b border-brand-stone/10 font-sans text-xs">
                      
                      {/* Integrated checklist tags */}
                      <div className="flex flex-wrap gap-1.5 items-center">
                        <span className="text-[9px] font-mono text-brand-stone uppercase mr-1.5">Checklist:</span>
                        
                        <button
                          onClick={() => toggleChecklist(item.id, "antiSlop")}
                          className={`px-2 py-0.5 text-[9px] font-mono rounded-full font-bold transition-all cursor-pointer ${
                            item.checklist.antiSlop 
                              ? "bg-green-150 text-green-800" 
                              : "bg-brand-stone/10 text-brand-stone/60 line-through decoration-brand-stone/50"
                          }`}
                          title="Filtro Anti-Slop (No parole promozionali)"
                        >
                          {item.checklist.antiSlop ? "✓" : "✗"} Anti-Slop
                        </button>

                        <button
                          onClick={() => toggleChecklist(item.id, "antiCoach")}
                          className={`px-2 py-0.5 text-[9px] font-mono rounded-full font-bold transition-all cursor-pointer ${
                            item.checklist.antiCoach 
                              ? "bg-green-150 text-green-800" 
                              : "bg-brand-stone/10 text-brand-stone/60 line-through decoration-brand-stone/50"
                          }`}
                          title="Filtro Anti-Coach (Onon-guresco)"
                        >
                          {item.checklist.antiCoach ? "✓" : "✗"} Anti-Coach
                        </button>

                        <button
                          onClick={() => toggleChecklist(item.id, "antiMindfulness")}
                          className={`px-2 py-0.5 text-[9px] font-mono rounded-full font-bold transition-all cursor-pointer ${
                            item.checklist.antiMindfulness 
                              ? "bg-green-150 text-green-800" 
                              : "bg-brand-stone/10 text-brand-stone/60 line-through decoration-brand-stone/50"
                          }`}
                          title="Filtro Anti-Mindfulness (Nessuna ascesi celestiale)"
                        >
                          {item.checklist.antiMindfulness ? "✓" : "✗"} Anti-Med
                        </button>

                        <button
                          onClick={() => toggleChecklist(item.id, "antiCorporate")}
                          className={`px-2 py-0.5 text-[9px] font-mono rounded-full font-bold transition-all cursor-pointer ${
                            item.checklist.antiCorporate 
                              ? "bg-green-150 text-green-800" 
                              : "bg-brand-stone/10 text-brand-stone/60 line-through decoration-brand-stone/50"
                          }`}
                          title="Filtro Anti-Corporate (Bandisci i gerghi aziendali)"
                        >
                          {item.checklist.antiCorporate ? "✓" : "✗"} Anti-Corp
                        </button>
                      </div>

                      {/* Approval dropdown */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-brand-stone">Approval:</span>
                        <select
                          value={item.approvalStatus}
                          onChange={e => updateItemApproval(item.id, e.target.value as any)}
                          className={`text-[10.5px] font-mono border rounded px-1.5 py-0.5 font-bold cursor-pointer bg-white ${
                            item.approvalStatus === "Approved" 
                              ? "text-green-800 border-green-300" 
                              : item.approvalStatus === "Rejected"
                                ? "text-red-800 border-red-300"
                                : "text-amber-800 border-amber-300"
                          }`}
                        >
                          <option value="Needs Review">Needs Review</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>

                    </div>

                    {/* Bottom Status Selection Panel & Reference Drawer */}
                    <div className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-sans">
                      
                      {/* Interactive Track state switches */}
                      <div className="flex items-center gap-2 select-none">
                        <span className="text-[10px] font-mono text-brand-stone uppercase">Traccia:</span>
                        <div className="flex rounded-md overflow-hidden border border-brand-stone/30">
                          {(["Draft", "Ready", "Published", "Archived"] as const).map(trackOption => {
                            const isCurrent = item.publicationStatus === trackOption;
                            return (
                              <button
                                key={trackOption}
                                onClick={() => updateItemStatus(item.id, trackOption)}
                                className={`px-2.5 py-1 text-[10px] font-mono transition-all cursor-pointer ${
                                  isCurrent 
                                    ? "bg-brand-coal text-brand-cream font-black" 
                                    : "bg-white text-stone-600 hover:bg-stone-50"
                                }`}
                              >
                                {trackOption}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Linked Asset Action Buttons */}
                      <div>
                        {hasAsset ? (
                          <div className="flex items-center gap-2">
                            <span className="text-[10.5px] font-mono text-green-700 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Asset Generato
                            </span>
                            <button
                              onClick={() => setPreviewItem(item)}
                              className="px-3 py-1 bg-brand-clay hover:bg-brand-stone text-brand-cream text-[10px] font-mono font-bold uppercase tracking-wider rounded transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Rileggi Copy
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="text-[10.5px] font-mono text-red-600 font-semibold flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 animate-bounce" />
                              Asset Mancante
                            </span>
                            <button
                              onClick={() => {
                                if (onNavigateToFactory) {
                                  onNavigateToFactory(item.campaignId, item.day, item.platform);
                                }
                              }}
                              className="px-2.5 py-1 bg-brand-stone/15 hover:bg-brand-stone/30 text-brand-coal text-[10px] font-mono uppercase tracking-wider rounded transition-all cursor-pointer flex items-center gap-1.5"
                            >
                              <Sparkles className="w-3 h-3 text-brand-clay" />
                              Sforna in Factory
                            </button>
                          </div>
                        )}
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: INTERACTIVE INSPECTION & HIGH FIDELITY ASSET PREVIEW (SPAN 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* DISPLAY DETAILS OF SELECTED ASSET UNDER REVIEW */}
          {previewItem ? (
            <div className="bg-brand-cream border-2 border-brand-coal rounded-2xl p-6.5 space-y-6 shadow-md text-left animate-fade min-h-[450px]">
              
              <div className="border-b border-brand-stone/25 pb-4 flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono bg-brand-clay text-brand-cream px-2 py-0.5 rounded font-black uppercase tracking-wider block w-max">
                    ASSET IN QUEUE PREVIEW
                  </span>
                  <h3 className="text-lg font-serif font-bold text-brand-coal mt-1.5">{previewItem.platform}</h3>
                  <span className="text-[10.5px] text-brand-stone block mt-0.5 font-sans leading-none">
                    Giorno {previewItem.day} • {previewItem.format}
                  </span>
                </div>
                <button 
                  onClick={() => setPreviewItem(null)} 
                  className="text-brand-stone hover:text-brand-coal font-mono text-xs p-1"
                  title="Chiudi visualizzazione"
                >
                  [ CHIUDI ]
                </button>
              </div>

              {/* RENDER ACTIVE PREVIEW DETAILS FROM SHARED LIBRARY */}
              {(() => {
                const draftData = getAssetContent(previewItem);
                if (!draftData) {
                  return (
                    <div className="text-center p-4 bg-red-50 text-red-800 rounded text-xs py-10">
                      ERRORE: Contenuto generato non trovato nel database locale Memex. Vai nel modulo Content Factory per rigenerarlo.
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    
                    <div className="bg-brand-stone/5 p-3 rounded-lg border border-brand-stone/15">
                      <span className="text-[8.5px] font-mono text-brand-stone block uppercase font-bold">OGGETTO / INTESTAZIONE INTERNA</span>
                      <strong className="text-xs font-serif text-brand-clay block mt-1">{draftData.previewTitle}</strong>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[8.5px] font-mono text-brand-stone block uppercase font-black">TESTO INTEGRALE</span>
                      <div className="bg-white border border-brand-stone p-4 rounded-xl text-xs leading-relaxed text-stone-850 font-sans whitespace-pre-wrap max-h-96 overflow-y-auto selection:bg-brand-clay/20 selection:text-brand-coal">
                        {draftData.displayBody}
                      </div>
                    </div>

                    {/* Integrated checklist checker review display */}
                    <div className="space-y-2 bg-brand-stone/5 p-4 rounded-xl border border-brand-stone/25">
                      <span className="text-[8.5px] font-mono text-brand-stone uppercase block font-bold">VALUTAZIONE INTEGRITÀ LETTERARIA (PUBLISHING CHECKLIST)</span>
                      
                      <div className="grid grid-cols-2 gap-2 text-[10.5px] font-mono">
                        <div className="flex items-center gap-1.5 text-stone-700">
                          <span>{previewItem.checklist.antiSlop ? "🟢 Approved" : "🔴 No"}</span>
                          <span>Anti-Slop</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-stone-700">
                          <span>{previewItem.checklist.antiCoach ? "🟢 Approved" : "🔴 No"}</span>
                          <span>Anti-Coach</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-stone-700">
                          <span>{previewItem.checklist.antiMindfulness ? "🟢 Approved" : "🔴 No"}</span>
                          <span>Anti-Meditation</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-stone-700">
                          <span>{previewItem.checklist.antiCorporate ? "🟢 Approved" : "🔴 No"}</span>
                          <span>Anti-Corporate</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-brand-stone/90 leading-normal italic mt-1 font-sans">
                        La checklist controlla che non vi siano parole vuote promozionali, atteggiamenti da "guru" condescendenti o gergo clinico aziendale iper-ottimizzato. Toggle i bottoni sull'elemento per aggiornare la conformità.
                      </p>
                    </div>

                    {/* Copier link */}
                    <div className="flex justify-between items-center bg-brand-coal text-brand-cream px-4 py-3 rounded-lg overflow-hidden select-none">
                      <span className="text-[10px] font-mono text-brand-sand">Vibrazione: Orthodox / Colta</span>
                      
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(draftData.displayBody);
                          alert("Testo copiato nella clip!");
                        }}
                        className="text-[10.5px] font-mono text-[#E3DEC0] hover:text-white font-bold cursor-pointer"
                      >
                        COPIA TESTO INTEGRALE
                      </button>
                    </div>

                  </div>
                );
              })()}

            </div>
          ) : (
            <div className="bg-brand-cream border border-brand-stone/30 border-dashed rounded-2xl p-8 text-center space-y-4 min-h-[450px] flex flex-col justify-center items-center">
              <span className="text-3xl">📝</span>
              <div className="space-y-1">
                <h3 className="font-serif text-sm font-bold text-brand-coal">Nessun Testo in Revisione</h3>
                <p className="text-xs text-brand-stone max-w-xs mx-auto leading-relaxed">
                  Seleziona un elemento della coda contrassegnato con <strong>Asset Generato</strong> e clicca su <strong>Rileggi Copy</strong> per ispezionare il testo pronto alla pubblicazione, validare la conformità letteraria ed effettuare controlli.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
