import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState, PrimeSettings } from '../types.ts';

interface PrimeCalculatorProps {
  state: AppState;
  settings: PrimeSettings;
}

const PrimeCalculator: React.FC<PrimeCalculatorProps> = ({ state, settings }) => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    indice: '',
    note2020: '',
    absences: '',
    quotite: '100',
    acompte: ''
  });

  const [showDetails, setShowDetails] = useState(false);

  const results = useMemo(() => {
    const indice = parseFloat(inputs.indice) || 0;
    const note2020 = parseFloat(inputs.note2020) || 0;
    const absences = Math.max(0, parseInt(inputs.absences) || 0);
    const quotitePct = Math.min(100, Math.max(0, parseInt(inputs.quotite) || 0));
    const quotite = quotitePct / 100;
    const acompte = parseFloat(inputs.acompte) || 0;

    const noteFinale = note2020 + settings.ajoutNote;
    const points = (indice * noteFinale) / 10;
    const prorataJours = Math.max(0, Math.min(settings.joursTotal, settings.joursTotal - absences));
    const pointsPror = (points * prorataJours) / settings.joursTotal;

    const primeBruteTotale = (pointsPror * settings.valeurPoint) * quotite;
    const primeBruteFevrier = Math.max(0, primeBruteTotale - acompte);

    const tauxTotal = settings.tauxCrds + settings.tauxCsgDed + settings.tauxCsgNonDed;
    const retraitsTot = primeBruteTotale * tauxTotal;
    const primeNetteTot = primeBruteTotale - retraitsTot;

    return {
      indice,
      noteFinale,
      absences,
      quotitePct,
      points,
      prorataJours,
      pointsPror,
      primeBruteTotale,
      primeBruteFevrier,
      retraitsTot,
      primeNetteTot,
      tauxTotal
    };
  }, [inputs, settings]);

  const fmtEur = (val: number) => val.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Calculateur Prime</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100 text-green-600">
          <i className="fa-solid fa-file-invoice text-3xl"></i>
        </div>
        <h2 className="text-xl font-black text-gray-900 mb-1 uppercase tracking-tight">{settings.labelAnnee}</h2>
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Calcul réel réglementaire CGT</p>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Ton INDICE MAJORÉ (voir FICHE PAIE de Janvier 2026)</label>
            <input 
              type="number" 
              value={inputs.indice} 
              onChange={e => setInputs({...inputs, indice: e.target.value})}
              placeholder="Ex: 430"
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" 
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Note 2020</label>
              <button 
                type="button"
                onClick={() => alert("demande à ton cadre si tu ne connais pas ta note de 2020")}
                className="w-4 h-4 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center text-[8px] hover:bg-[#E30613] hover:text-white transition-colors border border-gray-200"
              >
                <i className="fa-solid fa-question"></i>
              </button>
            </div>
            <input 
              type="number" 
              step="0.01"
              value={inputs.note2020} 
              onChange={e => setInputs({...inputs, note2020: e.target.value})}
              placeholder="Ex: 19.50"
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" 
            />
            <p className="text-[8px] text-gray-400 ml-2 italic leading-tight">Si vous êtes stagiairisé au CHU en 2022 ou en 2023 tapez 14,22 en 2024 13,83 en 2025 pas de simulation possible du fait de la proratisation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Jours d'absence (hors AT/MP)</label>
            <input 
              type="number" 
              value={inputs.absences} 
              onChange={e => setInputs({...inputs, absences: e.target.value})}
              placeholder="Ex: 0"
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Quotité de temps (%)</label>
            <input 
              type="number" 
              value={inputs.quotite} 
              onChange={e => setInputs({...inputs, quotite: e.target.value})}
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Acompte brut reçu en novembre</label>
          <input 
            type="number" 
            step="0.01"
            value={inputs.acompte} 
            onChange={e => setInputs({...inputs, acompte: e.target.value})}
            placeholder="Ex: 450.00"
            className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" 
          />
        </div>
      </div>

      {/* RÉSULTATS PRINCIPAUX */}
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Prime brute (hors acompte)</div>
          <div className="text-4xl font-black text-gray-900">{fmtEur(results.primeBruteFevrier)}</div>
          <div className="text-[9px] font-bold text-[#E30613] mt-2 uppercase">Ligne de votre paie de février</div>
          <div className="text-[8px] font-bold text-gray-400 mt-1 uppercase italic">sans les abattements sur les primes</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 p-5 rounded-[2.5rem] border border-blue-100 flex flex-col items-center text-center">
            <div className="text-[9px] font-black text-blue-600 uppercase mb-2">Total Brut Annuel</div>
            <div className="text-lg font-black text-blue-900">{fmtEur(results.primeBruteTotale)}</div>
          </div>
          <div className="bg-red-50 p-5 rounded-[2.5rem] border border-red-100 flex flex-col items-center text-center">
            <div className="text-[9px] font-black text-red-600 uppercase mb-2">Retraits (CRDS+CSG)</div>
            <div className="text-lg font-black text-red-900">{fmtEur(results.retraitsTot)}</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-teal-700 p-6 rounded-[2.5rem] shadow-lg text-white text-center">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Calcul réel Net Totale (Acompte inclus)</div>
          <div className="text-4xl font-black">{fmtEur(results.primeNetteTot)}</div>
        </div>
      </div>

      {/* ACCORDÉON DÉTAILS */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="w-full p-6 flex items-center justify-between text-left active:bg-gray-50 transition-colors"
        >
          <span className="text-xs font-black uppercase tracking-widest text-gray-800">Détail du calcul</span>
          <i className={`fa-solid fa-chevron-${showDetails ? 'up' : 'down'} text-gray-300`}></i>
        </button>
        {showDetails && (
          <div className="p-6 pt-0 space-y-3 animate-fadeIn">
            <div className="flex justify-between text-[11px] font-bold py-2 border-b border-gray-50">
              <span className="text-gray-400">Note calculée (+{settings.ajoutNote})</span>
              <span className="text-gray-800">{results.noteFinale.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold py-2 border-b border-gray-50">
              <span className="text-gray-400">Points de base</span>
              <span className="text-gray-800">{results.points.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold py-2 border-b border-gray-50">
              <span className="text-gray-400">Proratisation jours</span>
              <span className="text-gray-800">{results.prorataJours} / {settings.joursTotal}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold py-2 border-b border-gray-50">
              <span className="text-gray-400">Points proratisés</span>
              <span className="text-gray-800">{results.pointsPror.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold py-2 border-b border-gray-50">
              <span className="text-gray-400">Valeur du point</span>
              <span className="text-gray-800">{settings.valeurPoint.toFixed(4)} €</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold py-2">
              <span className="text-gray-400">Taux prélèvements</span>
              <span className="text-gray-800">{(results.tauxTotal * 100).toFixed(2)} %</span>
            </div>
          </div>
        )}
      </div>

      <div className="bg-[#1E3A8A] p-6 rounded-[2.5rem] text-white space-y-4 shadow-xl">
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-circle-info text-xl"></i>
          <h4 className="font-black text-xs uppercase tracking-widest">Conseil CGT</h4>
        </div>
        <p className="text-[10px] opacity-90 leading-relaxed font-medium">
          Ce calcul réel ne remplace pas votre fiche de paie. En cas de différence défavorable importante, contactez vos délégués CGT pour engager un recours gracieux auprès de la DRH.
        </p>
      </div>

      <div className="text-center py-4">
        <button 
          onClick={() => window.print()}
          className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-[#E30613]"
        >
          <i className="fa-solid fa-print mr-2"></i> Imprimer / Sauver en PDF
        </button>
      </div>
    </div>
  );
};

export default PrimeCalculator;