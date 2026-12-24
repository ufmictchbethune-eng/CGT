import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

interface VigilanceLevel {
  level: 'green' | 'yellow' | 'orange' | 'red';
  label: string;
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  description: string;
  actionRequired: string;
}

const CaniculeObligations: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const [selectedVigilance, setSelectedVigilance] = useState<'green' | 'yellow' | 'orange' | 'red'>('orange');

  const vigilanceLevels: Record<string, VigilanceLevel> = {
    green: {
      level: 'green',
      label: 'Vigilance Verte',
      color: 'bg-emerald-500',
      bgClass: 'bg-emerald-50 border-emerald-100 text-emerald-800',
      borderClass: 'border-emerald-200',
      textClass: 'text-emerald-950',
      description: 'Pas de vigilance particulière nécessaire.',
      actionRequired: 'L’établissement doit veiller au bon état de fonctionnement général des ventilations et s’assurer que les stocks d’eau fraîche sont prévus.'
    },
    yellow: {
      level: 'yellow',
      label: 'Vigilance Jaune',
      color: 'bg-amber-400',
      bgClass: 'bg-amber-50 border-amber-100 text-amber-800',
      borderClass: 'border-amber-200',
      textClass: 'text-amber-950',
      description: 'Soyez attentifs. Pic de chaleur temporaire.',
      actionRequired: 'Vérification de l’accès à l’eau potable fraîche pour tous, rappel des bons réflexes de prévention et surveillance renforcée des professionnels sur le terrain et des profils vulnérables.'
    },
    orange: {
      level: 'orange',
      label: 'Alerte Orange',
      color: 'bg-orange-500',
      bgClass: 'bg-orange-50 border-orange-100 text-orange-800',
      borderClass: 'border-orange-200',
      textClass: 'text-orange-950',
      description: 'Canicule établie. Risque sanitaire élevé pour les agents.',
      actionRequired: 'Aménagement des plannings (éviter les heures les plus chaudes), pauses plus fréquentes dans un lieu rafraîchi, mise à disposition stricte d’eau fraîche en abondance, examen de l’aménagement de poste pour les salariées enceintes.'
    },
    red: {
      level: 'red',
      label: 'Vigilance Rouge',
      color: 'bg-[#E30613]',
      bgClass: 'bg-red-50 border-red-100 text-red-800',
      borderClass: 'border-red-200',
      textClass: 'text-red-950',
      description: 'Canicule extrême. Danger grave et immédiat pour la santé.',
      actionRequired: 'Inspection du travail renforcée prioritairement, aménagement maximal de l’organisation, droit de retrait légitime si les mesures de l’établissement sont insuffisantes (températures intenables, absence d’eau fraîche, défaillance technique).'
    }
  };

  const activeVigilance = vigilanceLevels[selectedVigilance];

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
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Obligations Direction Canicule</h2>
        <div className="w-10"></div>
      </div>

      {/* INTRODUCTION HERO CARD */}
      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-12 -mt-12"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-temperature-high animate-pulse"></i>
          </div>
          <div>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] block">Prévention & Code du Travail</span>
            <h1 className="text-lg font-black text-gray-900 leading-none uppercase tracking-tighter">Vagues de Chaleur - Été 2026</h1>
          </div>
        </div>
        <p className="text-[11px] font-bold text-gray-600 leading-relaxed text-justify">
          Conformément à l'instruction ministérielle de 2026, les employeurs du secteur de <span className="text-[#E30613] font-black">l’action sociale et sanitaire</span> (identifié comme l'un des plus exposés) ont des obligations strictes de prévention pour protéger la santé physique des agents, sous peine de sanctions administratives et pénales. Ces règles du Code du travail (4e partie) s'appliquent pleinement au public (FPH).
        </p>
        <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100/50 text-[10px] text-orange-800 font-bold leading-relaxed">
          <span className="font-black uppercase">Référence Légale :</span> Instruction n° DGT/BPSIT/CT3/2026/68 du 22 mai 2026 relative à la gestion des vagues de chaleur en France métropolitaine.
        </div>
      </div>

      {/* INTERACTIVE SIMULATOR / ADVISOR */}
      <div className="bg-white p-8 rounded-[3.5rem] shadow-xl border border-gray-100 space-y-6">
        <div className="space-y-1">
          <span className="text-[8px] font-black text-orange-500 uppercase tracking-[0.22em] block">Conseiller de Vigilance</span>
          <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">Simulateur d’Alerte Météo-France</h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase">Sélectionnez le niveau d'alerte pour découvrir les actions obligatoires de la direction :</p>
        </div>

        {/* Vigilance Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {Object.values(vigilanceLevels).map((v) => (
            <button
              key={v.level}
              onClick={() => setSelectedVigilance(v.level)}
              className={`py-3 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all active:scale-95 border ${
                selectedVigilance === v.level
                  ? 'bg-gray-950 text-white border-gray-950 shadow-md scale-105'
                  : 'bg-gray-50 text-gray-500 border-gray-100 hover:bg-gray-100'
              }`}
            >
              <span className={`w-3 h-3 rounded-full ${v.color} shadow-sm`}></span>
              <span className="text-[8px] font-black uppercase tracking-tighter leading-none">{v.label.split(' ')[1]}</span>
            </button>
          ))}
        </div>

        {/* Active vigilance description */}
        <div className={`p-6 rounded-3xl border ${activeVigilance.bgClass} ${activeVigilance.borderClass} space-y-3 animate-fadeIn`}>
          <div className="flex items-center gap-2">
            <span className={`w-3.5 h-3.5 rounded-full ${activeVigilance.color} border border-white/50 animate-ping absolute`}></span>
            <span className={`w-3.5 h-3.5 rounded-full ${activeVigilance.color} border border-white/50 relative`}></span>
            <span className="text-[10px] font-black uppercase tracking-wider">{activeVigilance.label} : {activeVigilance.description}</span>
          </div>
          <div className="text-[11px] leading-relaxed font-bold space-y-2">
            <span className="block font-black uppercase text-[9px] opacity-75">Obligations & Actions de la Direction :</span>
            <p className="text-justify">{activeVigilance.actionRequired}</p>
          </div>
        </div>
      </div>

      {/* TWO CORE COLUMNS matching the image layout */}
      <div className="space-y-6">
        <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest text-center">Mesures de Protection Obligatoires</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* COLUMN 1: ANTICIPATION */}
          <div className="bg-white p-6 rounded-[2.5rem] shadow-md border border-purple-100 space-y-4">
            <div className="flex items-center gap-2.5 text-purple-600 border-b border-purple-50 pb-3">
              <i className="fa-solid fa-list-check text-base"></i>
              <h4 className="font-black text-[10px] uppercase tracking-wider">1. Évaluation & Anticipation</h4>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <h5 className="font-black text-[10px] text-gray-800 uppercase leading-none">Mise à jour du DUERP</h5>
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                  L'établissement doit obligatoirement formaliser l'évaluation des risques liés à la chaleur intense dans son Document Unique (DUERP) et y associer un plan de prévention spécifique.
                </p>
              </div>

              <div className="space-y-1">
                <h5 className="font-black text-[10px] text-gray-800 uppercase leading-none">Adaptation de l’organisation</h5>
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                  Ajuster l'organisation des soins, aménager les horaires, moduler les cadences de travail et adapter les charges physiques ou techniques selon l’intensité des températures constatées.
                </p>
              </div>
            </div>
          </div>

          {/* COLUMN 2: PROTECTION */}
          <div className="bg-white p-6 rounded-[2.5rem] shadow-md border border-blue-100 space-y-4">
            <div className="flex items-center gap-2.5 text-blue-600 border-b border-blue-50 pb-3">
              <i className="fa-solid fa-shield-halved text-base"></i>
              <h4 className="font-black text-[10px] uppercase tracking-wider">2. Protection & Secours</h4>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <h5 className="font-black text-[10px] text-gray-800 uppercase leading-none">Accès permanent à l’eau</h5>
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                  L'employeur a l'obligation stricte de fournir de l'eau potable et fraîche en quantité suffisante à l'ensemble du personnel sur tous les lieux de travail.
                </p>
              </div>

              <div className="space-y-1">
                <h5 className="font-black text-[10px] text-gray-800 uppercase leading-none">Procédures d'urgence</h5>
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                  Définir des dispositifs d’alerte et des protocoles de secours rapides en cas de malaise, en particulier pour les agents isolés ou intervenant à domicile (SSIAD, HAD).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SPECIFIC POPULATIONS PROTECTION */}
      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-4">
        <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
          <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-users-viewfinder text-lg"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest block">Sécurité absolue</span>
            <h4 className="font-black text-xs uppercase text-gray-900 tracking-tight">Protection Impérative des Profils Vulnérables</h4>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100/50 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-800">
              <i className="fa-solid fa-child-reaching"></i>
              <span className="font-black text-[9px] uppercase tracking-wider">Jeunes travailleurs (-18 ans)</span>
            </div>
            <p className="text-[10px] text-rose-900 font-bold leading-relaxed text-justify">
              L'instruction rappelle l'interdiction stricte d'affecter les stagiaires, apprentis ou alternants de moins de 18 ans à des travaux les exposant à des températures extrêmes.
            </p>
          </div>

          <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100/50 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-800">
              <i className="fa-solid fa-baby-carriage"></i>
              <span className="font-black text-[9px] uppercase tracking-wider">Salariées & Agents Enceintes</span>
            </div>
            <p className="text-[10px] text-rose-900 font-bold leading-relaxed text-justify">
              Les employeurs doivent porter une attention prioritaire aux salariées enceintes. Elles peuvent demander une affectation temporaire sur un poste moins exposé à la chaleur.
            </p>
          </div>
        </div>
      </div>

      {/* RAPPEL DES DROITS ET CONSEQUENCES (FROM IMAGE TABLE) */}
      <div className="bg-white p-8 rounded-[3.5rem] shadow-lg border border-gray-100 space-y-4">
        <div className="flex items-center gap-3 border-b border-gray-50 pb-3">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-scale-balanced text-lg"></i>
          </div>
          <h4 className="font-black text-xs uppercase text-gray-900 tracking-tight">Tableau récapitulatif des droits & conséquences</h4>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-950 text-white text-[8px] font-black uppercase tracking-widest">
                <th className="p-3">Aspect</th>
                <th className="p-3">Règle réglementaire</th>
                <th className="p-3">Conséquences en cas de manquement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-[10px] font-bold text-gray-600 bg-gray-50/50">
              <tr>
                <td className="p-3 font-black text-gray-800 bg-white">Droit de retrait</td>
                <td className="p-3">Possible d’exercer si l’agent constate un danger grave et imminent pour sa santé (ex: absence d'eau fraîche, températures étouffantes, mesures insuffisantes).</td>
                <td className="p-3 rowspan-3 bg-red-50 text-red-700 font-black text-center align-middle" rowSpan={3}>
                  <i className="fa-solid fa-circle-exclamation text-base mb-1 block"></i>
                  Sanctions administratives, pénales et mises en demeure par les autorités
                </td>
              </tr>
              <tr>
                <td className="p-3 font-black text-gray-800 bg-white">Inspection du travail</td>
                <td className="p-3">Contrôles ciblés prioritaires en cas d’alerte rouge (notamment sanitaire et médico-social). Pouvoir de mise en demeure direct de l'employeur.</td>
              </tr>
              <tr>
                <td className="p-3 font-black text-gray-800 bg-white">Enquête accidents</td>
                <td className="p-3">Tout accident lié à la chaleur (rythme de travail, absence de pause fraîche) fait l’objet d’un contrôle minutieux des autorités sur l'employeur.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* CGT ENGAGEMENT & ACTIONS */}
      <div className="bg-[#1A1F25] p-10 rounded-[3.5rem] text-white shadow-2xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#E30613] rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-bullhorn text-lg"></i>
          </div>
          <h4 className="font-black text-lg uppercase italic">La CGT veille sur vous !</h4>
        </div>
        
        <div className="space-y-4 text-xs font-medium leading-relaxed opacity-80 text-justify">
          <p>
            Face à l'inertie de certaines directions à adapter les conditions de travail lors des pics de canicule (climatisation en panne, locaux sous combles intenables, refus de moduler les horaires de soins), la CGT CH de Béthune reste mobilisée !
          </p>
          <p>
            Nous exigeons pour chaque service exposé des mesures concrètes immédiates : distribution d'eau fraîche régulière, brumisateurs fonctionnels, installation de climatiseurs mobiles et aménagement systématique des tournées et horaires de travail !
          </p>
          <p className="pt-4 font-black italic text-red-400">
            Vous subissez des températures intenables sans aménagement ? L'accès à l'eau est insuffisant ? Contactez immédiatement vos délégués CGT ou déposez une alerte auprès du représentant CGT de votre site !
          </p>
        </div>
      </div>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">
          CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • PROTECTION & SÉCURITÉ AU TRAVAIL
        </p>
      </div>
    </div>
  );
};

export default CaniculeObligations;
