
import React from 'react';
import { ShiftType, WorkPreset, AppConfig, PrimeSettings, NotationSettings } from './types';

export const COLORS = {
  PRIMARY: '#E30613', // CGT Red
  SECONDARY: '#1E3A8A', // CHU Blue
  WORK: 'bg-blue-100 text-blue-700 border-blue-200',
  RTT: 'bg-purple-100 text-purple-700 border-purple-200',
  CA: 'bg-green-100 text-green-700 border-green-200',
  RCA_PREV: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  NIGHT: 'bg-gray-800 text-white border-gray-900',
  SYNDICAL: 'bg-red-100 text-red-700 border-red-200',
  ABSENCE: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  FORMATION: 'bg-teal-100 text-teal-700 border-teal-200',
  FORMATION_SYNDICALE: 'bg-red-50 text-red-600 border-red-200',
  MALADIE: 'bg-pink-100 text-pink-700 border-pink-200',
  MATERNITE: 'bg-rose-100 text-rose-700 border-rose-200',
  CET: 'bg-amber-100 text-amber-800 border-amber-200',
  CONGE_FAMILY: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  RP: 'bg-slate-100 text-slate-700 border-slate-200',
  RH: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  RC: 'bg-orange-100 text-orange-700 border-orange-200',
  FE: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  GREVE: 'bg-red-50 text-red-600 border-red-200',
  GREVE_ASSIGNE: 'bg-orange-50 text-orange-600 border-orange-200',
  RS: 'bg-rose-100 text-rose-700 border-rose-200',
  AT: 'bg-orange-100 text-orange-800 border-orange-300',
  CH: 'bg-rose-50 text-rose-600 border-rose-200'
};

