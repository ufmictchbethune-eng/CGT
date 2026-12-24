import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

const PriseEnChargeMutuelle: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      {/* Header section identical to other pages */}
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between -mx-4 px-8 mb-4">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">
          Prise en Charge Mutuelle
        </h2>
        <div className="w-10"></div>
      </div>

      {/* Main card */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        {/* Banner with a nice design gradient */}
        <div className="bg-gradient-to-br from-red-600 to-red-800 p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <h1 className="text-xl font-black uppercase tracking-tight leading-tight">
              Complémentaire Santé & Prévoyance
            </h1>
            <p className="text-[10px] uppercase font-bold tracking-widest opacity-80 mt-1">
              Dans la Fonction Publique Hospitalière (FPH)
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold">
              <i className="fa-solid fa-bullhorn"></i>
              <span>Position & Mobilisation CGT</span>
            </div>
          </div>
        </div>

        {/* Content: CGT Position */}
        <div className="p-6 space-y-6 animate-fadeIn">
          
          {/* Header tract highlight */}
          <div className="p-5 bg-red-50 rounded-2xl border border-red-100 text-red-900 space-y-3">
            <div className="flex items-center gap-2 text-red-600">
              <i className="fa-solid fa-hand-fist text-lg"></i>
              <h3 className="font-black text-xs uppercase tracking-wider">Tract Fédéral - 1er Juin 2026</h3>
            </div>
            <h4 className="font-extrabold text-xs text-gray-900">
              "PSC dans la FPH : le ministère se dévoile, il n’y a rien à négocier !"
            </h4>
            <p className="text-xs font-bold leading-relaxed text-gray-700">
              Après des mois d’un silence méprisant, les cabinets des ministères de la Santé et du Budget ont fini par lever le voile le <span className="font-extrabold text-[#E30613]">29 mai 2026</span> sur leurs réelles intentions : imposer un accord au rabais (low-cost), tout en détruisant les acquis existants.
            </p>
          </div>

          {/* Core Criticisms */}
          <div className="space-y-3">
            <h3 className="font-black text-[10px] uppercase tracking-wider text-gray-800 border-b pb-2">
              Les reculades et pièges du ministère dénoncés par la CGT :
            </h3>
            
            <div className="grid gap-3">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <div className="flex items-center gap-2 text-[#E30613] font-black text-[10px] uppercase">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  <span>Une mutuelle obligatoire au rabais</span>
                </div>
                <p className="text-xs text-gray-600 font-bold leading-relaxed">
                  Mise en place d'une mutuelle obligatoire <span className="font-extrabold text-gray-900">low-cost</span> repoussée au <span className="font-extrabold text-gray-900">1er septembre 2027</span>, voire 2028.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <div className="flex items-center gap-2 text-[#E30613] font-black text-[10px] uppercase">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  <span>Une participation employeur ridicule</span>
                </div>
                <p className="text-xs text-gray-600 font-bold leading-relaxed">
                  Dans l'attente du contrat obligatoire, une simple participation de <span className="font-extrabold text-red-600">15 euros par mois</span> à compter du 1er janvier 2027 pour les agents ayant déjà une mutuelle individuelle. Un montant ridiculement bas !
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <div className="flex items-center gap-2 text-[#E30613] font-black text-[10px] uppercase">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  <span>Enveloppe budgétaire dérisoire</span>
                </div>
                <p className="text-xs text-gray-600 font-bold leading-relaxed">
                  Le budget alloué par l'État est situé <span className="font-extrabold text-gray-900">en dessous de la borne basse</span> présentée lors des négociations initiales.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <div className="flex items-center gap-2 text-[#E30613] font-black text-[10px] uppercase">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  <span>Aucune avancée sur les acquis</span>
                </div>
                <p className="text-xs text-gray-600 font-bold leading-relaxed">
                  Pas d'extension des <span className="font-extrabold text-gray-900">soins gratuits</span> pour les agents, aucune sanctuarisation du <span className="font-extrabold text-gray-900">CGOS</span> ni marges de manœuvre locales de négociation.
                </p>
              </div>
            </div>
          </div>

          {/* CGT Demands */}
          <div className="p-5 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2rem] text-white space-y-4">
            <h3 className="font-black text-[11px] uppercase tracking-widest text-[#E30613] flex items-center gap-2">
              <i className="fa-solid fa-star"></i> Les revendications de la CGT :
            </h3>
            
            <ul className="space-y-3 text-xs font-bold">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                  1
                </div>
                <span>
                  <span className="text-red-400 font-extrabold">100 % Sécurité Sociale</span> : Prise en charge intégrale des soins par le régime général public de la Sécurité Sociale.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                  2
                </div>
                <span>
                  <span className="text-red-400 font-extrabold">Extension des Soins Gratuits</span> : Application réelle et sanctuarisation des articles <span className="font-extrabold">L. 722-1 et L. 722-3</span> du Code Général de la Fonction Publique pour tous les agents hospitaliers.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                  3
                </div>
                <span>
                  <span className="text-red-400 font-extrabold">Sauvegarde du CGOS</span> : Préservation stricte du Comité de Gestion des Œuvres Sociales contre tout démantèlement ou détournement de budget.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                  4
                </div>
                <span>
                  <span className="text-red-400 font-extrabold">Protection adaptée aux métiers</span> : Une PSC de haut niveau intégrant réellement la <span className="font-extrabold">pénibilité</span> et les spécificités des carrières hospitalières.
                </span>
              </li>
            </ul>
          </div>

          {/* Action point */}
          <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex flex-col items-center text-center space-y-3">
            <p className="text-xs text-gray-700 font-black leading-relaxed">
              Le gouvernement impose son cadre sans négociation. Pour défendre nos droits et contrecarrer les accords délétères, mobilisons-nous avec la CGT.
            </p>
            <button 
              onClick={() => navigate('/contacts')} 
              className="w-full bg-[#E30613] text-white py-3 px-6 rounded-xl font-black uppercase text-[10px] tracking-wider hover:bg-red-700 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-users"></i>
              Contacter un délégué CGT
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PriseEnChargeMutuelle;
