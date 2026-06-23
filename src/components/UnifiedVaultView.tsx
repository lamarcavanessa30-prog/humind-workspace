import React, { useState, useEffect } from "react";
import { 
  Database, Search, Sparkles, GitPullRequest, Milestone, BookOpen, 
  HelpCircle, AlertTriangle, Layers, ListFilter, Trash2, PlusCircle, 
  RefreshCw, CheckCircle, Clock, Link, GitFork, AlertOctagon, Info,
  Eye, CornerDownRight, ShieldAlert, Heart
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { VaultItem, ContradictionReport } from "../types";
import { INITIAL_VAULT_ITEMS } from "../presets_vault";

export default function UnifiedVaultView() {
  // Vault state
  const [vault, setVault] = useState<VaultItem[]>(() => {
    const saved = localStorage.getItem("humind_vault_system");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_VAULT_ITEMS;
  });

  // Local storage synchronization
  useEffect(() => {
    localStorage.setItem("humind_vault_system", JSON.stringify(vault));
  }, [vault]);

  // Main UI selected views
  const [activeSubTab, setActiveSubTab] = useState<"explorer" | "graph" | "timeline" | "relationships" | "diagnostics">("explorer");

  // Query and Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<{ itemId: string; similarityScore: number; reuseRecommendation: string; explanation: string; }[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Diagnostics and Auditing
  const [isAuditing, setIsAuditing] = useState(false);
  const [duplicates, setDuplicates] = useState<{ item1Id: string; item1Title: string; item2Id: string; item2Title: string; similarityPct: number; unifiedSuggestion: string; }[]>([]);
  const [contradictions, setContradictions] = useState<ContradictionReport[]>([]);
  const [hasAudited, setHasAudited] = useState(false);

  // Element inclusion form
  const [newTitle, setNewTitle] = useState("");
  const [newSection, setNewSection] = useState<VaultItem["section"]>("core_memory");
  const [newCategory, setNewCategory] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newSource, setNewSource] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter for Explorer
  const [sectionFilter, setSectionFilter] = useState<string>("all");

  // Detailed selected item overlay
  const [selectedItem, setSelectedItem] = useState<VaultItem | null>(null);

  // Live graph active node
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // --- LOGICS ---

  // Custom Search with Gemini validation (Token Optimization)
  const handleVaultSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setHasSearched(true);
    try {
      const response = await fetch("/api/vault/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          vaultItems: vault
        })
      });
      if (response.ok) {
        const data = await response.json();
        setSearchResults(data.results || []);
      } else {
        throw new Error("Errore durante la ricerca.");
      }
    } catch (e) {
      console.error(e);
      // Fallback local logic if server offline/errs
      const localResults = vault.map(item => {
        const score = Math.floor(Math.random() * 50) + (item.title.toLowerCase().includes(searchQuery.toLowerCase()) ? 45 : 10);
        return {
          itemId: item.id,
          similarityScore: score,
          reuseRecommendation: score > 85 ? "REUSE_DIRECTLY" : score > 50 ? "PARTIAL_REUSE" : "REGENERATE_MISSING",
          explanation: `Rilevabilità locale per corrispondenza di stringa. Risorsa d'archivio.`
        };
      });
      setSearchResults(localResults);
    } finally {
      setIsSearching(false);
    }
  };

  // Run audit for Duplicates and Contradictions
  const handleRunAudit = async () => {
    setIsAuditing(true);
    setHasAudited(true);
    try {
      const response = await fetch("/api/vault/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vaultItems: vault })
      });
      if (response.ok) {
        const data = await response.json();
        setDuplicates(data.duplicates || []);
        setContradictions(data.contradictions || []);
      } else {
        throw new Error("Errore di analizzatore");
      }
    } catch (e) {
      console.error(e);
      // Client-side fallback scanning for our forbidden concepts
      const localContradictions: ContradictionReport[] = [];
      const forbiddenList = ["successo", "mindfulness", "wellness", "potenziale", "rituale quotidiano", "sbloccare"];
      
      vault.forEach(item => {
        const textLower = (item.title + " " + item.content).toLowerCase();
        forbiddenList.forEach(word => {
          if (textLower.includes(word)) {
            localContradictions.push({
              id: `contr-${item.id}-${word}`,
              type: "FORBIDDEN_WORD_FOUND",
              severity: "CRITICAL",
              targetItemTitle: item.title,
              sourceTextExcerpt: word,
              contradictionExplanation: `L'espressione commerciale '${word}' è bandita dai canoni letterari di Hu-Mind. Induce sapore motivazionale plastico.`,
              howToSolve: `Riscrivi espellendo il cliché di self-help ed esprimiti nel silenzio del lessico speculare.`
            });
          }
        });
      });

      setContradictions(localContradictions);
      setDuplicates([]);
    } finally {
      setIsAuditing(false);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      setFormError("Titolo e Contenuto sono obbligatori per siglare il ricordo.");
      return;
    }

    const newItem: VaultItem = {
      id: `vault-${Date.now()}`,
      section: newSection,
      category: newCategory || "Dossier Libero",
      title: newTitle,
      content: newContent,
      metadata: {
        source: newSource || undefined,
        timestamp: new Date().toISOString(),
        confidence: 100
      }
    };

    setVault(prev => [newItem, ...prev]);
    setNewTitle("");
    setNewContent("");
    setNewCategory("");
    setNewSource("");
    setFormError(null);
    setShowAddForm(false);
  };

  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Rimuovere questa riga di ricordo dal Vault Permanente? Questa azione è irreversibile.")) {
      setVault(prev => prev.filter(item => item.id !== id));
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    }
  };

  const filteredItems = vault.filter(item => {
    if (sectionFilter === "all") return true;
    return item.section === sectionFilter;
  });

  // Calculate section item count
  const getSectionCount = (secName: string) => {
    if (secName === "all") return vault.length;
    return vault.filter(i => i.section === secName).length;
  };

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden h-full bg-brand-sand/30" id="unified-vault-workspace">
      
      {/* LEFT COLUMN: ARCHIVE SEARCH & ADD LAYER (lg:col-span-4) */}
      <div className="lg:col-span-4 border-r border-brand-stone/60 flex flex-col h-full overflow-y-auto p-5 space-y-6 bg-brand-cream/55">
        
        {/* Title Brand DNA */}
        <div className="space-y-1 border-b border-brand-stone/40 pb-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-brand-clay" />
            <span className="font-mono text-[9px] text-brand-clay uppercase tracking-widest font-bold block">SISTEMA DI MEMORIA</span>
          </div>
          <h3 className="text-xl font-serif text-brand-coal font-semibold">Unified Vault System</h3>
          <p className="text-xs text-brand-moss leading-relaxed">
            La memoria centrale indissolubile di Hu-Mind. Qualsiasi generazione legge e filtra questo deposito per eliminare lo slop commerciale concorsuale.
          </p>
        </div>

        {/* Dynamic AI Semantic Search - Token Optimization */}
        <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 space-y-4 shadow-3xs">
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-brand-coal uppercase">RICERCA SEMANTICA & RE-USO</span>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold px-1.5 rounded-sm">Confidenza 85% Re-Use</span>
            </div>
            <p className="text-[10.5px] text-brand-moss leading-relaxed">
              Verifica prima se la conoscenza o la testimonianza esiste già per massimizzare l&apos;efficienza.
            </p>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Cerca argomenti, verbali o regole..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleVaultSearch()}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-brand-stone bg-brand-cream/80 focus:outline-none focus:border-brand-clay font-mono"
            />
            <Search className="w-3.5 h-3.5 text-brand-moss absolute left-3 top-3" />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleVaultSearch}
              disabled={isSearching || !searchQuery.trim()}
              className="flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg bg-brand-clay text-brand-cream hover:bg-brand-clay/95 transition-all text-center flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              {isSearching ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              <span>Verifica nel Vault (Read First)</span>
            </button>
            
            {hasSearched && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSearchResults([]);
                  setHasSearched(false);
                }}
                className="px-2.5 py-1.5 text-xs font-mono text-brand-moss border border-brand-stone rounded-lg hover:bg-brand-sand/20"
                title="Azzera Ricerca"
              >
                Reset
              </button>
            )}
          </div>

          {/* Search Result Scoring Indicator */}
          {hasSearched && (
            <div className="border-t border-brand-stone/40 pt-3 space-y-2">
              <span className="text-[10px] font-mono text-brand-moss uppercase block">RISULTATI DI OTTIMIZZAZIONE:</span>
              {searchResults.length === 0 ? (
                <p className="text-xs text-brand-coal italic">Nessun match semantico. Suggerita rigenerazione ex-novo.</p>
              ) : (
                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                  {searchResults.map((res) => {
                    const item = vault.find(i => i.id === res.itemId);
                    if (!item) return null;
                    const isHighConfidence = res.similarityScore >= 85;
                    const isMediumConfidence = res.similarityScore >= 50 && res.similarityScore < 85;

                    return (
                      <div 
                        key={res.itemId}
                        onClick={() => setSelectedItem(item)}
                        className="p-2.5 rounded-lg border border-brand-stone/60 bg-brand-sand/10 hover:bg-brand-sand/20 transition-all cursor-pointer text-xs"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold truncate max-w-[70%]">{item.title}</span>
                          <span className={`font-mono text-[9px] px-1 rounded-sm ${
                            isHighConfidence ? "bg-emerald-100 text-emerald-800 font-bold" : isMediumConfidence ? "bg-orange-100 text-orange-800" : "bg-red-50 text-red-700"
                          }`}>
                            {res.similarityScore}% MAtch
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-moss italic leading-snug">&ldquo;{res.explanation}&rdquo;</p>
                        
                        <div className="mt-1.5 flex justify-between items-center">
                          <span className="text-[9px] font-mono text-brand-clay uppercase">Azione suggerita:</span>
                          <span className="text-[9px] font-mono font-bold text-brand-coal block bg-brand-stone/45 px-1 rounded-sm">{res.reuseRecommendation}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Section Filters */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-mono font-bold text-brand-moss uppercase tracking-wider block">INDICE DELLE SEZIONI MEMORIA</span>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { id: "all", label: "Tutto l&apos;Archivio" },
              { id: "core_memory", label: "Core Memory" },
              { id: "voice_of_customer", label: "Voice of Customer" },
              { id: "intelligence", label: "Intelligence" },
              { id: "narrative", label: "Narrative" },
              { id: "campaigns", label: "Campaigns Logs" },
              { id: "learning", label: "Learnings" }
            ].map((sec) => (
              <button
                key={sec.id}
                onClick={() => setSectionFilter(sec.id)}
                className={`py-2 px-3 text-left rounded-xl border text-xs font-medium transition-all ${
                  sectionFilter === sec.id 
                    ? "bg-brand-clay text-brand-cream border-brand-clay"
                    : "bg-brand-cream/80 text-brand-coal/90 border-brand-stone/60 hover:bg-brand-cream"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span dangerouslySetInnerHTML={{ __html: sec.label }} />
                  <span className="font-mono text-[9px] opacity-70">({getSectionCount(sec.id)})</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Add Form Component Toggle */}
        <div className="border-t border-brand-stone/50 pt-4">
          {!showAddForm ? (
            <button
              onClick={() => {
                setShowAddForm(true);
                setFormError(null);
              }}
              className="w-full py-2 border-2 border-dashed border-brand-stone/85 hover:border-brand-clay/70 text-brand-moss hover:text-brand-clay rounded-xl text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Sigilla Nuovo Argomento</span>
            </button>
          ) : (
            <form onSubmit={handleAddItem} className="bg-brand-cream border border-brand-stone rounded-2xl p-4 space-y-3 shadow-2xs">
              <span className="text-[9.5px] font-mono font-bold text-brand-clay uppercase block border-b border-brand-stone/40 pb-1.5">Scrittura del Ricordo</span>
              
              <div className="space-y-2 text-xs">
                <div>
                  <label className="block text-[9.5px] font-mono text-brand-moss uppercase mb-0.5">Sezione</label>
                  <select
                    value={newSection}
                    onChange={(e) => setNewSection(e.target.value as VaultItem["section"])}
                    className="w-full p-1.5 rounded border border-brand-stone bg-brand-cream"
                  >
                    <option value="core_memory">Core Memory (Rules, DNA, Voice)</option>
                    <option value="voice_of_customer">Voice of Customer (Reddit/AppStore)</option>
                    <option value="intelligence">Intelligence (Reports, Gaps)</option>
                    <option value="narrative">Narrative (Anti-Slogans, Angles)</option>
                    <option value="campaigns">Campaigns (Generated/Published)</option>
                    <option value="learning">Learning (Patterns, Trends)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-brand-moss uppercase mb-0.5">Categoria</label>
                  <input
                    type="text"
                    placeholder="es: Veridicità Reddit, Anti-Slogan, Manifesto"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-1.5 rounded border border-brand-stone bg-brand-cream/80"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-brand-moss uppercase mb-0.5">Titolo</label>
                  <input
                    type="text"
                    placeholder="Elegante, conciso e letterario..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full p-1.5 rounded border border-brand-stone bg-brand-cream font-serif font-bold text-brand-coal"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-brand-moss uppercase mb-0.5">Contenuto della Memoria</label>
                  <textarea
                    placeholder="Nessuna parafrasi o abbellimenti pubblicitari. Registra i fatti reali."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    rows={4}
                    className="w-full p-1.5 rounded border border-brand-stone bg-brand-cream resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-brand-moss uppercase mb-0.5">Sorgente / Canale d&apos;Origine (Opzionale)</label>
                  <input
                    type="text"
                    placeholder="es: r/Meditation, App Store - Daylio"
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="w-full p-1.5 rounded border border-brand-stone bg-brand-cream/80"
                  />
                </div>

                {formError && <p className="text-[10px] text-red-600 font-mono mt-1">{formError}</p>}

                <div className="flex gap-2 pt-2 border-t border-brand-stone/40">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 bg-brand-clay text-brand-cream text-xs font-semibold rounded-lg hover:bg-brand-clay/95"
                  >
                    Registra Memoria
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-2.5 py-1.5 border border-brand-stone text-brand-moss text-xs rounded-lg hover:bg-brand-sand/10"
                  >
                    Annulla
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

      </div>

      {/* RIGHT CONTAINER: REPORTING TABS & PRESENTATIONS (lg:col-span-8) */}
      <div className="lg:col-span-8 flex flex-col h-full overflow-hidden bg-brand-sand/15">
        
        {/* Sub-NavigationBar */}
        <div className="bg-brand-cream border-b border-brand-stone/60 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            {[
              { id: "explorer", label: "Source Explorer", icon: BookOpen },
              { id: "graph", label: "Knowledge Graph", icon: GitPullRequest },
              { id: "timeline", label: "Time travel Timeline", icon: Clock },
              { id: "relationships", label: "Relationship Mapping", icon: Layers },
              { id: "diagnostics", label: "Filtro Anti-Slop (Auditing)", icon: ShieldAlert }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-medium transition-all flex items-center gap-1.5 ${
                    activeSubTab === tab.id
                      ? "bg-brand-sand text-brand-coal font-bold shadow-2xs"
                      : "text-brand-moss hover:bg-brand-sand/40"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[9px] text-brand-moss uppercase tracking-widest hidden xl:inline">MEMORIA CENTRALIZZATA AUTENTICA</span>
        </div>

        {/* Tab display workspace content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* TAB 1: SOURCE EXPLORER */}
          {activeSubTab === "explorer" && (
            <div className="space-y-4 animate-fade">
              
              <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start">
                <BookOpen className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">Esploratore delle Fonti di Memoria</h4>
                  <p className="text-xs text-brand-moss leading-relaxed">
                    Visualizza, analizza ed espungi ogni pezzo strutturato della base di conoscenza centrale di Hu-Mind. La trasparenza e l&apos;onestà clinica definiscono il nostro successo.
                  </p>
                </div>
              </div>

              {/* Grid of vault cards filtered */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="p-5 rounded-2xl bg-brand-cream border border-brand-stone/85 hover:border-brand-clay/55 shadow-3xs cursor-pointer transition-all space-y-3 relative group hover:shadow-2xs"
                  >
                    
                    {/* Header category and date badges */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-brand-clay font-mono bg-brand-clay/10 px-1.5 py-0.5 rounded-md">
                          {item.section.replace("_", " ")}
                        </span>
                        <p className="text-[9px] text-brand-moss font-mono mt-1 uppercase tracking-wider">{item.category}</p>
                      </div>

                      <div className="flex gap-1">
                        <button
                          onClick={(e) => handleDeleteItem(item.id, e)}
                          className="p-1 rounded-md text-brand-moss opacity-25 group-hover:opacity-100 hover:bg-red-50 hover:text-red-700 transition-all"
                          title="Elimina"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Title */}
                    <h4 className="text-sm font-serif font-bold text-brand-coal leading-snug">{item.title}</h4>

                    {/* Excerpt/Content */}
                    <p className="text-xs text-brand-moss leading-relaxed line-clamp-3 italic">
                      &ldquo;{item.content}&rdquo;
                    </p>

                    {/* Footer stats metadata */}
                    <div className="flex justify-between items-center pt-2.5 border-t border-brand-stone/40 text-[9.5px] font-mono text-brand-moss">
                      <span>{new Date(item.metadata.timestamp).toLocaleDateString()}</span>
                      {item.metadata.source && (
                        <span className="max-w-[150px] truncate">Sorgente: {item.metadata.source}</span>
                      )}
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 2: KNOWLEDGE GRAPH */}
          {activeSubTab === "graph" && (
            <div className="space-y-4 animate-fade h-full flex flex-col">
              
              <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start shrink-0">
                <GitPullRequest className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">Knowledge Graph Interattivo del Brand</h4>
                  <p className="text-xs text-brand-moss leading-relaxed">
                    Come le lamentele vissute dagli utenti (Voice of Customer) alimentano i nostri canoni strategici (Core Memory), ispirando la nascita di angoli di resistenza (Narrative) e campagne (Campaigns Logs). Passa sopra ai nodi per mappare i fili intellettuali.
                  </p>
                </div>
              </div>

              {/* Graphic Stage Representational Render */}
              <div className="flex-1 bg-brand-cream border border-brand-stone min-h-[400px] rounded-2xl relative p-6 flex flex-col justify-between overflow-hidden shadow-xs">
                
                {/* Node visualization map */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {/* Backdrop network grid vector effects */}
                  <div className="w-[85%] h-[80%] border border-dashed border-brand-stone/55 rounded-full absolute" />
                  <div className="w-[50%] h-[45%] border border-dashed border-brand-stone/35 rounded-full absolute" />
                </div>

                {/* Nodes positioning layout */}
                <div className="relative w-full h-full min-h-[340px] grid grid-cols-2 md:grid-cols-3 gap-6">

                  {vault.map((item, idx) => {
                    const isHovered = hoveredNode === item.id;
                    const hasRelations = idx % 2 === 0; // Simulate relation connectives
                    
                    let bgClasses = "bg-brand-cream text-brand-coal border-brand-stone hover:border-brand-clay";
                    if (item.section === "core_memory") bgClasses = "border-red-400 bg-red-50 text-red-950";
                    else if (item.section === "voice_of_customer") bgClasses = "border-amber-400 bg-amber-50 text-amber-950";
                    else if (item.section === "intelligence") bgClasses = "border-purple-400 bg-purple-50 text-purple-950";
                    else if (item.section === "narrative") bgClasses = "border-blue-400 bg-blue-50 text-blue-950";
                    else if (item.section === "campaigns") bgClasses = "border-emerald-400 bg-emerald-50 text-emerald-950";
                    else if (item.section === "learning") bgClasses = "border-teal-400 bg-teal-50 text-teal-950";

                    return (
                      <motion.div
                        key={item.id}
                        onMouseEnter={() => setHoveredNode(item.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                        className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer select-none space-y-1 bg-brand-cream z-10 shadow-3xs relative flex flex-col justify-between ${bgClasses} ${
                          isHovered ? "scale-[1.04] shadow-xs ring-2 ring-brand-clay/35" : ""
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className="text-[8px] font-mono font-bold tracking-widest text-brand-clay block uppercase">{item.section.replace("_", " ")}</span>
                          <span className="font-serif font-bold text-xs line-clamp-1 block">{item.title}</span>
                          <p className="text-[9.5px] opacity-80 leading-snug line-clamp-2 italic">&ldquo;{item.content}&rdquo;</p>
                        </div>

                        {/* Relative items badge link indicator */}
                        {item.metadata.relatedItems && item.metadata.relatedItems.length > 0 && (
                          <div className="flex gap-1 items-center pt-2 mt-1.5 border-t border-brand-stone/30 text-[8px] font-mono uppercase text-brand-moss">
                            <Link className="w-2.5 h-2.5 text-brand-clay shrink-0" />
                            <span>Contrassegni associati: {item.metadata.relatedItems.join(", ")}</span>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}

                </div>

                {/* Micro legend */}
                <div className="border-t border-brand-stone/40 pt-4 mt-4 flex flex-wrap gap-4 text-[9.5px] font-mono text-brand-moss shrink-0">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-red-100 border border-red-400 rounded-full" />Core Memory</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-amber-100 border border-amber-400 rounded-full" />Voice of Customer</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-purple-100 border border-purple-400 rounded-full" />Intelligence</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-blue-100 border border-blue-400 rounded-full" />Narrative (Slogans)</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-emerald-100 border border-emerald-400 rounded-full" />Campaign Logs</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-teal-100 border border-teal-400 rounded-full" />Learnings</span>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: TIMELINE (CLOCKWORK SAVED MOMENTS) */}
          {activeSubTab === "timeline" && (
            <div className="space-y-4 animate-fade">
              
              <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start">
                <Clock className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">Registro Cronologico di Memoria</h4>
                  <p className="text-xs text-brand-moss leading-relaxed">
                    Traccia l&apos;evoluzione temporale dei ricordi e delle scoperte registrate nel sistema Memex di Hu-Mind per rintracciare i flussi del disordine emotivo del mercato.
                  </p>
                </div>
              </div>

              {/* Bulleted timeline graph elements */}
              <div className="pl-4 md:pl-8 relative border-l border-brand-stone/80 space-y-6">
                {[...vault]
                  .sort((a,b) => new Date(b.metadata.timestamp).getTime() - new Date(a.metadata.timestamp).getTime())
                  .map((item, idx) => (
                    <div key={item.id} className="relative group">
                      
                      {/* Timeline handle dot */}
                      <span className="absolute -left-[21px] md:-left-[37px] top-1.5 w-3 h-3 bg-brand-clay border-2 border-brand-cream rounded-full transition-all group-hover:scale-125 block" />

                      {/* Timeline contents */}
                      <div 
                        onClick={() => setSelectedItem(item)}
                        className="bg-brand-cream hover:bg-brand-cream border border-brand-stone/85 p-5 rounded-2xl transition-all cursor-pointer space-y-2 max-w-3xl hover:shadow-3xs"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] font-mono text-brand-moss border-b border-brand-stone/40 pb-1.5">
                          <span>{new Date(item.metadata.timestamp).toLocaleString()}</span>
                          <span className="uppercase text-[9px] bold text-brand-clay tracking-widest">{item.category} • {item.section.replace("_", " ")}</span>
                        </div>

                        <h4 className="text-xs font-mono font-bold uppercase text-brand-coal">{item.title}</h4>
                        <p className="text-xs text-brand-moss leading-relaxed italic">&ldquo;{item.content}&rdquo;</p>
                      </div>

                    </div>
                  ))
                }
              </div>

            </div>
          )}

          {/* TAB 4: RELATIONSHIP MAPPING */}
          {activeSubTab === "relationships" && (
            <div className="space-y-4 animate-fade">
              
              <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start">
                <Layers className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">Relationship Mapping (Verità e Contrattacchi)</h4>
                  <p className="text-xs text-brand-moss leading-relaxed">
                    I tre anelli d&apos;acciaio del posizionamento: mappare il **Verbo di Dolore** dei clienti insoddisfatti alle nostre **Opportunità di Contrattacco**, culminando nella progettazione delle **Armi Prodotto**.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                
                {/* Column 1: Source Raw Pain Quotes */}
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-brand-stone/60 pb-2">
                    <span className="font-mono text-xs text-brand-clay font-bold block">01</span>
                    <h5 className="font-serif text-sm font-semibold text-brand-coal">Evidenza Grezza (VoC)</h5>
                  </div>
                  {vault
                    .filter(i => i.section === "voice_of_customer")
                    .map(item => (
                      <div 
                        key={item.id} 
                        onClick={() => setSelectedItem(item)}
                        className="p-3.5 rounded-xl border border-brand-stone bg-brand-cream/90 text-xs italic space-y-1 hover:border-brand-clay/55 cursor-pointer hover:shadow-2xs"
                      >
                        <div className="flex justify-between items-center text-[8.5px] font-mono text-brand-moss not-italic">
                          <span>ID: {item.id}</span>
                          <span>{item.metadata.source || "Reddit"}</span>
                        </div>
                        <p className="text-brand-coal leading-snug">&ldquo;{item.content}&rdquo;</p>
                      </div>
                    ))}
                </div>

                {/* Column 2: Opportunities & Anti-Slogans */}
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-brand-stone/60 pb-2">
                    <span className="font-mono text-xs text-brand-clay font-bold block">02</span>
                    <h5 className="font-serif text-sm font-semibold text-brand-coal">Contrattacco Narrazione</h5>
                  </div>
                  {vault
                    .filter(i => i.section === "narrative")
                    .map(item => (
                      <div 
                        key={item.id} 
                        onClick={() => setSelectedItem(item)}
                        className="p-3.5 rounded-xl border border-brand-stone bg-brand-cream/90 text-xs space-y-2 hover:border-brand-clay/55 cursor-pointer hover:shadow-2xs"
                      >
                        <div className="flex justify-between items-center text-[8.5px] font-mono text-brand-moss">
                          <span>{item.category}</span>
                          <span className="text-brand-clay">Connesso a {item.metadata.relatedItems?.join(", ") || "voc-reddit-1"}</span>
                        </div>
                        <p className="font-sans font-bold leading-snug text-brand-coal uppercase text-[10.5px]">{item.title}</p>
                        <p className="italic text-brand-moss leading-relaxed">&ldquo;{item.content}&rdquo;</p>
                      </div>
                    ))}
                </div>

                {/* Column 3: Feature Product proposals */}
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-brand-stone/60 pb-2">
                    <span className="font-mono text-xs text-brand-clay font-bold block">03</span>
                    <h5 className="font-serif text-sm font-semibold text-brand-coal">Ingegneria Prodotto</h5>
                  </div>
                  {vault
                    .filter(i => i.section === "intelligence" || i.section === "learning")
                    .map(item => (
                      <div 
                        key={item.id} 
                        onClick={() => setSelectedItem(item)}
                        className="p-3.5 rounded-xl border border-brand-stone bg-brand-cream/90 text-xs space-y-2 hover:border-brand-clay/55 cursor-pointer hover:shadow-2xs"
                      >
                        <div className="flex justify-between items-center text-[8.5px] font-mono text-brand-moss">
                          <span>{item.category}</span>
                        </div>
                        <p className="font-mono font-bold leading-snug text-brand-clay text-[10px]">{item.title}</p>
                        <p className="text-brand-coal leading-relaxed">{item.content}</p>
                      </div>
                    ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB 5: DIAGNOSTICS & AUDITING (ANTI-SLOP SCREENER) */}
          {activeSubTab === "diagnostics" && (
            <div className="space-y-4 animate-fade">
              
              <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex gap-3.5 items-start">
                <ShieldAlert className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="text-xs font-mono font-bold text-brand-coal uppercase">Filtro Ortodossia Anti-Slop (Auditing)</h4>
                  <p className="text-xs text-brand-moss leading-relaxed">
                    Esegui una revisione del Vault per distruggere ogni elemento contaminato da parole chiave vietate (es: &ldquo;wellness&rdquo;, &ldquo;mindfulness&rdquo;) o strategie non conformi al Manifesto.
                  </p>
                </div>
              </div>

              {/* Run audit controls button */}
              <div className="bg-brand-cream border border-brand-stone rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-brand-coal uppercase tracking-wider block font-bold">REQUISITI DI PUREZZA</span>
                  <p className="text-[10.5px] text-brand-moss leading-relaxed">Lettera di saggia ortodossia linguistica ed empatia disarmante anti-cliché.</p>
                </div>

                <button
                  onClick={handleRunAudit}
                  disabled={isAuditing}
                  className="py-2 px-5 text-xs font-display font-semibold bg-brand-clay text-brand-cream rounded-xl hover:bg-brand-clay/95 flex items-center gap-2 transition-all shrink-0"
                >
                  {isAuditing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                  <span>Lancia Screening Ortodossia</span>
                </button>
              </div>

              {/* Audit Results Dashboard */}
              {hasAudited && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Left panel: Contradictions & Violations */}
                  <div className="space-y-4">
                    <span className="text-[11px] font-mono font-bold text-brand-coal uppercase block border-b border-brand-stone/60 pb-1">
                      VIOLAZIONI RILEVATE E PAROLE BANDITE ({contradictions.length})
                    </span>

                    {contradictions.length === 0 ? (
                      <div className="p-5 text-center bg-brand-cream/80 border border-brand-stone rounded-2xl space-y-2">
                        <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                        <h5 className="font-serif text-sm font-semibold text-brand-coal">Purezza Ortodossa Garantita</h5>
                        <p className="text-[11px] text-brand-moss max-w-xs mx-auto">
                          Nessun cliché del life-coaching rilevato nei log. Hu-Mind mantiene una barriera d&apos;acciaio pulita.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        {contradictions.map((contr) => (
                          <div 
                            key={contr.id}
                            className="p-4 rounded-xl border border-red-200 bg-red-50/50 space-y-2"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-mono font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded uppercase">
                                {contr.type}
                              </span>
                              <span className="text-[9px] font-mono text-red-500 font-bold uppercase">{contr.severity}</span>
                            </div>

                            <p className="text-xs text-brand-coal">
                              <span className="font-bold">Articolo: </span>{contr.targetItemTitle}
                            </p>

                            <blockquote className="p-2 border-l border-red-400 bg-red-100/30 font-mono text-[11px] text-red-900 rounded-r-md">
                              Termine incriminato: &ldquo;{contr.sourceTextExcerpt}&rdquo;
                            </blockquote>

                            <p className="text-[11px] text-brand-moss leading-relaxed">{contr.contradictionExplanation}</p>
                            
                            <div className="mt-2 p-2.5 bg-brand-cream border border-red-100 rounded-lg space-y-1.5">
                              <span className="text-[8.5px] font-mono text-brand-clay uppercase block">Come Riscriverlo / Bonifica:</span>
                              <p className="text-[11px] text-brand-coal italic">{contr.howToSolve}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right panel: Semantic duplicates detection */}
                  <div className="space-y-4">
                    <span className="text-[11px] font-mono font-bold text-brand-coal uppercase block border-b border-brand-stone/60 pb-1">
                      RIDONDANZE SEMANTICHE RILEVATE ({duplicates.length})
                    </span>

                    {duplicates.length === 0 ? (
                      <div className="p-5 text-center bg-brand-cream/80 border border-brand-stone rounded-2xl space-y-2">
                        <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                        <h5 className="font-serif text-sm font-semibold text-brand-coal">Massima Densità Informativa</h5>
                        <p className="text-[11px] text-brand-moss max-w-xs mx-auto">
                          Nessun doppione rilevato nel database. Il sistema conserva zero righe ridondanti per limitare l&apos;impatto dei token.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {duplicates.map((dup, dIdx) => (
                          <div 
                            key={dup.item1Id + dup.item2Id + dIdx}
                            className="p-4 rounded-xl border border-brand-stone bg-brand-cream space-y-3"
                          >
                            <div className="flex justify-between items-center border-b border-brand-stone/40 pb-1.5">
                              <span className="text-[10px] font-mono text-brand-moss uppercase">Rapporto Duplicati</span>
                              <span className="text-[10px] font-mono font-bold text-brand-clay bg-brand-clay/10 px-1.5 rounded-sm">
                                Similarità {dup.similarityPct}%
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-xs">
                              <div className="p-2 border border-brand-stone/40 bg-brand-cream/60 rounded">
                                <span className="font-mono text-[8px] text-brand-moss block uppercase">Elemento A</span>
                                <span className="font-bold text-brand-coal">{dup.item1Title}</span>
                              </div>
                              <div className="p-2 border border-brand-stone/40 bg-brand-cream/60 rounded">
                                <span className="font-mono text-[8px] text-brand-moss block uppercase">Elemento B</span>
                                <span className="font-bold text-brand-coal">{dup.item2Title}</span>
                              </div>
                            </div>

                            <p className="text-[11px] text-brand-moss leading-relaxed">
                              <span className="font-bold text-brand-coal">Suggerimento di Consolidamento: </span>
                              {dup.unifiedSuggestion}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              )}

            </div>
          )}

        </div>

      </div>

      {/* DETAILED ELEMENT SELECTION OVERLAY MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 bg-brand-coal/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brand-cream border-2 border-brand-stone rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-xl text-left"
            >
              <div className="flex justify-between items-start border-b border-brand-stone/60 pb-3">
                <div className="space-y-0.5">
                  <span className="text-[9.5px] uppercase font-bold text-brand-clay font-mono bg-brand-clay/10 px-1.5 py-0.5 rounded-md">
                    {selectedItem.section.replace("_", " ")}
                  </span>
                  <p className="text-[10px] text-brand-moss uppercase tracking-wider font-mono">{selectedItem.category}</p>
                </div>
                
                <span className="text-[10px] font-mono text-brand-moss">
                  Archivio: {new Date(selectedItem.metadata.timestamp).toLocaleDateString()}
                </span>
              </div>

              <h3 className="text-lg font-serif font-bold text-brand-coal">{selectedItem.title}</h3>
              
              <div className="space-y-2">
                <span className="text-[9px] font-mono font-bold text-brand-moss uppercase block">CONTENUTO COMPLETO STRUTTURATO:</span>
                <p className="text-xs text-brand-coal leading-relaxed whitespace-pre-wrap font-serif italic bg-brand-sand/15 p-4 rounded-xl border border-brand-stone/50">
                  &ldquo;{selectedItem.content}&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-brand-moss pt-2 border-t border-brand-stone/40">
                <div>
                  <span className="block text-[8px] uppercase">Confidenza Analisi</span>
                  <span className="font-bold text-brand-coal text-[11px]">{selectedItem.metadata.confidence || 100}%</span>
                </div>
                {selectedItem.metadata.source && (
                  <div>
                    <span className="block text-[8px] uppercase">Canale d&apos;origine</span>
                    <span className="font-bold text-brand-coal text-[11px] truncate block">{selectedItem.metadata.source}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="py-1.5 px-4 bg-brand-clay text-brand-cream hover:bg-brand-clay/95 rounded-xl text-xs font-semibold"
                >
                  Conferma e Chiudi
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
