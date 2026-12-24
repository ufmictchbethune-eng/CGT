
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { AppState } from '../types.ts';

const SoinsGratuits: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    grade: '',
    service: '',
    telephone: '',
    objet: 'Demande de gratuité des soins et produits pharmaceutiques'
  });
  const [showPreview, setShowPreview] = useState(false);

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      {/* Zone imprimable cachée à l'écran */}
      <div id="printable-area" className="hidden print:block bg-white p-12 text-gray-900 font-serif text-[12pt] leading-relaxed">
        <div className="flex justify-between items-start mb-12">
          <div className="space-y-1">
            <p className="font-bold">{formData.nom.toUpperCase()} {formData.prenom}</p>
            <p>{formData.grade}</p>
            <p>Service : {formData.service}</p>
            <p>Tél : {formData.telephone}</p>
          </div>
          <div className="text-right space-y-1">
            <p className="font-bold">À l'attention de Monsieur le Directeur Général</p>
            <p>{state.config.institutionName || 'CH Béthune/Beuvry'}</p>
          </div>
        </div>

        <div className="mb-10">
          <p className="text-right">Fait à Béthune, le {today}</p>
        </div>

        <div className="mb-10">
          <p><span className="font-bold underline">Objet :</span> {formData.objet}</p>
        </div>

        <div className="space-y-6 text-justify">
          <p>Monsieur le Directeur Général,</p>
          
          <p>
            En tant qu'agent hospitalier en activité au sein du {state.config.institutionName || 'CH Béthune/Beuvry'}, je sollicite par la présente l'application de mes droits statutaires relatifs à la gratuité des soins et des produits pharmaceutiques, conformément aux dispositions du Code général de la fonction publique (CGFP).
          </p>

          <p>
            En effet, l'article <span className="font-bold">L722-1</span> du CGFP dispose que : 
            <br/>
            <span className="italic ml-4 block mt-2">
              "Le fonctionnaire hospitalier bénéficie, dans l'établissement où il est en activité, de la gratuité :<br/>
              1° Des soins médicaux qui lui sont dispensés ;<br/>
              2° Des produits pharmaceutiques que lui délivre pour son usage personnel la pharmacie de l'établissement, sur prescription d'un médecin de ce dernier."
            </span>
          </p>

          <p>
            De même, l'article <span className="font-bold">L722-2</span> prévoit la prise en charge des frais d'hospitalisation non remboursés par les organismes de sécurité sociale pour une durée maximale de six mois.
          </p>

          <p>
            Par conséquent, je vous demande de bien vouloir donner les instructions nécessaires aux services concernés (Bureau des Entrées, Pharmacie, etc.) afin que cette gratuité me soit accordée pour les soins et prescriptions reçus au sein de l'établissement.
          </p>

          <p>
            Je vous prie d'agréer, Monsieur le Directeur Général, l'expression de mes salutations distinguées.
          </p>
        </div>

        <div className="mt-20 flex justify-between">
          <div className="text-[10pt] italic text-gray-500">
            Copie : Délégué Syndical CGT {state.config.institutionName || 'CH Béthune/Beuvry'}
          </div>
          <div className="text-center">
            <p className="font-bold underline mb-12">Signature</p>
            <p className="text-sm">{formData.prenom} {formData.nom}</p>
          </div>
        </div>
        
        <div className="fixed bottom-4 left-0 right-0 text-center text-[8pt] text-gray-400 border-t pt-2">
          Document généré par l'application Planning+ CGT {state.config.institutionName || 'CH Béthune/Beuvry'}
        </div>
      </div>

      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Soins Gratuits</h2>
        <div className="w-10"></div>
      </div>

      {!showPreview ? (
        <div className="space-y-6 print:hidden">
          <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-4">
               <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                  <i className="fa-solid fa-file-signature text-xl"></i>
               </div>
               <div>
                  <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight">Remplis tes informations</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Pour générer ton courrier personnalisé</p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Nom</label>
                <input name="nom" value={formData.nom} onChange={handleInputChange} type="text" placeholder="NOM" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Prénom</label>
                <input name="prenom" value={formData.prenom} onChange={handleInputChange} type="text" placeholder="Prénom" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Grade / Profession</label>
              <input name="grade" value={formData.grade} onChange={handleInputChange} type="text" placeholder="Ex: IDE, ASH, Adjoint Admin..." className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Service</label>
                <input name="service" value={formData.service} onChange={handleInputChange} type="text" placeholder="Ton service" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Téléphone</label>
                <input name="telephone" value={formData.telephone} onChange={handleInputChange} type="tel" placeholder="06..." className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
            </div>

            <button 
              onClick={() => setShowPreview(true)}
              disabled={!formData.nom || !formData.prenom}
              className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
            >
              Prévisualiser le courrier <i className="fa-solid fa-eye ml-2"></i>
            </button>
          </div>

          <div className="bg-emerald-50 p-8 rounded-[3rem] border border-emerald-100 space-y-4">
            <div className="flex items-center gap-3 text-emerald-700">
               <i className="fa-solid fa-circle-info text-xl"></i>
               <h4 className="font-black text-[10px] uppercase tracking-widest">Rappel de tes droits</h4>
            </div>
            <p className="text-[10px] text-emerald-800 font-bold leading-relaxed italic">
              "Le Code général de la fonction publique garantit la gratuité des soins et des médicaments pour les agents hospitaliers au sein de leur établissement employeur."
            </p>
          </div>
        </div>
      ) : (
        <div className="animate-fadeIn space-y-6 print:hidden">
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
            <div className="flex justify-between items-center border-b pb-4 mb-4">
               <h3 className="font-black text-xs uppercase text-gray-800">Aperçu du courrier</h3>
               <button onClick={() => setShowPreview(false)} className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">
                 <i className="fa-solid fa-xmark"></i> Fermer
               </button>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200 text-[10px] leading-relaxed font-serif whitespace-pre-wrap text-gray-700 max-h-[40vh] overflow-y-auto custom-scrollbar">
              {`À l'attention de Monsieur le Directeur Général
${state.config.institutionName || 'CH Béthune/Beuvry'}

Objet : ${formData.objet}

Monsieur le Directeur Général,

En tant qu'agent hospitalier en activité au sein du ${state.config.institutionName || 'CH Béthune/Beuvry'}, je sollicite par la présente l'application de mes droits statutaires relatifs à la gratuité des soins et des produits pharmaceutiques...`}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={handlePrint}
              className="bg-emerald-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-file-pdf text-lg"></i> Générer mon PDF / Imprimer
            </button>
            <button 
              onClick={() => setShowPreview(false)}
              className="text-[9px] font-black text-gray-400 uppercase tracking-widest"
            >
              <i className="fa-solid fa-arrow-left mr-2"></i> Retour au formulaire
            </button>
          </div>

          <div className="bg-red-50 p-8 rounded-[3rem] text-red-900 shadow-sm border border-red-100 space-y-4">
            <div className="flex items-center gap-3">
               <i className="fa-solid fa-triangle-exclamation text-xl text-[#E30613]"></i>
               <h4 className="font-black text-sm uppercase tracking-tight">Conseil CGT</h4>
            </div>
            <p className="text-xs opacity-90 leading-relaxed font-medium italic">
              "Une fois le PDF généré, remets-le à ton cadre ou envoie-le par courrier interne à la Direction Générale. Garde toujours une copie pour toi."
            </p>
          </div>
        </div>
      )}

      <div className="text-center py-8 print:hidden">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • DROITS ET STATUTS 2026</p>
      </div>
    </div>
  );
};

export default SoinsGratuits;
