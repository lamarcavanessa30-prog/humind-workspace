export interface InstagramHook {
  text: string;
  visualIdea: string;
  strategy: string;
}

export interface CarouselSlide {
  slideNumber: number;
  title: string;
  bodyText: string;
  visualPrompt: string;
  designerNotes: string;
}

export interface ReelScene {
  sceneNumber: number;
  visualDirections: string;
  audioDirections: string;
  spokenWords: string;
}

export interface ReelScript {
  concept: string;
  scenes: ReelScene[];
  cta: string;
}

export interface Newsletter {
  subject: string;
  previewText: string;
  body: string;
  cta: string;
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface LandingPageContent {
  heroHeadline: string;
  heroSubheadline: string;
  problemStatement: string;
  solutionOverview: string;
  howItWorksSteps: HowItWorksStep[];
  socialProofAngle: string;
  finalCta: string;
}

export interface MarketingAngle {
  name: string;
  hook: string;
  coreConcept: string;
  targetAudience: string;
}

export interface PerceivedBenefit {
  featureAspect: string;
  perceivedBenefit: string;
  deeperBenefit: string;
}

export interface CounterObjection {
  objection: string;
  response: string;
}

export interface FounderMessage {
  subject: string;
  message: string;
}

// ================= NEW MODULES DEFINITIONS =================

// 1. Growth Intelligence Competitor
export interface CompetitorAnalysis {
  name: string;
  pricing: string;
  premiumFeatures: string[];
  positiveReviewsSummary: string;
  negativeReviewsSummary: string;
  frequentUserRequests: string;
  unusedOpportunity: string;
}

export interface MarketIntelligenceReport {
  competitors: CompetitorAnalysis[];
  threats: string[];
  opportunities: string[];
  emergingTrends: string[];
  newProductIdeas: string[];
}

// 2. Review Miner
export interface ReviewSourceAnalysis {
  source: "Google Play" | "App Store" | "Reddit" | "Product Hunt";
  extractedWishes: string[];
  extractedFears: string[];
  extractedFrustrations: string[];
  exactUserQuotes: string[];
}

export interface VoiceOfCustomerReport {
  overallWishes: string[];
  overallFears: string[];
  overallFrustrations: string[];
  impactfulUserQuotes: string[];
  copywritingInspirations: string[];
  productDevelopmentAdvice: string[];
}

// 3. Founder Launch Mode
export interface LaunchModeData {
  landingPageHeadline: string;
  landingPageSubhead: string;
  waitlistHook: string;
  waitlistDescription: string;
  emailSequence: {
    subject: string;
    dayIndicator: string;
    body: string;
  }[];
  founderCampaignValueProp: string;
  instagramPost: string;
  carouselSlidesText: string[];
  reelConceptAndVoice: string;
  newsletterSubject: string;
  newsletterBody: string;
  telegramChannelAlert: string;
}

// 4. Pricing Option
export interface PricingOption {
  tierName: string;
  price: string;
  advantages: string[];
  risks: string[];
  conversionImpact: string;
}

export interface PricingStrategy {
  overview: string;
  options: PricingOption[];
  psychologyInsight: string;
}

// 5. Conversion Optimizer
export interface ConversionOptimizationReport {
  score: number; // 0-100
  purchaseProbability: string; // "Bassa" | "Media" | "Alta" | "Molto Alta"
  weakSpots: string[];
  frictionPoints: string[];
  unaddressedObjections: string[];
  improvementSuggestions: string[];
}

// 6. Content Flywheel
export interface ContentFlywheel {
  originalFeatureName: string;
  reelsScriptShort: string;
  carouselFramework: string;
  newsletterStory: string;
  linkedInPostProfessional: string;
  blogPostDraft: string;
  telegramPostShort: string;
  twitterXThread: string[];
}

// 7. Founder Council
export interface CouncilStatement {
  role: "Marketing Director" | "Growth Hacker" | "Product Manager" | "Psicologo Digitale" | "CFO" | "Critic Agent";
  toneDescription: string;
  comment: string;
}

export interface FounderCouncilMeeting {
  topic: string;
  statements: CouncilStatement[];
  agreements: string[];
  disagreements: string[];
  risksIdentified: string[];
  opportunitiesIdentified: string[];
  finalDecisionWithMotivation: string;
}

// 8. North Star Dashboard
export interface NorthStarKPIs {
  userAcquisitionTarget: string;
  founderConversionMetrics: string;
  premiumConversionRate: string;
  retentionStrategyKPI: string;
  viralGrowthLoops: string;
  estimatedLifetimeValueLTV: string;
}

// THE ENHANCED COMPREHENSIVE CAMPAIGN TYPE
export interface MarketingCampaign {
  id: string;
  createdAt: string;
  featureName: string;
  featureDescription: string;
  masterDocument: string;
  toneDocument: string;
  
