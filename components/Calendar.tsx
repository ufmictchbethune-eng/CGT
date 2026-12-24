
import React, { useState, useMemo, useEffect } from 'react';
import { AppState, WorkPreset, ShiftType, PublicEvent, DayEntry, ViewMode } from '../types';
import { getFrenchHolidays, isSchoolHoliday, getWeekNumber } from '../src/lib/holidayUtils';
import { GlobalSearch } from './GlobalSearch.tsx';

interface CalendarProps {
  state: AppState;
  publicEvents: PublicEvent[];
  onAdd: (date: string, presetId: string, overtime?: number, recovery?: number, paidOvertimeHours?: number, isAstreinte?: boolean) => void;
  onRemove: (date: string) => void;
  onUpdatePresets: (presets: WorkPreset[]) => void;
  onDismissOnboarding?: () => void;
}

const Legend: React.FC<{ zone?: string }> = ({ zone }) => (
  <div className="flex flex-wrap gap-4 justify-center bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-gray-100 mt-2 mb-4 relative z-10">
    <div className="flex items-center gap-2">
      <div className="w-6 h-1.5 bg-blue-400/60 rounded-full"></div>
      <span className="text-[9px] font-black uppercase text-gray-500 tracking-tighter">
        Vacances {zone && zone !== 'none' ? `Zone ${zone}` : 'Scolaires'}
      </span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-6 h-1.5 bg-green-400/60 rounded-full"></div>
      <span className="text-[9px] font-black uppercase text-gray-500 tracking-tighter">Jours Fériés</span>
    </div>
  </div>
);

