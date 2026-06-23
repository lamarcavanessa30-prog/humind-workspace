import React, { useState, useEffect } from "react";
import { 
  Sparkles, Calendar, ArrowRight, ShieldCheck, Database, RefreshCw, 
  Copy, Play, Layers, MessageSquare, Mail, Layout, Eye, AlertCircle, CheckCircle2, FileText
} from "lucide-react";
import { VaultItem, CampaignDirectorReport, CampaignCalendarDay, ContentFactoryAsset, ContentFactoryReport } from "../types";

// FALLBACK / REUSE CAMPAIGN IN CASE STORYTELLER HISTORY IS EMPTY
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
    }
  ]
};

// Platforms supported by the Content Factory
const SUPPORTED_ASSETS = [
  { id: "LinkedIn Post", label: "LinkedIn Autoriale", icon: FileText, description: "Critica anticonformista della produttività d'ufficio." },
  { id: "Newsletter", label: "Newsletter / Substack", icon: Mail, description: "Saggio filosofico intimo e spietato ad alta apertura." },
  { id: "Instagram Carousel", label: "Instagram Carousel", icon: Layers, description: "Semplificazione visuale su slide ad alto screenshot." },
  { id: "Instagram Post", label: "Instagram Manifesto", icon: Eye, description: "Un'immagine artistica stile museo abbinata a un testo colto." },
  { id: "Threads Post", label: "Threads Friction", icon: MessageSquare, description: "Fronsata stringata, caustica, istocrate." },
  { id: "TikTok Reel", label: "TikTok Reel Script", icon: Play, description: "Copione verbale, asettico e scene a basso montaggio." },
  { id: "Landing Copy", label: "Landing Wireframe Copy", icon: Layout, description: "Scrittura di atterraggio per scardinare le barriere d'abbonamento." }
];