export const DEFAULT_PRESETS: WorkPreset[] = [
  { id: '1', label: 'Matin', shortLabel: 'M', startTime: '07:00', endTime: '14:42', durationHours: 7.7, type: ShiftType.WORK, color: 'bg-red-50 text-red-600 border-red-200', tteValue: 7.0, rttValue: undefined },
  { id: '41', label: '7h', shortLabel: '7h', startTime: '07:00', endTime: '14:00', durationHours: 7.0, type: ShiftType.WORK, color: COLORS.WORK, tteValue: 7.0, rttValue: undefined },
  { id: '42', label: '7h30', shortLabel: '7h30', startTime: '13:30', endTime: '21:00', durationHours: 7.5, type: ShiftType.WORK, color: COLORS.WORK, tteValue: 7.5, rttValue: undefined },
  { id: '43', label: '8h', shortLabel: '8h', startTime: '07:00', endTime: '15:00', durationHours: 8.0, type: ShiftType.WORK, color: COLORS.WORK, tteValue: 8.0, rttValue: undefined },
  { id: '3', label: 'Nuit', shortLabel: 'N', startTime: '21:00', endTime: '07:00', durationHours: 10.0, type: ShiftType.NIGHT, color: COLORS.NIGHT, tteValue: 10.76, rttValue: undefined },
  
  // Nouveaux horaires 12h
  { id: '30', label: 'Jour 12h (J1)', shortLabel: 'J1', startTime: '07:00', endTime: '19:00', durationHours: 12.0, type: ShiftType.WORK, color: 'bg-blue-600 text-white border-blue-700', tteValue: 12.0, rttValue: undefined },
  { id: '31', label: 'Nuit 12h (N1)', shortLabel: 'N1', startTime: '19:00', endTime: '07:00', durationHours: 12.0, type: ShiftType.NIGHT, color: 'bg-gray-900 text-white border-black', tteValue: 12.76, rttValue: undefined },
  
  // Nouvel horaire demandé
  { id: '40', label: 'Jour (+18m pers.)', shortLabel: 'J18', startTime: '08:00', endTime: '16:00', durationHours: 8.0, type: ShiftType.WORK, color: COLORS.WORK, tteValue: 7.3, rttValue: undefined },

  { id: '5', label: 'RTT', shortLabel: 'RTT', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.RTT, color: COLORS.RTT, tteValue: 7.0, rttValue: undefined },
  { id: '6', label: 'Congé Annuel', shortLabel: 'CA', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.CA, color: COLORS.CA, tteValue: 0, rttValue: undefined },
  { id: '25', label: 'Report CA pr.', shortLabel: 'RCAP', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.RCA_PREV, color: COLORS.RCA_PREV, tteValue: 7.0, rttValue: undefined },
  { id: '7', label: 'Repos Hebdo', shortLabel: 'RH', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.RH, color: COLORS.RH, tteValue: 0, rttValue: undefined },
  { id: '15', label: 'Repos Férié', shortLabel: 'FE', startTime: '00:00', endTime: '07:00', durationHours: 0, type: ShiftType.FE, color: COLORS.FE, tteValue: 0, rttValue: undefined },
  { id: '16', label: 'Jour de grève', shortLabel: 'JG', startTime: '08:30', endTime: '16:12', durationHours: 7.7, type: ShiftType.GREVE, color: COLORS.GREVE, tteValue: 7.0, rttValue: undefined },
  { id: '17', label: 'Grève assignée', shortLabel: 'JGA', startTime: '08:30', endTime: '16:12', durationHours: 7.7, type: ShiftType.GREVE_ASSIGNE, color: COLORS.GREVE_ASSIGNE, tteValue: 7.0, rttValue: undefined },
  
  // Nouvelles positions Grève 12h
  { id: '34', label: 'Grève 12h', shortLabel: 'G12', startTime: '07:00', endTime: '19:00', durationHours: 12.0, type: ShiftType.GREVE, color: 'bg-red-200 text-red-900 border-red-300', tteValue: 12.0, rttValue: undefined },
  { id: '35', label: 'Grève assignée 12h', shortLabel: 'GA12', startTime: '07:00', endTime: '19:00', durationHours: 12.0, type: ShiftType.GREVE_ASSIGNE, color: 'bg-orange-200 text-orange-900 border-orange-300', tteValue: 12.0, rttValue: undefined },
  
  { id: '18', label: 'Repos Suppl.', shortLabel: 'RS', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.RS, color: COLORS.RS, tteValue: 0, rttValue: undefined },
  { id: '13', label: 'Récupération (RC/RN)', shortLabel: 'RC ou RN', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.RC, color: COLORS.RC, tteValue: 0, rttValue: undefined },
  { id: '20', label: 'Temps Syndical', shortLabel: 'SY', startTime: '09:00', endTime: '16:42', durationHours: 7.7, type: ShiftType.SYNDICAL, color: COLORS.SYNDICAL, tteValue: 7.0, rttValue: undefined },
  { id: '22', label: 'AT ou MP', shortLabel: 'AT ou MP', startTime: '00:00', endTime: '00:00', durationHours: 7.0, type: ShiftType.AT, color: COLORS.AT, tteValue: 7.0, rttValue: undefined },
  { id: '11', label: 'Maladie', shortLabel: 'MAL', startTime: '00:00', endTime: '00:00', durationHours: 7.0, type: ShiftType.MALADIE, color: COLORS.MALADIE, tteValue: 7.0, rttValue: undefined },
  
  // Nouvelles positions Maladie 12h
  { id: '32', label: 'Maladie 12h (Direction)', shortLabel: 'M12D', startTime: '00:00', endTime: '00:00', durationHours: 12.0, type: ShiftType.MALADIE, color: 'bg-pink-50 text-pink-600 border-pink-100', tteValue: 7.0, rttValue: undefined },
  { id: '33', label: 'Maladie 12h (Légale)', shortLabel: 'M12L', startTime: '00:00', endTime: '00:00', durationHours: 12.0, type: ShiftType.MALADIE, color: 'bg-pink-600 text-white border-pink-700', tteValue: 12.0, rttValue: undefined },
  
  { id: '14', label: 'Repos Partiel', shortLabel: 'RP', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.RP, color: COLORS.RP, tteValue: 0, rttValue: undefined },
  { id: '19', label: 'Maternité', shortLabel: 'MAT', startTime: '00:00', endTime: '00:00', durationHours: 7.0, type: ShiftType.MATERNITE, color: COLORS.MATERNITE, tteValue: 7.0, rttValue: undefined },
  { id: '36', label: 'Jour CET', shortLabel: 'CET', startTime: '00:00', endTime: '00:00', durationHours: 0, type: ShiftType.CET, color: COLORS.CET, tteValue: 7.0, rttValue: undefined },
  { id: '8', label: 'Garde Enfant', shortLabel: 'GE', startTime: '00:00', endTime: '00:00', durationHours: 7.0, type: ShiftType.CONGE_FAMILY, color: COLORS.CONGE_FAMILY, tteValue: 7.0, rttValue: undefined },
  { id: '9', label: 'Formation', shortLabel: 'FOR', startTime: '09:00', endTime: '16:00', durationHours: 7.0, type: ShiftType.FORMATION, color: COLORS.FORMATION, tteValue: 7.0, rttValue: undefined },
  { id: '37', label: 'Formation syndicale', shortLabel: 'FSY', startTime: '09:00', endTime: '16:00', durationHours: 7.0, type: ShiftType.FORMATION_SYNDICALE, color: COLORS.FORMATION_SYNDICALE, tteValue: 7.0, rttValue: undefined },
  { id: '10', label: 'Absence Aut.', shortLabel: 'AA', startTime: '00:00', endTime: '00:00', durationHours: 7.0, type: ShiftType.ABSENCE, color: COLORS.ABSENCE, tteValue: 7.0, rttValue: undefined },
  { id: '41', label: 'Congés Hormonaux', shortLabel: 'CH', startTime: '00:00', endTime: '00:00', durationHours: 7.0, type: ShiftType.CH, color: COLORS.CH, tteValue: 7.0, rttValue: undefined },
];