const Calendar: React.FC<CalendarProps> = ({ state, publicEvents, onAdd, onDismissOnboarding }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>(state.config.defaultView || 'month');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedPublicEvents, setSelectedPublicEvents] = useState<PublicEvent[]>([]);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(!state.hasSeenOnboarding);
  const [modalTab, setModalTab] = useState<'presets' | 'adjustments'>('presets');
  const [tempHsAdd, setTempHsAdd] = useState<string>("0");
  const [tempHsRec, setTempHsRec] = useState<string>("0");
  const [tempHsPaid, setTempHsPaid] = useState<string>("0");
  const [tempAstreinte, setTempAstreinte] = useState<boolean>(false);

  useEffect(() => {
    if (selectedPublicEvents.length === 0) setIsDescriptionExpanded(false);
  }, [selectedPublicEvents]);

  const toDateStr = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const holidays = useMemo(() => getFrenchHolidays(currentDate.getFullYear(), state.config), [currentDate.getFullYear(), state.config]);
  const getFullEntryForDate = (date: string) => state.entries.find(e => e.date === date);

  const linkify = (text: string) => {
    if (!text) return null;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split(urlRegex).map((part, i) => {
      if (part.startsWith('http')) {
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-[#E30613] font-black underline hover:text-red-700 break-all" onClick={(e) => e.stopPropagation()}>
            {part}
          </a>
        );
      }
      return part;
    });
  };

  const currentMonthEvents = useMemo(() => {
    const y = currentDate.getFullYear();
    const m = String(currentDate.getMonth() + 1).padStart(2, '0');
    const prefix = `${y}-${m}`;
    return publicEvents
      .filter(ev => ev.date.startsWith(prefix))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [publicEvents, currentDate]);

  const currentWeekEvents = useMemo(() => {
    const start = new Date(currentDate);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1);
    start.setHours(0, 0, 0, 0);
    start.setDate(diff);
    
    const weekDates = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return toDateStr(d);
    });

    return publicEvents
      .filter(ev => weekDates.includes(ev.date))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [publicEvents, currentDate]);

  useEffect(() => {
    if (viewMode === 'year' && currentDate.getFullYear() === new Date().getFullYear()) {
      const currentMonth = new Date().getMonth();
      setTimeout(() => {
        const element = document.getElementById(`month-${currentMonth}`);
        if (element) {
          const offset = 100; // Adjust for header
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [viewMode]);

  const openModal = (dateStr: string) => {
    const entry = getFullEntryForDate(dateStr);
    setSelectedDate(dateStr);
    setTempHsAdd((entry?.overtimeHours || 0).toString());
    setTempHsRec((entry?.recoveryHours || 0).toString());
    setTempHsPaid((entry?.paidOvertimeHours || 0).toString());
    setTempAstreinte(entry?.isAstreinteIntervention || false);
    setModalTab('presets'); 
  };

  const handleSaveDay = (presetId?: string) => {
    if (selectedDate) {
      const entry = getFullEntryForDate(selectedDate);
      const finalPresetId = presetId || entry?.presetId || '1';
      onAdd(selectedDate, finalPresetId, parseFloat(tempHsAdd) || 0, parseFloat(tempHsRec) || 0, parseFloat(tempHsPaid) || 0, tempAstreinte);
      setSelectedDate(null);
    }
  };

  const handleDismissWelcome = () => {
    setShowWelcomeModal(false);
    if (onDismissOnboarding) onDismissOnboarding();
  };

  const cgtPresets = state.presets.filter(p => ['CH', 'M12L'].includes(p.shortLabel));
  const workPresets = state.presets.filter(p => [ShiftType.WORK, ShiftType.NIGHT, ShiftType.FORMATION, ShiftType.SYNDICAL, ShiftType.FORMATION_SYNDICALE].includes(p.type) && !['CH', 'M12L'].includes(p.shortLabel));
  const restPresets = state.presets.filter(p => ![ShiftType.WORK, ShiftType.NIGHT, ShiftType.FORMATION, ShiftType.SYNDICAL, ShiftType.FORMATION_SYNDICALE].includes(p.type) && !['CH', 'M12L'].includes(p.shortLabel));

  const renderDayCell = (d: Date, mode: ViewMode = 'year') => {
    const dateStr = toDateStr(d);
    const entry = getFullEntryForDate(dateStr);
    const preset = entry ? state.presets.find(p => p.id === entry.presetId) : null;
    const isToday = toDateStr(new Date()) === dateStr;
    const holidayName = holidays[dateStr];
    const schoolHoliday = isSchoolHoliday(d, state.config);
    const isMonthView = mode === 'month';
    const isYearView = mode === 'year';

    const dayPublicEvents = publicEvents.filter(ev => ev.date === dateStr);

    return (
      <div 
        key={dateStr} 
        onClick={() => openModal(dateStr)}
        className={`relative w-full ${isMonthView ? 'aspect-[2/3]' : 'aspect-square'} rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all border-2 overflow-hidden
          ${preset ? (preset.color || 'bg-blue-100 text-blue-700 border-blue-200').split(' ')[0] + ' ' + (preset.color || '').split(' ')[1] : 'bg-gray-50 text-gray-400 border-transparent'}
          ${isToday ? 'border-[#E30613] scale-105 z-10 shadow-md' : 'border-transparent'}
          ${holidayName && !preset ? 'bg-blue-50 text-blue-500' : ''}`}
      >
        <span className={`absolute ${schoolHoliday || holidayName ? 'top-1.5' : 'top-0.5'} left-1 font-black leading-none ${preset ? 'text-[8px] opacity-40' : 'text-[10px]'}`}>
          {d.getDate()}
        </span>
        
        {schoolHoliday && <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400/60 z-0"></div>}
        {holidayName && <div className={`absolute left-0 right-0 h-1 bg-green-400/60 z-0 ${schoolHoliday ? 'top-1' : 'top-0'}`}></div>}
        
        {!preset && <span className="absolute inset-0 flex items-center justify-center text-gray-200/50 font-black text-xl pointer-events-none select-none z-0">?</span>}
        
        {preset && <span className={`${isMonthView ? 'text-[13px]' : 'text-[10px]'} font-black uppercase tracking-tighter truncate w-full text-center mt-0.5 relative z-10`}>{preset.shortLabel}</span>}
        
        {dayPublicEvents.length > 0 && (
          <div 
            onClick={(e) => { e.stopPropagation(); setSelectedPublicEvents(dayPublicEvents); }}
            className="absolute bottom-0 left-0 right-0 bg-[#E30613] text-white text-[6px] font-black uppercase py-0.5 text-center animate-pulse z-20"
          >
            {dayPublicEvents[0].title.split(' ')[0]}{dayPublicEvents.length > 1 ? '+' : ''}
          </div>
        )}

        {(isMonthView || isYearView) && entry && (
          <div className={`flex flex-col items-center absolute ${dayPublicEvents.length > 0 ? 'top-4' : 'bottom-2'} w-full leading-none ${isYearView ? 'scale-[0.65] origin-bottom' : 'scale-90'} z-10`}>
            {(entry.overtimeHours || 0) > 0 && <span className="text-[7px] font-black text-amber-600">+{entry.overtimeHours}h</span>}
            {(entry.recoveryHours || 0) > 0 && <span className="text-[7px] font-black text-blue-600">-{entry.recoveryHours}h</span>}
            {(entry.paidOvertimeHours || 0) > 0 && <span className="text-[7px] font-black text-emerald-600">P{entry.paidOvertimeHours}h</span>}
          </div>
        )}
      </div>
    );
  };

  const renderYearView = () => {
    const year = currentDate.getFullYear();
    const months = Array.from({ length: 12 }, (_, i) => new Date(year, i, 1));
    return (
      <div className="flex flex-col gap-8 animate-fadeIn">
        <div className="flex justify-between items-center bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden">
          <button onClick={() => setCurrentDate(new Date(year - 1, 0, 1))} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform relative z-10"><i className="fa-solid fa-chevron-left"></i></button>
          <div className="text-center relative z-10">
            <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Année {year}</h3>
            {year === new Date().getFullYear() && <span className="text-[8px] font-black text-[#E30613] uppercase tracking-[0.2em]">Année Actuelle</span>}
          </div>
          <button onClick={() => setCurrentDate(new Date(year + 1, 0, 1))} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform relative z-10"><i className="fa-solid fa-chevron-right"></i></button>
        </div>
        <Legend zone={state.config.schoolZone} />
        {months.map(m => (
          <div key={m.getMonth()} id={`month-${m.getMonth()}`} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden">
            <h4 className="text-[12px] font-black uppercase text-gray-800 mb-4 border-b-2 border-red-50 pb-2 flex justify-between items-center cursor-pointer relative z-10" onClick={() => { setViewMode('month'); setCurrentDate(m); }}>
              <span>{m.toLocaleString('fr-FR', { month: 'long' })}</span>
              <i className="fa-solid fa-expand text-[10px] opacity-30"></i>
            </h4>
            <div className="grid grid-cols-[20px_repeat(7,1fr)] gap-1 relative z-10">
              <div />
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((l, idx) => (<div key={`${l}-${idx}`} className="text-[9px] font-black text-gray-300 text-center mb-1">{l}</div>))}
              {Array.from({ length: Math.ceil(((new Date(year, m.getMonth(), 1).getDay() + 6) % 7 + new Date(year, m.getMonth() + 1, 0).getDate()) / 7) }).map((_, rowIndex) => {
                const startOffset = (new Date(year, m.getMonth(), 1).getDay() + 6) % 7;
                const monthDaysCount = new Date(year, m.getMonth() + 1, 0).getDate();
                let firstDateOfRow: Date | null = null;
                for (let i = 0; i < 7; i++) {
                  const dayIdx = rowIndex * 7 + i - startOffset;
                  if (dayIdx >= 0 && dayIdx < monthDaysCount) {
                    if (!firstDateOfRow) firstDateOfRow = new Date(year, m.getMonth(), dayIdx + 1);
                  }
                }
                if (!firstDateOfRow && rowIndex === 0) firstDateOfRow = new Date(year, m.getMonth(), 1);
                const weekNum = firstDateOfRow ? getWeekNumber(firstDateOfRow) : '';
                return (
                  <React.Fragment key={rowIndex}>
                    <div className="flex items-center justify-center text-[8px] font-black text-gray-300 bg-gray-50/30 rounded-md h-full">
                      {weekNum}
                    </div>
                    {Array.from({ length: 7 }).map((_, colIndex) => {
                      const dayIdx = rowIndex * 7 + colIndex - startOffset;
                      if (dayIdx >= 0 && dayIdx < monthDaysCount) {
                        return renderDayCell(new Date(year, m.getMonth(), dayIdx + 1), 'year');
                      }
                      return <div key={`empty-${rowIndex}-${colIndex}`} />;
                    })}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderMonthView = () => {
    const m = currentDate.getMonth();
    const y = currentDate.getFullYear();
    const days = Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => new Date(y, m, i + 1));
    return (
      <div className="space-y-6">
        <div className="bg-white p-4 sm:p-6 rounded-[3rem] shadow-sm border border-gray-100 animate-fadeIn w-full relative overflow-hidden">
          <div className="flex justify-between items-center mb-6 px-2 relative z-10">
            <button onClick={() => setCurrentDate(new Date(y, m - 1, 1))} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400"><i className="fa-solid fa-chevron-left"></i></button>
            <div className="text-center">
               <h3 className="text-lg font-black uppercase text-gray-800 leading-tight">{currentDate.toLocaleString('fr-FR', { month: 'long' })}</h3>
               <span className="text-[9px] font-black text-[#E30613] tracking-widest">{y}</span>
            </div>
            <button onClick={() => setCurrentDate(new Date(y, m + 1, 1))} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400"><i className="fa-solid fa-chevron-right"></i></button>
          </div>
          <Legend zone={state.config.schoolZone} />
          <div className="grid grid-cols-[25px_repeat(7,1fr)] gap-1.5 sm:gap-2 relative z-10">
            <div />
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((l, idx) => (<div key={`${l}-${idx}`} className="text-[10px] font-black text-gray-300 text-center mb-2">{l}</div>))}
            {Array.from({ length: Math.ceil(((new Date(y, m, 1).getDay() + 6) % 7 + days.length) / 7) }).map((_, rowIndex) => {
              const startOffset = (new Date(y, m, 1).getDay() + 6) % 7;
              let firstDateOfRow: Date | null = null;
              for (let i = 0; i < 7; i++) {
                const dayIdx = rowIndex * 7 + i - startOffset;
                if (dayIdx >= 0 && dayIdx < days.length) {
                  if (!firstDateOfRow) firstDateOfRow = days[dayIdx];
                }
              }
              if (!firstDateOfRow && rowIndex === 0) firstDateOfRow = new Date(y, m, 1);
              const weekNum = firstDateOfRow ? getWeekNumber(firstDateOfRow) : '';
              return (
                <React.Fragment key={rowIndex}>
                  <div className="flex items-center justify-center text-[9px] font-black text-gray-300 bg-gray-50/50 rounded-lg h-full min-h-[30px]">
                    {weekNum}
                  </div>
                  {Array.from({ length: 7 }).map((_, colIndex) => {
                    const dayIdx = rowIndex * 7 + colIndex - startOffset;
                    if (dayIdx >= 0 && dayIdx < days.length) {
                      return renderDayCell(days[dayIdx], 'month');
                    }
                    return <div key={`empty-${rowIndex}-${colIndex}`} />;
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {currentMonthEvents.length > 0 && (
          <div className="bg-white p-6 rounded-[3rem] shadow-sm border border-gray-100 animate-fadeIn space-y-4 mt-6">
            <div className="flex items-center gap-3 border-b border-gray-50 pb-3">
              <div className="w-8 h-8 bg-red-50 text-[#E30613] rounded-xl flex items-center justify-center shadow-sm">
                <i className="fa-solid fa-calendar-days text-xs"></i>
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-900">L'Inf@genda du mois</h4>
            </div>
            <div className="space-y-2">
              {currentMonthEvents.map((ev) => {
                const dateParts = ev.date.split('-');
                const d = new Date(Number(dateParts[0]), Number(dateParts[1]) - 1, Number(dateParts[2]));
                const day = d.getDate();
                const dayName = d.toLocaleDateString('fr-FR', { weekday: 'short' });
                return (
                  <button 
                    key={ev.id}
                    onClick={() => setSelectedPublicEvents([ev])}
                    className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-red-50 transition-colors text-left group"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex flex-col items-center justify-center border border-gray-100 shadow-sm shrink-0 group-hover:border-red-200">
                      <span className="text-[7px] font-black text-[#E30613] uppercase leading-none mb-0.5">{dayName}</span>
                      <span className="text-[14px] font-black text-gray-900 leading-none">{day}</span>
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h5 className="text-[11px] font-black text-gray-800 uppercase truncate leading-tight">{ev.title}</h5>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5">Clique pour voir les détails</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-[10px] text-gray-300 group-hover:text-red-300"></i>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderWeekView = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    const weekDays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      return d;
    });
    return (
      <div className="space-y-4 animate-fadeIn">
        <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
           <button onClick={() => { const d = new Date(currentDate); d.setDate(d.getDate() - 7); setCurrentDate(d); }} className="p-2 relative z-10"><i className="fa-solid fa-chevron-left"></i></button>
           <h3 className="font-black text-xs uppercase tracking-widest text-gray-800 text-center relative z-10">
             Semaine {getWeekNumber(currentDate)} - du {weekDays[0].getDate()} {weekDays[0].toLocaleString('fr-FR', { month: 'short' })} au {weekDays[6].getDate()} {weekDays[6].toLocaleString('fr-FR', { month: 'short' })}
           </h3>
           <button onClick={() => { const d = new Date(currentDate); d.setDate(d.getDate() + 7); setCurrentDate(d); }} className="p-2 relative z-10"><i className="fa-solid fa-chevron-right"></i></button>
        </div>
        {weekDays.map(d => {
          const dateStr = toDateStr(d);
          const entry = getFullEntryForDate(dateStr);
          const preset = entry ? state.presets.find(p => p.id === entry.presetId) : null;
          const holiday = holidays[dateStr];
          const schoolHoliday = isSchoolHoliday(d, state.config);
          return (
            <div key={dateStr} onClick={() => openModal(dateStr)} className={`p-5 rounded-[2.5rem] border-2 flex items-center justify-between transition-all active:scale-95 ${preset ? preset.color + ' shadow-sm' : 'bg-white text-gray-400 border-gray-50'}`}>
              <div className="flex items-center gap-4">
                <div className="text-center min-w-[40px]">
                  <div className="text-[9px] font-black uppercase opacity-60 leading-none">{d.toLocaleString('fr-FR', { weekday: 'short' })}</div>
                  <div className="text-lg font-black leading-tight">{d.getDate()}</div>
                </div>
                <div className="h-8 w-px bg-current/10"></div>
                <div>
                  <div className="text-xs font-black uppercase tracking-tight">
                    {preset ? preset.label : (holiday ? `Férié : ${holiday}` : 'Horaire ou repos à saisir')}
                  </div>
                  {preset && <div className="text-[9px] font-bold opacity-60">{preset.startTime} - {preset.endTime} ({preset.durationHours}h)</div>}
                  {schoolHoliday && <div className="text-[7px] font-black text-blue-500 uppercase mt-0.5">Vacances Zone {state.config.schoolZone}</div>}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                {holiday && <div className="bg-red-500 text-white text-[7px] font-black px-2 py-1 rounded-full uppercase tracking-widest shadow-sm">FÉRIÉ</div>}
                {entry && (entry.overtimeHours || entry.recoveryHours || entry.paidOvertimeHours) ? (
                   <div className="flex gap-1">
                      {entry.overtimeHours ? <span className="bg-amber-100 text-amber-700 text-[8px] font-black px-1.5 py-0.5 rounded-md">+{entry.overtimeHours}h</span> : null}
                      {entry.recoveryHours ? <span className="bg-blue-100 text-blue-700 text-[8px] font-black px-1.5 py-0.5 rounded-md">-{entry.recoveryHours}h</span> : null}
                      {entry.paidOvertimeHours ? <span className="bg-emerald-100 text-emerald-700 text-[8px] font-black px-1.5 py-0.5 rounded-md">P{entry.paidOvertimeHours}h</span> : null}
                   </div>
                ) : null}
              </div>
            </div>
          );
        })}

        {currentWeekEvents.length > 0 && (
          <div className="bg-white p-6 rounded-[3rem] shadow-sm border border-gray-100 animate-fadeIn space-y-4 mt-6">
            <div className="flex items-center gap-3 border-b border-gray-50 pb-3">
              <div className="w-8 h-8 bg-red-50 text-[#E30613] rounded-xl flex items-center justify-center shadow-sm">
                <i className="fa-solid fa-calendar-week text-xs"></i>
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-900">L'Inf@genda de la semaine</h4>
            </div>
            <div className="space-y-2">
              {currentWeekEvents.map((ev) => {
                const dateParts = ev.date.split('-');
                const d = new Date(Number(dateParts[0]), Number(dateParts[1]) - 1, Number(dateParts[2]));
                const day = d.getDate();
                const dayName = d.toLocaleDateString('fr-FR', { weekday: 'short' });
                return (
                  <button 
                    key={ev.id}
                    onClick={() => setSelectedPublicEvents([ev])}
                    className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-red-50 transition-colors text-left group"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex flex-col items-center justify-center border border-gray-100 shadow-sm shrink-0 group-hover:border-red-200">
                      <span className="text-[7px] font-black text-[#E30613] uppercase leading-none mb-0.5">{dayName}</span>
                      <span className="text-[14px] font-black text-gray-900 leading-none">{day}</span>
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h5 className="text-[11px] font-black text-gray-800 uppercase truncate leading-tight">{ev.title}</h5>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5">Clique pour voir les détails</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-[10px] text-gray-300 group-hover:text-red-300"></i>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderDayView = () => {
    const dateStr = toDateStr(currentDate);
    const entry = getFullEntryForDate(dateStr);
    const preset = entry ? state.presets.find(p => p.id === entry.presetId) : null;
    const holiday = holidays[dateStr];
    const schoolHoliday = isSchoolHoliday(currentDate, state.config);
    return (
      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 animate-fadeIn space-y-8 relative overflow-hidden">
        <div className="flex justify-between items-center relative z-10">
           <button onClick={() => { const d = new Date(currentDate); d.setDate(d.getDate() - 1); setCurrentDate(d); }} className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center"><i className="fa-solid fa-chevron-left"></i></button>
           <div className="text-center">
             <div className="text-[10px] font-black text-[#E30613] uppercase tracking-[0.2em] mb-1">{currentDate.getFullYear()}</div>
             <h3 className="text-2xl font-black text-gray-900 uppercase leading-none">{currentDate.toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
           </div>
           <button onClick={() => { const d = new Date(currentDate); d.setDate(d.getDate() + 1); setCurrentDate(d); }} className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center"><i className="fa-solid fa-chevron-right"></i></button>
        </div>
        <div className="flex flex-col items-center py-6 relative z-10">
           {preset ? (<div className={`w-32 h-32 rounded-[2.5rem] flex items-center justify-center text-4xl font-black ${preset.color} shadow-xl border-4 border-white`}>{preset.shortLabel}</div>) 
                   : (<div className="w-32 h-32 rounded-[2.5rem] bg-gray-50 flex items-center justify-center text-gray-200 text-4xl font-black border-4 border-dashed border-gray-100">?</div>)}
           <div className="mt-6 text-center space-y-2">
              <h4 className="font-black text-xl uppercase tracking-tighter text-gray-800">{preset ? preset.label : 'Horaire ou repos à saisir'}</h4>
              <div className="flex flex-col gap-1 items-center">
                {holiday && <span className="text-[9px] font-black text-red-500 uppercase bg-red-50 px-3 py-1 rounded-full border border-red-100 tracking-widest">JOUR FÉRIÉ : {holiday}</span>}
                {schoolHoliday && <span className="text-[9px] font-black text-blue-500 uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-100 tracking-widest">VACANCES SCOLAIRES ZONE {state.config.schoolZone}</span>}
              </div>
           </div>
        </div>
        {entry && (entry.overtimeHours || entry.recoveryHours || entry.paidOvertimeHours) ? (
           <div className="bg-gray-50/80 backdrop-blur-sm p-6 rounded-[2.5rem] border border-gray-100 space-y-3 relative z-10">
              <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Ajustements du jour</h5>
              <div className="flex justify-center gap-4">
                 {entry.overtimeHours ? <div className="text-center"><div className="text-xs font-black text-amber-600">+{entry.overtimeHours}h</div><div className="text-[7px] font-bold text-gray-400 uppercase tracking-tight">Heures Sup</div></div> : null}
                 {entry.recoveryHours ? <div className="text-center"><div className="text-xs font-black text-blue-600">-{entry.recoveryHours}h</div><div className="text-[7px] font-bold text-gray-400 uppercase tracking-tight">Récup</div></div> : null}
                 {entry.paidOvertimeHours ? <div className="text-center"><div className="text-xs font-black text-emerald-600">P{entry.paidOvertimeHours}h</div><div className="text-[7px] font-bold text-gray-400 uppercase tracking-tight">Payées</div></div> : null}
              </div>
           </div>
        ) : null}
        <button onClick={() => openModal(dateStr)} className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all relative z-10">Saisir ou Modifier</button>
      </div>
    );
  };

  return (
    <div className="pb-20 relative w-full">
       <div className="flex flex-col gap-4 mb-6">
        <div className="flex bg-gray-100 p-1 rounded-2xl overflow-x-auto no-scrollbar">
          {(['year', 'month', 'week', 'day'] as ViewMode[]).map((mode) => (
            <button 
              key={mode} 
              onClick={() => {
                if (mode === 'year') setCurrentDate(new Date());
                setViewMode(mode);
              }} 
              className={`flex-1 min-w-[60px] py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${viewMode === mode ? 'bg-white text-[#E30613] shadow-sm' : 'text-gray-400'}`}
            >
              {mode === 'year' ? 'Année' : mode === 'month' ? 'Mois' : mode === 'week' ? 'Semaine' : 'Jour'}
            </button>
          ))}
        </div>
        <p className="text-xs sm:text-sm font-black text-center text-[#E30613] tracking-wider px-4 leading-snug">
          {state.config.calendarTopMessage || "Proposé par la CGT, 1er syndicat au CH de Béthune et dans les hôpitaux."}
        </p>
        <GlobalSearch state={state} publicEvents={publicEvents} />
      </div>
      {viewMode === 'year' && renderYearView()}
      {viewMode === 'month' && renderMonthView()}
      {viewMode === 'week' && renderWeekView()}
      {viewMode === 'day' && renderDayView()}

      {/* BOUTON DÉSERTS MÉDICAUX */}
      {(state.config.enabledFeatures?.bubble_deserts ?? true) && (
        <div className="fixed bottom-[165px] right-4 md:right-[calc(50vw-256px+16px)] z-[70] print:hidden">
          <a 
            href={state.config.bubbleDesertsUrl || "https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-[#E30613]/20 text-[#E30613] font-black text-[9px] uppercase tracking-widest px-3.5 py-2 rounded-full shadow-2xl flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all hover:bg-red-50"
          >
            <i className="fa-solid fa-file-pdf text-xs text-[#E30613]"></i>
            <span>{state.config.bubbleDesertsTitle || "Déserts Médicaux"}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E30613] animate-pulse shrink-0"></span>
          </a>
        </div>
      )}

      {showWelcomeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-6">
          <div className="w-full max-sm bg-white rounded-[3.5rem] p-10 animate-fadeIn shadow-2xl space-y-6 text-center relative overflow-hidden">
            <div className="w-20 h-20 bg-red-50 text-[#E30613] rounded-[2rem] flex items-center justify-center mx-auto shadow-sm border border-red-100 relative z-10">
               <i className="fa-solid fa-hands-clapping text-3xl"></i>
            </div>
            <div className="space-y-2 relative z-10">
              <h3 className="text-2xl font-black text-gray-900 leading-tight uppercase tracking-tighter">Bienvenue sur ton Appli Planning+ ! 👋</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Une application de la CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</p>
            </div>
            <div className="bg-gray-50/80 backdrop-blur-sm p-6 rounded-3xl border border-gray-100 text-left space-y-4 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 bg-[#E30613] rounded-full flex items-center justify-center font-black text-[10px] text-white shrink-0 mt-0.5">!</div>
                <p className="text-xs font-bold text-gray-700 leading-relaxed">
                  Avant de commencer, fais un tour dans l'onglet <span className="text-[#E30613]">Réglages</span> <i className="fa-solid fa-sliders text-[10px] ml-0.5"></i> pour configurer tes horaires et tes données OAT.
                </p>
              </div>
            </div>
            <button onClick={handleDismissWelcome} className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all relative z-10">C'est compris ! <i className="fa-solid fa-check-circle ml-2"></i></button>
          </div>
        </div>
      )}

      {selectedPublicEvents.length > 0 && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-md bg-white rounded-t-[3.5rem] sm:rounded-[3rem] p-8 animate-slideUp shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto no-scrollbar pb-10">
             <div className="flex justify-between items-start">
               <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                  <i className="fa-solid fa-bullhorn text-xl"></i>
               </div>
               <button onClick={() => setSelectedPublicEvents([])} className="p-2 text-gray-300 hover:text-gray-600"><i className="fa-solid fa-times text-xl"></i></button>
             </div>
             <div className="space-y-2">
                <span className="text-[9px] font-black text-[#E30613] uppercase tracking-[0.2em]">L'Inf@genda CGT {state.config.institutionName || 'CHU'}</span>
                <h3 className="text-xl font-black text-gray-900 leading-tight uppercase tracking-tighter">
                  {selectedPublicEvents.length === 1 ? selectedPublicEvents[0].title : `${selectedPublicEvents.length} Événements`}
                </h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">{new Date(selectedPublicEvents[0].date.replace(/-/g, '/')).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
             </div>
             
             <div className="space-y-6">
               {selectedPublicEvents.map((ev, idx) => (
                 <div key={ev.id} className={`${idx > 0 ? 'pt-6 border-t border-gray-100' : ''} space-y-4`}>
                   {selectedPublicEvents.length > 1 && <h4 className="text-[11px] font-black text-gray-800 uppercase tracking-tight">{ev.title}</h4>}
                   {ev.description && (
                     <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <div className="text-xs font-medium text-gray-600 leading-relaxed whitespace-pre-wrap">
                          {ev.description.length > 300 && !isDescriptionExpanded ? (
                            <>
                              {linkify(ev.description.substring(0, 300) + "...")}
                              <div className="mt-4 text-center">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setIsDescriptionExpanded(true); }} 
                                  className="text-[#E30613] font-black text-[10px] uppercase tracking-widest bg-white px-4 py-2 rounded-xl shadow-sm border border-red-50 hover:bg-red-50 transition-colors"
                                >
                                  <i className="fa-solid fa-plus-circle mr-2"></i> Lire la suite
                                </button>
                              </div>
                            </>
                          ) : (
                            <>
                              {linkify(ev.description)}
                              {ev.description.length > 300 && (
                                <div className="mt-4 text-center">
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); setIsDescriptionExpanded(false); }} 
                                    className="text-gray-400 font-black text-[10px] uppercase tracking-widest bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 hover:bg-gray-100 transition-colors"
                                  >
                                    <i className="fa-solid fa-minus-circle mr-2"></i> Réduire
                                  </button>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                     </div>
                   )}
                   {ev.url && (<a href={ev.url} target="_blank" rel="noopener noreferrer" className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">En savoir plus <i className="fa-solid fa-external-link text-[8px]"></i></a>)}
                 </div>
               ))}
             </div>
             
             <div className="pt-2">
               <button onClick={() => setSelectedPublicEvents([])} className="w-full bg-gray-100 text-gray-500 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">Fermer</button>
             </div>
          </div>
        </div>
      )}

      {selectedDate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-lg bg-white rounded-t-[3.5rem] sm:rounded-[3rem] p-8 animate-slideUp shadow-2xl border-t border-gray-100 max-h-[95vh] overflow-y-auto no-scrollbar pb-10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-[10px] font-black text-[#E30613] uppercase tracking-widest mb-1">Détails de ta journée</h3>
                <h4 className="font-black text-gray-900 text-lg uppercase leading-tight">{new Date(selectedDate.replace(/-/g, '/')).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</h4>
              </div>
              <button onClick={() => setSelectedDate(null)} className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="flex border-b border-gray-100 mb-6 sticky top-0 bg-white z-10 pt-2">
               <button onClick={() => setModalTab('presets')} className={`flex-1 pb-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${modalTab === 'presets' ? 'border-[#E30613] text-[#E30613]' : 'border-transparent text-gray-400'}`}><i className="fa-solid fa-clock mr-2"></i>Horaires / Repos</button>
               <button onClick={() => setModalTab('adjustments')} className={`flex-1 pb-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${modalTab === 'adjustments' ? 'border-[#E30613] text-[#E30613]' : 'border-transparent text-gray-400'}`}><i className="fa-solid fa-plus-minus mr-2"></i>Heures Sup / Récup</button>
            </div>
            <div className="space-y-6">
                {(parseFloat(tempHsAdd) > 0 || parseFloat(tempHsRec) > 0 || parseFloat(tempHsPaid) > 0) && (
                   <div className="flex justify-center gap-6 p-4 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-inner">
                      {parseFloat(tempHsAdd) > 0 && <div className="text-center"><span className="text-amber-600 font-black text-sm">+{tempHsAdd}h</span><br/><span className="text-[7px] font-bold text-gray-400 uppercase">Heures Sup</span></div>}
                      {parseFloat(tempHsRec) > 0 && <div className="text-center"><span className="text-blue-600 font-black text-sm">-{tempHsRec}h</span><br/><span className="text-[7px] font-bold text-gray-400 uppercase">Récupération</span></div>}
                      {parseFloat(tempHsPaid) > 0 && <div className="text-center"><span className="text-emerald-600 font-black text-sm">P{tempHsPaid}h</span><br/><span className="text-[7px] font-bold text-gray-400 uppercase">Payées</span></div>}
                   </div>
                )}
                {modalTab === 'presets' ? (
                  <div className="animate-fadeIn space-y-6">
                      <div className="pb-2">
                        <button onClick={() => setModalTab('adjustments')} className="w-full bg-white border-2 border-[#E30613] text-[#E30613] py-5 rounded-[2.5rem] font-black text-xs uppercase tracking-widest shadow-md active:scale-95 transition-all flex items-center justify-center gap-3"><i className="fa-solid fa-clock-rotate-left"></i> Trace tous tes dépassements d'horaires</button>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-2">Horaires de travail</h4>
                          <div className="grid grid-cols-4 gap-2">
                            {workPresets.map(p => (
                              <button 
                                key={p.id} 
                                onClick={() => handleSaveDay(p.id)} 
                                className={`flex flex-col items-center justify-center h-20 rounded-2xl border-2 transition-all ${p.color} active:scale-95 shadow-sm`}
                              >
                                <span className="font-black text-xs leading-none">{p.shortLabel}</span>
                                <span className="text-[7px] font-bold opacity-70 mt-1 text-center px-1 leading-tight uppercase">{p.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-2">Repos & Absences</h4>
                          <div className="grid grid-cols-4 gap-2">
                            {restPresets.map(p => (
                              <button 
                                key={p.id} 
                                onClick={() => handleSaveDay(p.id)} 
                                className={`flex flex-col items-center justify-center h-20 rounded-2xl border-2 transition-all ${p.color} active:scale-95 shadow-sm`}
                              >
                                <span className="font-black text-xs leading-none">{p.shortLabel}</span>
                                <span className="text-[7px] font-bold opacity-70 mt-1 text-center px-1 leading-tight uppercase">{p.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] mb-3 ml-2">Revendications CGT</h4>
                          <div className="grid grid-cols-4 gap-2">
                            {cgtPresets.map(p => (
                              <button 
                                key={p.id} 
                                onClick={() => handleSaveDay(p.id)} 
                                className={`flex flex-col items-center justify-center h-20 rounded-2xl border-2 transition-all ${p.color} active:scale-95 shadow-sm`}
                              >
                                <span className="font-black text-xs leading-none">{p.shortLabel}</span>
                                <span className="text-[7px] font-bold opacity-70 mt-1 text-center px-1 leading-tight uppercase">{p.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                  </div>
                ) : (
                  <div className="animate-fadeIn space-y-4">
                    <button onClick={() => handleSaveDay()} className="w-full bg-gray-900 text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all border-b-4 border-gray-700 mb-2">Valider les modifications <i className="fa-solid fa-check-circle ml-2"></i></button>
                    <p className="text-[10px] text-[#E30613] font-bold italic text-center px-4 mb-4 leading-relaxed">Marque tout le temps dépassé par tranche de 15min (=0,25h) sous forme d'heures sup à récupérer.</p>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1 text-center">Ajustements (Crédit / Débit)</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-amber-50 p-4 rounded-[2rem] border border-amber-100 shadow-inner group">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-amber-500 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform"><i className="fa-solid fa-plus text-[10px]"></i></div>
                          <h5 className="text-[9px] font-black text-amber-800 uppercase tracking-tight leading-none">Heures Sup.</h5>
                        </div>
                        <div className="relative">
                          <input type="number" step="0.25" value={tempHsAdd} onChange={e => setTempHsAdd(e.target.value)} placeholder="0.0" className="w-full bg-white border-2 border-amber-200 p-3 rounded-xl text-lg font-black outline-none focus:ring-4 focus:ring-amber-200 text-center transition-all" />
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] font-black text-amber-300 uppercase">H</span>
                        </div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-[2rem] border border-blue-100 shadow-inner group">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform"><i className="fa-solid fa-minus text-[10px]"></i></div>
                          <h5 className="text-[9px] font-black text-blue-800 uppercase tracking-tight leading-none">Récupération</h5>
                        </div>
                        <div className="relative">
                          <input type="number" step="0.25" value={tempHsRec} onChange={e => setTempHsRec(e.target.value)} placeholder="0.0" className="w-full bg-white border-2 border-blue-200 p-3 rounded-xl text-lg font-black outline-none focus:ring-4 focus:ring-blue-200 text-center transition-all" />
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] font-black text-blue-300 uppercase">H</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-emerald-50 p-5 rounded-[2.5rem] border border-emerald-100 shadow-inner group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform"><i className="fa-solid fa-euro-sign"></i></div>
                        <h5 className="text-[11px] font-black text-emerald-800 uppercase tracking-widest leading-none">Heures Supp. Payées</h5>
                      </div>
                      <div className="relative">
                        <input type="number" step="0.25" value={tempHsPaid} onChange={e => setTempHsPaid(e.target.value)} placeholder="0.0" className="w-full bg-white border-2 border-emerald-200 p-4 rounded-2xl text-xl font-black outline-none focus:ring-4 focus:ring-emerald-200 text-center transition-all" />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-emerald-300 uppercase">H</span>
                      </div>
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
