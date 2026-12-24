import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface RetraiteSimulateurProps {
  state: AppState;
}

const RetraiteSimulateur: React.FC<RetraiteSimulateurProps> = ({ state }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fadeIn pb-10 pt-2">
      {/* Sticky Header */}
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Simuler votre retraite</h2>
        <div className="w-10"></div>
      </div>

      {/* Main Link Widget */}
      <div className="bg-gradient-to-br from-amber-400 via-orange-500 to-[#E30613] p-6 rounded-[2.5rem] shadow-sm text-white space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white text-xl border border-white/10 shadow-sm shrink-0">
            <i className="fa-solid fa-calculator"></i>
          </div>
          <div>
            <h3 className="font-black text-xs uppercase tracking-wider text-white">Simulateur Info Retraite</h3>
            <p className="text-[9px] text-amber-100 font-bold uppercase tracking-tight mt-0.5">Outil officiel de calcul</p>
          </div>
        </div>
        
        <p className="text-xs text-orange-50 leading-relaxed font-semibold">
          Simulez votre départ à la retraite (âge et pension) ici :
        </p>

        <a
          href="https://maretraitepublique.caissedesdepots.fr/espace-prive/plateforme/#/bienvenue"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white text-orange-600 hover:bg-orange-50 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i> lancer le simulateur
        </a>
      </div>

      {/* Introduction Card */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-circle-question"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">La retraite c’est quoi ?</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Thèse Capitaliste */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-3">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider block">La thèse capitaliste</span>
            <h4 className="font-black text-sm text-gray-800">Le revenu différé… ?</h4>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              Pour le patronat et les réformes libérales, la retraite est une « épargne forcée ». L'agent cotise durant sa carrière pour s'ouvrir des droits d'inactivité.
            </p>
            <div className="pt-2 border-t border-gray-200">
              <span className="text-[8px] font-black text-red-500 uppercase tracking-widest block mb-1">Conséquence :</span>
              <p className="text-[10px] text-gray-500 font-medium italic">
                Le retraité est perçu comme une charge financière, un « inactif » que la population active doit financer à perte.
              </p>
            </div>
          </div>

          {/* Thèse Syndicale */}
          <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100 space-y-3">
            <span className="text-[9px] font-black text-[#E30613] uppercase tracking-wider block">La thèse syndicale</span>
            <h4 className="font-black text-sm text-gray-800">Le salaire continué</h4>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              Portée par la CGT depuis le CNR et inspirée du statut général, la retraite est la poursuite du salaire. Le retraité ne quitte pas le travail, il quitte l'emploi.
            </p>
            <div className="pt-2 border-t border-red-100">
              <span className="text-[8px] font-black text-[#E30613] uppercase tracking-widest block mb-1">Conséquence :</span>
              <p className="text-[10px] text-gray-600 font-bold italic">
                La pension est un droit politique attaché à la personne (son grade), reconnaissant sa capacité permanente à produire de la valeur.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Le Statut FPH */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600">
            <i className="fa-solid fa-hospital"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Le statut FPH : Le salaire lié au grade</h3>
        </div>
        <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
          Dans la Fonction Publique Hospitalière, le salaire n'est pas le prix d'un poste de travail, mais l'attribut du grade de l'agent. Il évolue en fonction de l'indice majoré (lié aux grilles donc aux diplômes personnels et à l'ancienneté) et au point d'indice pour (normalement) évoluer en fonction de l'inflation.
        </p>

        <div className="space-y-3">
          {/* Souveraineté */}
          <div className="flex gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
            <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 font-bold text-xs shrink-0 mt-0.5">
              •
            </div>
            <div>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-tight">Souveraineté</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold mt-0.5">
                L'agent possède son grade, ce qui le protège du licenciement et du chantage à l'emploi.
              </p>
            </div>
          </div>

          {/* CNRACL */}
          <div className="flex gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
            <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 font-bold text-xs shrink-0 mt-0.5">
              •
            </div>
            <div>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-tight">CNRACL</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold mt-0.5">
                La Caisse des hospitaliers calcule la pension sur le traitement des 6 derniers mois, assurant une stricte continuité du salaire. Les administrateurs CNRACL sont encore élus parmi les syndicats du personnel, la CGT y est majoritaire.
              </p>
            </div>
          </div>

          {/* Révolution silencieuse */}
          <div className="flex gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
            <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 font-bold text-xs shrink-0 mt-0.5">
              •
            </div>
            <div>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-tight">Révolution silencieuse</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold mt-0.5">
                Pour Bernard Friot, ce système prouve qu'on peut détacher la rémunération de la subordination patronale.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Les urgences revendicatives de la CGT */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-bullhorn"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Les urgences revendicatives de la CGT</h3>
        </div>

        <div className="space-y-4">
          {/* Retraite à 60 ans */}
          <div className="p-4 rounded-2xl bg-[#E30613]/5 border border-[#E30613]/10 space-y-1">
            <h4 className="font-black text-[11px] text-[#E30613] uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E30613]"></span> Retraite à 60 ans
            </h4>
            <p className="text-[11px] text-gray-700 leading-relaxed font-semibold pl-4">
              Retour au droit de départ à 60 ans à taux plein. Anticipation à 55 ou 57 ans pour les catégories actives de la FPH (ex: aides-soignantes, étendre à tous les soignants).
            </p>
          </div>

          {/* Taux de 75% minimum */}
          <div className="p-4 rounded-2xl bg-[#E30613]/5 border border-[#E30613]/10 space-y-1">
            <h4 className="font-black text-[11px] text-[#E30613] uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E30613]"></span> Taux de 75% minimum
            </h4>
            <p className="text-[11px] text-gray-700 leading-relaxed font-semibold pl-4">
              Garantie d'un taux de remplacement de 75% calculé sur le meilleur traitement indiciaire, avec un montant plancher de 2000 € net.
            </p>
          </div>

          {/* Prise en compte des primes */}
          <div className="p-4 rounded-2xl bg-[#E30613]/5 border border-[#E30613]/10 space-y-1">
            <h4 className="font-black text-[11px] text-[#E30613] uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E30613]"></span> Prise en compte des primes
            </h4>
            <p className="text-[11px] text-gray-700 leading-relaxed font-semibold pl-4">
              Intégration de l'ensemble des primes et indemnités spécifiques au calcul de l'indice CNRACL pour stopper la paupérisation des pensions.
            </p>
          </div>
        </div>
      </div>

      {/* Quote Block */}
      <div className="bg-orange-50/50 p-6 rounded-[2.5rem] border border-orange-100 relative overflow-hidden">
        <i className="fa-solid fa-quote-left absolute -left-2 -top-2 text-7xl opacity-5 text-orange-600"></i>
        <div className="relative z-10 space-y-3">
          <span className="text-[8px] font-black text-orange-600 uppercase tracking-widest block">La souveraineté sur le travail</span>
          <p className="text-[11px] text-gray-700 font-bold italic leading-relaxed">
            "La retraite n'est pas le repos de la bête de somme avant la mort. C'est le moment de la souveraineté sur le travail, libéré de l'emploi."
          </p>
          <p className="text-[9px] text-gray-500 font-black uppercase tracking-tight text-right">
            - Bernard Friot, co-fondateur de Réseau Salariat
          </p>
        </div>
      </div>

      {/* Pénibilité Highlight */}
      <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[#E30613] shadow-sm">
            <i className="fa-solid fa-triangle-exclamation text-sm"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-[#E30613]">La réalité physique de la pénibilité: -7 ans d'espérance de vie en FPH</h3>
        </div>

        <div className="space-y-3 text-left">
          <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider block">L'usure précoce des soignants du public</span>
          <p className="text-[11px] text-gray-700 leading-relaxed font-semibold">
            Le personnel de la fonction publique hospitalière subit un écart massif d'espérance de vie par rapport à la population générale.
          </p>
          <p className="text-[11px] text-gray-700 leading-relaxed font-semibold">
            Pour la CGT comme pour Réseau Salariat, reculer l'âge légal de départ (réforme 2023) est une agression directe contre l'intégrité physique de ceux qui travaillent à l’Hôpital ou les 12 critères de pénibilité sont remplis.
          </p>
          <p className="text-[11px] text-gray-800 leading-relaxed font-black italic">
            Le salaire doit être continué tôt pour permettre une espérance de vie en bonne santé.
          </p>
        </div>
      </div>

      {/* Le travail libre : La richesse hors emploi */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
            <i className="fa-solid fa-seedling"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Le travail libre : La richesse hors emploi</h3>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gray-50 space-y-1">
            <h4 className="font-black text-[11px] text-gray-700 uppercase tracking-wider">L'impensé capitaliste: "L'inactivité"</h4>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              La théorie économique orthodoxe n'attribue de valeur qu'aux tâches qui génèrent du profit pour des propriétaires lucratifs. En qualifiant les retraités d'« inactifs », le système justifie la baisse continue de leurs pensions et nie la richesse humaine et sociale qu'ils font vivre au quotidien.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/30 border border-blue-50 space-y-1">
            <h4 className="font-black text-[11px] text-blue-700 uppercase tracking-wider">La réalité sociale : La création de valeur</h4>
            <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
              Les retraités assurent l'essentiel du fonctionnement de la vie associative, de l'entraide familiale, du soin informel et de la vie démocratique locale.
            </p>
            <p className="text-[11px] text-gray-800 leading-relaxed font-black mt-2">
              C'est du travail libéré: Ils produisent une valeur d'usage immense, démontrant que la société peut fonctionner sans subordination capitaliste.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline section: La conquête historique du salaire continué */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
            <i className="fa-solid fa-timeline"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">La conquête historique du salaire continué</h3>
        </div>

        <div className="relative pl-6 border-l-2 border-purple-100 space-y-6">
          {/* 1946 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1 w-4 h-4 bg-purple-600 rounded-full border-4 border-white shadow-sm"></div>
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">1946</span>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-wider pt-1">La Création</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
                Mise en place de la CNRACL et des statuts de la fonction publique. Le salaire commence à se détacher du contrat de travail.
              </p>
            </div>
          </div>

          {/* Actuel */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1 w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-sm"></div>
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">Actuel</span>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-wider pt-1">La Résistance</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
                Défense syndicale acharnée contre le recul des âges de départ et le gel du point d'indice des hospitaliers.
              </p>
            </div>
          </div>

          {/* Transition */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1 w-4 h-4 bg-purple-400 rounded-full border-4 border-white shadow-sm"></div>
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">Transition</span>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-wider pt-1">L'Unification</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
                Intégration complète de toutes les indemnités dans l'indice et abolition des bas salaires en catégorie C.
              </p>
            </div>
          </div>

          {/* Futur */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1 w-4 h-4 bg-purple-300 rounded-full border-4 border-white shadow-sm"></div>
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">Futur</span>
              <h4 className="font-black text-[11px] text-gray-800 uppercase tracking-wider pt-1">Généralisation</h4>
              <p className="text-[11px] text-gray-600 leading-relaxed font-semibold">
                Le salaire à la qualification personnelle s'applique à tous les adultes dès 18 ans: le travail est libéré du capital.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetraiteSimulateur;
