import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppState, ShiftType, PublicEvent } from '../types';

interface GlobalSearchProps {
  state: AppState;
  publicEvents?: PublicEvent[];
}

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Outils & Simulateurs' | 'Vos Droits & Guides' | 'Signalements & Actions' | 'Planning & Compteurs' | 'Chiffres & Analyses';
  path?: string;
  externalUrl?: string;
  tags: string[];
  icon: string;
  colorClass: string;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ state, publicEvents = [] }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<PublicEvent | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const linkify = (text: string) => {
    if (!text) return null;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split(urlRegex).map((part, i) => {
      if (part.startsWith('http')) {
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-[#E30613] font-black underline hover:text-red-700 break-all">
            {part}
          </a>
        );
      }
      return part;
    });
  };

  // Auto-focus search input when opening
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Static searchable database of features
  const searchDatabase: SearchItem[] = useMemo(() => [
    {
      id: 'autorisations-absence',
      title: "Autorisations d'absence",
      subtitle: "Vos droits, délais et modèle de lettre de demande",
      category: 'Vos Droits & Guides',
      path: '/autorisations-absence',
      tags: ['absence', 'congé', 'maladie', 'maternité', 'paternité', 'enfant', 'garde', 'autorisation', 'justificatif', 'plein droit', 'asa', 'famille', 'deuil', 'mariage', 'naissance'],
      icon: 'fa-calendar-xmark',
      colorClass: 'bg-red-50 text-red-600 border-red-100'
    },
    {
      id: 'salaires-fph',
      title: "Grilles des Salaires FPH",
      subtitle: "Échelons, indices, primes et rapports avec le SMIC",
      category: 'Outils & Simulateurs',
      path: '/salaires-fph',
      tags: ['salaires', 'grille', 'echelon', 'smic', 'paye', 'indice', 'traitement', 'fph', 'remuneration', 'catégorie a', 'catégorie b', 'catégorie c', 'soignant', 'administratif', 'technique'],
      icon: 'fa-scale-balanced',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'prime',
      title: "Calculateur Prime de Service",
      subtitle: "Simulez le montant réel de votre prime annuelle",
      category: 'Outils & Simulateurs',
      path: '/prime',
      tags: ['prime', 'service', 'calculateur', 'bourse', 'indemnité', 'argent', 'notation', 'chu', 'Béthune', 'prime de service'],
      icon: 'fa-file-invoice',
      colorClass: 'bg-green-50 text-green-600 border-green-100'
    },
    {
      id: 'fiche-paie',
      title: "Comprendre sa Fiche de Paie",
      subtitle: "Guide interactif décryptant chaque ligne de votre bulletin",
      category: 'Vos Droits & Guides',
      path: '/fiche-paie',
      tags: ['fiche de paie', 'salaire', 'bulletin', 'paie', 'comprendre', 'cotisations', 'retenue', 'net', 'brut', 'heures sup', 'mutuelle', 'retraite', 'cgt'],
      icon: 'fa-file-invoice-dollar',
      colorClass: 'bg-amber-50 text-amber-600 border-amber-100'
    },
    {
      id: 'notation',
      title: "Simulateur de Notation & Entretien",
      subtitle: "Préparez votre entretien annuel d'évaluation",
      category: 'Outils & Simulateurs',
      path: '/notation',
      tags: ['notation', 'entretien', 'simulateur', 'évaluation', 'avancement', 'note', 'promotion', 'recours', 'grille', 'cadre'],
      icon: 'fa-ranking-star',
      colorClass: 'bg-purple-50 text-purple-600 border-purple-100'
    },
    {
      id: 'management-pathogene',
      title: "Management Pathogène",
      subtitle: "Suis-je victime ? Questionnaire et conseils syndicaux",
      category: 'Vos Droits & Guides',
      path: '/management-pathogene',
      tags: ['management', 'chef', 'harcèlement', 'pression', 'souffrance', 'pathogène', 'risques', 'psychosociaux', 'rps', 'cgt', 'cadre', 'alerte'],
      icon: 'fa-virus-slash',
      colorClass: 'bg-red-50 text-red-600 border-red-100'
    },
    {
      id: 'reforme-maladie',
      title: "Comprendre les Arrêts Maladie",
      subtitle: "Jour de carence, maintien de salaire et nouvelles réformes",
      category: 'Vos Droits & Guides',
      path: '/reforme-maladie',
      tags: ['maladie', 'arrêt', 'carence', 'perte', 'salaire', 'simulateur', 'reforme', 'jours', 'conge', 'sante', 'secu', 'cgt'],
      icon: 'fa-hospital-user',
      colorClass: 'bg-purple-50 text-purple-600 border-purple-100'
    },
    {
      id: 'canicule-obligations',
      title: "Obligations Direction Canicule",
      subtitle: "Prévention, vagues de chaleur 2026, eau fraîche et droit de retrait",
      category: 'Vos Droits & Guides',
      path: '/canicule-obligations',
      tags: ['canicule', 'chaleur', 'été', 'soleil', 'direction', 'obligation', 'employeur', 'droit de retrait', 'eau', 'hydratation', 'météo', 'alerte', 'inspection', 'travail', 'jeunes', 'enceinte'],
      icon: 'fa-temperature-high',
      colorClass: 'bg-orange-50 text-orange-600 border-orange-100'
    },
    {
      id: 'droits-resume',
      title: "Mes Droits en Résumé",
      subtitle: "Livret de synthèse interactif de la CGT : congés, maladie, temps de travail, salaires",
      category: 'Vos Droits & Guides',
      path: '/droits-resume',
      tags: ['livret', 'droits', 'résumé', 'synthèse', 'temps de travail', 'congés', 'salaire', 'maladie', 'accident', 'contrat', 'cgt', 'lutte'],
      icon: 'fa-book-open',
      colorClass: 'bg-red-50 text-red-600 border-red-100'
    },
    {
      id: 'avancement-grade',
      title: "Avancement de Grade",
      subtitle: "Principes de promotion, ratios pro-pro, nouveau barème et recours",
      category: 'Vos Droits & Guides',
      path: '/avancement-grade',
      tags: ['avancement', 'grade', 'promotion', 'échelon', 'ratio', 'grille', 'calcul', 'barème', 'recours', 'entretien', 'évaluation', 'cgt'],
      icon: 'fa-arrow-trend-up',
      colorClass: 'bg-red-50 text-red-600 border-red-100'
    },
    {
      id: 'retraite',
      title: "Simulateur de Retraite",
      subtitle: "Calculez votre âge de départ et vos droits",
      category: 'Outils & Simulateurs',
      path: '/retraite',
      tags: ['retraite', 'pension', 'âge', 'simulateur', 'calcul', 'départ', 'trimestres', 'taux plein', 'carrière', 'actif', 'sédentaire'],
      icon: 'fa-calculator',
      colorClass: 'bg-orange-50 text-orange-600 border-orange-100'
    },
    {
      id: 'cgos',
      title: "Qu'est-ce que le CGOS ?",
      subtitle: "Prestations sociales, billetterie, chèques vacances",
      category: 'Vos Droits & Guides',
      path: '/cgos',
      tags: ['cgos', 'vacances', 'prestations', 'billetterie', 'aide', 'social', 'noel', 'enfants', 'loisirs', 'billet', 'réduction'],
      icon: 'fa-gift',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'anfh',
      title: "Qu'est-ce que l'ANFH ?",
      subtitle: "Financer vos formations et recours en cas de refus",
      category: 'Vos Droits & Guides',
      path: '/anfh',
      tags: ['anfh', 'formation', 'financement', 'dif', 'cpf', 'études', 'promotion', 'refus', 'dossier', 'cgt', 'chu'],
      icon: 'fa-graduation-cap',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'calculateur-maladie',
      title: "Perte Salaire en Arrêt Maladie",
      subtitle: "Calculez l'impact financier d'un arrêt de travail",
      category: 'Outils & Simulateurs',
      path: '/calculateur-maladie',
      tags: ['maladie', 'arrêt', 'carence', 'perte', 'salaire', 'simulateur', 'argent', 'impact', 'retenue', 'maintien', 'prime'],
      icon: 'fa-bed-pulse',
      colorClass: 'bg-red-500 text-white border-red-600'
    },
    {
      id: 'guide-nouveaux',
      title: "Guide des Temps de Travail",
      subtitle: "Règles de badgeage, repos, heures supplémentaires",
      category: 'Vos Droits & Guides',
      path: '/guide-nouveaux',
      tags: ['guide', 'nouveau', 'temps de travail', 'heures', 'oat', 'badgeage', 'habillage', 'habits', 'vestiaire', 'repos', 'amplitude'],
      icon: 'fa-book-open',
      colorClass: 'bg-blue-50 text-blue-600 border-blue-100'
    },
    {
      id: 'contractuels',
      title: "Droits des Contractuels",
      subtitle: "Le guide CGT complet pour les CDD et CDI",
      category: 'Vos Droits & Guides',
      externalUrl: 'https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE',
      tags: ['contractuels', 'cdd', 'cdi', 'titularisation', 'recrutement', 'droits', 'contrat', 'renouvellement', 'cgt', 'pdf'],
      icon: 'fa-file-contract',
      colorClass: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    },
    {
      id: 'retrait-portable',
      title: "Retrait Portable / Listes d'Astreintes",
      subtitle: "Modèle de lettre de refus de figurer sur les listes d'appels",
      category: 'Signalements & Actions',
      path: '/retrait-portable',
      tags: ['portable', 'téléphone', 'astreinte', 'rappel', 'repos', 'planning', 'refus', 'lettre', 'illégal', 'cadre'],
      icon: 'fa-phone-slash',
      colorClass: 'bg-orange-50 text-orange-600 border-orange-100'
    },
    {
      id: 'desiderata',
      title: "Désidérata de Congés",
      subtitle: "Générez vos souhaits de congés pour l'administration",
      category: 'Outils & Simulateurs',
      path: '/desiderata',
      tags: ['desiderata', 'congés', 'courrier', 'demande', 'dates', 'souhaits', 'cadre', 'planning', 'vacances'],
      icon: 'fa-envelope-open-text',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'adhesion',
      title: "Se Syndiquer / Adhésion en Ligne",
      subtitle: "Rejoignez la CGT pour défendre vos droits",
      category: 'Signalements & Actions',
      path: '/adhesion',
      tags: ['syndiquer', 'adhérer', 'cotisation', 'rejoindre', 'cgt', 'carte', 'cotiser', 'défense', 'solidarité', 'syndicat'],
      icon: 'fa-user-plus',
      colorClass: 'bg-[#E30613] text-white border-red-700'
    },
    {
      id: 'declare-greviste',
      title: "Déclare-toi Gréviste",
      subtitle: "Saisissez vos heures de grève et suivez vos retenues",
      category: 'Signalements & Actions',
      path: '/declare-greviste',
      tags: ['grève', 'greviste', 'retenue', 'déclaration', 'assignation', 'heures', 'mobilisation', 'manifestation', 'perte', 'retrait'],
      icon: 'fa-hand-fist',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'soins-gratuits',
      title: "Soins Gratuits au CHU",
      subtitle: "Rappel des consultations et examens gratuits pour le personnel",
      category: 'Vos Droits & Guides',
      path: '/soins-gratuits',
      tags: ['soins', 'gratuit', 'médecin', 'consultation', 'chu', 'ordonnance', 'pharmacie', 'personnel', 'agent'],
      icon: 'fa-hand-holding-heart',
      colorClass: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      id: 'referent-alerte',
      title: "Référent Alerte (Loi Sapin II)",
      subtitle: "Signalements de corruption, graves dangers ou manquements",
      category: 'Signalements & Actions',
      path: '/referent-alerte',
      tags: ['alerte', 'lanceur', 'loi sapin', 'signalement', 'corruption', 'danger', 'éthique', 'justice', 'procédure', 'secret'],
      icon: 'fa-gavel',
      colorClass: 'bg-gray-800 text-white border-gray-900'
    },
    {
      id: 'signalement-violence',
      title: "Signaler des Violences au Travail",
      subtitle: "Violences physiques, verbales, sexuelles ou sexistes",
      category: 'Signalements & Actions',
      path: '/signalement-violence',
      tags: ['violence', 'agression', 'sexisme', 'harcèlement', 'travail', 'signaler', 'agresser', 'insulte', 'menace', 'formulaire'],
      icon: 'fa-hand-holding-hand',
      colorClass: 'bg-orange-400 text-white border-orange-500'
    },
    {
      id: 'signalement-discrimination',
      title: "Signaler une Discrimination",
      subtitle: "Origine, religion, orientation, genre, handicap, syndicalisme",
      category: 'Signalements & Actions',
      path: '/signalement-discrimination',
      tags: ['discrimination', 'racisme', 'homophobie', 'handicap', 'signaler', 'sexisme', 'inégalité', 'carrière', 'formulaire'],
      icon: 'fa-scale-unbalanced-flip',
      colorClass: 'bg-indigo-500 text-white border-indigo-600'
    },
    {
      id: 'signalement-exposition',
      title: "Signaler une Exposition Toxique",
      subtitle: "Amiante, produits chimiques, fumées, agents biologiques",
      category: 'Signalements & Actions',
      path: '/signalement-exposition',
      tags: ['exposition', 'toxique', 'amiante', 'chimique', 'danger', 'fumees', 'signaler', 'contamination', 'cancérigène', 'cmr'],
      icon: 'fa-mask-ventilator',
      colorClass: 'bg-yellow-500 text-white border-yellow-600'
    },
    {
      id: 'generateur-courriers',
      title: "Générateur de Courriers CGT",
      subtitle: "Modèles de recours, contestations de planning ou demandes",
      category: 'Outils & Simulateurs',
      path: '/generateur-courriers',
      tags: ['courrier', 'lettre', 'générateur', 'modèle', 'recours', 'cadre', 'directeur', 'chu', 'contester', 'demande', 'écrire'],
      icon: 'fa-file-signature',
      colorClass: 'bg-orange-50 text-orange-600 border-orange-100'
    },
    {
      id: 'manifeste',
      title: "Le Manifeste CGT",
      subtitle: "Nos valeurs, revendications et la défense du service public",
      category: 'Vos Droits & Guides',
      path: '/manifeste',
      tags: ['manifeste', 'valeurs', 'revendications', 'services', 'public', 'cgt', 'hopital', 'chu', 'politique'],
      icon: 'fa-circle-question',
      colorClass: 'bg-blue-50 text-blue-600 border-blue-100'
    },
    {
      id: 'dashboard',
      title: "Compteurs OAT, RTT & CA",
      subtitle: "Suivez vos statistiques annuelles de travail et de repos",
      category: 'Planning & Compteurs',
      path: '/dashboard',
      tags: ['compteurs', 'heures', 'oat', 'rtt restants', 'richesse', 'total', 'mensuel', 'réalisé', 'annuel'],
      icon: 'fa-chart-line',
      colorClass: 'bg-gray-100 text-gray-700 border-gray-200'
    },
    {
      id: 'settings',
      title: "Réglages de l'application",
      subtitle: "Configurez votre profil, horaires par défaut, régime",
      category: 'Planning & Compteurs',
      path: '/settings',
      tags: ['réglages', 'profil', 'paramètres', 'mot de passe', 'modifier', 'horaires', 'presets', 'chu', 'Béthune', 'effacer'],
      icon: 'fa-sliders',
      colorClass: 'bg-gray-100 text-gray-700 border-gray-200'
    },
    {
      id: 'news',
      title: "Actualités & L'Inf@genda",
      subtitle: "Derniers tracts de la CGT CH de Béthune et agenda militant",
      category: 'Vos Droits & Guides',
      path: '/news',
      tags: ['infos', 'actualités', 'tracts', 'news', 'Béthune', 'mobilisation', 'agenda', 'événements'],
      icon: 'fa-newspaper',
      colorClass: 'bg-gray-100 text-gray-700 border-gray-200'
    },
    {
      id: 'chiffres-sous-effectif',
      title: "Sous-effectif au CHU",
      subtitle: "Analyse des effectifs réels face à la démographie du CH de Béthune",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'etp', 'effectifs', 'sous-effectif', 'démographie', 'chu', 'Béthune', 'personnels', 'soignants'],
      icon: 'fa-chart-line',
      colorClass: 'bg-blue-50 text-blue-600 border-blue-100'
    },
    {
      id: 'chiffres-poids-dette',
      title: "Poids de la dette & Emplois Fantômes",
      subtitle: "Comment le remboursement capital de la dette pèse sur l'emploi au CHU",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'dette', 'finance', 'remboursement', 'postes', 'banques', 'capital', 'emplois fantômes'],
      icon: 'fa-hand-holding-dollar',
      colorClass: 'bg-slate-50 text-slate-600 border-slate-100'
    },
    {
      id: 'chiffres-taxe-salaires',
      title: "Taxe sur les salaires : Le hold-up fiscal",
      subtitle: "Comprendre pourquoi l'Hôpital public finance l'État à perte",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'taxe', 'salaire', 'déficit', 'impôts', 'hold-up', 'fiscal', 'personnel'],
      icon: 'fa-hand-holding-dollar',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'chiffres-activite-vs-effectifs',
      title: "Activité vs Effectifs",
      subtitle: "L'explosion de l'activité (consultations, séjours) face aux effectifs",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'séjours', 'consultations', 'activité', 'lits', 'places', 'dms', 'ambulatoire'],
      icon: 'fa-hospital-user',
      colorClass: 'bg-green-50 text-green-600 border-green-100'
    },
    {
      id: 'chiffres-crash-test-urgences',
      title: "Le Crash Test des Urgences",
      subtitle: "Évolution spectaculaire des passages aux urgences du CHU",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'urgences', 'passages', 'brancards', 'purpan', 'rangueil', 'pédiatrie', 'gynéco', 'obs'],
      icon: 'fa-truck-medical',
      colorClass: 'bg-orange-50 text-orange-600 border-orange-100'
    },
    {
      id: 'chiffres-argent-public',
      title: "Où va l'argent public ?",
      subtitle: "Comparatif interactif entre le budget de la Sécu et de l'État",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'budget', 'sécu', 'état', 'cotisations', 'fiscalité', 'aides', 'entreprises'],
      icon: 'fa-scale-balanced',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'chiffres-taux-cotisation',
      title: "Taux de cotisation Assurance Maladie",
      subtitle: "Évolution historique de la part salariale, patronale et de la CSG",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'cotisation', 'maladie', 'csg', 'patronale', 'salariale', 'historique', 'macron'],
      icon: 'fa-hand-holding-medical',
      colorClass: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    },
    {
      id: 'chiffres-chomage-vs-exonerations',
      title: "Chômage vs Exonérations patronales",
      subtitle: "Les cotisations sociales empêchent-elles réellement d'embaucher ?",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'chômage', 'exonérations', 'patronales', 'embauche', 'salariés'],
      icon: 'fa-person-digging',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'chiffres-inflation-vs-point',
      title: "Inflation vs Point d'Indice",
      subtitle: "Graphique de la perte de pouvoir d'achat cumulée depuis 2000",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'inflation', 'point d\'indice', 'achat', 'gel', 'rattrapage', 'pouvoir d\'achat'],
      icon: 'fa-chart-line',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'chiffres-gdp-richesse',
      title: "Richesse en France depuis 1945",
      subtitle: "Évolution historique du PIB, du salaire direct et du salaire socialisé",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'richesse', 'pib', 'social', 'profit', 'salaire socialisé'],
      icon: 'fa-chart-line',
      colorClass: 'bg-red-50 text-[#E30613] border-red-100'
    },
    {
      id: 'chiffres-elections-cse',
      title: "Élections CSE & Représentativité",
      subtitle: "Les enjeux électoraux et la représentativité syndicale au CHU",
      category: 'Chiffres & Analyses',
      path: '/contacts',
      tags: ['chiffres', 'infographies', 'élection', 'cse', 'syndicat', 'cgt', 'sièges', 'scrutin', 'représentativité'],
      icon: 'fa-chart-pie',
      colorClass: 'bg-purple-50 text-purple-600 border-purple-100'
    }
  ], []);

  // Compute live filtered items
  const filteredItems = useMemo(() => {
    if (!query.trim()) return [];
    const normalizedQuery = query.toLowerCase().trim();

    const featureMapping: Record<string, string> = {
      'prime': 'tool_prime',
      'notation': 'tool_notation',
      'fiche-paie': 'tool_fiche_paie',
      'management-pathogene': 'tool_management_pathogene',
      'reforme-maladie': 'tool_reforme_maladie',
      'canicule-obligations': 'tool_canicule',
      'droits-resume': 'tool_droits_resume',
      'avancement-grade': 'tool_avancement_grade',
      'retraite': 'tool_simulateur_retraite',
      'cgos': 'tool_cgos',
      'anfh': 'tool_anfh',
      'calculateur-maladie': 'tool_maladie',
      'guide-nouveaux': 'tool_guide_nouveaux',
      'contractuels': 'tool_contractuels_pdf',
      'retrait-portable': 'tool_retrait_portable',
      'desiderata': 'tool_desiderata',
      'adhesion': 'tool_adhesion',
      'declare-greviste': 'tool_greve',
      'soins-gratuits': 'tool_soins_gratuits',
      'referent-alerte': 'tool_referent_alerte',
      'signalement-violence': 'tool_violence',
      'signalement-discrimination': 'tool_discrimination',
      'signalement-exposition': 'tool_exposition',
      'generateur-courriers': 'tool_lettre_alerte',
    };

    return searchDatabase.filter(item => {
      const featureKey = featureMapping[item.id];
      if (featureKey && state.config.enabledFeatures) {
        const isEnabled = state.config.enabledFeatures[featureKey as keyof typeof state.config.enabledFeatures];
        if (isEnabled === false) return false;
      }
      const matchTitle = item.title.toLowerCase().includes(normalizedQuery);
      const matchSubtitle = item.subtitle.toLowerCase().includes(normalizedQuery);
      const matchTags = item.tags.some(tag => tag.includes(normalizedQuery));
      return matchTitle || matchSubtitle || matchTags;
    });
  }, [query, searchDatabase, state.config.enabledFeatures]);

  // Search public events
  const filteredEvents = useMemo(() => {
    if (!query.trim() || !publicEvents) return [];
    const normalizedQuery = query.toLowerCase().trim();

    return publicEvents.filter(ev => {
      return ev.title.toLowerCase().includes(normalizedQuery) ||
             (ev.description && ev.description.toLowerCase().includes(normalizedQuery));
    }).slice(0, 5); // Limit to top 5
  }, [query, publicEvents]);

  // Search user planning entries (e.g. if searching "rtt", find dates with RTT preset)
  const filteredUserEntries = useMemo(() => {
    if (!query.trim() || !state.entries || state.entries.length === 0) return [];
    const normalizedQuery = query.toLowerCase().trim();

    // Months mapping for French search (e.g., "juillet" or "07")
    const monthsFr = [
      'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
      'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
    ];

    // Find if user query matches a preset name or short label
    const matchedPresets = state.presets.filter(p => 
      p.label.toLowerCase().includes(normalizedQuery) || 
      p.shortLabel.toLowerCase().includes(normalizedQuery)
    );
    const matchedPresetIds = matchedPresets.map(p => p.id);

    // Filter entries
    return state.entries.filter(entry => {
      // Match by preset
      const matchPreset = matchedPresetIds.includes(entry.presetId);
      
      // Match by date string ("2026-07-12") or month name
      const dateParts = entry.date.split('-');
      const monthIndex = parseInt(dateParts[1], 10) - 1;
      const monthName = monthsFr[monthIndex] || '';
      const matchDate = entry.date.includes(normalizedQuery) || monthName.includes(normalizedQuery);

      // Match by adjustment comments (if any) or extra hours
      const matchAdjustment = (entry.overtimeHours && "heures sup".includes(normalizedQuery)) ||
                              (entry.recoveryHours && "recup".includes(normalizedQuery)) ||
                              (entry.paidOvertimeHours && "paye".includes(normalizedQuery));

      return matchPreset || matchDate || matchAdjustment;
    }).slice(0, 5); // Limit to top 5
  }, [query, state.entries, state.presets]);

  const hasResults = filteredItems.length > 0 || filteredEvents.length > 0 || filteredUserEntries.length > 0;

  const handleItemClick = (item: SearchItem) => {
    setIsOpen(false);
    if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
    } else if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <>
      {/* DISCREET SEARCH TRIGGER ON MAIN PAGE */}
      <div className="px-4 print:hidden">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center justify-between gap-3 bg-white hover:bg-gray-50 border border-gray-100 hover:border-gray-200 p-4 rounded-3xl shadow-sm transition-all active:scale-[0.99]"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-50 text-[#E30613] flex items-center justify-center text-xs shadow-inner">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <div className="text-left overflow-hidden">
              <span className="text-[9px] font-black text-gray-800 uppercase tracking-tight block truncate">Trouver un outil, un droit, une info...</span>
            </div>
          </div>
          <span className="text-[7.5px] font-black uppercase text-gray-400 border border-gray-100 rounded-md px-1.5 py-0.5 bg-gray-50 tracking-widest">Rechercher</span>
        </button>
      </div>

      {/* SEARCH OVERLAY MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex flex-col p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-lg mx-auto rounded-[2.5rem] shadow-2xl flex flex-col max-h-[85vh] overflow-hidden animate-slideUp">
            
            {/* Header / Input */}
            <div className="p-5 border-b border-gray-100 flex items-center gap-3 bg-gray-50/50">
              <div className="w-8 h-8 text-gray-400 flex items-center justify-center text-lg shrink-0">
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
              <input
                ref={inputRef}
                type="text"
                placeholder="Tapez un mot (ex: salaire, RTT, CGOS, maladie...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent border-none text-sm font-black text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 py-2"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300 flex items-center justify-center shrink-0 transition-colors"
                >
                  <i className="fa-solid fa-xmark text-xs"></i>
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-[10px] font-black uppercase tracking-wider text-[#E30613] hover:text-red-700 shrink-0 px-2 py-1 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
              >
                Fermer
              </button>
            </div>

            {/* Results container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              
              {/* DEFAULT STATE: Suggestions when query is empty */}
              {!query.trim() && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-3">Recherches fréquentes</h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { text: 'Grilles de Salaires', term: 'salaire' },
                        { text: 'Prestations CGOS', term: 'cgos' },
                        { text: 'Arrêt Maladie', term: 'maladie' },
                        { text: 'Droits Absence', term: 'absence' },
                        { text: 'Note Entretien Annuel', term: 'notation' },
                        { text: 'Simuler ma Prime', term: 'prime' },
                        { text: 'Déclaration Grève', term: 'greve' },
                        { text: 'Modèles Courriers', term: 'courrier' }
                      ].map((s, idx) => (
                        <button
                          key={idx}
                          onClick={() => setQuery(s.term)}
                          className="px-3.5 py-2 bg-gray-50 hover:bg-red-50 hover:text-[#E30613] text-gray-600 rounded-xl text-[10px] font-black uppercase tracking-tight border border-gray-100 hover:border-red-100 transition-all flex items-center gap-1.5 active:scale-95"
                        >
                          <i className="fa-solid fa-fire text-[9px] text-[#E30613]"></i>
                          {s.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-500/5 to-[#E30613]/5 border border-red-100 p-5 rounded-3xl space-y-2">
                    <div className="flex items-center gap-2 text-[#E30613]">
                      <i className="fa-solid fa-shield-heart text-sm"></i>
                      <h5 className="font-black text-[10.5px] uppercase tracking-tight">Outil de recherche intégré</h5>
                    </div>
                    <p className="text-[9.5px] font-bold text-gray-600 leading-relaxed">
                      Saisissez n'importe quel mot-clé pour trouver instantanément un outil de calcul, vos grilles indiciaires, vos droits réglementaires ou une date spécifique de votre planning.
                    </p>
                  </div>
                </div>
              )}

              {/* SEARCH RESULTS */}
              {query.trim() && (
                <div className="space-y-6">
                  
                  {/* Category: Tools & Information */}
                  {filteredItems.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest border-b pb-1">Outils, Droits & Guides ({filteredItems.length})</h4>
                      <div className="space-y-2">
                        {filteredItems.map(item => (
                          <button
                            key={item.id}
                            onClick={() => handleItemClick(item)}
                            className="w-full flex items-center gap-4 p-3 bg-white hover:bg-red-50/40 rounded-2xl border border-gray-100 hover:border-red-100 transition-all text-left group active:scale-[0.99]"
                          >
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${item.colorClass}`}>
                              <i className={`fa-solid ${item.icon} text-base`}></i>
                            </div>
                            <div className="flex-1 overflow-hidden">
                              <div className="flex items-center gap-2">
                                <h5 className="text-[10.5px] font-black text-gray-800 uppercase tracking-tight leading-none group-hover:text-[#E30613]">{item.title}</h5>
                                <span className="text-[7px] font-black uppercase text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded-md leading-none">{item.category}</span>
                              </div>
                              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1 leading-tight">{item.subtitle}</p>
                            </div>
                            <i className="fa-solid fa-chevron-right text-[10px] text-gray-300 group-hover:text-red-300 transition-colors"></i>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: User Planning entries */}
                  {filteredUserEntries.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest border-b pb-1">Dans mon planning ({filteredUserEntries.length})</h4>
                      <div className="space-y-2">
                        {filteredUserEntries.map(entry => {
                          const preset = state.presets.find(p => p.id === entry.presetId);
                          const dateObj = new Date(entry.date);
                          const formattedDate = dateObj.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
                          
                          return (
                            <button
                              key={entry.id}
                              onClick={() => { setIsOpen(false); navigate(`/`); }}
                              className="w-full flex items-center justify-between gap-4 p-3.5 bg-gray-50/60 hover:bg-blue-50/40 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all text-left group active:scale-[0.99]"
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shadow-sm shrink-0 uppercase ${preset ? preset.color : 'bg-gray-200 text-gray-500'}`}>
                                  {preset ? preset.shortLabel : '?'}
                                </div>
                                <div>
                                  <h5 className="text-[10px] font-black text-gray-800 uppercase tracking-tight leading-none">{preset ? preset.label : 'Inconnu'}</h5>
                                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1 leading-none">{formattedDate}</p>
                                </div>
                              </div>
                              
                              <div className="flex gap-1 items-center shrink-0">
                                {entry.overtimeHours ? <span className="bg-amber-100 text-amber-700 text-[8px] font-black px-1.5 py-0.5 rounded">+{entry.overtimeHours}h</span> : null}
                                {entry.recoveryHours ? <span className="bg-blue-100 text-blue-700 text-[8px] font-black px-1.5 py-0.5 rounded">-{entry.recoveryHours}h</span> : null}
                                {entry.paidOvertimeHours ? <span className="bg-emerald-100 text-emerald-700 text-[8px] font-black px-1.5 py-0.5 rounded">P{entry.paidOvertimeHours}h</span> : null}
                                <i className="fa-solid fa-calendar-days text-[10px] text-gray-300 group-hover:text-blue-400 ml-1"></i>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Category: Inf@genda & Public Events */}
                  {filteredEvents.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest border-b pb-1">Agenda & Mobilisations ({filteredEvents.length})</h4>
                      <div className="space-y-2">
                        {filteredEvents.map(ev => {
                          const dateObj = new Date(ev.date);
                          const formattedDate = dateObj.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
                          
                          return (
                            <button
                              key={ev.id}
                              onClick={() => setSelectedEvent(ev)}
                              className="w-full flex items-center gap-4 p-3.5 bg-red-50/20 hover:bg-red-50 rounded-2xl border border-red-100/50 hover:border-red-200 transition-all text-left group active:scale-[0.99]"
                            >
                              <div className="w-8 h-8 bg-white text-[#E30613] border border-red-100 rounded-lg flex items-center justify-center shadow-sm shrink-0">
                                <i className="fa-solid fa-bullhorn text-xs"></i>
                              </div>
                              <div className="flex-1 overflow-hidden">
                                <h5 className="text-[10px] font-black text-gray-800 uppercase tracking-tight truncate leading-none">{ev.title}</h5>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1 leading-none">{formattedDate}</p>
                              </div>
                              <i className="fa-solid fa-chevron-right text-[10px] text-gray-300 group-hover:text-red-300"></i>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* NO RESULTS FOR QUERY */}
                  {!hasResults && (
                    <div className="text-center py-10 space-y-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300 border border-dashed border-gray-200">
                        <i className="fa-solid fa-magnifying-glass-minus text-2xl"></i>
                      </div>
                      <div className="space-y-1">
                        <h5 className="font-black text-gray-800 uppercase text-[11px] tracking-tight">Aucun résultat trouvé</h5>
                        <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-tighter">Essaie avec d'autres termes comme "rtt", "salaire" ou "cgos"</p>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>
            
            {/* Footer with counts / logo */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center text-[8px] font-black text-gray-400 uppercase tracking-wider">
              <span>CGT CH de Béthune - Recherche unifiée</span>
              <span>{searchDatabase.length} indexés</span>
            </div>

          </div>
        </div>
      )}

      {/* DETAILED EVENT MODAL ON TOP OF SEARCH */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[110] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-[3rem] p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto no-scrollbar animate-slideUp">
             <div className="flex justify-between items-start">
               <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                  <i className="fa-solid fa-bullhorn text-xl"></i>
               </div>
               <button onClick={() => setSelectedEvent(null)} className="p-2 text-gray-300 hover:text-gray-600 transition-colors"><i className="fa-solid fa-times text-xl"></i></button>
             </div>
             <div className="space-y-2">
                <span className="text-[9px] font-black text-[#E30613] uppercase tracking-[0.2em]">Événement CGT CHU</span>
                <h3 className="text-xl font-black text-gray-900 leading-tight uppercase tracking-tighter">{selectedEvent.title}</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">{new Date(selectedEvent.date.replace(/-/g, '/')).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
             </div>
             {selectedEvent.description && (
               <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <div className="text-xs font-medium text-gray-600 leading-relaxed whitespace-pre-wrap">
                    {linkify(selectedEvent.description)}
                  </div>
               </div>
             )}
             <div className="space-y-3 pt-2">
               {selectedEvent.url && (
                 <a href={selectedEvent.url} target="_blank" rel="noopener noreferrer" className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
                   En savoir plus <i className="fa-solid fa-external-link text-[8px]"></i>
                 </a>
               )}
               <button onClick={() => setSelectedEvent(null)} className="w-full bg-gray-100 text-gray-500 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">
                 Fermer
               </button>
             </div>
          </div>
        </div>
      )}
    </>
  );
};
