import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface CGOSProps {
  state: AppState;
}

const CGOS: React.FC<CGOSProps> = ({ state }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fadeIn pb-10 pt-2">
      {/* Sticky Header */}
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Qu'est-ce que le CGOS ?</h2>
        <div className="w-10"></div>
      </div>

      {/* Main Link Widget */}
      <div className="bg-gradient-to-br from-red-500 via-rose-600 to-red-700 p-6 rounded-[2.5rem] shadow-sm text-white space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white text-xl border border-white/10 shadow-sm shrink-0">
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </div>
          <div>
            <h3 className="font-black text-xs uppercase tracking-wider text-white">Espace Agent CGOS</h3>
            <p className="text-[9px] text-red-100 font-bold uppercase tracking-tight mt-0.5">Accès direct officiel</p>
          </div>
        </div>
        
        <p className="text-xs text-rose-50 leading-relaxed font-semibold">
          Connecte-toi à ton espace agent et actualise-toi chaque année (fondamental !!!) :
        </p>

        <a
          href="https://agent.cgos.info/agent/ctrl/loginAgent"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white text-red-600 hover:bg-rose-50 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all text-center"
        >
          <i className="fa-solid fa-user-check text-xs"></i> Connecte-toi et actualise-toi !
        </a>
      </div>

      {/* Introduction Card */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-circle-info"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Le CGOS en détails</h3>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed font-medium">
          Le CGOS (Comité de Gestion des Œuvres Sociales) est un outil de l'action sociale de la Fonction Publique Hospitalière (FPH). Cependant, son fonctionnement, son financement et sa gouvernance font l’objet de revendications fortes de la part de la CGT.
        </p>
      </div>

      {/* 1. Qu'est-ce que le CGOS ? & Paritaire */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
            <i className="fa-solid fa-building"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">1. Qu'est-ce que le CGOS ?</h3>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed font-semibold">
          Créé en 1960, le CGOS gère l'action sociale (vacances, culture, loisirs, aides financières, protection sociale complémentaire) pour les agents de la FPH. Il est financé par une contribution obligatoire des établissements hospitaliers publics, fixée à <span className="text-[#E30613] font-bold">1,5 % de la masse salariale brute</span> (hors corps médical) prélevé directement sur votre fiche de paie (40 euros en moyenne par agent).
        </p>

        <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-3">
          <h4 className="font-black text-sm text-gray-800 uppercase tracking-tight">Une gouvernance paritaire</h4>
          <p className="text-[11px] text-gray-600 leading-relaxed font-medium">
            Le CGOS est une association loi 1901 à gestion paritaire. Son conseil d'administration est composé à parts égales :
          </p>
          <ul className="list-disc pl-5 text-[11px] text-gray-600 space-y-1 font-semibold">
            <li>De représentants des salariés (désignés par les organisations syndicales représentatives, la CGT y est majoritaire).</li>
            <li>De représentants des employeurs (désignés par la FHF - Fédération Hospitalière de France).</li>
          </ul>
          <p className="text-[11px] text-gray-500 font-medium italic mt-2">
            La CGT siège activement pour défendre le quotidien des agents, mais elle dénonce fermement la logique actuelle de l'organisme et le désengagement des employeurs.
          </p>
        </div>
      </div>

      {/* Thèses: Salaire Socialisé vs Charité, Business Social */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-hand-holding-dollar"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">2. Analyse et Principes CGT</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100 space-y-3">
            <span className="text-[9px] font-black text-[#E30613] uppercase tracking-wider block">Le salaire socialisé contre la "charité"</span>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              Pour la CGT, inspirée par la logique de la Sécurité sociale de 1946 et des théories du salaire à la qualification, l'action sociale n'est pas un "cadeau" ou de la charité patronale.
            </p>
            <div className="pt-2 border-t border-red-100">
              <p className="text-[10px] text-gray-700 font-bold italic">
                Le principe CGT : Les sommes versées au CGOS (le 1,5 %) sont une part du salaire socialisé. C'est de l'argent produit par le travail des hospitalier.e.s qui doit leur revenir de droit, sous forme de prestations gérées collectivement.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-3">
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Le "Social Business" & prestataires privés</span>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              La CGT critique la dérive marchande du CGOS. Au fil des ans, l'organisme a externalisé une grande partie de ses prestations (billetterie, voyages, assurances) à des grands groupes privés ou des banques/assurances.
            </p>
            <div className="pt-2 border-t border-gray-200">
              <p className="text-[10px] text-gray-500 font-medium italic">
                Pour la CGT, l'argent des hospitaliers ne doit pas servir à engraisser des intermédiaires capitalistes, mais doit être injecté dans des structures publiques ou de l'économie sociale et solidaire (campings associatifs, tourisme social).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Piège PPR et demi-traitement */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Le piège du demi-traitement</h3>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed font-semibold">
          Le CGOS verse une prestation en cas de Congé Maladie Ordinaire (CMO) pour compenser la perte de salaire lors du passage à demi-traitement (après 90 jours).
        </p>

        <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-2">
          <p className="text-[11px] text-gray-600 font-medium">
            <span className="font-black text-amber-700 uppercase tracking-wider block text-[9px] mb-1">L'avis de la CGT :</span>
            Si cette aide (comme la Prestation Solidarité Retraite - PPR) est indispensable pour éviter la misère des agents malades, la CGT rappelle qu'elle ne doit pas servir d'excuse à l'employeur.
          </p>
          <p className="text-[11px] text-gray-600 font-bold border-t border-amber-100/50 pt-2">
            <span className="font-black text-amber-700 uppercase tracking-wider block text-[9px] mb-1">La revendication :</span>
            L'arrêt du passage à demi-traitement. La CGT exige le maintien du salaire à 100 % par l'employeur en cas de maladie, sans avoir à dépendre d'une aide sociale ou d'une mutuelle complémentaire.
          </p>
        </div>
      </div>

      {/* 3. Les grandes revendications de la CGT pour le CGOS */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4 overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-list-check"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">3. Les grandes revendications CGT</h3>
        </div>

        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-left border-collapse border border-gray-100 min-w-[500px]">
            <thead>
              <tr className="bg-gray-50 text-[9px] font-black uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="p-3">Axe de revendication</th>
                <th className="p-3">Situation actuelle</th>
                <th className="p-3 text-[#E30613]">Objectif CGT</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">Financement</td>
                <td className="p-3 text-gray-500 font-medium">1,5 % de la masse salariale brute.</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Augmentation de la contribution patronale à 2 % minimum pour faire face à la baisse du pouvoir d'achat.</td>
              </tr>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">Prestations</td>
                <td className="p-3 text-gray-500 font-medium">Soumises au quotient familial, allocations parfois dérisoires.</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Indexation des aides sur le coût de la vie et revalorisation massive des aides d'urgence.</td>
              </tr>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">Gouvernance</td>
                <td className="p-3 text-gray-500 font-medium">Cogestion avec la FHF (qui bloque souvent les avancées).</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Gestion exclusive par les travailleurs, sur le modèle de la Sécurité sociale d'origine.</td>
              </tr>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">Équité</td>
                <td className="p-3 text-gray-500 font-medium">Inégalités d'accès selon les régions et la précarité des agents (contractuels).</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Garantie des mêmes droits pour tous les agents, titulaires comme contractuels, dès le premier jour de contrat.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* En résumé */}
      <div className="bg-[#E30613] p-6 rounded-[2.5rem] text-white shadow-lg space-y-2">
        <h4 className="font-black text-xs uppercase tracking-widest text-white">En résumé</h4>
        <p className="text-[11px] text-red-50 font-semibold leading-relaxed">
          Pour la CGT, le CGOS doit cesser d'être un distributeur de "chèques vacances" géré comme une entreprise. Il doit redevenir un outil de reconquête démocratique où les hospitaliers décident souverainement de l'utilisation de leur salaire socialisé, tout en exigeant que la protection fondamentale de la santé et du salaire reste à la charge exclusive de l'employeur public.
        </p>
      </div>
    </div>
  );
};

export default CGOS;
