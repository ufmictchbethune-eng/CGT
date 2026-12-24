
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface ExposureReportProps {
  state: AppState;
}

const ExposureReport: React.FC<ExposureReportProps> = ({ state }) => {
  const navigate = useNavigate();
  const user = state.user;
  
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSendExpositionMail = (e: React.FormEvent) => {
    e.preventDefault();
    
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    const subject = encodeURIComponent(`Signalement Exposition Amiante/Toxique - ${user?.pseudo || 'Agent'}`);
    const body = encodeURIComponent(
      `SIGNALEMENT EXPOSITION PRODUITS TOXIQUES / AMIANTE\n` +
      `-------------------------------------------------\n` +
      `Agent : ${user?.pseudo} ${user?.lastName || ''}\n` +
      `Service : ${user?.service || 'Non précisé'}\n` +
      `Métier : ${user?.profession || 'Non précisé'}\n\n` +
      `DESCRIPTION DE L'EXPOSITION :\n` +
      `${description || 'Aucune description fournie.'}\n\n` +
      `-------------------------------------------------\n` +
      `RAPPEL DES ACTIONS DEMANDÉES :\n` +
      `1. Demander une fiche d'exposition à la direction (avec ${contactEmail} en copie).\n` +
      `2. Déclarer un Accident de Travail (AT) sans délai.\n\n` +
      `Merci de me proposer un accompagnement pour ces démarches.`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleSendPathologyMail = () => {
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    const subject = encodeURIComponent("pathologie amiante");
    const body = encodeURIComponent(
      `DEMANDE D'AIDE : PATHOLOGIE LIÉE À L'AMIANTE OU CANCÉROGÈNE\n` +
      `----------------------------------------------------------\n` +
      `Agent : ${user?.pseudo} ${user?.lastName || ''}\n` +
      `Service : ${user?.service || 'Non précisé'}\n\n` +
      `Je souhaite être contacté au sujet d'une pathologie me concernant (ou un proche) potentiellement liée à une exposition passive ou active.\n\n` +
      `Note : Ce message est envoyé via l'application Planning+.`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  if (submitted) {
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 text-center">
          <div className="w-20 h-20 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-600 border border-yellow-100 shadow-sm">
            <i className="fa-solid fa-triangle-exclamation text-3xl"></i>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight leading-tight">Signalement préparé !</h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 px-4">
            Ton application de messagerie doit s'ouvrir pour envoyer le signalement à <strong>{contactEmail}</strong>. 
            <br/><br/>
            N'oublie pas : <strong>déclare ton Accident de Travail (AT)</strong> le plus vite possible auprès de ton encadrement.
          </p>
          <button 
            onClick={() => navigate('/outils')}
            className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
          >
            Retour aux outils+
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-10 pt-2">
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Exposition Toxique</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-gradient-to-br from-yellow-500 to-orange-600 p-8 rounded-[3rem] shadow-lg text-white space-y-4">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 border border-white/20">
              <i className="fa-solid fa-person-circle-exclamation text-xl"></i>
           </div>
           <h3 className="font-black uppercase text-sm tracking-tight leading-tight">Actions Prioritaires à faire de suite :</h3>
        </div>
        <div className="space-y-3 pt-2">
           <div className="bg-black/10 p-4 rounded-2xl border border-white/10 flex gap-4 items-start">
              <div className="w-6 h-6 bg-white text-orange-600 rounded-full flex items-center justify-center font-black text-[10px] shrink-0 mt-0.5">1</div>
              <p className="text-[11px] font-black leading-relaxed">Demande IMMÉDIATEMENT une <span className="underline">fiche d'exposition</span> à ta direction en mettant {state.config.contactEmail || 'cgt.chbethune@gmail.com'} en copie.</p>
           </div>
           <div className="bg-black/10 p-4 rounded-2xl border border-white/10 flex gap-4 items-start">
              <div className="w-6 h-6 bg-white text-orange-600 rounded-full flex items-center justify-center font-black text-[10px] shrink-0 mt-0.5">2</div>
              <p className="text-[11px] font-black leading-relaxed">Déclare sans attendre un <span className="underline">Accident de Travail (AT)</span> pour tracer l'événement.</p>
           </div>
        </div>
      </div>

      <form onSubmit={handleSendExpositionMail} className="space-y-6">
        <div className="bg-white p-8 rounded-[3.5rem] shadow-lg border border-gray-100 space-y-6">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Description succincte des faits :</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Lieu, date, produit identifié ou soupçonné, durée de l'exposition..."
                rows={5}
                className="w-full bg-gray-50 border-2 border-gray-100 p-6 rounded-[2.5rem] text-sm font-bold outline-none focus:ring-4 focus:ring-yellow-100 focus:border-yellow-200 transition-all resize-none"
              ></textarea>
           </div>

           <button
             type="submit"
             className="w-full bg-[#E30613] text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-red-700"
           >
             Signaler à la CGT <i className="fa-solid fa-envelope-circle-check"></i>
           </button>
        </div>
      </form>

      {/* SECTION PATHOLOGIE */}
      <div className="bg-gray-900 p-8 rounded-[3.5rem] shadow-xl text-white space-y-6 relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shrink-0">
                <i className="fa-solid fa-notes-medical text-xl"></i>
             </div>
             <h3 className="font-black uppercase text-xs tracking-widest leading-tight">Victime d'une pathologie ?</h3>
          </div>
          <p className="text-[11px] text-gray-400 font-bold leading-relaxed">
            Si toi ou un proche êtes victime d'une pathologie potentiellement liée à l'exposition passive ou active à l'amiante ou à un cancérogène :
          </p>
          <button
            onClick={handleSendPathologyMail}
            className="w-full bg-white text-gray-900 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            Aide Pathologie Amiante <i className="fa-solid fa-hand-holding-medical text-red-600"></i>
          </button>
        </div>
        <i className="fa-solid fa-biohazard absolute -right-6 -bottom-6 text-9xl opacity-5"></i>
      </div>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • PRÉVENTION DES RISQUES PROFESSIONNELS</p>
      </div>
    </div>
  );
};

export default ExposureReport;
