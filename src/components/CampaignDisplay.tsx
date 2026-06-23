import React, { useState } from "react";
import { 
  Instagram, Mail, Linkedin, FileText, Compass, 
  HelpCircle, Copy, CheckCircle, ChevronLeft, ChevronRight,
  TrendingUp, Shield, MessageSquare, BookOpen, Send, Sparkles, RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MarketingCampaign, InstagramHook, CarouselSlide, ReelScene, MarketingAngle, PerceivedBenefit, CounterObjection } from "../types";

interface CampaignDisplayProps {
  key?: string | number;
  campaign: MarketingCampaign;
  onRevision: (revisionText: string) => void;
  isGenerating: boolean;
  onUpdateCampaign: (updatedCampaign: MarketingCampaign) => void;
}

export default function CampaignDisplay({ campaign, onRevision, isGenerating, onUpdateCampaign }: CampaignDisplayProps) {
  const [activeTab, setActiveTab] = useState<"instagram" | "digital" | "professional" | "strategy" | "optimizzazione" | "flywheel">("instagram");
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});
  
  // Sub-tabs states
  const [currentCarouselSlide, setCurrentCarouselSlide] = useState(0);
  const [selectedHookIndex, setSelectedHookIndex] = useState(0);
  const [revisionInput, setRevisionInput] = useState("");

  // CRO Optimizer & Flywheel async states
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isFlywheeling, setIsFlywheeling] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  // Active sub-tab under Flywheel tab
  const [flywheelSubTab, setFlywheelSubTab] = useState<"reels" | "carousel" | "newsletter" | "linkedin" | "blog" | "telegram" | "twitter">("reels");

  const runCROOptimization = async () => {
    setIsOptimizing(true);
    setLocalError(null);
    try {
      const response = await fetch("/api/conversion-optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaignData: campaign })
      });
      if (!response.ok) {
        throw new Error("Errore durante il calcolo dell'ottimizzazione conversione.");
      }
      const data = await response.json();
      onUpdateCampaign({
        ...campaign,
        conversionAnalysis: data
      });
    } catch (err: any) {
      setLocalError(err.message || "Impossibile calcolare il report CRO.");
    } finally {
      setIsOptimizing(false);
    }
  };

  const runFlywheelGeneration = async () => {
    setIsFlywheeling(true);
    setLocalError(null);
    try {
      const response = await fetch("/api/content-flywheel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          featureName: campaign.featureName, 
          featureDescription: campaign.featureDescription 
        })
      });
      if (!response.ok) {
        throw new Error("Errore durante l'elaborazione del volano multicanale.");
      }
      const data = await response.json();
      onUpdateCampaign({
        ...campaign,
        flywheel: data
      });
    } catch (err: any) {
      setLocalError(err.message || "Impossibile elaborare il volano contenuti.");
    } finally {
      setIsFlywheeling(false);
    }
  };

  const triggerCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedStates((prev) => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const handleRevisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revisionInput.trim() || isGenerating) return;
    onRevision(revisionInput);
    setRevisionInput("");
  };

  const currentHook = campaign.hooks[selectedHookIndex] || campaign.hooks[0];
  const currentSlide = campaign.carousel[currentCarouselSlide] || campaign.carousel[0];

  return (
    <div className="flex flex-col h-full bg-brand-cream border border-brand-stone rounded-2xl shadow-sm overflow-hidden" id="campaign-display-workspace">
      {/* Campaign Header */}
      <div className="bg-brand-sand border-b border-brand-stone p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-brand-clay font-semibold">Campagna Contenuti</span>
          <h2 className="text-2xl font-serif text-brand-coal font-medium mt-1 truncate max-w-lg">
            {campaign.featureName}
          </h2>
          <p className="text-xs text-brand-moss opacity-80 mt-0.5">
            Generata il {new Date(campaign.createdAt).toLocaleDateString('it-IT')} alle {new Date(campaign.createdAt).toLocaleTimeString('it-IT', {hour: '2-digit', minute:'2-digit'})}
          </p>
        </div>
        
        {/* Revision Indicator */}
        <div className="flex items-center gap-2 bg-brand-cream border border-brand-stone px-3 py-1.5 rounded-full text-xs text-brand-moss shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-brand-clay" />
          <span>Tono: <strong className="font-semibold text-brand-coal">Consapevole/Umano</strong></span>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex border-b border-brand-stone bg-brand-cream/80 overflow-x-auto">
        <button
          onClick={() => setActiveTab("instagram")}
          className={`flex items-center gap-2 px-6 py-4 text-sm font-display font-medium border-b-2 transition-all shrink-0 ${
            activeTab === "instagram"
              ? "border-brand-clay text-brand-clay bg-brand-sand/40"
              : "border-transparent text-brand-coal/65 hover:text-brand-coal hover:bg-brand-sand/20"
          }`}
          id="tab-instagram"
        >
          <Instagram className="w-4 h-4" />
          <span>Instagram (Hook, Post, Reel)</span>
        </button>
        <button
          onClick={() => setActiveTab("digital")}
          className={`flex items-center gap-2 px-6 py-4 text-sm font-display font-medium border-b-2 transition-all shrink-0 ${
            activeTab === "digital"
              ? "border-brand-clay text-brand-clay bg-brand-sand/40"
              : "border-transparent text-brand-coal/65 hover:text-brand-coal hover:bg-brand-sand/20"
          }`}
          id="tab-digital"
        >
          <Mail className="w-4 h-4" />
          <span>Canali Digital (Newsletter, Landing)</span>
        </button>
        <button
          onClick={() => setActiveTab("professional")}
          className={`flex items-center gap-2 px-6 py-4 text-sm font-display font-medium border-b-2 transition-all shrink-0 ${
            activeTab === "professional"
              ? "border-brand-clay text-brand-clay bg-brand-sand/40"
              : "border-transparent text-brand-coal/65 hover:text-brand-coal hover:bg-brand-sand/20"
          }`}
          id="tab-professional"
        >
          <Linkedin className="w-4 h-4" />
          <span>Professional & Founder</span>
        </button>
        <button
          onClick={() => setActiveTab("strategy")}
          className={`flex items-center gap-2 px-6 py-4 text-sm font-display font-medium border-b-2 transition-all shrink-0 ${
            activeTab === "strategy"
              ? "border-brand-clay text-brand-clay bg-brand-sand/40"
              : "border-transparent text-brand-coal/65 hover:text-brand-coal hover:bg-brand-sand/20"
          }`}
          id="tab-strategy"
        >
          <Compass className="w-4 h-4" />
          <span>Strategia & Obiezioni</span>
        </button>
        <button
          onClick={() => setActiveTab("optimizzazione")}
          className={`flex items-center gap-2 px-6 py-4 text-sm font-display font-medium border-b-2 transition-all shrink-0 ${
            activeTab === "optimizzazione"
              ? "border-brand-clay text-brand-clay bg-brand-sand/40"
              : "border-transparent text-brand-coal/65 hover:text-brand-coal hover:bg-brand-sand/20"
          }`}
          id="tab-optimize"
        >
          <TrendingUp className="w-4 h-4 text-emerald-600" />
          <span>CRO & Ottimizzatore</span>
        </button>
        <button
          onClick={() => setActiveTab("flywheel")}
          className={`flex items-center gap-2 px-6 py-4 text-sm font-display font-medium border-b-2 transition-all shrink-0 ${
            activeTab === "flywheel"
              ? "border-brand-clay text-brand-clay bg-brand-sand/40"
              : "border-transparent text-brand-coal/65 hover:text-brand-coal hover:bg-brand-sand/20"
          }`}
          id="tab-flywheel"
        >
          <RefreshCw className="w-4 h-4 text-amber-500" />
          <span>Content Flywheel (7 Canali)</span>
        </button>
      </div>

      {/* Tabs Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-brand-cream/30">
        
        {/* ================= INSTAGRAM TAB ================= */}
        {activeTab === "instagram" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Split layout for Hooks / Previews */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Hooks Selectors */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">1</span>
                    Instagram Hook & Angoli Visivi
                  </h3>
                  <p className="text-xs text-brand-moss opacity-75 mt-1">
                    Tre varianti di ganci narrativi calibrati per risuonare con chi cerca autenticità, evitando sensazionalismi.
                  </p>
                </div>

                <div className="space-y-3">
                  {campaign.hooks.map((hook, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedHookIndex(index)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        selectedHookIndex === index
                          ? "border-brand-clay bg-brand-cream ring-1 ring-brand-clay/30"
                          : "border-brand-stone bg-brand-sand/30 hover:bg-brand-sand/70"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-brand-clay font-medium">
                          Opzione #{index + 1}
                        </span>
                        {selectedHookIndex === index && (
                          <span className="w-2 h-2 rounded-full bg-brand-clay"></span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-brand-coal line-clamp-2">
                        "{hook.text}"
                      </p>
                    </button>
                  ))}
                </div>

                {/* Micro Strategy Panel */}
                <div className="p-4 bg-brand-sand/40 border border-brand-stone/60 rounded-xl space-y-3">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold">
                      Perché Funziona (Strategia Psicologica)
                    </h4>
                    <p className="text-xs text-brand-coal mt-1 italic leading-relaxed">
                      "{currentHook.strategy}"
                    </p>
                  </div>
                  <div className="pt-2 border-t border-brand-stone/40">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-brand-moss font-semibold">
                      Suggerimento Visivo
                    </h4>
                    <p className="text-xs text-brand-coal mt-1 leading-relaxed">
                      {currentHook.visualIdea}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: iOS Phone Mockup Preview */}
              <div className="lg:col-span-7 flex justify-center">
                <div className="w-full max-w-[340px] bg-brand-coal rounded-[40px] p-3 shadow-2xl border-4 border-brand-stone/40 flex-col relative overflow-hidden">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-36 bg-brand-coal rounded-b-xl z-20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-slate-900/40 mr-12"></div>
                    <div className="w-12 h-1 bg-slate-900/40 rounded-full"></div>
                  </div>

                  <div className="bg-brand-cream rounded-[30px] overflow-hidden border border-brand-coal text-brand-coal flex flex-col h-[560px] relative">
                    {/* IG Header */}
                    <div className="px-4 pt-6 pb-2.5 border-b border-brand-stone/30 flex justify-between items-center bg-brand-cream">
                      <span className="font-serif text-sm font-bold tracking-tight">hu_mind</span>
                      <span className="w-2 h-2 rounded-full bg-brand-clay"></span>
                    </div>

                    {/* Feed Content representation */}
                    <div className="flex-1 overflow-y-auto bg-brand-cream text-xs space-y-4 pb-4">
                      {/* User row */}
                      <div className="flex items-center px-3 pt-3 gap-2">
                        <div className="w-7 h-7 rounded-full bg-brand-moss flex items-center justify-center font-serif text-[10px] text-brand-cream">
                          Hu
                        </div>
                        <div>
                          <p className="font-semibold text-[11px]">hu_mind</p>
                          <p className="text-[9px] text-brand-moss/60">Milano, Italia</p>
                        </div>
                      </div>

                      {/* Post Box Visual representing aesthetic photography */}
                      <div className="aspect-square w-full bg-brand-sand relative flex flex-col justify-between p-6 overflow-hidden border-y border-brand-stone/30">
                        {/* Decorative abstract lines/circles mimicking Hu-Mind visual identity */}
                        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-brand-stone opacity-60"></div>
                        <div className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-brand-cream/30 border border-brand-stone opacity-50"></div>
                        
                        <div className="z-10 bg-brand-cream/80 backdrop-blur-sm border border-brand-stone p-4 rounded-xl shadow-xs mt-auto">
                          <p className="font-serif italic text-xs text-brand-clay">Hu-Mind • Spazio di Presenza</p>
                          <p className="font-display font-medium text-sm text-brand-coal mt-1 tracking-tight leading-snug">
                            "{currentHook.text}"
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 px-3 py-1">
                        <span className="w-4 h-4 rounded-full border border-brand-coal/40 bg-brand-cream text-center text-[7px] leading-4">♥</span>
                        <span className="w-4 h-4 rounded-full border border-brand-coal/40 bg-brand-cream text-center text-[7px] leading-4">💬</span>
                        <span className="w-4 h-4 rounded-full border border-brand-coal/40 bg-brand-cream text-center text-[7px] leading-4">✈</span>
                      </div>

                      {/* Caption */}
                      <div className="px-3 text-[10.5px] leading-relaxed">
                        <p>
                          <span className="font-semibold mr-1">hu_mind</span>
                          Che cosa stiamo cercando veramente quando accumuliamo diari senza mai rileggerli? La nuova funzione <span className="font-serif italic font-medium">{campaign.featureName}</span> è qui non per consigliarti cosa fare, ma per offrirti una fotografia specchiata delle tue costanti e dei tuoi pattern comportamentali.
                        </p>
                        <p className="text-brand-clay text-[9px] mt-1">#specchiosinfonico #humind #autoascolto</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Carousel Interactive Deck */}
            <div className="border-t border-brand-stone/60 pt-10 space-y-6">
              <div>
                <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">2</span>
                  Carousel Instagram: Script & Sequenza
                </h3>
                <p className="text-xs text-brand-moss opacity-75 mt-1">
                  Una narrazione visiva strutturata che accompagna l'utente passo dopo passo, creando un'esperienza di lettura pacata e riflessiva.
                </p>
              </div>

              {/* Slide Presenter and Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Simulated Slide Viewer (Card) */}
                <div className="lg:col-span-6 bg-brand-sand/30 border border-brand-stone rounded-2xl p-8 flex flex-col justify-between min-h-[340px] shadow-sm relative overflow-hidden">
                  {/* Card Background geometry */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[160%] aspect-square rounded-full border border-brand-stone/40 opacity-40 pointer-events-none"></div>
                  
                  {/* Card Header branding */}
                  <div className="flex justify-between items-center z-10">
                    <span className="font-serif italic font-semibold text-brand-clay text-sm">Hu-Mind</span>
                    <span className="font-mono text-xs text-brand-moss">Slide {currentSlide.slideNumber} / {campaign.carousel.length}</span>
                  </div>

                  {/* Card Main text */}
                  <div className="my-auto py-6 space-y-3 z-10">
                    {currentSlide.slideNumber === 1 && (
                      <span className="text-[10px] font-mono uppercase tracking-widest text-brand-clay bg-brand-cream border border-brand-stone px-2 py-0.5 rounded">Copertina</span>
                    )}
                    <h4 className="font-serif text-2xl font-medium text-brand-coal leading-snug tracking-tight">
                      {currentSlide.title}
                    </h4>
                    <p className="font-sans text-sm text-brand-moss leading-relaxed opacity-95">
                      {currentSlide.bodyText}
                    </p>
                  </div>

                  {/* Card Footer indicators */}
                  <div className="flex justify-between items-center z-10 pt-4 border-t border-brand-stone/40">
                    <span className="text-[11px] font-mono text-brand-moss italic">Scorri o tocca →</span>
                    <span className="text-xs font-serif text-brand-clay">Storie Semplici d'Incontro</span>
                  </div>
                </div>

                {/* Slide Metadata & Controller */}
                <div className="lg:col-span-6 flex flex-col justify-between bg-brand-sand/45 border border-brand-stone rounded-2xl p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-brand-clay font-bold">Direttive di Design Visivo</h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setCurrentCarouselSlide(prev => Math.max(0, prev - 1))}
                          disabled={currentCarouselSlide === 0}
                          className="p-1 px-2.5 rounded-lg border border-brand-stone bg-brand-cream text-brand-coal hover:bg-brand-sand disabled:opacity-40 transition-all text-xs"
                        >
                          <ChevronLeft className="w-4 h-4 inline" /> Prec
                        </button>
                        <button
                          onClick={() => setCurrentCarouselSlide(prev => Math.min(campaign.carousel.length - 1, prev + 1))}
                          disabled={currentCarouselSlide === campaign.carousel.length - 1}
                          className="p-1 px-2.5 rounded-lg border border-brand-stone bg-brand-cream text-brand-coal hover:bg-brand-sand disabled:opacity-40 transition-all text-xs"
                        >
                          Succ <ChevronRight className="w-4 h-4 inline" />
                        </button>
                      </div>
                    </div>

                    <div className="bg-brand-cream border border-brand-stone/60 rounded-xl p-4 space-y-3">
                      <div>
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider block">Prompt Visivo Suggerito:</span>
                        <p className="text-xs text-brand-coal font-medium mt-0.5 mt-1 leading-relaxed">
                          {currentSlide.visualPrompt}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-brand-stone/40">
                        <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider block">Note dell'Art Director:</span>
                        <p className="text-xs text-brand-moss mt-0.5 leading-relaxed">
                          {currentSlide.designerNotes}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Carousel Index dots */}
                  <div className="flex gap-1.5 justify-center py-4 mt-4 border-t border-brand-stone/30">
                    {campaign.carousel.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentCarouselSlide(i)}
                        className={`h-2 rounded-full transition-all ${
                          currentCarouselSlide === i
                            ? "w-8 bg-brand-clay"
                            : "w-2 bg-brand-stone hover:bg-brand-moss/40"
                        }`}
                      ></button>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Reel Script Canvas */}
            <div className="border-t border-brand-stone/60 pt-10 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">3</span>
                    Script Reel Autentico (Video Breve)
                  </h3>
                  <p className="text-xs text-brand-moss opacity-75 mt-1">
                    Un copione video incentrato sull'approccio intimo: ritmo misurato, silenzi protettivi e immagini quotidiane.
                  </p>
                </div>
                <button
                  onClick={() => triggerCopy(
                    `CONCETTO DEL REEL:\n${campaign.reelScript.concept}\n\nSCENE:\n` + 
                    campaign.reelScript.scenes.map(s => 
                      `SCENA ${s.sceneNumber}:\n[Visivo]: ${s.visualDirections}\n[Audio]: ${s.audioDirections}\n[Testo Parlato]: "${s.spokenWords}"`
                    ).join("\n\n") + `\n\nCTA: ${campaign.reelScript.cta}`,
                    "reel"
                  )}
                  className="flex items-center gap-2 bg-brand-cream border border-brand-stone px-4 py-2 rounded-lg text-xs font-display text-brand-coal hover:bg-brand-sand transition-all self-start"
                >
                  <Copy className="w-3.5 h-3.5 text-brand-clay" />
                  <span>{copiedStates["reel"] ? "Copiato!" : "Copia Intero Script"}</span>
                </button>
              </div>

              {/* Concept board */}
              <div className="p-4 bg-brand-sand/35 border border-brand-stone rounded-xl">
                <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider">Concept Creativo Portante</span>
                <p className="text-sm font-medium text-brand-coal mt-1 italic">{campaign.reelScript.concept}</p>
              </div>

              {/* Vertical Filmstrip Scenes */}
              <div className="space-y-4">
                {campaign.reelScript.scenes.map((scene) => (
                  <div 
                    key={scene.sceneNumber}
                    className="grid grid-cols-1 md:grid-cols-12 border border-brand-stone bg-brand-cream/60 rounded-xl overflow-hidden"
                  >
                    <div className="md:col-span-2 bg-brand-sand border-b md:border-b-0 md:border-r border-brand-stone p-4 flex flex-row md:flex-col items-center justify-between md:justify-center gap-2">
                      <span className="text-[10px] font-mono text-brand-moss uppercase tracking-wider block">Scena</span>
                      <span className="w-10 h-10 rounded-full border border-brand-stone bg-brand-cream font-serif text-lg font-bold flex items-center justify-center text-brand-clay shadow-xs">
                        {scene.sceneNumber}
                      </span>
                      <span className="text-[9px] font-mono text-brand-moss/50 hidden md:block">Time approx ~4s</span>
                    </div>

                    <div className="md:col-span-5 p-4 space-y-2 border-b md:border-b-0 md:border-r border-brand-stone/40">
                      <div>
                        <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest block">Inquadratura & Movimento</span>
                        <p className="text-xs text-brand-coal mt-1 leading-relaxed">{scene.visualDirections}</p>
                      </div>
                      <div className="pt-2 border-t border-brand-stone/20">
                        <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest block">Atmosfera Sonora</span>
                        <p className="text-xs text-brand-moss italic leading-relaxed">{scene.audioDirections}</p>
                      </div>
                    </div>

                    <div className="md:col-span-5 p-4 bg-brand-sand/15 flex flex-col justify-center">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest block">Testo Recitato (Voice Over)</span>
                      <p className="text-sm font-serif italic text-brand-coal mt-1.5 leading-relaxed font-normal">
                        "{scene.spokenWords}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-brand-moss/10 border border-brand-moss/20 rounded-xl text-center">
                <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest">Call to Action Finale</span>
                <p className="text-xs font-serif italic text-brand-coal mt-1 text-center font-medium">"{campaign.reelScript.cta}"</p>
              </div>

            </div>

          </motion.div>
        )}

        {/* ================= CANALI DIGITAL TAB ================= */}
        {activeTab === "digital" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Newsletter Client Layout */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">4</span>
                    Newsletter Narrativa (Email)
                  </h3>
                  <p className="text-xs text-brand-moss opacity-75 mt-1">
                    Un'email focalizzata sul prendersi cura dei propri pensieri, scritta col tono calmo che distingue Hu-Mind.
                  </p>
                </div>
                <button
                  onClick={() => triggerCopy(
                    `OGGETTO: ${campaign.newsletter.subject}\nANTEPRIMA: ${campaign.newsletter.previewText}\n\n${campaign.newsletter.body}\n\nCTA: ${campaign.newsletter.cta}`,
                    "newsletter"
                  )}
                  className="flex items-center gap-2 bg-brand-cream border border-brand-stone px-4 py-2 rounded-lg text-xs font-display text-brand-coal hover:bg-brand-sand transition-all self-start"
                >
                  <Copy className="w-3.5 h-3.5 text-brand-clay" />
                  <span>{copiedStates["newsletter"] ? "Copiato!" : "Copia Testo Email"}</span>
                </button>
              </div>

              {/* Email Client simulator */}
              <div className="border border-brand-stone rounded-2xl bg-brand-cream overflow-hidden shadow-sm">
                {/* Email Header */}
                <div className="bg-brand-sand/60 px-6 py-4 space-y-2 border-b border-brand-stone text-xs">
                  <div className="flex items-center gap-2 text-brand-moss">
                    <span className="w-14 font-semibold text-brand-coal">Da:</span>
                    <span className="bg-brand-cream border border-brand-stone/60 px-2 py-0.5 rounded text-[11px]">direzione@humind.it</span>
                    <span>(Ufficio Stampa Hu-Mind)</span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-moss">
                    <span className="w-14 font-semibold text-brand-coal">Oggetto:</span>
                    <span className="font-medium text-brand-coal text-sm font-serif">
                      {campaign.newsletter.subject}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-moss">
                    <span className="w-14 font-semibold text-brand-coal">Anteprima:</span>
                    <span className="italic">{campaign.newsletter.previewText}</span>
                  </div>
                </div>

                {/* Email Body */}
                <div className="p-8 sm:p-12 max-w-2xl mx-auto space-y-6 text-brand-coal leading-relaxed text-sm">
                  {/* Brand Monogram */}
                  <div className="text-center font-serif text-lg tracking-widest text-brand-clay italic mb-10 pb-4 border-b border-brand-stone/30">
                    H U  -  M I N D
                  </div>

                  <div className="whitespace-pre-line font-serif leading-loose text-[15px] text-brand-coal/90">
                    {campaign.newsletter.body}
                  </div>

                  {/* Email Call to Action */}
                  <div className="text-center pt-8">
                    <a 
                      href="#fake-link"
                      onClick={(e) => { e.preventDefault(); }}
                      className="inline-block bg-brand-clay hover:bg-brand-clay/90 text-brand-cream px-8 py-3.5 rounded-xl font-display text-xs font-semibold uppercase tracking-wider transition-all shadow-md hover:shadow-lg"
                    >
                      {campaign.newsletter.cta}
                    </a>
                    <p className="text-[10px] text-brand-moss/60 mt-3 font-mono">
                      Nessun clickbait. Uno spazio protetto per ascoltarsi.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Landing Page Sections Mockup */}
            <div className="border-t border-brand-stone/60 pt-10 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">5</span>
                    Sezioni Landing Page di Prodotto
                  </h3>
                  <p className="text-xs text-brand-moss opacity-75 mt-1">
                    Definizione dei blocchi e della sequenza di vendita etica per la pagina descrittiva ufficiale.
                  </p>
                </div>
                <button
                  onClick={() => triggerCopy(
                    `HERO TITLE: ${campaign.landingPage.heroHeadline}\nSUB: ${campaign.landingPage.heroSubheadline}\n\nPROBLEM: ${campaign.landingPage.problemStatement}\n\nSOLUTION: ${campaign.landingPage.solutionOverview}\n\nHOW IT WORKS:\n` + 
                    campaign.landingPage.howItWorksSteps.map((s, i) => `${i+1}. ${s.title}: ${s.description}`).join("\n") + 
                    `\n\nPROOFS: ${campaign.landingPage.socialProofAngle}\n\nCTA: ${campaign.landingPage.finalCta}`,
                    "landing"
                  )}
                  className="flex items-center gap-2 bg-brand-cream border border-brand-stone px-4 py-2 rounded-lg text-xs font-display text-brand-coal hover:bg-brand-sand transition-all self-start"
                >
                  <Copy className="w-3.5 h-3.5 text-brand-clay" />
                  <span>{copiedStates["landing"] ? "Copiato!" : "Copia Testo Landing"}</span>
                </button>
              </div>

              {/* Wireframe Grid Layout */}
              <div className="border border-brand-stone rounded-2xl bg-brand-cream overflow-hidden p-6 space-y-8 shadow-xs">
                {/* Section header */}
                <div className="flex items-center gap-2 pb-4 border-b border-brand-stone/40">
                  <div className="flex gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-moss/60">Anteprima Wireframe d'Interfaccia Landing</span>
                </div>

                {/* Hero Section Wireframe */}
                <div className="bg-brand-sand/30 border border-brand-stone/60 rounded-xl p-8 text-center space-y-4 max-w-3xl mx-auto">
                  <div className="bg-brand-cream/80 border border-brand-stone/40 w-fit px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider mx-auto text-brand-clay font-semibold">
                    BLOCCO 1: HERO CONTAINER
                  </div>
                  <h4 className="font-serif text-3xl font-medium text-brand-coal leading-snug">
                    {campaign.landingPage.heroHeadline}
                  </h4>
                  <p className="font-sans text-sm text-brand-moss max-w-xl mx-auto leading-relaxed">
                    {campaign.landingPage.heroSubheadline}
                  </p>
                </div>

                {/* Split Pain & Relief Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {/* Pain */}
                  <div className="border border-brand-stone/60 rounded-xl p-6 bg-brand-sand/10 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-clay"></span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-brand-clay font-bold">BLOCCO 2: IL BISOGNO SILENZIOSO</span>
                    </div>
                    <p className="text-xs text-brand-coal leading-relaxed font-serif italic text-brand-coal/90">
                      {campaign.landingPage.problemStatement}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="border border-brand-clay/30 rounded-xl p-6 bg-brand-cream space-y-3 shadow-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-moss"></span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-brand-moss font-bold">BLOCCO 3: LO SPECCHIO DI CONSAPEVOLEZZA</span>
                    </div>
                    <p className="text-xs text-brand-coal leading-relaxed font-sans">
                      {campaign.landingPage.solutionOverview}
                    </p>
                  </div>
                </div>

                {/* How it Works Step Wireframe */}
                <div className="max-w-4xl mx-auto space-y-4">
                  <div className="text-center">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-brand-clay font-bold">BLOCCO 4: COME FUNZIONA NELLA PRATICA</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {campaign.landingPage.howItWorksSteps.map((step, idx) => (
                      <div key={idx} className="border border-brand-stone bg-brand-sand/20 rounded-xl p-4 space-y-2">
                        <span className="font-serif text-2xl font-bold text-brand-clay opacity-80">0{idx + 1}</span>
                        <h5 className="font-display text-xs font-semibold text-brand-coal uppercase tracking-wider">{step.title}</h5>
                        <p className="text-[11.5px] text-brand-moss leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Proof + Final CTA */}
                <div className="border-t border-brand-stone/40 pt-6 max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 bg-brand-sand/50 p-5 rounded-xl border border-brand-stone/60">
                    <span className="text-[9px] font-mono text-brand-moss uppercase tracking-wider block mb-1">Feedback Ideale (Testimonianza di Concetto)</span>
                    <p className="text-xs font-serif italic text-brand-coal leading-relaxed">
                      "{campaign.landingPage.socialProofAngle}"
                    </p>
                  </div>

                  <div className="md:col-span-5 text-center sm:text-right">
                    <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider block mb-2">BLOCCO 6: CHIAMATA ALL'AZIONE</span>
                    <button className="bg-brand-coal text-brand-cream border border-brand-stone hover:bg-brand-moss px-6 py-3 rounded-lg text-xs font-display font-medium uppercase tracking-wider transition-all">
                      {campaign.landingPage.finalCta}
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        )}

        {/* ================= PROFESSIONAL & FOUNDER TAB ================= */}
        {activeTab === "professional" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* LinkedIn Post Box */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">6</span>
                    Copia LinkedIn (Thought Leadership)
                  </h3>
                  <p className="text-xs text-brand-moss opacity-75 mt-1">
                    Un testo professionale sul dietro le quinte, volto ad alimentare il dibattito sui bisogni psicologici veri ed eviscerare l'hype.
                  </p>
                </div>
                <button
                  onClick={() => triggerCopy(campaign.linkedInPost, "linkedin")}
                  className="flex items-center gap-2 bg-brand-cream border border-brand-stone px-4 py-2 rounded-lg text-xs font-display text-brand-coal hover:bg-brand-sand transition-all self-start"
                >
                  <Copy className="w-3.5 h-3.5 text-brand-clay" />
                  <span>{copiedStates["linkedin"] ? "Copiato!" : "Copia Post LinkedIn"}</span>
                </button>
              </div>

              {/* LinkedIn Simulator */}
              <div className="border border-brand-stone rounded-2xl bg-white overflow-hidden shadow-sm max-w-2xl mx-auto">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-coal flex items-center justify-center font-serif font-bold text-xs text-brand-cream shadow-xs">
                    Hu
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-coal">Hu-Mind Awareness Platform</h4>
                    <p className="text-[11px] text-gray-500">12.430 follower • Consulenza & Crescita Personale</p>
                    <p className="text-[10px] text-gray-400">1 h • Condiviso in modalità pubblica</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 text-sm text-gray-800 leading-relaxed font-sans whitespace-pre-line border-b border-gray-100">
                  {campaign.linkedInPost}
                </div>

                {/* Fake Linkedin footer */}
                <div className="bg-gray-50/50 px-6 py-2.5 flex justify-between items-center text-xs text-gray-500">
                  <div className="flex gap-4">
                    <span>👍 Invia reazione</span>
                    <span>💬 Commenta</span>
                    <span>⮪ Condividi</span>
                  </div>
                  <span className="text-[11px]">87 consigliati • 2 commenti</span>
                </div>
              </div>
            </div>

            {/* Telegram / Message to Founders list */}
            <div className="border-t border-brand-stone/60 pt-10 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">10</span>
                    Cerchia dei Founder: Messaggio Intimo
                  </h3>
                  <p className="text-xs text-brand-moss opacity-75 mt-1">
                    Un testo intimo rivolto alla lista d'attesa dei primi sostenitori storici, con dettagli di sviluppo inediti.
                  </p>
                </div>
                <button
                  onClick={() => triggerCopy(
                    `OGGETTO: ${campaign.founderMessage.subject}\n\n${campaign.founderMessage.message}`,
                    "founder"
                  )}
                  className="flex items-center gap-2 bg-brand-cream border border-brand-stone px-4 py-2 rounded-lg text-xs font-display text-brand-coal hover:bg-brand-sand transition-all self-start"
                >
                  <Copy className="w-3.5 h-3.5 text-brand-clay" />
                  <span>{copiedStates["founder"] ? "Copiato!" : "Copia Messaggio"}</span>
                </button>
              </div>

              {/* Chat Bubble Layout */}
              <div className="bg-brand-sand/30 border border-brand-stone rounded-2xl p-6 sm:p-8 max-w-xl mx-auto space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-brand-stone/40">
                  <div className="flex items-center gap-2 text-xs font-mono text-brand-clay font-semibold">
                    <Send className="w-3.5 h-3.5" />
                    <span>CANALE TELEGRAM HU-MIND INSIDERS</span>
                  </div>
                  <span className="text-[10px] text-brand-moss bg-brand-cream border border-brand-stone px-2 py-0.5 rounded">Founder VIP List</span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold text-brand-moss uppercase tracking-wider block font-serif italic">
                    Oggetto: {campaign.founderMessage.subject}
                  </span>
                </div>

                {/* Soft blue-ish telegram-like copy background card */}
                <div className="bg-[#E5ECE9] border border-brand-stone/60 rounded-2xl rounded-tl-none p-5 text-sm text-brand-coal leading-loose whitespace-pre-line shadow-xs">
                  {campaign.founderMessage.message}
                  <span className="block text-right text-[10px] font-mono text-brand-moss/60 mt-4">
                    Inviato alle {new Date().toLocaleTimeString('it-IT', {hour: '2-digit', minute:'2-digit'})} •✓✓
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* ================= STRATEGY TAB ================= */}
        {activeTab === "strategy" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Advertising Angles */}
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">7</span>
                  Angoli di Comunicazione Pubblicitaria (Sponsorizzate)
                </h3>
                <p className="text-xs text-brand-moss opacity-75 mt-1">
                  Diverse sfumature di posizionamento morale e commerciale per colpire target e vulnerabilità diverse senza manipolazione psicologica.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {campaign.angles.map((angle, idx) => (
                  <div key={idx} className="border border-brand-stone bg-brand-sand/20 rounded-xl p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono bg-brand-cream border border-brand-stone px-2 py-0.5 rounded text-brand-clay font-semibold">
                          Angolo #{idx + 1}
                        </span>
                        <TrendingUp className="w-4 h-4 text-brand-clay/60" />
                      </div>
                      <h4 className="font-serif text-base font-semibold text-brand-coal leading-snug">
                        {angle.name}
                      </h4>
                      <p className="text-xs text-brand-coal font-medium italic p-2 bg-brand-cream rounded border border-brand-stone/40">
                        "{angle.hook}"
                      </p>
                      <p className="text-xs text-brand-moss leading-relaxed">
                        <strong className="text-brand-coal">Logica:</strong> {angle.coreConcept}
                      </p>
                    </div>
                    
                    <div className="pt-3 border-t border-brand-stone/40 text-[11px] text-brand-moss">
                      <strong className="text-brand-coal font-mono uppercase tracking-wider text-[9px] block mb-0.5">Target Consigliato:</strong>
                      {angle.targetAudience}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Perceived vs Deeper Psychology Benefits */}
            <div className="border-t border-brand-stone/60 pt-10 space-y-6">
              <div>
                <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">8</span>
                  Benefici Percepiti vs Benefici Reali (Profondità Strategica)
                </h3>
                <p className="text-xs text-brand-moss opacity-75 mt-1">
                  Mappa mentale per risintonizzare la comunicazione. Sposta la percezione dell'utente dall'utilità puramente superficiale al reale impatto inconscio duraturo.
                </p>
              </div>

              <div className="space-y-4">
                {campaign.benefits.map((benefit, idx) => (
                  <div 
                    key={idx} 
                    className="grid grid-cols-1 md:grid-cols-3 border border-brand-stone rounded-xl overflow-hidden bg-brand-cream/60"
                  >
                    {/* Feature featureAspect */}
                    <div className="p-4 bg-brand-sand border-b md:border-b-0 md:border-r border-brand-stone flex flex-col justify-center">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest block font-bold">Elemento Meccanico</span>
                      <h4 className="text-xs font-display font-semibold text-brand-coal uppercase mt-1">
                        {benefit.featureAspect}
                      </h4>
                    </div>

                    {/* Perceived Benefit */}
                    <div className="p-4 border-b md:border-b-0 md:border-r border-brand-stone/40 flex flex-col justify-center">
                      <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest block">Beneficio Percepito (Razionale)</span>
                      <p className="text-xs text-brand-coal mt-1 line-through opacity-65 italic">
                        "{benefit.perceivedBenefit}"
                      </p>
                    </div>

                    {/* Deeper Benefit */}
                    <div className="p-4 bg-[#ECFAF3] flex flex-col justify-center">
                      <div className="flex items-center gap-1.5">
                        <span className="bg-brand-moss/10 text-brand-moss w-4 h-4 rounded-full text-[9px] text-center leading-4 font-bold">★</span>
                        <span className="text-[9px] font-mono text-brand-moss uppercase tracking-widest block font-semibold">Vero Valore Emotivo (Radicato)</span>
                      </div>
                      <p className="text-xs font-medium text-brand-moss mt-1.5 leading-relaxed">
                        {benefit.deeperBenefit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Objections Grid Accordion layout */}
            <div className="border-t border-brand-stone/60 pt-10 space-y-6">
              <div>
                <h3 className="font-display text-lg font-medium text-brand-coal flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-stone flex items-center justify-center text-xs text-brand-clay font-mono">9</span>
                  Sfatare le Obiezioni (Linee di Crisi e Scetticismo)
                </h3>
                <p className="text-xs text-brand-moss opacity-75 mt-1">
                  Critiche realistiche che l'utente scettico solleverà, con risposte formulative basate sulla trasparenza morale e sul valore etico.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {campaign.objections.map((objection, index) => (
                  <div key={index} className="border border-brand-stone bg-brand-cream rounded-xl p-5 space-y-3 shadow-xs">
                    <div className="flex items-start gap-2.5">
                      <span className="text-red-600 font-bold text-sm bg-red-100/55 border border-red-200/50 w-5 h-5 rounded-full flex items-center justify-center font-mono">?</span>
                      <div className="space-y-1">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-brand-clay font-bold">L'Obiezione dell'Utente</h4>
                        <p className="text-xs text-brand-coal font-medium leading-relaxed italic">
                          "{objection.objection}"
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-brand-stone/40 pl-7 space-y-1">
                      <div className="flex items-center gap-1 text-brand-moss">
                        <Shield className="w-3.5 h-3.5 text-brand-moss" />
                        <h5 className="text-[10px] font-mono uppercase tracking-wider font-semibold">Risposta Saggia del Brand</h5>
                      </div>
                      <p className="text-xs text-brand-coal leading-relaxed">
                        {objection.response}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}

        {/* ================= CRO & OTTIMIZZATORE TAB ================= */}
        {activeTab === "optimizzazione" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {localError && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs">
                {localError}
              </div>
            )}

            {!campaign.conversionAnalysis ? (
              <div className="border border-brand-stone bg-brand-sand/30 rounded-2xl p-8 text-center space-y-4 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-brand-cream border border-brand-stone flex items-center justify-center text-brand-clay">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-brand-coal">Nessuna analisi CRO eseguita</h3>
                  <p className="text-xs text-brand-moss max-w-md mt-1">
                    Analizziamo l'impatto narrativo e l'efficacia psicologica dei testi correnti. Troveremo punti di debolezza, attriti emersi e obiezioni omesse con un voto saggio.
                  </p>
                </div>
                <button
                  onClick={runCROOptimization}
                  disabled={isOptimizing}
                  className="bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-40 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest px-5 py-3 rounded-lg transition-all shadow-sm"
                >
                  {isOptimizing ? "Calcolo Ottimizzazione..." : "Esegui Analisi Conversione"}
                </button>
              </div>
            ) : (
              <div className="space-y-8 animate-fade">
                {/* Score and conversion probability header */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-brand-sand/55 border border-brand-stone p-6 rounded-2xl">
                  <div className="md:col-span-4 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-brand-stone/60 pb-6 md:pb-0">
                    <span className="text-[10px] font-mono text-brand-clay uppercase tracking-wider block font-bold">Conversion Score</span>
                    <div className="relative flex items-center justify-center mt-3">
                      <span className="text-4xl font-serif font-black text-brand-coal">{campaign.conversionAnalysis.score}</span>
                      <span className="text-xs text-brand-moss ml-1">/100</span>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-brand-stone/60 pb-6 md:pb-0">
                    <span className="text-[10px] font-mono text-brand-moss uppercase tracking-wider block">Probabilità Vendita</span>
                    <span className={`mt-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                      campaign.conversionAnalysis.purchaseProbability === "Bassa" ? "bg-red-50 border border-red-200 text-red-600" :
                      campaign.conversionAnalysis.purchaseProbability === "Media" ? "bg-amber-50 border border-amber-200 text-amber-700" :
                      "bg-emerald-50 border border-emerald-200 text-emerald-800"
                    }`}>
                      {campaign.conversionAnalysis.purchaseProbability}
                    </span>
                  </div>

                  <div className="md:col-span-4 text-center md:text-left md:pl-4">
                    <button
                      onClick={runCROOptimization}
                      disabled={isOptimizing}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-clay hover:underline disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3 h-3 ${isOptimizing ? "animate-spin" : ""}`} />
                      <span>Ricalcola Ottimizzazione</span>
                    </button>
                    <p className="text-[10px] text-brand-moss mt-1.5 leading-relaxed">
                      L'ottimizzatore analizza l'indice di credibilità emotiva e le risposte alle paure.
                    </p>
                  </div>
                </div>

                {/* Grid for weak spots & friction points */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-brand-stone/80 bg-brand-cream rounded-xl p-5 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-clay">Punti Deboli Identificati (Weak Spots)</h4>
                    <ul className="space-y-2">
                       {campaign.conversionAnalysis.weakSpots?.map((item, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2">
                          <span className="text-brand-clay text-sm font-bold shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-brand-stone/80 bg-brand-cream rounded-xl p-5 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-coal">Attrito Cognitivo (Friction Points)</h4>
                    <ul className="space-y-2">
                      {campaign.conversionAnalysis.frictionPoints?.map((item, i) => (
                        <li key={i} className="text-xs text-brand-coal leading-relaxed flex items-start gap-2">
                          <span className="text-semibold text-amber-600 font-mono text-[11px] shrink-0">▲</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Unaddressed Objections */}
                <div className="border border-brand-stone/85 bg-brand-cream rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-moss">Obiezioni Critiche da Curare</h4>
                  <p className="text-xs text-brand-moss leading-relaxed opacity-85 font-sans">
                    Queste obiezioni reali sollevabili dagli utenti non trovano una risposta esplicita o rassicurante nel copy corrente:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {campaign.conversionAnalysis.unaddressedObjections?.map((item, i) => (
                      <div key={i} className="bg-brand-sand/40 border border-brand-stone/50 rounded-lg p-3 text-xs italic text-brand-coal">
                        "{item}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggestions / Copy Corrective actions */}
                <div className="border border-brand-stone/85 bg-emerald-50 border-emerald-200/50 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-800">Suggerimenti di Miglioramento Pratico</h4>
                  <ul className="space-y-2.5">
                    {campaign.conversionAnalysis.improvementSuggestions?.map((item, i) => (
                      <li key={i} className="text-xs text-emerald-950 leading-relaxed flex items-start gap-2.5">
                        <span className="w-4 h-4 bg-emerald-100 border border-emerald-200/50 text-emerald-800 rounded-full flex items-center justify-center text-[10px] shrink-0 font-bold font-mono">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ================= CONTENT FLYWHEEL TAB ================= */}
        {activeTab === "flywheel" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {localError && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs">
                {localError}
              </div>
            )}

            {!campaign.flywheel ? (
              <div className="border border-brand-stone bg-brand-sand/30 rounded-2xl p-8 text-center space-y-4 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-brand-cream border border-brand-stone flex items-center justify-center text-brand-clay">
                  <RefreshCw className="w-6 h-6 animate-spin-slow" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-brand-coal">Volano Multicanale non ancora espanso</h3>
                  <p className="text-xs text-brand-moss max-w-md mt-1">
                    Moltiplica l'impatto narrativo di questa funzionalità producendo all'istante contenuti allineati per Reel, Caroselli, Newsletter epistolari, LinkedIn, Blog, Telegram e un thread coordinato su Twitter/X.
                  </p>
                </div>
                <button
                  onClick={runFlywheelGeneration}
                  disabled={isFlywheeling}
                  className="bg-brand-clay hover:bg-brand-clay/90 disabled:opacity-40 text-brand-cream text-xs font-display font-semibold uppercase tracking-widest px-5 py-3 rounded-lg transition-all shadow-sm"
                >
                  {isFlywheeling ? "Moltiplicazione in Corso..." : "Espandi in 7 Canali"}
                </button>
              </div>
            ) : (
              <div className="space-y-6 animate-fade">
                {/* Flywheel Sub-tabs bar */}
                <div className="flex gap-1 overflow-x-auto pb-1.5 border-b border-brand-stone/45">
                  {[
                    { id: "reels", label: "Reels" },
                    { id: "carousel", label: "Carosello" },
                    { id: "newsletter", label: "Newsletter" },
                    { id: "linkedin", label: "LinkedIn" },
                    { id: "blog", label: "Blog Draft" },
                    { id: "telegram", label: "Telegram" },
                    { id: "twitter", label: "Twitter Thread" }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setFlywheelSubTab(sub.id as any)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-display font-medium transition-all ${
                        flywheelSubTab === sub.id
                          ? "bg-brand-clay text-brand-cream"
                          : "bg-brand-sand/60 hover:bg-brand-stone/30 text-brand-coal/80"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                {/* Sub-tab content view */}
                <div className="bg-brand-sand/30 border border-brand-stone p-5 rounded-xl space-y-4 relative">
                  
                  {/* Copy button */}
                  <div className="absolute right-4 top-4">
                    <button
                      onClick={() => {
                        let text = "";
                        if (flywheelSubTab === "reels") text = campaign.flywheel!.reelsScriptShort;
                        else if (flywheelSubTab === "carousel") text = campaign.flywheel!.carouselFramework;
                        else if (flywheelSubTab === "newsletter") text = campaign.flywheel!.newsletterStory;
                        else if (flywheelSubTab === "linkedin") text = campaign.flywheel!.linkedInPostProfessional;
                        else if (flywheelSubTab === "blog") text = campaign.flywheel!.blogPostDraft;
                        else if (flywheelSubTab === "telegram") text = campaign.flywheel!.telegramPostShort;
                        else if (flywheelSubTab === "twitter") text = campaign.flywheel!.twitterXThread.join("\n\n");
                        triggerCopy(text, `flywheel-${flywheelSubTab}`);
                      }}
                      className="p-1 px-2.5 bg-brand-cream hover:bg-brand-stone/30 rounded border border-brand-stone/50 text-[10px] font-mono text-brand-moss hover:text-brand-coal flex items-center gap-1.5 transition-all"
                    >
                      {copiedStates[`flywheel-${flywheelSubTab}`] ? (
                        <>
                          <CheckCircle className="w-3" />
                          <span>Copiato!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3" />
                          <span>Copia Testo</span>
                        </>
                      )}
                    </button>
                  </div>

                  {flywheelSubTab === "reels" && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black text-brand-clay">Copione Reels/Short Video</span>
                      <pre className="text-xs text-brand-coal whitespace-pre-wrap font-sans leading-relaxed pt-2">
                        {campaign.flywheel.reelsScriptShort}
                      </pre>
                    </div>
                  )}

                  {flywheelSubTab === "carousel" && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black text-brand-clay">Struttura Diapositive Carosello</span>
                      <pre className="text-xs text-brand-coal whitespace-pre-wrap font-sans leading-relaxed pt-2">
                        {campaign.flywheel.carouselFramework}
                      </pre>
                    </div>
                  )}

                  {flywheelSubTab === "newsletter" && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black text-brand-clay">Newsletter di Storytelling Coinvolgente</span>
                      <pre className="text-xs text-brand-coal whitespace-pre-wrap font-sans leading-relaxed pt-2">
                        {campaign.flywheel.newsletterStory}
                      </pre>
                    </div>
                  )}

                  {flywheelSubTab === "linkedin" && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black text-brand-clay">Post LinkedIn Professionale</span>
                      <pre className="text-xs text-brand-coal whitespace-pre-wrap font-sans leading-relaxed pt-2">
                        {campaign.flywheel.linkedInPostProfessional}
                      </pre>
                    </div>
                  )}

                  {flywheelSubTab === "blog" && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black text-brand-clay">Bozza Articolo di Blog</span>
                      <pre className="text-xs text-brand-coal whitespace-pre-wrap font-sans leading-relaxed pt-2">
                        {campaign.flywheel.blogPostDraft}
                      </pre>
                    </div>
                  )}

                  {flywheelSubTab === "telegram" && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black text-brand-clay">Post Telegram Flash per Community</span>
                      <pre className="text-xs text-brand-coal whitespace-pre-wrap font-sans leading-relaxed pt-2">
                        {campaign.flywheel.telegramPostShort}
                      </pre>
                    </div>
                  )}

                  {flywheelSubTab === "twitter" && (
                    <div className="space-y-4">
                      <span className="text-[9px] font-mono text-brand-clay uppercase tracking-widest font-black block text-brand-clay">Thread Twitter/X Ordinato</span>
                      <div className="space-y-3.5 relative pl-5 border-l border-brand-stone/60">
                        {campaign.flywheel.twitterXThread.map((tweet, i) => (
                          <div key={i} className="relative pt-1.5 animate-fade">
                            <span className="absolute -left-[27px] top-3.5 w-3.5 h-3.5 rounded-full bg-brand-cream border-2 border-brand-clay flex items-center justify-center text-[8px] font-bold text-brand-clay font-mono">
                              {i + 1}
                            </span>
                            <div className="bg-brand-cream border border-brand-stone/70 p-4 rounded-xl text-xs text-brand-coal font-sans leading-relaxed max-w-xl shadow-xs">
                              {tweet}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}
          </motion.div>
        )}

      </div>

      {/* Campaign Revision Controller Footer */}
      <div className="bg-brand-sand border-t border-brand-stone p-5">
        <form onSubmit={handleRevisionSubmit} className="flex gap-3 flex-col sm:flex-row items-stretch">
          <div className="flex-1 relative">
            <input
              type="text"
              value={revisionInput}
              onChange={(e) => setRevisionInput(e.target.value)}
              placeholder="Fornisci una richiesta di revisione o correzione (es: 'Rendi la newsletter più poetica', 'Più enfasi sul report...')"
              disabled={isGenerating}
              className="w-full bg-brand-cream border border-brand-stone focus:border-brand-clay hover:border-brand-clay/60 rounded-xl px-4 py-3 text-xs placeholder-brand-moss/50 focus:outline-none transition-all pr-10"
              id="revision-text-input"
            />
            <div className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-brand-moss/45">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={!revisionInput.trim() || isGenerating}
            className="bg-brand-coal text-brand-cream border border-brand-stone hover:bg-brand-moss disabled:opacity-40 font-display text-xs font-semibold px-6 py-3 rounded-xl uppercase tracking-wider transition-all shadow-sm shrink-0 flex items-center justify-center gap-2"
            id="revision-submit-button"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Ricalibrazione...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Revisiona Campagna</span>
              </>
            )}
          </button>
        </form>
        <p className="text-[10px] text-brand-moss/65 mt-2 ml-1 text-center sm:text-left">
          Il copywriter revisionerà la campagna attuale tenendo conto delle tue esatte linee guida di brand.
        </p>
      </div>

    </div>
  );
}
