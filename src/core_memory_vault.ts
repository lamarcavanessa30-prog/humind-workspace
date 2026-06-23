export interface KnowledgeVaultDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string;
}

export interface BullshitDetectorRule {
  cliche: string;
  whyItFails: string;
  alternativeSlogan: string;
  alternativeCategory: string;
}

export interface AntiSloganPair {
  genericSlogan: string;
  genericSource: string;
  huMindAlternative: string;
  tensionCreated: string;
}

export const HU_MIND_CORE_DNA = {
  version: "1.0",
  title: "HU-MIND CORE MEMORY v1.0",
  subtitle: "DIRETTIVA PERMANENTE DI PROGETTO",
  philosophy: "Hu-Mind non vuole essere amato. Vuole essere ricordato. Ogni funzione, schermata, slogan, analisi o contenuto deve aumentare la memorabilità del brand e la capacità dell'utente di vedere ciò che normalmente ignora.",
  definition: "Uno specchio narrativo che trasforma frammenti sparsi di esperienza in una storia comprensibile.",
  taglineSlogan: "L'intelligenza artificiale ti ascolta. Hu-Mind ti aiuta a riascoltarti."
};

export const CORE_KNOWLEDGE_VAULT: KnowledgeVaultDocument[] = [
  {
    id: "documento-mastro",
    title: "Documento Mastro",
    category: "Mastro",
    description: "La costituzione fondante e la direzione strategica assoluta di Hu-Mind.",
    content: `DIRETTIVA DI PROGETTO PERMANENTE #001 — COSTITUZIONE HU-MIND

1. SCOPO SUPREMO
Hu-Mind abita l'intersezione tra l'analfabetismo emotivo di ritorno dovuto all'abuso di smartphone e la proliferazione di sistemi di intelligenza artificiale orientati alla dopamina commerciale. La sua esistenza si fonda sul fornire un'alternativa attiva: non una chat compiacente che intrattiene orizzontalmente l'utente, ma uno SPECCHIO VERTICALE SEMANTICO.

2. METODO OPERATIVO
Lo specchio analizza la struttura del linguaggio ordinario della persona. Non giudica i contenuti in base a tabelle patologiche pre-confezionate. Rileva i tic verbali, le reiterazioni rassicuranti e le rimozioni sistematiche.

3. SINTESI DI POSIZIONAMENTO
«L'intelligenza artificiale ti ascolta. Hu-Mind ti aiuta a riascoltarti.»`
  },
  {
    id: "manifesto-humind",
    title: "Manifesto Hu-Mind",
    category: "Manifesto",
    description: "Il grido di disperazione e riscatto contro i giganti del relax artificiale.",
    content: `MANIFESTO DELL'INCOMPIUTO E DELLA PRESENZA

«Siamo sommersi da applicazioni che ci dicono come respirare, quante volte sorridere, o come quantificare il sonno per fatturare meglio il giorno successivo. Ci trattano come macchine da ottimizzare.

Hu-Mind rifiuta la dittatura dell'ottimizzazione e del benessere prefabbricato. 
- Noi non siamo una cura, siamo una presenza. 
- Non ti chiediamo di essere felice, ma di essere presente. 
- Non vogliamo sbloccare alcun potenziale d'ufficio né avviare viaggi spirituali a basso costo.

Ti chiediamo solo di scrivere la tua verità nuda e caotica, per rileggerla ogni domenica così com'è. Perché nel caos delle tue parole c'è già una geometria perfetta. Noi puliamo solo lo specchio.»`
  },
  {
    id: "tone-of-voice",
    title: "Tone of Voice Permanente",
    category: "Lingua",
    description: "L'esatto perimetro grammaticale ed emotivo accettato.",
    content: `PROPRIETÀ LINGUISTICHE OBBLIGATORIE:
1. LUCIDO: Semplice, asciutto, che guarda le cose senza veli né abbellimenti retorici.
2. UMANO: Parla la lingua delle contraddizioni quotidiane (orari di lavoro folli, schermi accesi alle 3 di notte, silenzi colpevoli).
3. INTELIGENTE: Pone domande che forzano il ragionamento invece di elargire complimenti preconfezionati.
4. ANTI-RETORICO: Zero frasi fatte sul "respiro profondo" o sulla "pace della mente".

I DIVIETI STRUTTURALI:
- Vietato usare termini come "evoluzione", "viaggio", "consapevolezza", "empowerment", "crescita personale". Se l'output suona condivisibile da un formatore aziendale generico, è un FALLIMENTO CREATIVO.`
  },
  {
    id: "regole-anti-slop",
    title: "Regole Anti-Slop",
    category: "Controlli",
    description: "Il filtro automatico che scarta il 90% delle risposte generate dall'AI generica.",
    content: `PROTOCOLLO DI DE-VETUSTÀ SEMANTICA:
L'AI tende naturalmente a compiacere l'utente regalando saggezza emotiva stile 'biscotto della fortuna' o 'guru motivazionale'. 

REGOLE DI ELIMINAZIONE DIRETTE:
1. Rileva e distruggi metafore bucoliche o naturalistiche applicate alla psiche (fiori che sbocciano, semi da annaffiare, fiumi che scorrono verso il mare).
2. Sostituisci la metafora poetica con un'abitudine tecnologica o lavorativa tangibile (notifiche, schermi, query segrete Google, email di scuse al capo).
3. Se un complimento non è basato su un dato quantificabile del testo dell'utente, rimuovilo. Non dire 'sei coraggioso domani andrà meglio'. Di': 'Hai ripetuto la parola *scusa* dodici volte nelle ultime tre note. Ti scusi con te stesso o con gli schermi?'`
  },
  {
    id: "posizionamento-strategico",
    title: "Posizionamento Strategico",
    category: "Strategia",
    description: "Dove si colloca Hu-Mind nella mappa di mercato.",
    content: `MAPPA DEI QUADRANTI DI MERCATO:

A. QUADRANTE COMMERCIALE (Headspace, Calm, Mood trackers standard):
   - Offrono evasione dopaminergica, gratificazioni grafiche infantili, stelline e notifiche continue. Scopo: Trattenimento dell'attenzione.

B. QUADRANTE TERAPEUTICO STANDARD:
   - Diagnostica rigida o surrogati terapeutici a basso prezzo. Scopo: Categorizzazione e medicalizzazione dell'emozione ordinaria.

C. QUADRANTE HU-MIND (Specchio Semantico):
   - Rifiuta categorizzazioni mediche e distrazioni. Concentra l'utente sulla propria impronta linguistica. Hu-Mind non vuole farsi amare: vuole farsi ricordare e scatenare screenshot con "accidenti, è vero".`
  },
  {
    id: "architettura-concettuale",
    title: "Architettura Concettuale",
    category: "Struttura",
    description: "I tre pilastri del funzionamento sistemico.",
    content: `1. LO SPECCHIO SEMANTICO REALE
Un parser del testo che non risponde alle frasi dell'utente per consolarlo, ma estrae statistiche di risonanza sintattica (tempo dei verbi, passivo vs attivo, parole d'ansia vs parole di lavoro).

2. LO SCHERMO DEL SILENZIO
Un tempo vuoto di interazione. Hu-Mind limita spontaneamente gli stimoli visivi. Non invia notifiche compulsive "ehi, come stai?" per invadere l'attenzione dell'utente.

3. L'INVIO DELLA VERITÀ (La Domenica)
Una notifica asettica e fredda contenente l'impronta semantica accumulata nella settimana precedente, priva di commenti paternalistici.`
  },
  {
    id: "glossario-ufficiale",
    title: "Glossario Ufficiale",
    category: "Glossario",
    description: "Il vocabolario delle parole uniche di Hu-Mind.",
    content: `IL LESSICO DI MARCA COMPATIBILE:

- Specciatura Semantica: L'atto di restituire all'utente i suoi stessi vocaboli ordinati per ridondanza.
- Munizione Culturale: Uno slogan o concetto così affilato e innegabile da generare screenshot e condivisione immediata.
- Taffo-Zen: Metodo di copy basato sul dire apertamente la verità senza romanticismo o diplomazia aziendale.
- Rumore Digitale: Il sovraccarico di stimoli e notifiche commerciali destinate a tappare i buchi della solitudine contemporanea.
- Ensō (L'Anello Aperto): Simbolo grafico che incarna l'incompiutezza e l'accoglienza del caos senza pretesa di perfezione rigida.`
  },
  {
    id: "principi-etici",
    title: "Principi Etici",
    category: "Etica",
    description: "I confini invalicabili per la tutela psicologica del consumatore.",
    content: `CARTA ETICA DI HU-MIND:
1. NON MEDICALIZZAZIONE: Non diagnostichiamo ansia, depressione o disturbi di personalità. Accogliamo parole, non etichette cliniche.
2. NESSUNO SFRUTTAMENTO DELLA DEBOLEZZA: Nessun paywall psicologico o messaggi di panico volti a spaventare l'individuo per indurlo ad acquistare abbonamenti premium nel panico.
3. SILENZIO COME RISPETTO: Riteniamo che l'attenzione umana sia un patrimonio ecologico. Forzare una persona ad aprire un'app con notifiche programmate alle 14:00 è una violazione ecologica.
4. PRIVACY SCOMPATIBILE: Le note risiedono interamente nella mente o nello specchio privato dell'utente. Hu-Mind non profila interessi per fini pubblicitari.`
  },
  {
    id: "slogan-approvati",
    title: "Libreria di Slogan Approvati",
    category: "Copy",
    description: "Un archivio di formule verbali testate per il massimo impatto emotivo.",
    content: `SELEZIONE CERTIFICATA (100% LIBERA DA SLOP MOTIVAZIONALE):

- «Passi ore ad addestrare l'algoritmo di TikTok. Ma la tua testa chi la allena?»
- «Dici a Siri come ti chiami. Ma ti ricordi chi sei?»
- «Hai 500 amici online. Eppure alle tre di notte scrivi solo al motore di ricerca.»
- «La tua banca sa quanto spendi. Tu sai cosa provi?»
- «Se un'app ti regala notifiche ogni 10 minuti, non ti sta curando. Ti sta usando.»
- «Scrivi un'email di scuse al capo in 5 minuti. Ma non trovi mai 2 minuti per dirti la verità.»`
  },
  {
    id: "copy-approvati",
    title: "Libreria di Copy Approvati",
    category: "Copy",
    description: "Le micro-comunicazioni di sistema e i messaggi d'errore.",
    content: `FORMULE DI DIALOGO INTERNO:

- Errore di connessione: «I server tacciono. Forse è l'occasione giusta per non scrivere nulla ed ascoltare il rumore intorno a te.»
- Chiusura nota: «Salvato nello specchio. Non riceverai complimenti artificiali da questa macchina. Torna domani a svuotare la testa.»
- Invio del report domenicale: «La tua impronta linguistica della settimana è pronta. Siediti prima di leggerla.»`
  },
  {
    id: "pattern-narrativi",
    title: "Libreria di Pattern Narrativi",
    category: "Struttura",
    description: "Le dinamiche di interazione testo-utente.",
    content: `STRUTTURE DI CONFRONTO SEMANTICO:

- Pattern "Il Paradosso": Contrapporre lo sforzo profuso nelle banalità quotidiane digitali (es. svuotare la casella email di spam) allo zero sforzo dedicato all'ascolto delle proprie paure orizzontali.
- Pattern "La Sorveglianza Sincera": Mostrare all'utente quante volte ha scritto la parola "devo" contro la parola "voglio".`
  }
];

