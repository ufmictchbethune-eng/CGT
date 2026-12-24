
import React, { useState, useMemo } from 'react';
import { AppState, NotationSettings } from '../types.ts';

interface NotationSimulatorProps {
  state: AppState;
  settings: NotationSettings;
}

const NotationSimulator: React.FC<NotationSimulatorProps> = ({ state, settings }) => {
  const items = [
    "Capacité d'adaptation",
    "Rigueur et organisation",
    "Motivation et implication",
    "Esprit d'équipe",
    "Attitude relationnelle",
  ];

  const levels = [
    { label: "Très satisfaisant", score: 10, key: 'tres' },
    { label: "Satisfaisant", score: 8, key: 'sat' },
    { label: "À améliorer", score: 6, key: 'amel' },
    { label: "Insatisfaisant", score: 0, key: 'ins' },
  ];

  const [scores, setScores] = useState<Record<number, number>>({
    0: 8, 1: 8, 2: 8, 3: 8, 4: 8
  });

  const [nbObjectifs, setNbObjectifs] = useState(2);
  const [objStates, setObjStates] = useState<Record<number, string>>({
    0: 'A', 1: 'A', 2: 'A', 3: 'A'
  });

  const [seniority, setSeniority] = useState({
    grade: 15,
    entree: 18
  });

  const [bonuses, setBonuses] = useState({
    contrib: false,
    encad: false
  });

  const notation = useMemo(() => {
    // 1. Manière de servir (0-50)
    const itemsTotal = (Object.values(scores) as number[]).reduce((a: number, b: number) => a + b, 0);

    // 2. Objectifs (0-50)
    const activeStates: string[] = [];
    for (let i = 0; i < nbObjectifs; i++) {
      activeStates.push(objStates[i] || 'SO');
    }
    const nActive = activeStates.filter(v => v !== 'SO').length;

    let objTotal = 0;
    if (nActive > 0) {
      const wMax = 50 / nActive;
      const wPartiel = wMax / 2;
      for (let i = 0; i < nbObjectifs; i++) {
        const v = objStates[i];
        if (v === 'A') objTotal += wMax;
        else if (v === 'P') objTotal += wPartiel;
      }
    }

    // Valeur pro 100
    const vp100 = itemsTotal + objTotal;
    const vp40 = vp100 * 0.40;

    // 3. Ancienneté
    const anc85 = Math.min(seniority.grade, 25) * 2 + Math.min(seniority.entree, 35);
    const anc100 = anc85 * 1.1765;
    const anc60 = anc100 * 0.60;

    // Total
    const baseTotal = (vp40 as number) + anc60;

    // 4. Bonus
    let bonusTotal = 0;
    if (settings.bonusEnabled) {
      if (bonuses.contrib) bonusTotal += 2;
      if (bonuses.encad) bonusTotal += 2;
    }

    const noteFinale = baseTotal + bonusTotal;

    return {
      itemsTotal,
      objTotal,
      vp100,
      vp40,
      anc60,
      noteFinale: Math.round((noteFinale + Number.EPSILON) * 100) / 100
    };
  }, [scores, nbObjectifs, objStates, seniority, bonuses, settings]);

  return (
    <div className="space-y-6 pb-10 relative">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 text-center relative overflow-hidden animate-fadeIn">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-100 text-purple-600">
            <i className="fa-solid fa-ranking-star text-2xl"></i>
          </div>
          <h2 className="text-xl font-black text-gray-900 mb-1 uppercase tracking-tight">Simulateur <span className="text-[#E30613]">Notation</span></h2>
          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest italic">
            Visualisez l'impact de vos critères
          </p>
        </div>
      </div>

      {/* RÉSULTAT FINAL - FLOATING EN BAS À DROITE (PREND LA MOITIÉ DE LA LARGEUR, BIEN VISIBLE) */}
      <div className="fixed bottom-[80px] right-4 md:right-[calc(50vw-256px+16px)] z-40 w-[calc(50%-16px)] max-w-[240px] animate-fadeIn print:hidden">
        <div className="bg-gradient-to-br from-[#E30613] to-red-600 p-4 rounded-[2rem] shadow-2xl text-white text-center border-2 border-white/30 backdrop-blur-md hover:scale-105 active:scale-95 transition-transform duration-200">
          <div className="text-[8px] font-black uppercase tracking-widest opacity-90 mb-0.5 leading-tight">Note Finale Estimée</div>
          <div className="flex items-center justify-center gap-1">
            <div className="text-3xl font-black drop-shadow-md">{notation.noteFinale}</div>
            <div className="text-[10px] font-bold opacity-70">/ 100</div>
          </div>
        </div>
      </div>

      {/* TEXTE D'EXPLICATION SYNDICALE */}
      <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 shadow-sm mx-1 animate-fadeIn">
        <p className="text-[10px] font-bold text-red-800 leading-relaxed italic text-center">
          "La direction a décidé de créer une nouvelle notation assez opaque pour classer les agents dans les tableaux d'avancement au grade supérieur, mais la CGT te donne les clés de compréhension... Remarque : Les compétences professionnelles, ton "savoir -faire" ne te donne aucun point dans la nouvelle notation que tu sois en "expertise", "maitrise" ou autre, pour la direction seul ton "savoir être" compte, c'est le retour de la notation à la tête du client. Il faut contester les entretiens qui te donnent une mauvaise notation."
        </p>
      </div>

      {/* LIEN VERS LE TRACT PDF */}
      {(state.config.enabledFeatures?.tract_notation ?? true) && (
        <div className="px-1">
          <a 
            href="https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-6 rounded-[2.5rem] border border-red-100 shadow-sm flex items-center gap-4 active:scale-[0.98] transition-transform"
          >
            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#E30613]">
              <i className="fa-solid fa-file-pdf text-xl"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-xs tracking-widest leading-tight">Tract Entretien Professionnel</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Comprendre tes droits et les enjeux</p>
            </div>
          </a>
        </div>
      )}

      <div className="px-1 space-y-6 animate-fadeIn">
        {/* SECTION 1: MANIÈRE DE SERVIR */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-user-check text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">1) Manière de servir (Savoir-être)</h3>
          </div>
          <div className="space-y-4">
            {items.map((label, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                <div className="text-[11px] font-black text-gray-700 uppercase">{idx + 1}. {label}</div>
                <div className="flex flex-wrap gap-2">
                  {levels.map(level => (
                    <button
                      key={level.key}
                      onClick={() => setScores({ ...scores, [idx]: level.score })}
                      className={`px-3 py-2 rounded-xl text-[9px] font-black uppercase transition-all border ${scores[idx] === level.score ? 'bg-[#E30613] text-white border-transparent' : 'bg-white text-gray-400 border-gray-100'}`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: OBJECTIFS */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-bullseye text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">2) Objectifs</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <label className="text-[10px] font-black text-gray-500 uppercase">Nb d'objectifs :</label>
              <select 
                value={nbObjectifs} 
                onChange={e => setNbObjectifs(parseInt(e.target.value))}
                className="bg-white border border-gray-100 p-2 rounded-xl text-xs font-black outline-none"
              >
                {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} {n > 1 ? 'objectifs' : 'objectif'}</option>)}
              </select>
            </div>
            <div className="space-y-3">
              {Array.from({ length: nbObjectifs }).map((_, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                  <div className="text-[11px] font-black text-gray-700 uppercase">Objectif {i + 1}</div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { l: 'Atteint', k: 'A' },
                      { l: 'Partiel', k: 'P' },
                      { l: 'Non atteint', k: 'N' },
                      { l: 'Sans objet', k: 'SO' }
                    ].map(lvl => (
                      <button
                        key={lvl.k}
                        onClick={() => setObjStates({ ...objStates, [i]: lvl.k })}
                        className={`px-3 py-2 rounded-xl text-[9px] font-black uppercase transition-all border ${objStates[i] === lvl.k ? 'bg-[#E30613] text-white border-transparent' : 'bg-white text-gray-400 border-gray-100'}`}
                      >
                        {lvl.l}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION 3: ANCIENNETÉ */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-clock-rotate-left text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">3) Ancienneté</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2 leading-tight block">ancienneté dans ton grade actuel (grade =profession) (en années)</label>
              <input 
                type="number" 
                value={seniority.grade} 
                onChange={e => setSeniority({ ...seniority, grade: parseInt(e.target.value) || 0 })}
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2 leading-tight block">Ancienneté dans les hôpitaux (FPH) (en années)</label>
              <input 
                type="number" 
                value={seniority.entree} 
                onChange={e => setSeniority({ ...seniority, entree: parseInt(e.target.value) || 0 })}
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: BONUS (Optionnel Admin) */}
        {settings.bonusEnabled && (
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-award text-[#E30613]"></i>
              <h3 className="font-black text-xs uppercase tracking-widest">4) Bonus (+2 pts chacun)</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setBonuses({ ...bonuses, contrib: !bonuses.contrib })}
                className={`p-4 rounded-2xl border font-black text-[10px] uppercase transition-all ${bonuses.contrib ? 'bg-red-50 text-[#E30613] border-red-100' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
              >
                Contribution
              </button>
              <button
                onClick={() => setBonuses({ ...bonuses, encad: !bonuses.encad })}
                className={`p-4 rounded-2xl border font-black text-[10px] uppercase transition-all ${bonuses.encad ? 'bg-red-50 text-[#E30613] border-red-100' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
              >
                Encadrement
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center py-4">
        <button 
          onClick={() => window.print()}
          className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-[#E30613]"
        >
          <i className="fa-solid fa-print mr-2"></i> Imprimer mon bilan
        </button>
      </div>
    </div>
  );
};

export default NotationSimulator;
