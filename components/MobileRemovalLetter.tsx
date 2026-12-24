import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface MobileRemovalLetterProps {
  state: AppState;
}

const MobileRemovalLetter: React.FC<MobileRemovalLetterProps> = ({ state }) => {
  const navigate = useNavigate();
  const user = state.user;
  
  const [managerName, setManagerName] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

   const letterContent = `À l'attention de ${managerName || '[Nom du Cadre / Responsable]'}
Service : ${user?.service || '[Nom du Service]'}

Madame / Monsieur,

Je vous demande de bien vouloir transmettre ce courrier au Directeur Général du ${state.config.institutionName || 'CH Béthune/Beuvry'}.

⸻

Objet : Mise en demeure de cesser l’utilisation non autorisée de mes données personnelles et de procéder à leur suppression des fichiers non déclarés.

Monsieur le Directeur Général,

Je vous mets formellement en demeure de faire cesser immédiatement l’utilisation de mes données personnelles (adresse e-mail personnelle, numéro de téléphone portable personnel, et toute autre donnée non professionnelle me concernant) dans tout fichier, traitement ou application interne ou externe utilisé(e) par l’administration ou la hiérarchie du ${state.config.institutionName || 'CH Béthune/Beuvry'} et non déclaré(e) à la CNIL, notamment — mais non exclusivement — C4U ainsi que d’autres outils utilisés par les services administratifs, les médecins agréés ou les huissiers mandatés par l’établissement.

Je rappelle que j’ai reçu à plusieurs reprises des appels téléphoniques sur mon temps de repos, à mon numéro personnel. Je n’ai jamais donné mon consentement pour l’utilisation de mon numéro personnel dans le cadre de ces démarches.

Ces pratiques constituent des violations caractérisées du droit applicable :
• à l’article 5 du RGPD, notamment les principes de minimisation des données et de finalité déterminée ;
• à l’article 6 du RGPD, relatif à la licéité du traitement ;
• à l’article 7 du RGPD, concernant l’exigence d’un consentement libre, éclairé et spécifique ;
• aux articles 30, 31 et 32 de la loi Informatique et Libertés, relatifs à la sécurité, la justification et la déclaration des traitements ;

L’utilisation de mes données personnelles, sans consentement, et en dehors d’un cadre déclaré et conforme, constitue une violation manifeste de ces textes.

De l’Article 32 RGPD : Le CHU, en tant que responsable de traitement, a l’obligation de mettre en œuvre toutes les mesures organisationnelles nécessaires pour empêcher l’accès non autorisé à mes données personnelles. Mes données sont actuellement utilisées par des tiers non identifiés, à des fins non autorisées.

3. Exercice de mes droits : opposition et demande de suppression

En application :
• de l’article 17 du RGPD (droit à l’effacement),
• de l’article 21 du RGPD (droit d’opposition),

Je vous mets en demeure :
1. De retirer immédiatement mon numéro de téléphone portable personnel et mon adresse e-mail personnelle de tous les fichiers, applications ou traitements non strictement nécessaires à l'exercice de mes fonctions.
2. De cesser toute utilisation de ces données pour me joindre sur mes repos ou pour toute démarche administrative ou tierce.
3. De procéder à la suppression de ces données dans tout fichier non déclaré ou non conforme au RGPD.
4. De me fournir, sous 15 jours, la liste exhaustive des traitements dans lesquels ces données apparaissaient, ainsi que les bases légales invoquées pour chacun d'eux.
5. De me confirmer que mes données sont effacées.

À défaut de réponse satisfaisante dans ce délai, je me réserve le droit de saisir :
• le Délégué à la Protection des Données (DPO) du ${state.config.institutionName || 'CHU'},
• la CNIL,
• ainsi que, le cas échéant, les voies de recours administratives ou judiciaires compétentes.

Je reste disponible pour échanger, mais je vous demande que cette situation soit traitée avec la diligence requise par la loi.

Veuillez agréer, Monsieur, l’expression de mes salutations distinguées.

Fait à Béthune, le ${today}.

Signature :
${user?.pseudo || ''} ${user?.lastName || ''}
${user?.profession || ''} - ${user?.service || ''}`;

  const handleSendMail = () => {
    const subject = encodeURIComponent("Mise en demeure - Protection des données personnelles");
    window.location.href = `mailto:?subject=${subject}&body=${encodeURIComponent(letterContent)}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letterContent);
    alert("Le courrier a été copié dans ton presse-papier !");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      {/* Zone d'impression cachée */}
      <div id="printable-area" className="hidden print:block bg-white p-12 font-serif text-gray-900 leading-relaxed">
        <div className="flex justify-between items-start mb-12 border-b-2 border-gray-100 pb-8">
          <div>
            <h1 className="text-xl font-black text-[#E30613] uppercase tracking-tighter">CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</h1>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Syndicat des personnels hospitaliers</p>
          </div>
          <div className="text-right text-[10px] font-bold text-gray-400">
            Généré via Planning+
          </div>
        </div>
        
        <div className="mb-12">
          <p className="font-bold">{user?.pseudo} {user?.lastName}</p>
          <p>{user?.profession}</p>
          <p>Service : {user?.service}</p>
          <p>Pôle : {user?.pole}</p>
        </div>

        <div className="whitespace-pre-wrap text-sm">
          {letterContent}
        </div>

        <div className="mt-20 flex justify-between items-end">
          <div className="text-[10px] text-gray-400 italic">
            Document généré le {today}
          </div>
          <div className="text-center">
            <p className="text-xs font-bold mb-12">Signature :</p>
            <div className="w-48 h-px bg-gray-300"></div>
          </div>
        </div>
      </div>

      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Mise en demeure</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 space-y-3 print:hidden">
        <div className="flex items-center gap-3 text-[#E30613]">
          <i className="fa-solid fa-shield-halved text-xl"></i>
          <h3 className="font-black text-[10px] uppercase tracking-widest">Mise en demeure officielle</h3>
        </div>
        <p className="text-[10px] font-bold text-red-800 leading-relaxed italic">
          "Ce courrier rappelle au CHU ses obligations strictes concernant le RGPD. Ton numéro personnel ne doit pas servir d'outil de gestion administrative."
        </p>
      </div>

      {!showPreview ? (
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 print:hidden">
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight leading-tight">Générer ton courrier</h3>
          <p className="text-xs text-gray-500 font-medium">Indique le nom de ton cadre de proximité pour lui remettre la lettre.</p>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-400 uppercase ml-2">Destinataire (Cadre / Responsable d'Unité)</label>
              <input 
                type="text" 
                value={managerName} 
                onChange={(e) => setManagerName(e.target.value)}
                placeholder="Ex: Mme Martin"
                className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]" 
              />
            </div>
            
            <button 
              onClick={() => setShowPreview(true)}
              className="w-full bg-[#E30613] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              Prévisualiser la mise en demeure <i className="fa-solid fa-eye ml-2"></i>
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-fadeIn space-y-6 print:hidden">
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
            <div className="flex justify-between items-center border-b pb-4 mb-4">
               <h3 className="font-black text-xs uppercase text-gray-800">Aperçu du document</h3>
               <button onClick={() => setShowPreview(false)} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-[#E30613] rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">
                 <i className="fa-solid fa-xmark"></i> Fermer
               </button>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200 text-[10px] leading-relaxed font-serif whitespace-pre-wrap text-gray-700">
              {letterContent}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleCopy}
              className="bg-white border-2 border-[#E30613] text-[#E30613] py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all"
            >
              <i className="fa-solid fa-copy mr-2"></i> Copier le texte
            </button>
            <button 
              onClick={handleSendMail}
              className="bg-[#E30613] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              <i className="fa-solid fa-envelope mr-2"></i> Envoyer
            </button>
          </div>

          <div className="text-center pt-4">
            <button 
              onClick={handlePrint}
              className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-file-pdf"></i> Générer mon PDF / Imprimer
            </button>
          </div>
        </div>
      )}

      <div className="bg-gray-100 p-8 rounded-[3rem] border-2 border-dashed border-gray-200 print:hidden">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest leading-relaxed text-center">
          "Le CHU a 15 jours pour répondre à cette mise en demeure. En cas d'absence de réponse, contacte tes délégués CGT pour engager une saisie de la CNIL."
        </p>
      </div>
    </div>
  );
};

export default MobileRemovalLetter;