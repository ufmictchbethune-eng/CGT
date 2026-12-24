
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation, Outlet } from 'react-router-dom';
import { useSiteContent } from './site.ts';
import { readAdminDraft } from './src/adminDraft';
import SiteHome from './components/SiteHome.tsx';
import SiteNews from './components/SiteNews.tsx';
import SiteDocs from './components/SiteDocs.tsx';
import SiteReport from './components/SiteReport.tsx';
import SiteContact from './components/SiteContact.tsx';
import { DayEntry, UserProfile, AppState, WorkPreset, PublicEvent, NewsItem, PrimeSettings, NotationSettings, AppConfig } from './types.ts';
import { DEFAULT_PRESETS, DEFAULT_CONFIG, DEFAULT_PRIME_SETTINGS, DEFAULT_NOTATION_SETTINGS } from './constants.tsx';
import { fetchPublicEvents } from './services/calendarService.ts';
import Calendar from './components/Calendar.tsx';
import Dashboard from './components/Dashboard.tsx';
import Settings from './components/Settings.tsx';
import News from './components/News.tsx';

import ElectionsPro2026 from './components/ElectionsPro2026.tsx';
import Login from './components/Login.tsx';
import Formations from './components/Formations.tsx';
import Outils from './components/Outils.tsx';
import PointIndice from './components/PointIndice.tsx';
import Chiffres from './components/Chiffres.tsx';
import Adhesion from './components/Adhesion.tsx';
import PrimeCalculator from './components/PrimeCalculator.tsx';
import NotationSimulator from './components/NotationSimulator.tsx';
import Desiderata from './components/Desiderata.tsx';
import MobileRemovalLetter from './components/MobileRemovalLetter.tsx';
import Manifeste from './components/Manifeste.tsx';
import Analytics from './components/Analytics.tsx';
import GuideNouveaux from './components/GuideNouveaux.tsx';
import ViolenceReport from './components/ViolenceReport.tsx';
import DiscriminationReport from './components/DiscriminationReport.tsx';
import ExposureReport from './components/ExposureReport.tsx';
import StrikeNotice from './components/StrikeNotice.tsx';
import ReferentAlerte from './components/ReferentAlerte.tsx';
import MaladieLossCalculator from './components/MaladieLossCalculator.tsx';
import GreveDeclaration from './components/GreveDeclaration.tsx';
import SoinsGratuits from './components/SoinsGratuits.tsx';
import ContactPage from './components/ContactPage.tsx';
import ManagementPathogene from './components/ManagementPathogene.tsx';
import LetterGenerator from './components/LetterGenerator.tsx';
import PaystubGuide from './components/PaystubGuide.tsx';
import SickLeaveReform from './components/SickLeaveReform.tsx';
import RetraiteSimulateur from './components/RetraiteSimulateur.tsx';
import CGOS from './components/CGOS.tsx';
import ANFH from './components/ANFH.tsx';
import SalairesFPH from './components/SalairesFPH.tsx';
import AutorisationsAbsence from './components/AutorisationsAbsence.tsx';
import CaniculeObligations from './components/CaniculeObligations.tsx';
import MesDroitsResume from './components/MesDroitsResume.tsx';
import AvancementGrade from './components/AvancementGrade.tsx';
import InstanceActivity from './components/InstanceActivity.tsx';
import GuideVote2026 from './components/GuideVote2026.tsx';
import SousEffectifService from './components/SousEffectifService.tsx';
import AccidentTravailMaladiePro from "./components/AccidentTravailMaladiePro";
import PriseEnChargeMutuelle from './components/PriseEnChargeMutuelle.tsx';

const CURRENT_VERSION = '1.4.0';