export const DEFAULT_PRIME_SETTINGS: PrimeSettings = {
  labelAnnee: 'Prime de service 2025 (versée en février 2026)',
  valeurPoint: 2.4657,
  ajoutNote: 1.95,
  joursTotal: 140,
  tauxCrds: 0.005,
  tauxCsgDed: 0.068,
  tauxCsgNonDed: 0.024
};

export const DEFAULT_NOTATION_SETTINGS: NotationSettings = {
  bonusEnabled: true
};

export const DEFAULT_CONFIG: AppConfig = {
  advancedMode: false,
  adminMode: false,
  contactEmail: 'cgt.chbethune@gmail.com',
  institutionName: 'CH Béthune/Beuvry',
  defaultView: 'month',
  publicCalendarUrl: '',
  rssFeedUrl: '',
  schoolZone: 'B',
  showAlsaceLorraineHolidays: false,
  showReligiousHolidays: true,
  logoUrl: './icons/logo-cgt-transparent.gif',
  contactsBannerUrl: '',
  socialFeedUrl: '',
  contactPhone: '03 21 64 43 03',
  calendarTopMessage: 'Proposé par la CGT du CH Béthune/Beuvry.',
  websiteUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  tiktokUrl: '',
  whatsappUrl: '',
  youtubeUrl: '',
  sites: [
    { id: '1', name: "CGT du CH Béthune/Beuvry", phone: "03 21 64 43 03", email: "cgt.chbethune@gmail.com", location: "" }
  ],

  electionResults: [],

  electionComment: '',
  enabledFeatures: {
    page_contacts: true,
    bubble_deserts: false,
    tool_guide_vote: false,
    tool_sous_effectif: false,
    tool_instances: false,
    page_chiffres: false,
    tab_formations: true,
    page_elections_pro: false,
    page_infos: false,
    btn_manifeste: true,
    tool_prime: true,
    tool_notation: true,
    tool_fiche_paie: true,
    tool_reforme_maladie: true,
    tool_canicule: true,
    tool_droits_resume: true,
    tool_avancement_grade: true,
    tool_management_pathogene: true,
    tool_mutuelle: true,
    tool_maladie: false,
    tool_guide_nouveaux: true,
    tool_contractuels_pdf: false,
    tool_retrait_portable: true,
    tool_desiderata: true,
    tool_adhesion: true,
    tool_greve: true,
    tool_soins_gratuits: false,
    tool_referent_alerte: false,
    tool_violence: true,
    tool_discrimination: true,
    tool_exposition: true,
    tool_agir: true,
    tool_lettre_alerte: true,
    tool_point_indice: true,
    tool_gel_point: true,
    tool_partage: true,
    tool_export_pdf: true,
    tool_export_ics: true,
    tract_acces_soins: false,
    tract_conges: false,
    tract_notation: false
  }
};

