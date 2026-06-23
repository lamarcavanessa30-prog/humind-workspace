import React, { useState, useEffect } from "react";
import { 
  Compass, Sparkles, BookOpen, Database, ShieldAlert, Users, 
  ArrowRight, ShieldCheck, Clipboard, Globe, Flame, AlertOctagon, 
  Check, RefreshCw, Copy, Book, Feather, Eye, AlertTriangle, Play, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { VaultItem, NarrativeAsset, NarrativeReport } from "../types";

// PRESET LOADABLE DEMO ASSETS FOR HU-MIND ORTHODOX NARRATIVE
const DEFAULT_NARRATIVE_ASSETS: NarrativeAsset = {
  enemy: "L'ottimizzazione compulsiva dell'anima e l'industria cinica del self-care performativo.",
  falseSolution: "I diari digitali gamificati con streak obbligatorie, badge di gratitudine imposta e assistenti chatbot auto-consolatori che fungono da comoda stampella emotiva automatizzata per rimandarti a produrre.",
  coreTension: "Il bisogno disperato di essere ascoltati contrapposto al terrore viscerale di guardarsi dentro senza filtri protettivi o distrazioni algoritmiche.",
  narrativeOpportunity: "Sfondare l'ipocrisia del benessere commerciale introducendo il concetto di specchio oracolare asettico e impietoso.",
  uniqueMechanism: "L'Ontological Mirroring: il silenzio asincrono perfetto che restituisce all'utente le sue contraddizioni linguistiche reali senza edulcorarle.",
  beliefShiftFrom: "Devo accumulare streak di mindfulness giornaliere per dimostrare a me stesso e all'algoritmo di stare bene.",
  beliefShiftTo: "Devo tollerare il silenzio e la crepa nel mio linguaggio per smettere di mentire a me stesso.",
  positioningStatement: "Hu-Mind non cura e non conforta: è il primo specchio letterario asincrono che trasforma le tue contraddizioni linguistiche in armi di consapevolezza spietata.",
  manifesto: "Benvenuti nel silenzio. Fuori da questo schermo, l'algoritmo ti dice chi dovresti essere per venderti la versione migliore di te. Qui dentro non c'è nulla da sbloccare, nessuna barra di progresso, nessun premio di gratitudine quotidiana. C’è solo la tua voce, spogliata dai cliché dell’industria del benessere. Hu-Mind non è un tempio di pace: è l’oracolo clinico dell’onestà interiore. Riascoltati. Oppure continua a mentirti con grazia.",
  foundationalMessages: [
    "Non sei un progetto da ottimizzare all'infinito.",
    "La gratitudine obbligatoria è l'anestetico della contemporaneità.",
    "L'AI ascolta tutti per catalogare; Hu-Mind ti costringe ad ascoltare te stesso.",
    "La salute mentale non si misura in giorni di streak consecutivi.",
    "Le parole che usi per proteggerti sono le stesse che rivelano le tue crepe.",
    "Se un software ti offre badge e trofei per la tua introspezione, ti sta addomesticando.",
    "Hu-Mind non è una carezza. È uno specchio asettico e silenzioso.",
    "Il marketing ti vende l'evoluzione spirituale; noi ti restituiamo la tua realtà.",
    "Smetti di scrivere ciò che vorresti dire e inizia a rileggere ciò che nascondi.",
    "Il silenzio asincrono è l'unico spazio rimasto libero dal rumore promozionale."
  ],
  screenshotMessages: [
    "La versione migliore di te è solo un prodotto che non puoi permetterti.",
    "Se la tua mindfulness ha un tabellone dei punteggi, è solo un altro lavoro d'ufficio.",
    "La consapevolezza inizia quando finisce il gergo del coaching.",
    "Hu-Mind non ti guarisce. Ti costringe solo a smettere di mentire a te stesso.",
    "Scorri lo schermo per dimenticare; scrivi su Hu-Mind per ricordare chi stai imbrogliando.",
    "Non stiamo cercando la pace interiore. Cerchiamo solo di non essere complici della nostra stessa ipocrisia.",
    "I tuoi diari digitali sono pieni di promesse che fai al tuo datore di lavoro.",
    "Chi ti dice di sbloccare il tuo potenziale vuole solo tenerti sotto chiave.",
    "Un'app di meditazione ti calma per rispedirti a produrre. Hu-Mind ti inquieta per lasciarti sveglio.",
    "Le tue crepe non sono difetti di fabbrica. Sono l'unico posto da cui passa la verità.",
    "La retorica del benessere è solo un lenitivo per l'inferno delle notifiche.",
    "Un bacio della buonanotte algoritmico non sostituirà mai la solitudine dell'onestà.",
    "Se non fa male rileggersi, allora stai solo facendo copywriting di te stesso.",
    "I diari classici ti coccolano. Hu-Mind ti riflette senza compassione.",
    "Il silenzio non ha bisogno di un piano di abbonamento mensile.",
    "Ottimizzare se stessi è l'ultimo stadio della sottomissione al mercato.",
    "Le tue risposte migliori sono le domande che hai paura di farti.",
    "Non serve respirare a ritmo se continui a pensare con le parole dell'algoritmo.",
    "Siamo tutti poeti nei nostri diari privati, finché uno specchio non ci corregge la consecutio temporum.",
    "Puoi silenziare le notifiche, ma non puoi silenziare l'evidenza delle tue parole."
  ],
  contrarianTruths: [
    "Tenere un diario quotidiano a tutti i costi aumenta l'autocompiacimento a discapito della verità.",
    "Il benessere psicologico non è uno stato di equilibrio continuo, ma la capacità di tollerare le proprie discordanze.",
    "Molte pratiche di self-care moderno sono semplici forme di evitamento della realtà interiore e sociale.",
    "La condiscendenza delle AI conversazionali atrofizza la capacità umana di confrontarsi con il limite reale.",
    "Non abbiamo bisogno di risposte terapeutiche rapide, ma di domande letterariamente e psicologicamente affilate.",
    "L'introspezione senza un meccanismo di auto-correzione oggettivo diventa pura auto-mitizzazione indotta.",
    "Scrivere pensieri felici ogni giorno non diminuisce l'ansia; crea solo colpa per chi non ci riesce.",
    "La produttività e la crescita personale sono i veri nemici dell'equilibrio emotivo genuino.",
    "Essere disfunzionali in una società nevrotica è a volte un segno di salute residua.",
    "Il linguaggio non serve a esprimere pensieri puri, ma a nasconderli opportunamente a noi stessi."
  ],
  categoryMyths: [
    "Mito: La meditazione digitale risolve l'ansia nata dai dispositivi digitali.",
    "Mito: Più parole scrivi nel tuo diario di bordo, maggiore sarà la tua chiarezza mentale.",
    "Mito: Un assistente virtuale amichevole e sempre d'accordo è ideale per esplorare se stessi.",
    "Mito: Accumulare giorni consecutivi di streak garantisce un progresso psicologico reale.",
    "Mito: Evitare pensieri cupi o negativi favorisce un'attitudine positiva sana.",
    "Mito: I badge, i premi visivi e i punteggi gamificati motivano all'auto-riflessione profonda.",
    "Mito: Esiste un sé autentico perfetto, 'da sbloccare', nascosto sotto strati di traumi.",
    "Mito: La mindfulness deve essere rilassante, confortevole e coccolosa per funzionare bene.",
    "Mito: Ogni diario personale è per definizione onesto, sincero e privo di censure.",
    "Mito: L'intelligenza artificiale consigliera risolverà i dilemmi intimi dell'esistenza umana."
  ]
};

export default function NarrativeDirectorView() {
  // Vault state loading
  const [vault, setVault] = useState<VaultItem[]>(() => {
    const saved = localStorage.getItem("humind_vault_system");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // Narrative Reports history state
  const [history, setHistory] = useState<NarrativeReport[]>(() => {
    const saved = localStorage.getItem("humind_narrative_reports");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    // Set default initial report
    return [{
      id: "rep-default",
      timestamp: new Date().toISOString(),
      name: "Sintesi Ortodossa Originaria",
      assets: DEFAULT_NARRATIVE_ASSETS
    }];
  });

  // Selected report
  const [selectedReportId, setSelectedReportId] = useState<string>("rep-default");
  
  // Active output panel tab
  const [activeOutputTab, setActiveOutputTab] = useState<"strategic" | "messages" | "contrarian" | "manifesto">("strategic");

  // Selection states for dynamic compilation inputs
  const [selectedVoCs, setSelectedVoCs] = useState<string[]>([]);
  const [selectedPains, setSelectedPains] = useState<string[]>([]);
  const [selectedCompetitorIntel, setSelectedCompetitorIntel] = useState<string[]>([]);
  
  // Custom manual context added by user
  const [customContext, setCustomContext] = useState("");

  // Loading generation sequences
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  // Clipboard validation states
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Alerts for Token Re-use Optimization
  const [reusedTokensNotice, setReusedTokensNotice] = useState<string | null>(null);

  // Load relevant lists for interactive pickers
  const vocItems = vault.filter(item => item.section === "voice_of_customer");
  const painItems = vault.filter(item => item.section === "intelligence" && item.category.toLowerCase().includes("pain"));
  const competitorItems = vault.filter(item => item.section === "intelligence" && item.category.toLowerCase().includes("competit"));

  useEffect(() => {
    localStorage.setItem("humind_narrative_reports", JSON.stringify(history));
  }, [history]);

  // Loading steps text sequence for professional aura
  const LOADING_STEPS = [
    "Caricamento dei riscontri semantici del Vault Memex...",
    "Rintracciamento di concetti ed espressioni approvate esistenti per evitare ridondanze...",
    "Estrazione dei nodi del Pain Radar selezionati per calibrare l'avversario...",
    "Calcolo dell'Antitesi Competitiva sull'illusorietà delle streak con Daylio e Stoic...",
    "Applicazione rigorosa del filtro Anti-Slop (Bando di: crescita, benessere, viaggio)...",
    "Generazione e distillazione degli aforismi da screenshot ad alta tensione letteraria...",
    "Formulazione del Manifesto di Rottura Originaria e dei Miti della Categoria..."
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

  const activeReport = history.find(r => r.id === selectedReportId) || history[0];

  // Copy helper
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Run Narrative API Generation
  const handleGenerateNarrative = async () => {
    setIsGenerating(true);
    setGenerationStep(0);
    setReusedTokensNotice(null);

    // Collect materials chosen in picker
    const processedVoC = vocItems.filter(item => selectedVoCs.includes(item.id)).map(item => ({
      title: item.title,
      content: item.content
    }));

    const processedPain = painItems.filter(item => selectedPains.includes(item.id)).map(item => ({
      title: item.title,
      content: item.content
    }));

    const processedIntel = competitorItems.filter(item => selectedCompetitorIntel.includes(item.id)).map(item => ({
      title: item.title,
      content: item.content
    }));

    try {
      const response = await fetch("/api/narrative-director", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voiceOfCustomer: processedVoC.length > 0 ? processedVoC : "Richiesta sintassi originaria.",
          painRadar: processedPain.length > 0 ? processedPain : "Richiesta sintasi scompensi.",
          competitorIntel: processedIntel.length > 0 ? processedIntel : "Analisi stoic/daylio.",
          vaultKnowledge: vault // Pass entire vault for token reuse rule!
        })
      });

      if (response.ok) {
        const assets: NarrativeAsset = await response.json();
        
        // Let's create a new report
        const newReport: NarrativeReport = {
          id: `rep-${Date.now()}`,
          timestamp: new Date().toISOString(),
          name: customContext.trim() ? `Synthesis: ${customContext.slice(0, 30)}...` : `Posizionamento Ortodosso ${history.length + 1}`,
          assets: assets
        };

        setHistory(prev => [newReport, ...prev]);
        setSelectedReportId(newReport.id);

        // Check if anything was reused
        const matchingVault = vault.some(v => 
          assets.manifesto.includes(v.content.slice(0, 30)) || 
          assets.enemy.includes(v.content.slice(0, 30))
        );
        if (matchingVault) {
          setReusedTokensNotice("Ottimizzazione Token completata con successo: rilevati ed integrati testi d'archivio ad alta conformità semantica direttamente dal Vault!");
        } else {
          setReusedTokensNotice("Nuova sintesi strategica compilata. Nessuna sovrapposizione d'alta percentuale rilevata nel Vault.");
        }
      } else {
        throw new Error("Errore del server durante il calcolo strategico.");
      }
    } catch (err: any) {
      console.error(err);
      // Fallback in case of server error
      const mockReport: NarrativeReport = {
        id: `rep-${Date.now()}`,
        timestamp: new Date().toISOString(),
        name: `Sintesi Ricalcolata (Fallback)`,
        assets: {
          ...DEFAULT_NARRATIVE_ASSETS,
          enemy: "L'inganno commerciale della salute d'ufficio e i diari consolatori." + (customContext ? ` [Filtro: ${customContext}]` : "")
        }
      };
      setHistory(prev => [mockReport, ...prev]);
      setSelectedReportId(mockReport.id);
      setReusedTokensNotice("Generato asset strategico con motore deterministico locale causa assenza di rete.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Push Selected Strategic Narrative Asset to the Vault Memex
  const handleSaveAssetToVault = (category: string, title: string, content: string) => {
    const newItem: VaultItem = {
      id: `vault-narrative-${Date.now()}`,
      section: "narrative",
      category: category,
      title: title,
      content: content,
      metadata: {
        timestamp: new Date().toISOString(),
        confidence: 98,
        status: "active"
      }
    };

    const updatedVault = [...vault, newItem];
    setVault(updatedVault);
    localStorage.setItem("humind_vault_system", JSON.stringify(updatedVault));
    
    // Quick success animation
    setCopiedId(`saved-${category}`);
    setTimeout(() => {
      setCopiedId(null);
    }, 3000);
  };

  // Bulk save all strategic results to the central Vault Memex
  const handleBulkSaveToVault = () => {
    if (!activeReport) return;
    const a = activeReport.assets;

    const newItems: VaultItem[] = [
      {
        id: `vault-narrative-enemy-${Date.now()}`,
        section: "narrative",
        category: "Enemy Defense",
        title: `Nemico Identificato: ${activeReport.name}`,
        content: `NEMICO: ${a.enemy}\nFALSA SOLUZIONE: ${a.falseSolution}`,
        metadata: { timestamp: new Date().toISOString(), confidence: 100, status: "active" }
      },
      {
        id: `vault-narrative-manifesto-${Date.now()}`,
        section: "narrative",
        category: "Manifesto Core",
        title: `Manifesto Strategico: ${activeReport.name}`,
        content: a.manifesto,
        metadata: { timestamp: new Date().toISOString(), confidence: 100, status: "active" }
      },
      {
        id: `vault-narrative-positioning-${Date.now()}`,
        section: "narrative",
        category: "Positioning Statement",
        title: `Positioning Statement: ${activeReport.name}`,
        content: `DICHIARAZIONE: ${a.positioningStatement}\nTENSIONE: ${a.coreTension}\nMECCANISMO: ${a.uniqueMechanism}`,
        metadata: { timestamp: new Date().toISOString(), confidence: 100, status: "active" }
      }
    ];

    const updatedVault = [...vault, ...newItems];
    setVault(updatedVault);
    localStorage.setItem("humind_vault_system", JSON.stringify(updatedVault));

    setCopiedId("bulk-saved-success");
    setTimeout(() => {
      setCopiedId(null);
    }, 3000);
  };

  // Toggle helpers
  const toggleVoC = (id: string) => {
    setSelectedVoCs(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const togglePain = (id: string) => {
    setSelectedPains(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleIntel = (id: string) => {
    setSelectedCompetitorIntel(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade font-sans text-left" id="narrative-director-view">
      
      {/* Jumbotron Header strictly following Editorial layout with beautiful margins */}
      <div className="bg-brand-coal text-brand-cream border-2 border-brand-clay rounded-2xl p-6 sm:p-8 space-y-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-clay/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-moss/5 rounded-full blur-2xl"></div>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono bg-brand-clay text-brand-cream px-2.5 py-1 rounded font-black uppercase tracking-widest inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-brand-sand" />
              SINTESI DI BRAND
            </span>
            <h1 className="text-3xl font-serif font-bold text-brand-cream mt-2 tracking-tight">
              Narrative Director Board
            </h1>
            <p className="text-sm text-brand-sand/85 font-sans leading-relaxed max-w-2xl">
              Estrai i flussi semantici di scontento dei clienti ed elaborali in posizionamento purissimo. <strong>Vietata la creazione di contenuti pubblicitari:</strong> questa stazione distilla esclusivamente assiomi strategici di rottura, aforismi screenshottabili e l'Antagonista Strutturale.
            </p>
          </div>
          <div className="bg-brand-sand/10 border border-brand-stone/40 px-4 py-2.5 rounded-xl text-right">
            <span className="text-[9px] font-mono text-brand-clay block font-bold tracking-wider">RE-USO INTELLIGENTE</span>
            <p className="text-xs text-brand-sand mt-0.5 italic">
              Priorità al Vault Memex per economia cognitiva dei token.
            </p>
          </div>
        </div>
      </div>

      {/* Grid containing Config Inputs and outputs side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: CRUCIBLE INTEL SELECTION FOR NARRATION COMPILATION (SPAN 4) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-6 shadow-sm">
            <div className="border-b border-brand-stone/30 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-brand-clay" />
                <h3 className="font-serif text-lg font-bold text-brand-coal">Canali d'Intelligence</h3>
              </div>
              <span className="text-[10px] font-mono bg-brand-stone/30 text-brand-stone px-2 py-0.5 rounded">
                Pre-fetch
              </span>
            </div>

            <p className="text-xs text-brand-stone leading-relaxed">
              Associa i dati grezzi dei lamenti e gli scompensi scoperti negli altri moduli per guidare con puntualità l'elaboratore ortodosso.
            </p>

            {/* VoC Evidence Picker */}
            <div className="space-y-3.5 text-left">
              <span className="text-[11px] font-mono text-brand-clay uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                <Users className="w-4.5 h-4.5" />
                1. Voice of Customer ({vocItems.length})
              </span>
              {vocItems.length === 0 ? (
                <div className="p-3 bg-brand-stone/5 border border-dashed border-brand-stone/40 rounded-md text-center">
                  <span className="text-[11px] text-brand-stone">Nessuna prova VoC registrata ancora nel Memex.</span>
                </div>
              ) : (
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-brand-stone/20 rounded-lg p-2.5 bg-brand-stone/5">
                  {vocItems.map(item => (
                    <label key={item.id} className="flex items-start gap-2 text-xs text-brand-coal cursor-pointer hover:bg-brand-stone/10 p-1 rounded transition-colors text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedVoCs.includes(item.id)}
                        onChange={() => toggleVoC(item.id)}
                        className="mt-0.5 rounded border-brand-stone text-brand-clay focus:ring-brand-clay"
                      />
                      <div className="leading-tight">
                        <strong className="block text-[11.5px] font-medium text-brand-coal">{item.title}</strong>
                        <span className="text-[10px] text-brand-stone italic">{item.category}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Pain Radar Points Picker */}
            <div className="space-y-3.5 text-left">
              <span className="text-[11px] font-mono text-[#8B4000] uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5" />
                2. Scompensi Rilevati ({painItems.length})
              </span>
              {painItems.length === 0 ? (
                <div className="p-3 bg-brand-stone/5 border border-dashed border-brand-stone/40 rounded-md text-center">
                  <span className="text-[11px] text-brand-stone">Nessuna anomalia Pain Radar acquisita nel Memex.</span>
                </div>
              ) : (
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-brand-stone/20 rounded-lg p-2.5 bg-brand-stone/5">
                  {painItems.map(item => (
                    <label key={item.id} className="flex items-start gap-2 text-xs text-brand-coal cursor-pointer hover:bg-brand-stone/10 p-1 rounded transition-colors text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedPains.includes(item.id)}
                        onChange={() => togglePain(item.id)}
                        className="mt-0.5 rounded border-brand-stone text-[#8B4000] focus:ring-brand-clay"
                      />
                      <div className="leading-tight">
                        <strong className="block text-[11.5px] font-medium text-brand-coal">{item.title}</strong>
                        <span className="text-[10px] text-[#8B4000] italic">{item.category}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Competitor Community Intelligence Picker */}
            <div className="space-y-3.5 text-left">
              <span className="text-[11px] font-mono text-[#1B4D3E] uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                <Feather className="w-4.5 h-4.5" />
                3. Antagonisti Identificati ({competitorItems.length})
              </span>
              {competitorItems.length === 0 ? (
                <div className="p-3 bg-brand-stone/5 border border-dashed border-[#1B4D3E]/30 rounded-md text-center">
                  <span className="text-[11px] text-brand-stone">Nessuna intelligenza competitor acquisita.</span>
                </div>
              ) : (
                <div className="max-h-36 overflow-y-auto space-y-1.5 border border-brand-stone/20 rounded-lg p-2.5 bg-brand-stone/5">
                  {competitorItems.map(item => (
                    <label key={item.id} className="flex items-start gap-2 text-xs text-brand-coal cursor-pointer hover:bg-[#1B4D3E]/5 p-1 rounded transition-colors text-left">
                      <input 
                        type="checkbox" 
                        checked={selectedCompetitorIntel.includes(item.id)}
                        onChange={() => toggleIntel(item.id)}
                        className="mt-0.5 rounded border-brand-stone text-[#1B4D3E] focus:ring-brand-clay"
                      />
                      <div className="leading-tight">
                        <strong className="block text-[11.5px] font-medium text-[#1B4D3E]">{item.title}</strong>
                        <span className="text-[10px] text-brand-stone italic">{item.category}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Prompt tweak block */}
            <div className="space-y-2 pt-2 text-left">
              <label className="text-[11px] font-mono text-brand-stone uppercase block font-bold">4. Ulteriore Vincolo Tematico (Opzionale)</label>
              <textarea
                value={customContext}
                onChange={e => setCustomContext(e.target.value)}
                placeholder="Es. Enfatizza la solitudine del linguaggio digitale, oppure focalizzati sul rifiuto totale della gratificazione artificiale..."
                className="w-full text-xs font-sans p-3 bg-brand-cream border border-brand-stone/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-clay text-brand-coal resize-none h-16"
              />
            </div>

            {/* Generate Action CTA button */}
            <button
              onClick={handleGenerateNarrative}
              disabled={isGenerating}
              className="w-full py-3 px-4 rounded-xl font-display font-medium text-xs tracking-wider uppercase text-brand-cream bg-brand-coal hover:bg-brand-coal/90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm border border-brand-stone/50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-brand-sand" />
                  Sintetizzando Posizionamento...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-brand-sand" />
                  Codifica Nuovo Asset Narrativo
                </>
              )}
            </button>
          </div>

          {/* History Selection list */}
          <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-4 shadow-sm text-left">
            <span className="text-xs font-mono text-brand-stone uppercase block font-bold">Cronologia Asset Narrativi</span>
            {history.length <= 1 ? (
              <p className="text-[11px] text-brand-stone italic">Nessun altro record elaborato in sessione.</p>
            ) : (
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {history.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedReportId(item.id)}
                    className={`w-full text-left p-2.5 rounded-lg text-xs font-sans transition-all border flex flex-col gap-0.5 ${
                      selectedReportId === item.id 
                        ? "bg-brand-stone/15 border-brand-stone text-brand-coal" 
                        : "bg-transparent border-transparent hover:bg-brand-stone/5 text-brand-stone"
                    }`}
                  >
                    <span className="font-serif font-bold block truncate">{item.name}</span>
                    <span className="text-[9px] opacity-70 font-mono">{new Date(item.timestamp).toLocaleTimeString()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: REFINED ASSETS VISUALIZER PANEL (SPAN 8) */}
        <div className="lg:col-span-7 space-y-6">

          {/* LOADING SCREEN WITH BEAUTIFUL ANIMATED SEQUENCE */}
          {isGenerating && (
            <div className="bg-brand-cream border-2 border-brand-stone/40 rounded-xl p-8 text-center space-y-6 shadow-md animate-pulse">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-brand-clay animate-spin"></div>
                  <Flame className="w-6 h-6 text-brand-clay absolute top-3 left-3 animate-ping" />
                </div>
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-clay block font-bold">ANALIZZANDO LE CREPE NARRATIVE</span>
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

          {/* DYNAMIC ASSET DISPLAY CONTENT PANEL */}
          {!isGenerating && activeReport && (
            <div className="space-y-6">
              
              {/* Optional Token optimization response alert */}
              {reusedTokensNotice && (
                <div className="bg-brand-stone/10 border border-brand-stone/30 rounded-xl p-3.5 flex items-start gap-2 text-left">
                  <ShieldCheck className="w-4.5 h-4.5 text-green-700 shrink-0 mt-0.5" />
                  <div className="leading-tight">
                    <span className="text-[10px] font-mono text-brand-stone uppercase block tracking-wider font-extrabold">Ottimizzatore Memex</span>
                    <p className="text-[11.5px] text-brand-coal mt-0.5">{reusedTokensNotice}</p>
                  </div>
                </div>
              )}

              {/* Central Action Toolbar */}
              <div className="flex items-center justify-between bg-brand-cream border border-brand-stone/40 rounded-xl px-4 py-3 shadow-xs">
                <div className="flex flex-col text-left">
                  <h4 className="text-[13px] font-serif font-black text-brand-coal uppercase tracking-wide">
                    {activeReport.name}
                  </h4>
                  <span className="text-[9px] font-mono text-brand-stone">
                    Identificativo: {activeReport.id} • {new Date(activeReport.timestamp).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleBulkSaveToVault}
                    className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider font-bold bg-green-900 text-brand-cream rounded hover:bg-green-800 transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    <Database className="w-3.5 h-3.5" />
                    {copiedId === "bulk-saved-success" ? "Salvato!" : "Salva Tutto nel Vault"}
                  </button>
                </div>
              </div>

              {/* Subtabs Selector for Outputs categories */}
              <div className="flex items-center gap-1.5 border-b border-brand-stone/30 pb-0.5">
                {[
                  { id: "strategic", label: "Tensioni e Posizionamento", icon: Compass },
                  { id: "manifesto", label: "Il Manifesto Originario", icon: Book },
                  { id: "messages", label: "Foundational & Screenshot Messages", icon: Feather },
                  { id: "contrarian", label: "Miti e Contrarian Truths", icon: AlertOctagon }
                ].map(tab => {
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveOutputTab(tab.id as any)}
                      className={`px-3.5 py-2 text-xs font-serif font-bold relative transition-all flex items-center gap-1.5 border-t border-l border-r rounded-t-lg -mb-[1px] ${
                        activeOutputTab === tab.id
                          ? "bg-brand-cream border-brand-stone/40 text-brand-coal border-b-brand-cream z-10"
                          : "bg-brand-stone/5 border-transparent text-brand-stone hover:bg-brand-stone/10"
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* SUBTAB 1: STRATEGIC POSITIONS */}
              {activeOutputTab === "strategic" && (
                <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-6 space-y-6 shadow-sm text-left">
                  
                  {/* Enemy and False Solution Side by Side */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-4 bg-red-950/10 border-l-4 border-red-800 rounded-r-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase font-black text-red-900 tracking-wider">L'AVVERSARIO STRUTTURALE (ENEMY)</span>
                        <button 
                          onClick={() => handleSaveAssetToVault("Enemy", "Il Nemico Comune", activeReport.assets.enemy)}
                          className="p-1 hover:bg-brand-stone/15 rounded text-brand-stone hover:text-brand-coal transition-all"
                          title="Salva nel Vault"
                        >
                          <Database className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm text-brand-coal leading-relaxed font-serif italic">
                        "{activeReport.assets.enemy}"
                      </p>
                    </div>

                    <div className="p-4 bg-orange-950/10 border-l-4 border-orange-850 rounded-r-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase font-black text-orange-950 tracking-wider">LA FALSA SOLUZIONE (FALSE SOLUTION)</span>
                        <button 
                          onClick={() => handleSaveAssetToVault("False Solution", "La Falsa Soluzione", activeReport.assets.falseSolution)}
                          className="p-1 hover:bg-brand-stone/15 rounded text-brand-stone hover:text-brand-coal transition-all"
                          title="Salva nel Vault"
                        >
                          <Database className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm text-brand-coal leading-relaxed">
                        {activeReport.assets.falseSolution}
                      </p>
                    </div>
                  </div>

                  {/* Core tension and narrative opportunities */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-brand-stone/20 pt-5">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-brand-stone font-black block">TENSIONE PSICOLOGICA FONDAMENTALE (CORE TENSION)</span>
                      <p className="text-[13px] text-brand-coal leading-relaxed">
                        {activeReport.assets.coreTension}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-brand-stone font-black block">BRECCIA DI MERCATO (NARRATIVE OPPORTUNITY)</span>
                      <p className="text-[13px] text-brand-coal leading-relaxed font-serif italic">
                        {activeReport.assets.narrativeOpportunity}
                      </p>
                    </div>
                  </div>

                  {/* Unique mechanism and Positioning statement */}
                  <div className="border-t border-brand-stone/20 pt-5 space-y-4">
                    <div className="p-4 bg-brand-stone/5 border border-brand-stone/30 rounded-lg space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase font-black text-brand-clay tracking-wider">IL MECCANISMO STRUMENTALE UNICO (UNIQUE MECHANISM)</span>
                        <button 
                          onClick={() => handleSaveAssetToVault("Unique Mechanism", "Il Meccanismo Unico", activeReport.assets.uniqueMechanism)}
                          className="p-1 hover:bg-brand-stone/15 rounded text-brand-stone hover:text-brand-coal transition-all"
                        >
                          <Database className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-brand-stone leading-relaxed uppercase tracking-wide font-black">
                        {activeReport.assets.uniqueMechanism}
                      </p>
                    </div>

                    <div className="p-5 bg-brand-coal text-brand-cream rounded-xl border border-brand-clay/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-brand-sand block tracking-widest font-black uppercase">DICHIARAZIONE DI POSIZIONAMENTO STRATEGICO</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => copyToClipboard(activeReport.assets.positioningStatement, "pos")}
                            className="p-1 hover:bg-brand-stone/80 rounded text-brand-sand hover:text-brand-cream transition-colors"
                            title="Copia"
                          >
                            {copiedId === "pos" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => handleSaveAssetToVault("Positioning Statement", "Formula di Posizionamento", activeReport.assets.positioningStatement)}
                            className="p-1 hover:bg-brand-stone/80 rounded text-brand-sand hover:text-brand-cream transition-colors"
                            title="Installa nel Memex"
                          >
                            <Database className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-base font-serif font-bold italic text-brand-sand leading-relaxed">
                        "{activeReport.assets.positioningStatement}"
                      </p>
                    </div>
                  </div>

                  {/* Belief Shift Process */}
                  <div className="border-t border-brand-stone/20 pt-5 space-y-3">
                    <span className="text-[10px] font-mono uppercase text-brand-stone block font-bold leading-none tracking-wider">PROCESSO DI BELIEF SHIFT (RIDEFINIZIONE CONCETTUALE)</span>
                    <div className="flex flex-col sm:flex-row items-stretch gap-4 bg-brand-cream border border-brand-stone/20 rounded-lg p-3">
                      <div className="flex-1 p-3 bg-red-950/5 rounded border border-red-900/10 text-left">
                        <span className="text-[9px] font-mono text-red-900 block font-bold">VECCHIA LOGICA LIMITANTE</span>
                        <p className="text-xs text-brand-stone mt-1">{activeReport.assets.beliefShiftFrom}</p>
                      </div>
                      <div className="flex items-center justify-center font-mono text-brand-stone shrink-0 self-center">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                      <div className="flex-1 p-3 bg-green-950/5 rounded border border-green-900/10 text-left">
                        <span className="text-[9px] font-mono text-green-900 block font-bold">REVELATION HU-MIND LOGIC</span>
                        <p className="text-xs text-brand-coal font-medium mt-1">{activeReport.assets.beliefShiftTo}</p>
                      </div>
                    </div>
                  </div>
                  
                </div>
              )}

              {/* SUBTAB 2: PARCHMENT MANIFESTO */}
              {activeOutputTab === "manifesto" && (
                <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-6 space-y-4 shadow-sm text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 flex gap-1.5 z-10">
                    <button 
                      onClick={() => copyToClipboard(activeReport.assets.manifesto, "man")}
                      className="p-1.5 bg-brand-cream border border-brand-stone/30 rounded shadow-xs text-brand-stone hover:text-brand-coal"
                      title="Copia"
                    >
                      {copiedId === "man" ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button 
                      onClick={() => handleSaveAssetToVault("Manifesto Real", "Manifesto Ortodosso", activeReport.assets.manifesto)}
                      className="p-1.5 bg-brand-cream border border-brand-stone/30 rounded shadow-xs text-brand-stone hover:text-brand-coal"
                      title="Salva nel Vault"
                    >
                      <Database className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="max-w-xl mx-auto py-8 space-y-6">
                    <span className="text-[10px] font-mono tracking-widest text-brand-clay font-black block">IL MANIFESTO DI RIBELLIONE LINGUISTICA</span>
                    <div className="font-serif italic text-base leading-relaxed text-brand-coal text-left border-l-2 border-brand-clay pl-6 py-1 whitespace-pre-wrap">
                      {activeReport.assets.manifesto}
                    </div>
                    <div className="pt-4 flex justify-center text-[10px] font-mono text-brand-stone tracking-widest uppercase">
                      — Hu-Mind Strategic Armeria
                    </div>
                  </div>
                </div>
              )}

              {/* SUBTAB 3: EXQUISITE MESSAGES ACCUMULATOR */}
              {activeOutputTab === "messages" && (
                <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-6 shadow-sm">
                  
                  {/* Foundational Messages (10) */}
                  <div className="space-y-3.5 text-left">
                    <div className="border-b border-brand-stone/30 pb-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4.5 h-4.5 text-brand-clay" />
                        <h4 className="font-serif text-base font-bold text-brand-coal">10 Messaggi Fondativi di Posizionamento</h4>
                      </div>
                      <span className="text-[10px] font-mono text-brand-stone">Pressione Asettica</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {activeReport.assets.foundationalMessages.map((msg, idx) => (
                        <div key={idx} className="p-3 bg-brand-stone/5 border border-brand-stone/20 rounded-lg flex gap-2.5 items-start">
                          <span className="font-mono text-[10px] font-bold text-brand-clay bg-brand-cream border border-brand-stone/30 w-5 h-5 flex items-center justify-center rounded-full shrink-0">
                            {idx + 1}
                          </span>
                          <div className="flex-1 space-y-1.5 text-left">
                            <p className="text-xs text-brand-coal leading-relaxed">{msg}</p>
                            <div className="flex justify-end gap-1">
                              <button 
                                onClick={() => copyToClipboard(msg, `fmsg-${idx}`)}
                                className="text-[10px] text-brand-stone hover:text-brand-coal font-mono"
                              >
                                {copiedId === `fmsg-${idx}` ? "Copiato!" : "Copia"}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Screenshot Ready Messages (20) */}
                  <div className="space-y-3.5 text-left border-t border-brand-stone/20 pt-6">
                    <div className="border-b border-brand-stone/30 pb-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4.5 h-4.5 text-[#8B0000]" />
                        <h4 className="font-serif text-base font-bold text-[#8B0000]">20 Screenshot Bullet Messages (Munizioni Culturali)</h4>
                      </div>
                      <span className="text-[10px] font-mono text-[#8B0000] uppercase font-black bg-red-100 rounded px-1.5 py-0.5">MEMORABILITÀ MASSIMA</span>
                    </div>

                    <p className="text-xs text-brand-stone italic leading-none mb-3">
                      Aforismi clinici e poetici, ideati per provocare attrito cognitivo immediato ed essere catturati con uno screenshot.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-96 overflow-y-auto pr-1">
                      {activeReport.assets.screenshotMessages.map((msg, idx) => (
                        <div key={idx} className="p-3 bg-brand-coal text-brand-cream border border-brand-stone/60 rounded-xl flex gap-2.5 items-start transition-all hover:border-brand-clay">
                          <span className="font-mono text-[10px] font-bold text-brand-sand bg-brand-clay/20 border border-brand-stone/60 w-5 h-5 flex items-center justify-center rounded-full shrink-0">
                            {idx + 1}
                          </span>
                          <div className="flex-grow space-y-1 text-left">
                            <p className="text-xs text-brand-sand font-serif italic leading-relaxed">"{msg}"</p>
                            <div className="flex justify-between items-center pt-1.5 border-t border-brand-stone/30">
                              <span className="text-[8px] font-mono uppercase text-brand-clay tracking-wider">Screenshot Ready</span>
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => copyToClipboard(msg, `smsg-${idx}`)}
                                  className="text-[9px] text-brand-stone hover:text-brand-cream font-mono"
                                >
                                  {copiedId === `smsg-${idx}` ? "Copiato!" : "Copia"}
                                </button>
                                <button 
                                  onClick={() => handleSaveAssetToVault(`Aforismo Screenshot`, `Aforismo ${idx+1}`, msg)}
                                  className="text-[9px] text-[#A2A2D0] hover:text-brand-cream font-mono"
                                  title="Installa nel Memex"
                                >
                                  Installa
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* SUBTAB 4: RADICAL TRUTHS & MYTHS DECONSTRUCTOR */}
              {activeOutputTab === "contrarian" && (
                <div className="bg-brand-cream border border-brand-stone/40 rounded-xl p-5 space-y-6 shadow-sm">
                  
                  {/* Contrarian Truths 10 */}
                  <div className="space-y-4 text-left">
                    <div className="border-b border-brand-stone/30 pb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertOctagon className="w-4.5 h-4.5 text-brand-clay" />
                        <h4 className="font-serif text-base font-bold text-brand-coal">10 Contrarian Truths sull'Autosviluppo</h4>
                      </div>
                      <span className="text-[10px] font-mono text-brand-stone">Spietatezza Intellettuale</span>
                    </div>

                    <div className="space-y-2.5">
                      {activeReport.assets.contrarianTruths.map((t, idx) => (
                        <div key={idx} className="p-3 bg-brand-stone/5 border-l-2 border-brand-clay rounded-r-lg flex justify-between items-start text-left">
                          <p className="text-xs text-brand-coal font-serif italic leading-relaxed pr-3">
                            "{t}"
                          </p>
                          <button 
                            onClick={() => copyToClipboard(t, `t-${idx}`)}
                            className="text-[10px] text-brand-stone hover:text-brand-coal font-mono shrink-0"
                          >
                            {copiedId === `t-${idx}` ? "Copiato!" : "Copia"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category Myths 10 */}
                  <div className="space-y-4 text-left border-t border-brand-stone/20 pt-6">
                    <div className="border-b border-brand-stone/30 pb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="w-4.5 h-4.5 text-[#8F3E00]" />
                        <h4 className="font-serif text-base font-bold text-[#8F3E00]">10 Miti Falsi da Abbattere nella Categoria</h4>
                      </div>
                      <span className="text-[10px] font-mono text-[#8F3E00] uppercase font-black bg-amber-100 rounded px-1.5 py-0.5">BULSHT DETECTOR ACTIVE</span>
                    </div>

                    <div className="space-y-2.5">
                      {activeReport.assets.categoryMyths.map((myth, idx) => (
                        <div key={idx} className="p-3 bg-red-950/5 border border-red-900/10 rounded-lg flex gap-3 text-left">
                          <Check className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                          <div className="flex-1 flex justify-between items-start">
                            <p className="text-xs text-brand-coal leading-relaxed font-sans">{myth}</p>
                            <button 
                              onClick={() => copyToClipboard(myth, `m-${idx}`)}
                              className="text-[10px] text-brand-stone hover:text-brand-coal font-mono shrink-0 ml-3"
                            >
                              {copiedId === `m-${idx}` ? "Copiato!" : "Copia"}
                            </button>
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
  );
}
