
import React, { useMemo, useState } from 'react';
import { AppState, ShiftType, DayEntry } from '../types.ts';
import { OAT_DATA_2026, OAT_DATA_2025 } from '../constants.tsx';
import { getFrenchHolidays } from '../src/lib/holidayUtils';

interface DashboardProps {
  state: AppState;
}

const Dashboard: React.FC<DashboardProps> = ({ state }) => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [showWealthInfo, setShowWealthInfo] = useState(false);
  const user = state.user;

  const stats = useMemo(() => {
    const timeRatio = (user?.timePercentage || 100) / 100;
    const holidaysMap = getFrenchHolidays(selectedYear, state.config);
    const holidays = new Set(Object.keys(holidaysMap));
    const entriesByDate = new Map<string, DayEntry>(state.entries.map(e => [e.date, e]));

    let workedSunFedCount = 0;
    const startDate = new Date(selectedYear, 0, 1);
    const endDate = new Date(selectedYear, 11, 31);
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const entry = entriesByDate.get(dateStr);
      const preset = entry ? state.presets.find(p => p.id === entry.presetId) : null;
      if (preset && (preset.type === ShiftType.WORK || preset.type === ShiftType.NIGHT)) {
        if (d.getDay() === 0 || holidays.has(dateStr)) workedSunFedCount++;
      }
    }
    
    const isNightRegime = user?.workRegime === 'Nuit';
    const dynamicSundayRange = user?.sundayRange || '0-9';
    const caKeyForTable = (user?.oatCaDays || 25).toString();
    
    let oatBase = 1596; 
    try {
      const pctKey = (user?.timePercentage || 100) as 100|90|80|75|70|60|50;
      const dataYear = selectedYear === 2025 ? OAT_DATA_2025 : OAT_DATA_2026;
      if (isNightRegime) {
        oatBase = (dataYear.NUIT as any)[caKeyForTable]?.[pctKey] || 1469;
      } else {
        oatBase = (dataYear.JOUR as any)[dynamicSundayRange]?.[caKeyForTable]?.[pctKey] || 1596;
      }
    } catch (err) { console.error(err); }

    const oatTarget = oatBase;

    let realizedHoursYear = 0;
    let rttTakenCountInPlanning = 0;
    let caTakenCountInPlanning = 0;
    let rhTakenCount = 0;
    let geTakenCount = 0;
    let chTakenCount = 0;
    let totalRttAcquiredHoursRaw = 0;
    let hsSimpleSum = 0;
    let hsRecoverySum = 0;
    let hsPaidSum = 0;
    let totalWorkedDaysForDressing = 0;

    const generatesRttDefault = [ShiftType.WORK, ShiftType.NIGHT, ShiftType.FORMATION, ShiftType.FORMATION_SYNDICALE, ShiftType.ABSENCE, ShiftType.GREVE, ShiftType.GREVE_ASSIGNE, ShiftType.SYNDICAL, ShiftType.RCA_PREV, ShiftType.CONGE_FAMILY, ShiftType.CET, ShiftType.CH];

    state.entries.filter(e => e.date.startsWith(selectedYear.toString())).forEach(e => {
      const p = state.presets.find(pre => pre.id === e.presetId);
      if (!p) return;
      
      hsSimpleSum += e.overtimeHours || 0;
      hsRecoverySum += e.recoveryHours || 0;
      hsPaidSum += e.paidOvertimeHours || 0;

      if (p.type === ShiftType.WORK || p.type === ShiftType.NIGHT) {
        totalWorkedDaysForDressing++;
      }

      let rttContribution = p.rttValue;
      if (rttContribution === undefined) {
        const globalP = state.config.globalPresets?.find(gp => gp.id === p.id);
        if (globalP && globalP.rttValue !== undefined) {
          rttContribution = globalP.rttValue;
        }
      }
      if (rttContribution === undefined) {
        if (generatesRttDefault.includes(p.type)) {
          const configRtt = state.config.rttConfig?.find(rc => rc.duration === p.durationHours);
          if (configRtt) {
             rttContribution = configRtt.rtt;
          } else if (p.durationHours >= 12 || p.durationHours === 9) {
             rttContribution = 0;
          } else if (p.durationHours === 10) {
             rttContribution = 0.7;
          } else {
             rttContribution = Math.round(Math.max(0, p.durationHours - 7.0) * 100) / 100;
          }
        } else {
          rttContribution = 0;
        }
      }
      if (p.durationHours !== 12 && p.durationHours !== 9) {
        totalRttAcquiredHoursRaw += (rttContribution * timeRatio);
      }

      let baseTteValue = p.tteValue;
      if (baseTteValue === undefined) {
        const globalP = state.config.globalPresets?.find(gp => gp.id === p.id);
        if (globalP && globalP.tteValue !== undefined) {
          baseTteValue = globalP.tteValue;
        }
      }
      if (baseTteValue === undefined) {
        if ([ShiftType.WORK, ShiftType.FORMATION, ShiftType.FORMATION_SYNDICALE, ShiftType.ABSENCE, ShiftType.SYNDICAL, ShiftType.AT].includes(p.type)) {
          baseTteValue = (p.durationHours === 9 || p.durationHours === 12) ? p.durationHours : (p.durationHours > 0 ? 7.0 : 0);
        } else if (p.type === ShiftType.NIGHT) {
          baseTteValue = p.durationHours + 0.76;
        } else if ([ShiftType.RTT, ShiftType.GREVE, ShiftType.GREVE_ASSIGNE, ShiftType.MALADIE, ShiftType.MATERNITE, ShiftType.RCA_PREV, ShiftType.CONGE_FAMILY, ShiftType.CET, ShiftType.CH].includes(p.type)) {
          baseTteValue = 7.0;
        } else {
          baseTteValue = 0;
        }
      }

      let dailyTte = (baseTteValue || 0) * timeRatio;
      dailyTte += (e.overtimeHours || 0) - (e.recoveryHours || 0);
      if (e.isAstreinteIntervention) dailyTte += 1.0;
      
      realizedHoursYear += dailyTte;
      
      if (p.type === ShiftType.RTT) rttTakenCountInPlanning++;
      if (p.type === ShiftType.CA || p.type === ShiftType.RCA_PREV) caTakenCountInPlanning++;
      if (p.type === ShiftType.RH) rhTakenCount++;
      if (p.type === ShiftType.CONGE_FAMILY) geTakenCount++;
      if (p.type === ShiftType.CH) chTakenCount++;
    });

    const hsBalance = hsSimpleSum - hsRecoverySum;
    const surplusOat = Math.max(0, realizedHoursYear - oatTarget);

    const solidarityHours = 7.0;
    const rttAcquiredNetHours = Math.max(0, totalRttAcquiredHoursRaw - solidarityHours);
    const rttRemainingHours = rttAcquiredNetHours - (rttTakenCountInPlanning * 7.0);

    const baseCaDays = user?.oatCaDays || 25;
    const totalDueCa = baseCaDays + (user?.extraCaDays || 0) + (user?.rcaDays || 0);
    const remainingCa = totalDueCa - caTakenCountInPlanning;

    const dressingMinutesTotal = totalWorkedDaysForDressing * (user?.dressingTimeMinutes || 0);

    const activeMonths = new Set(state.entries.filter(e => e.date.startsWith(selectedYear.toString())).map(e => e.date.substring(0, 7)));
    const activeMonthsCount = activeMonths.size || 1;

    return { 
      realizedHoursYear,
      oatTarget,
      oatPercent: (realizedHoursYear / (oatTarget || 1)) * 100,
      workedSunFedCount,
      dynamicSundayRange,
      totalDueCa,
      remainingCa,
      totalRttAcquiredDays: rttAcquiredNetHours / 7.0,
      remainingRttDays: rttRemainingHours / 7.0,
      hsBalance,
      hsPaidSum,
      surplusOat,
      totalCETHours: surplusOat + hsBalance,
      isNightRegime,
      rhTakenCount,
      geTakenCount,
      chTakenCount,
      geTarget: user?.geTarget || 6,
      baseCaDays,
      dressingMinutesTotal,
      travelMinutesTotal: totalWorkedDaysForDressing * (user?.travelTimeMinutes || 0) * 2,
      totalWorkedDaysForDressing,
      activeMonthsCount
    };
  }, [state.entries, state.user, selectedYear, state.presets]);

  const isOverTarget = stats.oatPercent > 100;
  const dressingHours = Math.floor(stats.dressingMinutesTotal / 60);
  const dressingMins = stats.dressingMinutesTotal % 60;
  
  const travelHours = Math.floor(stats.travelMinutesTotal / 60);
  const travelMins = stats.travelMinutesTotal % 60;

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="flex justify-between items-center bg-white p-4 rounded-[2.5rem] shadow-sm border border-gray-100">
        <button 
          onClick={() => setSelectedYear(prev => prev - 1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          title="Année précédente"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <div className="text-center">
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Année {selectedYear}</h3>
          {selectedYear === currentYear ? (
            <span className="text-[8px] font-black text-[#E30613] uppercase tracking-widest">Année en cours</span>
          ) : (
            <button 
              onClick={() => setSelectedYear(currentYear)}
              className="text-[8px] font-black text-gray-400 uppercase tracking-widest hover:text-[#E30613] transition-colors"
            >
              Retour à {currentYear}
            </button>
          )}
        </div>
        <button 
          onClick={() => setSelectedYear(prev => prev + 1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          title="Année suivante"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      {/* COMPTEUR OAT (NOIR) */}
      <div className="bg-[#1A1F25] p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1 leading-none">Objectif Annuel (OAT)</h3>
              <div className="text-4xl font-black text-white">{Math.round(stats.oatTarget)}h</div>
            </div>
            <div className="bg-gray-800 p-3 rounded-2xl text-center border border-white/5 min-w-[70px]">
              <div className="text-[7px] font-black uppercase text-gray-500 mb-1">Régime</div>
              <div className="text-[10px] font-black text-red-400 uppercase">{stats.isNightRegime ? 'Nuit' : 'Jour'}</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2.5rem] shadow-lg border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Ton TTE Réalisé</span>
                <div className="flex items-baseline gap-2">
                  <span className={`text-4xl font-black ${isOverTarget ? 'text-orange-500' : 'text-gray-900'}`}>{Math.round(stats.realizedHoursYear)}h</span>
                  <span className="text-xs font-bold text-gray-300">/ {Math.round(stats.oatTarget)}h</span>
                </div>
              </div>
              <div className={`text-right text-2xl font-black ${isOverTarget ? 'text-orange-500' : 'text-gray-900'}`}>
                {stats.oatPercent.toFixed(1)}%
              </div>
            </div>
            {isOverTarget && (
              <div className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-[0.3em] py-3 rounded-2xl text-center shadow-md animate-pulse">
                Objectif Dépassé
              </div>
            )}
          </div>
        </div>
      </div>

      {/* COMPTEUR RICHESSE GÉNÉRÉE */}
      {(state.config.enabledFeatures?.dashboard_richesse ?? true) && (
      <div className="bg-gradient-to-br from-[#1E3A8A] to-[#1e40af] p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200 mb-1 leading-none">Richesse générée par ton travail</h3>
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowWealthInfo(!showWealthInfo);
                }}
                className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-[12px] hover:bg-white/40 transition-colors relative z-50 cursor-pointer"
              >
                <i className={`fa-solid ${showWealthInfo ? 'fa-xmark' : 'fa-question'}`}></i>
              </button>
            </div>
          </div>

          {showWealthInfo && (
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 animate-fadeIn">
              <p className="text-[9px] font-bold leading-relaxed">
                Ce compteur multiplie le nombre d'heures saisies dans votre planning par 79 € (valeur moyenne rapportée par une heure de travail au CH de Béthune selon les recettes 2024:autour de 20 millions d'heures travaillées au CHU et 1631 millions d'euros de recettes). Il sert à illustrer la réalité des richesses que tu produis au quotidien. Tu peux voir que c'est très loin de ton salaire, même avec les cotisations... La hausse des salaires est donc bien possible, on peut l'obtenir par la mobilisation !
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-[7px] font-black uppercase tracking-widest text-blue-300 mb-1">Total Annuel</div>
              <div className="text-3xl font-black text-white">{(stats.realizedHoursYear * 79).toLocaleString('fr-FR')} €</div>
            </div>
            <div className="border-l border-white/10 pl-4">
              <div className="text-[7px] font-black uppercase tracking-widest text-blue-300 mb-1">Moyenne Mensuelle ({stats.activeMonthsCount} mois)</div>
              <div className="text-3xl font-black text-white">{((stats.realizedHoursYear * 79) / stats.activeMonthsCount).toLocaleString('fr-FR', { maximumFractionDigits: 0 })} €</div>
            </div>
          </div>
          
          <p className="text-[8px] text-blue-200/60 font-bold uppercase tracking-widest leading-tight">
            Estimation basée sur {Math.round(stats.realizedHoursYear)}h de travail au CHU
          </p>
        </div>
        <i className="fa-solid fa-coins absolute -right-4 -bottom-4 text-8xl opacity-10"></i>
      </div>
      )}

      <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 flex items-center gap-4 shadow-sm">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#E30613] shadow-sm shrink-0">
          <i className="fa-solid fa-circle-exclamation"></i>
        </div>
        <p className="text-[10px] font-black text-red-700 uppercase leading-relaxed italic">
          "Une OAT non atteinte (négative) est une erreur de planification de l'administration, tu ne dois rien à l'Hôpital."
        </p>
      </div>

      {/* COMPTEUR RTT (VIOLET) */}
      <div className="bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden group">
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
              <i className="fa-solid fa-clock-rotate-left text-xl"></i>
            </div>
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em]">Compteur RTT</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-[2rem] border border-white/10 text-center">
              <div className="text-[7px] font-black uppercase tracking-widest opacity-60 mb-1">Jours RT Générés</div>
              <div className="text-3xl font-black">{Math.floor(stats.totalRttAcquiredDays)}j</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-[2rem] border border-white/10 text-center">
              <div className="text-[7px] font-black uppercase tracking-widest opacity-60 mb-1">Restants à poser</div>
              <div className="text-3xl font-black">{Math.max(0, Math.floor(stats.remainingRttDays))}j</div>
            </div>
          </div>
          <p className="text-[7px] text-white/40 text-center italic uppercase tracking-widest">Calculé après déduction de la journée de solidarité (7h)</p>
        </div>
      </div>

      {/* CONGÉS ANNUELS (VERT) */}
      <div className="bg-[#108E59] p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden group">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
              <i className="fa-solid fa-umbrella-beach text-xl"></i>
            </div>
            <h3 className="text-[11px] font-black uppercase tracking-[0.15em] leading-tight">Congés Annuels (CA) à poser</h3>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-6xl font-black leading-none">{stats.remainingCa}</span>
            <span className="text-xl font-bold opacity-60">j</span>
          </div>
          <div className="flex justify-between items-end border-t border-white/10 pt-4 mt-2">
            <div className="text-[8px] font-black uppercase tracking-widest opacity-60">Sur un total de {stats.totalDueCa} jours</div>
            <div className="text-[7px] font-bold opacity-40 text-right leading-tight">
              {stats.baseCaDays}j + 2j d'hiver<br/>+ 1j de fractionnement
            </div>
          </div>
        </div>
      </div>

      {(state.config.enabledFeatures?.tract_conges ?? true) && (
        <div className="flex justify-center">
           <button className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors">
              <i className="fa-solid fa-file-pdf text-red-500"></i>
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">Rappel des règles congés</span>
           </button>
        </div>
      )}

      {/* HEURES SUP & RÉCUP (BLANC/JAUNE) */}
      <div className="bg-white p-6 rounded-[3.5rem] shadow-sm border border-gray-100 space-y-6">
        <div className="flex items-center gap-4 px-2">
          <div className="w-12 h-12 bg-[#FFC107] rounded-2xl flex items-center justify-center text-white shadow-sm">
            <i className="fa-solid fa-briefcase text-xl"></i>
          </div>
          <div>
            <h3 className="text-[11px] font-black uppercase tracking-widest text-gray-900 leading-tight">Heures Sup. & Récup.</h3>
            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Cumul de tes saisies {selectedYear}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#FFFCE8] p-6 rounded-[2.5rem] border border-[#FEF3C7] text-center">
            <div className="text-3xl font-black text-gray-900">+{stats.hsBalance.toFixed(1)}h</div>
            <div className="text-[9px] font-black text-[#B45309] uppercase tracking-widest mt-1 leading-tight">Solde à récupérer</div>
          </div>
          <div className="bg-[#F0FDF4] p-6 rounded-[2.5rem] border border-[#DCFCE7] text-center">
            <div className="text-3xl font-black text-gray-900">{stats.hsPaidSum.toFixed(1)}h</div>
            <div className="text-[9px] font-black text-[#15803D] uppercase tracking-widest mt-1 leading-tight">Payées</div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight">Rappel Syndical</h3>
        </div>
        <p className="text-xs font-bold text-gray-500 leading-relaxed italic px-2">
          "Tout dépassement d'horaire, même de 15 minutes, doit être tracé. Ce sont ces petites minutes accumulées qui justifient les recrutements nécessaires au CHU."
        </p>
      </div>

      {/* COMPTEUR CET (ORANGE GRADIENT) */}
      <div className="bg-gradient-to-br from-[#F97316] to-[#DC2626] p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden group">
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                <i className="fa-solid fa-clock-rotate-left text-xl"></i>
              </div>
              <h3 className="text-[11px] font-black uppercase tracking-widest leading-tight pr-10">
                À poser avant la fin de l'année ou mettre sur CET
              </h3>
            </div>
            <div className="bg-white/20 backdrop-blur-md px-3 py-2 rounded-2xl text-[7px] font-black uppercase tracking-[0.2em] border border-white/20">
              Prévision fin d'année
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <div className="text-6xl font-black">{stats.totalCETHours.toFixed(1)}</div>
            <div className="text-xl font-black uppercase tracking-widest">Heures</div>
          </div>

          <div className="bg-black/10 backdrop-blur-sm p-5 rounded-[2rem] border border-white/10">
             <div className="text-[9px] font-black uppercase tracking-[0.1em] opacity-80 mb-1 leading-none text-center">
               Calcul : (Dépassement d'OAT : {stats.surplusOat.toFixed(1)}h) + (Solde Heures Sup : {stats.hsBalance.toFixed(1)}h)
             </div>
          </div>
        </div>
      </div>

      {/* REPOS HEBDO (RH) */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-[#E0F7FA] rounded-2xl flex items-center justify-center text-[#00BCD4] border border-[#B2EBF2]">
                <i className="fa-solid fa-calendar-day text-xl"></i>
             </div>
             <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900 leading-tight">Repos Hebdo (RH)</h3>
                <p className="text-[8px] font-bold text-gray-400 uppercase">Cible : 104 jours / an</p>
             </div>
          </div>
          <div className="text-right">
             <span className="text-3xl font-black text-[#00ACC1]">{stats.rhTakenCount}</span>
             <span className="text-sm font-bold text-gray-300 ml-1">/ 104</span>
          </div>
        </div>
        <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100 shadow-inner">
          <div className="h-full bg-[#00BCD4] rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (stats.rhTakenCount / 104) * 100)}%` }}></div>
        </div>
      </div>

      {/* GARDE ENFANT (GE) */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-[#E8EAF6] rounded-2xl flex items-center justify-center text-[#3F51B5] border border-[#C5CAE9]">
                <i className="fa-solid fa-people-roof text-xl"></i>
             </div>
             <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900 leading-tight">Garde Enfant (GE)</h3>
                <p className="text-[8px] font-bold text-gray-400 uppercase">Plafond : {stats.geTarget} jours / an</p>
             </div>
          </div>
          <div className="text-right">
             <span className="text-3xl font-black text-[#3949AB]">{stats.geTakenCount}</span>
             <span className="text-sm font-bold text-gray-300 ml-1">/ {stats.geTarget}</span>
          </div>
        </div>
        <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100 shadow-inner">
          <div className="h-full bg-[#3F51B5] rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (stats.geTakenCount / stats.geTarget) * 100)}%` }}></div>
        </div>
        <p className="text-[8px] text-gray-400 font-bold italic text-center uppercase tracking-tighter opacity-80 pt-2">
          Option : 6 jours si le conjoint en bénéficie aussi. Réglez cela dans l'onglet "Réglages" ⚙️.
        </p>
      </div>

      {/* CONGÉS HORMONAUX (CH) */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500 border border-pink-100">
                <i className="fa-solid fa-droplet text-xl"></i>
             </div>
             <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900 leading-tight">Congés Hormonaux (CH)</h3>
                <p className="text-[8px] font-bold text-gray-400 uppercase">Revendication CGT : 24 jours / an</p>
             </div>
          </div>
          <div className="text-right">
             <span className="text-3xl font-black text-pink-600">{stats.chTakenCount}</span>
             <span className="text-sm font-bold text-gray-300 ml-1">/ 24</span>
          </div>
        </div>
        <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100 shadow-inner">
          <div className="h-full bg-pink-500 rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (stats.chTakenCount / 24) * 100)}%` }}></div>
        </div>
        
        <div className="bg-pink-50/50 p-6 rounded-3xl border border-pink-100/50 space-y-4">
          <h4 className="text-[11px] font-black uppercase text-pink-700 tracking-wider">Le congé hormonal, qu’est ce que c’est ?</h4>
          <p className="text-[10px] font-bold text-gray-600 leading-relaxed text-justify">
            Il s’agit d’un dispositif permettant aux personnes ayant leurs règles ou souffrant de troubles liés à la ménopause de s’absenter du travail sans perte de salaire. Dans certains pays tel que le Japon, ce dispositif existe depuis 1947 et, depuis, de plus en plus de pays l’adoptent. Plus proche, l’Espagne a mis en place une loi garantissant le congé menstruel pour les personnes souffrant de règles douloureuses. En France, ce dispositif est appliqué dans certaines entreprises et coopératives.
          </p>
          <p className="text-[10px] font-bold text-gray-600 leading-relaxed text-justify">
            La <span className="text-[#E30613]">CGT</span> milite pour la mise en place de <span className="text-pink-600 font-black">24 jours</span> de congés hormonaux sans perte de salaire, sans jour de carence et sans justificatif, sur simple déclaration, pour les personnes concernées par les règles, ainsi que les personnes préménopausées ou ménopausées et de 5 jours par mois pour les personnes souffrant d’endométriose. Pour la sécurité et le bien-être des salarié·e·s.
          </p>
        </div>
      </div>

      {/* TEMPS D'HABILLAGE NON COMPTÉ */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-100">
                <i className="fa-solid fa-shirt text-xl"></i>
             </div>
             <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900 leading-tight pr-4">Temps d'habillage non compté</h3>
                <p className="text-[8px] font-bold text-gray-400 uppercase">Basé sur {stats.totalWorkedDaysForDressing} jours travaillés</p>
             </div>
          </div>
          <div className="text-right">
             <span className="text-2xl font-black text-blue-800">{dressingHours}h {dressingMins}m</span>
          </div>
        </div>
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
           <p className="text-[9px] text-gray-500 font-bold leading-relaxed text-center italic">
             "Légalement, dès que la tenue est obligatoire, le temps d'habillage est du travail effectif."
           </p>
        </div>
      </div>

      {/* TEMPS DE TRAJET CUMULÉ */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 border border-amber-100">
                <i className="fa-solid fa-car text-xl"></i>
             </div>
             <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900 leading-tight pr-4">Temps de trajet cumulé</h3>
                <p className="text-[8px] font-bold text-gray-400 uppercase">Aller-Retour sur {stats.totalWorkedDaysForDressing} jours travaillés</p>
             </div>
          </div>
          <div className="text-right">
             <span className="text-2xl font-black text-amber-800">{travelHours}h {travelMins}m</span>
          </div>
        </div>
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
           <p className="text-[9px] text-gray-500 font-bold leading-relaxed text-center italic">
             "Estimation du temps passé sur la route pour tes trajets domicile-travail cette année."
           </p>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
