
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface ReferentAlerteProps {
  state: AppState;
}

const ReferentAlerte: React.FC<ReferentAlerteProps> = ({ state }) => {
  const navigate = useNavigate();
  const [includeCgtCc, setIncludeCgtCc] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    service: '',
    telephone: '',
    faits: '',
    dateFaits: '',
    lieuFaits: ''
  });

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendMail = () => {
    const to = state.config.referentAlerteEmail || "cgt.chbethune@gmail.com";
    const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
    const cc = includeCgtCc ? contactEmail : "";
    const subject = encodeURIComponent(`Signalement / Saisine du Référent Alerte - ${state.config.institutionName || 'CH Béthune/Beuvry'}`);
    const body = encodeURIComponent(
      "Bonjour,\n\n" +
      `Je souhaite saisir le collège de déontologie / référent alerte du ${state.config.institutionName || 'CH Béthune/Beuvry'} pour porter à votre connaissance les faits suivants :\n\n` +
      (formData.faits || "[Décrivez ici les faits de manière précise et factuelle]") + "\n\n" +
      "Je joins également mon formulaire de saisine rempli.\n\n" +
      "Cordialement,\n" +
      `${formData.prenom} ${formData.nom}`
    );

    let mailto = `mailto:${to}?subject=${subject}&body=${body}`;
    if (cc) mailto += `&cc=${cc}`;
    
    window.location.href = mailto;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      {/* Zone d'impression cachée */}
      <div id="printable-area" className="hidden print:block bg-white p-12 font-serif text-gray-900 leading-relaxed text-sm">
        <div className="flex justify-between items-start mb-12 border-b-2 border-gray-100 pb-8">
          <div>
            <h1 className="text-xl font-black text-[#E30613] uppercase tracking-tighter">FORMULAIRE DE SAISINE</h1>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Référent Alerte / Collège de Déontologie - {state.config.institutionName || 'CH Béthune/Beuvry'}</p>
          </div>
          <div className="text-right text-[10px] font-bold text-gray-400">
            Confidentiel
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-10">
          <div className="space-y-1">
            <p className="font-bold uppercase text-[10px] text-gray-400">Émetteur du signalement :</p>
            <p className="font-bold">{formData.nom.toUpperCase()} {formData.prenom}</p>
            <p>Service : {formData.service}</p>
            <p>Tél : {formData.telephone}</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="font-bold uppercase text-[10px] text-gray-400">Destinataire :</p>
            <p className="font-bold">Collège de Déontologie</p>
            <p>Référent Alerte du {state.config.institutionName || 'CH Béthune/Beuvry'}</p>
            <p>Fait le {today}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="font-bold underline mb-4 uppercase text-xs">1. Objet du signalement</h3>
            <p className="italic text-xs mb-4">Conformément à la procédure de recueil des signalements du {state.config.institutionName || 'CH Béthune/Beuvry'}.</p>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <p><span className="font-bold">Date des faits :</span> {formData.dateFaits || "________________"}</p>
              <p><span className="font-bold">Lieu des faits :</span> {formData.lieuFaits || "________________"}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold underline uppercase text-xs">2. Description précise des faits</h3>
            <div className="min-h-[300px] p-6 border border-gray-200 rounded-xl whitespace-pre-wrap text-justify leading-relaxed">
              {formData.faits || "\n\n\n\n\n\n\n\n\n\n"}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-12 pt-12 border-t border-gray-100">
            <div>
              <p className="text-[10px] font-bold uppercase text-gray-400 mb-8">Engagement de bonne foi :</p>
              <p className="text-[9px] italic leading-tight text-gray-500">
                Je certifie sur l'honneur que les faits relatés sont exacts et que je les ai constatés personnellement. Je suis informé(e) que la dénonciation calomnieuse est passible de sanctions.
              </p>
            </div>
            <div className="text-center">
              <p className="font-bold text-xs mb-16">Signature de l'agent :</p>
              <div className="w-full h-px bg-gray-300"></div>
            </div>
          </div>
        </div>

        <div className="fixed bottom-4 left-0 right-0 text-center text-[8pt] text-gray-400 italic">
          Document confidentiel généré via l'application Planning+ CGT {state.config.institutionName || 'CH Béthune/Beuvry'}
        </div>
      </div>

      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Référent "Alerte"</h2>
        <div className="w-10"></div>
      </div>

      {!showForm ? (
        <>
          <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6 print:hidden">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-4">
               <div className="w-12 h-12 bg-gray-900 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                  <i className="fa-solid fa-scale-balanced text-xl"></i>
               </div>
               <div>
                  <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight">Une instance indépendante</h3>
                  <p className="text-[10px] text-[#E30613] font-black uppercase tracking-widest leading-none">Mise en place suite aux alertes de la CGT</p>
               </div>
            </div>

            <div className="text-xs font-bold text-gray-600 leading-relaxed text-justify space-y-4">
              <p>
                Au {state.config.institutionName || 'CH Béthune/Beuvry'}, un collège de déontologie indépendant a été mis en place en 2023, il est compétent pour émettre des avis et formuler des propositions et recommandations sur les questions relatives au respect des principes déontologiques au {state.config.institutionName || 'CHU'}, ainsi qu’en matière de prévention des situations de conflits d’intérêts.
              </p>
            </div>
          </div>

          <section className="bg-gray-900 p-8 rounded-[3rem] text-white space-y-6 shadow-xl relative overflow-hidden print:hidden">
            <div className="relative z-10 space-y-4">
               <h3 className="text-sm font-black uppercase tracking-widest border-b border-white/20 pb-3 flex items-center gap-3">
                 <i className="fa-solid fa-circle-exclamation text-yellow-400"></i>
                 Qu’est ce que le référent-alerte ?
               </h3>
               <p className="text-[11px] leading-relaxed font-medium">
                 Le référent-alerte est la fonction qui permet de recueillir et traiter les signalements relatifs à des faits d’une particulière gravité, qu’un agent du CHU, témoin direct de ceux-ci, souhaite porter à connaissance.
               </p>
            </div>
          </section>

          <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6 print:hidden">
            <h3 className="text-xs font-black uppercase text-gray-800 tracking-widest leading-none border-l-4 border-[#E30613] pl-4">Passer à l'action</h3>
            <p className="text-[11px] font-medium text-gray-600 leading-relaxed">
              Pour saisir le référent alerte, tu dois remplir un formulaire de saisine officiel. Tu peux le faire directement ici pour générer un PDF propre.
            </p>
            <button 
              onClick={() => setShowForm(true)}
              className="w-full bg-[#E30613] text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-red-800"
            >
              Remplir le formulaire de saisine <i className="fa-solid fa-pen-to-square"></i>
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-6 animate-fadeIn print:hidden">
          <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="font-black text-xs uppercase text-gray-800">Formulaire de saisine</h3>
              <button onClick={() => setShowForm(false)} className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">
                <i className="fa-solid fa-xmark"></i> Fermer
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Nom</label>
                <input name="nom" value={formData.nom} onChange={handleInputChange} type="text" placeholder="NOM" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-gray-900" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Prénom</label>
                <input name="prenom" value={formData.prenom} onChange={handleInputChange} type="text" placeholder="Prénom" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-gray-900" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Date des faits</label>
                <input name="dateFaits" value={formData.dateFaits} onChange={handleInputChange} type="text" placeholder="Ex: 12/04/2026" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-gray-900" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Lieu des faits</label>
                <input name="lieuFaits" value={formData.lieuFaits} onChange={handleInputChange} type="text" placeholder="Ex: Purpan, Hall B" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-gray-900" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Description des faits</label>
              <textarea 
                name="faits" 
                value={formData.faits} 
                onChange={handleInputChange} 
                rows={6}
                placeholder="Décrivez ici les faits de manière précise et factuelle..." 
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-gray-900 resize-none"
              />
            </div>

            <div className="bg-gray-50 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                 <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Inclure la CGT en copie (CC)</span>
                 <button 
                   onClick={() => setIncludeCgtCc(!includeCgtCc)}
                   className={`w-12 h-6 rounded-full transition-colors relative ${includeCgtCc ? 'bg-red-500' : 'bg-gray-300'}`}
                 >
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${includeCgtCc ? 'left-7' : 'left-1'}`}></div>
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={handlePrint}
                className="w-full bg-gray-900 text-white py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Générer le Formulaire PDF <i className="fa-solid fa-file-pdf"></i>
              </button>
              <button 
                onClick={handleSendMail}
                className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Envoyer par Mail <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REFERENCES LEGALES */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 print:hidden">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.3em] mb-4 text-center">Références Légales (Code Général FPH)</h3>
        <div className="space-y-8 h-64 overflow-y-auto custom-scrollbar pr-2">
          <LawArticle 
            id="L121-1" 
            text="L'agent public exerce ses fonctions avec dignité, impartialité, intégrité et probité." 
          />
          <LawArticle 
            id="L121-10" 
            text="L'agent public doit se conformer aux instructions de son supérieur hiérarchique, sauf dans le cas où l'ordre donné est manifestement illégal et de nature à compromettre gravement un intérêt public." 
          />
        </div>
      </div>

      <div className="text-center py-6 print:hidden">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • VEILLE DÉONTOLOGIQUE 2026</p>
      </div>
    </div>
  );
};

const LawArticle: React.FC<{ id: string, text: string }> = ({ id, text }) => (
  <div className="space-y-2 border-l-2 border-gray-100 pl-4">
    <div className="text-[10px] font-black text-[#E30613] uppercase tracking-widest">Article {id}</div>
    <p className="text-[11px] font-medium text-gray-500 leading-relaxed">{text}</p>
  </div>
);

export default ReferentAlerte;
