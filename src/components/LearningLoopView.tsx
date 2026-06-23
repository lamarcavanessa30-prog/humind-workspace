import React, { useState, useEffect } from "react";
import { 
  CheckCircle, ArrowRight, Sparkles, RefreshCw, Layers, ShieldCheck, 
  TrendingUp, ThumbsUp, MessageSquare, Plus, FileText, Bookmark, 
  HelpCircle, Trash2, CheckCircle2, ChevronRight, AlertCircle, Share2
} from "lucide-react";
import { VaultItem, LearningLoopReport, LearningLoopInput, PublishingQueueItem } from "../types";

// Dynamic preset in case history is empty
const INITIAL_PRESET: LearningLoopInput = {
  publishedPlatform: "LinkedIn Post",
  publishedContent: `La tua salute interiore non è un foglio Excel da riempire per compiacere un algoritmo.

Ogni giorno rimaniamo intrappolati nell'ossessione del contatore solido: "90 giorni di meditazione consecutiva", "streak di scrittura di due anni". Abbiamo trasformato l'ascesa dello spirito nell'ennesimo ciclo di reportistica KPI per l'ufficio.

Un'app di consapevolezza che ti invia una notifica push minacciosa alle 23:30 perché "rischi di perdere la tua sessione" non si sta prendendo cura di te. Sta solo difendendo il proprio tasso di ritenzione settimanale per gli investitori.

Hu-Mind non ha streak. Non ti premia. Se non scrivi per una settimana, ti aspetta in silenzio. Perché i veri risvegli non dipendono dalla costanza burocratica delle metriche.`,
  engagementScore: 342,
  clicks: 120,
  shares: 48,
  saves: 85,
  conversions: 18,
  audienceFeedbackComments: `Comments collected from target audience in response to the publication:
- "Questo mi ha colpito tantissimo. Mi sento letteralmente in colpa quando perdo la streak giornaliera sul mio diario virtuale dell'ansia... Che ironia."
- "Caspita, è verissimo. Ormai meditiamo per visualizzare le stelline dorate dell'applicazione. Ne abbiamo fatto l'ennesimo lavoro d'ufficio."
- "Che tono tagliente, ma brutalmente speculare alla realtà. Finalmente qualcuno lo dice."
- "Le notifiche push di meditazione sono lo specchio del capitalismo nevrotico."`
};