export const BULLSHIT_DETECTOR_RULES: BullshitDetectorRule[] = [
  {
    cliche: "Trova la miglior versione di te stesso ogni giorno.",
    whyItFails: "Linguaggio motivazionale tossico, induce ansia da prestazione invece di ascolto neutrale.",
    alternativeSlogan: "Sei già te stesso. Semplicemente, ieri lo hai detto in modo diverso.",
    alternativeCategory: "Identità Semplice"
  },
  {
    cliche: "Intraprendi un meraviglioso viaggio verso il benessere e l'equilibrio interiore.",
    whyItFails: "Accumulo catastrofico di tre parole vietate: viaggio, benessere, equilibrio. Vuoto e interscambiabile con un hotel termale.",
    alternativeSlogan: "Hai 30 app per essere produttivo. Ma quanto tempo passi a rileggere quello che provi?",
    alternativeCategory: "Tensione Digitale"
  },
  {
    cliche: "Sblocca il tuo potenziale nascosto grazie alla potenza della meditazione guidata.",
    whyItFails: "Falso messianismo tecnologico. Hu-Mind rifiuta di 'guidare' o dire alle persone come respirare o pensare.",
    alternativeSlogan: "Non ti diciamo come respirare. Ti facciamo leggere come pensi.",
    alternativeCategory: "Onestà Tecnologica"
  },
  {
    cliche: "Un percorso guidato di crescita personale passo dopo passo.",
    whyItFails: "Usa 'percorso' e 'crescita'. Suona come un noioso corso di e-learning aziendale obbligatorio.",
    alternativeSlogan: "Nessun percorso prefissato. Nel caos delle tue parole c'è già una logica sommersa.",
    alternativeCategory: "Ordine Naturale"
  },
  {
    cliche: "Raggiungi l'autenticità e connettiti con la tua energia interiore.",
    whyItFails: "Spiritualità commerciale fuffa da feed social. Dimenticabile all'istante.",
    alternativeSlogan: "Meno emoji, meno cuori di approvazione. Solo tu e la tua penna.",
    alternativeCategory: "Anti-Social"
  }
];

