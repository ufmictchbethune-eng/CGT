
import React, { useState } from 'react';
import { AppState } from '../types';

const CONTRIBUTION_CATEGORIES = [
  { category: 'C', quarterlyAmount: 19 },
  { category: 'B', quarterlyAmount: 25 },
  { category: 'A', quarterlyAmount: 31 },
] as const;

interface AdhesionProps {
  state: AppState;
}

const Adhesion: React.FC<AdhesionProps> = ({ state }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    civilite: 'Mme',
    nom: '',
    prenom: '',
    naissance: '',
    adresse: '',
    cp: '',
    ville: '',
    tel: '',
    email: '',
    grade: '',
    pole: '',
    service: '',
    site: state.config.institutionName || '',
    statut: [] as string[],
    cotisationCategorie: '',
    message: ''
  });

  const selectedContribution = CONTRIBUTION_CATEGORIES.find(option => option.category === formData.cotisationCategorie);
  const quarterlyContribution = selectedContribution?.quarterlyAmount || 0;
  const annualContribution = quarterlyContribution * 4;
  const estimatedAnnualTaxCredit = annualContribution * 0.66;
  const estimatedAnnualRealCost = annualContribution - estimatedAnnualTaxCredit;

  const handleCheckbox = (val: string) => {
    setFormData(prev => ({
      ...prev,
      statut: prev.statut.includes(val) 
        ? prev.statut.filter(s => s !== val) 
        : [...prev.statut, val]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    const subject = encodeURIComponent(`DEMANDE D'ADHÉSION CGT ${state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} : ${formData.nom} ${formData.prenom}`);
    const body = encodeURIComponent(
      `BULLETIN D'ADHÉSION SYNDICALE (VIA APP)\n` +
      `------------------------------------------\n` +
      `IDENTITÉ :\n` +
      `- Civilité : ${formData.civilite}\n` +
      `- Nom : ${formData.nom}\n` +
      `- Prénom : ${formData.prenom}\n` +
      `- Né(e) le : ${formData.naissance}\n\n` +
      `COORDONNÉES :\n` +
      `- Adresse : ${formData.adresse}\n` +
      `- CP : ${formData.cp}\n` +
      `- Ville : ${formData.ville}\n` +
      `- Tél : ${formData.tel}\n` +
      `- Email : ${formData.email}\n\n` +
      `SITUATION PROFESSIONNELLE :\n` +
      `- Grade/Métier : ${formData.grade}\n` +
      `- Pôle : ${formData.pole}\n` +
      `- Service : ${formData.service}\n` +
      `- Site : ${formData.site}\n` +
      `- Statut : ${formData.statut.join(', ')}\n\n` +
      `COTISATION :\n` +
      `- Catégorie : ${selectedContribution ? `Catégorie ${selectedContribution.category}` : 'Non sélectionnée'}\n` +
      `- Montant trimestriel : ${selectedContribution ? selectedContribution.quarterlyAmount : 0} €\n` +
      `- Cotisation annuelle (4 trimestres) : ${annualContribution.toFixed(2)} €\n` +
      `- Crédit d’impôt annuel estimé (66 %) : ${estimatedAnnualTaxCredit.toFixed(2)} €\n` +
      `- Coût réel annuel estimé : ${estimatedAnnualRealCost.toFixed(2)} €\n\n` +
      `MESSAGE / PRÉCISIONS :\n` +
      `${formData.message || 'Aucune précision.'}\n\n` +
      `Note : Merci de contacter l'adhérent pour finaliser l'adhésion.`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (submitted) {
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 border border-green-100">
            <i className="fa-solid fa-envelope-circle-check text-3xl"></i>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight">Email Préparé !</h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8">
            Ton application de messagerie doit s'ouvrir pour envoyer ton bulletin d'adhésion à <strong>{contactEmail}</strong>. 
            <br/><br/>
            N'oublie pas d'appuyer sur "Envoyer" dans ton client mail !
          </p>
          
          <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 mb-8 text-left">
            <h3 className="text-xs font-black text-[#E30613] uppercase tracking-widest mb-3 text-center">Pour finaliser votre adhésion</h3>
            <p className="text-[11px] text-red-800 font-bold leading-relaxed">
              L’équipe CGT vous indiquera comment transmettre votre RIB par un canal sécurisé. Contact : <strong>{contactEmail}</strong>.
            </p>
          </div>

          <button 
            onClick={() => window.location.hash = "/"}
            className="text-gray-400 font-black text-[10px] uppercase tracking-widest hover:text-[#E30613] transition-colors"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">Rejoindre la <span className="text-[#E30613]">CGT</span></h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed px-4">
            Bulletin d'adhésion officiel - {state.config.institutionName || 'CH Béthune/Beuvry'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <i className="fa-solid fa-user text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">Identité</h3>
          </div>
          <div className="flex gap-4 mb-2">
            {['M', 'Mme', 'Autre'].map(c => (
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
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Date de naissance</label>
            <input required type="date" value={formData.naissance} onChange={e => setFormData({...formData, naissance: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
          </div>
        </section>

        <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <i className="fa-solid fa-location-dot text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">Coordonnées</h3>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Adresse</label>
            <textarea value={formData.adresse} onChange={e => setFormData({...formData, adresse: e.target.value})} rows={2} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613] resize-none"></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Code Postal</label>
              <input type="text" value={formData.cp} onChange={e => setFormData({...formData, cp: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Ville</label>
              <input type="text" value={formData.ville} onChange={e => setFormData({...formData, ville: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Téléphone</label>
              <input type="tel" value={formData.tel} onChange={e => setFormData({...formData, tel: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Email</label>
              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>
          </div>
        </section>

        <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <i className="fa-solid fa-briefcase text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">Situation Pro</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Grade / Métier</label>
              <input type="text" value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Pôle</label>
              <input type="text" value={formData.pole} onChange={e => setFormData({...formData, pole: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Service</label>
            <input type="text" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Site principal</label>
            <input type="text" value={formData.site} placeholder="Béthune / Beuvry" onChange={e => setFormData({...formData, site: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Statut</label>
            <div className="flex flex-wrap gap-2">
              {['CDI', 'CDD', 'Titulaire', 'Stagiaire'].map(s => (
                <button 
                  key={s}
                  type="button"
                  onClick={() => handleCheckbox(s)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all border ${formData.statut.includes(s) ? 'bg-[#E30613] text-white border-transparent shadow-md' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <i className="fa-solid fa-calculator text-[#E30613]"></i>
            <h3 className="font-black text-xs uppercase tracking-widest">Ma Cotisation</h3>
          </div>
          
          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-400 uppercase ml-2 leading-tight block">
              Choisissez votre catégorie de cotisation trimestrielle
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CONTRIBUTION_CATEGORIES.map(option => (
                <label key={option.category} className={`cursor-pointer rounded-2xl border p-3 flex flex-col items-center gap-2 text-center transition-colors ${formData.cotisationCategorie === option.category ? 'bg-red-50 border-[#E30613] text-[#E30613]' : 'bg-gray-50 border-gray-100 text-gray-700'}`}>
                  <input
                    required
                    type="radio"
                    name="cotisationCategorie"
                    value={option.category}
                    checked={formData.cotisationCategorie === option.category}
                    onChange={() => setFormData({...formData, cotisationCategorie: option.category})}
                    className="w-4 h-4 accent-[#E30613]"
                  />
                  <span className="text-[10px] font-black uppercase">Catégorie {option.category}</span>
                  <span className="text-xs font-black">{option.quarterlyAmount} € / trimestre</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-blue-700 uppercase">Cotisation annuelle (4 trimestres) :</span>
              <span className="text-xl font-black text-blue-900">{annualContribution.toFixed(2)} €</span>
            </div>
            <div className="flex items-center justify-between border-t border-blue-200 pt-3">
              <span className="text-[10px] font-black text-blue-700 uppercase">Crédit d’impôt annuel estimé (66 %) :</span>
              <span className="text-xl font-black text-blue-900">{estimatedAnnualTaxCredit.toFixed(2)} €</span>
            </div>
            <div className="flex items-center justify-between border-t border-blue-200 pt-3">
              <span className="text-[10px] font-black text-blue-700 uppercase">Coût réel annuel estimé après crédit d’impôt (66 %) :</span>
              <span className="text-xl font-black text-blue-900">{estimatedAnnualRealCost.toFixed(2)} €</span>
            </div>
            <p className="text-[9px] text-blue-600 font-bold leading-relaxed italic border-t border-blue-200 pt-3">
              Estimation indicative : le crédit d’impôt de 66 % est plafonné à 1 % des salaires et pensions. Il ne s’applique pas si vous optez pour la déduction des frais réels.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
             <div className="flex items-center gap-3 mb-4">
              <i className="fa-solid fa-comment-dots text-[#E30613]"></i>
              <h3 className="font-black text-xs uppercase tracking-widest">Précisions</h3>
            </div>
            <textarea 
              value={formData.message} 
              onChange={e => setFormData({...formData, message: e.target.value})} 
              placeholder="Confidentialité, situation particulière..." 
              rows={3} 
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613] resize-none"
            ></textarea>
          </div>

          <div className="space-y-4">
            <button 
              type="submit"
              className="w-full bg-[#E30613] text-white py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-red-200 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              Envoyer mon adhésion <i className="fa-solid fa-paper-plane"></i>
            </button>
            
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
               <div className="flex items-center gap-2 mb-2">
                  <i className="fa-solid fa-shield-halved text-gray-400 text-[10px]"></i>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Protection des données (RGPD)</span>
               </div>
               <p className="text-[9px] text-gray-400 font-bold leading-relaxed italic">
                 En validant ce formulaire, un bulletin d'adhésion est généré et envoyé via votre messagerie personnelle. Aucune donnée n'est stockée sur nos serveurs externes. Elles sont transmises de manière sécurisée et confidentielle uniquement pour le traitement de votre adhésion par la CGT {state.config.institutionName || 'CH Béthune/Beuvry'}.
               </p>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
};

export default Adhesion;
