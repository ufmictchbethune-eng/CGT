import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

const InstanceActivity: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const [activeDecryptId, setActiveDecryptId] = useState<number | null>(null);

  // Unified Mandate 2025-2026 Statistics
  const totalStats = {
    cgt: 181, // 91 in 2025 + 90 in 2026
    fo: 46,   // 39 in 2025 + 7 in 2026
    cfdt: 25, // 21 in 2025 + 4 in 2026
    unsa: 17, // 17 in 2025
    sud: 14,  // 5 in 2025 + 9 in 2026
    totalOthers: 102, // 82 in 2025 + 20 in 2026
    meetings: [
      // 2026
      { date: '27/03/2026', type: 'FSC', subject: 'CLACT & Bilan 12h', cgtCount: 20, othersCount: 4, comment: 'Évaluation des risques réels du 12h, lits de repos pour la nuit, crèches atypiques' },
      { date: '13/03/2026', type: 'CSE', subject: 'Travail en 12h & Vigilance', cgtCount: 42, othersCount: 1, comment: '42 propositions chirurgie plastie/moyens brûlés et dialyse (DUERP, fatigue, pauses)' },
      { date: '13/02/2026', type: 'FSC', subject: 'Travaux & Accès Base de Données', cgtCount: 6, othersCount: 7, comment: 'Garantie de libre circulation des élus et accès réglementaire aux rapports d\'inspection' },
      { date: '05/02/2026', type: 'CSE', subject: 'Laïcité, Congés & Cadre', cgtCount: 19, othersCount: 7, comment: 'Propositions sur la laïcité proportionnée, refus des restrictions de congés et prime de service' },
      { date: '08/01/2026', type: 'CSE', subject: 'EPRD & Renforts', cgtCount: 3, othersCount: 1, comment: 'Défense du budget et renfort immédiat en psychiatrie' },
      // 2025
      { date: '17/11/2025', type: 'CSE', subject: 'Plan de formation 2026', cgtCount: 10, othersCount: 0, comment: 'Priorité d\'accès pour les catégories C et remplacement réel des agents en formation' },
      { date: '06/11/2025', type: 'CSE', subject: 'Bilan AT/ATT/AES & Pédopsychiatrie', cgtCount: 6, othersCount: 5, comment: 'Audit QVT sur les services en 12h et doublement des effectifs des CMP' },
      { date: '16/10/2025', type: 'FSC', subject: 'Urgences & BHSCT 2024', cgtCount: 4, othersCount: 33, comment: 'Exigence d\'une FSC extraordinaire face à la crise des urgences adultes' },
      { date: '11/07/2025', type: 'CSE', subject: 'Navettes & Brancardage', cgtCount: 8, othersCount: 5, comment: 'Respect du repos hebdomadaire et refus de la mutualisation destructrice Rangueil/Larrey' },
      { date: '26/06/2025', type: 'CSE', subject: 'AS Hémodialyse 12h', cgtCount: 13, othersCount: 0, comment: 'Remplacement à 1 pour 1 de l\'absentéisme et arrêt de l\'auto-remplacement' },
      { date: '24/06/2025', type: 'CSE', subject: 'Habilitations & SI', cgtCount: 4, othersCount: 1, comment: 'Protection des dossiers médicaux des agents et prévention avant sanction' },
      { date: '19/05/2025', type: 'CSE', subject: 'Crèche de Rangueil', cgtCount: 9, othersCount: 0, comment: 'Recrutements d\'ETP face aux travaux et refus d\'une fermeture estivale sauvage' },
      { date: '09/05/2025', type: 'CSE', subject: 'Télétravail & Bactériologie', cgtCount: 9, othersCount: 1, comment: 'Mise en conformité du temps de travail et prise en charge des coûts par l\'employeur' },
      { date: '07/04/2025', type: 'CSE', subject: 'Bilan égalité F/H', cgtCount: 2, othersCount: 0, comment: 'Application systématique de la protection fonctionnelle pour les victimes de VSS' },
      { date: '06/03/2025', type: 'CSE', subject: '12h SCOT & Petite chirurgie', cgtCount: 19, othersCount: 4, comment: 'Suivi strict des préconisations INRS sur la fatigabilité' },
      { date: '16/01/2025', type: 'CSE', subject: 'EPRD & Gastro-entérologie', cgtCount: 7, othersCount: 2, comment: 'Demande d\'évaluation de la charge réelle et refus du passage aveugle aux 12h' }
    ]
  };

  const ratioCgt = Math.round((totalStats.cgt / (totalStats.cgt + totalStats.totalOthers)) * 100);

  const decryptageLangueDeBois = [
    {
      id: 1,
      theme: 'Fatigue et Travail en 12h (FSC du 27/03/2026)',
      proposal: 'Actualiser le DUERP avec intégration spécifique du risque fatigue, notamment en fin de poste, et tracer les pauses non prises.',
      evasion: '« Le DUERP est actualisé tous les ans par le PREPS, le risque fatigabilité est bien pris en compte. À ce jour, aucune remontée de pause non prise. »',
      decryption: 'Technique classique de l\'évitement. La direction prétend que le risque fatigue est « pris en compte » de manière abstraite mais refuse d\'intégrer des critères de fin de poste réels. S\'il n\'y a « aucune remontée de pause non prise », c\'est précisément parce que la direction refuse de mettre en place l\'outil de traçabilité et de comptabilisation des pauses réclamé par la CGT ! Pas d\'outil = pas de remontées = tout va bien.'
    },
    {
      id: 2,
      theme: 'Calcul des effectifs (CSE du 13/03/2026)',
      proposal: 'Recalculer les effectifs via le tableur RH ANAP en prenant en compte l\'absentéisme réel basé sur les jours théoriques travaillés (203 jours) et non 365 jours.',
      evasion: '« Le calcul des effectifs respecte les préconisations de l\'ANAP. »',
      decryption: 'Un refus de débattre du fond par l\'appel à un argument d\'autorité technocratique. En lissant l\'absentéisme sur 365 jours au lieu de le calculer sur les seuls jours où les agents doivent effectivement travailler (203 jours pour un temps plein), la direction sous-estime sciemment la charge de travail et légitime des effectifs insuffisants dans les maquettes comptables.'
    },
    {
      id: 3,
      theme: 'Création de postes & Pools de remplacement (CSE du 25/09/2025)',
      proposal: 'Création de 187 postes pour les pools de remplacement afin de répondre au besoin structurel mis en lumière par l\'explosion des heures supplémentaires.',
      evasion: '« Les recrutements et ouvertures de postes sont définis et arbitrés dans le cadre de l\'EPRD actuellement en cours d\'élaboration. Les heures supplémentaires ont diminué entre 2023 et 2024, en lien avec la politique de recrutement sur poste vacant. »',
      decryption: 'Mensonge comptable. La direction utilise l\'EPRD (le budget d\'austérité imposé par le gouvernement) pour refuser les postes pérennes pourtant indispensables. Elle prétend que les heures supplémentaires diminuent alors que l\'auto-remplacement sauvage et la perte de congés non pris masquent l\'épuisement généralisé des agents de terrain.'
    },
    {
      id: 4,
      theme: 'Gels d\'emplois et EPRD (CSE du 05/02/2026)',
      proposal: 'Arrêt des gels d\'emploi et financement des embauches par l\'annulation des frais financiers appliqués par les banques privées.',
      evasion: '« Le CH de Béthune n\'a pas gelé les recrutements et poursuit les recrutements/titularisation en fonction des besoins. »',
      decryption: 'La direction joue sur les mots. S\'il n\'y a pas de « gel formel » écrit dans un texte de loi, dans la réalité, chaque départ à la retraite ou congé long n\'est pas remplacé systématiquement, et les postes vacants ne sont ouverts au recrutement qu\'après des mois de sous-effectif, asphyxiant les services sous prétexte d\'équilibre budgétaire.'
    },
    {
      id: 5,
      theme: 'Protection des femmes enceintes (CSE du 13/03/2026)',
      proposal: 'Respect des protections des femmes enceintes conformément à l\'article L 4121-2 du code du travail.',
      evasion: '« L\'article ne fait pas spécifiquement référence à la protection des femmes enceintes. Cette protection est surveillée et assurée par le service de santé au travail. »',
      decryption: 'La direction tente de minimiser ses obligations directes d\'employeur en matière d\'aménagement des postes de travail et de réduction des charges de travail pour les agentes enceintes, en renvoyant la responsabilité exclusive sur une médecine du travail saturée et impuissante à modifier l\'organisation des services.'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-24 pt-2">
      {/* HEADER */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          aria-label="Retour"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="text-center flex-1">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-[0.25em] block mb-0.5">Mandat de Combat & Démocratie</span>
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest italic leading-tight">Bilan du Mandat 2025/2026</h2>
        </div>
        <div className="w-10"></div>
      </div>

      {/* HERO / MANDAT */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-8 rounded-[3.5rem] shadow-xl space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-gavel animate-pulse"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">Engagement & Combativité</span>
            <h1 className="text-base font-black leading-none uppercase tracking-tighter">Notre mandat de lutte</h1>
          </div>
        </div>
        <p className="text-[11px] leading-relaxed text-red-50 text-justify font-bold">
          Les élu.e.s CGT au CSE et en Formation Spécialisée ont tenu fermement leur mandat de combativité durant ces deux années face aux politiques d'austérité drastiques imposées par la direction du CHU et le gouvernement. Contre la destruction de l'Hôpital Public, nous opposons une résistance technique, juridique et de terrain sans concession, en portant des résolutions construites directement avec et pour les hospitalier.e.s.
        </p>
      </div>

      {/* COMPARED STATS SECTION */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <div>
            <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Force de Proposition</span>
            <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le Choc des Chiffres (2025-2026)</h3>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
            Le nombre de résolutions et de propositions alternatives formellement déposées et portées à l'ordre du jour par la CGT comparé aux autres organisations syndicales au CH de Béthune témoigne de notre rôle majeur dans la défense active des droits des hospitalier.e.s.
          </p>

          {/* DYNAMIC VISUAL GRAPH */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-tight">
              <span className="text-[#E30613]">CGT ({totalStats.cgt} Résolutions)</span>
              <span className="text-gray-500">Autres ({totalStats.totalOthers} Résolutions)</span>
            </div>
            <div className="w-full bg-gray-200 h-6 rounded-full overflow-hidden flex shadow-inner">
              <div 
                className="bg-[#E30613] h-full transition-all duration-500 flex items-center justify-center text-[10px] font-black text-white" 
                style={{ width: `${ratioCgt}%` }}
              >
                {ratioCgt}%
              </div>
              <div 
                className="bg-gray-400 h-full transition-all duration-500 flex items-center justify-center text-[10px] font-black text-white" 
                style={{ width: `${100 - ratioCgt}%` }}
              >
                {100 - ratioCgt}%
              </div>
            </div>
            <p className="text-[9px] font-black uppercase tracking-widest text-center text-gray-400">
              La CGT dépose à elle seule <span className="text-[#E30613] font-black">{ratioCgt}%</span> de l'ensemble des propositions du CHU !
            </p>
          </div>

          {/* DETAIL PER UNION */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-red-50 p-4 rounded-xl border border-red-100 text-center">
              <span className="block text-2xl font-black text-[#E30613] font-mono">{totalStats.cgt}</span>
              <span className="block text-[8px] font-black text-red-800 uppercase tracking-wider">CGT</span>
            </div>
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-center">
              <span className="block text-2xl font-black text-yellow-600 font-mono">{totalStats.fo}</span>
              <span className="block text-[8px] font-black text-yellow-800 uppercase tracking-wider">FO</span>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
              <span className="block text-2xl font-black text-blue-600 font-mono">{totalStats.cfdt}</span>
              <span className="block text-[8px] font-black text-blue-800 uppercase tracking-wider">CFDT</span>
            </div>
            <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-center">
              <span className="block text-2xl font-black text-purple-600 font-mono">{totalStats.sud}</span>
              <span className="block text-[8px] font-black text-purple-800 uppercase tracking-wider">SUD</span>
            </div>
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 text-center flex flex-col justify-center">
              <span className="block text-2xl font-black text-indigo-600 font-mono">{totalStats.unsa}</span>
              <span className="block text-[8px] font-black text-indigo-800 uppercase tracking-wider">UNSA</span>
            </div>
          </div>
        </div>
      </div>

      {/* CORE THEMES OF CGT RESOLUTIONS */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Thèmes Clés</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Où agissent les résolutions CGT ?</h3>
        </div>

        <div className="space-y-4">
          <div className="flex gap-4 items-start bg-red-50/50 p-5 rounded-2xl border border-red-100/50">
            <div className="w-8 h-8 bg-red-100 text-[#E30613] rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-clock"></i>
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-[10px] text-gray-800 uppercase tracking-wider">Horaires de 12h et Fatigue</h4>
              <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                Refus d'extension généralisée sans évaluation. Exigence d'intégrer le risque fatigue de fin de poste au DUERP, de garantir un repos minimum de 12h, et d'assurer le remplacement un pour un.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start bg-blue-50/50 p-5 rounded-2xl border border-blue-100/50">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-users-gear"></i>
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-[10px] text-gray-800 uppercase tracking-wider">Effectifs et Remplacement</h4>
              <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                Opposition systématique aux gels de postes, au sous-dimensionnement des pools et à l'auto-remplacement institutionnalisé. Revendication d'embauches massives pour couvrir l'absentéisme réel.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start bg-amber-50/50 p-5 rounded-2xl border border-amber-100/50">
            <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-hand-holding-dollar"></i>
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-[10px] text-gray-800 uppercase tracking-wider">Défense des Droits Financiers & Rémunérations</h4>
              <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                Exigence de transparence totale et de rétroactivité sur l'attribution de l'indice 366, et refus catégorique des abattements injustes sur la Prime de Service des agents.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100/50">
            <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-hospital"></i>
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-[10px] text-gray-800 uppercase tracking-wider">Hôpital Public et Alternatives</h4>
              <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                Propositions alternatives contre la course aux parts de marché avec les cliniques privées, défense du patrimoine (La Grave, Junod), création d'un 3ème hôpital public au nord, et création de centres de santé publics.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* EXAMPLES OF MAJOR RESOLUTIONS */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Résolutions Marquantes</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Nos interventions concrètes pour les agents</h3>
        </div>

        <div className="space-y-4">
          {/* EX 1 */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-3">
            <span className="px-2 py-1 bg-red-100 text-[#E30613] text-[8px] font-black uppercase rounded-lg">Mars 2026</span>
            <h4 className="font-black text-[11px] text-gray-800 uppercase">Évaluation du Travail en 12h & Vigilance DUERP</h4>
            <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
              Dépôt d'une résolution complète exigeant l'évaluation réelle du risque de fatigue aiguë de fin de poste, la surveillance médicale rapprochée tous les 6 mois, et la garantie absolue de pouvoir retourner sur des cycles en 7h42 pour les agents qui le souhaitent.
            </p>
          </div>

          {/* EX 2 */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-3">
            <span className="px-2 py-1 bg-purple-100 text-purple-600 text-[8px] font-black uppercase rounded-lg">Février 2026</span>
            <h4 className="font-black text-[11px] text-gray-800 uppercase">Respect du Règlement Intérieur et des Droits de l'Homme</h4>
            <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
              Intervention face à l'introduction arbitraire de restrictions vestimentaires injustifiées dans le règlement intérieur. Exigence du respect strict de la laïcité sans proportionnalité abusive, garantissant les libertés individuelles de tous les agents.
            </p>
          </div>

          {/* EX 3 */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-3">
            <span className="px-2 py-1 bg-amber-100 text-amber-600 text-[8px] font-black uppercase rounded-lg">Novembre 2025</span>
            <h4 className="font-black text-[11px] text-gray-800 uppercase">Contrôle Paritaire du Plan de Formation de la Direction</h4>
            <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
              Dépôt de 10 propositions d'amendements sur le plan de formation 2026, incluant l'attribution prioritaire des budgets aux agents de catégorie C, la motivation obligatoire de tout refus de formation par la hiérarchie et le remplacement effectif des agents en formation pour ne pas alourdir la charge des collègues restants.
            </p>
          </div>
        </div>
      </div>

      {/* LA VACUITÉ DES RÉPONSES DE LA DIRECTION */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Décryptage Syndical</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">La langue de bois de la direction</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
          Face aux résolutions techniques, juridiques et chiffrées déposées par les élu.e.s CGT pour protéger les agents, la direction du CHU oppose systématiquement des réponses creuses, des renvois réglementaires ou des arguments d'autorité budgétaire. Cliquez sur un thème pour analyser leur "langue de bois" :
        </p>

        <div className="space-y-3">
          {decryptageLangueDeBois.map((item) => (
            <div 
              key={item.id} 
              className="border border-gray-100 rounded-2xl overflow-hidden transition-all"
            >
              <button 
                onClick={() => setActiveDecryptId(activeDecryptId === item.id ? null : item.id)}
                className="w-full bg-gray-50 p-4 text-left flex justify-between items-center hover:bg-gray-100/50 transition-colors"
              >
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-red-600 uppercase tracking-wider block">Cas n°{item.id}</span>
                  <span className="font-black text-[10px] text-gray-800 uppercase block">{item.theme}</span>
                </div>
                <i className={`fa-solid ${activeDecryptId === item.id ? 'fa-chevron-up text-[#E30613]' : 'fa-chevron-down text-gray-400'} text-xs shrink-0 pl-3`}></i>
              </button>

              {activeDecryptId === item.id && (
                <div className="p-5 bg-white border-t border-gray-50 space-y-4 text-[10px]">
                  <div className="space-y-1">
                    <span className="font-black uppercase text-[8px] text-blue-600 tracking-wider">Proposition de la CGT :</span>
                    <p className="text-gray-700 font-bold italic leading-relaxed">
                      "{item.proposal}"
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-black uppercase text-[8px] text-red-500 tracking-wider">Réponse formelle de la direction :</span>
                    <p className="text-red-900 bg-red-50 p-3 rounded-xl border border-red-100 font-bold italic leading-relaxed">
                      {item.evasion}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-black uppercase text-[8px] text-emerald-600 tracking-wider">Décryptage réel de la CGT :</span>
                    <p className="text-gray-600 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/30 font-bold leading-relaxed text-justify">
                      {item.decryption}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MEETINGS TABLE TIMELINE */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Calendrier d'Activité</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le suivi unifié des instances (2025 - 2026)</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
          Retrouvez la chronologie complète des instances du CH de Béthune répertoriées dans nos rapports de suivi de propositions sur le mandat :
        </p>

        <div className="space-y-4">
          {totalStats.meetings.map((meeting, idx) => (
            <div key={idx} className="flex gap-4 items-start relative pb-4 border-b border-gray-100 last:border-b-0">
              <div className="bg-red-50 text-[#E30613] px-2.5 py-1.5 rounded-xl font-mono font-black text-[9px] text-center shrink-0 w-20">
                {meeting.date}
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex justify-between items-center">
                  <span className="font-black text-[10px] text-gray-800 uppercase">{meeting.type} — {meeting.subject}</span>
                </div>
                <div className="flex gap-3 text-[9px] font-bold text-gray-500 mt-1">
                  <span className="text-[#E30613]">CGT : {meeting.cgtCount} prop.</span>
                  <span>Autres OS : {meeting.othersCount} prop.</span>
                </div>
                {meeting.comment && (
                  <p className="text-[9px] font-bold text-gray-400 italic mt-1 leading-normal text-justify">
                    {meeting.comment}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white text-center space-y-4 shadow-xl">
        <h4 className="font-black text-xs uppercase tracking-wider">Un problème dans votre service ?</h4>
        <p className="text-[10px] opacity-80 leading-relaxed font-bold">
          Les propositions portées par la CGT s'inspirent directement des alertes remontées par les agents du terrain. Ne restez pas seul.e face aux dérives de l'administration ou à un management pathogène.
        </p>
        <button 
          onClick={() => navigate('/contacts')}
          className="bg-white text-[#E30613] px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition-transform inline-flex items-center gap-2 mx-auto"
        >
          <i className="fa-solid fa-phone"></i>
          Contacter un délégué CGT
        </button>
      </div>
    </div>
  );
};

export default InstanceActivity;