  // The original 10 outputs
  hooks: InstagramHook[];
  carousel: CarouselSlide[];
  reelScript: ReelScript;
  newsletter: Newsletter;
  landingPage: LandingPageContent;
  linkedInPost: string;
  angles: MarketingAngle[];
  benefits: PerceivedBenefit[];
  objections: CounterObjection[];
  founderMessage: FounderMessage;

  // New persistent outputs for this campaign
  conversionAnalysis?: ConversionOptimizationReport;
  flywheel?: ContentFlywheel;
  councilMeeting?: FounderCouncilMeeting;
}

// 9. Review Importer Module Types
export interface ImportedReviewAnalysis {
  reviewText: string;
  source: string;
  desiredOutcome: string;
  hiddenFrustration: string;
  emotionalLanguage: string;
  featureRequest: string;
  reasonForChurn: string;
  trustSignals: string;
  purchaseMotivation: string;
  exactVocabulary: string[];
}

export interface ReviewImporterOpportunityReport {
  repeatedComplaints: string[];
  unmetNeeds: string[];
  marketGaps: string[];
  emotionalPatterns: string[];
  competitorWeaknesses: string[];
  opportunitiesForHuMind: string[];
}

export interface FeatureOpportunity {
  title: string;
  description: string;
  userEvidenceQuote: string;
}

export interface MessagingOpportunity {
  channel: string;
  hook: string;
  userEvidenceQuote: string;
}

export interface FounderActionItem {
  action: string;
  priority: "High" | "Medium" | "Low";
  rationale: string;
}

export interface ReviewImporterAnalysis {
  vocReport: ImportedReviewAnalysis[];
  opportunityReport: ReviewImporterOpportunityReport;
  featuresOpportunityList: FeatureOpportunity[];
  messagingOpportunityList: MessagingOpportunity[];
  founderActionList: FounderActionItem[];
}

export interface ImportHistoryItem {
  id: string;
  timestamp: string;
  text: string;
  source: string;
  analysis: ReviewImporterAnalysis;
}

// 10. Competitor & Community Intelligence Engine Types
export interface TrafficLightItem {
  area: string;
  status: "GREEN" | "YELLOW" | "RED";
  observations: string;
  userVerbatimEvidence: string; // precise direct user quotes/languages
}

export interface CompetitorCommunityIntelligence {
  id: string;
  timestamp: string;
  datasetName: string;
  competitorsInvolved: string[];
  communitiesInvolved: string[];
  rawContentSegment: string;
  
  competitorScorecard: TrafficLightItem[];
  communityInsightsReport: TrafficLightItem[];
  featureGapAnalysis: TrafficLightItem[];
  positioningAnalysis: TrafficLightItem[];
  userComplaintAnalysis: TrafficLightItem[];
  churnAnalysis: TrafficLightItem[];
  emotionalLanguageAnalysis: TrafficLightItem[];
  vocabularyAnalysis: TrafficLightItem[];
  
