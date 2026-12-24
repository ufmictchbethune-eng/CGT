import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface ANFHProps {
  state: AppState;
}

const ANFH: React.FC<ANFHProps> = ({ state }) => {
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
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Qu'est-ce que l'ANFH ?</h2>
        <div className="w-10"></div>
      </div>

      {/* Main Link Widget / Action card */}
      <div className="bg-gradient-to-br from-red-500 via-rose-600 to-red-700 p-6 rounded-[2.5rem] shadow-sm text-white space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white text-xl border border-white/10 shadow-sm shrink-0">
            <i className="fa-solid fa-graduation-cap"></i>
          </div>
          <div>
            <h3 className="font-black text-xs uppercase tracking-wider text-white">Refus de formation au CHU ?</h3>
            <p className="text-[9px] text-red-100 font-bold uppercase tracking-tight mt-0.5">Fais appel à l'ANFH</p>
          </div>
        </div>
        
        <p className="text-xs text-rose-50 leading-relaxed font-semibold">
          Si une formation t'est refusée par le CHU, tu peux la demander directement à l'ANFH ! Une commission s'y réunit régulièrement où siègent tes représentants CGT (La CGT y est majoritaire également).
        </p>

        <a
          href="https://www.anfh.fr/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white text-red-600 hover:bg-rose-50 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all text-center"
        >
          <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i> Accéder au site officiel ANFH
        </a>
      </div>

      {/* Introduction Card */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-circle-info"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">L'ANFH en quelques mots</h3>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed font-medium">
          L'ANFH (Association Nationale pour la Formation permanente du personnel Hospitalier) est l'organisme collecteur paritaire agréé (OPCA) de la fonction publique hospitalière. Il gère les fonds dédiés à la formation des agents (hors corps médical).
        </p>
        <p className="text-xs text-gray-600 leading-relaxed font-semibold italic">
          Tout comme pour le CGOS, la CGT y siège activement pour défendre l'accès des agents aux savoirs, mais porte un regard très critique sur l'évolution de ses missions.
        </p>
      </div>

      {/* 1. Qu'est-ce que l'ANFH ? */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
            <i className="fa-solid fa-book-open"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">1. Qu'est-ce que l'ANFH ?</h3>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed font-semibold">
          Créée en 1974, l’ANFH collecte et gère les contributions financières obligatoires versées par les établissements hospitaliers publics pour la formation de leurs agents. Ces cotisations prélevées sur ton salaire tous les mois représentent :
        </p>

        <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100 text-[#E30613] font-black text-center text-sm uppercase tracking-wider">
          2,1 % de la masse salariale brute pour la formation continue
        </div>

        <p className="text-xs text-gray-500 font-medium">
          Auxquels s'ajoutent les fonds pour le Compte Personnel de Formation (CPF) et les congés de formation.
        </p>

        <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-3">
          <h4 className="font-black text-sm text-gray-800 uppercase tracking-tight font-sans">Une association loi 1901 paritaire</h4>
          <p className="text-[11px] text-gray-600 leading-relaxed font-medium">
            L'ANFH est une association loi 1901 à gestion paritaire (à parts égales entre les syndicats de salariés, dont la CGT, et les représentants des employeurs de la FHF).
          </p>
          <p className="text-[11px] text-gray-600 font-bold italic">
            Concrètement, si une formation t'est refusée par le CHU, tu pourras la demander directement à l'ANFH. Une commission se réunit où la CGT dispose d'élus actifs pour défendre ton dossier ! (La CGT est également majoritaire à l'ANFH).
          </p>
        </div>
      </div>

      {/* 2. L'analyse et la position de la CGT */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-hand-holding-hand"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">2. L'analyse et la position de la CGT</h3>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed font-semibold">
          Pour la CGT, la formation professionnelle n’est pas une variable d’ajustement ni un outil d'adaptation managériale : c’est un droit fondamental à la qualification.
        </p>

        <div className="space-y-4 pt-2">
          {/* Point 1 */}
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <span className="text-[9px] font-black text-red-600 uppercase tracking-wider block">Le droit à la qualification contre "l'employabilité" flexible</span>
            <div className="text-[11px] text-gray-600 space-y-2 leading-relaxed">
              <p>La CGT oppose deux visions de la formation :</p>
              <ul className="list-disc pl-4 space-y-1">
                <li><span className="font-bold text-gray-800">La vision managériale (FHF / Ministère) :</span> Former l'agent uniquement pour qu'il s'adapte à son poste de travail immédiat, à la restructuration de son service ou à de nouveaux logiciels. C'est la logique des "compétences" jetables.</li>
                <li><span className="font-bold text-[#E30613]">La vision CGT (Inspirée du salaire à la qualification) :</span> La formation doit élever la qualification globale de l'agent. Elle doit lui permettre d'évoluer, de changer de métier dans la fonction publique et d'obtenir des diplômes reconnus nationalement qui valident une augmentation de son grade et de son salaire.</li>
              </ul>
            </div>
          </div>

          {/* Point 2 */}
          <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100/50 space-y-2">
            <span className="text-[9px] font-black text-amber-700 uppercase tracking-wider block">Le scandale des fonds non consommés et de l'austérité</span>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              Le principal point de friction de la CGT à l'ANFH est le manque de personnel dans les services.
            </p>
            <p className="text-[11px] text-gray-600 leading-relaxed font-medium">
              <span className="font-bold">Le paradoxe hospitalier :</span> L'ANFH dispose de budgets pour financer des formations, mais sur le terrain, les cadres refusent les départs en formation des agents parce qu'il n'y a personne pour les remplacer auprès des patients.
            </p>
            <p className="text-[11px] text-amber-900 font-bold italic border-t border-amber-200/50 pt-2">
              La CGT dénonce ce cercle vicieux : les fonds de formation retournent parfois dans les caisses de l'ANFH (fonds non consommés) pendant que les agents s'épuisent sans pouvoir évoluer professionnellement.
            </p>
          </div>

          {/* Point 3 */}
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">La marchandisation de la formation</span>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              La CGT pointe du doigt l'explosion des organismes de formation privés lucratifs qui gravitent autour de l'ANFH.
            </p>
            <p className="text-[11px] text-gray-500 font-medium italic">
              Le syndicat exige que l'argent de la formation publique hospitalière soit prioritairement fléché vers les structures publiques (Universités, IFSI publics, écoles du service public) plutôt que d'alimenter le marché de la formation privée et du "coaching" managérial.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Les grandes revendications de la CGT pour l'ANFH */}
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
                <td className="p-3 font-black text-gray-700">Le remplacement des agents</td>
                <td className="p-3 text-gray-500 font-medium">Formations souvent refusées pour "nécessité de service".</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Création de postes dédiés au remplacement ("brigades de remplacement") pour que chaque départ en formation soit compensé à 100 %.</td>
              </tr>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">Le financement</td>
                <td className="p-3 text-gray-500 font-medium">Enveloppes budgétaires limitées, arbitrages drastiques.</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Augmentation de la cotisation des employeurs au-delà des 2,1 % pour couvrir l'ensemble des demandes de promotions professionnelles.</td>
              </tr>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">La nature des formations</td>
                <td className="p-3 text-gray-500 font-medium">Priorité aux formations obligatoires de l'employeur (sécurité, hygiène, protocoles internes).</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Priorité aux formations qualifiantes et diplômantes choisies librement par l'agent pour son évolution de carrière.</td>
              </tr>
              <tr className="border-b border-gray-50 text-[10px]">
                <td className="p-3 font-black text-gray-700">La promotion professionnelle</td>
                <td className="p-3 text-gray-500 font-medium">Listes d'attente interminables pour devenir IDE, AS, ou changer de filière.</td>
                <td className="p-3 text-red-700 font-bold bg-red-50/20">Droit automatique au financement dès la réussite d'un concours ou d'une sélection d'entrée en école.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* En résumé */}
      <div className="bg-[#E30613] p-6 rounded-[2.5rem] text-white shadow-lg space-y-2">
        <h4 className="font-black text-xs uppercase tracking-widest text-white">En résumé</h4>
        <p className="text-[11px] text-red-50 font-semibold leading-relaxed">
          Pour la CGT, l'ANFH ne doit pas être la chambre d'enregistrement des besoins d'adaptation à court terme des directions d'hôpitaux. Elle doit être l'outil financier qui garantit l'émancipation des travailleurs par le savoir, la reconnaissance de leur qualification, et le droit de progresser tout au long de leur carrière au sein d'un service public hospitalier renforcé en effectifs.
        </p>
      </div>
    </div>
  );
};

export default ANFH;