export const ANTI_SLOGAN_PAIRS: AntiSloganPair[] = [
  {
    genericSlogan: "Tieni traccia delle tue emozioni quotidiane per sentirti meglio.",
    genericSource: "App di Diari Generici / Mood Trackers",
    huMindAlternative: "La tua banca sa quanto spendi. Tu sai cosa provi?",
    tensionCreated: "Associa la cruda precisione degli algoritmi finanziari alla totale cecità affettiva del soggetto."
  },
  {
    genericSlogan: "Fai un respiro profondo e scaccia l'ansia quotidiana.",
    genericSource: "App di Meditazione / Calm / Headspace",
    huMindAlternative: "Se un'app ti manda notifiche per dirti di rilassarti, non ti sta curando. Ti sta usando.",
    tensionCreated: "Denuncia l'ipocrisia delle app commerciali che usano cicli di dopamina mascherati da calma."
  },
  {
    genericSlogan: "Un posto sicuro dove organizzare idee, note e compiti.",
    genericSource: "Notion / Strumenti di Produttività",
    huMindAlternative: "La tua vita non è un database da formattare. È una storia da rileggere.",
    tensionCreated: "Ribalta il feticismo dell'organizzazione fredda a favore dell'ascolto narrativo caldo."
  },
  {
    genericSlogan: "Trova la pace interiore e sconfiggi la fretta quotidiana.",
    genericSource: "Guru di Mindfulness Aziendale",
    huMindAlternative: "Corri tutto il giorno per riempire i feed di altri. Quando apri il tuo foglio bianco?",
    tensionCreated: "Evidenzia il contrasto violento tra il tempo regalato alle multinazionali social e quello negato a se stessi."
  }
];
