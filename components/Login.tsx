
import React, { useState, useEffect } from 'react';
import { AppState, UserProfile } from '../types';

interface LoginProps {
  state: AppState;
  onLogin: (user: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ state, onLogin }) => {
  const [pseudo, setPseudo] = useState('');
  const [profession, setProfession] = useState('');
  const [pole, setPole] = useState('');
  const [service, setService] = useState('');
  const [step, setStep] = useState(1);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showIosInstructions, setShowIosInstructions] = useState(false);
  const [showAndroidInstructions, setShowAndroidInstructions] = useState(false);

  const LOGO_URL = state.config.logoUrl || './icons/logo-cgt-transparent.gif';

  useEffect(() => {
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
    // Ouverte dans l'appli CGT Béthune : c'est elle qu'on installe, pas Planning+ séparément
    let embedded = false; try { embedded = window.self !== window.top; } catch { embedded = true; }
    setStep(2);
    const handleBeforeInstallPrompt = (e: Event) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = () => {
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    const isAndroid = /Android/.test(navigator.userAgent);
    if (deferredPrompt) { deferredPrompt.prompt(); setDeferredPrompt(null); } 
    else if (isIos) setShowIosInstructions(true);
    else if (isAndroid) setShowAndroidInstructions(true);
    else alert("Utilise le menu de ton navigateur pour l'installer.");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pseudo.trim()) {
      // Fix: Added missing geTarget property to satisfy UserProfile interface requirement
      onLogin({ 
        id: Date.now().toString(), 
        name: '', 
        lastName: '', 
        pseudo: pseudo.trim(), 
        profession: profession.trim(), 
        pole: pole.trim(), 
        service: service.trim(), 
        status: 'Titulaire', 
        weeklyTarget: state.config.defaultWeeklyTarget || 35, 
        workRegime: 'Jour', 
        timePercentage: 100, 
        rhType: 'Fixe', 
        sundayRange: '0-9', 
        caDays: 25, 
        rttDays: state.config.defaultRttDays || 0, 
        extraCaDays: 0, 
        rcaDays: 0, 
        habitualAmplitude: 7.5, 
        oatCaDays: 25,
        geTarget: 12
      });
    } else alert("Pseudo obligatoire.");
  };

  return (
    <div className="min-h-screen bg-[#E30613] flex flex-col items-center justify-center p-4 text-white overflow-hidden relative">
      {showIosInstructions && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-6" onClick={() => setShowIosInstructions(false)}>
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 space-y-6 animate-fadeIn text-center text-gray-900" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-2 text-[#E30613]"><i className="fa-brands fa-apple text-3xl"></i></div>
            <h3 className="text-xl font-black uppercase tracking-tight">Installation iPhone</h3>
            <div className="space-y-4 text-left text-xs">
              <div className="flex gap-4 items-start bg-gray-50 p-3 rounded-2xl"><div className="w-6 h-6 bg-[#E30613] rounded-full flex items-center justify-center font-black text-[10px] text-white shrink-0">1</div><p className="font-bold text-gray-600 leading-tight">Appuie sur le bouton Partager <i className="fa-solid fa-arrow-up-from-bracket text-blue-500 mx-1"></i> en bas de Safari.</p></div>
              <div className="flex gap-4 items-start bg-gray-50 p-3 rounded-2xl"><div className="w-6 h-6 bg-[#E30613] rounded-full flex items-center justify-center font-black text-[10px] text-white shrink-0">2</div><p className="font-bold text-gray-600 leading-tight">Choisis <span className="font-black text-gray-900">Sur l'écran d'accueil</span> <i className="fa-regular fa-square-plus text-gray-400 ml-1"></i>.</p></div>
              <div className="flex gap-4 items-start bg-gray-50 p-3 rounded-2xl"><div className="w-6 h-6 bg-[#E30613] rounded-full flex items-center justify-center font-black text-[10px] text-white shrink-0">3</div><p className="font-bold text-gray-600 leading-tight">Appuie sur <span className="font-black text-blue-600 uppercase">Ajouter</span> en haut à droite.</p></div>
            </div>
            <button onClick={() => { setShowIosInstructions(false); setStep(2); }} className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all">C'est fait !</button>
          </div>
        </div>
      )}
      {showAndroidInstructions && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-6" onClick={() => setShowAndroidInstructions(false)}>
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 space-y-6 animate-fadeIn text-center text-gray-900" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-2 text-[#E30613]"><i className="fa-brands fa-android text-3xl"></i></div>
            <h3 className="text-xl font-black uppercase tracking-tight">Installation Android</h3>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-left space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 bg-[#E30613] rounded-full flex items-center justify-center font-black text-[10px] text-white shrink-0 mt-0.5">!</div>
                <p className="text-xs font-bold text-gray-700 leading-relaxed">
                  Installe l'appli sur l'écran d'accueil de ton téléphone grâce aux paramètres de ton navigateur <i className="fa-solid fa-ellipsis-vertical mx-1 text-gray-400"></i>
                </p>
              </div>
            </div>
            <button onClick={() => { setShowAndroidInstructions(false); setStep(2); }} className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all">C'est fait !</button>
          </div>
        </div>
      )}
      <div className="max-w-md w-full bg-white text-gray-900 p-8 rounded-[3rem] shadow-2xl relative z-10">
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 mb-4 rounded-full shadow-2xl flex items-center justify-center overflow-hidden">
            <img src={LOGO_URL} alt="Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-xl font-black text-center text-gray-900 tracking-tight leading-none uppercase">
            Planning+ <br/>
            <span className="text-gray-900 text-sm font-black">{state.config.institutionName || 'CH Béthune/Beuvry'}</span><br/>
            <span className="text-[#E30613] text-sm font-bold opacity-80 tracking-tighter normal-case">Trace ton travail <span className="underline decoration-2">réel</span> et bien plus...😉</span>
          </h1>
        </div>
        {step === 1 ? (
          <div className="space-y-6 animate-fadeIn text-center">
            <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 mb-2">
              <h2 className="text-sm font-black mb-3 text-red-700 uppercase leading-tight tracking-tight">Installe l'application pour commencer</h2>
              <p className="text-[10px] text-gray-500 leading-relaxed font-bold italic">L'application doit être installée pour fonctionner correctement et sauvegarder ton planning.</p>
              {/Android/.test(navigator.userAgent) && (
                <p className="mt-4 text-[10px] font-black text-[#E30613] uppercase leading-tight">
                  installe l'appli sur l'écran d'accueil de ton téléphone grâce aux paramètres de ton navigateur <i className="fa-solid fa-ellipsis-vertical ml-1"></i>
                </p>
              )}
            </div>
            <div className="space-y-3 pt-2">
              <button onClick={handleInstallClick} className="w-full bg-[#E30613] text-white py-5 rounded-2xl font-black shadow-lg uppercase tracking-widest text-[11px] flex items-center justify-center gap-3"><i className="fa-solid fa-cloud-arrow-down text-lg"></i> Installe l'application maintenant</button>
              <button onClick={() => setStep(2)} className="w-full bg-white border-2 border-gray-100 text-gray-400 py-4 rounded-2xl font-black active:scale-95 transition-all uppercase tracking-widest text-[10px]">Essayer sans installer <i className="fa-solid fa-arrow-right ml-2"></i></button>
              <div className="space-y-2 mt-4">
                <div className="flex items-center justify-center gap-2 text-[8px] font-black text-gray-300 uppercase tracking-[0.2em]">
                  <i className="fa-solid fa-shield-halved text-[10px]"></i> 100% compatible RGPD
                </div>
                <div className="flex items-center justify-center gap-2 text-[7px] font-black text-gray-400 uppercase tracking-[0.05em] px-4 leading-tight opacity-70">
                  <i className="fa-solid fa-bell-slash text-[8px]"></i> Cette appli n'envoie aucune notification pour préserver votre droit à la déconnexion
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 animate-slideUp max-h-[65vh] overflow-y-auto px-1 custom-scrollbar">
            <div className="mb-6"><h2 className="text-base font-black text-gray-900 uppercase">Bienvenue !</h2><p className="text-[10px] text-gray-400 font-bold uppercase">Création de ton espace</p></div>
            <div><label className="block text-[9px] font-black text-gray-400 uppercase mb-1 ml-1">Pseudo / Prénom *</label><input required type="text" value={pseudo} onChange={(e) => setPseudo(e.target.value)} placeholder="Ton prénom" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-3 text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" /></div>
            <div><label className="block text-[9px] font-black text-gray-400 uppercase mb-1 ml-1">Profession</label><input type="text" value={profession} onChange={(e) => setProfession(e.target.value)} placeholder="Infirmier, ASH..." className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-[#E30613]" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-[9px] font-black text-gray-400 uppercase mb-1 ml-1">Pôle</label><input type="text" value={pole} onChange={(e) => setPole(e.target.value)} placeholder="Gériatrie" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-3 text-sm outline-none" /></div>
              <div><label className="block text-[9px] font-black text-gray-400 uppercase mb-1 ml-1">Service</label><input type="text" value={service} onChange={(e) => setService(e.target.value)} placeholder="Purpan" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-3 text-sm outline-none" /></div>
            </div>
            <div className="pt-2"><button type="submit" className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black shadow-lg uppercase tracking-widest text-sm">Accéder à mon planning</button><button type="button" onClick={() => setStep(1)} className="w-full text-gray-400 text-[10px] font-black uppercase tracking-widest py-3"><i className="fa-solid fa-arrow-left mr-2"></i> Retour</button></div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
