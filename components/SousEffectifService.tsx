import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  duration: number; // TTE value in hours
  isNight?: boolean; // True if this is a night shift
  daysNormale: number[]; // Monday to Sunday for Normal/Main period
  daysBasse: number[];   // Monday to Sunday for Low period
  daysHaute: number[];   // Monday to Sunday for High period
}

const SousEffectifService: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();

  // Basic configuration state
  const [metier, setMetier] = useState<string>('AS');
  const [serviceName, setServiceName] = useState<string>('Urgences / Réanimation');
  const [oatJour, setOatJour] = useState<number>(1575);
  const [oatNuit, setOatNuit] = useState<number>(1470);
  const [etpActuels, setEtpActuels] = useState<number | string>(25);
  const [etpRevendiques, setEtpRevendiques] = useState<number | string>("");
  const [absenteeismRate, setAbsenteeismRate] = useState<number>(8.3);
  const [formationHoursPerAgent, setFormationHoursPerAgent] = useState<number>(21);

  // Toggle for seasonal modulation
  const [useSeasonal, setUseSeasonal] = useState<boolean>(false);

  // Seasonal periods configuration (Customisable names and durations)
  const [nameNormale, setNameNormale] = useState<string>('Période Normale');
  const [nameBasse, setNameBasse] = useState<string>('Période Basse');
  const [nameHaute, setNameHaute] = useState<string>('Période Haute');

  const [weeksNormale, setWeeksNormale] = useState<number>(36);
  const [weeksBasse, setWeeksBasse] = useState<number>(10);
  const [weeksHaute, setWeeksHaute] = useState<number>(6.18);

  // Selected period to configure in the UI grid
  const [configuredPeriod, setConfiguredPeriod] = useState<'Normale' | 'Basse' | 'Haute'>('Normale');

  // Shifts state with seasonal day arrays
  const [shifts, setShifts] = useState<Shift[]>([
    {
      id: '1',
      name: 'M1 (Matin 12h)',
      startTime: '07:45',
      endTime: '19:45',
      duration: 12.0,
      daysNormale: [3, 3, 3, 3, 3, 3, 3],
      daysBasse: [2, 2, 2, 2, 2, 2, 2], // Fewer required in summer
      daysHaute: [4, 4, 4, 4, 4, 4, 4]  // More required in winter peak
    },
    {
      id: '2',
      name: 'M2 (Matin Doublage)',
      startTime: '08:00',
      endTime: '20:00',
      duration: 12.0,
      daysNormale: [2, 2, 2, 2, 2, 2, 2],
      daysBasse: [1, 1, 1, 1, 1, 1, 1],
      daysHaute: [2, 2, 2, 2, 2, 2, 2]
    },
    {
      id: '3',
      name: 'Nuit 1',
      startTime: '19:45',
      endTime: '07:45',
      duration: 12.0,
      daysNormale: [3, 3, 3, 3, 3, 3, 3],
      daysBasse: [2, 2, 2, 2, 2, 2, 2],
      daysHaute: [3, 3, 3, 3, 3, 3, 3]
    },
    {
      id: '4',
      name: 'Nuit 2',
      startTime: '20:00',
      endTime: '08:00',
      duration: 12.0,
      daysNormale: [2, 2, 2, 2, 2, 2, 2],
      daysBasse: [1, 1, 1, 1, 1, 1, 1],
      daysHaute: [3, 3, 3, 3, 3, 3, 3]
    }
  ]);

  // Handle metier preset selection
  const handleMetierPreset = (preset: 'AS' | 'IDE' | 'Custom') => {
    if (preset === 'AS') {
      setMetier('Aide-Soignant.e (AS)');
      setShifts([
        { id: '1', name: 'M1 (12h)', startTime: '07:45', endTime: '19:45', duration: 12.0, isNight: false, daysNormale: [3, 3, 3, 3, 3, 3, 3], daysBasse: [2, 2, 2, 2, 2, 2, 2], daysHaute: [3, 3, 3, 3, 3, 3, 3] },
        { id: '2', name: 'M2 (12h)', startTime: '08:00', endTime: '20:00', duration: 12.0, isNight: false, daysNormale: [2, 2, 2, 2, 2, 2, 2], daysBasse: [1, 1, 1, 1, 1, 1, 1], daysHaute: [2, 2, 2, 2, 2, 2, 2] },
        { id: '3', name: 'Nuit 1 (12h)', startTime: '19:45', endTime: '07:45', duration: 12.0, isNight: true, daysNormale: [3, 3, 3, 3, 3, 3, 3], daysBasse: [2, 2, 2, 2, 2, 2, 2], daysHaute: [3, 3, 3, 3, 3, 3, 3] },
        { id: '4', name: 'Nuit 2 (12h)', startTime: '20:00', endTime: '08:00', duration: 12.0, isNight: true, daysNormale: [2, 2, 2, 2, 2, 2, 2], daysBasse: [1, 1, 1, 1, 1, 1, 1], daysHaute: [2, 2, 2, 2, 2, 2, 2] }
      ]);
    } else if (preset === 'IDE') {
      setMetier('Infirmier.e (IDE)');
      setShifts([
        { id: '1', name: 'Matin (7h42)', startTime: '06:30', endTime: '14:12', duration: 7.7, isNight: false, daysNormale: [4, 4, 4, 4, 4, 3, 3], daysBasse: [3, 3, 3, 3, 3, 2, 2], daysHaute: [5, 5, 5, 5, 5, 4, 4] },
        { id: '2', name: 'Après-midi (7h42)', startTime: '13:18', endTime: '21:00', duration: 7.7, isNight: false, daysNormale: [4, 4, 4, 4, 4, 3, 3], daysBasse: [3, 3, 3, 3, 3, 2, 2], daysHaute: [5, 5, 5, 5, 5, 4, 4] },
        { id: '3', name: 'Nuit (10h)', startTime: '21:00', endTime: '07:00', duration: 10.0, isNight: true, daysNormale: [2, 2, 2, 2, 2, 2, 2], daysBasse: [2, 2, 2, 2, 2, 1, 1], daysHaute: [3, 3, 3, 3, 3, 2, 2] }
      ]);
    } else {
      setMetier('Autre Métier');
    }
  };

  // Update staff count for a specific day and shift and active period
  const handleDayChange = (shiftId: string, dayIndex: number, val: string) => {
    const numVal = Math.max(0, parseInt(val) || 0);
    setShifts(prev => prev.map(s => {
      if (s.id === shiftId) {
        if (!useSeasonal || configuredPeriod === 'Normale') {
          const newDays = [...s.daysNormale];
          newDays[dayIndex] = numVal;
          return { ...s, daysNormale: newDays };
        } else if (configuredPeriod === 'Basse') {
          const newDays = [...s.daysBasse];
          newDays[dayIndex] = numVal;
          return { ...s, daysBasse: newDays };
        } else {
          const newDays = [...s.daysHaute];
          newDays[dayIndex] = numVal;
          return { ...s, daysHaute: newDays };
        }
      }
      return s;
    }));
  };

  // Update shift duration or text
  const handleShiftChange = (shiftId: string, field: 'name' | 'duration' | 'startTime' | 'endTime' | 'isNight', value: any) => {
    setShifts(prev => prev.map(s => {
      if (s.id === shiftId) {
        if (field === 'isNight') return { ...s, isNight: value };
        return { ...s, [field]: field === 'duration' ? Math.max(0, parseFloat(value) || 0) : value };
      }
      return s;
    }));
  };

  // Add new empty shift
  const handleAddShift = () => {
    const newId = (Date.now() + Math.random()).toString();
    setShifts(prev => [
      ...prev,
      {
        id: newId,
        name: 'Nouveau Poste',
        startTime: '08:00',
        endTime: '16:00',
        duration: 8.0,
        isNight: false,
        daysNormale: [1, 1, 1, 1, 1, 1, 1],
        daysBasse: [1, 1, 1, 1, 1, 1, 1],
        daysHaute: [1, 1, 1, 1, 1, 1, 1]
      }
    ]);
  };

  // Delete a shift
  const handleDeleteShift = (shiftId: string) => {
    setShifts(prev => prev.filter(s => s.id !== shiftId));
  };

  // Balancing weeks logic to preserve standard total of 52.18
  const handleWeeksChange = (period: 'Normale' | 'Basse', val: number) => {
    const sanitizedVal = Math.max(0, val);
    if (period === 'Normale') {
      setWeeksNormale(sanitizedVal);
      // Auto adjust haute to respect 52.18
      const remaining = 52.18 - sanitizedVal - weeksBasse;
      setWeeksHaute(Math.max(0, Math.round(remaining * 100) / 100));
    } else {
      setWeeksBasse(sanitizedVal);
      const remaining = 52.18 - weeksNormale - sanitizedVal;
      setWeeksHaute(Math.max(0, Math.round(remaining * 100) / 100));
    }
  };

  // Calculations taking seasonal periods into account if enabled
  const calculateShiftWeeklyHours = (shift: Shift, period: 'Normale' | 'Basse' | 'Haute') => {
    const dayArray = period === 'Normale' ? shift.daysNormale : (period === 'Basse' ? shift.daysBasse : shift.daysHaute);
    const weeklyShifts = dayArray.reduce((acc, curr) => acc + curr, 0);
    return weeklyShifts * shift.duration;
  };

  // Calculate annual required hours dynamically
  let totalAnnualRawHoursJour = 0;
  let totalAnnualRawHoursNuit = 0;
  if (useSeasonal) {
    shifts.forEach(s => {
      const hrsNormale = calculateShiftWeeklyHours(s, 'Normale') * weeksNormale;
      const hrsBasse = calculateShiftWeeklyHours(s, 'Basse') * weeksBasse;
      const hrsHaute = calculateShiftWeeklyHours(s, 'Haute') * weeksHaute;
      const totalRaw = hrsNormale + hrsBasse + hrsHaute;
      if (s.isNight) totalAnnualRawHoursNuit += totalRaw;
      else totalAnnualRawHoursJour += totalRaw;
    });
  } else {
    shifts.forEach(s => {
      const hrsNormale = calculateShiftWeeklyHours(s, 'Normale') * 52.18;
      if (s.isNight) totalAnnualRawHoursNuit += hrsNormale;
      else totalAnnualRawHoursJour += hrsNormale;
    });
  }
  const totalAnnualRawHours = totalAnnualRawHoursJour + totalAnnualRawHoursNuit;

  // Active weekly stats in the UI display
  const activeWeeklyShifts = shifts.reduce((acc, s) => {
    const arr = (!useSeasonal || configuredPeriod === 'Normale') ? s.daysNormale : (configuredPeriod === 'Basse' ? s.daysBasse : s.daysHaute);
    return acc + arr.reduce((a, b) => a + b, 0);
  }, 0);

  const activeWeeklyHours = shifts.reduce((acc, s) => {
    return acc + calculateShiftWeeklyHours(s, !useSeasonal ? 'Normale' : configuredPeriod);
  }, 0);

  // Absenteeism integration
  const absenteeismHoursJour = totalAnnualRawHoursJour * (absenteeismRate / 100);
  const absenteeismHoursNuit = totalAnnualRawHoursNuit * (absenteeismRate / 100);
  const absenteeismHours = absenteeismHoursJour + absenteeismHoursNuit;

  // Training hours (21h/agent default or custom, based on budgeted ETPs)
  const formationHours = (Number(etpActuels) || 0) * formationHoursPerAgent;
  const formationHoursJour = totalAnnualRawHours > 0 ? formationHours * (totalAnnualRawHoursJour / totalAnnualRawHours) : 0;
  const formationHoursNuit = totalAnnualRawHours > 0 ? formationHours * (totalAnnualRawHoursNuit / totalAnnualRawHours) : 0;

  // Total required hours
  const totalRequiredHoursJour = totalAnnualRawHoursJour + absenteeismHoursJour + formationHoursJour;
  const totalRequiredHoursNuit = totalAnnualRawHoursNuit + absenteeismHoursNuit + formationHoursNuit;
  const totalRequiredHours = totalRequiredHoursJour + totalRequiredHoursNuit;

  // FTEs needed
  const etpNeededJour = oatJour > 0 ? totalRequiredHoursJour / oatJour : 0;
  const etpNeededNuit = oatNuit > 0 ? totalRequiredHoursNuit / oatNuit : 0;
  const etpNeeded = etpNeededJour + etpNeededNuit;

  // Gap (Écart ETP)
  const etpActuelsNum = Number(etpActuels) || 0;
  const etpRevendiquesNum = Number(etpRevendiques) || 0;
  const etpGap = etpActuelsNum - etpNeeded;
  const isUnderstaffed = etpGap < 0;
  const understaffingPercentage = etpNeeded > 0 ? Math.abs((etpGap / etpNeeded) * 100).toFixed(1) : '0';

  // Format hours as string (HH:MM or decimal)
  const formatHours = (hours: number) => {
    const hrs = Math.floor(hours);
    const mins = Math.round((hours - hrs) * 60);
    return `${hrs}h${mins.toString().padStart(2, '0')}`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-24 pt-2">
      {/* HEADER */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between print:hidden">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          aria-label="Retour"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="text-center flex-1">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-[0.25em] block mb-0.5">Outil d'Analyse de Charge</span>
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest italic leading-tight">Diagnostic Sous-Effectif</h2>
        </div>
        <div className="w-10"></div>
      </div>

      {/* HERO BANNER */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-8 rounded-[3.5rem] shadow-xl space-y-4 relative overflow-hidden print:hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-users-slash"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">Surcharge & Épuisement</span>
            <h1 className="text-base font-black leading-none uppercase tracking-tighter">Mon service est-il en sous-effectif ?</h1>
          </div>
        </div>
        <p className="text-[11px] leading-relaxed text-red-50 text-justify font-bold">
          Cet outil syndical permet de déterminer précisément la revendication de recrutement en ETP (Équivalent Temps Plein) de votre service afin d'exiger les embauches nécessaires pour améliorer les conditions de travail et de soins. Calculez de manière rigoureuse les effectifs de votre service en vous basant sur la méthodologie, et saisissez votre maquette horaire réelle pour générer un rapport à discuter en Assemblée Générale, exiger des embauches par courrier collectif, intervention syndicale ou mouvement de grève.
        </p>
      </div>

      {/* PARAMETERS CONFIGURATION */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 print:hidden">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Étape 1 : Paramètres généraux</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Configuration de l'analyse</h3>
        </div>

        <div className="space-y-4">
          {/* Métier presets */}
          <div className="space-y-2">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Métier à analyser</label>
            <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => handleMetierPreset('AS')}
                className={`py-3 rounded-xl text-[9px] font-black uppercase transition-all border ${metier.includes('AS') ? 'bg-red-50 text-[#E30613] border-red-200' : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100'}`}
              >
                Aide-Soignant (AS)
              </button>
              <button 
                onClick={() => handleMetierPreset('IDE')}
                className={`py-3 rounded-xl text-[9px] font-black uppercase transition-all border ${metier.includes('IDE') ? 'bg-red-50 text-[#E30613] border-red-200' : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100'}`}
              >
                Infirmier.e (IDE)
              </button>
              <button 
                onClick={() => handleMetierPreset('Custom')}
                className={`py-3 rounded-xl text-[9px] font-black uppercase transition-all border ${!metier.includes('AS') && !metier.includes('IDE') ? 'bg-red-50 text-[#E30613] border-red-200' : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100'}`}
              >
                Autre Métier
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Nom du Métier / Grade</label>
              <input 
                type="text" 
                value={metier} 
                onChange={(e) => setMetier(e.target.value)}
                className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Nom du Service</label>
              <input 
                type="text" 
                value={serviceName} 
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* ANNUALISATION / SEASONAL SWITCH */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Modulation Saisonnière</span>
                <p className="text-[9px] text-gray-400 font-bold">Activer si l'activité ou les effectifs requis varient selon les périodes de l'année.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={useSeasonal} 
                  onChange={(e) => setUseSeasonal(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E30613]"></div>
              </label>
            </div>

            {useSeasonal && (
              <div className="space-y-4 pt-3 border-t border-gray-200/50">
                <span className="text-[8px] font-black text-gray-400 uppercase block">Configuration des périodes de l'année (Total de semaines : 52.18)</span>
                
                {/* Modifiable Period Names and Weeks */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-gray-400 block">Nom de la Période Normale</span>
                    <input 
                      type="text" 
                      value={nameNormale}
                      onChange={(e) => setNameNormale(e.target.value)}
                      className="w-full bg-white p-2 rounded-lg text-[10px] font-bold text-gray-800 border border-gray-200"
                    />
                    <span className="text-[8px] font-black text-gray-400 block mt-1">Nombre de semaines</span>
                    <input 
                      type="number" 
                      step="0.5"
                      value={weeksNormale} 
                      onChange={(e) => handleWeeksChange('Normale', parseFloat(e.target.value) || 0)}
                      className="w-full bg-white p-2 rounded-lg text-xs font-bold text-gray-800 border border-gray-200 text-center font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-gray-400 block">Nom de la Période Basse</span>
                    <input 
                      type="text" 
                      value={nameBasse}
                      onChange={(e) => setNameBasse(e.target.value)}
                      className="w-full bg-white p-2 rounded-lg text-[10px] font-bold text-gray-800 border border-gray-200"
                    />
                    <span className="text-[8px] font-black text-gray-400 block mt-1">Nombre de semaines</span>
                    <input 
                      type="number" 
                      step="0.5"
                      value={weeksBasse} 
                      onChange={(e) => handleWeeksChange('Basse', parseFloat(e.target.value) || 0)}
                      className="w-full bg-white p-2 rounded-lg text-xs font-bold text-gray-800 border border-gray-200 text-center font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-gray-400 block">Nom de la Période Haute</span>
                    <input 
                      type="text" 
                      value={nameHaute}
                      onChange={(e) => setNameHaute(e.target.value)}
                      className="w-full bg-white p-2 rounded-lg text-[10px] font-bold text-gray-800 border border-gray-200"
                    />
                    <span className="text-[8px] font-black text-gray-400 block mt-1">Nombre de semaines</span>
                    <input 
                      type="text" 
                      disabled
                      value={weeksHaute} 
                      className="w-full bg-gray-100 p-2 rounded-lg text-xs font-black text-gray-500 border border-gray-100 text-center font-mono"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">ETP Actuels</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={etpActuels} 
                  onChange={(e) => setEtpActuels(e.target.value)}
                  className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500 font-mono"
                />
                <span className="text-[8px] text-gray-400 font-bold block leading-tight">Inscrits au budget.</span>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">ETP Revendiqués</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={etpRevendiques} 
                  onChange={(e) => setEtpRevendiques(e.target.value)}
                  className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500 font-mono"
                />
                <span className="text-[8px] text-gray-400 font-bold block leading-tight">Demande syndicale.</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">OAT (Jour / Nuit)</label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[8px] font-black text-gray-400 uppercase mb-0.5 text-center">Jour</div>
                  <input 
                    type="number" 
                    value={oatJour} 
                    onChange={(e) => setOatJour(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full bg-gray-50 p-2 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500 font-mono text-center"
                  />
                </div>
                <div>
                  <div className="text-[8px] font-black text-gray-400 uppercase mb-0.5 text-center">Nuit</div>
                  <input 
                    type="number" 
                    value={oatNuit} 
                    onChange={(e) => setOatNuit(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full bg-indigo-50 p-2 rounded-xl text-xs font-bold text-indigo-800 border border-indigo-100 focus:outline-none focus:border-indigo-500 font-mono text-center"
                  />
                </div>
              </div>
              <span className="text-[8px] text-gray-400 font-bold block mt-1">Légal : 1575h (Jour), 1470h (Nuit).</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Taux d'Absentéisme Moyen (%)</label>
              <input 
                type="number" 
                step="0.1"
                value={absenteeismRate} 
                onChange={(e) => setAbsenteeismRate(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500 font-mono"
              />
              <span className="text-[8px] text-gray-400 font-bold block">
                Taux moyen CHU : 8,3%. (Soit 30.3 jours d'absence pour ce service).
                <br />
                Rapporté aux jours de travail, cela pèse <strong className="text-red-500">{((365 * absenteeismRate / 100) / 203 * 100).toFixed(1)}%</strong> sur un roulement en 7h42 (203j) ou <strong className="text-red-500">{((365 * absenteeismRate / 100) / 129 * 100).toFixed(1)}%</strong> en 12h (129j).
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">Heures Formations / Agent / An</label>
              <input 
                type="number" 
                value={formationHoursPerAgent} 
                onChange={(e) => setFormationHoursPerAgent(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold text-gray-800 border border-gray-100 focus:outline-none focus:border-red-500 font-mono"
              />
              <span className="text-[8px] text-gray-400 font-bold block">Par défaut : 21h par agent (total pour le service : {Math.round(formationHours)}h).</span>
            </div>
          </div>
        </div>
      </div>

      {/* SHIFTS CONFIGURATION GRID */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 print:hidden">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4 flex-wrap gap-4">
          <div>
            <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Étape 2 : Maquette du personnel</span>
            <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Effectifs par postes</h3>
          </div>
          <button 
            onClick={handleAddShift}
            className="px-3.5 py-2 bg-red-50 border border-red-200 text-[#E30613] rounded-xl font-black text-[9px] uppercase tracking-wider active:scale-95 transition-transform flex items-center gap-1.5 shrink-0"
          >
            <i className="fa-solid fa-plus"></i>
            Ajouter un poste
          </button>
        </div>

        {/* ACTIVE SEASON SUB-TAB SELECTOR (ONLY SHOW IF SEASONAL ACTIVE) */}
        {useSeasonal && (
          <div className="bg-gray-100 p-1 rounded-2xl flex border border-gray-200">
            <button 
              onClick={() => setConfiguredPeriod('Normale')}
              className={`flex-1 py-2.5 text-center rounded-xl text-[9px] font-black uppercase transition-all ${configuredPeriod === 'Normale' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {nameNormale} ({weeksNormale} sem)
            </button>
            <button 
              onClick={() => setConfiguredPeriod('Basse')}
              className={`flex-1 py-2.5 text-center rounded-xl text-[9px] font-black uppercase transition-all ${configuredPeriod === 'Basse' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {nameBasse} ({weeksBasse} sem)
            </button>
            <button 
              onClick={() => setConfiguredPeriod('Haute')}
              className={`flex-1 py-2.5 text-center rounded-xl text-[9px] font-black uppercase transition-all ${configuredPeriod === 'Haute' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {nameHaute} ({weeksHaute.toFixed(2)} sem)
            </button>
          </div>
        )}

        <div className="space-y-6">
          <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
            {useSeasonal ? (
              <span>Saisissez le nombre d'agents requis pour la <strong>{configuredPeriod === 'Normale' ? nameNormale : (configuredPeriod === 'Basse' ? nameBasse : nameHaute)}</strong>. Basculez d'un onglet à l'autre pour moduler votre maquette horaire.</span>
            ) : (
              <span>Saisissez pour chaque poste théorique de votre maquette le nombre d'agents nécessaires requis au planning chaque jour de la semaine (Lundi au Dimanche) :</span>
            )}
          </p>

          <div className="space-y-4">
            {shifts.map((shift) => {
              const activePeriodWeeklyHours = calculateShiftWeeklyHours(shift, !useSeasonal ? 'Normale' : configuredPeriod);
              const dayArray = (!useSeasonal || configuredPeriod === 'Normale') ? shift.daysNormale : (configuredPeriod === 'Basse' ? shift.daysBasse : shift.daysHaute);

              return (
                <div key={shift.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex justify-between items-start gap-4 flex-wrap">
                    {/* Shift identity */}
                    <div className="flex-1 min-w-[200px] grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <label className="text-[8px] font-black text-gray-400 uppercase tracking-wider block mb-0.5">Nom du poste</label>
                        <input 
                          type="text" 
                          value={shift.name}
                          onChange={(e) => handleShiftChange(shift.id, 'name', e.target.value)}
                          className="w-full bg-white p-2 rounded-lg text-xs font-bold text-gray-800 border border-gray-200 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-black text-gray-400 uppercase tracking-wider block mb-0.5">Durée (TTE)</label>
                        <div className="flex gap-2">
                          <input 
                            type="number" 
                            step="0.1"
                            value={shift.duration}
                            onChange={(e) => handleShiftChange(shift.id, 'duration', e.target.value)}
                            className="w-full bg-white p-2 rounded-lg text-xs font-bold text-gray-800 border border-gray-200 focus:outline-none font-mono"
                          />
                          <label className="flex items-center gap-1.5 bg-gray-50 px-2 rounded-lg border border-gray-200 cursor-pointer whitespace-nowrap">
                            <input 
                              type="checkbox" 
                              checked={shift.isNight || false}
                              onChange={(e) => handleShiftChange(shift.id, 'isNight', e.target.checked)}
                              className="w-3 h-3 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            />
                            <span className="text-[9px] font-black text-gray-700 uppercase tracking-wider">Nuit</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Shift times */}
                    <div className="flex gap-2 shrink-0">
                      <div>
                        <label className="text-[8px] font-black text-gray-400 uppercase tracking-wider block mb-0.5">Début</label>
                        <input 
                          type="text" 
                          placeholder="07:00"
                          value={shift.startTime}
                          onChange={(e) => handleShiftChange(shift.id, 'startTime', e.target.value)}
                          className="w-16 bg-white p-2 rounded-lg text-xs font-bold text-gray-800 border border-gray-200 text-center font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-black text-gray-400 uppercase tracking-wider block mb-0.5">Fin</label>
                        <input 
                          type="text" 
                          placeholder="19:00"
                          value={shift.endTime}
                          onChange={(e) => handleShiftChange(shift.id, 'endTime', e.target.value)}
                          className="w-16 bg-white p-2 rounded-lg text-xs font-bold text-gray-800 border border-gray-200 text-center font-mono focus:outline-none"
                        />
                      </div>
                      <div className="flex items-end pb-1 pl-1">
                        <button 
                          onClick={() => handleDeleteShift(shift.id)}
                          className="w-8 h-8 bg-red-100 hover:bg-red-200 text-[#E30613] rounded-lg flex items-center justify-center transition-colors text-xs"
                          title="Supprimer"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Staff count grid */}
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-[#E30613] uppercase tracking-wider block">
                      {useSeasonal ? `Agents requis en ${configuredPeriod === 'Normale' ? nameNormale : (configuredPeriod === 'Basse' ? nameBasse : nameHaute)} (L-D)` : 'Agents requis (Lundi au Dimanche)'}
                    </label>
                    <div className="grid grid-cols-7 gap-1 bg-white p-2 rounded-xl border border-gray-200">
                      {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, dIdx) => (
                        <div key={dIdx} className="text-center">
                          <span className="text-[8px] font-black text-gray-400 block mb-0.5">{day}</span>
                          <input 
                            type="number" 
                            min="0"
                            value={dayArray[dIdx]}
                            onChange={(e) => handleDayChange(shift.id, dIdx, e.target.value)}
                            className="w-full bg-gray-50 text-center p-1 rounded font-black text-xs font-mono text-gray-800 focus:bg-red-50 focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Row totals */}
                  <div className="flex justify-between items-center text-[9px] font-black text-gray-400 uppercase tracking-tight px-1 pt-1">
                    <span>Postes/semaine : {dayArray.reduce((a, b) => a + b, 0)}</span>
                    <span className="text-gray-600 font-mono">Heures/semaine : {activePeriodWeeklyHours.toFixed(1)}h</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DIAGNOSTIC RESULTS */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 print:hidden">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Étape 3 : Bilan de l'organisation</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le diagnostic des effectifs</h3>
        </div>

        {/* GAPS VISUALIZATION CARDS */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-center space-y-1">
            <span className="text-[8px] font-black text-gray-400 uppercase block">Dotation Actuelle</span>
            <span className="text-xl font-black text-gray-800 font-mono">{etpActuelsNum} <span className="text-[10px]">ETP</span></span>
          </div>
          <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center space-y-1">
            <span className="text-[8px] font-black text-[#E30613] uppercase block">Besoins Réels {useSeasonal ? 'Modulés' : ''}</span>
            <span className="text-xl font-black text-[#E30613] font-mono">{etpNeeded.toFixed(2)} <span className="text-[10px]">ETP</span></span>
          </div>
        </div>

        {/* VERDICT BOX */}
        {isUnderstaffed ? (
          <div className="bg-red-600 text-white p-6 rounded-2xl shadow-md text-center space-y-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto text-xl">
              <i className="fa-solid fa-triangle-exclamation animate-pulse"></i>
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-xs uppercase tracking-wider">Sous-effectif Détecté !</h4>
              <p className="text-xl font-black font-mono leading-none">
                {Math.abs(etpGap).toFixed(2)} ETP Manquants
              </p>
              <p className="text-[9px] opacity-80 uppercase font-black tracking-widest">
                Taux de surcharge : {understaffingPercentage}%
              </p>
            </div>
            <p className="text-[10px] leading-relaxed opacity-90 text-justify font-bold pt-2 border-t border-white/10">
              ⚠️ L'analyse {useSeasonal ? 'saisonnière' : ''} prouve que pour couvrir le roulement (incluant {absenteeismRate}% d'absentéisme de structure réglementaire), le budget du service est insuffisant de <strong className="underline">{Math.abs(etpGap).toFixed(2)} agentes à temps plein</strong> ! Cette sous-évaluation impose aux hospitalier.e.s en poste une surcharge permanente qui mène directement à l'épuisement.
            </p>
          </div>
        ) : (
          <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-md text-center space-y-2">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto text-xl">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <h4 className="font-black text-xs uppercase tracking-wider">Effectifs Théoriques Équilibrés</h4>
            <p className="text-base font-black">
              Budget théoriquement suffisant (+{etpGap.toFixed(2)} ETP)
            </p>
            <p className="text-[10px] leading-relaxed opacity-90">
              Votre effectif théorique budgété permet d'absorber la charge globale lissée sur l'année, incluant les variations configurées.
            </p>
          </div>
        )}

        {/* DETAILED STATS GRID */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
          <h4 className="font-black text-[10px] uppercase text-gray-800 tracking-wider">Détail du calcul annuel</h4>
          
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between text-[10px] font-bold text-gray-600">
              <span>Moyenne hebdomadaire ({useSeasonal ? configuredPeriod : 'Annuelle'}) :</span>
              <span className="font-mono">{activeWeeklyHours.toFixed(1)} h/sem</span>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-gray-600">
              <span>Heures annuelles cumulées {useSeasonal ? '(3 périodes)' : '(52.18 sem)'} :</span>
              <span className="font-mono">{formatHours(totalAnnualRawHours)}</span>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-gray-600 text-amber-700">
              <span>Surcharge absentéisme ({absenteeismRate}%) :</span>
              <span className="font-mono">+{formatHours(absenteeismHours)}</span>
            </div>
            {formationHours > 0 && (
              <div className="flex justify-between text-[10px] font-bold text-gray-600">
                <span>Temps de formation annuel :</span>
                <span className="font-mono">+{formatHours(formationHours)}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-2 flex justify-between font-black text-xs text-gray-900 uppercase">
              <span>Total heures nécessaires :</span>
              <span className="font-mono text-red-600">{formatHours(totalRequiredHours)}</span>
            </div>
            <div className="flex justify-between font-black text-xs text-gray-900 uppercase">
              <span>Diviseur OAT :</span>
              <span className="font-mono text-gray-600 text-right">
                {totalAnnualRawHoursJour > 0 && <span>{oatJour}h (Jour)</span>}
                {totalAnnualRawHoursJour > 0 && totalAnnualRawHoursNuit > 0 && <br />}
                {totalAnnualRawHoursNuit > 0 && <span>{oatNuit}h (Nuit)</span>}
              </span>
            </div>
          </div>
        </div>

        {/* CHU ACADEMIC MISSIONS NOTE */}
        <div className="bg-blue-50 border border-blue-200 p-6 rounded-2xl space-y-2">
          <h4 className="font-black text-[10px] text-blue-950 uppercase tracking-wider flex items-center gap-1.5">
            <i className="fa-solid fa-graduation-cap"></i>
            Remarque : Enseignement & Recherche au CHU
          </h4>
          <p className="text-[10px] text-blue-900 font-bold leading-relaxed text-justify">
            En tant que <strong>Centre Hospitalier Universitaire (CHU)</strong>, un service ne peut pas se limiter à la seule production de soins. Les missions d'<strong>enseignement</strong> (encadrement pédagogique des stagiaires, compagnonnage) et de <strong>recherche clinique</strong> sont fondamentales au CHU. Elles nécessitent du temps dédié pour être menées à bien, ce qui aggrave la charge réelle de travail des équipes hospitalières de terrain et doit être pris en compte au-delà des seuls effectifs de soins purs.
          </p>
        </div>

        {/* PRINT ACTION BUTTON */}
        <button 
          onClick={handlePrint}
          className="w-full bg-[#E30613] hover:bg-red-700 text-white p-4 rounded-2xl font-black uppercase text-xs shadow-lg shadow-red-200 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-file-pdf"></i>
          Imprimer le rapport PDF officiel
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* PRINT-ONLY SECTION (OFFICIAL REPORT STRUCTURE FOR EXPORT) */}
      {/* ------------------------------------------------------------- */}
      <div className="hidden print:block bg-white p-10 font-sans text-black leading-normal space-y-8" style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
        {/* REPORT HEADER */}
        <div className="border-b-4 border-[#E30613] pb-6 flex justify-between items-center">
          <div>
            <span className="text-[10px] font-black text-[#E30613] uppercase tracking-widest block">Syndicat CGT CH de Béthune</span>
            <h1 className="text-xl font-black uppercase tracking-tight">Rapport d'Analyse des Organisations Réelles</h1>
            <span className="text-xs text-gray-500 font-bold">Calculateur de conformité de maquette horaire (Modèle {useSeasonal ? 'Modulé' : 'Standard'})</span>
          </div>
          <div className="text-right">
            <span className="text-xs font-black block">Date de diagnostic :</span>
            <span className="text-xs font-mono">{new Date().toLocaleDateString('fr-FR')}</span>
            <span className="text-[9px] text-gray-400 block mt-1">CH de Béthune — Tous droits réservés CGT</span>
          </div>
        </div>

        {/* INTRO AND METADATA */}
        <div className="grid grid-cols-2 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-200 text-xs">
          <div>
            <h3 className="font-black uppercase text-[#E30613] mb-2 text-xs">Service & Grade analysés</h3>
            <p className="font-bold"><strong>Service :</strong> {serviceName}</p>
            <p className="font-bold"><strong>Catégorie professionnelle / Grade :</strong> {metier}</p>
            <p className="font-bold">
              <strong>OAT de référence :</strong>{' '}
              {totalAnnualRawHoursJour > 0 && <span className="font-mono">{oatJour}h (Jour)</span>}
              {totalAnnualRawHoursJour > 0 && totalAnnualRawHoursNuit > 0 && ' / '}
              {totalAnnualRawHoursNuit > 0 && <span className="font-mono">{oatNuit}h (Nuit)</span>}
            </p>
          </div>
          <div>
            <h3 className="font-black uppercase text-[#E30613] mb-2 text-xs">Dotation Budgétaire Actuelle</h3>
            <p className="font-bold"><strong>ETP Budgétés actuels :</strong> <span className="font-mono font-black">{etpActuelsNum} ETP</span></p>
            {etpRevendiquesNum > 0 && <p className="font-bold"><strong>ETP Revendiqués :</strong> <span className="font-mono font-black">{etpRevendiquesNum} ETP</span></p>}
            <p className="font-bold"><strong>Taux absentéisme intégré :</strong> <span className="font-mono font-black">{absenteeismRate}%</span></p>
            {formationHours > 0 && <p className="font-bold"><strong>Heures formations intégrées :</strong> <span className="font-mono font-black">{formationHours}h ({formationHoursPerAgent}h/agent)</span></p>}
          </div>
        </div>

        {/* SEASONS DISTRIBUTION TABLE (ONLY IF SEASONAL ACTIVE) */}
        {useSeasonal && (
          <div className="bg-gray-100 p-4 rounded-xl text-xs space-y-1.5">
            <h4 className="font-black uppercase text-gray-800 text-[10px]">Distribution de la modulation saisonnière :</h4>
            <div className="grid grid-cols-3 text-center">
              <div>
                <span className="font-bold text-gray-500 block text-[9px]">{nameNormale.toUpperCase()}</span>
                <span className="font-mono font-black text-gray-900">{weeksNormale} semaines</span>
              </div>
              <div>
                <span className="font-bold text-gray-500 block text-[9px]">{nameBasse.toUpperCase()}</span>
                <span className="font-mono font-black text-gray-900">{weeksBasse} semaines</span>
              </div>
              <div>
                <span className="font-bold text-gray-500 block text-[9px]">{nameHaute.toUpperCase()}</span>
                <span className="font-mono font-black text-gray-900">{weeksHaute.toFixed(2)} semaines</span>
              </div>
            </div>
          </div>
        )}

        {/* SHIFTS RECAP TABLE */}
        <div className="space-y-2">
          <h3 className="font-black uppercase text-xs text-gray-800">1. Maquette des besoins réels calculée par période</h3>
          <table className="w-full border-collapse border border-gray-300 text-[10px] text-left">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2 font-black uppercase">Poste / Horaire</th>
                <th className="border border-gray-300 p-2 font-black uppercase text-center">Durée</th>
                {useSeasonal ? (
                  <>
                    <th className="border border-gray-300 p-2 font-black uppercase text-center">Requis ({nameNormale})</th>
                    <th className="border border-gray-300 p-2 font-black uppercase text-center">Requis ({nameBasse})</th>
                    <th className="border border-gray-300 p-2 font-black uppercase text-center">Requis ({nameHaute})</th>
                  </>
                ) : (
                  <th className="border border-gray-300 p-2 font-black uppercase text-center">Requis Lundi au Dimanche</th>
                )}
                <th className="border border-gray-300 p-2 font-black uppercase text-right">Heures Annuelles</th>
              </tr>
            </thead>
            <tbody>
              {shifts.map((shift) => {
                let totalAnn = 0;
                if (useSeasonal) {
                  const hrsNormale = calculateShiftWeeklyHours(shift, 'Normale') * weeksNormale;
                  const hrsBasse = calculateShiftWeeklyHours(shift, 'Basse') * weeksBasse;
                  const hrsHaute = calculateShiftWeeklyHours(shift, 'Haute') * weeksHaute;
                  totalAnn = hrsNormale + hrsBasse + hrsHaute;
                } else {
                  totalAnn = calculateShiftWeeklyHours(shift, 'Normale') * 52.18;
                }

                return (
                  <tr key={shift.id}>
                    <td className="border border-gray-300 p-2 font-bold">
                      {shift.name} ({shift.startTime}-{shift.endTime})
                      {shift.isNight && <span className="ml-2 px-1.5 py-0.5 bg-indigo-100 text-indigo-800 rounded text-[9px] uppercase font-black">Nuit</span>}
                    </td>
                    <td className="border border-gray-300 p-2 text-center font-mono">{shift.duration}h</td>
                    {useSeasonal ? (
                      <>
                        <td className="border border-gray-300 p-2 text-center font-mono">[{shift.daysNormale.join(',')}]</td>
                        <td className="border border-gray-300 p-2 text-center font-mono">[{shift.daysBasse.join(',')}]</td>
                        <td className="border border-gray-300 p-2 text-center font-mono">[{shift.daysHaute.join(',')}]</td>
                      </>
                    ) : (
                      <td className="border border-gray-300 p-2 text-center font-mono">[{shift.daysNormale.join(',')}]</td>
                    )}
                    <td className="border border-gray-300 p-2 text-right font-mono font-bold">{formatHours(totalAnn)}</td>
                  </tr>
                );
              })}
              <tr className="bg-gray-50 font-black">
                <td colSpan={useSeasonal ? 5 : 3} className="border border-gray-300 p-2 uppercase text-right">Cumul Brut des Périodes de Travail (A) :</td>
                <td className="border border-gray-300 p-2 text-right font-mono text-[#E30613]">{formatHours(totalAnnualRawHours)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* STATS RECAP AND EQUATION */}
        <div className="space-y-3">
          <h3 className="font-black uppercase text-xs text-gray-800">2. Rétro-calcul des effectifs nécessaires</h3>
          <div className="border border-gray-300 rounded-xl overflow-hidden text-xs">
            <div className="grid grid-cols-2 bg-gray-50 p-3 border-b border-gray-300 font-bold">
              <span>Besoins de la maquette brute annuelle (A) :</span>
              <span className="text-right font-mono">{formatHours(totalAnnualRawHours)}</span>
            </div>
            <div className="grid grid-cols-2 p-3 border-b border-gray-300 text-amber-800 font-bold">
              <span>Surcharge Absentéisme ({absenteeismRate}%) de structure (B) :</span>
              <span className="text-right font-mono">+{formatHours(absenteeismHours)}</span>
            </div>
            {formationHours > 0 && (
              <div className="grid grid-cols-2 p-3 border-b border-gray-300 font-bold">
                <span>Temps de formation annuel ({formationHoursPerAgent}h/agent) (C) :</span>
                <span className="text-right font-mono">+{formatHours(formationHours)}</span>
              </div>
            )}
            <div className="grid grid-cols-2 bg-gray-100 p-3 font-black text-red-700 text-sm">
              <span>Total heures nécessaires (A + B + C) :</span>
              <span className="text-right font-mono">{formatHours(totalRequiredHours)}</span>
            </div>
          </div>
        </div>

        {/* VERDICT AND CONCLUSION FOR DIRECTOR */}
        <div className="border-2 border-red-600 p-6 rounded-2xl bg-red-50/20 space-y-4">
          <h3 className="text-sm font-black text-red-600 uppercase tracking-tight">3. Constat syndical & Exigence de recrutement</h3>
          
          <div className="space-y-2 text-xs">
            <p>
              Le calcul issu du modèle applique le diviseur réglementaire de l'Obligation Annuelle de Travail (<strong>
                {totalAnnualRawHoursJour > 0 && `${oatJour}h`}
                {totalAnnualRawHoursJour > 0 && totalAnnualRawHoursNuit > 0 && ' et '}
                {totalAnnualRawHoursNuit > 0 && `${oatNuit}h`}
              </strong>) sur le total d'heures nécessaires (<strong>{formatHours(totalRequiredHours)}</strong>) intégrant l'absentéisme de structure et la modulation saisonnière éventuelle de l'activité.
            </p>
            <div className="grid grid-cols-3 gap-4 py-4 text-center">
              <div className="bg-white border p-3 rounded-lg">
                <span className="text-[8px] font-black text-gray-400 uppercase block">ETP réglementaires</span>
                <span className="text-base font-black text-[#E30613] font-mono">{etpNeeded.toFixed(2)} ETP</span>
              </div>
              <div className="bg-white border p-3 rounded-lg">
                <span className="text-[8px] font-black text-gray-400 uppercase block">ETP budgétés actuels</span>
                <span className="text-base font-black text-gray-800 font-mono">{etpActuelsNum} ETP</span>
              </div>
              {etpRevendiquesNum > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <span className="text-[8px] font-black text-yellow-700 uppercase block">ETP revendiqués</span>
                  <span className="text-base font-black text-yellow-800 font-mono">{etpRevendiquesNum} ETP</span>
                </div>
              )}
              <div className="bg-red-600 text-white p-3 rounded-lg shadow-md">
                <span className="text-[8px] font-black uppercase block opacity-80">Écart / Sous-effectif</span>
                <span className="text-base font-black font-mono">{etpGap.toFixed(2)} ETP</span>
              </div>
            </div>

            {isUnderstaffed ? (
              <div className="space-y-3 pt-2 text-justify">
                <p className="font-bold text-[#E30613] text-xs">
                  ⚠️ LE CONSTAT DE SOUS-EFFECTIF EST TECHNIQUEMENT ÉTABLI DE {Math.abs(etpGap).toFixed(2)} ETP ({understaffingPercentage}%).
                </p>
                <p>
                  Ce sous-effectif chronique signifie que la direction du CHU sous-dimensionne l'équipe de travail pour des motifs d'austérité budgétaire (EPRD). Les agentes compensent ce déficit permanent par un auto-remplacement délétère, un report des congés et des rappels constants sur repos.
                </p>
                <p className="font-bold text-gray-800">
                  Le Syndicat CGT exige l'ouverture immédiate de négociations pour le recrutement sur postes pérennes de {Math.abs(etpGap).toFixed(1)} équivalents temps plein supplémentaires afin d'alléger la charge de travail des hospitalier.e.s.
                </p>
              </div>
            ) : (
              <p className="font-bold text-emerald-700">
                L'effectif théorique actuel est suffisant au regard de la maquette déclarée. Restez vigilant.e.s sur le respect de cette maquette au quotidien par l'encadrement.
              </p>
            )}
          </div>
        </div>

        {/* CHU ACADEMIC MISSIONS NOTE */}
        <div className="border border-blue-200 bg-blue-50/20 p-4 rounded-xl text-xs space-y-1">
          <h4 className="font-black text-blue-950 uppercase text-[10px]">Note sur les obligations universitaires de notre CHU :</h4>
          <p className="text-blue-900 text-justify leading-relaxed">
            Le CH de Béthune, en tant qu'établissement de recours universitaire, a le devoir d'offrir un environnement de travail permettant l'<strong>enseignement</strong>, l'<strong>encadrement pédagogique</strong> des stagiaires, des internes et la <strong>recherche clinique</strong>. Ces missions, indispensables à l'excellence des soins, ne peuvent être accomplies au rabais dans des services en sous-effectif chronique où l'urgence du soin prend le pas sur la transmission.
          </p>
        </div>

        {/* SIGNATURE AREA */}
        <div className="pt-8 flex justify-between text-xs font-bold">
          <div>
            <p className="italic text-gray-500">Document technique d'alerte syndicale</p>
            <p>Généré via l'application Planning+ CGT CH de Béthune</p>
          </div>
          <div className="text-right space-y-1">
            <p className="uppercase text-[#E30613] font-black">Pour les Élu.e.s CGT du CH de Béthune</p>
            <p className="text-[10px] text-gray-400 font-normal">Fédération Santé & Action Sociale CGT</p>
            <div className="h-10"></div>
            <p className="border-t border-gray-300 pt-1">Signature & Cachet de l'Union</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SousEffectifService;