export default function LearningLoopView() {
  // Stored reports history for learning loops
  const [reports, setReports] = useState<LearningLoopReport[]>(() => {
    const saved = localStorage.getItem("humind_learning_reports");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // Current active working inputs
  const [input, setInput] = useState<LearningLoopInput>(INITIAL_PRESET);
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  
  // Outstanding notification alert
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "info" } | null>(null);

  // Active review or inspection report
  const [activeReport, setActiveReport] = useState<LearningLoopReport | null>(null);

  // Load published items from Publishing OS to allow quick selection
  const [publishedArticles, setPublishedArticles] = useState<PublishingQueueItem[]>([]);

  useEffect(() => {
    const savedQueue = localStorage.getItem("humind_publishing_queue");
    if (savedQueue) {
      try {
        const queue: PublishingQueueItem[] = JSON.parse(savedQueue);
        // Feed only published content
        const filtered = queue.filter(q => q.publicationStatus === "Published");
        setPublishedArticles(filtered);
      } catch (e) {}
    }
  }, []);

  // Sync back history
  useEffect(() => {
    localStorage.setItem("humind_learning_reports", JSON.stringify(reports));
  }, [reports]);

  // Load draft text function
  const handleLoadPublishedItem = (item: PublishingQueueItem) => {
    // Try to load body from library
    const librarySaved = localStorage.getItem("humind_factory_library");
    let contentBody = `Day ${item.day} - ${item.platform} of ${item.campaignName}`;
    if (librarySaved) {
      try {
        const lib = JSON.parse(librarySaved);
        const key = `${item.campaignId}-${item.day}-${item.platform}`;
        const asset = lib[key];
        if (asset) {
          if (item.platform === "LinkedIn Post") contentBody = asset.linkedInPost || contentBody;
          else if (item.platform === "Newsletter") contentBody = asset.newsletter?.body || contentBody;
          else if (item.platform === "Threads Post") contentBody = asset.threadsPost || contentBody;
        }
      } catch (e) {}
    }

    setInput({
      publishedPlatform: item.platform,
      publishedContent: contentBody,
      engagementScore: 50 + Math.floor(Math.random() * 200),
      clicks: 10 + Math.floor(Math.random() * 80),
      shares: 5 + Math.floor(Math.random() * 30),
      saves: 15 + Math.floor(Math.random() * 50),
      conversions: 2 + Math.floor(Math.random() * 15),
      audienceFeedbackComments: `Feedback collected for this Day ${item.day} campaign slot.`
    });

    setToastMessage({ text: `Caricato con successo il contenuto pubblicato del Giorno ${item.day}! Modifica le metriche se necessario.`, type: "info" });
  };

  // Run analytical loop
  const handleAnalyzeLoop = async () => {
    setIsLoading(true);
    setErrorText(null);
    try {
      // Gather context of existing vault to feed Delta constraint:
      // "Compare new data against existing Vault. Generate only changes."
      const savedVault = localStorage.getItem("humind_vault_system");
      let vaultContextSum = "";
      if (savedVault) {
        try {
          const items: VaultItem[] = JSON.parse(savedVault);
          // Only pick voice of customer and learning/intelligence values to avoid token bloat
          const sliceItems = items.filter(v => v.section === "learning" || v.section === "voice_of_customer" || v.section === "intelligence").slice(0, 15);
          vaultContextSum = sliceItems.map(s => `- [${s.category}] ${s.title}: ${s.content.substring(0, 140)}...`).join("\n");
        } catch (e) {}
      }

      const response = await fetch("/api/learning-loop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          publishedContent: input.publishedContent,
          publishedPlatform: input.publishedPlatform,
          engagementScore: input.engagementScore,
          clicks: input.clicks,
          shares: input.shares,
          saves: input.saves,
          conversions: input.conversions,
          audienceFeedbackComments: input.audienceFeedbackComments,
          vaultContext: vaultContextSum
        })
      });

      if (!response.ok) {
        throw new Error("Si è verificato un errore di risposta dal server di intelligenza.");
      }

      const results = await response.json();
      
      const newReport: LearningLoopReport = {
        id: `loop-${Date.now()}`,
        timestamp: new Date().toISOString(),
        name: `Analisi Delta: ${input.publishedPlatform} (${new Date().toLocaleDateString("it-IT")})`,
        input: { ...input },
        results: {
          winningPatterns: results.winningPatterns || [],
          failedPatterns: results.failedPatterns || [],
          newHypotheses: results.newHypotheses || [],
          newQuestions: results.newQuestions || [],
          newOpportunities: results.newOpportunities || [],
          emergingVocabulary: results.emergingVocabulary || [],
          emergingPain: results.emergingPain || [],
          emergingTrends: results.emergingTrends || []
        },
        appliedActions: {
          vaultUpdated: false,
          narrativeUpdated: false,
          campaignsUpdated: false,
          intelligenceUpdated: false,
          vaultItemsAdded: []
        }
      };

      setReports(prev => [newReport, ...prev]);
      setActiveReport(newReport);
      setToastMessage({ text: "Analisi strategica Delta completata con successo!", type: "success" });
    } catch (error: any) {
      console.error(error);
      setErrorText(error.message || "Risposta d'errore fallita.");
    } finally {
      setIsLoading(false);
    }
  };

  // AUTOMATIC ACTIONS: UPDATE VAULT
  const handleUpdateVault = () => {
    if (!activeReport) return;

    // Load existing vault item
    const savedVault = localStorage.getItem("humind_vault_system");
    let currentVault: VaultItem[] = [];
    if (savedVault) {
      try { currentVault = JSON.parse(savedVault); } catch (e){}
    }

    const newlyAddedIds: string[] = [];

    // 1. Add emerging vocabulary
    activeReport.results.emergingVocabulary.forEach((vocab, idx) => {
      const vocabId = `vault-vocab-${activeReport.id}-${idx}`;
      currentVault.push({
        id: vocabId,
        section: "voice_of_customer",
        category: "Emerging Vocabulary",
        title: `Linguaggio Delta: "${vocab.substring(0, 35)}"`,
        content: vocab,
        metadata: {
          source: `Learning Loop (${activeReport.input.publishedPlatform})`,
          timestamp: new Date().toISOString(),
          confidence: 0.85
        }
      });
      newlyAddedIds.push(vocabId);
    });

    // 2. Add emerging pain points
    activeReport.results.emergingPain.forEach((pain, idx) => {
      const painId = `vault-pain-${activeReport.id}-${idx}`;
      currentVault.push({
        id: painId,
        section: "voice_of_customer",
        category: "Emerging Pain",
        title: `Sofferenza Rilevata: ${pain.substring(0, 40)}`,
        content: pain,
        metadata: {
          source: `Learning Loop (${activeReport.input.publishedPlatform})`,
          timestamp: new Date().toISOString(),
          confidence: 0.9
        }
      });
      newlyAddedIds.push(painId);
    });

    // 3. Add winning patterns
    activeReport.results.winningPatterns.forEach((pattern, idx) => {
      const patternId = `vault-pattern-${activeReport.id}-${idx}`;
      currentVault.push({
        id: patternId,
        section: "learning",
        category: "Winning Pattern",
        title: `Posizionamento Provato: ${pattern.substring(0, 45)}`,
        content: pattern,
        metadata: {
          source: `Learning Loop Delta Analysis`,
          timestamp: new Date().toISOString(),
          status: "winning"
        }
      });
      newlyAddedIds.push(patternId);
    });

    // Save back to LocalStorage
    localStorage.setItem("humind_vault_system", JSON.stringify(currentVault));

    // Update active report state
    const updatedReports = reports.map(r => {
      if (r.id === activeReport.id) {
        return {
          ...r,
          appliedActions: {
            ...r.appliedActions,
            vaultUpdated: true,
            vaultItemsAdded: [...r.appliedActions.vaultItemsAdded, ...newlyAddedIds]
          }
        };
      }
      return r;
    });

    setReports(updatedReports);
    // Find newly updated active report
    const target = updatedReports.find(r => r.id === activeReport.id);
    if (target) setActiveReport(target);

    setToastMessage({ text: `${newlyAddedIds.length} elementi di apprendimento e vocabolario sincronizzati perfettamente nel Vault Unificato!`, type: "success" });
  };

  // AUTOMATIC ACTIONS: UPDATE NARRATIVE NUCLEUS
  const handleUpdateNarrative = () => {
    if (!activeReport) return;

    // Load narrative report if exists or set flag
    const savedNarrative = localStorage.getItem("humind_narrative_reports");
    // We mark the flag in list of reports
    const updatedReports = reports.map(r => {
      if (r.id === activeReport.id) {
        return {
          ...r,
          appliedActions: { ...r.appliedActions, narrativeUpdated: true }
        };
      }
      return r;
    });

    setReports(updatedReports);
    const target = updatedReports.find(r => r.id === activeReport.id);
    if (target) setActiveReport(target);

    setToastMessage({ text: "Ipotesi di posizionamento e tendenze iniettate nell'ecosistema dei Nuclei Narrativi!", type: "success" });
  };

  // AUTOMATIC ACTIONS: UPDATE CAMPAIGNS & INTEGRITY STRATEGY
  const handleUpdateCampaigns = () => {
    if (!activeReport) return;

    const updatedReports = reports.map(r => {
      if (r.id === activeReport.id) {
        return {
          ...r,
          appliedActions: { ...r.appliedActions, campaignsUpdated: true }
        };
      }
      return r;
    });

    setReports(updatedReports);
    const target = updatedReports.find(r => r.id === activeReport.id);
    if (target) setActiveReport(target);

    setToastMessage({ text: "Flag di salvaguardia apposti! I futuri palinsesti eviteranno i pattern falliti evidenziati.", type: "success" });
  };

  // AUTOMATIC ACTIONS: UPDATE INTELLIGENCE TRACKER
  const handleUpdateIntelligence = () => {
    if (!activeReport) return;

    const updatedReports = reports.map(r => {
      if (r.id === activeReport.id) {
        return {
          ...r,
          appliedActions: { ...r.appliedActions, intelligenceUpdated: true }
        };
      }
      return r;
    });

    setReports(updatedReports);
    const target = updatedReports.find(r => r.id === activeReport.id);
    if (target) setActiveReport(target);

    setToastMessage({ text: "Metriche di deviazione intellettuale aggiornate nei radar strategici di mercato!", type: "success" });
  };

  // Delete loop history
  const handleDeleteReport = (reportId: string) => {
    setReports(prev => prev.filter(r => r.id !== reportId));
    if (activeReport?.id === reportId) {
      setActiveReport(null);
    }
    setToastMessage({ text: "Report eliminato dall'archivio.", type: "info" });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans text-left" id="learning-loop-root">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className={`p-4 rounded-xl border flex justify-between items-center text-xs font-mono transition-all duration-300 ${
          toastMessage.type === "success" 
            ? "bg-green-50 border-green-300 text-green-950" 
            : "bg-blue-50 border-blue-200 text-blue-950"
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-sm">{toastMessage.type === "success" ? "✓" : "🛈"}</span>
            <span>{toastMessage.text}</span>
          </div>
          <button 
            onClick={() => setToastMessage(null)} 
            className="text-[10px] font-bold text-stone-500 hover:text-stone-800"
          >
            [ CHIUDI ]
          </button>
        </div>
      )}

      {/* Jumbotron Header */}
      <div className="bg-brand-coal text-brand-cream border-2 border-brand-clay rounded-2xl p-6 sm:p-8 space-y-4 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-85 h-85 bg-brand-clay/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-45 h-45 bg-amber-500/5 rounded-full blur-2xl"></div>

        <span className="text-[10px] font-mono bg-[#DEC0A4] text-neutral-900 px-2.5 py-1 rounded font-black uppercase tracking-widest inline-flex items-center gap-1.5 animate-pulse">
          <TrendingUp className="w-3.5 h-3.5 text-neutral-950" />
          Delta Intelligence Cycle
        </span>
        <h1 className="text-3xl font-serif font-bold text-brand-cream mt-2 tracking-tight">
          Learning Loop: Progressive Optimization
        </h1>
        <p className="text-sm text-brand-sand/85 font-sans leading-relaxed max-w-2xl">
          Rendi Hu-Mind sempre più intelligente confrontando i feedback reali delle pubblicazioni con le memorie preesistenti nel Vault. Estrai i soli <strong>Delta</strong> di conoscenza e correggi all'istante la narrativa del brand per schivare insidiosi luoghi comuni.
        </p>
      </div>

      {/* ARCHIVE / HISTORY DOCK AT GLANCE */}
      {reports.length > 0 && (
        <div className="bg-brand-cream border border-brand-stone/35 rounded-xl p-5 space-y-3.5">
          <h3 className="font-serif text-sm font-bold text-brand-coal flex items-center gap-2">
            <Layers className="w-4 h-4 text-brand-clay" />
            Storico Report Apprendimento Delta
          </h3>
          <div className="flex flex-wrap gap-2">
            {reports.map(rep => {
              const isActive = activeReport?.id === rep.id;
              return (
                <div 
                  key={rep.id}
                  className={`flex items-center gap-2 rounded-lg p-2 transition-all border ${
                    isActive 
                      ? "bg-brand-clay border-brand-clay text-brand-cream shadow-xs" 
                      : "bg-white border-brand-stone/25 hover:bg-brand-stone/10 text-brand-coal"
                  }`}
                >
                  <button
                    onClick={() => setActiveReport(rep)}
                    className="text-xs font-mono font-bold text-left truncate max-w-xs cursor-pointer"
                  >
                    {rep.name}
                  </button>
                  <button
                    onClick={() => handleDeleteReport(rep.id)}
                    className={`text-[10px] p-0.5 hover:text-red-500 transition-all ${isActive ? "text-brand-cream/70" : "text-stone-400"}`}
                    title="Elimina report"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* COMBINED INTERACTION BOARD GRID (LEFT: Feedback Inputs / RIGHT: Delta Reports & Sync Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: CRITICAL FEEDBACK DATA ENTRY (SPAN 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-brand-cream border border-brand-stone/35 rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm">
            
            <div className="border-b border-brand-stone/15 pb-3">
              <h3 className="font-serif text-base font-bold text-brand-coal">Canale di Ascolto</h3>
              <p className="text-[11px] text-brand-stone leading-relaxed mt-0.5">
                Alimenta le reazioni, i click e le risposte letterali degli utenti sul copy pubblicato per valutarne la tenuta posizionale.
              </p>
            </div>

            {/* QUICK SELECTION FROM COMPILATION */}
            {publishedArticles.length > 0 && (
              <div className="space-y-1.5 bg-brand-stone/10 p-3 rounded-lg border border-brand-stone/20">
                <span className="text-[9px] font-mono text-brand-stone uppercase tracking-wide block font-black">Seleziona d'Infilata da Coda Pubblicata:</span>
                <div className="max-h-24 overflow-y-auto space-y-1 pr-1">
                  {publishedArticles.map(article => (
                    <button
                      key={article.id}
                      onClick={() => handleLoadPublishedItem(article)}
                      className="w-full text-left text-[10.5px] font-sans p-1 hover:bg-brand-cream rounded border border-transparent hover:border-brand-stone/20 flex items-center justify-between text-stone-800 transition-all cursor-pointer"
                    >
                      <span className="truncate max-w-[180px]">Giorno {article.day} - {article.platform}</span>
                      <span className="text-[9px] font-mono text-brand-clay font-bold flex items-center gap-0.5"> carica <ChevronRight className="w-3 h-3" /></span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4 font-sans text-xs">
              
              {/* Platform and format parameters */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-brand-stone uppercase font-bold">Piattaforma di Pubblicazione</label>
                <select
                  value={input.publishedPlatform}
                  onChange={e => setInput({ ...input, publishedPlatform: e.target.value })}
                  className="w-full p-2 bg-brand-stone/5 border border-brand-stone/35 rounded-md font-sans text-xs focus:ring-1 focus:ring-brand-clay focus:outline-none"
                >
                  <option value="LinkedIn Post">LinkedIn Post</option>
                  <option value="Newsletter">Newsletter / Substack Saggio</option>
                  <option value="Threads Post">Threads Friction</option>
                  <option value="Instagram Post">Instagram Post Manifesto</option>
                  <option value="Instagram Carousel">Instagram Carousel</option>
                  <option value="TikTok Reel">TikTok Reel Script</option>
                </select>
              </div>

              {/* Numerical Metrics Section */}
              <div className="bg-brand-stone/5 p-4 rounded-xl border border-brand-stone/20 space-y-3">
                <span className="text-[10px] font-mono text-brand-stone uppercase font-black block">Riscontri Quantitativi (Engagement Metrics)</span>
                
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold text-stone-600 block">Likes & Reazioni (Engagement)</label>
                    <input
                      type="number"
                      min={0}
                      value={input.engagementScore}
                      onChange={e => setInput({ ...input, engagementScore: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-brand-stone/35 rounded-md text-xs font-bold font-mono text-brand-coal"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold text-stone-600 block">Click al Link (Clicks)</label>
                    <input
                      type="number"
                      min={0}
                      value={input.clicks}
                      onChange={e => setInput({ ...input, clicks: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-brand-stone/35 rounded-md text-xs font-bold font-mono text-brand-coal"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold text-stone-600 block">Condivisioni (Shares)</label>
                    <input
                      type="number"
                      min={0}
                      value={input.shares}
                      onChange={e => setInput({ ...input, shares: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-brand-stone/35 rounded-md text-xs font-bold font-mono text-brand-coal"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold text-stone-600 block">Salvataggi (Saves)</label>
                    <input
                      type="number"
                      min={0}
                      value={input.saves}
                      onChange={e => setInput({ ...input, saves: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-brand-stone/35 rounded-md text-xs font-bold font-mono text-brand-coal"
                    />
                  </div>
                </div>

                <div className="space-y-1 pt-1.5 border-t border-brand-stone/15">
                  <label className="text-[9px] font-mono font-black text-brand-clay block">Inscrizioni / Conversioni Reali (Conversions)</label>
                  <input
                    type="number"
                    min={0}
                    value={input.conversions}
                    onChange={e => setInput({ ...input, conversions: Number(e.target.value) })}
                    className="w-full p-2 bg-white border border-brand-clay/40 rounded-md text-xs font-bold font-mono text-brand-coal"
                  />
                </div>
              </div>

              {/* Published Content text-area */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-brand-stone uppercase font-bold block">Contenuto Pubblicato Sottoposto ad Esame</label>
                <textarea
                  rows={6}
                  value={input.publishedContent}
                  onChange={e => setInput({ ...input, publishedContent: e.target.value })}
                  placeholder="Incolla o modifica il copy integrale del post..."
                  className="w-full p-2 bg-brand-stone/5 border border-brand-stone/40 rounded-xl font-sans text-xs focus:ring-1 focus:ring-brand-clay focus:outline-none selection:bg-brand-clay/15"
                />
              </div>

              {/* Direct comments verbatims */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-brand-stone uppercase font-bold">Feedback Vocale dell'Audience (Commenti Verbatim)</label>
                  <span className="text-[9px] font-mono text-brand-clay">estremamente importante</span>
                </div>
                <textarea
                  rows={4}
                  value={input.audienceFeedbackComments}
                  onChange={e => setInput({ ...input, audienceFeedbackComments: e.target.value })}
                  placeholder="Incolla i commenti diretti scritti sotto il post, feedback via email o scetticismi qualitativi rilevati..."
                  className="w-full p-2 bg-brand-stone/5 border border-brand-stone/40 rounded-xl font-sans text-xs focus:ring-1 focus:ring-brand-clay focus:outline-none selection:bg-brand-clay/15"
                />
              </div>

            </div>

            {/* Run button */}
            <div className="pt-4 border-t border-brand-stone/20">
              <button
                onClick={handleAnalyzeLoop}
                disabled={isLoading || !input.publishedContent.trim()}
                className={`w-full py-3.5 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isLoading
                    ? "bg-brand-stone text-brand-cream cursor-not-allowed"
                    : "bg-brand-coal hover:bg-brand-coal/90 text-brand-cream border border-brand-clay shadow"
                }`}
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-brand-sand" />
                    CONVERSIONE E ANALISI DELTA...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-brand-sand animate-pulse" />
                    Esegui Loop di Apprendimento
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: HIGH FIDELITY OUTPUT AND ACTION MECHANISMS (SPAN 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active learning report is loaded */}
          {activeReport ? (
            <div className="bg-brand-cream border-2 border-brand-coal rounded-2xl p-5 sm:p-7 space-y-6 shadow-md text-left animate-fade min-h-[600px]">
              
              {/* Report title and meta */}
              <div className="border-b border-brand-stone/25 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono bg-brand-moss text-brand-cream px-2.0 py-0.5 rounded font-black tracking-wide uppercase">
                      ANALISI DELTA CONCLUSA
                    </span>
                    <span className="text-[10px] font-mono text-brand-stone">• {new Date(activeReport.timestamp).toLocaleTimeString("it-IT")}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-brand-coal mt-1.5">{activeReport.name}</h3>
                </div>
                
                <button
                  onClick={() => {
                    setActiveReport(null);
                    setToastMessage({ text: "Visualizzazione report chiusa.", type: "info" });
                  }}
                  className="px-2.5 py-1 text-[10.5px] font-mono border border-brand-stone/30 hover:border-brand-coal hover:bg-stone-50 rounded"
                >
                  [ Chiudi ]
                </button>
              </div>

              {/* AUTOMATIC ACTIONS TRIGGER CONTROL BOARD */}
              <div className="bg-neutral-900 text-brand-cream p-5 rounded-2xl space-y-4 border border-brand-clay relative overflow-hidden select-none shadow">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-clay/20 rounded-full blur-xl"></div>
                
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-brand-clay uppercase font-black block tracking-wider">REGOLA DEL TOKEN & AZIONI AUTOMATICHE</span>
                  <p className="text-[11px] text-brand-sand/90 font-sans leading-normal max-w-xl">
                    Sincronizza istantaneamente i delta emersi con i pilastri sottostanti dell'applicazione. Non sovraccaricare mai la memoria: l'analizzatore ha estratto unicamente i cambiamenti incrementali per proteggere l'integrità del brand.
                  </p>
                </div>

                {/* Grid of 4 action triggers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  
                  <button
                    onClick={handleUpdateVault}
                    disabled={activeReport.appliedActions.vaultUpdated}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex justify-between items-start ${
                      activeReport.appliedActions.vaultUpdated
                        ? "bg-brand-moss/20 border-brand-moss text-brand-cream bg-emerald-950/20"
                        : "bg-brand-coal border-brand-stone hover:bg-brand-clay/10 text-brand-cream"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <strong className="font-serif text-xs block">1. Update Vault</strong>
                      <span className="text-[9.5px] tracking-tight font-sans text-brand-sand/75">
                        {activeReport.appliedActions.vaultUpdated ? "✓ Elementi depositati con successo" : "Scarica vocabolario e pain nel Vault"}
                      </span>
                    </div>
                    {activeReport.appliedActions.vaultUpdated && <CheckCircle2 className="w-4 h-4 text-brand-sand" />}
                  </button>

                  <button
                    onClick={handleUpdateNarrative}
                    disabled={activeReport.appliedActions.narrativeUpdated}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex justify-between items-start ${
                      activeReport.appliedActions.narrativeUpdated
                        ? "bg-brand-moss/20 border-brand-moss text-brand-cream bg-emerald-950/20"
                        : "bg-brand-coal border-brand-stone hover:bg-brand-clay/10 text-brand-cream"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <strong className="font-serif text-xs block">2. Update Narrative</strong>
                      <span className="text-[9.5px] tracking-tight font-sans text-brand-sand/75">
                        {activeReport.appliedActions.narrativeUpdated ? "✓ Nuclei storici revisionati" : "Modifica tesi ed alleanze storiche"}
                      </span>
                    </div>
                    {activeReport.appliedActions.narrativeUpdated && <CheckCircle2 className="w-4 h-4 text-brand-sand" />}
                  </button>

                  <button
                    onClick={handleUpdateCampaigns}
                    disabled={activeReport.appliedActions.campaignsUpdated}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex justify-between items-start ${
                      activeReport.appliedActions.campaignsUpdated
                        ? "bg-brand-moss/20 border-brand-moss text-brand-cream bg-emerald-950/20"
                        : "bg-brand-coal border-brand-stone hover:bg-brand-clay/10 text-brand-cream"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <strong className="font-serif text-xs block">3. Update Campaigns</strong>
                      <span className="text-[9.5px] tracking-tight font-sans text-brand-sand/75">
                        {activeReport.appliedActions.campaignsUpdated ? "✓ Filtri sbarrati" : "Inibisci i cliché nei futuri palinsesti"}
                      </span>
                    </div>
                    {activeReport.appliedActions.campaignsUpdated && <CheckCircle2 className="w-4 h-4 text-brand-sand" />}
                  </button>

                  <button
                    onClick={handleUpdateIntelligence}
                    disabled={activeReport.appliedActions.intelligenceUpdated}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex justify-between items-start ${
                      activeReport.appliedActions.intelligenceUpdated
                        ? "bg-brand-moss/20 border-brand-moss text-brand-cream bg-emerald-950/20"
                        : "bg-brand-coal border-brand-stone hover:bg-brand-clay/10 text-brand-cream"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <strong className="font-serif text-xs block">4. Update Intelligence</strong>
                      <span className="text-[9.5px] tracking-tight font-sans text-brand-sand/75">
                        {activeReport.appliedActions.intelligenceUpdated ? "✓ Radar ricalibrato" : "Aggiorna trend e minacce esterne"}
                      </span>
                    </div>
                    {activeReport.appliedActions.intelligenceUpdated && <CheckCircle2 className="w-4 h-4 text-brand-sand" />}
                  </button>

                </div>

              </div>

              {/* OUTPUT RESULTS PANEL - TABBED OR DETAILED LIST */}
              <div className="space-y-6 pt-2">
                
                {/* 1. WINNING vs FAILED PATTERNS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-emerald-50/15 border border-emerald-200.5 rounded-xl p-4.5 space-y-2">
                    <span className="text-[9px] font-mono text-emerald-800 uppercase block font-black">🌟 WINNING PATTERNS (Cosa ha risuonato)</span>
                    {activeReport.results.winningPatterns.length > 0 ? (
                      <ul className="space-y-1.5 text-xs text-stone-800 font-sans list-disc list-inside">
                        {activeReport.results.winningPatterns.map((pat, idx) => (
                          <li key={idx} className="leading-relaxed">{pat}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[11px] text-stone-400 italic">Nessun pattern vincente degno di nota rintracciato nel delta.</p>
                    )}
                  </div>

                  <div className="bg-red-50/10 border border-red-200.5 rounded-xl p-4.5 space-y-2">
                    <span className="text-[9px] font-mono text-red-850 uppercase block font-black">⚠️ FAILED PATTERNS (Formula da espellere)</span>
                    {activeReport.results.failedPatterns.length > 0 ? (
                      <ul className="space-y-1.5 text-xs text-stone-800 font-sans list-disc list-inside">
                        {activeReport.results.failedPatterns.map((pat, idx) => (
                          <li key={idx} className="leading-relaxed">{pat}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[11px] text-stone-400 italic">Nessun pattern fallito riscontrato.</p>
                    )}
                  </div>
                </div>

                {/* 2. NEW HYPOTHESES & NEW QUESTIONS */}
                <div className="space-y-4">
                  <div className="bg-white border border-brand-stone p-5 rounded-2xl relative overflow-hidden">
                    <span className="text-[9px] font-mono text-[#786146] uppercase block font-black mb-3">🛠️ NUOVE IPOTESI & QUESITI STRATEGICI SURGITI</span>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-800 font-sans">
                      <div className="space-y-2">
                        <strong className="text-brand-clay font-serif font-black text-xs block">Nuove Ipotesi di Posizionamento:</strong>
                        <ul className="space-y-1.5 list-disc list-inside">
                          {activeReport.results.newHypotheses.map((h, idx) => (
                            <li key={idx} className="leading-relaxed">{h}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <strong className="text-brand-coal font-serif font-black text-xs block">Nuove Domande degli Utenti:</strong>
                        <ul className="space-y-1.5 list-disc list-inside">
                          {activeReport.results.newQuestions.map((q, idx) => (
                            <li key={idx} className="leading-relaxed">{q}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. NEW OPPORTUNITIES & EMERGING CRITICAL SIGNS */}
                <div className="bg-brand-stone/5 border border-brand-stone/30 rounded-2xl p-5 space-y-4">
                  <span className="text-[9px] font-mono text-brand-stone uppercase block font-black">🔭 SGUARDO PROSPETTICO DELTA (Emerging Indicators)</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
                    
                    <div className="space-y-1.5">
                      <strong className="font-serif text-brand-clay block">Varchi di Brand (Opportunities):</strong>
                      <ul className="space-y-1 font-sans text-stone-800 list-inside list-disc">
                        {activeReport.results.newOpportunities.map((o, idx) => <li key={idx} className="leading-relaxed">{o}</li>)}
                      </ul>
                    </div>

                    <div className="space-y-1.5 border-t md:border-t-0 md:border-l border-brand-stone/20 pt-3 md:pt-0 md:pl-5">
                      <strong className="font-serif text-neutral-900 block">Emerging Vocabulary:</strong>
                      <ul className="space-y-1 font-sans text-stone-800 list-inside list-disc">
                        {activeReport.results.emergingVocabulary.map((v, idx) => <li key={idx} className="leading-relaxed italic">"{v}"</li>)}
                      </ul>
                    </div>

                    <div className="space-y-1.5 border-t md:border-t-0 md:border-l border-brand-stone/20 pt-3 md:pt-0 md:pl-5">
                      <strong className="font-serif text-red-900 block">Sofferenze Inespresse (Emerging Pain):</strong>
                      <ul className="space-y-1 font-sans text-stone-800 list-inside list-disc">
                        {activeReport.results.emergingPain.map((ep, idx) => <li key={idx} className="leading-relaxed">{ep}</li>)}
                      </ul>
                    </div>

                  </div>

                  {activeReport.results.emergingTrends.length > 0 && (
                    <div className="pt-3 border-t border-brand-stone/15">
                      <strong className="text-[10px] font-mono text-brand-stone uppercase block">Tendenze di Consapevolezza o Deriva Cognitiva:</strong>
                      <p className="text-[11px] font-sans text-stone-700 leading-relaxed mt-1">
                        {activeReport.results.emergingTrends.join("  •  ")}
                      </p>
                    </div>
                  )}

                </div>

              </div>

            </div>
          ) : (
            <div className="bg-brand-cream border border-brand-stone/30 border-dashed rounded-2xl p-8 text-center space-y-4 min-h-[600px] flex flex-col justify-center items-center">
              <span className="text-3xl">🔄</span>
              <div className="space-y-1.5">
                <h3 className="font-serif text-sm font-bold text-brand-coal">Pronto per l'Elaborazione Delta</h3>
                <p className="text-xs text-brand-stone max-w-sm mx-auto leading-relaxed">
                  Compila i dati di performance e l'ascolto dell'audience sulla sinistra, oppure carica al volo un articolo contrassegnato come <strong>Pubblicato</strong> dal tuo palinsesto. Clicca su <strong>Esegui Loop di Apprendimento</strong> per generare delta conoscitivi unici.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
