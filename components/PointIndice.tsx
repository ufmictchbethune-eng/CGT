import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppState } from '../types.ts';

const PointIndice: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 leading-tight">
          Le Point d'Indice
        </h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-red-50 p-6 sm:p-8 rounded-[3rem] border border-red-200 shadow-sm">
        <h3 className="font-black text-2xl text-[#E30613] uppercase tracking-tight mb-4 leading-none">
          30 ans de sacrifices... pour enrichir qui ?
        </h3>
        <p className="text-sm text-gray-800 font-medium leading-relaxed">
          Le prix du carburant s'envole à cause des guerres. Ceci entraîne par ricochet une inflation des prix de nos autres consommations. Le gouvernement français en profite pour encore une fois décider d’appauvrir volontairement les agent-es publiques, en nous imposant de nous débrouiller sans hausse de salaire face à ces prix plus chers.
        </p>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-4">
        <h3 className="font-black text-lg text-gray-900 uppercase tracking-tight border-b pb-2">
          Perte de pouvoir d'achat
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed font-medium">
          Lorsque les prix augmentent plus vite que nos salaires, nous nous retrouvons plus pauvres au même salaire : <strong className="text-[#E30613]">nous perdons du pouvoir d’achat.</strong>
        </p>
        <p className="text-sm text-gray-700 leading-relaxed font-medium">
          Notre traitement indiciaire augmente au rythme des revalorisations de la valeur du point d’indice majoré de la fonction publique.
        </p>
        <ul className="space-y-3 mt-4">
          <li className="flex items-start gap-3">
            <i className="fa-solid fa-arrow-trend-down text-[#E30613] mt-1"></i>
            <span className="text-sm text-gray-700 font-bold">Il y a 10 ans, chaque point d’indice nous donnait +10 % de pouvoir d’achat de plus qu’aujourd’hui.</span>
          </li>
          <li className="flex items-start gap-3">
            <i className="fa-solid fa-arrow-trend-down text-[#E30613] mt-1"></i>
            <span className="text-sm text-gray-700 font-bold">Il y a 20 ans, c’était +20 % de plus.</span>
          </li>
        </ul>
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 mt-4 text-center">
          <span className="text-xs font-black text-gray-800 uppercase tracking-wider block">Depuis 1996</span>
          <p className="text-sm text-gray-700 mt-2 font-medium">
            Les prix ont augmenté de <strong className="text-[#E30613]">+50 %</strong>,<br />
            tandis que le point d’indice n’a été revalorisé que de <strong className="text-[#E30613]">+20 %</strong>.
          </p>
        </div>
      </div>

      <div className="bg-gray-900 p-6 sm:p-8 rounded-[3rem] text-white shadow-sm space-y-6">
        <h3 className="font-black text-xl text-yellow-400 uppercase tracking-tight">
          Pourquoi nos salaires stagnent-ils ?
        </h3>
        <p className="text-sm text-gray-300 font-bold italic border-l-4 border-yellow-400 pl-4">
          Pas par fatalité. Pas par manque d’argent. Mais par choix politique.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 p-5 rounded-2xl">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-chart-pie text-yellow-400 text-xl"></i>
              <h4 className="font-black text-sm uppercase">La Richesse Nationale</h4>
            </div>
            <p className="text-xs text-gray-300 font-medium">
              Mesurée par le PIB, elle a <strong>doublé en 25 ans</strong>, dont une augmentation de moitié sur les 15 dernières années.
            </p>
          </div>
          <div className="bg-white/10 p-5 rounded-2xl">
            <div className="flex items-center gap-3 mb-2">
              <i className="fa-solid fa-coins text-yellow-400 text-xl"></i>
              <h4 className="font-black text-sm uppercase">Les 500 Plus Grandes Fortunes</h4>
            </div>
            <p className="text-xs text-gray-300 font-medium">
              Multipliées par <strong>x14 en 30 ans</strong>. Elles équivalent aujourd’hui à 38% du PIB, contre 6% en 1996.
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400 font-medium leading-relaxed">
          Cet enrichissement faramineux des milliardaires s’est accéléré sous Hollande et Macron, mais déjà de longue date était organisé notamment par des privatisations progressives et de massifs cadeaux fiscaux sans contrepartie.
        </p>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-4">
        <h3 className="font-black text-lg text-gray-900 uppercase tracking-tight border-b pb-2">
          De l'argent il y en a...
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed font-bold">
          Mais il est accaparé par le grand patronat !
        </p>
        <p className="text-xs text-gray-600 font-medium">
          La dette publique est le résultat de la destruction minutieuse des recettes publiques, alors que varient peu les dépenses publiques.
        </p>
        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
          <p className="text-xs text-blue-900 font-bold mb-3">Les dépenses de la Sécu devraient mécaniquement augmenter avec :</p>
          <ul className="text-xs text-blue-800 space-y-2 font-medium list-disc pl-4">
            <li>le vieillissement de la population</li>
            <li>l'arrivée à la retraite des baby-boomers</li>
            <li>l'amélioration de l'espérance de vie des maladies chroniques</li>
          </ul>
          <p className="text-xs text-blue-900 font-bold mt-3 border-t border-blue-200 pt-3">
            Si ça n’augmente pas, c’est parce que nos autres droits sociaux sont grignotés pour compenser : retraites, chômage, arrêts maladie…
          </p>
        </div>
      </div>

      <div className="bg-[#E30613] p-6 sm:p-8 rounded-[3rem] text-white shadow-lg text-center space-y-6">
        <h3 className="font-black text-xl uppercase tracking-tight">
          Bref...
        </h3>
        <p className="text-sm font-bold leading-relaxed">
          Ces sacrifices qu’on nous impose sans cesse ne servent pas à la solidarité nationale, mais juste à enrichir les milliardaires.
        </p>
        <div className="bg-white text-[#E30613] p-4 rounded-2xl shadow-inner">
          <p className="text-sm font-black uppercase tracking-wider">
            Gagnons l'augmentation des salaires !
          </p>
        </div>
      </div>

      <div className="mt-8 px-4">
        <Link 
          to="/salaires-fph" 
          className="bg-white border-2 border-[#E30613] p-6 rounded-[2.5rem] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 active:scale-95 transition-transform group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#E30613] group-hover:text-white transition-colors">
              <i className="fa-solid fa-scale-balanced text-xl"></i>
            </div>
            <div className="text-left">
              <h4 className="font-black text-gray-900 uppercase text-sm tracking-tight">Consulter l'outil</h4>
              <p className="text-xs font-bold text-[#E30613]">Grilles des Salaires FPH</p>
            </div>
          </div>
          <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-[#E30613] transition-colors"></i>
        </Link>
      </div>
    </div>
  );
};

export default PointIndice;
