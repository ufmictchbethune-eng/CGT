
import React, { useState, useMemo } from 'react';
import { AppState } from '../types';

interface FormationsProps {
  state: AppState;
}

const Formations: React.FC<FormationsProps> = ({ state }) => {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';

  const dates2026 = state.config.formationDates && state.config.formationDates.length > 0 ? state.config.formationDates : [
    'Jeudi 19 Mars 2026',
    'Mardi 24 Mars 2026',
    'Jeudi 9 Avril 2026',
    'Jeudi 21 Mai 2026',
    'Jeudi 18 Juin 2026',
    'Mardi 15 Septembre 2026',
    'Mardi 22 Septembre 2026',
    'Jeudi 15 Octobre 2026',
    'Mardi 17 Novembre 2026'
  ];

  const monthMap: { [key: string]: number } = {
    'Janvier': 0, 'Février': 1, 'Mars': 2, 'Avril': 3, 'Mai': 4, 'Juin': 5,
    'Juillet': 6, 'Août': 7, 'Septembre': 8, 'Octobre': 9, 'Novembre': 10, 'Décembre': 11
  };

  const filteredDates = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    return dates2026.filter(dateStr => {
      const parts = dateStr.split(' ');
      // Format attendu: [JourSemaine] [JourNumero] [Mois] [Annee]
      // Ex: Jeudi 19 Mars 2026
      if (parts.length < 4) return false;
      
      const day = parseInt(parts[1]);
      const month = monthMap[parts[2]];
      const year = parseInt(parts[3]);
      
      if (isNaN(day) || month === undefined || isNaN(year)) return false;
      
      const sessionDate = new Date(year, month, day);
      return sessionDate >= now;
    });
  }, []);

  const [formData, setFormData] = useState({
    civilite: 'Mme',
    nom: '',
    prenom: '',
    grade: '',
    pole: '',
    service: '',
    tel: '',
    email: '',
    dateSession: filteredDates[0] || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`Inscription Formation CGT : ${formData.dateSession} - ${formData.nom} ${formData.prenom}`);
    const body = encodeURIComponent(
      `DEMANDE D'INSCRIPTION FORMATION SYNDICALE\n` +
      `------------------------------------------\n` +
      `Session choisie : ${formData.dateSession}\n\n` +
      `IDENTITÉ :\n` +
      `- ${formData.civilite} ${formData.nom} ${formData.prenom}\n` +
      `- Grade/Fonction : ${formData.grade}\n` +
      `- Pôle : ${formData.pole}\n` +
      `- Service : ${formData.service}\n\n` +
      `CONTACT :\n` +
      `- Tél : ${formData.tel}\n` +
      `- Email : ${formData.email}\n\n` +
      `Note : Merci de me faire parvenir la demande d'autorisation d'absence syndicale correspondante.`
    );

    // Force l'ouverture du client mail via mailto
    const mailtoUrl = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
    
    // Délai pour permettre au navigateur de réagir au mailto avant le re-render
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 border border-green-100">
            <i className="fa-solid fa-envelope-circle-check text-3xl"></i>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight">Email Préparé !</h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8">
            Ton application de messagerie doit s'ouvrir pour envoyer ton inscription à <strong>{contactEmail}</strong>. 
            <br/><br/>
            N'oublie pas d'appuyer sur "Envoyer" !
          </p>
          <button 
            onClick={() => { setSubmitted(false); setShowForm(false); }}
            className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all"
          >
            Retour aux formations
          </button>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
          <button onClick={() => setShowForm(false)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Inscription Formation</h2>
          <div className="w-10"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-id-card text-[#E30613]"></i>
              <h3 className="font-black text-xs uppercase tracking-widest">Identité & Poste</h3>
            </div>
            
            <div className="flex gap-4 mb-2">
              {['Mme', 'M.'].map(c => (
                <label key={c} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="civilite" 
                    checked={formData.civilite === c}
                    onChange={() => setFormData({...formData, civilite: c})}
                    className="w-4 h-4 accent-[#E30613]"
                  />
                  <span className="text-xs font-bold text-gray-700">{c}</span>
                </label>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Nom</label>
                <input required type="text" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Prénom</label>
                <input required type="text" value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Grade / Fonction</label>
              <input required type="text" value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} placeholder="IDE, ASH, Adjoint adm..." className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Pôle</label>
                <input type="text" value={formData.pole} onChange={e => setFormData({...formData, pole: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Service</label>
                <input type="text" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-calendar-day text-[#E30613]"></i>
              <h3 className="font-black text-xs uppercase tracking-widest">Choix de la session</h3>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2 leading-tight block">
                Sélectionne une date disponible en 2026
              </label>
              <select 
                value={formData.dateSession} 
                onChange={e => setFormData({...formData, dateSession: e.target.value})}
                className="w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-2xl text-sm font-black outline-none focus:ring-2 focus:ring-[#E30613]"
              >
                {filteredDates.length > 0 ? (
                  filteredDates.map(d => <option key={d} value={d}>{d}</option>)
                ) : (
                  <option value="">Aucune session disponible</option>
                )}
              </select>
              <p className="mt-4 text-[10px] text-[#E30613] font-black uppercase tracking-widest italic text-center px-4 leading-relaxed">
                "Ton inscription doit se faire impérativement plus d'un mois avant la date de la formation."
              </p>
            </div>
          </section>

          <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-phone text-[#E30613]"></i>
              <h3 className="font-black text-xs uppercase tracking-widest">Contact</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Téléphone</label>
                <input required type="tel" value={formData.tel} onChange={e => setFormData({...formData, tel: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Email</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
              </div>
            </div>
          </section>

          <div className="space-y-4">
            <button 
              type="submit"
              disabled={filteredDates.length === 0}
              className={`w-full ${filteredDates.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#E30613] shadow-red-200 active:scale-[0.98] shadow-xl'} text-white py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3`}
            >
              Valide ton inscription <i className="fa-solid fa-paper-plane"></i>
            </button>
            
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
               <div className="flex items-center gap-2 mb-2">
                  <i className="fa-solid fa-shield-halved text-gray-400 text-[10px]"></i>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Protection des données (RGPD)</span>
               </div>
               <p className="text-[9px] text-gray-400 font-bold leading-relaxed italic">
                 Les données saisies (Nom, Prénom, Grade, Pôle, Contact) ne sont pas sauvegardées sur nos serveurs. Elles servent uniquement à générer l'e-mail d'inscription transmis directement depuis ta messagerie personnelle à {contactEmail}.
               </p>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">Formations <span className="text-[#E30613]">2026</span></h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed px-4">
            Parce que connaître tes droits est la première étape pour les défendre.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-md border border-gray-100 overflow-hidden group">
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-black text-[#E30613] uppercase tracking-[0.3em]">Session Spéciale</span>
            <h3 className="text-xl font-black text-gray-900 leading-tight">{state.config.formationTitle || "Fiche de paie & Entretien annuel"}</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <i className="fa-solid fa-circle-check text-green-500 mt-1"></i>
              <p className="text-xs font-bold text-gray-700 leading-relaxed">{state.config.formationDesc1 || "Apprends à décrypter chaque ligne de ta fiche de paie et toute l'Histoire des luttes qui les ont créées..."}</p>
            </div>
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <i className="fa-solid fa-circle-check text-green-500 mt-1"></i>
              <p className="text-xs font-bold text-gray-700 leading-relaxed">{state.config.formationDesc2 || "Prépare ton entretien annuel, comprends ses enjeux et prépare la contestation"}</p>
            </div>
          </div>

          <button 
            onClick={() => setShowForm(true)}
            disabled={filteredDates.length === 0}
            className={`block w-full ${filteredDates.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#E30613] shadow-red-100 active:scale-95 shadow-lg'} text-white text-center py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all`}
          >
            {filteredDates.length > 0 ? "Inscris-toi ici" : "Plus de sessions disponibles"} <i className="fa-solid fa-pen-to-square ml-2 text-[10px]"></i>
          </button>
        </div>
      </div>

      <div className="bg-[#1E3A8A] p-8 rounded-[3rem] text-white shadow-xl shadow-blue-100">
        <div className="flex items-center gap-4 mb-4">
           <i className="fa-solid fa-info-circle text-2xl"></i>
           <h4 className="font-black text-sm uppercase tracking-tight">Le savais-tu ?</h4>
        </div>
        <p className="text-xs opacity-90 leading-relaxed font-medium">
          Tout agent hospitalier a droit à 12 jours de formation syndicale par an, avec maintien intégral du salaire. N'attends plus pour faire valoir ce droit !
        </p>
      </div>

      <div className="text-center py-4">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • FORMATIONS 2026</p>
      </div>
    </div>
  );
};

export default Formations;
