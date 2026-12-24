
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface StrikeNoticeProps {
  state: AppState;
}

const StrikeNotice: React.FC<StrikeNoticeProps> = ({ state }) => {
  const navigate = useNavigate();
  const user = state.user;
  
  const [revendications, setRevendications] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revendications.trim()) {
      alert("Veuillez indiquer vos premières revendications.");
      return;
    }

    const subject = encodeURIComponent(`préavis de grève - ${user?.pseudo || 'Agent'} - ${user?.service || 'Service non précisé'}`);
    const body = encodeURIComponent(
      `DEMANDE DE PRÉAVIS DE GRÈVE & PROGRAMMATION AG\n` +
      `----------------------------------------------\n` +
      `Agent initiateur : ${user?.pseudo} ${user?.lastName || ''}\n` +
      `Profession : ${user?.profession || 'Non précisé'}\n` +
      `Service / Pôle : ${user?.service || 'Non précisé'} / ${user?.pole || 'Non précisé'}\n\n` +
      `PREMIÈRES REVENDICATIONS :\n` +
      `${revendications}\n\n` +
      `DEMANDE :\n` +
      `Nous souhaitons programmer avec la CGT une Assemblée Générale (AG) pour rédiger ensemble le préavis et organiser l'action.\n\n` +
      `----------------------------------------------\n` +
      `Note : Ce message a été généré via l'application Planning+.\n` +
      `Merci de me recontacter rapidement pour caler une date d'AG.`
    );

    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 text-center">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-[#E30613] border border-red-100 shadow-sm">
            <i className="fa-solid fa-check-double text-3xl"></i>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight leading-tight">Demande transmise !</h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 px-4">
            Ton application de messagerie doit s'ouvrir pour envoyer vos revendications à <strong>{contactEmail}</strong>. 
            <br/><br/>
            Un délégué CGT vous contactera très rapidement pour organiser l'Assemblée Générale (AG). 
            <br/><br/>
            <span className="font-black text-[#E30613] uppercase tracking-widest">L'union fait la force !</span>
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
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Préavis de Grève</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-gradient-to-br from-red-600 to-gray-900 p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6 text-white">
        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
           <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-white/10">
              <i className="fa-solid fa-hand-fist text-xl"></i>
           </div>
           <div>
              <h3 className="font-black uppercase text-xs tracking-tight">Mon équipe veut agir ?</h3>
              <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">S'organiser pour gagner</p>
           </div>
        </div>

        <div className="text-xs font-bold leading-relaxed text-justify space-y-4 text-white/90">
          <p>
            Votre équipe, votre pôle ou votre profession souhaite déposer un préavis de grève pour faire entendre vos droits ?
          </p>
          <p className="bg-white/10 p-4 rounded-2xl border border-white/10 italic">
            "Indiquez vos premières revendications ci-dessous et programmez avec nous une Assemblée Générale (AG) pour rédiger ensemble le préavis et lancer l'action collective."
          </p>
        </div>
      </div>

      <form onSubmit={handleSendMail} className="space-y-6">
        <div className="bg-white p-8 rounded-[3.5rem] shadow-lg border border-gray-100 space-y-8">
           <div className="space-y-4">
              <div className="flex justify-between items-center ml-2 pr-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Vos premières revendications :</label>
                <span className={`text-[9px] font-black ${revendications.length > 900 ? 'text-red-500' : 'text-gray-300'}`}>{revendications.length} / 1000</span>
              </div>
              <textarea
                value={revendications}
                onChange={(e) => setRevendications(e.target.value.substring(0, 1000))}
                placeholder="Listez ici ce que vous demandez (effectifs, matériel, primes, conditions de travail...)"
                rows={6}
                className="w-full bg-gray-50 border-2 border-gray-100 p-6 rounded-[2.5rem] text-sm font-bold outline-none focus:ring-4 focus:ring-red-100 focus:border-red-200 transition-all resize-none"
              ></textarea>
           </div>

           <div className="space-y-4 pt-2">
              <button
                type="submit"
                className="w-full bg-[#E30613] text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-red-200 active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-red-700"
              >
                Lancer l'action collective <i className="fa-solid fa-bullhorn"></i>
              </button>
              
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-200 flex items-start gap-4">
                 <i className="fa-solid fa-people-group text-gray-400 mt-1"></i>
                 <p className="text-[10px] text-gray-500 font-bold leading-relaxed italic">
                   "Ce message sera envoyé à l'équipe CGT pour préparer l'AG avec vous. Seule l'action collective permet d'obtenir des victoires concrètes au CHU."
                 </p>
              </div>
           </div>
        </div>
      </form>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • FORCE COLLECTIVE</p>
      </div>
    </div>
  );
};

export default StrikeNotice;