export const OAT_DATA_2026 = {
  JOUR: {
    'Fixe': {
      '25': { 100: 1596, 90: 1436.4, 80: 1276.8, 75: 1197, 70: 1117.2, 60: 957.6, 50: 798 },
      '26': { 100: 1589, 90: 1430.1, 80: 1271.2, 75: 1191.8, 70: 1112.3, 60: 953.4, 50: 794.5 },
      '27': { 100: 1582, 90: 1423.8, 80: 1265.6, 75: 1186.5, 70: 1107.4, 60: 949.2, 50: 791 },
      '28': { 100: 1575, 90: 1417.5, 80: 1260.0, 75: 1181.3, 70: 1102.5, 60: 945.0, 50: 787.5 }
    },
    '0-9': { 
       '25': { 100: 1596, 90: 1436.4, 80: 1276.8, 75: 1197, 70: 1117.2, 60: 957.6, 50: 798 },
       '26': { 100: 1589, 90: 1430.1, 80: 1271.2, 75: 1191.8, 70: 1112.3, 60: 953.4, 50: 794.5 },
       '27': { 100: 1582, 90: 1423.8, 80: 1265.6, 75: 1186.5, 70: 1107.4, 60: 949.2, 50: 791 },
       '28': { 100: 1575, 90: 1417.5, 80: 1260.0, 75: 1181.3, 70: 1102.5, 60: 945.0, 50: 787.5 }
    },
    '10-18': {
      '25': { 100: 1582, 90: 1423.8, 80: 1265.6, 75: 1186.5, 70: 1107.4, 60: 949.2, 50: 791 },
      '26': { 100: 1575, 90: 1417.5, 80: 1248.8, 75: 1191.8, 70: 1102.5, 60: 945.0, 50: 787.5 },
      '27': { 100: 1568, 90: 1411.2, 80: 1254.4, 75: 1176.0, 70: 1097.6, 60: 940.8, 50: 784 },
      '28': { 100: 1561, 90: 1404.9, 80: 1248.8, 75: 1170.8, 70: 1092.7, 60: 936.6, 50: 780.5 }
    },
    '19+': {
      '25': { 100: 1568, 90: 1411.2, 80: 1254.4, 75: 1176.0, 70: 1097.6, 60: 940.8, 50: 784 },
      '26': { 100: 1561, 90: 1404.9, 80: 1248.8, 75: 1170.8, 70: 1092.7, 60: 936.6, 50: 780.5 },
      '27': { 100: 1554, 90: 1398.6, 80: 1243.2, 75: 1165.5, 70: 1087.8, 60: 932.4, 50: 777 },
      '28': { 100: 1547, 90: 1392.3, 80: 1237.6, 75: 1160.3, 70: 1082.9, 60: 928.2, 50: 773.5 }
    }
  },
  NUIT: {
    '25': { 100: 1469, 90: 1322.1, 80: 1175.2, 75: 1101.8, 70: 1028.3, 60: 881.4, 50: 734.5 },
    '26': { 100: 1462.5, 90: 1316.3, 80: 1170, 75: 1096.9, 70: 1023.8, 60: 877.5, 50: 731.3 },
    '27': { 100: 1456, 90: 1310.4, 80: 1164.8, 75: 1092, 70: 1019.2, 60: 873.6, 50: 728 },
    '28': { 100: 1449.5, 90: 1304.5, 80: 1159.6, 75: 1087.2, 70: 1014.7, 60: 869.7, 50: 724.8 }
  }
};

export const OAT_DATA_2025 = { ...OAT_DATA_2026 };
