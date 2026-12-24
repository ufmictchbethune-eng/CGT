
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface ViolenceReportProps {
  state: AppState;
}

const ViolenceReport: React.FC<ViolenceReportProps> = ({ state }) => {
  const navigate = useNavigate();
  const user = state.user;
  
  const [types, setTypes] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const violenceCategories = [
    "Violences sexistes et sexuelles",
    "Violence hiérarchique",
    "Violence de collègue(s)",
    "Violence de patient(s)"
  ];

  const handleToggleType = (type: string) => {
    setTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (types.length === 0) {
      alert("Veuillez sélectionner au moins un type de violence.");
      return;
    }

    const subject = encodeURIComponent(`Signalement Violence au Travail - ${user?.pseudo || 'Agent'}`);
    const body = encodeURIComponent(
      `SIGNALEMENT DE VIOLENCE AU TRAVAIL\n` +
      `----------------------------------\n` +
      `Agent : ${user?.pseudo} ${user?.lastName || ''}\n` +
      `Service : ${user?.service || 'Non précisé'}\n` +
      `Métier : ${user?.profession || 'Non précisé'}\n\n` +
      `TYPE(S) DE VIOLENCE :\n` +
      `${types.map(t => `- ${t}`).join('\n')}\n\n` +
      `ESTIMATION TEMPS HABILLAGE/DÉSHABILLAGE (via Profil) :\n` +
      `${user?.dressingTimeMinutes ? user.dressingTimeMinutes + ' minutes' : 'Non renseigné dans les réglages'}\n\n` +
      `DESCRIPTION DES FAITS (Sommaire) :\n` +
      `${description || 'Aucune description fournie.'}\n\n` +
      `----------------------------------\n` +
      `Note : Ce message a été généré via l'application Planning+.\n` +
      `Merci de me proposer un rendez-vous avec un délégué CGT pour en discuter en toute confidentialité.`
    );

    const contactEmail = state.config.violenceEmail || state.config.contactEmail || 'cgt.chbethune@gmail.com';
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    const contactEmail = state.config.violenceEmail || state.config.contactEmail || 'cgt.chbethune@gmail.com';
    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 border border-green-100 shadow-sm">
            <i className="fa-solid fa-check-double text-3xl"></i>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight leading-tight">Demande de rendez-vous envoyée !</h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 px-4">
            Ton application de messagerie doit s'ouvrir pour envoyer le signalement à <strong>{contactEmail}</strong>. 
            <br/><br/>
            Un délégué CGT te recontactera très rapidement pour t'accompagner en toute <span className="text-[#E30613] font-black">confidentialité</span>.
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
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Signalement Violence</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex items-center gap-4 border-b border-gray-50 pb-4">
           <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
              <i className="fa-solid fa-handshake-angle text-xl"></i>
           </div>
           <div>
              <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight">Tu n'es pas seul(e)</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">La CGT t'écoute et t'accompagne</p>
           </div>
        </div>

        <div className="text-xs font-bold text-gray-600 leading-relaxed text-justify space-y-4">
          <p>
            Victime ou témoin de violences sur ton lieu de travail ? Que ce soit de la part de la hiérarchie, de collègues ou de patients, ces actes sont <span className="text-red-600 uppercase font-black">inacceptables</span>.
          </p>
          <p className="bg-gray-50 p-4 rounded-2xl border border-gray-100 italic">
            "Le signalement ci-dessous nous permettra de préparer un premier contact avec toi pour organiser ton rendez-vous avec un délégué."
          </p>
        </div>
      </div>

      <form onSubmit={handleSendEmail} className="space-y-6">
        <div className="bg-white p-8 rounded-[3.5rem] shadow-lg border border-gray-100 space-y-8">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">1. Type(s) de violence rencontrée :</label>
              <div className="grid grid-cols-1 gap-3">
                {violenceCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleToggleType(cat)}
                    className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left ${types.includes(cat) ? 'bg-red-50 border-red-200 shadow-sm' : 'bg-gray-50 border-gray-100 opacity-60'}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${types.includes(cat) ? 'bg-red-500 border-red-500 text-white' : 'bg-white border-gray-200'}`}>
                      {types.includes(cat) && <i className="fa-solid fa-check text-[10px]"></i>}
                    </div>
                    <span className={`text-[11px] font-black uppercase tracking-tight ${types.includes(cat) ? 'text-red-900' : 'text-gray-500'}`}>{cat}</span>
                  </button>
                ))}
              </div>
           </div>

           <div className="space-y-4">
              <div className="flex justify-between items-center ml-2 pr-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">2. Description rapide :</label>
                <span className={`text-[9px] font-black ${description.length > 450 ? 'text-red-500' : 'text-gray-300'}`}>{description.length} / 500</span>
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value.substring(0, 500))}
                placeholder="Raconte-nous brièvement les faits pour que nous puissions t'orienter..."
                rows={5}
                className="w-full bg-gray-50 border-2 border-gray-100 p-6 rounded-[2.5rem] text-sm font-bold outline-none focus:ring-4 focus:ring-red-100 focus:border-red-200 transition-all resize-none"
              ></textarea>
           </div>

           <div className="space-y-4 pt-2">
              <button
                type="submit"
                className="w-full bg-[#E30613] text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-red-200 active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-red-700"
              >
                Prendre rendez-vous <i className="fa-solid fa-calendar-plus"></i>
              </button>
              
              <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start gap-4">
                 <i className="fa-solid fa-shield-halved text-blue-500 mt-1"></i>
                 <p className="text-[10px] text-blue-800 font-bold leading-relaxed italic">
                   "Ton signalement est envoyé directement depuis ta messagerie personnelle à nos délégués. Rien n'est stocké en ligne. Confidentialité garantie."
                 </p>
              </div>
           </div>
        </div>
      </form>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • CELLULE DE VEILLE</p>
      </div>
    </div>
  );
};

export default ViolenceReport;
