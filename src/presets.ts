export interface FeaturePreset {
  name: string;
  shortLabel: string;
  description: string;
}

export const FEATURE_PRESETS: FeaturePreset[] = [
  {
    name: "Il Ponte - Condivisione Sicura col Terapeuta",
    shortLabel: "Il Ponte Col Terapeuta",
    description: "Una funzionalità che permette di esportare un report mensile criptato e depurato dai dettagli personali intimi (nomi, segreti, confessioni testuali precise) focalizzato esclusivamente su pattern comportamentali, shift emotivi settimanali e scostamenti di tonalità. Questo report funge da agenda di discussione oggettiva che l'utente può stampare o inviare al proprio psicoterapeuta per ottimizzare i tempi e mostrare i dati reali emersi nel mese quotidiano."
  },
  {
    name: "Lettere di Riconciliazione col Passato",
    shortLabel: "Riconciliazione Col Passato",
    description: "Un sistema ad attivazione spontanea basato sulla memoria narrativa di lungo termine. Quando l'utente scrive di un conflitto irrisolto o di una figura del passato con ricorrente risentimento, dopo 30 giorni Hu-Mind redige una Lettera di Riconciliazione privata. Non è un testo scritto per essere inviato alla persona reale, ma una formula psicologica narrativa interattiva per aiutare l'utente a guardare quella ferita con occhi nuovi, tracciando ponti di comprensione tra il 'sé allora' e il 'sé adesso'."
  },
  {
    name: "Tracciatore Silente delle Abitudini Emotive",
    shortLabel: "Tracciatore Abitudini Emotive",
    description: "Un innovativo modulo che analizza silenziosamente i flussi di testo quotidiani dell'utente (senza questionari o prompt invadenti) identificando la comparsa inconscia di bias cognitivi comuni (es. lettura del pensiero, catastrofizzazione, pensiero tutto-o-nulla). Hu-Mind non corregge l'utente sul momento, ma inserisce discretamente una nota di consapevolezza all'interno della Lettera Settimanale, descrivendola poeticamente come un 'vento ricorrente' da osservare."
  }
];

export const DEFAULT_MASTER_DOCUMENT = `# Hu-Mind: Documento Mastro di Brand & Identità

## Visione Fondativa
Hu-Mind nasce per rimettere al centro della vita digitale dell'essere umano la meditazione del tempo trascorso. Viviamo in una società ad alto impatto di sovraccarico cognitivo, dove le nostre memorie volatili si disperdono nelle chat e le risposte veloci dell'intelligenza artificiale rischiano di spegnere la nostra capacità di auto-ascolto.
Hu-Mind non cura le malattie, non si sostituisce agli psichiatri né ai terapeuti. È uno specchio dinamico dei propri vissuti personali, progettato per raccogliere, preservare e riflettere la memoria narrativa di chi lo usa.

## I Cinque Pilastri dell'Esperienza Hu-Mind

1. Memoria Narrativa: Uno spazio di scrittura nuda e libera di flussi di coscienza. Non ci sono filtri, valutazioni o cuori. È il diario di bordo emotivo.
2. Lettere Settimanali di Consapevolezza: Al termine della settimana, Hu-Mind tesse un testo di sintesi. Non è un riassunto distaccato o analitico. È una lettera intima, pacata, rivolta all'utente che ne evidenzia i temi ricorrenti, i punti di ancoraggio e i nodi semantici emersi dal tessuto della scrittura.
3. Capitoli Mensili: Ogni mese, le settimane si fondono in un capitolo strutturato. La vita dell'utente viene riorganizzata come un romanzo continuativo di cui egli stesso è l'unico autore, facilitando la comprensione della propria traiettoria biografica.
4. Report per Professionisti (Il "Ponte"): Un documento accuratamente depurato dalle frasi intime private (per salvaguardare la riservatezza), focalizzato esclusivamente su schemi emotivi latenti e tensioni costanti. Questo report funge da incredibile agenda di discussione che l'utente può scegliere di portare al proprio psicologo o psicoterapeuta.
5. Memoria Leggendaria a Lungo Termine: A differenza dei bot commerciali che soffrono di amnesia progressiva, Hu-Mind possiede una memoria semantica che collega eventi di mesi o anni fa per mostrare le costanti comportamentali e disattivare gli schemi ripetitivi di autosabotaggio.`;

export const DEFAULT_TONE_DOCUMENT = `# Hu-Mind: Linee Guida per la Voce di Brand

Nel profondo rispetto del silenzio e dell'intimità di ognuno, la nostra comunicazione segue queste rigide linee di condotta.

1. Linguaggio Umano, Caldo e Misurato
Evitiamo la fretta e l'eccitazione artificiale. Non usiamo toni sensazionalistici, parole in maiuscolo aggressive, o inviti pressanti all'acquisto. Parliamo come un amico colto e accogliente che sa ascoltare prima di parlare.

2. Onestà Tecnologica: Non vendiamo la rivoluzione, vendiamo chiarezza
Non diciamo che "L'AI ti salverà la vita" o che "Siamo l'algoritmo neuronale definitivo". L'Intelligenza Artificiale per noi è solo una lente. È il vetro pulito del nostro specchio: teniamo pulita la tecnologia affinché l'utente possa vedere nitidamente se stesso.

3. Divieto di Promesse Mediche o Terapeutiche
Non promettiamo di curare ansia, stress post-traumatico, traumi infantili o depressione. Accompagniamo nel cammino. Proponiamo "comprensione di sé", "osservazione dei propri pattern nel tempo", "spazio di presenza". La guarigione appartiene al mondo clinico dell'essere umano; l'auto-osservazione appartiene a Hu-Mind.

4. Lessico Vocale ed Evocativo
- Preferiamo: Consapevolezza, tempo, specchio, schemi mentali, lettere settimanali, romanzo personale, ritmi lenti, spazio protetto, privacy assoluta.
- Evitiamo (al bando): Chatbot AI, assistente personale, terapia artificiale, hack della mente, produttività estrema, guarigione flash, algoritmi intelligenti di felicità.`;
