import React, { useState, useEffect } from "react";
import { 
  ShieldAlert, Trash2, Plus, History, Sparkles, 
  ChevronRight, ArrowRight, AlertCircle, RefreshCw, 
  Eye, Heart, Clock, Users, Brain, FileText, CheckCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PainFinding, MarketOpportunity, PainFeatureProduct, PainRadarReport } from "../types";
import { PAIN_PRESETS } from "../presets_pain_radar";

const PAIN_LOADING_STEPS = [
  "Radiografando lo scompenso emotivo nascosto nei competitor...",
  "Decodificando i costi temporali e sociali delle auto-imposizioni...",
  "Purgando i cliché di coaching di Rosebud e finti rituali quotidiani...",
  "Mappando le crepe psicologiche negli store della concorrenza...",
  "Strutturando la risonanza strategica di Hu-Mind contro la dittatura delle streak..."
];

interface PainRadarViewProps {
  painVault: PainRadarReport[];
  selectedPainReportId: string;
  selectedPainReport: PainRadarReport | null;
  setSelectedPainReportId: (id: string) => void;
  setPainVault: React.Dispatch<React.SetStateAction<PainRadarReport[]>>;
  painDatasetName: string;
  setPainDatasetName: (name: string) => void;
  painRawText: string;
  setPainRawText: (text: string) => void;
  isGeneratingPainRadar: boolean;
  setIsGeneratingPainRadar: (val: boolean) => void;
  painActivePanelTab: "checklist" | "opportunities" | "features";
  setPainActivePanelTab: (tab: "checklist" | "opportunities" | "features") => void;
}

