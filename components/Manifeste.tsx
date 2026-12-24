
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface ManifesteProps {
  state: AppState;
}

const Manifeste: React.FC<ManifesteProps> = ({ state }) => {
  const navigate = useNavigate();
  const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';

  return (
    <div className="space-y-6 animate-fadeIn pb-10 pt-2">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Pourquoi cette appli ?</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-gradient-to-r from-[#E30613] to-red-600 p-8 rounded-[3rem] shadow-xl border border-red-500 relative overflow-hidden group cursor-pointer" onClick={() => navigate('/locaux')}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/20">
                <i className="fa-solid fa-users text-xl"></i>
             </div>
             <div>
               <h3 className="font-black text-white uppercase text-sm leading-tight tracking-tight">Nous rencontrer</h3>
               <p className="text-[10px] text-red-100 font-bold mt-1">Découvrez nos locaux et permanences</p>
             </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-sm border border-white/20 group-hover:bg-white group-hover:text-[#E30613] transition-colors">
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex items-center gap-4 border-b border-gray-50 pb-4">
           <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-2xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-hand-fist text-xl"></i>
           </div>
           <h3 className="font-black text-gray-900 uppercase text-sm leading-tight tracking-tight">Un acte de résistance face à l'austérité</h3>
        </div>

        <div className="space-y-4 text-xs font-bold text-gray-600 leading-relaxed text-justify">
          <p>
            Dans un contexte d'austérité hospitalière permanente, l'administration cherche sans cesse à grignoter nos droits au repos et à la déconnexion. Tracer soi-même son temps de travail est devenu un <span className="text-gray-900 font-black">acte de résistance</span>.
          </p>
          <p>
            Il est essentiel de comptabiliser tout le "travail gratuit" (débordements, pauses non prises, transmissions rallongées, habillage compliqué par le DAV) que nous donnons chaque jour à l'hôpital. C'est en restant vigilants au quotidien que nous pourrons peser pour <span className="text-gray-900">augmenter nos salaires</span>, obtenir l'embauche de nouveaux collègues et défendre une offre de soin publique de qualité, financée par notre Sécurité Sociale.
          </p>
        </div>
      </div>

      <div className="bg-blue-900 p-8 rounded-[3rem] text-white shadow-xl space-y-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
             <i className="fa-solid fa-shield-halved text-2xl text-blue-400"></i>
             <h3 className="font-black text-sm uppercase tracking-widest">Zéro Cookies, 100% Privé</h3>
          </div>
          
          <div className="space-y-4 text-[10px] font-medium leading-relaxed">
            <p>
              Cette application n'installe <span className="font-black underline">aucun cookie</span> sur ton appareil.
            </p>
            <p>
              À la place des cookies, elle utilise la technologie <span className="font-black text-blue-300">localStorage</span> (stockage local). Voici ce que cela change pour toi :
            </p>
            
            <ul className="space-y-4 pl-2">
              <li className="flex gap-3">
                <i className="fa-solid fa-circle-check text-blue-400 mt-0.5"></i>
                <span><strong className="text-white uppercase">Confidentialité totale :</strong> Tes données (planning, horaires, nom, service) restent exclusivement dans ton téléphone ou ton navigateur. Rien n'est envoyé sur un serveur externe.</span>
              </li>
              <li className="flex gap-3">
                <i className="fa-solid fa-circle-check text-blue-400 mt-0.5"></i>
                <span><strong className="text-white uppercase">Pas de traçage :</strong> Contrairement aux cookies publicitaires, le stockage local ne sert qu'à faire fonctionner l'appli et à retenir ton planning d'une session à l'autre.</span>
              </li>
              <li className="flex gap-3">
                <i className="fa-solid fa-circle-check text-blue-400 mt-0.5"></i>
                <span><strong className="text-white uppercase">Sécurité :</strong> Si tu vides le cache de ton navigateur ou les données de l'application, tout est effacé, car l'application ne "te suit pas".</span>
              </li>
            </ul>

            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 mt-2">
              <p className="italic text-center font-black">
                C'est pour cela que l'application est "100% compatible RGPD" : elle respecte ta vie privée par conception.
              </p>
            </div>
          </div>
        </div>
        <i className="fa-solid fa-fingerprint absolute -right-6 -bottom-6 text-9xl opacity-10"></i>
      </div>

      <div className="bg-gray-50 p-8 rounded-[3rem] border-2 border-dashed border-gray-200 text-center space-y-6">
        <h4 className="text-[11px] font-black text-gray-800 uppercase tracking-widest">Une idée pour améliorer l'appli ?</h4>
        <a 
          href={`mailto:${contactEmail}?subject=Amélioration Appli Planning+`}
          className="inline-flex items-center gap-3 bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-sm hover:bg-[#E30613] hover:text-white hover:border-transparent transition-all active:scale-95"
        >
          <i className="fa-solid fa-envelope"></i> Nous envoyer un mail
        </a>
      </div>

      <div className="text-center py-4">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • MANIFESTE 2026</p>
      </div>
    </div>
  );
};

export default Manifeste;
