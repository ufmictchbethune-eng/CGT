import React from 'react';
import { useNavigate } from 'react-router-dom';

import { AppState } from '../types.ts';

interface DroitsCongesProps {
  state: AppState;
}

const DroitsConges: React.FC<DroitsCongesProps> = ({ state }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Guide des Droits 2026</h2>
        <div className="w-10"></div>
      </div>

      {/* SECTION CONGÉS ANNUELS */}
      <section className="bg-white p-6 rounded-[2.5rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
            <i className="fa-solid fa-umbrella-beach"></i>
          </div>
          <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest">Congés Annuels (CA)</h3>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-green-50 p-5 rounded-3xl border border-green-100">
            <h4 className="text-[10px] font-black text-green-700 uppercase mb-2 tracking-widest">Base Réglementaire</h4>
            <p className="text-xs font-bold text-gray-700 leading-relaxed">
              Le droit de base est de <span className="text-green-700">25 jours</span> par an (5 fois l'obligation hebdomadaire).
            </p>
          </div>

          <div className="bg-emerald-50 p-5 rounded-3xl border border-emerald-100">
            <h4 className="text-[10px] font-black text-emerald-700 uppercase mb-2 tracking-widest">Bonus de Fractionnement (Hors-Saison)</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-black text-emerald-600 shadow-sm">+1j</div>
                <p className="text-[10px] font-bold text-gray-600">Si 3 à 5 jours pris hors période (mai-octobre).</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-black text-emerald-600 shadow-sm">+2j</div>
                <p className="text-[10px] font-bold text-gray-600">Si 6 jours ou plus pris hors période.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
            <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Jours d'Ancienneté</h4>
            <p className="text-[10px] font-bold text-gray-600 leading-relaxed">
              Des jours supplémentaires peuvent s'ajouter selon votre ancienneté au {state.config.institutionName || 'CHU'} (vérifiez vos droits spécifiques sur votre fiche de paie).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION OAT */}
      <section className="bg-white p-6 rounded-[2.5rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-scale-balanced"></i>
          </div>
          <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest">Calcul de l'OAT</h3>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-bold text-gray-600 leading-relaxed italic px-2">
            L'Obligation Annuelle de Travail (OAT) est le temps que vous devez réellement à l'hôpital après déduction de vos repos.
          </p>

          <div className="bg-red-50 p-6 rounded-[2rem] border border-red-100 relative overflow-hidden">
             <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-center border-b border-red-200 pb-2">
                   <span className="text-[10px] font-black uppercase text-red-700">Base Légale</span>
                   <span className="font-black text-gray-800">1607 h</span>
                </div>
                <div className="flex justify-between items-center border-b border-red-200 pb-2">
                   <span className="text-[10px] font-black uppercase text-red-700">Moins Jours Fériés (moyenne)</span>
                   <span className="font-black text-gray-800">- 56 h</span>
                </div>
                <div className="flex justify-between items-center bg-white/50 p-3 rounded-xl border border-red-200">
                   <span className="text-[10px] font-black uppercase text-red-900">Cible standard (Jour)</span>
                   <span className="text-xl font-black text-red-600">1596 h</span>
                </div>
             </div>
             <i className="fa-solid fa-calculator absolute -right-4 -bottom-4 text-7xl opacity-5"></i>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <h5 className="text-[9px] font-black text-blue-700 uppercase mb-1">Régime de Nuit</h5>
                <p className="text-[10px] font-bold text-gray-700">L'OAT est réduite à environ <span className="text-blue-700">1469 h</span> pour compenser la pénibilité.</p>
             </div>
             <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                <h5 className="text-[9px] font-black text-orange-700 uppercase mb-1">Dimanches/Fériés</h5>
                <p className="text-[10px] font-bold text-gray-700">Plus vous travaillez de dimanches, plus votre OAT baisse (Repos variables).</p>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION RTT */}
      <section className="bg-white p-6 rounded-[2.5rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
            <i className="fa-solid fa-clock-rotate-left"></i>
          </div>
          <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest">RTT (Réduction du Temps de Travail)</h3>
        </div>

        <div className="bg-purple-50 p-5 rounded-3xl border border-purple-100">
           <p className="text-xs font-bold text-gray-700 leading-relaxed mb-4">
             Les RTT sont générés si votre temps de travail hebdomadaire dépasse 35h.
           </p>
           <ul className="space-y-3">
              <li className="flex gap-3 text-[10px] font-bold text-gray-600">
                 <i className="fa-solid fa-check text-purple-500 mt-1"></i>
                 <span>En 7h42 (38h30/sem), vous générez <span className="text-purple-700 font-black">19 RTT</span> par an.</span>
              </li>
              <li className="flex gap-3 text-[10px] font-bold text-gray-600">
                 <i className="fa-solid fa-check text-purple-500 mt-1"></i>
                 <span>En 9h ou 12h, le calcul est proratisé selon votre cycle.</span>
              </li>
           </ul>
        </div>
      </section>

      {/* RAPPEL CGT */}
      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white shadow-xl shadow-red-100 space-y-4">
        <div className="flex items-center gap-3">
           <i className="fa-solid fa-triangle-exclamation text-xl animate-pulse"></i>
           <h4 className="font-black text-sm uppercase tracking-tight">Le conseil de la CGT</h4>
        </div>
        <p className="text-xs opacity-90 leading-relaxed font-medium italic">
          "Un repos non pris est un droit perdu. Ne vous laissez pas imposer des reports systématiques de vos CA en fin d'année. L'administration doit planifier vos congés pour garantir votre santé au travail."
        </p>
        <div className="pt-2">
           <a 
             href={`mailto:${state.config.contactEmail || 'cgt.chbethune@gmail.com'}`} 
             className="inline-flex items-center gap-2 bg-white text-[#E30613] px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest"
           >
             Besoin d'un délégué ? <i className="fa-solid fa-envelope"></i>
           </a>
        </div>
      </div>

      <div className="text-center py-4">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • GUIDE PRATIQUE 2026</p>
      </div>
    </div>
  );
};

export default DroitsConges;