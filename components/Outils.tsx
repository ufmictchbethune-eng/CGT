import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppState, DayEntry, ShiftType } from '../types';

interface OutilsProps {
  state: AppState;
}

const Outils: React.FC<OutilsProps> = ({ state }) => {
  const navigate = useNavigate();
  const [exportMode, setExportMode] = useState<'monthly' | 'yearly' | null>(null);

  React.useEffect(() => {
    if (exportMode) {
      const timer = setTimeout(() => setExportMode(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [exportMode]);

  const handleExport = (mode: 'monthly' | 'yearly') => {
    setExportMode(mode);
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Salut ! Découvre l'appli Planning Agent de la CGT ${state.config.institutionName || 'CH Béthune/Beuvry'}. Super pratique pour gérer ses horaires, CA et RTT au ${state.config.institutionName || 'CH Béthune/Beuvry'} ! \n\nLien : ` + window.location.origin);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent(`Application Planning Agent - CGT ${state.config.institutionName || 'CH Béthune/Beuvry'}`);
    const body = encodeURIComponent(`Bonjour,\n\nJe te recommande d'installer l'application Planning Agent proposée par la CGT du ${state.config.institutionName || 'CH Béthune/Beuvry'}. Elle permet de gérer facilement ton planning, tes compteurs OAT, tes CA et tes RTT.\n\nTu peux y accéder ici : ` + window.location.origin);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleExportICS = () => {
    const targetYear = 2026;
    const entries = state.entries.filter(e => e.date.startsWith(targetYear.toString()));
    if (entries.length === 0) { alert("Aucune donnée à exporter."); return; }
    let icsContent = ['BEGIN:VCALENDAR','VERSION:2.0',`PRODID:-//CGT ${state.config.institutionName || 'CH Béthune/Beuvry'}//Planning Agent//FR`,'CALSCALE:GREGORIAN','METHOD:PUBLISH'];
    entries.forEach(entry => {
      const preset = state.presets.find(p => p.id === entry.presetId);
      if (!preset) return;
      const dateKey = entry.date.replace(/-/g, '');
      icsContent.push('BEGIN:VEVENT');
      icsContent.push(`UID:${entry.id}@cgt-bethune.local`);
      icsContent.push(`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`);
      if (preset.startTime && preset.endTime && preset.startTime !== '00:00') {
        const [sh, sm] = preset.startTime.split(':');
        const [eh, em] = preset.endTime.split(':');
        icsContent.push(`DTSTART:${dateKey}T${sh}${sm}00`);
        icsContent.push(`DTEND:${dateKey}T${eh}${em}00`);
      } else {
        icsContent.push(`DTSTART;VALUE=DATE:${dateKey}`);
        const nextDay = new Date(entry.date); nextDay.setDate(nextDay.getDate() + 1);
        const nextDayKey = nextDay.toISOString().split('T')[0].replace(/-/g, '');
        icsContent.push(`DTEND;VALUE=DATE:${nextDayKey}`);
      }
      icsContent.push(`SUMMARY:${preset.label}`);
      icsContent.push('END:VEVENT');
    });
    icsContent.push('END:VCALENDAR');
    const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Planning_2026.ics`);
    link.click();
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `Planning_Agent_Save_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const file = event.target.files?.[0];
    if (!file) return;

    fileReader.onload = (e) => {
      const content = e.target?.result;
      if (typeof content !== 'string') return;

      try {
        const parsedData = JSON.parse(content);
        
        // Validation basique : on s'assure qu'il y a au moins les entrées ou l'utilisateur
        if (parsedData && (parsedData.user !== undefined || parsedData.entries !== undefined)) {
          if (window.confirm("Attention : l'importation de ces données remplacera TOUT votre planning, vos réglages et votre profil actuel par ceux du fichier. Voulez-vous continuer ?")) {
            localStorage.setItem('cgt_chu_app_state', content);
            window.location.reload();
          }
        } else {
          alert("Fichier de sauvegarde invalide.");
        }
      } catch (err) {
        alert("Erreur lors de la lecture du fichier de sauvegarde.");
      }
    };
    fileReader.readAsText(file);
  };

  const renderPrintableTable = () => {
    if (!exportMode) return null;
    const targetYear = 2026;
    const filteredEntries = state.entries.filter(e => e.date.startsWith(targetYear.toString())).sort((a, b) => a.date.localeCompare(b.date));
    
    // Header commun
    const printHeader = (
      <div className="flex justify-between items-start border-b-4 border-[#E30613] pb-6 mb-8">
        <div className="flex items-center gap-6">
          <img src={state.config.logoUrl || './icons/logo-cgt-transparent.gif'} alt="Logo" className="w-16 h-16" />
          <div>
            <h1 className="text-xl font-black uppercase text-[#E30613]">CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</h1>
            <p className="text-sm font-bold text-gray-700">Relevé de Planning - {state.user?.pseudo} ({state.user?.lastName})</p>
            <p className="text-[10px] text-gray-500">{state.user?.service} - {state.user?.profession}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase text-gray-400">Généré le {new Date().toLocaleDateString()}</p>
          <p className="text-[10px] font-black text-[#E30613]">Année {targetYear}</p>
        </div>
      </div>
    );

    if (exportMode === 'yearly') {
      // Version SYNTHETIQUE : Groupé par mois
      const months = Array.from({ length: 12 }, (_, i) => {
        const monthEntries = filteredEntries.filter(e => new Date(e.date).getMonth() === i);
        let workHours = 0;
        let caCount = 0;
        let rttCount = 0;
        let overtime = 0;

        monthEntries.forEach(e => {
          const p = state.presets.find(pr => pr.id === e.presetId);
          if (p?.type === ShiftType.WORK || p?.type === ShiftType.NIGHT) workHours += (p.tteValue || p.durationHours);
          if (p?.type === ShiftType.CA) caCount++;
          if (p?.type === ShiftType.RTT) rttCount++;
          overtime += (e.overtimeHours || 0) - (e.recoveryHours || 0);
        });

        return {
          name: new Date(targetYear, i, 1).toLocaleString('fr-FR', { month: 'long' }),
          workHours,
          caCount,
          rttCount,
          overtime
        };
      });

      return (
        <div id="printable-area" className="hidden print:block bg-white p-10 font-sans text-gray-900">
          {printHeader}
          <h2 className="text-center font-black uppercase text-lg mb-6 border-b pb-2">Bilan Annuel Synthétique {targetYear}</h2>
          
          <table className="w-full text-left border-collapse border border-gray-300 mb-8">
            <thead>
              <tr className="bg-gray-100 text-[10px] font-black uppercase">
                <th className="p-3 border">Mois</th>
                <th className="p-3 border text-center">Heures Trav..</th>
                <th className="p-3 border text-center">Congés (CA)</th>
                <th className="p-3 border text-center">RTT</th>
                <th className="p-3 border text-center">Heures Sup/Rec</th>
              </tr>
            </thead>
            <tbody>
              {months.map(m => (
                <tr key={m.name} className="text-[11px] border-b">
                  <td className="p-3 border font-black uppercase">{m.name}</td>
                  <td className="p-3 border text-center font-bold">{m.workHours.toFixed(1)}h</td>
                  <td className="p-3 border text-center">{m.caCount} j</td>
                  <td className="p-3 border text-center">{m.rttCount} j</td>
                  <td className="p-3 border text-center font-black text-[#E30613]">{m.overtime > 0 ? `+${m.overtime}` : m.overtime}h</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
               <tr className="bg-gray-50 text-[11px] font-black">
                  <td className="p-3 border">TOTAL ANNUEL</td>
                  <td className="p-3 border text-center">{months.reduce((a,b) => a+b.workHours, 0).toFixed(1)}h</td>
                  <td className="p-3 border text-center">{months.reduce((a,b) => a+b.caCount, 0)} j</td>
                  <td className="p-3 border text-center">{months.reduce((a,b) => a+b.rttCount, 0)} j</td>
                  <td className="p-3 border text-center">{months.reduce((a,b) => a+b.overtime, 0)} h</td>
               </tr>
            </tfoot>
          </table>

          <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
             <h3 className="text-[10px] font-black text-[#E30613] uppercase tracking-widest mb-2">Note Importante</h3>
             <p className="text-[9px] text-gray-600 leading-relaxed font-bold italic">
               Ce document est une synthèse générée à partir de vos saisies personnelles. Il sert de base de discussion avec votre cadre ou pour un recours syndical. Les calculs d'OAT et de TTE suivent les protocoles de temps de travail du {state.config.institutionName || 'CH Béthune/Beuvry'}.
             </p>
          </div>
        </div>
      );
    }

    // Version DETAILLÉE (Mois en cours ou tous les jours)
    return (
      <div id="printable-area" className="hidden print:block bg-white p-8">
        {printHeader}
        <table className="w-full text-left border-collapse border border-gray-300">
          <thead><tr className="bg-gray-100 text-[10px] font-black uppercase">
            <th className="p-3 border">Date</th><th className="p-3 border">Horaire</th><th className="p-3 border text-center">Durée</th>
          </tr></thead>
          <tbody>
            {filteredEntries.map(e => {
              const p = state.presets.find(pr => pr.id === e.presetId);
              return (<tr key={e.id} className="text-[10px] border-b"><td className="p-3 border">{new Date(e.date).toLocaleDateString()}</td><td className="p-3 border font-bold">{p?.label}</td><td className="p-3 border text-center">{p?.durationHours}h</td></tr>);
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10 pt-2">
      {renderPrintableTable()}

      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Outils +</h2>
        <div className="w-10"></div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 print:hidden">
        {(state.config.enabledFeatures?.tool_fiche_paie ?? true) && (
          <Link to="/fiche-paie" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 text-[7px] font-black uppercase text-white bg-[#E30613] rounded-full leading-none tracking-widest scale-90 animate-scintillate">Nouveau</span>
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0">
              <i className="fa-solid fa-file-invoice-dollar text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Comprendre sa fiche de paie</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Infographie interactive.</p>
            </div>
          </Link>
        )}

        {/* CHIFFRES+ */}
        {(state.config.enabledFeatures?.page_chiffres ?? true) && (
        <Link to="/chiffres" className="relative bg-gray-900 text-white p-4 rounded-[2rem] shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-6 -mt-6"></div>
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
            <i className="fa-solid fa-chart-pie text-lg"></i>
          </div>
          <div>
            <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Chiffres+</h3>
            <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Bilan Social & Budget</p>
          </div>
        </Link>
        )}

        
        {/* L'ACTIVITÉ DE LA CGT DANS LES INSTANCES (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_instances ?? true) && (
<Link to="/instances-cgt" className="relative bg-[#E30613] text-white p-4 rounded-[2rem] shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-6 -mt-6"></div>
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
            <i className="fa-solid fa-gavel text-lg"></i>
          </div>
          <div>
            <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Activité CGT</h3>
            <p className="text-[8px] text-red-100 font-bold mt-1 leading-tight">Nos interventions & résolutions.</p>
          </div>
        </Link>
)}

        {/* NOUVEL OUTIL: SOUS-EFFECTIF SERVICE */}
        {(state.config.enabledFeatures?.tool_sous_effectif ?? true) && (
<Link to="/sous-effectif" className="relative bg-gradient-to-br from-red-600 to-red-700 text-white p-4 rounded-[2rem] shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-6 -mt-6"></div>
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
            <i className="fa-solid fa-users-slash text-lg"></i>
          </div>
          <div>
            <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Diagnostic sous-effectif</h3>
            <p className="text-[8px] text-red-100 font-bold mt-1 leading-tight">Calculateur & export PDF.</p>
          </div>
        </Link>
)}

        {/* NOUVEL OUTIL: COMMENT VOTER */}
        {(state.config.enabledFeatures?.tool_guide_vote ?? true) && (
<Link to="/guide-vote" className="relative bg-gradient-to-br from-amber-500 to-amber-600 text-white p-4 rounded-[2rem] shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-6 -mt-6"></div>
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
            <i className="fa-solid fa-square-poll-vertical text-lg"></i>
          </div>
          <div>
            <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Élections pro 2026</h3>
            <p className="text-[8px] text-amber-100 font-bold mt-1 leading-tight">Comment voter ?</p>
          </div>
        </Link>
)}

        {/* NOUVEL OUTIL: PRISE EN CHARGE MUTUELLE */}
        {(state.config.enabledFeatures?.tool_accident_maladie_pro ?? true) && (
<Link to="/accident-maladie-pro" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 text-[7px] font-black uppercase text-white bg-[#E30613] rounded-full leading-none tracking-widest scale-90 animate-scintillate">Nouveau</span>
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-truck-medical text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Accident & Maladie Pro</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Droits, indemnisation & recours.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_mutuelle ?? true) && (
          <Link to="/mutuelle" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 text-[7px] font-black uppercase text-white bg-[#E30613] rounded-full leading-none tracking-widest scale-90 animate-scintillate">Nouveau</span>
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-shield-heart text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Prise en charge mutuelle</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Où en est-on ? Décryptage et position CGT.</p>
            </div>
          </Link>
        )}

        {(state.config.enabledFeatures?.tool_autorisations_absence ?? true) && (
<Link to="/autorisations-absence" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 text-[7px] font-black uppercase text-white bg-[#E30613] rounded-full leading-none tracking-widest scale-90 animate-scintillate">Nouveau</span>
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-calendar-xmark text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Autorisations d'absence</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Vos droits & modèle de demande.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_salaires_fph ?? true) && (
          <Link to="/salaires-fph" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 text-[7px] font-black uppercase text-white bg-[#E30613] rounded-full leading-none tracking-widest scale-90 animate-scintillate">Nouveau</span>
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shrink-0">
              <i className="fa-solid fa-scale-balanced text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Grilles Salaires FPH</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Échelons & rapports SMIC.</p>
            </div>
          </Link>
        )}

        {(state.config.enabledFeatures?.tool_prime ?? true) && (
          <Link to="/prime" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
              <i className="fa-solid fa-file-invoice text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Calculateur Prime de service</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Calcul réel de ta prime.</p>
            </div>
          </Link>
        )}


        {(state.config.enabledFeatures?.tool_notation ?? true) && (
          <Link to="/notation" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 shrink-0">
              <i className="fa-solid fa-ranking-star text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Simulateur Notation</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Entretien annuel.</p>
            </div>
          </Link>
        )}

        {(state.config.enabledFeatures?.tool_management_pathogene ?? true) && (
<Link to="/management-pathogene" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shrink-0">
              <i className="fa-solid fa-virus-slash text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Management Pathogène</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Suis-je victime ?</p>
            </div>
          </Link>
          )}


        {/* MES DROITS EN RESUME (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_droits_resume ?? true) && (
<Link to="/droits-resume" className="relative bg-gradient-to-br from-red-500 to-red-600 p-4 rounded-[2rem] shadow-md flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden text-white group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-6 -mt-6"></div>
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-book-open text-lg"></i>
            </div>
            <div>
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Mes droits en résumé</h3>
              <p className="text-[8px] text-red-100 font-bold mt-1 leading-tight">Le livret interactif de la CGT.</p>
            </div>
          </Link>
          )}


        {/* AVANCEMENT DE GRADE (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_avancement_grade ?? true) && (
<Link to="/avancement-grade" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shrink-0">
              <i className="fa-solid fa-arrow-trend-up text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Avancement de grade</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Principes généraux, barème & recours.</p>
            </div>
          </Link>
          )}


        {/* REFORME MALADIE (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_reforme_maladie ?? true) && (
          <Link to="/reforme-maladie" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 shrink-0">
              <i className="fa-solid fa-hospital-user text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Comprendre les arrêts maladie</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Droits, Carence & Simulateur.</p>
            </div>
          </Link>
        )}

        {/* OBLIGATIONS DIRECTION CANICULE (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_canicule ?? true) && (
          <Link to="/canicule-obligations" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 shrink-0">
              <i className="fa-solid fa-temperature-high text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Obligations direction canicule</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Vagues de chaleur 2026 & Droits.</p>
            </div>
          </Link>
        )}

        {/* SIMULATEUR RETRAITE (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_simulateur_retraite ?? true) && (
<Link to="/retraite" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 shrink-0">
              <i className="fa-solid fa-calculator text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Simuler votre retraite</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Calcul, Thèses & Droits.</p>
            </div>
          </Link>
          )}

        {/* CGOS (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_cgos ?? true) && (
<Link to="/cgos" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-gift text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Qu'est-ce que le CGOS ?</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Accès, Infos & Droits.</p>
            </div>
          </Link>
          )}

        {/* ANFH (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_anfh ?? true) && (
<Link to="/anfh" className="relative bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-graduation-cap text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Qu'est-ce que l'ANFH ?</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Formations, Refus & Droits.</p>
            </div>
          </Link>
          )}

        {/* CALCULATEUR MALADIE (DEMANDE UTILISATEUR) */}
        {(state.config.enabledFeatures?.tool_maladie ?? true) && (
<Link to="/calculateur-maladie" className="bg-gradient-to-br from-red-500 to-orange-600 p-4 rounded-[2rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-bed-pulse text-lg"></i>
            </div>
            <div className="relative z-10">
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Perte Salaire Maladie</h3>
              <p className="text-[8px] text-white/80 font-bold italic mt-1 leading-tight">Carence & -10%.</p>
            </div>
            <i className="fa-solid fa-hospital-user absolute -right-2 -bottom-2 text-5xl opacity-10 group-hover:scale-110 transition-transform duration-700"></i>
          </Link>
          )}

        {/* BULLE GUIDE NOUVEAUX */}
        {(state.config.enabledFeatures?.tool_guide_nouveaux ?? true) && (
<Link to="/guide-nouveaux" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
              <i className="fa-solid fa-book-open text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Temps de Travail</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Guide nouveaux.</p>
            </div>
          </Link>
          )}

        {/* BOUTON DROITS CONTRACTUELS */}
        {(state.config.enabledFeatures?.tool_contractuels_pdf ?? true) && (
          <a 
            href="https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform"
          >
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
              <i className="fa-solid fa-file-contract text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Droits Contractuels</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Guide 2026.</p>
            </div>
          </a>
        )}

        {(state.config.enabledFeatures?.tool_retrait_portable ?? true) && (
<Link to="/retrait-portable" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 shrink-0">
              <i className="fa-solid fa-phone-slash text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Retrait Portable</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Listings illégaux.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_desiderata ?? true) && (
<Link to="/desiderata" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-envelope-open-text text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Désidérata Congés</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Générer mes dates.</p>
            </div>
          </Link>
          )}
        
        {/* DÉCLARATION GRÉVISTE (DEMANDE UTILISATEUR) */}
        {(state.config.enabledFeatures?.tool_greve ?? true) && (
<Link to="/declare-greviste" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform relative overflow-hidden">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shrink-0">
              <i className="fa-solid fa-hand-fist text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Déclare-toi gréviste</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1 leading-tight">Organise tes heures.</p>
            </div>
          </Link>
          )}

        {/* SOINS GRATUITS (NOUVEL OUTIL) */}
        {(state.config.enabledFeatures?.tool_soins_gratuits ?? true) && (
<Link to="/soins-gratuits" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform overflow-hidden">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
              <i className="fa-solid fa-hand-holding-heart text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Soins gratuits</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Rappel de tes droits.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_referent_alerte ?? true) && (
<Link to="/referent-alerte" className="bg-gradient-to-br from-gray-800 to-black p-4 rounded-[2rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0"><i className="fa-solid fa-gavel text-lg"></i></div>
            <div>
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Referent Alerte</h3>
              <p className="text-[8px] text-white/80 font-bold mt-1 leading-tight">Loi sapin 2.</p>
            </div>
            <i className="fa-solid fa-scale-balanced absolute -right-2 -bottom-2 text-5xl opacity-10 group-hover:scale-110 transition-transform duration-700"></i>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_violence ?? true) && (
<Link to="/signalement-violence" className="bg-gradient-to-br from-orange-400 to-red-500 p-4 rounded-[2rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0"><i className="fa-solid fa-hand-holding-hand text-lg"></i></div>
            <div>
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Violence ?</h3>
              <p className="text-[8px] text-white/90 font-bold mt-1">Signaler.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_discrimination ?? true) && (
<Link to="/signalement-discrimination" className="bg-gradient-to-br from-indigo-500 to-blue-700 p-4 rounded-[2rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0"><i className="fa-solid fa-scale-unbalanced-flip text-lg"></i></div>
            <div>
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Discrimination ?</h3>
              <p className="text-[8px] text-white/90 font-bold mt-1">Signaler.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_exposition ?? true) && (
<Link to="/signalement-exposition" className="bg-gradient-to-br from-yellow-500 to-gray-700 p-4 rounded-[2rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0"><i className="fa-solid fa-mask-ventilator text-lg"></i></div>
            <div>
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Exposé Toxique ?</h3>
              <p className="text-[8px] text-white/90 font-bold mt-1">Réagir vite.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_agir ?? true) && (
<Link to="/preavis-greve" className="bg-gradient-to-br from-red-600 to-gray-900 p-4 rounded-[2rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0"><i className="fa-solid fa-hand-fist text-lg"></i></div>
            <div>
              <h3 className="font-black uppercase text-[10px] tracking-tight leading-tight">Voulez-vous agir ?</h3>
              <p className="text-[8px] text-white/90 font-bold mt-1">Préavis & AG.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_point_indice ?? true) && (
          <Link 
            to="/point-indice" 
            className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform"
          >
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shrink-0">
              <i className="fa-solid fa-arrow-trend-down text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Point d'Indice</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">30 ans de sacrifices</p>
            </div>
          </Link>
        )}

        {(state.config.enabledFeatures?.tool_gel_point ?? true) && (
          <a 
            href="https://medias.cgt.fr/simfp/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform"
          >
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
              <i className="fa-solid fa-money-bill-trend-up text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Perte de salaire</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Gel du point.</p>
            </div>
          </a>
        )}

        {(state.config.enabledFeatures?.tool_lettre_alerte ?? true) && (
<Link to="/generateur-courriers" className="bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center gap-3 active:scale-[0.98] transition-transform">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 shrink-0">
              <i className="fa-solid fa-file-signature text-lg"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-tight leading-tight">Générateur de courriers</h3>
              <p className="text-[8px] text-gray-400 font-bold mt-1">Modèles de textes.</p>
            </div>
          </Link>
          )}

        {(state.config.enabledFeatures?.tool_partage ?? true) && (
          <div className="col-span-2 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
                   <i className="fa-solid fa-share-nodes"></i>
                </div>
                <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Partage l'application</h3>
             </div>
             <div className="grid grid-cols-2 gap-3">
               <button 
                 onClick={handleShareWhatsApp}
                 className="flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all"
               >
                 <i className="fa-brands fa-whatsapp text-lg"></i> WhatsApp
               </button>
               <button 
                 onClick={handleShareEmail}
                 className="flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all"
               >
                 <i className="fa-solid fa-envelope text-lg"></i> Email
               </button>
             </div>
          </div>
        )}


        {/* SAUVEGARDE ET CONTINUITÉ (DÉMÉNAGEMENT DE TÉLÉPHONE) */}
        <div className="col-span-2 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <i className="fa-solid fa-cloud-arrow-up"></i>
            </div>
            <div>
              <h3 className="font-black text-xs uppercase tracking-widest text-gray-800 leading-tight">Sauvegarde & Continuité</h3>
              <p className="text-[8px] text-gray-400 font-bold uppercase tracking-tight mt-1">Change de téléphone sans perdre tes données</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button 
              onClick={handleExportData} 
              className="bg-emerald-500 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex flex-col items-center gap-1"
            >
              <i className="fa-solid fa-download text-base"></i>
              Exporter tout
            </button>
            <label className="bg-gray-800 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex flex-col items-center gap-1 cursor-pointer">
              <i className="fa-solid fa-upload text-base"></i>
              Importer
              <input type="file" accept=".json" onChange={handleImportData} className="hidden" />
            </label>
          </div>
          <p className="text-[8px] text-gray-400 font-bold italic leading-tight text-center px-4">
            Exporte tes données (Planning, Profil, Réglages) pour les réimporter sur un nouvel appareil.
          </p>
        </div>

        {(state.config.enabledFeatures?.tool_export_pdf ?? true) && (
          <div className="col-span-2 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3"><div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><i className="fa-solid fa-file-pdf"></i></div><h3 className="font-black text-xs uppercase tracking-widest">Export PDF</h3></div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button onClick={() => handleExport('monthly')} className="bg-gray-50 border py-4 rounded-2xl font-black text-[10px] uppercase active:scale-95">Mois</button>
              <button onClick={() => handleExport('yearly')} className="bg-gray-800 text-white py-4 rounded-2xl font-black text-[10px] uppercase active:scale-95">Annuel Synthétique</button>
            </div>
          </div>
        )}

        {(state.config.enabledFeatures?.tool_export_ics ?? true) && (
          <div className="col-span-2 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3"><div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600"><i className="fa-solid fa-calendar-plus"></i></div><h3 className="font-black text-xs uppercase tracking-widest">Calendrier mobile</h3></div>
            <button onClick={handleExportICS} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95">Télécharger .ics</button>
          </div>
        )}
      </div>

      {(state.config.facebookUrl || state.config.instagramUrl || state.config.tiktokUrl || state.config.whatsappUrl || state.config.youtubeUrl || state.config.websiteUrl) && (
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm text-center">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Suis la CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</h4>
        <div className="flex flex-wrap justify-center gap-6 mb-8 px-4">
          {state.config.facebookUrl && <a href={state.config.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#1877F2] transition-all duration-300 transform hover:scale-125" title="Facebook"><i className="fa-brands fa-facebook"></i></a>}
          {state.config.instagramUrl && <a href={state.config.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#E4405F] transition-all duration-300 transform hover:scale-125" title="Instagram"><i className="fa-brands fa-instagram"></i></a>}
          {state.config.tiktokUrl && <a href={state.config.tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-black transition-all duration-300 transform hover:scale-125" title="TikTok"><i className="fa-brands fa-tiktok"></i></a>}
          {state.config.whatsappUrl && <a href={state.config.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#25D366] transition-all duration-300 transform hover:scale-125" title="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>}
          {state.config.youtubeUrl && <a href={state.config.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#FF0000] transition-all duration-300 transform hover:scale-125" title="YouTube"><i className="fa-brands fa-youtube"></i></a>}
        </div>
        {state.config.websiteUrl && (<div className="pt-6 border-t border-gray-50">
          <a href={state.config.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-gray-50 py-4 rounded-2xl group">
            <i className="fa-solid fa-globe text-[#E30613]"></i>
            <span className="text-xs font-black text-gray-700 group-hover:text-[#E30613] uppercase">{(state.config.websiteUrl).replace(/^https?:\/\//, '')}</span>
          </a>
        </div>)}
      </div>
      )}

      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white shadow-xl shadow-red-100">
        <div className="flex items-center gap-4 mb-4"><i className="fa-solid fa-headset text-2xl"></i><h4 className="font-black text-sm uppercase tracking-tight">Permanence Délégués</h4></div>
        <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
           <div className="flex items-center gap-2 text-lg font-black mb-1"><i className="fa-solid fa-phone"></i> {state.config.contactPhone || '03 21 64 43 03'}</div>
           <p className="text-[9px] opacity-70 italic">Appelle-nous pour toute question sur tes droits.</p>
        </div>
      </div>
    </div>
  );
};

export default Outils;