export default function PainRadarView({
  painVault,
  selectedPainReportId,
  selectedPainReport,
  setSelectedPainReportId,
  setPainVault,
  painDatasetName,
  setPainDatasetName,
  painRawText,
  setPainRawText,
  isGeneratingPainRadar,
  setIsGeneratingPainRadar,
  painActivePanelTab,
  setPainActivePanelTab
}: PainRadarViewProps) {
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Cycle loading step messages during generation
  useEffect(() => {
    let interval: any;
    if (isGeneratingPainRadar) {
      interval = setInterval(() => {
        setLoadingStepIndex((prev) => (prev + 1) % PAIN_LOADING_STEPS.length);
      }, 3500);
    } else {
      setLoadingStepIndex(0);
    }
    return () => clearInterval(interval);
  }, [isGeneratingPainRadar]);

  // Load a preset's text into input
  const applyPreset = (preset: typeof PAIN_PRESETS[0]) => {
    setPainDatasetName(preset.name);
    setPainRawText(preset.text);
    setErrorText(null);
  };

  // Submit data to server to analyze new pain findings
  const handleAnalyzePains = async () => {
    if (!painRawText.trim()) {
      setErrorText("Inserisci o applica un testo prima di lanciare il Radar degli Scompensi.");
      return;
    }
    setErrorText(null);
    setIsGeneratingPainRadar(true);

    try {
      const response = await fetch("/api/pain-radar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          datasetName: painDatasetName || "Dossier Scompensi Autonomo",
          text: painRawText
        })
      });

      if (!response.ok) {
        throw new Error(`Errore di comunicazione: ${response.statusText}`);
      }

      const reportData = await response.json();
      
      const newReport: PainRadarReport = {
        id: `report-${Date.now()}`,
        timestamp: new Date().toISOString(),
        datasetName: painDatasetName || "Dossier Estratto Autonomo",
        rawInputText: painRawText,
        topTenPains: reportData.topTenPains || [],
        topTenOpportunities: reportData.topTenOpportunities || [],
        topTenFeatures: reportData.topTenFeatures || []
      };

      setPainVault(prev => [newReport, ...prev]);
      setSelectedPainReportId(newReport.id);
      
      // Reset inputs
      setPainDatasetName("");
      setPainRawText("");
    } catch (err: any) {
      console.error(err);
      setErrorText(`Fallimento nel lanciare il Pain Radar: ${err.message || err}. Riprova.`);
    } finally {
      setIsGeneratingPainRadar(false);
    }
  };

  const handleDeleteReport = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Sei sicuro di voler distruggere questo report permanentemente d'intelligence?")) {
      const filtered = painVault.filter(r => r.id !== id);
      setPainVault(filtered);
      if (selectedPainReportId === id && filtered.length > 0) {
        setSelectedPainReportId(filtered[0].id);
      }
    }
  };

  return (
    <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden h-full gap-0 bg-brand-sand/30" id="pain-radar-workspace">
      
      {/* COLUMN 1: FORM INPUTS, PRESETS & DOSSIERS LIST (xl:col-span-4) */}
      <div className="xl:col-span-4 border-r border-brand-stone/60 flex flex-col h-full overflow-y-auto p-6 space-y-6 bg-brand-cream/40">
        
        {/* Title */}
        <div className="space-y-1">
          <span className="font-mono text-[9px] text-brand-clay uppercase tracking-widest font-bold block">MONITORAGGIO SCOMPENSI</span>
          <h3 className="text-xl font-serif text-brand-coal font-semibold">Pain Radar</h3>
          <p className="text-xs text-brand-moss leading-relaxed">
            Identifica le fratture psicologiche e i disagi reali degli utenti prima dei competitor. Cerca il dolore, non i desideri fittizi.
          </p>
        </div>

        {/* Input Panel */}
        <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-brand-stone/40 pb-2">
            <span className="text-[10px] font-mono font-bold text-brand-coal uppercase">Analizza Nuovo Materiale</span>
            <Sparkles className="w-3.5 h-3.5 text-brand-clay animate-pulse" />
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-mono font-semibold text-brand-moss mb-1 uppercase">Nome Dossier / Argomento</label>
              <input
                type="text"
                placeholder="es: Disertori della streak Stoic/Daylio"
                value={painDatasetName}
                onChange={(e) => setPainDatasetName(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-brand-stone focus:outline-none focus:border-brand-clay bg-brand-cream/80"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-semibold text-brand-moss mb-1 uppercase">Materiale Testuale (Post, Recensioni, Chat)</label>
              <textarea
                placeholder="Copia e incolla qui le recensioni store negative della concorrenza, i post disperati di Reddit o le note di dolore..."
                value={painRawText}
                onChange={(e) => setPainRawText(e.target.value)}
                rows={6}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-brand-stone focus:outline-none focus:border-brand-clay font-mono bg-brand-cream/80 resize-none leading-relaxed"
              />
            </div>

            {errorText && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex gap-2 items-start">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{errorText}</span>
              </div>
            )}

            <button
              onClick={handleAnalyzePains}
              disabled={isGeneratingPainRadar}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-display font-semibold flex items-center justify-center gap-2 transition-all ${
                isGeneratingPainRadar
                  ? "bg-brand-sand text-brand-clay cursor-not-allowed"
                  : "bg-brand-clay hover:bg-brand-clay/95 text-brand-cream hover:shadow-xs"
              }`}
            >
              {isGeneratingPainRadar ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Analisi in Corso...</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Esegui scansione del Dolore</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Presets Grid */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono font-bold text-brand-moss uppercase block tracking-wider">PRESET COMPRENSIVITÀ</span>
          <div className="space-y-2">
            {PAIN_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset)}
                className="w-full p-3 text-left rounded-xl bg-brand-cream/90 border border-brand-stone hover:bg-brand-cream hover:border-brand-clay/40 transition-all space-y-1 block shadow-2xs group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs font-semibold text-brand-coal group-hover:text-brand-clay transition-colors">{preset.name}</span>
                  <ChevronRight className="w-3 h-3 text-brand-moss" />
                </div>
                <div className="flex gap-2 items-center text-[10px] text-brand-moss">
                  <span className="font-mono bg-brand-stone/40 px-1 rounded-sm">{preset.source}</span>
                  <span>•</span>
                  <span>{preset.competitors.join(", ")}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Permanent Vault Index */}
        <div className="space-y-3 flex-1 flex flex-col justify-end min-h-[160px]">
          <span className="text-[10px] font-mono font-bold text-brand-moss uppercase block tracking-wider">INTELLIGENCE VAULT PERMANENTE</span>
          <div className="space-y-2 overflow-y-auto max-h-[220px] pr-1">
            {painVault.length === 0 ? (
              <div className="text-center py-4 text-xs font-mono text-brand-moss italic">Nessun dossier in archivio</div>
            ) : (
              painVault.map((rep) => {
                const isActive = rep.id === selectedPainReportId;
                return (
                  <div
                    key={rep.id}
                    onClick={() => setSelectedPainReportId(rep.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between group ${
                      isActive 
                        ? "bg-brand-clay text-brand-cream border-brand-clay/35 shadow-2xs" 
                        : "bg-brand-cream/70 text-brand-coal/90 border-brand-stone/60 hover:bg-brand-cream hover:border-brand-stone"
                    }`}
                  >
                    <div className="space-y-0.5 max-w-[85%]">
                      <p className="font-semibold truncate">{rep.datasetName}</p>
                      <p className={`text-[9px] font-mono ${isActive ? "text-brand-sand" : "text-brand-moss"}`}>
                        {new Date(rep.timestamp).toLocaleDateString()} • {rep.topTenPains.length} Scompensi
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDeleteReport(rep.id, e)}
                      className={`p-1 rounded-md opacity-30 group-hover:opacity-100 hover:bg-red-100 hover:text-red-700 transition-all ${
                        isActive ? "text-brand-cream hover:bg-brand-clay/70" : "text-brand-coal"
                      }`}
                      title="Elimina"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

      {/* COLUMN 2: TABBED ANALYSIS ENGINE REPORT VIEW (xl:col-span-8) */}
      <div className="xl:col-span-8 flex flex-col h-full bg-brand-sand/15 overflow-hidden">
        
        {/* Loading Overlay State */}
        <AnimatePresence mode="wait">
          {isGeneratingPainRadar ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6 bg-brand-sand/40 h-full overflow-y-auto"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-t-2 border-brand-clay animate-spin" />
                <ShieldAlert className="w-6 h-6 text-brand-clay absolute top-5 left-5 animate-pulse" />
              </div>
              <div className="space-y-2 max-w-lg">
                <h4 className="text-sm font-mono font-bold text-brand-coal uppercase tracking-widest">Ingegneria di Posizionamento</h4>
                <p className="text-md font-serif text-brand-clay italic leading-relaxed min-h-[44px]">
                  &ldquo;{PAIN_LOADING_STEPS[loadingStepIndex]}&rdquo;
                </p>
                <div className="flex justify-center gap-1">
                  {PAIN_LOADING_STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        i === loadingStepIndex ? "bg-brand-clay w-3" : "bg-brand-stone"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : !selectedPainReport ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
              <ShieldAlert className="w-12 h-12 text-brand-moss stroke-[1.25]" />
              <div className="space-y-1">
                <h3 className="font-serif text-lg text-brand-coal font-medium">Nessun Radar Attivo</h3>
                <p className="text-xs text-brand-moss max-w-sm leading-relaxed">
                  Crea un dossier di scompensi incollando un testo grezzo oppure seleziona un report esistente dall&apos;Intelligence Vault per mappare i 10 punti di dolore dei competitor.
                </p>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col h-full overflow-hidden"
            >
              
              {/* Header Details of Selective Dossier */}
              <div className="bg-brand-cream border-b border-brand-stone/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex gap-2 items-center">
                    <span className="font-mono text-[9px] bg-brand-clay/10 text-brand-clay px-1.5 py-0.5 rounded-md font-bold uppercase">Radiazione Dolore Attiva</span>
                    <span className="text-[10px] text-brand-moss font-mono">{new Date(selectedPainReport.timestamp).toLocaleString()}</span>
                  </div>
                  <h2 className="text-xl font-serif text-brand-coal font-semibold">{selectedPainReport.datasetName}</h2>
                </div>
                
                {/* Visual statistics overview */}
                <div className="flex gap-2 p-3 bg-brand-sand/35 border border-brand-stone rounded-xl">
                  <div className="text-center px-4">
                    <span className="font-mono text-xs font-bold text-brand-clay block">{selectedPainReport.topTenPains.length}</span>
                    <span className="text-[9px] text-brand-moss uppercase tracking-widest font-mono">Scompensi</span>
                  </div>
                  <div className="border-l border-brand-stone/65" />
                  <div className="text-center px-4">
                    <span className="font-mono text-xs font-bold text-brand-clay block">
                      {Math.round(selectedPainReport.topTenPains.reduce((acc, p) => acc + p.severityScore, 0) / (selectedPainReport.topTenPains.length || 1))}
                    </span>
                    <span className="text-[9px] text-brand-moss uppercase tracking-widest font-mono">Gravità Media</span>
                  </div>
                </div>
              </div>

              {/* Segment Nav Buttons */}
              <div className="bg-brand-cream border-b border-brand-stone/40 px-6 py-2 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPainActivePanelTab("checklist")}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-medium transition-all ${
                      painActivePanelTab === "checklist"
                        ? "bg-brand-sand text-brand-coal border-b-2 border-brand-clay"
                        : "text-brand-moss hover:bg-brand-sand/40"
                    }`}
                  >
                    Top 10 Scompensi & Costi
                  </button>
                  <button
                    onClick={() => setPainActivePanelTab("opportunities")}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-medium transition-all ${
                      painActivePanelTab === "opportunities"
                        ? "bg-brand-sand text-brand-coal border-b-2 border-brand-clay"
                        : "text-brand-moss hover:bg-brand-sand/40"
                    }`}
                  >
                    Top 10 Contrattacchi
                  </button>
                  <button
                    onClick={() => setPainActivePanelTab("features")}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-medium transition-all ${
                      painActivePanelTab === "features"
                        ? "bg-brand-sand text-brand-coal border-b-2 border-brand-clay"
                        : "text-brand-moss hover:bg-brand-sand/40"
                    }`}
                  >
                    Top 10 Ingegneria Prodotto
                  </button>
                </div>
                
                <span className="text-[9px] font-mono text-brand-moss hidden md:inline">ANALIZZATORE SPETTRALE DI DOLORE AVANZATO</span>
              </div>

              {/* Inner Tab Panels */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* TAB 1: TOP 10 PAINS & COSTS */}
                {painActivePanelTab === "checklist" && (
                  <div className="space-y-5 animate-fade">
                    
                    <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start shadow-2xs">
                      <FileText className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">La Mappa degli Scompensi Psicosociali</h4>
                        <p className="text-xs text-brand-moss leading-relaxed">
                          La concorrenza sconfigge gli utenti imponendo ritmi robotici. Di seguito mapparemo i primi 10 dolori effettivi ordinati per severità psicologica.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {selectedPainReport.topTenPains.map((pain, index) => (
                        <div
                          key={pain.id || index}
                          className="bg-brand-cream border border-brand-stone rounded-2xl p-5 space-y-4 shadow-3xs"
                        >
                          {/* Title with index & score */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-stone/40 pb-3">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs text-brand-clay font-bold w-6 h-6 flex items-center justify-center bg-brand-clay/10 rounded-full">
                                {index + 1}
                              </span>
                              <h4 className="text-sm font-serif font-semibold text-brand-coal">{pain.title}</h4>
                            </div>
                            
                            {/* Severity gauge bar */}
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] font-mono text-brand-moss uppercase">Gravità psicologica:</span>
                              <div className="flex items-center gap-1.5">
                                <div className="w-20 bg-brand-stone h-1.5 rounded-full overflow-hidden">
                                  <div
                                    className="bg-brand-clay h-full"
                                    style={{ width: `${(pain.severityScore / 10) * 100}%` }}
                                  />
                                </div>
                                <span className="font-mono text-xs font-bold text-brand-clay">{pain.severityScore}/10</span>
                              </div>
                            </div>
                          </div>

                          {/* Raw Quote */}
                          <blockquote className="border-l-2 border-brand-clay/40 bg-brand-sand/20 p-3 rounded-r-lg text-xs font-serif italic text-brand-coal relative">
                            &ldquo;{pain.verbatimSource}&rdquo;
                            <span className="block text-[10px] font-mono text-brand-moss mt-1.5 normal-case not-italic">
                              — Fonte: {pain.sourceAppOrChannel}
                            </span>
                          </blockquote>

                          {/* Dual Pain Perspective */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                            <div className="p-3 bg-brand-sand/10 border border-brand-stone/50 rounded-xl space-y-1">
                              <span className="text-[9px] font-mono font-bold text-brand-clay uppercase block tracking-wider">Dolore Esplicito</span>
                              <p className="text-xs text-brand-coal leading-relaxed">{pain.explicitPain}</p>
                            </div>
                            <div className="p-3 bg-brand-sand/15 border border-brand-stone/50 rounded-xl space-y-1">
                              <span className="text-[9px] font-mono font-bold text-brand-moss uppercase block tracking-wider">Verità Sommersa (Dolore Latente)</span>
                              <p className="text-xs text-brand-coal leading-relaxed">{pain.hiddenPain}</p>
                            </div>
                          </div>

                          {/* 4 Dimensional Costs Bento Grid */}
                          <div className="border-t border-brand-stone/40 pt-3">
                            <span className="text-[9px] font-mono font-bold text-brand-moss uppercase block tracking-wider mb-2.5">
                              L&apos;Impatto Multidimensionale del Dolore (Costo Psicosociale)
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                              
                              <div className="p-3 bg-brand-cream border border-brand-stone/60 rounded-xl space-y-1">
                                <div className="flex gap-1.5 items-center">
                                  <Heart className="w-3.5 h-3.5 text-brand-clay shrink-0" />
                                  <span className="text-[9px] font-mono font-bold text-brand-coal uppercase">Costo Emotivo</span>
                                </div>
                                <p className="text-[11px] text-brand-moss leading-relaxed">{pain.emotionalCost}</p>
                              </div>

                              <div className="p-3 bg-brand-cream border border-brand-stone/60 rounded-xl space-y-1">
                                <div className="flex gap-1.5 items-center">
                                  <Clock className="w-3.5 h-3.5 text-brand-clay shrink-0" />
                                  <span className="text-[9px] font-mono font-bold text-brand-coal uppercase">Costo Temporale</span>
                                </div>
                                <p className="text-[11px] text-brand-moss leading-relaxed">{pain.timeCost}</p>
                              </div>

                              <div className="p-3 bg-brand-cream border border-brand-stone/60 rounded-xl space-y-1">
                                <div className="flex gap-1.5 items-center">
                                  <Users className="w-3.5 h-3.5 text-brand-clay shrink-0" />
                                  <span className="text-[9px] font-mono font-bold text-brand-coal uppercase">Costo Sociale</span>
                                </div>
                                <p className="text-[11px] text-brand-moss leading-relaxed">{pain.socialCost}</p>
                              </div>

                              <div className="p-3 bg-brand-cream border border-brand-stone/60 rounded-xl space-y-1">
                                <div className="flex gap-1.5 items-center">
                                  <Brain className="w-3.5 h-3.5 text-brand-clay shrink-0" />
                                  <span className="text-[9px] font-mono font-bold text-brand-coal uppercase">Costo Psicologico</span>
                                </div>
                                <p className="text-[11px] text-brand-moss leading-relaxed">{pain.psychologicalCost}</p>
                              </div>

                            </div>
                          </div>

                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* TAB 2: TOP 10 MARKET OPPORTUNITIES */}
                {painActivePanelTab === "opportunities" && (
                  <div className="space-y-5 animate-fade">
                    
                    <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start shadow-2xs">
                      <Sparkles className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">Il Contrattacco di Posizionamento</h4>
                        <p className="text-xs text-brand-moss leading-relaxed">
                          La conversione degli insoddisfatti dei competitor in convinti adepti del Manifesto Hu-Mind. Le prime 10 opportunità d&apos;attacco commerciale identificate.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {selectedPainReport.topTenOpportunities.map((opp, index) => (
                        <div
                          key={opp.id || index}
                          className="bg-brand-cream border border-brand-stone rounded-2xl p-5 space-y-3 shadow-3xs"
                        >
                          <div className="flex gap-2 items-center border-b border-brand-stone/40 pb-2">
                            <span className="font-mono text-xs text-brand-clay font-bold w-5 h-5 flex items-center justify-center bg-brand-clay/10 rounded-full">
                              {index + 1}
                            </span>
                            <h4 className="text-sm font-serif font-semibold text-brand-coal">{opp.title}</h4>
                          </div>

                          <div className="space-y-2">
                            <div className="text-xs text-brand-moss leading-relaxed">
                              <span className="font-bold text-brand-coal">Dolore Aggredito: </span>
                              {opp.painTargeted}
                            </div>
                            
                            <div className="p-3.5 bg-brand-sand/15 border-l-2 border-brand-clay rounded-r-xl space-y-1">
                              <span className="text-[9px] font-mono font-bold text-brand-clay block uppercase tracking-wider">Contrattacco e Strategia Militare Hu-Mind</span>
                              <p className="text-xs text-brand-coal leading-relaxed">{opp.huMindDifferentiationStrategy}</p>
                            </div>
                            
                            {/* Claim/Anti-slogan block */}
                            <div className="bg-brand-sand/35 border border-dashed border-brand-moss/45 p-3 rounded-xl flex items-center justify-between">
                              <div className="space-y-0.5">
                                <span className="text-[8px] font-mono font-bold text-brand-moss uppercase block">CLAIM PROCOCATIVO DI POSIZIONAMENTO</span>
                                <span className="text-[11px] font-serif font-bold italic text-brand-clay">&ldquo;{opp.antiSloganAlternative}&rdquo;</span>
                              </div>
                              <span className="text-[9.5px] font-mono text-brand-moss uppercase shrink-0 border border-brand-stone px-1 py-0.5 rounded-sm">Anti-Slogan</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* TAB 3: TOP 10 FEATURES */}
                {painActivePanelTab === "features" && (
                  <div className="space-y-5 animate-fade">
                    
                    <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start shadow-2xs">
                      <Brain className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">L&apos;Ingegneria del Silenzio ed Ascolto</h4>
                        <p className="text-xs text-brand-moss leading-relaxed">
                          Soluzioni prodotto d&apos;eccellenza che non truccano l&apos;esperienza utente. Le prime 10 caratteristiche letterarie spoglie raccordate per priorità.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {selectedPainReport.topTenFeatures.map((feat, index) => (
                        <div
                          key={feat.id || index}
                          className="bg-brand-cream border border-brand-stone rounded-2xl p-5 space-y-3.5 shadow-3xs"
                        >
                          {/* Title with Priority badge */}
                          <div className="flex justify-between items-center border-b border-brand-stone/40 pb-2">
                            <div className="flex gap-2 items-center">
                              <span className="font-mono text-xs text-brand-clay font-bold w-5 h-5 flex items-center justify-center bg-brand-clay/10 rounded-full">
                                {index + 1}
                              </span>
                              <h4 className="text-sm font-sans font-bold text-brand-coal">{feat.name}</h4>
                            </div>
                            
                            <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md ${
                              feat.priority === "CRITICAL"
                                ? "bg-red-100 text-red-700"
                                : feat.priority === "HIGH"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-brand-stone text-brand-moss"
                            }`}>
                              {feat.priority}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs text-brand-coal leading-relaxed">{feat.description}</p>
                            
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] pt-1 border-t border-brand-stone/30">
                              <div>
                                <span className="font-mono font-bold text-brand-moss">Pain Contrastato: </span>
                                <span className="text-brand-coal font-serif italic">{feat.painAddressed}</span>
                              </div>
                              
                              {/* Free of hype literal label */}
                              <div className="flex items-center gap-1.5 bg-brand-stone/40 px-2 py-1 rounded-lg">
                                <span className="text-[9px] font-mono text-brand-clay uppercase">LABEL ITALIANA LIBERA DA SLOP:</span>
                                <span className="font-sans font-bold text-brand-coal text-[11px]">{feat.humbleLiteralLabel}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                )}

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
