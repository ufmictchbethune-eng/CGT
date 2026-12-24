
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { AppState } from '../types.ts';

const MaladieLossCalculator: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const POINT_VALUE = 4.92278;

  const [indice, setIndice] = useState<string>('');
  const [quotite, setQuotite] = useState<string>('100');
  const [jours, setJours] = useState<string>('');

  const stats = useMemo(() => {
    const im = parseFloat(indice) || 0;
    const q = parseFloat(quotite) || 100;
    const nbJours = parseInt(jours) || 0;
    
    // Votre traitement indiciaire brut = Indice majoré x 4,92278 euros x Quotité
    const tiFull = im * POINT_VALUE;
    const ti = tiFull * (q / 100);
    
    // Jour de carence = traitement indiciaire divisé par 30
    const carenceUnitaire = ti / 30;
    
    // Perte 10% sur les jours supplémentaires (hors carence)
    const perte10PctParJour = carenceUnitaire * 0.1;
    
    let perteTotaleBayrou = 0;
    let perteSeuleCarence = 0;

    if (nbJours > 0) {
      perteSeuleCarence = carenceUnitaire;
      // Perte Bayrou = 1 jour carence + 10% de baisse sur les jours supplémentaires
      perteTotaleBayrou = carenceUnitaire + (perte10PctParJour * Math.max(0, nbJours - 1));
    }

    const salaireApresBayrou = ti - perteTotaleBayrou;
    const salaireApresCarenceSeule = ti - perteSeuleCarence;

    return {
      ti,
      carenceUnitaire,
      perte10PctParJour,
      perteTotaleBayrou,
      perteSeuleCarence,
      salaireApresBayrou,
      salaireApresCarenceSeule,
      perteJournaliereLongue: perte10PctParJour
    };
  }, [indice, quotite, jours]);

  const fmtEur = (val: number) => val.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Calculateur -10% Maladie FPH</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6 text-center">
        <p className="text-sm font-black text-[#E30613] leading-tight px-4 uppercase italic">
           "Les gouvernements nous rendent malades avec leurs budgets et nous piquent du salaire quand on est malade, révoltons-nous !"
        </p>
        <div className="space-y-2">
           <h1 className="text-xl font-black text-gray-900 leading-tight uppercase">Simulateur de perte de salaire</h1>
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ceci est un simulateur indicatif sur un mois</p>
        </div>
        <p className="text-[11px] font-medium text-gray-500 leading-relaxed italic px-4 border-t border-gray-50 pt-4">
           Il suffit de renseigner les cases <span className="text-[#E30613] font-black underline">en rouge</span> et de calculer...
        </p>
      </div>

      {/* Link to Sick Leave Rights & Reform Guide */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 border border-purple-100 p-6 rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex gap-3 items-center">
          <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-sm">
            <i className="fa-solid fa-hospital-user animate-pulse"></i>
          </div>
          <div className="space-y-0.5 text-left">
            <span className="text-[9px] font-black text-purple-600 uppercase tracking-wider block">Mes droits face à l'arrêt maladie</span>
            <span className="text-[10px] font-bold text-gray-600">Découvrez l'évolution de vos droits (100% ou 50%) mois par mois.</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/reforme-maladie')}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-md shrink-0"
        >
          Consulter le guide
        </button>
      </div>

      {/* FORMULAIRE Saisie */}
      <div className="bg-white p-8 rounded-[3.5rem] shadow-xl border border-gray-100 space-y-8">
        <div className="space-y-1 text-center">
           <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Valeur du point d'indice</span>
           <div className="text-lg font-black text-gray-900">{POINT_VALUE} €</div>
        </div>

        <div className="space-y-6">
           <div className="space-y-2 group">
              <label className="text-[11px] font-black text-gray-500 uppercase ml-4 tracking-widest group-focus-within:text-[#E30613] transition-colors">Indice majoré :</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={indice} 
                  onChange={e => setIndice(e.target.value)}
                  placeholder="Ex: 430"
                  className="w-full bg-white border-4 border-[#E30613] p-6 rounded-[2.5rem] text-2xl font-black outline-none focus:ring-8 focus:ring-red-50 text-center transition-all shadow-inner" 
                />
                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-300 font-black">IM</span>
              </div>
           </div>

           <div className="space-y-2 group">
              <label className="text-[11px] font-black text-gray-500 uppercase ml-4 tracking-widest group-focus-within:text-[#E30613] transition-colors">Quotité de temps de travail (%) :</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={quotite} 
                  onChange={e => setQuotite(e.target.value)}
                  placeholder="100"
                  className="w-full bg-white border-4 border-[#E30613] p-6 rounded-[2.5rem] text-2xl font-black outline-none focus:ring-8 focus:ring-red-50 text-center transition-all shadow-inner" 
                />
                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-300 font-black">%</span>
              </div>
           </div>

           <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex justify-between items-center">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ton traitement indiciaire brut :</span>
              <span className="text-sm font-black text-gray-800">{fmtEur(stats.ti)}</span>
           </div>

           <div className="space-y-2 group">
              <label className="text-[11px] font-black text-gray-500 uppercase ml-4 tracking-widest group-focus-within:text-[#E30613] transition-colors">Nombre de jours d'arrêt de maladie :</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={jours} 
                  onChange={e => setJours(e.target.value)}
                  placeholder="Ex: 5"
                  className="w-full bg-white border-4 border-[#E30613] p-6 rounded-[2.5rem] text-2xl font-black outline-none focus:ring-8 focus:ring-red-50 text-center transition-all shadow-inner" 
                />
                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-300 font-black">JRS</span>
              </div>
           </div>
        </div>
      </div>

      {/* RESULTATS BUDGET BUDGET BAYROU */}
      <div className="space-y-6">
        <div className="bg-[#1A1F25] p-8 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
           <div className="relative z-10 space-y-6">
              <div className="flex flex-col items-center text-center gap-1">
                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-red-400">Perte après le budget "Bayrou"</span>
                 <p className="text-[8px] opacity-40 uppercase font-bold">(1 jour de carence + 10% de baisse sur jours suppl.)</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                    <span className="text-[8px] font-black uppercase text-gray-500 block mb-1">Jour de carence</span>
                    <span className="text-sm font-black">{fmtEur(stats.carenceUnitaire)}</span>
                 </div>
                 <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                    <span className="text-[8px] font-black uppercase text-gray-500 block mb-1">Total Perte brute</span>
                    <span className="text-sm font-black text-red-400">-{fmtEur(stats.perteTotaleBayrou)}</span>
                 </div>
              </div>

              <div className="bg-white p-6 rounded-[2.5rem] text-center border-b-4 border-gray-400 shadow-lg">
                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1 leading-none">Salaire mensuel brut après arrêt de maladie</span>
                 <div className="text-3xl font-black text-gray-900">{fmtEur(stats.salaireApresBayrou)}</div>
              </div>
           </div>
           <i className="fa-solid fa-calculator absolute -right-6 -bottom-6 text-9xl opacity-5"></i>
        </div>

        {/* COMPARATIF ANCIEN REGIME */}
        <div className="bg-gray-100 p-8 rounded-[3.5rem] border border-gray-200 space-y-6">
           <div className="flex flex-col items-center text-center gap-1">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Perte "Avant Bayrou"</span>
              <p className="text-[8px] text-gray-400 uppercase font-bold">(avec un seul jour de carence uniquement)</p>
           </div>
           
           <div className="flex justify-between items-center px-4">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Perte en salaire brut :</span>
              <span className="text-xs font-black text-gray-600">{fmtEur(stats.perteSeuleCarence)}</span>
           </div>

           <div className="bg-white p-6 rounded-3xl text-center border border-gray-200 shadow-sm opacity-60">
              <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Salaire mensuel brut (Ancien régime)</span>
              <div className="text-xl font-black text-gray-500">{fmtEur(stats.salaireApresCarenceSeule)}</div>
           </div>
        </div>
      </div>

      {/* NOTE LONG DUREE */}
      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-4">
        <div className="flex items-center gap-4 text-orange-600">
           <i className="fa-solid fa-clock-rotate-left text-xl"></i>
           <h3 className="font-black text-xs uppercase tracking-tight">Pour les arrêts de longue durée</h3>
        </div>
        <p className="text-[11px] font-bold text-gray-600 leading-relaxed text-justify">
           Pour tout arrêt supérieur à 30 jours vous perdrez <span className="text-orange-600 font-black">{fmtEur(stats.perteJournaliereLongue)}</span> par jour d'arrêt supplémentaire.
        </p>
      </div>

      {/* RAPPEL SYNDICAL */}
      <div className="bg-red-50 p-10 rounded-[3.5rem] border-2 border-[#E30613] space-y-6 text-center shadow-xl">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-[#E30613] shadow-md">
           <i className="fa-solid fa-triangle-exclamation text-2xl animate-pulse"></i>
        </div>
        <h4 className="text-xs font-black text-red-900 uppercase tracking-widest">C'est le moment d'être vigilant !</h4>
        <p className="text-[11px] font-black text-red-700 leading-relaxed italic uppercase">
           "D'où m'importance de déclarer un accident de travail ou une maladie professionnelle si votre pathologie est liée au travail !"
        </p>
      </div>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • VEILLE POUVOIR D'ACHAT 2026</p>
      </div>
    </div>
  );
};

export default MaladieLossCalculator;
