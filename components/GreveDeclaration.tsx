
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState, WorkPreset, ShiftType } from '../types';

interface GreveDeclarationProps {
  state: AppState;
}

interface StrikeDetail {
  type: 'full' | 'hours';
  start?: string;
  end?: string;
}

const GreveDeclaration: React.FC<GreveDeclarationProps> = ({ state }) => {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedStrikes, setSelectedStrikes] = useState<Record<string, StrikeDetail>>({});
  const [editingDate, setEditingDate] = useState<string | null>(null);
  
  // Temp state for editing
  const [tempType, setTempType] = useState<'full' | 'hours'>('full');
  const [tempStart, setTempStart] = useState('08:00');
  const [tempEnd, setTempEnd] = useState('16:00');

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (new Date(year, month, 1).getDay() + 6) % 7;

  const toDateStr = (d: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  };

  const entriesMap = useMemo(() => {
    const map: Record<string, WorkPreset> = {};
    state.entries.forEach(e => {
      const p = state.presets.find(pr => pr.id === e.presetId);
      if (p && (p.type === ShiftType.WORK || p.type === ShiftType.NIGHT)) {
        map[e.date] = p;
      }
    });
    return map;
  }, [state.entries, state.presets]);

  const handleDayClick = (day: number) => {
    const dateStr = toDateStr(day);
    const preset = entriesMap[dateStr];
    if (!preset) return;

    setEditingDate(dateStr);
    const existing = selectedStrikes[dateStr];
    if (existing) {
      setTempType(existing.type);
      setTempStart(existing.start || preset.startTime);
      setTempEnd(existing.end || preset.endTime);
    } else {
      setTempType('full');
      setTempStart(preset.startTime);
      setTempEnd(preset.endTime);
    }
  };

  const saveStrike = () => {
    if (editingDate) {
      setSelectedStrikes(prev => ({
        ...prev,
        [editingDate]: {
          type: tempType,
          start: tempType === 'hours' ? tempStart : undefined,
          end: tempType === 'hours' ? tempEnd : undefined
        }
      }));
      setEditingDate(null);
    }
  };

  const removeStrike = (date: string) => {
    setSelectedStrikes(prev => {
      const next = { ...prev };
      delete next[date];
      return next;
    });
    setEditingDate(null);
  };

  const handleSendMail = () => {
    const strikes = Object.entries(selectedStrikes).sort((a, b) => a[0].localeCompare(b[0]));
    if (strikes.length === 0) {
      alert("Veuillez sélectionner au moins une période de grève.");
      return;
    }

    const subject = encodeURIComponent(`Déclaration d'intention de grève - ${state.user?.pseudo || 'Agent'}`);
    let body = `Madame, Monsieur,\n\n`;
    body += `Conformément à la réglementation, je vous informe de mon intention de participer au mouvement de grève aux dates et horaires suivants :\n\n`;
    
    strikes.forEach(([date, detail]: [string, StrikeDetail]) => {
      const d = new Date(date);
      const dateFmt = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      if (detail.type === 'full') {
        body += `- Le ${dateFmt} : Journée entière\n`;
      } else {
        body += `- Le ${dateFmt} : de ${detail.start} à ${detail.end}\n`;
      }
    });

    body += `\nCordialement,\n\n${state.user?.pseudo || ''} ${state.user?.lastName || ''}\n${state.user?.profession || ''}\n${state.user?.service || ''}`;

    window.location.href = `mailto:?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-32 pt-2">
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Déclaration de grève</h2>
        <div className="w-10"></div>
      </div>

      {/* INFORMATION RETENUE SALAIRE */}
      <div className="px-6 text-center">
        <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 shadow-sm relative overflow-hidden">
          <p className="text-[11px] font-black text-[#E30613] leading-relaxed uppercase tracking-tight relative z-10">
            "La retenue de salaire pour grève est 1/30è pour une journée, 1/60è pour une demi-journée, 1/151,67è par heure. Si le mouvement est très fort nous pouvons obtenir le paiement des jours de grève."
          </p>
          <i className="fa-solid fa-coins absolute -right-4 -bottom-4 text-6xl opacity-5"></i>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] shadow-md border border-gray-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-50 text-[#E30613] rounded-xl flex items-center justify-center shadow-sm">
            <i className="fa-solid fa-megaphone"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Mes intentions de grève</h3>
        </div>
        <p className="text-[10px] font-bold text-gray-500 leading-relaxed italic">
          Clique sur les jours travaillés de ton planning (en filigrane) pour définir tes heures de grève.
        </p>

        <div className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl">
          <button onClick={() => setCurrentMonth(new Date(year, month - 1))} className="p-2 text-gray-400"><i className="fa-solid fa-chevron-left"></i></button>
          <span className="font-black text-xs uppercase text-gray-700">{currentMonth.toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}</span>
          <button onClick={() => setCurrentMonth(new Date(year, month + 1))} className="p-2 text-gray-400"><i className="fa-solid fa-chevron-right"></i></button>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((l, idx) => (
            <div key={`${l}-${idx}`} className="text-[9px] font-black text-gray-300 text-center mb-1">{l}</div>
          ))}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={i} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = toDateStr(dayNum);
            const preset = entriesMap[dateStr];
            const strike = selectedStrikes[dateStr];
            
            return (
              <div 
                key={dayNum} 
                onClick={() => handleDayClick(dayNum)}
                className={`
                  relative w-full aspect-square rounded-xl flex flex-col items-center justify-center text-[10px] font-black transition-all border-2 
                  ${preset ? 'cursor-pointer' : 'opacity-20 pointer-events-none'}
                  ${strike ? 'bg-[#E30613] text-white border-transparent shadow-md' : 'bg-gray-50 text-gray-400 border-transparent'}
                `}
              >
                <span>{dayNum}</span>
                {preset && !strike && (
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] opacity-10 uppercase tracking-tighter overflow-hidden font-black">
                    {preset.shortLabel}
                  </span>
                )}
                {strike && (
                  <div className="absolute bottom-1 text-[5px] uppercase font-black">
                    {strike.type === 'full' ? '100%' : `${strike.start}-${strike.end}`}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {editingDate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-[3rem] sm:rounded-[3rem] p-8 animate-slideUp shadow-2xl space-y-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-black text-sm uppercase tracking-tight text-gray-800">Grève du {new Date(editingDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</h3>
              <button onClick={() => setEditingDate(null)} className="p-2 text-gray-300"><i className="fa-solid fa-times"></i></button>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setTempType('full')}
                className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase border-2 transition-all ${tempType === 'full' ? 'bg-red-50 border-[#E30613] text-[#E30613]' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
              >
                Jour entier
              </button>
              <button 
                onClick={() => setTempType('hours')}
                className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase border-2 transition-all ${tempType === 'hours' ? 'bg-red-50 border-[#E30613] text-[#E30613]' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
              >
                Heures spécifiques
              </button>
            </div>

            {tempType === 'hours' && (
              <div className="grid grid-cols-2 gap-4 animate-fadeIn">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Début de grève</label>
                  <input type="time" value={tempStart} onChange={e => setTempStart(e.target.value)} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Fin de grève</label>
                  <input type="time" value={tempEnd} onChange={e => setTempEnd(e.target.value)} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none" />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2">
              <button onClick={saveStrike} className="w-full bg-[#E30613] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg">Enregistrer cette période</button>
              {selectedStrikes[editingDate] && (
                <button onClick={() => removeStrike(editingDate)} className="w-full text-red-400 font-black text-[10px] uppercase">Retirer cette journée</button>
              )}
            </div>
          </div>
        </div>
      )}

      {Object.keys(selectedStrikes).length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-50 via-gray-50/95 to-transparent z-[90]">
          <div className="max-w-lg mx-auto">
            <button 
              onClick={handleSendMail}
              className="w-full bg-gray-900 text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-gray-700"
            >
              Envoyer aux cadres ({Object.keys(selectedStrikes).length}j) <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}

      <div className="bg-red-50 p-8 rounded-[3rem] border-2 border-dashed border-red-200 space-y-4 text-center">
        <p className="text-[9px] text-red-800 font-bold uppercase tracking-widest leading-relaxed">
          "LA GRÈVE EST UN DROIT CONSTITUTIONNEL. DÉCLARER TON INTENTION PERMET À L'ADMINISTRATION D'ORGANISER LA CONTINUITÉ, AU CH IL FAUT TE DECLARER 48h AVANT TA PRISE DE POSTE (LA DECLARATION PAR MAIL EST REGLEMENTAIRE) MAIS CELA NE T'OBLIGE PAS À FAIRE GRÈVE SI TU CHANGES D'AVIS LE JOUR J."
        </p>
      </div>
    </div>
  );
};

export default GreveDeclaration;