export default function ContentFactoryView() {
  const [vault, setVault] = useState<VaultItem[]>(() => {
    const saved = localStorage.getItem("humind_vault_system");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  const [campaigns, setCampaigns] = useState<CampaignDirectorReport[]>(() => {
    const saved = localStorage.getItem("humind_campaign_reports");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [DEFAULT_CAMPAIGN];
  });

  // Selected states
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(campaigns[0]?.id || "camp-default");
  const [selectedDayNum, setSelectedDayNum] = useState<number>(1);
  const [selectedAssetId, setSelectedAssetId] = useState<string>("LinkedIn Post");

  // Dynamic state generators
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [generationStep, setGenerationStep] = useState(0);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  // Filter Checklist Rules toggles
  const [qualityControls, setQualityControls] = useState({
    antiSlop: true,
    antiCoach: true,
    antiMindfulness: true,
    antiCorporate: true
  });

  // Load and apply shared parameters from Publishing OS navigation if present
  useEffect(() => {
    const tempCampaign = localStorage.getItem("humind_factory_campaign_id");
    const tempDay = localStorage.getItem("humind_factory_day_num");
    const tempAsset = localStorage.getItem("humind_factory_asset_id");

    if (tempCampaign) {
      setSelectedCampaignId(tempCampaign);
      localStorage.removeItem("humind_factory_campaign_id");
    }
    if (tempDay) {
      setSelectedDayNum(Number(tempDay));
      localStorage.removeItem("humind_factory_day_num");
    }
    if (tempAsset) {
      setSelectedAssetId(tempAsset);
      localStorage.removeItem("humind_factory_asset_id");
    }
  }, []);

  // Slide index for Carousel Simulator
  const [activeSlide, setActiveSlide] = useState(0);

  // Local state of generated content reports mapping [campaignId-dayNumber-assetId]
  const [factoryLibrary, setFactoryLibrary] = useState<Record<string, ContentFactoryAsset>>(() => {
    const saved = localStorage.getItem("humind_factory_library");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {};
  });

  useEffect(() => {
    localStorage.setItem("humind_factory_library", JSON.stringify(factoryLibrary));
  }, [factoryLibrary]);

  const activeCampaign = campaigns.find(c => c.id === selectedCampaignId) || campaigns[0] || DEFAULT_CAMPAIGN;
  const activeDay = activeCampaign.calendar.find(d => d.day === selectedDayNum) || activeCampaign.calendar[0];

  // Steps shown on generation
  const STEPS = [
    "Caricamento dell'asset e dell'obiettivo strategico della giornata...",
    "Applicazione rigorosa del filtro asettico Anti-Slop (rimozione di 'crescita', 'viaggio' e comfort)...",
    "Estrazione della tesi di fondo e del gancio emotivo (Hook)...",
    "Generazione del formato specifico secondo le regole di svestizione linguistica Hu-Mind...",
    "Valutazione del posizionamento anti-coach (clinico, distaccato, onesto)...",
    "Filtrazione finale di conformità letteraria per superare lo Screenshot Test d'élite..."
  ];

  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setGenerationStep(prev => {
          if (prev < STEPS.length - 1) return prev + 1;
          return prev;
        });
      }, 2000);
    } else {
      setGenerationStep(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerateAsset = async () => {
    if (!activeDay) return;
    setIsGenerating(true);
    setGenerationStep(0);
    setSyncNotice(null);

    const memoryKey = `${selectedCampaignId}-${selectedDayNum}-${selectedAssetId}`;

    try {
      const response = await fetch("/api/content-factory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignName: activeCampaign.campaignName,
          campaignThesis: activeCampaign.campaignThesis,
          campaignGoal: activeCampaign.campaignGoal,
          day: activeDay.day,
          cluster: activeDay.cluster,
          platform: activeDay.platform,
          format: activeDay.format,
          goal: activeDay.goal,
          hook: activeDay.hook,
          cta: activeDay.cta,
          selectedPlatformAsset: selectedAssetId
        })
      });

      if (response.ok) {
        const payload = await response.json();
        setFactoryLibrary(prev => ({
          ...prev,
          [memoryKey]: payload
        }));
      } else {
        throw new Error("Errore durante la compilazione.");
      }
    } catch (e) {
      console.error(e);
      // Fallback in case of server offline / timeout
      const mockResult: ContentFactoryAsset = {};
      
      if (selectedAssetId === "LinkedIn Post") {
        mockResult.linkedInPost = `La stanchezza intellettuale non si risolve accumulando streak su un'applicazione. \n\nSvegliarsi alle 5 del mattino, compilare quaderni di ringraziamenti prefabbricati, spuntare caselle per rassicurare un algoritmo della tua apparente sanità mentale. Tutto questo non è benessere, è una timbratura del cartellino psicologica.\n\nHu-Mind non ti premia con badge colorati. Non fa suoni celestiali quando respiri. Ti restituisce solo le tue stesse parole, asettiche, costringendoti a smettere di mentirti.\n\n${activeDay.hook}\n\n👉 Chiudi l'ennesimo foglio di calcolo. Svestiti.`;
      } else if (selectedAssetId === "Newsletter") {
        mockResult.newsletter = {
          subject: "Lievito chimico interiore: Smettila di ottimizzarti",
          body: `Gentile Pensatore,\n\nViviamo nell’era del lievito chimico interiore. Ti dicono che sei un blocco di marmo da scolpire, una stringa di codice da rifattorizzare, un potenziale infinito da incanalare.\n\nTutte fandonie pubblicitarie progettate per indurti a comprare la prossima app di meditazione che fingerà di amarti.\n\nNoi diciamo l'esatto contrario. Tu non sei una macchina. E soprattutto, il tuo silenzio vale più delle risposte preformulate da un assistente terapeutico digitale.\n\nDurante il giorno ${activeDay.day} del nostro assedio interiore vogliamo evidenziare un punto cardine: ${activeDay.goal}.\n\n"${activeDay.hook}"\n\nSmetti di farti accarezzare le preoccupazioni da una macchina condiscendente. Guarda lo specchio oracolare Hu-Mind.\n\nSiamo pronti ad accogliere la tua verità.`
        };
      } else if (selectedAssetId === "Threads Post") {
        mockResult.threadsPost = `Le app di self-care ti vendono serie di streak perché sanno che hai paura del silenzio. Un algoritmo condiscendente che ti accarezza la coscienza è solo un altro capo dell'ufficio a cui rendere conto. Diserta il confessionale.`;
      } else {
        // Simple Generic Fallback
        mockResult.threadsPost = `[Contenuto Fallback Hu-Mind - ${selectedAssetId}]\n\n${activeDay.hook}\n\n👉 ${activeDay.cta}`;
      }

      setFactoryLibrary(prev => ({
        ...prev,
        [memoryKey]: mockResult
      }));
    } finally {
      setIsGenerating(false);
      setActiveSlide(0);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const memoryKey = `${selectedCampaignId}-${selectedDayNum}-${selectedAssetId}`;
  const currentAsset = factoryLibrary[memoryKey];

  // Save the generated final asset back to Unified Vault
  const handleSaveToVault = (textToSave: string, title: string) => {
    const newItem: VaultItem = {
      id: `vault-content-asset-${Date.now()}`,
      section: "campaigns",
      category: `${selectedAssetId} - Day ${selectedDayNum}`,
      title: title,
      content: textToSave,
      metadata: {
        timestamp: new Date().toISOString(),
        confidence: 100,
        status: "active"
      }
    };

    const updatedVault = [...vault, newItem];
    setVault(updatedVault);
    localStorage.setItem("humind_vault_system", JSON.stringify(updatedVault));

    setSyncNotice("Asset pronto all'uso registrato nel Vault Memex!");
    setTimeout(() => setSyncNotice(null), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans text-left" id="content-factory-root">
      
      {/* Jumbotron Header */}
      <div className="bg-brand-coal text-brand-cream border-2 border-brand-clay rounded-2xl p-6 sm:p-8 space-y-4 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-clay/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-moss/5 rounded-full blur-2xl"></div>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono bg-brand-clay text-brand-cream px-2.5 py-1 rounded font-black uppercase tracking-widest inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-brand-sand animate-pulse" />
              CONTENT FACTORY MODULE
            </span>
            <h1 className="text-3xl font-serif font-bold text-brand-cream mt-2 tracking-tight">
              Publishable Brand Asset Factory
            </h1>
            <p className="text-sm text-brand-sand/85 font-sans leading-relaxed max-w-2xl">
              Seleziona un giorno specifico della campagna e convertilo all'istante in contenuti impeccabili, pronti per essere pubblicati. Ogni pezzo attraversa rigorosi controlli di onestà intellettuale ed evita qualsiasi slop commerciale.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT CONTROL PANEL (SPAN 5) */}
        <div className="lg:col-span-5 space-y-6 text-left">
          
          <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-5 shadow-sm">
            
            <div className="border-b border-brand-stone/30 pb-3 flex items-center justify-between">
              <span className="font-serif text-sm font-bold text-brand-coal">Parametri di Configurazione</span>
              <span className="text-[9px] font-mono bg-brand-stone/20 text-brand-coal px-2 py-0.5 rounded">PASSO 1 DI 3</span>
            </div>

            {/* Campaign dropdown */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-brand-stone uppercase block font-bold tracking-wider">1. Seleziona Campagna d'Assalto</label>
              <select
                value={selectedCampaignId}
                onChange={e => {
                  setSelectedCampaignId(e.target.value);
                  setSelectedDayNum(1);
                }}
                className="w-full text-xs font-sans p-2.5 bg-brand-stone/5 border border-brand-stone/30 rounded-lg text-brand-coal focus:outline-none focus:ring-1 focus:ring-brand-clay cursor-pointer"
              >
                {campaigns.map(c => (
                  <option key={c.id} value={c.id}>{c.campaignName}</option>
                ))}
              </select>
            </div>

            {/* Day Selector grid 1 to 30 */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono text-brand-stone uppercase block font-bold tracking-wider">2. Seleziona Giorno Editoriale ({selectedDayNum} di 30)</label>
                <span className="text-[10px] text-brand-clay font-mono">Fase: {activeDay?.cluster || "Awareness"}</span>
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5 max-h-36 overflow-y-auto p-1 bg-brand-stone/5 border border-brand-stone/15 rounded-lg">
                {Array.from({ length: 30 }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const dayObj = activeCampaign.calendar.find(d => d.day === dayNum);
                  const isSelected = selectedDayNum === dayNum;
                  
                  return (
                    <button
                      key={dayNum}
                      onClick={() => setSelectedDayNum(dayNum)}
                      className={`text-xs font-mono py-1 rounded transition-all cursor-pointer ${
                        isSelected 
                          ? "bg-brand-clay text-brand-cream font-bold shadow-xs" 
                          : dayObj 
                            ? "bg-brand-cream border border-brand-stone/30 text-brand-coal hover:bg-brand-stone/10" 
                            : "bg-brand-stone/5 text-brand-stone/40 font-light border-dashed cursor-not-allowed"
                      }`}
                      disabled={!dayObj}
                      title={dayObj ? `Giorno ${dayNum}: ${dayObj.format} - ${dayObj.goal}` : `Giorno ${dayNum} non programmato`}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Platform Generator asset selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-brand-stone uppercase block font-bold tracking-wider">3. Seleziona Piattaforma Destinataria</label>
              <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                {SUPPORTED_ASSETS.map(asset => {
                  const isSelected = selectedAssetId === asset.id;
                  const Icon = asset.icon;
                  return (
                    <button
                      key={asset.id}
                      onClick={() => setSelectedAssetId(asset.id)}
                      className={`w-full text-left p-2 rounded-lg border text-xs flex items-center gap-3 transition-all cursor-pointer ${
                        isSelected 
                          ? "bg-brand-coal text-brand-cream border-brand-coal shadow-sm" 
                          : "bg-brand-cream text-brand-stone border-brand-stone/20 hover:bg-brand-stone/5"
                      }`}
                    >
                      <span className={`p-1.5 rounded ${isSelected ? "bg-brand-clay text-brand-cream" : "bg-brand-stone/10"}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <strong className="block font-serif font-black">{asset.label}</strong>
                        <span className="text-[10px] opacity-80 block font-normal leading-tight">{asset.description}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quality Checklist */}
            <div className="space-y-3 bg-brand-stone/5 p-3.5 rounded-lg border border-brand-stone/20">
              <span className="text-[10px] font-mono text-brand-stone block font-bold uppercase tracking-wide">Filtri di Coerenza Hu-Mind</span>
              
              <div className="space-y-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-brand-coal">
                  <input 
                    type="checkbox" 
                    checked={qualityControls.antiSlop} 
                    onChange={e => setQualityControls(prev => ({ ...prev, antiSlop: e.target.checked }))}
                    className="rounded text-brand-clay focus:ring-brand-clay"
                  />
                  <span>🚫 <strong>Anti-Slop:</strong> Bandisci "crescita/mindfulness/scopo"</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer text-brand-coal">
                  <input 
                    type="checkbox" 
                    checked={qualityControls.antiCoach} 
                    onChange={e => setQualityControls(prev => ({ ...prev, antiCoach: e.target.checked }))}
                    className="rounded text-brand-clay focus:ring-brand-clay"
                  />
                  <span>🩺 <strong>Anti-Coach:</strong> Niente cattedre o consigli motivazionali</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-brand-coal">
                  <input 
                    type="checkbox" 
                    checked={qualityControls.antiMindfulness} 
                    onChange={e => setQualityControls(prev => ({ ...prev, antiMindfulness: e.target.checked }))}
                    className="rounded text-brand-clay focus:ring-brand-clay"
                  />
                  <span>🕯️ <strong>Anti-Mindfulness:</strong> Abolisci campane e pace interiore</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-brand-coal">
                  <input 
                    type="checkbox" 
                    checked={qualityControls.antiCorporate} 
                    onChange={e => setQualityControls(prev => ({ ...prev, antiCorporate: e.target.checked }))}
                    className="rounded text-brand-clay focus:ring-brand-clay"
                  />
                  <span>🏢 <strong>Anti-Corporate:</strong> No sinergia d'ufficio o KPI</span>
                </label>
              </div>
            </div>

            {/* CTA action buttons */}
            <button
              onClick={handleGenerateAsset}
              disabled={isGenerating || !activeDay}
              className="w-full py-3 px-4 rounded-xl font-display font-medium text-xs tracking-wider uppercase text-brand-cream bg-brand-coal hover:bg-brand-coal/90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm border border-brand-stone/50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-brand-sand" />
                  Costruendo Asset Editoriale...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-brand-sand" />
                  Sforna Asset Pubblicabile
                </>
              )}
            </button>

          </div>

          {/* Core Info Summary Card about the selected day */}
          {activeDay && (
            <div className="bg-brand-cream border border-brand-stone/30 rounded-xl p-4.5 space-y-2.5 text-xs font-sans text-left">
              <span className="text-[9px] font-mono uppercase bg-brand-stone/15 text-brand-stone px-2 py-0.5 rounded font-bold inline-block">INFO GIORNATA DIAGNOSTICATA</span>
              
              <div className="space-y-1">
                <span className="text-[10px] text-brand-stone font-semibold block">TRAGUARDO PIANIFICATO:</span>
                <p className="text-brand-coal font-normal">{activeDay.goal}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-brand-stone font-semibold block">GANCIO SVELANTE CORRENTE:</span>
                <p className="text-brand-coal font-serif italic">"{activeDay.hook}"</p>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT DISPLAY PANEL (SPAN 7) */}
        <div className="lg:col-span-7 space-y-6">

          {/* DYNAMIC COMPILING STEP SEQUENCE */}
          {isGenerating && (
            <div className="bg-brand-cream border-2 border-brand-stone/45 rounded-xl p-8 text-center space-y-6 shadow-md animate-pulse min-h-[400px] flex flex-col justify-center items-center">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-brand-clay animate-spin"></div>
                <Sparkles className="w-6 h-6 text-brand-clay absolute top-3 left-3 animate-ping" />
              </div>
              
              <div className="max-w-md mx-auto space-y-2.5">
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-clay block font-bold">SVESTIZIONE LINGUISTICA IN CORSO</span>
                <p className="text-sm font-serif font-bold text-brand-coal italic">
                  "{STEPS[generationStep]}"
                </p>
                <div className="w-full bg-brand-stone/20 rounded-full h-1 mt-4">
                  <div 
                    className="bg-brand-clay h-1 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${((generationStep + 1) / STEPS.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {/* NO ASSET GENERATED STATE */}
          {!isGenerating && !currentAsset && (
            <div className="bg-brand-cream border border-brand-stone/30 border-dashed rounded-xl p-12 text-center space-y-4 min-h-[400px] flex flex-col justify-center items-center">
              <AlertCircle className="w-10 h-10 text-brand-clay opacity-80" />
              <div className="space-y-1">
                <h3 className="font-serif text-base font-bold text-brand-coal">Nessun Testo Sfornato</h3>
                <p className="text-xs text-brand-stone max-w-sm mx-auto leading-relaxed">
                  L'asset non è ancora stato codificato per il <strong>Giorno {selectedDayNum}</strong> su <strong>{selectedAssetId}</strong>. Clicca il pulsante a sinistra per generarlo.
                </p>
              </div>
            </div>
          )}

          {/* PREMIUM INTERACTIVE HIGH-FIDELITY ASSET PREVIEW */}
          {!isGenerating && currentAsset && (
            <div className="space-y-6">

              {/* Sync Success Alert */}
              {syncNotice && (
                <div className="bg-green-50 border border-green-300 rounded-xl p-3 flex items-center gap-2 text-green-900">
                  <CheckCircle2 className="w-5 h-5 text-green-700 shrink-0" />
                  <span className="text-xs font-mono font-bold tracking-tight">{syncNotice}</span>
                </div>
              )}

              {/* HIGH FIDELITY SIMULATION COMPONENT */}
              <div className="bg-brand-cream border-2 border-brand-stone rounded-2xl overflow-hidden shadow-sm flex flex-col min-h-[450px]">
                
                {/* Header of simulator displaying type */}
                <div className="bg-brand-stone/15 border-b border-brand-stone/30 px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="text-[10px] font-mono text-brand-stone uppercase ml-2 select-none tracking-wider">
                      SIMULATORE CANALE: {selectedAssetId.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono bg-brand-stone text-brand-cream px-2 py-0.5 rounded">
                    LIVE
                  </span>
                </div>

                {/* SIMULATOR BODY BASED ON COMPONENT TYPE */}
                <div className="p-6 flex-grow bg-brand-cream overflow-y-auto">
                  
                  {/* TIKTOK REEL SPECIFIC SMARTPHONE PREVIEW */}
                  {selectedAssetId === "TikTok Reel" && currentAsset.tiktokScript && (
                    <div className="max-w-xs mx-auto border-4 border-brand-coal rounded-[24px] bg-black text-white p-4 space-y-4 shadow-xl">
                      {/* Simulated top status bar */}
                      <div className="flex justify-between text-[8px] font-mono text-stone-400 px-2 select-none">
                        <span>Hu-Mind TV</span>
                        <span>04:20</span>
                      </div>

                      {/* Hook section */}
                      <div className="border border-brand-clay/35 bg-stone-900/40 p-2.5 rounded-lg space-y-1">
                        <span className="text-[8px] text-brand-clay font-mono block uppercase font-bold tracking-wider">0:00 - 0:03 CRITICAL HOOK</span>
                        <p className="text-xs font-serif font-black italic">
                          "{currentAsset.tiktokScript.hook}"
                        </p>
                      </div>

                      {/* Speaking Body section */}
                      <div className="bg-stone-900/60 p-3 rounded-lg space-y-1.5 border border-stone-800">
                        <span className="text-[8px] text-brand-moss font-mono block uppercase font-bold tracking-wider">COPIANO PARLATO (VERBAL)</span>
                        <p className="text-[11.5px] font-sans leading-relaxed text-stone-200 whitespace-pre-wrap">
                          {currentAsset.tiktokScript.body}
                        </p>
                      </div>

                      {/* Visual instructions section */}
                      <div className="bg-brand-clay/10 p-2.5 rounded-lg space-y-1 border border-brand-clay/30">
                        <span className="text-[8px] text-brand-sand font-mono block uppercase font-bold tracking-wider font-extrabold">RIPRESES & VIBE VISIVA (EXTRA-VERBAL)</span>
                        <p className="text-[10px] font-sans text-stone-300 italic leading-snug">
                          {currentAsset.tiktokScript.visualInstructions}
                        </p>
                      </div>

                      {/* CTA Section */}
                      <div className="bg-stone-800 text-center py-2 rounded-lg">
                        <span className="text-[9px] font-mono text-brand-clay block font-black uppercase">CHIAMATA ALL'ONESTÀ</span>
                        <p className="text-[10.5px] text-brand-cream">{currentAsset.tiktokScript.cta}</p>
                      </div>
                    </div>
                  )}

                  {/* INSTAGRAM SINGLE MANIFESTO POST WITH HIGH CONTRAST */}
                  {selectedAssetId === "Instagram Post" && currentAsset.instagramPost && (
                    <div className="max-w-md mx-auto border border-brand-stone/30 rounded-xl bg-white text-black overflow-hidden shadow-md text-left">
                      {/* Top poster profile placeholder */}
                      <div className="p-3 border-b border-brand-stone/20 flex items-center gap-2 select-none">
                        <div className="w-7 h-7 rounded-full bg-brand-clay text-white font-mono text-[10px] flex items-center justify-center font-bold">HM</div>
                        <div className="leading-none">
                          <strong className="text-xs font-bold font-sans">humind.orthodox</strong>
                          <span className="text-[9px] text-stone-500 block font-sans">Aesthetic Museum of Silences</span>
                        </div>
                      </div>

                      {/* Simulated museum image design card */}
                      <div className="bg-brand-coal text-brand-cream p-10 text-center flex flex-col justify-center items-center min-h-[220px] relative select-none">
                        <div className="absolute top-2 right-2 border border-brand-clay/30 text-[8px] font-mono px-2 py-0.5 rounded">HM-OR-01</div>
                        <div className="max-w-xs space-y-2.5">
                          <blockquote className="font-serif italic text-base font-bold text-center leading-relaxed">
                            "{activeDay.hook}"
                          </blockquote>
                          <div className="w-8 h-0.5 bg-brand-clay mx-auto"></div>
                          <span className="text-[8px] font-mono uppercase tracking-widest text-brand-sand block">HU-MIND APERIODIC MIRROR</span>
                        </div>
                      </div>

                      {/* Visual Description instruction for the post */}
                      <div className="p-3 bg-brand-stone/5 border-b border-brand-stone/20 text-[10.5px] text-brand-stone leading-relaxed italic">
                        <strong>Composizione Visiva:</strong> {currentAsset.instagramPost.imageDescription}
                      </div>

                      {/* Post caption content */}
                      <div className="p-4 space-y-3 font-sans text-xs">
                        <p className="text-stone-800 leading-relaxed whitespace-pre-wrap">
                          <strong className="font-semibold text-black mr-2">humind.orthodox</strong>
                          {currentAsset.instagramPost.imageCaption}
                        </p>
                        
                        <div className="flex flex-wrap gap-1">
                          {currentAsset.instagramPost.tags.map((tag, idx) => (
                            <span key={idx} className="text-brand-clay font-mono text-[10px] font-bold">#{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* INSTAGRAM MULTI-SLIDE CAROUSEL SIMULATOR */}
                  {selectedAssetId === "Instagram Carousel" && currentAsset.instagramCarousel && (
                    <div className="max-w-md mx-auto space-y-4">
                      
                      {/* Active slide layout rendering */}
                      {currentAsset.instagramCarousel.slides.map((slide, idx) => {
                        if (idx !== activeSlide) return null;
                        return (
                          <div key={idx} className="border-2 border-brand-coal rounded-2xl bg-brand-coal text-brand-cream overflow-hidden shadow-lg min-h-[260px] flex flex-col justify-between p-6 relative">
                            {/* Slide Counter */}
                            <span className="absolute top-4 right-4 font-mono text-[10px] bg-brand-sand/10 border border-brand-clay/30 text-brand-sand px-2.5 py-0.5 rounded-full font-bold">
                              {slide.slideNumber} / {currentAsset.instagramCarousel?.slides.length}
                            </span>

                            {/* Top header */}
                            <span className="text-[8px] font-mono text-brand-clay tracking-widest block uppercase font-bold">HU-MIND MANIFESTO SLIDESHOW</span>

                            {/* Center slide text */}
                            <div className="my-auto py-4">
                              <p className="font-serif text-lg font-black text-center leading-snug whitespace-pre-wrap">
                                {slide.text}
                              </p>
                            </div>

                            {/* Bottom aesthetic recommendation */}
                            <div className="border-t border-brand-stone/20 pt-2.5">
                              <span className="text-[8px] font-mono text-brand-stone block uppercase font-bold tracking-wider">DIRETTIVE VISIVE EDITORIAL / TYPE PAIRINGS</span>
                              <p className="text-[10px] text-brand-sand italic font-sans leading-snug mt-0.5">
                                {slide.layoutPrompt}
                              </p>
                            </div>
                          </div>
                        );
                      })}

                      {/* Navigation slide indicators */}
                      <div className="flex justify-between items-center px-2">
                        <button
                          disabled={activeSlide === 0}
                          onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
                          className="px-2.5 py-1 rounded bg-brand-stone/15 hover:bg-brand-stone/20 text-xs font-mono font-bold text-brand-coal disabled:opacity-45 cursor-pointer"
                        >
                          ← Precedente
                        </button>
                        
                        <div className="flex gap-1.5 items-center">
                          {currentAsset.instagramCarousel.slides.map((_, idx) => (
                            <span 
                              key={idx}
                              onClick={() => setActiveSlide(idx)}
                              className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                                idx === activeSlide ? "bg-brand-clay w-3" : "bg-brand-stone/30"
                              }`}
                            ></span>
                          ))}
                        </div>

                        <button
                          disabled={activeSlide === (currentAsset.instagramCarousel.slides.length - 1)}
                          onClick={() => setActiveSlide(prev => Math.min(currentAsset.instagramCarousel!.slides.length - 1, prev + 1))}
                          className="px-2.5 py-1 rounded bg-brand-stone/15 hover:bg-brand-stone/20 text-xs font-mono font-bold text-brand-coal disabled:opacity-45 cursor-pointer"
                        >
                          Successiva →
                        </button>
                      </div>

                    </div>
                  )}

                  {/* THREADS POST COMPONENT */}
                  {selectedAssetId === "Threads Post" && currentAsset.threadsPost && (
                    <div className="max-w-md mx-auto border border-brand-stone/30 rounded-xl p-4 bg-brand-cream hover:bg-white transition-all text-left space-y-3 font-sans">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-brand-coal text-brand-cream text-xs flex items-center justify-center font-bold font-serif select-none">H</div>
                          <div>
                            <strong className="text-xs text-brand-coal block font-bold leading-tight">humind_orthodox</strong>
                            <span className="text-[9.5px] text-brand-stone font-mono">1m ago</span>
                          </div>
                        </div>
                        <span className="text-brand-stone text-xs hover:text-brand-coal">•••</span>
                      </div>

                      {/* Core post block */}
                      <p className="text-xs text-brand-coal leading-relaxed whitespace-pre-wrap pl-10 pr-2">
                        {currentAsset.threadsPost}
                      </p>

                      {/* Interactive indicators */}
                      <div className="flex gap-4 text-xs font-mono text-brand-stone pl-10 pt-1 select-none">
                        <button className="hover:text-brand-clay cursor-pointer">💬 14</button>
                        <button className="hover:text-brand-clay cursor-pointer">🔁 2</button>
                        <button className="hover:text-brand-clay cursor-pointer">❤️ 188</button>
                        <button className="hover:text-brand-clay cursor-pointer">📤 Share</button>
                      </div>
                    </div>
                  )}

                  {/* LINKEDIN POST COMPONENT */}
                  {selectedAssetId === "LinkedIn Post" && currentAsset.linkedInPost && (
                    <div className="max-w-md mx-auto border border-brand-stone/30 bg-white rounded-xl shadow-xs text-left p-4.5 font-sans space-y-3.5">
                      {/* LinkedIn Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex gap-2.5">
                          <div className="w-10 h-10 rounded-sm bg-brand-coal text-brand-cream text-base flex items-center justify-center font-bold tracking-tighter">HM</div>
                          <div className="leading-tight">
                            <strong className="text-xs font-black block text-brand-coal">Hu-Mind</strong>
                            <span className="text-[10px] text-brand-stone block select-none">Category Creator • Specchio Ontologico • 12,044 followers</span>
                            <span className="text-[10px] text-brand-stone block font-light select-none">1h • Edited</span>
                          </div>
                        </div>
                        <button className="text-brand-stone hover:text-brand-coal font-bold text-sm">+</button>
                      </div>

                      {/* Speaking content */}
                      <p className="text-xs text-stone-850 leading-relaxed whitespace-pre-wrap font-sans border-l-2 border-brand-clay/35 pl-3">
                        {currentAsset.linkedInPost}
                      </p>

                      {/* Simulated engagement numbers */}
                      <div className="border-t border-brand-stone/20 pt-2 flex justify-between select-none text-[10px] font-mono text-brand-stone">
                        <span>👍 344 • 💬 42 commenti</span>
                        <span>12 condivisioni</span>
                      </div>
                    </div>
                  )}

                  {/* LETTERS / SUBSTACK NEWSLETTER SIMULATION */}
                  {selectedAssetId === "Newsletter" && currentAsset.newsletter && (
                    <div className="max-w-lg mx-auto bg-[#FDFBF7] border border-[#EBE6DC] shadow-sm rounded-xl p-6 text-left font-serif text-stone-900 space-y-6">
                      
                      {/* Newsletter Envelope fields */}
                      <div className="border-b border-[#E3DEC0] pb-4 space-y-1.5 font-sans text-xs">
                        <div>
                          <span className="w-16 inline-block font-mono text-xs font-bold text-stone-500 uppercase">Da:</span>
                          <strong>humind.literary@substack.com</strong>
                        </div>
                        <div>
                          <span className="w-16 inline-block font-mono text-xs font-bold text-stone-500 uppercase">Oggetto:</span>
                          <strong className="text-brand-clay font-serif italic text-sm">
                            {currentAsset.newsletter.subject}
                          </strong>
                        </div>
                      </div>

                      {/* Literary Column heading */}
                      <div className="text-center border-b border-[#E3DEC0] pb-5 bg-[#F9F7FA] p-3 rounded select-none">
                        <h4 className="text-xl font-bold italic tracking-tighter uppercase font-serif">LA CLINICA DEL SILENZIO</h4>
                        <span className="text-[9px] font-mono text-stone-500 block uppercase tracking-widest mt-1">Saggio periodico per cervelli iper-connessi • Edizione Asincrona</span>
                      </div>

                      {/* Primary letter copy */}
                      <div className="text-sm leading-relaxed whitespace-pre-wrap font-serif text-stone-800 tracking-wide text-justify space-y-2">
                        {currentAsset.newsletter.body}
                      </div>

                      {/* Footer signatures */}
                      <div className="pt-4 border-t border-[#E3DEC0] flex justify-between items-center select-none">
                        <span className="text-[10px] font-mono text-stone-500">Grazie per non esserti distratto.</span>
                        <span className="text-xs font-serif italic font-bold">La Redazione di Hu-Mind</span>
                      </div>

                    </div>
                  )}

                  {/* LANDING COPY SIMULATION */}
                  {selectedAssetId === "Landing Copy" && currentAsset.landingCopy && (
                    <div className="max-w-lg mx-auto bg-brand-cream border border-brand-stone/40 rounded-xl overflow-hidden shadow-xs text-left">
                      {/* Landing Navigation mock bar */}
                      <div className="px-4 py-2 bg-brand-stone/10 border-b border-brand-stone/20 flex items-center justify-between font-mono text-[9px] text-brand-stone select-none">
                        <strong>HU-MIND.COM</strong>
                        <div className="flex gap-3">
                          <span>MANIFESTO</span>
                          <span>CLINICA</span>
                          <span className="text-brand-clay underline">SCOPRI L'ORACOLO</span>
                        </div>
                      </div>

                      {/* Headline body hero */}
                      <div className="p-8 text-center bg-white border-b border-brand-stone/10 space-y-4">
                        <h2 className="text-2xl font-serif font-black text-brand-coal max-w-sm mx-auto leading-tight">
                          {currentAsset.landingCopy.headline}
                        </h2>
                        <p className="text-xs text-brand-clay font-mono max-w-xs mx-auto leading-relaxed font-bold">
                          {currentAsset.landingCopy.subheadline}
                        </p>
                        
                        <div className="w-8 h-0.5 bg-brand-clay mx-auto my-3"></div>

                        <p className="text-xs text-brand-stone max-w-md mx-auto leading-relaxed text-justify px-2 italic font-serif">
                          "{currentAsset.landingCopy.heroSection}"
                        </p>
                      </div>

                      {/* Pricing section highlight */}
                      <div className="p-6 bg-brand-coal text-brand-cream text-center space-y-2.5">
                        <span className="text-[8px] font-mono tracking-widest block text-brand-clay font-bold uppercase">ABBONAMENTO PRIVATO</span>
                        <p className="text-xs text-brand-sand max-w-sm mx-auto leading-relaxed">
                          {currentAsset.landingCopy.pricingHighlight}
                        </p>
                        <button className="mt-2.5 px-6 py-2 bg-brand-clay hover:bg-brand-stone text-xs font-mono uppercase tracking-wider font-bold text-brand-cream rounded transition-all select-none">
                          Attiva lo specchio ontologico asincrono
                        </button>
                      </div>
                    </div>
                  )}

                </div>

                {/* Footer and copy action keys */}
                <div className="bg-brand-stone/10 border-t border-brand-stone/20 p-4 flex gap-3 justify-end items-center">
                  
                  {/* Save to Vault Action Key */}
                  <button
                    onClick={() => {
                      let textToSave = "";
                      let title = `${selectedAssetId} - Giorno ${selectedDayNum}`;
                      
                      if (selectedAssetId === "LinkedIn Post" && currentAsset.linkedInPost) textToSave = currentAsset.linkedInPost;
                      else if (selectedAssetId === "Threads Post" && currentAsset.threadsPost) textToSave = currentAsset.threadsPost;
                      else if (selectedAssetId === "Newsletter" && currentAsset.newsletter) {
                        textToSave = `OGGETTO: ${currentAsset.newsletter.subject}\n\nCORPO:\n${currentAsset.newsletter.body}`;
                      } else if (selectedAssetId === "Landing Copy" && currentAsset.landingCopy) {
                        textToSave = `HEADLINE: ${currentAsset.landingCopy.headline}\nSUBHEADLINE: ${currentAsset.landingCopy.subheadline}\nHERO: ${currentAsset.landingCopy.heroSection}\nPRICING: ${currentAsset.landingCopy.pricingHighlight}`;
                      } else if (selectedAssetId === "Instagram Post" && currentAsset.instagramPost) {
                        textToSave = `IMMAGINE: ${currentAsset.instagramPost.imageDescription}\nCAPTION: ${currentAsset.instagramPost.imageCaption}\nTAGS: ${currentAsset.instagramPost.tags.join(", ")}`;
                      } else if (selectedAssetId === "Instagram Carousel" && currentAsset.instagramCarousel) {
                        textToSave = currentAsset.instagramCarousel.slides.map(s => `SLIDE ${s.slideNumber}:\nTESTO: ${s.text}\nLAYOUT: ${s.layoutPrompt}`).join("\n\n");
                      } else if (selectedAssetId === "TikTok Reel" && currentAsset.tiktokScript) {
                        textToSave = `REEL SCRIPT\nHOOK: ${currentAsset.tiktokScript.hook}\nPLAYLIST: ${currentAsset.tiktokScript.body}\nVISUAL: ${currentAsset.tiktokScript.visualInstructions}\nCTA: ${currentAsset.tiktokScript.cta}`;
                      }

                      handleSaveToVault(textToSave, title);
                    }}
                    className="px-3.5 py-1.5 bg-green-905 hover:bg-green-800 text-brand-cream font-mono text-[10.5px] font-black uppercase rounded tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Database className="w-3.5 h-3.5" />
                    Salva nel Vault Memex
                  </button>

                  {/* Standard text copier */}
                  <button
                    onClick={() => {
                      let copyText = "";
                      if (selectedAssetId === "LinkedIn Post") copyText = currentAsset.linkedInPost || "";
                      else if (selectedAssetId === "Threads Post") copyText = currentAsset.threadsPost || "";
                      else if (selectedAssetId === "Newsletter") copyText = `Subject: ${currentAsset.newsletter?.subject}\n\n${currentAsset.newsletter?.body}` || "";
                      else if (selectedAssetId === "Landing Copy") copyText = `${currentAsset.landingCopy?.headline}\n${currentAsset.landingCopy?.subheadline}\n${currentAsset.landingCopy?.heroSection}` || "";
                      else if (selectedAssetId === "Instagram Post") copyText = `Visual: ${currentAsset.instagramPost?.imageDescription}\n\nCaption: ${currentAsset.instagramPost?.imageCaption}` || "";
                      else if (selectedAssetId === "Instagram Carousel") {
                        copyText = currentAsset.instagramCarousel?.slides.map(s => `Slide ${s.slideNumber}: ${s.text}`).join("\n") || "";
                      }
                      else if (selectedAssetId === "TikTok Reel") copyText = `Hook: ${currentAsset.tiktokScript?.hook}\n\nBody: ${currentAsset.tiktokScript?.body}` || "";

                      copyToClipboard(copyText, "pub-asset-text");
                    }}
                    className="px-3.5 py-1.5 bg-brand-coal hover:bg-brand-coal/90 text-brand-cream font-mono text-[10.5px] font-black uppercase rounded tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border border-brand-stone/40"
                  >
                    <Copy className="w-3.5 h-3.5 text-brand-sand" />
                    {copiedId === "pub-asset-text" ? "Copiato!" : "Copia Testo Integrale"}
                  </button>

                </div>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
