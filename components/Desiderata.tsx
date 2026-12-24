
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';
import { getFrenchHolidays, isSchoolHoliday } from '../src/lib/holidayUtils';

interface DesiderataProps {
  state: AppState;
}

const Desiderata: React.FC<DesiderataProps> = ({ state }) => {
  const navigate = useNavigate();
  const user = state.user;
  const [selectedCA, setSelectedCA] = useState<Set<string>>(new Set());
  const [selectedRTT, setSelectedRTT] = useState<Set<string>>(new Set());
  const [selectionType, setSelectionType] = useState<'CA' | 'RTT'>('CA');
  const [use19RTT, setUse19RTT] = useState<boolean>(false);
  const [showCaExplanation, setShowCaExplanation] = useState(false);

  const year = 2026;
  const maxCA = 28;
  const maxRTT = use19RTT ? 19 : 7;

  // Calcul des jours fériés 2026
  const holidays = useMemo(() => getFrenchHolidays(year, state.config), [state.config]);

  const isSummerPeriod = (date: Date) => {
    const month = date.getMonth();
    const day = date.getDate();
    if (month > 5 && month < 8) return true;
    if (month === 5 && day >= 15) return true;
    if (month === 8 && day <= 15) return true;
    return false;
  };

  const isWinterPeriod = (date: Date) => {
    const month = date.getMonth();
    return month >= 10 || month <= 3;
  };

  const toDateStr = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const toggleDay = (dateStr: string) => {
    if (selectedCA.has(dateStr)) {
      const newCA = new Set(selectedCA);
      newCA.delete(dateStr);
      setSelectedCA(newCA);
    } else if (selectedRTT.has(dateStr)) {
      const newRTT = new Set(selectedRTT);
      newRTT.delete(dateStr);
      setSelectedRTT(newRTT);
    } else {
      if (selectionType === 'CA') {
        if (selectedCA.size < maxCA) {
          const newCA = new Set(selectedCA);
          newCA.add(dateStr);
          setSelectedCA(newCA);
        } else {
          alert(`Limite de ${maxCA} CA atteinte.`);
        }
      } else {
        if (selectedRTT.size < maxRTT) {
          const newRTT = new Set(selectedRTT);
          newRTT.add(dateStr);
          setSelectedRTT(newRTT);
        } else {
          alert(`Limite de ${maxRTT} RTT atteinte.`);
        }
      }
    }
  };

  const handleSendMail = () => {
    if (selectedCA.size === 0 && selectedRTT.size === 0) {
      alert("Veuillez sélectionner au moins une date.");
      return;
    }

    const sortedCA = (Array.from(selectedCA) as string[]).sort();
    const sortedRTT = (Array.from(selectedRTT) as string[]).sort();

    const formatDate = (ds: string) => new Date(ds).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

    const subject = encodeURIComponent(`Désidérata de congés ${year} - ${user?.pseudo || 'Agent'}`);
    let body = `Bonjour,\n\nVoici mes désidérata de congés pour l'année ${year} :\n\n`;
    
    if (sortedCA.length > 0) {
      body += `CONGÉS ANNUELS (CA) - ${sortedCA.length} jours :\n`;
      sortedCA.forEach(d => body += `- ${formatDate(d)}\n`);
      body += `\n`;
    }
    
    if (sortedRTT.length > 0) {
      body += `RTT - ${sortedRTT.length} jours :\n`;
      sortedRTT.forEach(d => body += `- ${formatDate(d)}\n`);
      body += `\n`;
    }

    body += `Merci d'en prendre connaissance pour l'organisation du service.\n\nCordialement,\n${user?.pseudo || 'L\'agent'}`;

    window.location.href = `mailto:?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const months = Array.from({ length: 12 }, (_, i) => new Date(year, i, 1));

  return (
    <div className="space-y-6 animate-fadeIn pb-32">
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Désidérata {year}</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-[3rem] text-white shadow-xl shadow-red-100 space-y-4 relative overflow-hidden group">
        <div className="relative z-10 flex items-start gap-4">
           <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 border border-white/20 shadow-lg">
              <i className="fa-solid fa-hand-fist text-xl"></i>
           </div>
           <div className="space-y-2">
              <h3 className="font-black text-xs uppercase tracking-widest leading-none border-b border-white/20 pb-2">Information Importante</h3>
              <p className="text-[11px] font-bold leading-relaxed text-justify">
                Les cadres ont l'objectif dicté par la direction de limiter le nombre d'agents partant en même temps en congés. <span className="underline decoration-2 underline-offset-2 uppercase font-black">Rien n'est réglementaire là-dedans !</span> Au contraire, vos droits aux congés sont prioritaires. Poser et tracer tes désidérata de congés grâce à cette page permet de résister à ce recul.
              </p>
           </div>
        </div>
        <i className="fa-solid fa-triangle-exclamation absolute -right-4 -bottom-4 text-8xl opacity-10 group-hover:rotate-12 transition-transform duration-700"></i>
      </div>

      <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 space-y-3">
        <div className="flex items-center gap-3 text-[#E30613]">
          <i className="fa-solid fa-circle-exclamation text-xl"></i>
          <h3 className="font-black text-[10px] uppercase tracking-widest">Rappel Légal</h3>
        </div>
        <p className="text-[10px] font-bold text-red-800 leading-relaxed italic">
          "Légalement les CA et RT se posent sur des jours ouvrés (tous les jours de la semaine, à l'exception des repos hebdomadaire et des jours fériés)."
        </p>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex flex-col gap-4">
           <div className="flex gap-2">
              <button 
                onClick={() => setSelectionType('CA')}
                className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectionType === 'CA' ? 'bg-green-600 text-white border-transparent shadow-lg' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
              >
                Poser CA ({selectedCA.size}/{maxCA})
              </button>
              <button 
                onClick={() => setSelectionType('RTT')}
                className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectionType === 'RTT' ? 'bg-purple-600 text-white border-transparent shadow-lg' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
              >
                Poser RTT ({selectedRTT.size}/{maxRTT})
              </button>
           </div>
           
           <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
             <span className="text-[9px] font-black text-gray-500 uppercase">Option : 19 RTT / an</span>
             <button 
               onClick={() => setUse19RTT(!use19RTT)}
               className={`w-12 h-6 rounded-full transition-colors relative ${use19RTT ? 'bg-purple-600' : 'bg-gray-300'}`}
             >
               <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${use19RTT ? 'left-7' : 'left-1'}`}></div>
             </button>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[8px] font-black uppercase border-t border-gray-50 pt-4">
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-100 rounded-full border border-orange-200"></div><span>Droit 3 sem. consécutives (15/06-15/09)</span></div>
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-50 rounded-full border border-blue-200"></div><span>Zone Fractionnement (Hiver)</span></div>
           <div className="flex items-center gap-2"><i className="fa-solid fa-graduation-cap text-blue-400"></i><span>Vacances Zone {state.config.schoolZone}</span></div>
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-100 rounded-sm"></div><span>Jours Fériés 2026</span></div>
        </div>

        <div className="flex justify-center pt-2 border-t border-gray-50">
          <button 
            onClick={() => setShowCaExplanation(true)}
            className="text-[10px] font-black text-[#E30613] uppercase tracking-widest flex items-center gap-2 py-2 px-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
          >
            <i className="fa-solid fa-circle-info text-xs"></i> Comment obtenir 28j de CA ?
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {months.map(m => {
          const daysInM = new Date(year, m.getMonth() + 1, 0).getDate();
          const days = Array.from({ length: daysInM }, (_, i) => new Date(year, m.getMonth(), i + 1));
          return (
            <div key={m.getMonth()} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h4 className="text-[11px] font-black uppercase text-gray-800 mb-4 border-b border-gray-50 pb-2 flex justify-between items-center">
                <span>{m.toLocaleString('fr-FR', { month: 'long' })}</span>
                <span className="text-[8px] opacity-30">{year}</span>
              </h4>
              <div className="grid grid-cols-7 gap-1">
                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((l, idx) => (
                  <div key={`${l}-${idx}`} className="text-[7px] font-black text-gray-300 text-center mb-1">{l}</div>
                ))}
                {Array.from({ length: (days[0].getDay() + 6) % 7 }).map((_, i) => <div key={i} />)}
                {days.map(d => {
                  const ds = toDateStr(d);
                  const isCA = selectedCA.has(ds);
                  const isRTT = selectedRTT.has(ds);
                  const summer = isSummerPeriod(d);
                  const winter = isWinterPeriod(d);
                  const isWeekend = d.getDay() === 0 || d.getDay() === 6;
                  const holidayName = holidays[ds];
                  const school = isSchoolHoliday(d, state.config);

                  return (
                    <div 
                      key={ds} 
                      onClick={() => !holidayName && toggleDay(ds)}
                      className={`
                        relative w-full aspect-square rounded-xl flex flex-col items-center justify-center text-[10px] font-black cursor-pointer transition-all border-2 overflow-hidden
                        ${isCA ? 'bg-green-600 text-white border-transparent shadow-md scale-105 z-10' : 
                          isRTT ? 'bg-purple-600 text-white border-transparent shadow-md scale-105 z-10' : 
                          holidayName ? 'bg-red-50 text-red-400 border-red-100 cursor-not-allowed opacity-60' :
                          summer ? 'bg-orange-50 text-orange-700 border-orange-100' : 
                          winter ? 'bg-blue-50 text-blue-700 border-blue-50' : 'bg-gray-50 text-gray-400 border-transparent'}
                        ${isWeekend && !isCA && !isRTT && !holidayName ? 'opacity-30' : ''}
                      `}
                    >
                      {d.getDate()}
                      {school && (
                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-blue-400/40 z-0"></div>
                      )}
                      {holidayName && (
                        <div className="absolute bottom-1 text-[5px] uppercase tracking-tighter truncate w-full text-center px-0.5">FÉRIÉ</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* FLOATING ACTION BUTTON - ENVOYER AU CADRE */}
      <div className="fixed bottom-[110px] right-4 md:right-[calc(50vw-256px+16px)] z-[70] print:hidden">
        <button 
          onClick={handleSendMail}
          className="bg-gradient-to-r from-[#E30613] to-red-600 text-white font-black text-[9px] uppercase tracking-widest px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all border border-white/20"
        >
          <i className="fa-solid fa-paper-plane text-xs"></i>
          <span>Envoyer au cadre</span>
        </button>
      </div>

      {showCaExplanation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[110] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 space-y-6 animate-fadeIn shadow-2xl overflow-y-auto max-h-[85vh] custom-scrollbar text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-2 text-green-600 shadow-sm border border-green-100">
              <i className="fa-solid fa-umbrella-beach text-2xl"></i>
            </div>
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight leading-tight">
              Comment obtenir tes <span className="text-green-600">28 jours</span> de CA ?
            </h3>
            
            <div className="space-y-4 text-left">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center font-black text-[10px] text-gray-900 shadow-sm">1</div>
                  <span className="text-[11px] font-black text-gray-700 uppercase">Base légale : 25 jours</span>
                </div>
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed pl-9">
                  C'est le nombre de CA de départ pour tout agent à temps plein (5 x l'obligation hebdomadaire).
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center font-black text-[10px] text-blue-600 shadow-sm">+2</div>
                  <span className="text-[11px] font-black text-blue-700 uppercase">Jours "Hiver"</span>
                </div>
                <p className="text-[10px] text-blue-600 font-bold leading-relaxed pl-9">
                  Si tu prends au moins <span className="font-black underline">6 jours</span> de CA en dehors de la période estivale (mai à octobre), l'administration <span className="font-black">doit</span> te créditer 2 jours bonus.
                </p>
              </div>

              <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center font-black text-[10px] text-red-600 shadow-sm">+1</div>
                  <span className="text-[11px] font-black text-red-700 uppercase">Jour supplémentaire</span>
                </div>
                <div className="text-[10px] text-red-700 font-bold leading-relaxed pl-9 space-y-2">
                  <p>L'agent qui fractionne ses congés annuels en au moins 3 périodes comprenant chacune au minimum 5 jours ouvrés, bénéficie d'1 jour de congé supplémentaire.</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-left">
              <div className="flex gap-3 items-start">
                <i className="fa-solid fa-triangle-exclamation text-amber-600 mt-1"></i>
                <div>
                  <p className="text-[11px] font-black text-amber-900 uppercase mb-1">Sois vigilant !</p>
                  <p className="text-[10px] text-amber-800 font-bold leading-relaxed">
                    Vérifie bien que ton cadre saisit tes congés en respectant ces périodes. Beaucoup d'agents perdent ces jours bonus par manque de vigilance.
                  </p>
                </div>
              </div>
            </div>

            {(state.config.enabledFeatures?.tract_conges ?? true) && (
              <a 
                href="https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-file-pdf"></i> Voir le tract complet
              </a>
            )}

            <button 
              onClick={() => setShowCaExplanation(false)}
              className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              Fermer <i className="fa-solid fa-check-circle ml-1"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Desiderata;
