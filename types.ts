
export enum ShiftType {
  WORK = 'WORK',
  RTT = 'RTT',
  CA = 'CA',
  RCA_PREV = 'RCA_PREV',
  NIGHT = 'NIGHT',
  SYNDICAL = 'SYNDICAL',
  ABSENCE = 'ABSENCE',
  FORMATION = 'FORMATION',
  FORMATION_SYNDICALE = 'FORMATION_SYNDICALE',
  MALADIE = 'MALADIE',
  MATERNITE = 'MATERNITE',
  CET = 'CET',
  CONGE_FAMILY = 'CONGE_FAMILY',
  RP = 'RP',
  RH = 'RH',
  RC = 'RC',
  FE = 'FE',
  GREVE = 'GREVE',
  GREVE_ASSIGNE = 'GREVE_ASSIGNE',
  RS = 'RS',
  AT = 'AT',
  CH = 'CH'
}

export type ViewMode = 'year' | 'month' | 'week' | 'day';
export type AgentStatus = 'Titulaire' | 'Contractuel';
export type WorkRegime = 'Jour' | 'Nuit' | 'Mixte';
export type RhType = 'Fixe' | 'Variable';
export type SundayRange = '0-9' | '10-18' | '19+';

export interface WorkPreset {
  id: string;
  label: string;
  shortLabel: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  durationHours: number;
  type: ShiftType;
  color: string;
  tteValue?: number;
  oatImpact?: number;
  rttValue?: number;
}

export interface DayEntry {
  id: string;
  date: string; // YYYY-MM-DD
  presetId: string;
  note?: string;
  overtimeHours?: number; 
  recoveryHours?: number; 
  paidOvertimeHours?: number; 
  isAstreinteIntervention?: boolean; 
}

export interface PublicEvent {
  id: string;
  title: string;
  date: string; 
  description?: string;
  url?: string;
}

export interface SyndicateSite {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
}

export interface UnionScore {
  id: string;
  name: string;
  score: number;
  seats: number;
  color: string;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  url: string;
  imageUrl: string;
}

export interface UserProfile {
  id: string;
  name: string;
  lastName: string; // Nom de famille
  pseudo: string;
  profession: string;
  pole: string;
  service: string;
  status: AgentStatus;
  weeklyTarget: number;
  workRegime: WorkRegime;
  timePercentage: number;
  rhType: RhType;
  sundayRange: SundayRange;
  caDays: number;
  rttDays: number;
  extraCaDays: number; 
  rcaDays: number; 
  habitualAmplitude: number;
  oatCaDays: number; // 25, 26, 27 ou 28 pour le lookup OAT
  geTarget: number; // 6 (defaut) ou 12 (parent isole)
  dressingTimeMinutes?: number;
  travelTimeMinutes?: number;
}

export interface PrimeSettings {
  labelAnnee: string;
  valeurPoint: number;
  ajoutNote: number;
  joursTotal: number;
  tauxCrds: number;
  tauxCsgDed: number;
  tauxCsgNonDed: number;
}

export interface AppConfig {
  firebaseProjectId?: string;
  firebaseStorageBucket?: string;
  advancedMode: boolean;
  adminMode?: boolean;
  adminPassword?: string;
  contactEmail?: string;
  institutionName?: string;
  defaultWeeklyTarget?: number;
  defaultRttDays?: number;
  rttConfig?: { duration: number, rtt: number }[];
  defaultView?: ViewMode;
  publicCalendarUrl?: string;
  rssFeedUrl?: string;
  schoolZone?: 'A' | 'B' | 'C' | 'none';
  showAlsaceLorraineHolidays?: boolean;
  showReligiousHolidays?: boolean;
  logoUrl?: string;
  contactPhone?: string;
  websiteUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  oneSignalAppId?: string;
  whatsappUrl?: string;
  youtubeUrl?: string;
  contactsBannerUrl?: string;
  infosPosterUrl?: string;
  infosConclusionUrl?: string;
  pathogeneScaleUrl?: string;
  referentAlerteEmail?: string;
  violenceEmail?: string;
  discriminationEmail?: string;
  globalPresets?: WorkPreset[];
  socialFeedUrl?: string;
  sites?: SyndicateSite[];
  electionResults?: UnionScore[];
  electionComment?: string;
  enabledFeatures?: Record<string, boolean>;
  chiffresData?: string;
  chiffresComments?: Record<string, string>;
  formationDates?: string[];
  formationTitle?: string;
  formationDesc1?: string;
  formationDesc2?: string;
  calendarTopMessage?: string;
  bubbleDesertsTitle?: string;
  bubbleDesertsUrl?: string;
  elections2026?: {
    analysisTitle?: string;
    analysisText?: string;
    timelineEvents?: { year: string; text: string; image: string; }[];
    candidatesData?: { site: string; people: { name: string; job: string; instance: string; image: string; isElected?: boolean; }[] }[];
    reasons?: { icon: string; title: string; desc: string; }[];
  quickLinks?: { icon: string; title: string; url: string; }[];
    voteSteps?: { num: number; title: string; desc: string; icon: string; badge: string; }[];
    votePlatformUrl?: string;
  };
  analyticsCode?: string;
}

export interface AppState {
  user: UserProfile | null;
  entries: DayEntry[];
  presets: WorkPreset[];
  isAuthenticated: boolean;
  primeSettings: PrimeSettings;
  notationSettings: NotationSettings;
  hasSeenOnboarding?: boolean;
  config: AppConfig;
  version?: string;
}

export interface NotationSettings {
  bonusEnabled: boolean;
}