const App: React.FC = () => {
  const site = useSiteContent();
  useEffect(() => {
    const color = site.ui?.brandColor;
    document.documentElement.style.setProperty('--brand-color', /^#[0-9a-f]{6}$/i.test(color || '') ? color : '#E30613');
  }, [site.ui?.brandColor]);
  const [publicEvents, setPublicEvents] = useState<PublicEvent[]>([]);
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('cgt_chu_app_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        
        // Check for version update
        if (parsed.version !== CURRENT_VERSION) {
          // We don't set the version yet, we'll do it when the user clicks "Install"
          // but we trigger the popup
          setTimeout(() => setShowUpdatePopup(true), 1000);
        }

        if (parsed.user) {
          parsed.user = {
            ...parsed.user,
            workRegime: parsed.user.workRegime || 'Jour',
            timePercentage: parsed.user.timePercentage || 100,
            rhType: parsed.user.rhType || 'Fixe',
            sundayRange: parsed.user.sundayRange || '0-9',
            caDays: parsed.user.caDays !== undefined ? parsed.user.caDays : 25,
            rttDays: parsed.user.rttDays !== undefined ? parsed.user.rttDays : 0,
            extraCaDays: parsed.user.extraCaDays !== undefined ? parsed.user.extraCaDays : 0,
            rcaDays: parsed.user.rcaDays !== undefined ? parsed.user.rcaDays : 0,
            oatCaDays: parsed.user.oatCaDays !== undefined ? parsed.user.oatCaDays : 25,
            habitualAmplitude: parsed.user.habitualAmplitude === 7.7 ? 7.5 : (parsed.user.habitualAmplitude ?? 7.5),
            profession: parsed.user.profession || '',
            geTarget: parsed.user.geTarget !== undefined ? parsed.user.geTarget : 6,
            dressingTimeMinutes: parsed.user.dressingTimeMinutes !== undefined ? parsed.user.dressingTimeMinutes : 0,
            travelTimeMinutes: parsed.user.travelTimeMinutes !== undefined ? parsed.user.travelTimeMinutes : 0
          };
        }
        
        const defaultPresetsToUse = parsed.config?.globalPresets && parsed.config.globalPresets.length > 0 ? parsed.config.globalPresets : DEFAULT_PRESETS;
        if (!parsed.presets || parsed.presets.length === 0) {
          parsed.presets = defaultPresetsToUse;
        } else {
          const existingIds = new Set(parsed.presets.map((p: WorkPreset) => p.id));
          const missingPresets = defaultPresetsToUse.filter((p: WorkPreset) => !existingIds.has(p.id));
          if (missingPresets.length > 0) {
            parsed.presets = [...parsed.presets, ...missingPresets];
          }
          // Migration de la valeur Nuit 12h si pas modifiée
          parsed.presets = parsed.presets.map((p: any) => {
            if (p.id === '31' && p.tteValue === 12) {
              return { ...p, tteValue: 12.76 };
            }
            return p;
          });
        }

        if (!parsed.primeSettings) parsed.primeSettings = DEFAULT_PRIME_SETTINGS;
        // Migration de la valeur du point si c'est l'ancienne valeur par défaut
        else if (parsed.primeSettings.valeurPoint === 2.4924) {
          parsed.primeSettings.valeurPoint = 2.4657;
        }
        
        if (!parsed.notationSettings) parsed.notationSettings = DEFAULT_NOTATION_SETTINGS;
        if (!parsed.config) parsed.config = DEFAULT_CONFIG;
        else {
          // Deep merge for config and enabledFeatures to ensure new features are added without wiping existing ones
          parsed.config = { 
            ...DEFAULT_CONFIG, 
            ...parsed.config,
            enabledFeatures: { 
              ...(DEFAULT_CONFIG.enabledFeatures || {}), 
              ...(parsed.config.enabledFeatures || {}),
              // Force migration to the new "Comprendre les arrêts maladie" tool by default
              tool_reforme_maladie: true,
              tool_canicule: true,
              tool_droits_resume: true,
              tool_avancement_grade: true,
              tool_mutuelle: true,
              tool_maladie: false
            }
          };
          
          // Ensure specific URLs are updated if they were defaults but are now obsolete
          if (parsed.config.logoUrl === './icons/logo-bethune.png') {
             parsed.config.logoUrl = DEFAULT_CONFIG.logoUrl;
          }
          
          // Ensure election results colors are migrated correctly
          if (parsed.config.electionResults) {
            parsed.config.electionResults = parsed.config.electionResults.map((r: any) => {
              if (r.name === 'FO' && r.color === '#E1000F') return { ...r, color: '#FACC15' };
              if (r.name === 'SUD' && r.color === '#FCD116') return { ...r, color: '#A855F7' };
              return r;
            });
            
            // Re-sort to put CGT and SUD first as requested in previous iterations
            const cgt = parsed.config.electionResults.find((r: any) => r.name === 'CGT');
            const sud = parsed.config.electionResults.find((r: any) => r.name === 'SUD');
            if (cgt && sud) {
              const others = parsed.config.electionResults.filter((r: any) => r.name !== 'CGT' && r.name !== 'SUD');
              parsed.config.electionResults = [cgt, sud, ...others];
            }
          }
        }

        // Migrate old planning presets: remove the 7.7h evening option, preserve
        // existing calendar entries as the new 7h30 preset, and add new choices.
        const newWorkPresets = DEFAULT_PRESETS.filter((p) => ['41', '42', '43'].includes(p.id));
        const globalPresets = (parsed.config.globalPresets || DEFAULT_PRESETS).filter((p: WorkPreset) =>
          p.id !== '2' && !newWorkPresets.some((defaultPreset) => defaultPreset.id === p.id && defaultPreset.label !== p.label)
        );
        const configuredIds = new Set(globalPresets.map((p: WorkPreset) => p.id));
        parsed.config.globalPresets = [
          ...globalPresets,
          ...newWorkPresets.filter((p) => !configuredIds.has(p.id))
        ];
        if (parsed.version !== CURRENT_VERSION && parsed.config.schoolZone === 'C') {
          parsed.config.schoolZone = 'B';
        }
        if (parsed.presets) {
          const previousPresets = parsed.presets;
          if (parsed.presets.some((p: WorkPreset) => p.id === '2')) {
            parsed.entries = (parsed.entries || []).map((entry: DayEntry) =>
              entry.presetId === '2' ? { ...entry, presetId: '42' } : entry
            );
          }
          parsed.presets = [
            ...previousPresets.filter((p: WorkPreset) => p.id !== '2' && !newWorkPresets.some((defaultPreset) => defaultPreset.id === p.id)),
            ...newWorkPresets.map((defaultPreset) =>
              previousPresets.find((p: WorkPreset) => p.id === defaultPreset.id && p.label === defaultPreset.label) || defaultPreset
            )
          ];
        }
        
        // Ensure entries are always kept
        if (!parsed.entries) parsed.entries = [];
        return parsed;
      } catch (e) {
        console.error("Erreur parsing", e);
      }
    }
    return {
      user: null,
      entries: [],
      presets: DEFAULT_PRESETS,
      isAuthenticated: false,
      primeSettings: DEFAULT_PRIME_SETTINGS,
      notationSettings: DEFAULT_NOTATION_SETTINGS,
      hasSeenOnboarding: false,
      config: DEFAULT_CONFIG,
      version: CURRENT_VERSION
    };
  });

  useEffect(() => {
    localStorage.setItem('cgt_chu_app_state', JSON.stringify(state));
  }, [state]);

  // Les réglages communs sont publiés dans app-config.json et peuvent être
  // changés depuis admin.html. Les données personnelles restent sur l'appareil.
  useEffect(() => {
    let active = true;
    readAdminDraft()
      .then(draft => draft?.app || fetch(`${import.meta.env.BASE_URL}app-config.json`, { cache: 'no-store' }).then(res => res.ok ? res.json() : null))
      .then(data => {
        if (!active || !data) return;
        const { primeSettings, notationSettings, ...remoteConfig } = data;
        setState(prev => ({
          ...prev,
          config: {
            ...DEFAULT_CONFIG,
            ...remoteConfig,
            enabledFeatures: {
              ...(DEFAULT_CONFIG.enabledFeatures || {}),
              ...(remoteConfig.enabledFeatures || {}),
            },
          },
          primeSettings: { ...DEFAULT_PRIME_SETTINGS, ...(primeSettings || {}) },
          notationSettings: { ...DEFAULT_NOTATION_SETTINGS, ...(notationSettings || {}) },
        }));
      })
      .catch(() => {
        // Les réglages intégrés à l'application restent disponibles hors réseau.
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (state.isAuthenticated) {
      fetchPublicEvents(state.config.publicCalendarUrl).then(setPublicEvents);
    }
  }, [state.isAuthenticated, state.config.publicCalendarUrl]);

  const handleLogin = (user: UserProfile) => {
    const sharedPresets = state.config.globalPresets || [];
    const initialPresets = sharedPresets.length
      ? [
          ...DEFAULT_PRESETS.map(p => sharedPresets.find(shared => shared.id === p.id) || p),
          ...sharedPresets.filter(shared => !DEFAULT_PRESETS.some(p => p.id === shared.id)),
        ]
      : state.presets;
    setState(prev => ({
      ...prev,
      user,
      isAuthenticated: true,
      hasSeenOnboarding: false,
      presets: !prev.user ? initialPresets : prev.presets,
    }));
  };

  const addEntry = (date: string, presetId: string, overtimeHours?: number, recoveryHours?: number, paidOvertimeHours?: number, isAstreinte?: boolean) => {
    setState(prev => {
      const existing = prev.entries.find(e => e.date === date);
      const newEntry: DayEntry = existing 
        ? { 
            ...existing, 
            presetId: presetId || existing.presetId, 
            overtimeHours: overtimeHours !== undefined ? overtimeHours : (existing.overtimeHours || 0),
            recoveryHours: recoveryHours !== undefined ? recoveryHours : (existing.recoveryHours || 0),
            paidOvertimeHours: paidOvertimeHours !== undefined ? paidOvertimeHours : (existing.paidOvertimeHours || 0),
            isAstreinteIntervention: isAstreinte !== undefined ? isAstreinte : (existing.isAstreinteIntervention || false)
          }
        : { 
            id: Date.now().toString(), 
            date, 
            presetId: presetId || '1', 
            overtimeHours: overtimeHours || 0, 
            recoveryHours: recoveryHours || 0, 
            paidOvertimeHours: paidOvertimeHours || 0, 
            isAstreinteIntervention: isAstreinte || false 
          };
      
      return {
        ...prev,
        entries: [...prev.entries.filter(e => e.date !== date), newEntry]
      };
    });
  };

  const removeEntry = (date: string) => {
    setState(prev => ({
      ...prev,
      entries: prev.entries.filter(e => e.date !== date)
    }));
  };

  const updatePresets = (presets: WorkPreset[]) => {
    setState(prev => ({ ...prev, presets }));
  };

  const updateEntries = (entries: DayEntry[]) => {
    setState(prev => ({ ...prev, entries }));
  };

  const updateConfig = (config: AppConfig) => {
    setState(prev => ({ ...prev, config }));
  };

  const handleUpdate = () => {
    setState(prev => ({ ...prev, version: CURRENT_VERSION }));
    setShowUpdatePopup(false);
    // Force reload to ensure everything is fresh
    window.location.reload();
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
        <header className="bg-[#E30613] text-white px-3 h-16 shadow-lg fixed top-0 left-0 right-0 z-50 flex items-center print:hidden">
          <div className="flex justify-between items-center max-w-lg mx-auto w-full gap-2">
            <Link to="/" className="flex items-center gap-2 min-w-0">
              <div className="rounded-full w-10 h-10 shadow-lg flex items-center justify-center overflow-hidden bg-white shrink-0">
                <img src={state.config.logoUrl || './icons/logo-cgt-transparent.gif'} alt="Logo CGT Béthune" className="w-full h-full object-contain p-0.5" />
              </div>
              <div className="flex flex-col min-w-0">
                <h1 className="font-black text-[13px] leading-tight uppercase tracking-tight truncate">{site.name}</h1>
                <span className="text-[9px] font-medium opacity-80 uppercase tracking-tighter">{site.ui?.appSubtitle || 'Infos syndicales & Planning+'}</span>
              </div>
            </Link>
            <div className="flex gap-1.5 items-center shrink-0">
              {(state.config.enabledFeatures?.btn_manifeste ?? true) && (
                <Link to="/manifeste" aria-label="Manifeste" className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full border border-white/20 text-sm font-black active:scale-90 transition-transform">?</Link>
              )}
              <Link to="/contact-cgt" aria-label="Contact" className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full border border-white/20 active:scale-90 transition-transform"><i className="fa-solid fa-phone text-xs"></i></Link>
              <Link to="/settings" aria-label="Réglages" className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full border border-white/20 active:scale-90 transition-transform"><i className="fa-solid fa-sliders text-xs"></i></Link>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-lg mx-auto w-full p-4 pt-20 print:p-0">
          <span className="hidden print:block text-[8px] font-black text-gray-400 mb-2">Généré par l'appli CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</span>
          <Routes>
            <Route path="/" element={<SiteHome state={state} site={site} />} />
            <Route path="/actus" element={<SiteNews site={site} />} />
            <Route path="/docs" element={<SiteDocs site={site} />} />
            <Route path="/signaler" element={<SiteReport site={site} />} />
            <Route path="/contact-cgt" element={<SiteContact site={site} />} />
            <Route path="/contacts" element={<Navigate to="/contact-cgt" replace />} />
            <Route element={<RequireProfile authenticated={state.isAuthenticated} state={state} onLogin={handleLogin} />}>
            <Route path="/planning" element={<Calendar state={state} publicEvents={publicEvents} onAdd={addEntry} onRemove={removeEntry} onUpdatePresets={updatePresets} onDismissOnboarding={() => setState(p => ({...p, hasSeenOnboarding: true}))} />} />
            <Route path="/dashboard" element={<Dashboard state={state} />} />
            <Route path="/news" element={<News state={state} publicEvents={publicEvents} />} />
            
            <Route path="/elections2026" element={state.config.enabledFeatures?.page_elections_pro ? <ElectionsPro2026 state={state} /> : <Navigate to="/outils" replace />} />
            <Route path="/formations" element={<Formations state={state} />} />
            <Route path="/outils" element={<Outils state={state} />} />
            <Route path="/chiffres" element={<Chiffres state={state} />} />
            <Route path="/adhesion" element={<Adhesion state={state} />} />
            <Route path="/prime" element={<PrimeCalculator state={state} settings={state.primeSettings} />} />
            <Route path="/notation" element={<NotationSimulator state={state} settings={state.notationSettings} />} />
            <Route path="/calculateur-maladie" element={<MaladieLossCalculator state={state} />} />
            <Route path="/declare-greviste" element={<GreveDeclaration state={state} />} />
            <Route path="/desiderata" element={<Desiderata state={state} />} />
            <Route path="/retrait-portable" element={<MobileRemovalLetter state={state} />} />
            <Route path="/manifeste" element={<Manifeste state={state} />} />
            <Route path="/guide-nouveaux" element={<GuideNouveaux state={state} site={site} />} />
            <Route path="/signalement-violence" element={<ViolenceReport state={state} />} />
            <Route path="/signalement-discrimination" element={<DiscriminationReport state={state} />} />
            <Route path="/signalement-exposition" element={<ExposureReport state={state} />} />
            <Route path="/preavis-greve" element={<StrikeNotice state={state} />} />
            <Route path="/referent-alerte" element={<ReferentAlerte state={state} />} />
            <Route path="/soins-gratuits" element={<SoinsGratuits state={state} />} />
            
            <Route path="/management-pathogene" element={<ManagementPathogene state={state} />} />
            <Route path="/generateur-courriers" element={<LetterGenerator state={state} />} />
            <Route path="/fiche-paie" element={<PaystubGuide state={state} site={site} />} />
            <Route path="/reforme-maladie" element={<SickLeaveReform state={state} />} />
            <Route path="/retraite" element={<RetraiteSimulateur state={state} />} />
            <Route path="/cgos" element={<CGOS state={state} />} />
            <Route path="/anfh" element={<ANFH state={state} />} />
            <Route path="/salaires-fph" element={<SalairesFPH state={state} />} />
            <Route path="/autorisations-absence" element={<AutorisationsAbsence state={state} />} />
            <Route path="/canicule-obligations" element={<CaniculeObligations state={state} />} />
            <Route path="/droits-resume" element={<MesDroitsResume state={state} />} />
            <Route path="/avancement-grade" element={<AvancementGrade state={state} />} />
            <Route path="/instances-cgt" element={<InstanceActivity state={state} />} />
            <Route path="/guide-vote" element={<GuideVote2026 state={state} />} />
            <Route path="/sous-effectif" element={<SousEffectifService state={state} />} />
            <Route path="/accident-maladie-pro" element={<AccidentTravailMaladiePro state={state} />} />
            <Route path="/mutuelle" element={<PriseEnChargeMutuelle state={state} />} />
            <Route path="/point-indice" element={<PointIndice state={state} />} />
            <Route path="/settings" element={<Settings state={state} onUpdateUser={(u) => setState(p => ({...p, user: u}))} onUpdatePresets={updatePresets} onUpdateEntries={updateEntries} onUpdatePrimeSettings={(s) => setState(p => ({...p, primeSettings: s}))} onUpdateNotationSettings={(s) => setState(p => ({...p, notationSettings: s}))} onUpdateConfig={updateConfig} />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 print:hidden">
          <div className="max-w-lg mx-auto flex justify-between items-center h-16">
            <NavLink to="/" label={site.ui?.navHome || 'Accueil'} icon="fa-solid fa-house" />
            <NavLink to="/actus" label={site.ui?.navNews || 'Actus'} icon="fa-regular fa-newspaper" />
            <NavLink to="/docs" label={site.ui?.navDocs || 'Documents'} icon="fa-regular fa-file-lines" />
            <NavLink to="/signaler" label={site.ui?.navReport || 'Signaler'} icon="fa-solid fa-bullhorn" />
            <NavLink to="/planning" also={['/dashboard']} label={site.ui?.navPlanning || 'Planning'} icon="fa-regular fa-calendar-check" />
            <NavLink to="/outils" label={site.ui?.navTools || 'Outils'} icon="fa-solid fa-screwdriver-wrench" />
          </div>
        </nav>

        {/* POPUP DE MISE À JOUR */}
        {showUpdatePopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideUp">
              <div className="bg-[#E30613] p-8 text-center text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <i className="fa-solid fa-cloud-arrow-down text-3xl text-[#E30613] animate-bounce"></i>
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight mb-1">Mise à jour disponible</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Version {CURRENT_VERSION}</p>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="fa-solid fa-check text-green-600 text-[10px]"></i>
                    </div>
                    <p className="text-xs font-bold text-gray-600 leading-relaxed">
                      Nouvelles fonctionnalités et corrections de bugs.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="fa-solid fa-shield-halved text-blue-600 text-[10px]"></i>
                    </div>
                    <p className="text-xs font-bold text-gray-600 leading-relaxed">
                      Vos données de planning et vos réglages sont <span className="text-[#E30613]">entièrement conservés</span>.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <button 
                    onClick={handleUpdate}
                    className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-red-200 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-bolt"></i>
                    Installer maintenant
                  </button>
                  <button 
                    onClick={() => setShowUpdatePopup(false)}
                    className="w-full bg-gray-50 text-gray-400 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] active:scale-95 transition-all"
                  >
                    Plus tard
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <Analytics code={state.config.analyticsCode} />
      </div>
    </HashRouter>
  );
};

const RequireProfile: React.FC<{ authenticated: boolean; state: AppState; onLogin: (u: UserProfile) => void }> = ({ authenticated, state, onLogin }) => {
  if (authenticated) return <Outlet />;
  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#E30613]">
      <Link to="/" className="fixed top-3 left-3 z-[80] h-10 px-4 flex items-center gap-2 bg-white text-[#E30613] rounded-full shadow-lg text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform">
        <span className="text-base leading-none">‹</span> Accueil
      </Link>
      <Login state={state} onLogin={onLogin} />
    </div>
  );
};

const NavLink: React.FC<{ to: string, label: string, icon: string, also?: string[] }> = ({ to, label, icon, also }) => {
  const location = useLocation();
  const isActive = location.pathname === to || !!also?.includes(location.pathname);
  return (
    <Link to={to} className={`flex-1 flex flex-col items-center justify-center h-full text-center transition-all ${isActive ? 'text-[#E30613] font-black bg-red-50/50' : 'text-gray-500 font-bold'}`}>
      <i className={`${icon} text-lg mb-0.5`}></i>
      <span className="text-[9px] uppercase tracking-tighter leading-none">{label}</span>
    </Link>
  );
};

export default App;
