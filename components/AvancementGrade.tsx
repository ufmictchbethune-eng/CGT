import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

const AvancementGrade: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  
  // Accordion/Timeline active state
  const [activeTimelineStep, setActiveTimelineStep] = useState<number | null>(null);

  // Link helper
  const renderLinkButton = (path: string, label: string, icon: string, colorClass: string = 'bg-red-600 hover:bg-red-700') => (
    <button
      onClick={() => navigate(path)}
      className={`${colorClass} text-white px-4 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-md flex items-center gap-1.5 shrink-0`}
    >
      <i className={`fa-solid ${icon}`}></i>
      {label}
    </button>
  );

  const timelineSteps = [
    {
      step: 1,
      title: "1. Convocation Individuelle",
      subtitle: "Au moins 8 jours à l'avance",
      icon: "fa-envelope-open-text",
      color: "border-blue-500 text-blue-600 bg-blue-50",
      description: "L'entretien est obligatoire. Vous devez obligatoirement recevoir une convocation écrite au moins 8 jours avant sa tenue. Elle doit impérativement être accompagnée de votre fiche de poste réelle et d'un modèle de compte rendu d'évaluation vierge.",
      cgtAdvice: "Ne vous sous-estimez pas lors de l'auto-évaluation ! N'hésitez pas à cocher 'excellent/très satisfaisant' partout. Préparez votre entretien en amont sur votre temps de travail."
    },
    {
      step: 2,
      title: "2. L'Entretien Physique",
      subtitle: "Uniquement avec votre N+1 direct",
      icon: "fa-comments",
      color: "border-purple-500 text-purple-600 bg-purple-50",
      description: "Seul votre supérieur hiérarchique direct (N+1, cadre de proximité) est légalement habilité à mener l'entretien professionnel. Les critères d'évaluation doivent être transparents et objectifs, en lien direct avec votre fiche de poste.",
      cgtAdvice: "Vous avez le droit d'être accompagné par un délégué syndical CGT durant cet entretien si vous le demandez. Tout objectif fixé doit être accompagné des moyens matériels et temporels pour l'atteindre !"
    },
    {
      step: 3,
      title: "3. Compte Rendu Provisoire",
      subtitle: "Sous 30 jours • Réaction sous 15 jours",
      icon: "fa-file-signature",
      color: "border-orange-500 text-orange-600 bg-orange-50",
      description: "La direction doit vous transmettre un compte rendu provisoire de l'évaluation dans un délai maximum de 30 jours après la tenue de l'entretien. Si vous êtes en désaccord avec les appréciations, vous disposez d'un délai de 15 jours pour formuler des observations écrites et signer.",
      cgtAdvice: "La signature de ce document prouve uniquement que vous l'avez reçu pour lecture, elle ne vaut EN AUCUN CAS approbation du contenu. Signez avec vos observations précises !"
    },
    {
      step: 4,
      title: "4. Compte Rendu Définitif",
      subtitle: "Début juin • Recours sous 15 jours",
      icon: "fa-file-circle-check",
      color: "border-red-500 text-red-600 bg-red-50",
      description: "Le compte rendu définitif d'évaluation (prenant en compte ou non vos observations) vous est notifié début juin. Si vous le contestez toujours, vous avez 15 jours à compter de sa notification pour exercer un recours hiérarchique officiel auprès de l'autorité investie du pouvoir de nomination (généralement le N+2 ou le Directeur Général).",
      cgtAdvice: "La direction dispose à son tour de 15 jours pour vous apporter une réponse formelle par écrit."
    },
    {
      step: 5,
      title: "5. Saisine de la CAPL",
      subtitle: "En cas de désaccord persistant • Sous 15 jours",
      icon: "fa-gavel",
      color: "border-emerald-500 text-emerald-600 bg-emerald-50",
      description: "Si la réponse de l'autorité hiérarchique (N+2) ne vous convient pas ou en cas d'absence de réponse, vous disposez à nouveau d'un délai de 15 jours pour saisir officiellement la CAPL (Commission Administrative Paritaire Locale). Elle est compétente pour réclamer la révision complète de votre note ou de vos appréciations.",
      cgtAdvice: "Contactez d'urgence vos délégués CGT à l'adresse cgt.chbethune@gmail.com afin qu'ils préparent activement votre défense et siègent à vos côtés lors de la commission !"
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-24 pt-2">
      {/* HEADER */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          aria-label="Retour"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="text-center flex-1">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-[0.25em] block mb-0.5">Avancement & Carrière</span>
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest italic leading-tight">Avancement de Grade</h2>
        </div>
        <div className="w-10"></div>
      </div>

      {/* HERO / INTRO */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-8 rounded-[3.5rem] shadow-xl space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-arrow-trend-up animate-pulse"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">Fonction Publique Hospitalière</span>
            <h1 className="text-base font-black leading-none uppercase tracking-tighter">Comprendre l'Avancement de Grade</h1>
          </div>
        </div>
        <p className="text-[11px] leading-relaxed text-red-50 text-justify font-bold">
          L’avancement de grade permet de passer à un échelon ou un grade supérieur à l’intérieur d’un même corps pour obtenir une rémunération plus élevée (avec reclassement à indice égal ou immédiatement supérieur). Découvrez le principe réglementaire et le nouveau mode de calcul opaque imposé depuis 2025.
        </p>
      </div>

      {/* SECTION 1: CORE PRINCIPLES OF GRADE PROMOTION */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Réglementation Générale</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Comment fonctionne l'avancement ?</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
          Contrairement aux avancements d'échelons qui se font automatiquement avec le temps, l'avancement de grade n'est pas automatique. Il dépend de trois facteurs indissociables déterminés par le statut de la FPH :
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-2">
            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black text-xs shadow-inner">1</div>
            <span className="font-black text-[10px] text-gray-800 uppercase block">Être Promouvable</span>
            <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
              Vous devez remplir les critères d’ancienneté minimale exigés dans votre grade actuel, qui varient d'un corps professionnel à un autre.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-2">
            <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center font-black text-xs shadow-inner">2</div>
            <span className="font-black text-[10px] text-gray-800 uppercase block">La Note & Le Classement</span>
            <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
              Une note chiffrée sur 100, issue directement de votre entretien professionnel annuel, détermine votre classement sur la liste de promouvabilité.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-2">
            <div className="w-8 h-8 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center font-black text-xs shadow-inner">3</div>
            <span className="font-black text-[10px] text-gray-800 uppercase block">Les Ratios de Promotion</span>
            <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
              Vous devez être classé assez haut pour entrer dans la limite du taux (ratio) fixé annuellement par l’État (ministère) qui bride le nombre d'élus.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: LINK TO SCORE SIMULATION */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Simulateur de Note</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Estimer votre note d'entretien</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
          Calculez précisément votre note d'évaluation professionnelle annuelle chiffrée sur 100 points, déterminez l'impact de vos critères de manière de servir, d'atteinte des objectifs ou de points bonus, et préparez au mieux votre entretien grâce à notre simulateur interactif dédié.
        </p>

        <div className="pt-2">
          <button
            onClick={() => navigate('/notation')}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <i className="fa-solid fa-ranking-star"></i>
            Accéder au Simulateur de Note <i className="fa-solid fa-chevron-right text-[8px]"></i>
          </button>
        </div>
      </div>

      {/* SECTION 2B: STATUTORY GUARANTEES & CGT ACTION */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-950 text-white p-8 rounded-[3rem] shadow-sm space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="border-b border-white/10 pb-4">
          <span className="text-[8px] font-black text-red-500 uppercase tracking-widest block">Garanties du Statut & Combats</span>
          <h3 className="font-black text-sm uppercase text-white tracking-tight">Garanties Fondamentales du Fonctionnaire</h3>
        </div>

        <div className="space-y-5">
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
            <h4 className="font-black text-[10px] text-red-400 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-shield-halved"></i>
              La non-régression : Les grades ne peuvent jamais baisser
            </h4>
            <p className="text-[10px] text-gray-300 font-bold leading-relaxed text-justify">
              C'est un principe fondamental de la Fonction Publique : <strong>votre échelon, votre grade ou votre indice ne peuvent jamais baisser</strong>. En cas d'avancement de grade, vous bénéficiez obligatoirement d'un reclassement à un indice <strong>égal ou immédiatement supérieur</strong> à votre situation précédente.
            </p>
            
            {/* CONCRETE EXAMPLE CARD */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mt-2 space-y-3">
              <span className="text-[8px] font-black text-red-400 uppercase tracking-wider block">
                <i className="fa-solid fa-circle-info mr-1"></i> Exemple concret de promotion :
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 space-y-1">
                  <span className="text-[8px] text-gray-400 font-black uppercase block">1. Situation de Départ</span>
                  <p className="text-[10px] text-white font-black">Aide-Soignante (Classe Normale)</p>
                  <p className="text-[10px] text-red-300 font-bold">6ème Échelon • Indice Majoré 382</p>
                </div>
                
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 space-y-1">
                  <span className="text-[8px] text-emerald-400 font-black uppercase block">2. Situation de Reclassement</span>
                  <p className="text-[10px] text-white font-black">Aide-Soignante (Classe Supérieure)</p>
                  <p className="text-[10px] text-emerald-400 font-black">4ème Échelon • Indice Majoré 395</p>
                </div>
              </div>
              
              <p className="text-[9px] text-gray-400 font-bold leading-relaxed text-justify">
                <strong>Mécanisme de bascule :</strong> L'indice majoré d'origine (382) n'existe pas dans la grille de la Classe Supérieure. Le statut applique donc immédiatement l'échelon possédant l'indice égal ou immédiatement supérieur (ici, l'Indice Majoré 395 au 4ème échelon), garantissant une hausse immédiate de salaire sans aucune perte.
              </p>
            </div>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-black text-[10px] text-red-400 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-road"></i>
              Pour des carrières linéaires : Halte aux barrières !
            </h4>
            <p className="text-[10px] text-gray-300 font-bold leading-relaxed text-justify">
              La CGT revendique le droit pour chaque agent d'effectuer une <strong>progression de carrière linéaire, transparente et automatique</strong>, basée uniquement sur l’ancienneté acquise. Les taux de promotion (ratios d'avancement "pro-pro") imposés par la direction sont des barrières artificielles qui bloquent délibérément l'avancement naturel des agents.
            </p>
          </div>

          <div className="bg-red-950/40 p-5 rounded-2xl border border-red-500/20 space-y-2">
            <h4 className="font-black text-[10px] text-red-500 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-biohazard"></i>
              Promotion au mérite : Une dérive managériale toxique
            </h4>
            <p className="text-[10px] text-gray-300 font-bold leading-relaxed text-justify">
              Sélectionner les fonctionnaires promus "au mérite" est une <strong>mesure d'austérité budgétaire inacceptable</strong> de la part du gouvernement. En favorisant l'arbitraire patronal, cette mise en concurrence détruit la solidarité des équipes de soins, aggrave les conditions de travail et engendre un <strong>management pathogène</strong> au quotidien.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: RECOURSE TIMELINE (CHRONOLOGIE) */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Recours & Droits</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Calendrier de l'Entretien & des Recours</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
          L'entretien professionnel et la fixation de votre notation sont strictement encadrés par des étapes et délais de recours légaux définis par le décret n° 2020-719. Cliquez sur les étapes pour connaître la démarche :
        </p>

        {/* INTERACTIVE ACCORDION TIMELINE */}
        <div className="space-y-4">
          {timelineSteps.map((step) => {
            const isOpen = activeTimelineStep === step.step;
            return (
              <div 
                key={step.step}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-red-500 bg-red-50/10' : 'border-gray-100 bg-white hover:bg-gray-50/50'
                }`}
              >
                <button
                  onClick={() => setActiveTimelineStep(isOpen ? null : step.step)}
                  className="w-full p-5 flex items-center justify-between text-left gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border font-black text-sm ${step.color}`}>
                      <i className={`fa-solid ${step.icon}`}></i>
                    </div>
                    <div>
                      <span className="font-black text-[11px] uppercase text-gray-900 block">{step.title}</span>
                      <span className="text-[8px] font-bold uppercase text-gray-400 block">{step.subtitle}</span>
                    </div>
                  </div>
                  <i className={`fa-solid fa-chevron-down text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-red-500' : ''}`}></i>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-dashed border-gray-200 space-y-4 animate-fadeIn">
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                      {step.description}
                    </p>
                    <div className="bg-red-50 p-4 rounded-xl border border-red-100/50 space-y-1">
                      <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Le conseil de la CGT :</span>
                      <p className="text-[10px] text-red-950 font-bold leading-relaxed text-justify">
                        {step.cgtAdvice}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 4: WHAT THE CGT DENOUNCES (WARNING CARD) */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Mises en Garde</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Ce que dénonce la CGT</h3>
        </div>

        <div className="space-y-4">
          <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100/50 space-y-2">
            <h4 className="font-black text-[10px] text-orange-800 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-triangle-exclamation"></i>
              La baisse constante des ratios de promotion
            </h4>
            <p className="text-[10px] text-orange-950/80 font-bold leading-relaxed text-justify">
              La direction utilise des <strong>ratios de promotion (pro-pro) de plus en plus restrictifs</strong> comme un levier direct d'économies budgétaires, au détriment de l'avancement linéaire des carrières. La CGT exige le droit à une progression linéaire sans barrière de ratios !
            </p>
          </div>

          <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100/50 space-y-2">
            <h4 className="font-black text-[10px] text-red-800 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-circle-exmark"></i>
              Discrimination des postes aménagés / reclassés
            </h4>
            <p className="text-[10px] text-red-950/80 font-bold leading-relaxed text-justify">
              Les critères actuels créent une forte discrimination envers les agents occupant des postes de reclassement temporaires ou des <strong>postes aménagés</strong> (pour raisons de santé ou d'inaptitude) : bien que réglementairement promouvables, les formules de calcul de la direction empêchent leur promotion effective.
            </p>
          </div>

          <div className="bg-purple-50/50 p-5 rounded-2xl border border-purple-100/50 space-y-2">
            <h4 className="font-black text-[10px] text-purple-800 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-user-graduate"></i>
              Pénalisation des études promotionnelles
            </h4>
            <p className="text-[10px] text-purple-950/80 font-bold leading-relaxed text-justify">
              Le critère d'ancienneté retenu par la direction <strong>prive d'office</strong> les personnes ayant effectué des études promotionnelles de la prise en compte de leurs années d'expérience acquises avant leur reprise d'études.
            </p>
          </div>

          <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/50 space-y-2">
            <h4 className="font-black text-[10px] text-blue-800 uppercase flex items-center gap-1.5">
              <i className="fa-solid fa-bullseye"></i>
              La surcharge d'objectifs déguisée
            </h4>
            <p className="text-[10px] text-blue-950/80 font-bold leading-relaxed text-justify">
              Les cadres ont tendance à alourdir vos objectifs individuels et à vous déléguer des missions institutionnelles. La CGT conseille de ne pas accepter plus de 2 objectifs, et d'exiger des moyens dédiés. Si les ressources manquent, demandez la mention <span className="font-black">"Devenus sans objet"</span> afin de ne subir aucune baisse de note !
            </p>
          </div>
        </div>
      </div>

      {/* SECTION FOR TRAINING REGISTRATION */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-6 rounded-[2.5rem] shadow-md space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-12 -mt-12"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-user-graduate"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-purple-200 uppercase tracking-[0.2em] block">Formations Syndicales</span>
            <h3 className="text-sm font-black leading-none uppercase tracking-tighter">S'inscrire aux Formations CGT</h3>
          </div>
        </div>
        <p className="text-[10px] leading-relaxed text-purple-100 text-justify font-bold">
          Participe à nos journées de formation gratuites et ouvertes à tous pour tout savoir sur la lecture de ta <strong>fiche de paie</strong> et préparer sereinement ton <strong>entretien professionnel annuel</strong>. Le droit à la formation syndicale est garanti avec maintien complet du salaire !
        </p>
        <div className="pt-1">
          <button
            onClick={() => navigate('/formations')}
            className="w-full bg-white text-purple-700 py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            S'inscrire aux Formations <i className="fa-solid fa-chevron-right text-[8px]"></i>
          </button>
        </div>
      </div>

      {/* QUICK LINKS AREA TO OTHER TOOLS */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Raccourcis applicatifs</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Liens vers d'autres outils</h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {renderLinkButton('/notation', 'Lancer le Simulateur d’Entretien', 'fa-ranking-star', 'bg-purple-600 hover:bg-purple-700')}
          {renderLinkButton('/salaires-fph', 'Voir les Grilles de Salaires', 'fa-network-wired', 'bg-red-600 hover:bg-red-700')}
          {renderLinkButton('/fiche-paie', 'Ma Fiche de Paie', 'fa-file-invoice-dollar', 'bg-gray-800 hover:bg-gray-950')}
          {renderLinkButton('/autorisations-absence', 'Formations Syndicales (Congés)', 'fa-file-shield', 'bg-blue-600 hover:bg-blue-700')}
          {renderLinkButton('/contacts', 'Contacter mes Délégués par site', 'fa-phone', 'bg-emerald-600 hover:bg-emerald-700')}
        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">
          CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • DROIT DES HOSPITALIERS • TOUS ENSEMBLE
        </p>
      </div>
    </div>
  );
};

export default AvancementGrade;