  huMindUniqueValue: string; // Response to: "If Hu-Mind entered this conversation today, where could it provide unique value?"
}

export interface IntelligenceTrend {
  id: string;
  title: string;
  description: string;
  category: "unmet_need" | "competitor_weakness" | "emerging_behavior";
  sentimentIndicator: "RED" | "YELLOW" | "GREEN";
  evidenceQuotes: string[];
}

// 11. Pain Radar Engine Types
export interface PainFinding {
  id: string;
  title: string;
  verbatimSource: string; // Reddit post, review, testimonial text
  sourceAppOrChannel: string; // e.g. "reddit r/Journaling", "App Store - Stoic"
  explicitPain: string;
  hiddenPain: string;
  emotionalCost: string;
  timeCost: string;
  socialCost: string;
  psychologicalCost: string;
  severityScore: number; // 1 to 10
}

export interface MarketOpportunity {
  id: string;
  title: string;
  painTargeted: string;
  huMindDifferentiationStrategy: string;
  antiSloganAlternative: string;
}

export interface PainFeatureProduct {
  id: string;
  name: string;
  description: string;
  painAddressed: string;
  humbleLiteralLabel: string; // Anti-ai-slop, literal human label
  priority: "CRITICAL" | "HIGH" | "MEDIUM";
}

export interface PainRadarReport {
  id: string;
  timestamp: string;
  datasetName: string;
  rawInputText: string;
  topTenPains: PainFinding[];
  topTenOpportunities: MarketOpportunity[];
  topTenFeatures: PainFeatureProduct[];
}

// 12. Unified Vault System Layer Types
export interface VaultItem {
  id: string;
  section: "core_memory" | "voice_of_customer" | "intelligence" | "narrative" | "campaigns" | "learning";
  category: string; // e.g. "Voice", "Reddit Post", "Pain Report", "Brand DNA"
  title: string;
  content: string;
  metadata: {
    source?: string;
    timestamp: string;
    confidence?: number;
    verbatimQuote?: string;
    relatedItems?: string[]; // IDs of related items
    status?: "winning" | "failed" | "active" | "draft" | "deprecated";
  };
}

export interface ContradictionReport {
  id: string;
  type: "FORBIDDEN_WORD_FOUND" | "VOC_COMPETITOR_GLOSS" | "STRATEGIC_ALIGNMENT_FAULT";
  severity: "CRITICAL" | "WARNING" | "ADVISORY";
  targetItemTitle: string;
  sourceTextExcerpt: string;
  contradictionExplanation: string;
  howToSolve: string;
}

// 13. Narrative Director Types
export interface NarrativeAsset {
  enemy: string;
  falseSolution: string;
  coreTension: string;
  narrativeOpportunity: string;
  uniqueMechanism: string;
  beliefShiftFrom: string;
  beliefShiftTo: string;
  positioningStatement: string;
  manifesto: string;
  foundationalMessages: string[]; // Must be 10
  screenshotMessages: string[]; // Must be 20
  contrarianTruths: string[]; // Must be 10
  categoryMyths: string[]; // Must be 10
}

export interface NarrativeReport {
  id: string;
  timestamp: string;
  name: string;
  assets: NarrativeAsset;
}

// 14. Campaign Director Types
export interface CampaignCalendarDay {
  day: number;
  cluster: "Awareness" | "Trust" | "Consideration" | "Conversion" | "Retention";
  platform: string;
  format: string;
  goal: string;
  hook: string;
  cta: string;
  expectedOutcome: string;
}

export interface CampaignDirectorReport {
  id: string;
  timestamp: string;
  campaignName: string;
  campaignThesis: string;
  campaignGoal: string;
  calendar: CampaignCalendarDay[];
}

// 15. Content Factory Types
export interface ContentFactoryAsset {
  tiktokScript?: {
    hook: string;
    body: string;
    visualInstructions: string;
    cta: string;
  };
  instagramPost?: {
    imageCaption: string;
    imageDescription: string;
    tags: string[];
  };
  instagramCarousel?: {
    slides: {
      slideNumber: number;
      text: string;
      layoutPrompt: string;
    }[];
  };
  threadsPost?: string;
  linkedInPost?: string;
  newsletter?: {
    subject: string;
    body: string;
  };
  landingCopy?: {
    headline: string;
    subheadline: string;
    heroSection: string;
    pricingHighlight: string;
  };
}

export interface ContentFactoryReport {
  id: string;
  timestamp: string;
  campaignId: string;
  campaignName: string;
  day: number;
  cluster: string;
  platform: string;
  format: string;
  goal: string;
  hook: string;
  cta: string;
  assets: ContentFactoryAsset;
}

// 16. Publishing OS Types
export interface PublishingQueueItem {
  id: string;
  campaignId: string;
  campaignName: string;
  day: number;
  platform: string;
  format: string;
  priority: "High" | "Medium" | "Low";
  approvalStatus: "Needs Review" | "Approved" | "Rejected";
  publicationStatus: "Draft" | "Ready" | "Published" | "Archived";
  notes?: string;
  checklist: {
    antiSlop: boolean;
    antiCoach: boolean;
    antiMindfulness: boolean;
    antiCorporate: boolean;
  };
}

// 17. Learning Loop Types
export interface LearningLoopInput {
  publishedContent: string;
  publishedPlatform: string;
  engagementScore: number; // e.g., Likes + Retweets + Comments
  clicks: number;
  shares: number;
  saves: number;
  conversions: number;
  audienceFeedbackComments: string;
}

export interface LearningLoopDeltaResult {
  winningPatterns: string[];
  failedPatterns: string[];
  newHypotheses: string[];
  newQuestions: string[];
  newOpportunities: string[];
  emergingVocabulary: string[];
  emergingPain: string[];
  emergingTrends: string[];
}

export interface LearningLoopReport {
  id: string;
  timestamp: string;
  name: string;
  input: LearningLoopInput;
  results: LearningLoopDeltaResult;
  appliedActions: {
    vaultUpdated: boolean;
    narrativeUpdated: boolean;
    campaignsUpdated: boolean;
    intelligenceUpdated: boolean;
    vaultItemsAdded: string[]; // Vault Item IDs
  };
}






