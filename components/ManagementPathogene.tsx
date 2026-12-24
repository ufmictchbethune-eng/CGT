import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface ManagementPathogeneProps {
  state: AppState;
}

const ManagementPathogene: React.FC<ManagementPathogeneProps> = ({ state }) => {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);
  const [activeTab, setActiveTab] = useState<'test' | 'report'>('test');

  const categories = [
    {
      id: 'subordination',
      title: "Surutilisation du lien de subordination",
      description: "Les pratiques relationnelles qui cherchent à asseoir la subordination comme une relation de pouvoir ou d'humiliation.",
      questions: [
        "Tutoiement sans réciprocité ou injonction de tutoyer/embrasser ?",
        "Instaurer une asymétrie hiérarchique à visée d’humiliation ?",
        "Coupure de parole systématique ?",
        "Niveau verbal élevé ou menaçant ?",
        "Disparition des savoir-faire sociaux (pas de bonjour, merci, etc.) ?",
        "Critiques systématiques du physique (privé ou public) ?",
        "Injures sexistes, racistes ou mises en cause devant collègues/public ?",
        "Cessation de toute communication verbale (notes de service, courriels uniquement) ?",
        "Ne plus regarder dans les yeux, regarder avec mépris ?",
        "Utilisation de l’entretien d’évaluation à visée de déstabilisation émotionnelle ?",
        "Mise à l'écart : changement d'horaires pour séparer des collègues habituels ?",
        "Omission d'information ou d'invitation aux réunions vous concernant ?",
        "Injonction aux collègues de ne plus communiquer avec vous ?",
        "Complaisance pour certains, rigueur excessive pour d’autres (horaires, pauses) ?",
        "Répartition inégalitaire de la charge de travail (qualité/quantité) ?",
        "Stigmatisation publique d’un ou plusieurs salariés devant l’équipe ?",
        "Management de concurrence stratégique ?"
      ]
    },
    {
      id: 'disciplinaire',
      title: "Surutilisation des règles disciplinaires",
      description: "Surveillance excessive ou détournement des outils de contrôle à des fins de persécution.",
      questions: [
        "Contrôle abusif des communications (écoute, ampli, tiroirs, casiers, poubelles) ?",
        "Contrôle excessif de la durée des pauses, des absences ou des relations collègues ?",
        "Obligation de laisser la porte du bureau ouverte « pour que je vous voie » ?",
        "Demande de reporting abusif ou surveillance via les technologies informatiques (NTI) ?",
        "Refus réitéré de vos demandes de formation nécessaires ?",
        "Incohérence des procédures de notation ou d'évaluation (avancement bloqué) ?",
        "Notes de service systématiques (plusieurs par jour) ?",
        "Réunions disciplinaires, blâmes ou avertissements pour faits véniels ?",
        "Utilisation réitérée de recommandés (LRAR) ou recours à un huissier ?",
        "Affectation autoritaire dans un service ou procédure disciplinaire non fondée ?",
        "Incitation forte à la mutation, à la démission ou blocage de mutation ?",
        "Heures supplémentaires non validées et non compensées ?",
        "Vacances imposées ou non accordées au dernier moment ?",
        "Multiplication intentionnelle des courriels ?"
      ]
    },
    {
      id: 'organisation',
      title: "Pouvoir de direction et d'organisation",
      description: "Perte du sens du travail, injonctions paradoxales ou mise en scène de la disparition.",
      questions: [
        "Travailler de façon trop séquencée sans vision du produit du travail ?",
        "Obligation de travailler à la limite de l’illégalité ou travail en mode dégradé ?",
        "Imposition de normes de qualité incongrues avec la réalité du travail ?",
        "Consignes confuses et contradictoires rendant le travail infaisable ?",
        "Contestation systématique de la procédure une fois la tâche terminée ?",
        "Travail en mode « mission impossible » (objectifs sans moyens) ?",
        "Injonction de prioriser des tâches d'urgence similaire ?",
        "Obligation de refaire une tâche déjà validée ?",
        "Correction de fautes inexistantes ?",
        "Déchirer un rapport ou juger inutile un travail qui vient d'être fait ?",
        "Faire venir le salarié et ne pas lui donner de travail ?",
        "Suppression de tâches/responsabilités confiées à un autre sans avertir ?",
        "Privation d'outils (bureau, téléphone, ordinateur, organigramme) ?",
        "Objectifs irréalisables entraînant épuisement ou sentiment d'échec professionnel ?",
        "Dépôt de dossiers urgents cinq minutes avant votre départ ?",
        "Travail « en apnée » sans temps de répit physiologique/psychologique ?",
        "Envahissement du temps personnel via les nouvelles technologies (NTI) ?"
      ]
    }
  ];

  const handleToggle = (question: string) => {
    setAnswers(prev => ({ ...prev, [question]: !prev[question] }));
  };

  const totalPositive = Object.values(answers).filter(Boolean).length;

  return (
    <div className="space-y-6 animate-fadeIn pb-20 pt-2">
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Management Pathogène</h2>
        <div className="w-10"></div>
      </div>

      {/* TABS SELECTOR */}
      <div className="bg-gray-100 p-1 rounded-2xl flex border border-gray-200">
        <button 
          onClick={() => setActiveTab('test')}
          className={`flex-1 py-2.5 text-center rounded-xl text-[9px] font-black uppercase transition-all flex items-center justify-center gap-1.5 ${activeTab === 'test' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900'}`}
        >
          <i className="fa-solid fa-square-poll-horizontal text-red-600"></i>
          Auto-évaluation
        </button>
        <button 
          onClick={() => setActiveTab('report')}
          className={`flex-1 py-2.5 text-center rounded-xl text-[9px] font-black uppercase transition-all flex items-center justify-center gap-1.5 ${activeTab === 'report' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900'}`}
        >
          <i className="fa-solid fa-file-invoice text-red-600"></i>
          Expertise 2024
        </button>
      </div>

      {activeTab === 'test' ? (
        !showResults ? (
          <div className="space-y-8">
            {/* IMAGE CURSEUR INTERACTIF VERTICAL SUR L'IMAGE */}
            <div className="bg-white p-4 rounded-[3rem] border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-black uppercase text-gray-800 px-2 text-center">Évaluez votre situation</h3>
              
              <div className="relative w-full h-[600px] group overflow-hidden rounded-[2.5rem] border border-gray-100 shadow-inner bg-white flex items-center justify-center">
                <img 
                  src={state.config.pathogeneScaleUrl || "https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"} 
                  alt="Échelle Management Pathogène"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Vertical Slider (Gauche) */}
                <div className="absolute left-4 top-4 bottom-4 w-12 flex flex-col items-center justify-between py-6 bg-white/60 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl z-10">
                  <span className="text-[10px] font-black text-green-600 uppercase italic -rotate-90 origin-center whitespace-nowrap">Sain</span>
                  
                  <div className="flex-1 w-full flex items-center justify-center relative">
                    {/* Flèche indicatrice dynamique */}
                    <div 
                      className={`absolute right-[-12px] drop-shadow-md transition-all duration-75 pointer-events-none z-20 ${sliderValue < 40 ? 'text-red-600' : sliderValue > 70 ? 'text-green-600' : 'text-orange-500'}`}
                      style={{ 
                        bottom: `${sliderValue}%`,
                        transform: 'translateY(50%)' 
                      }}
                    >
                      <i className="fa-solid fa-caret-right text-3xl"></i>
                    </div>

                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={sliderValue}
                      onChange={(e) => setSliderValue(parseInt(e.target.value))}
                      style={{ 
                        appearance: 'none',
                        width: '450px', 
                        height: '8px',
                        background: 'rgba(0,0,0,0.05)',
                        borderRadius: '4px',
                        outline: 'none',
                        transform: 'rotate(-90deg)',
                        cursor: 'pointer'
                      }}
                      className="accent-transparent hover:accent-gray-200"
                    />
                  </div>

                  <span className="text-[10px] font-black text-red-600 uppercase italic -rotate-90 origin-center whitespace-nowrap">Pathogène</span>
                </div>
              </div>
              
              <div className="px-2">
                <p className="text-[11px] text-gray-500 font-bold text-center italic leading-tight">
                  Déplacez le curseur à gauche pour situer votre situation.<br/>
                  <span className="text-red-500 font-black uppercase text-xs">Plus vous descendez, plus le management est pathogène.</span>
                </p>
              </div>
            </div>
            
            <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100">
              <p className="text-[10px] font-bold text-red-800 leading-relaxed italic mb-1">
                "Le juriste rattache les techniques de management pathogènes à la violation d’une règle de droit. 
                Recenser ces pratiques est indispensable pour analyser les conditions de travail."
              </p>
              <p className="text-[8px] font-black text-red-400 uppercase tracking-widest text-right">Source : www.souffrance-et-travail.com</p>
            </div>

            {categories.map((category) => (
              <div key={category.id} className="space-y-4">
                <div className="px-2">
                  <h3 className="text-xs font-black uppercase text-gray-800 mb-1">{category.title}</h3>
                  <p className="text-[9px] text-gray-500 font-bold leading-tight">{category.description}</p>
                </div>
                <div className="space-y-2">
                  {category.questions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleToggle(q)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                        answers[q] ? 'bg-red-50 border-red-200 text-red-900 shadow-sm' : 'bg-white border-gray-100 text-gray-600'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border-2 ${
                        answers[q] ? 'bg-red-500 border-red-500 text-white' : 'border-gray-200'
                      }`}>
                        {answers[q] && <i className="fa-solid fa-check text-[10px]"></i>}
                      </div>
                      <span className="text-[10px] font-bold leading-tight">{q}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-gray-900 p-8 rounded-[3rem] shadow-xl">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setShowResults(true);
                }}
                className="w-full bg-[#E30613] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg active:scale-95 transition-all"
              >
                Voir le bilan de situation
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 pb-10">
            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl text-center space-y-4">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${totalPositive > 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                <i className={`fa-solid ${totalPositive > 5 ? 'fa-triangle-exclamation' : (totalPositive > 0 ? 'fa-circle-info' : 'fa-check-circle')} text-3xl`}></i>
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase italic">Bilan de situation</h3>
              <p className="text-xs font-bold text-gray-500">
                Vous avez identifié <span className="text-[#E30613] text-lg">{totalPositive}</span> pratique(s) de management pathogène.
              </p>
            </div>

            <div className="bg-red-50 p-8 rounded-[3rem] border border-red-100 space-y-6">
              <h4 className="text-xs font-black uppercase text-red-700 tracking-widest">Conseils & Prochaines étapes</h4>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-red-600 flex-shrink-0 shadow-sm"><i className="fa-solid fa-pen-nib"></i></div>
                  <p className="text-[10px] font-bold text-red-900 leading-relaxed font-mono">
                    Écrivez tout ! Notez les dates, les lieux, les témoins et conservez les preuves (mails, captures écran).
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-red-600 flex-shrink-0 shadow-sm"><i className="fa-solid fa-users"></i></div>
                  <p className="text-[10px] font-bold text-red-900 leading-relaxed font-mono">
                    Contactez vos délégués CGT au {state.config.contactPhone || '03 21 64 43 03'} pour un accompagnement juridique et syndical.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-red-600 flex-shrink-0 shadow-sm"><i className="fa-solid fa-stethoscope"></i></div>
                  <p className="text-[10px] font-bold text-red-900 leading-relaxed font-mono">
                    Consultez la médecine du travail ou votre médecin traitant si votre santé est impactée.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl">
              <p className="text-[9px] text-gray-500 italic text-center leading-relaxed">
                * L’utilisation ponctuelle d’une de ces pratiques ne constitue pas nécessairement un fait de maltraitance, 
                mais l'accumulation ou la répétition est le signe d'un management toxique.<br/>
                Source : <a href="https://www.souffrance-et-travail.com" target="_blank" rel="noopener noreferrer" className="underline font-bold">souffrance-et-travail.com</a>
              </p>
            </div>

            <div className="flex flex-col gap-3">
               <button
                onClick={() => {
                  setShowResults(false);
                  setAnswers({});
                  window.scrollTo({ top: 0 });
                }}
                className="w-full bg-white border border-gray-200 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] active:scale-95 transition-all text-gray-500"
              >
                Recommencer le questionnaire
              </button>
              <button
                onClick={() => navigate('/contacts')}
                className="w-full bg-[#E30613] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-phone"></i>
                Contacter un délégué CGT
              </button>
            </div>
          </div>
        )
      ) : (
        /* SYNTHESE EXPERTISE 2024 */
        <div className="space-y-8 pb-12 animate-fadeIn text-gray-800">
          {/* HERO BANNER */}
          <div className="bg-gradient-to-br from-[#E30613] to-red-800 text-white p-8 rounded-[3.5rem] shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
                <i className="fa-solid fa-file-invoice"></i>
              </div>
              <div>
                <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">Rapport CSE / CHSCT</span>
                <h1 className="text-base font-black leading-none uppercase tracking-tighter">Expertise Management Pathogène 2024</h1>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-red-50 text-justify font-bold">
              Restituée le <strong>9 juillet 2024</strong> par le cabinet indépendant <strong>SOCIO-SCOP</strong>, cette expertise d'envergure dresse un constat accablant sur les conditions de travail, la santé des agent.es et la responsabilité directe des méthodes managériales de la direction du CH de Béthune.
            </p>
          </div>

          {/* TIMELINE */}
          <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Un rapport arraché par l'action syndicale</span>
              <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Une bataille juridique de 2 ans</h3>
            </div>
            
            <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
              Face aux alertes constantes de la CGT, la direction du CHU a systématiquement tenté de bloquer cette expertise devant les tribunaux pour étouffer le dossier. La justice lui a infligé un démenti catégorique jusqu'en cassation.
            </p>

            <div className="relative border-l-2 border-red-200 pl-6 ml-3 space-y-6 text-xs">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
                <span className="text-[9px] font-black text-red-600 uppercase font-mono block">11 Février 2022</span>
                <span className="font-black text-gray-800 block text-[11px]">Vote de l'expertise au CHSCT</span>
                <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">La CGT et les représentants votent l'expertise pour "risque grave d'atteinte à la santé, violences internes et danger suicidaire". La direction conteste immédiatement en justice.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
                <span className="text-[9px] font-black text-red-600 uppercase font-mono block">21 Juillet 2022</span>
                <span className="font-black text-gray-800 block text-[11px]">Validation par le Tribunal Judiciaire</span>
                <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">Le tribunal valide la légitimité de l'expertise, confirmant des conditions de travail de nature à gravement compromettre la santé des agents. La direction se pourvoit en Cassation.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm"></div>
                <span className="text-[9px] font-black text-red-600 uppercase font-mono block">20 Septembre 2023</span>
                <span className="font-black text-gray-800 block text-[11px]">Arrêt de la Cour de Cassation</span>
                <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">La plus haute juridiction rejette définitivement le pourvoi du CHU. La direction est légalement contrainte de laisser s'ouvrir l'enquête.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white shadow-sm"></div>
                <span className="text-[9px] font-black text-emerald-600 uppercase font-mono block">07 Mars 2024</span>
                <span className="font-black text-gray-800 block text-[11px]">Lancement des travaux</span>
                <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">Le cabinet d'experts indépendants SOCIO-SCOP débute enfin l'instruction clinique et l'analyse de terrain.</p>
              </div>
            </div>
          </div>

          {/* METHODOLOGY */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
            <h4 className="font-black text-[10px] uppercase text-gray-800 tracking-wider flex items-center gap-1.5">
              <i className="fa-solid fa-square-poll-vertical text-[#E30613]"></i>
              Une rigueur scientifique incontestable
            </h4>
            <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
              Cette expertise repose sur un diagnostic clinique et statistique d'une ampleur inédite au CH de Béthune, impliquant directement les personnels à tous les niveaux.
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl font-black text-red-600 font-mono">99</span>
                <span className="text-[8px] font-black text-gray-500 uppercase block mt-1 leading-none">Entretiens individuels</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl font-black text-red-600 font-mono">9</span>
                <span className="text-[8px] font-black text-gray-500 uppercase block mt-1 leading-none">Entretiens collectifs</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl font-black text-emerald-600 font-mono">3259</span>
                <span className="text-[8px] font-black text-gray-500 uppercase block mt-1 leading-none">Réponses exploitées</span>
              </div>
            </div>
            <p className="text-[8px] text-gray-400 font-bold text-center">
              Soit environ <strong className="text-red-500">1 agent sur 5 (20%)</strong> de tout le CH de Béthune ayant répondu au questionnaire !
            </p>
          </div>

          {/* STATS CHOCS */}
          <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Données cliniques & statistiques</span>
              <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Les Chiffres Chocs de l'étude</h3>
            </div>

            <div className="space-y-6">
              {/* Stat 1: État de santé dégradé */}
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <div className="pr-4">
                    <span className="text-xs font-black text-gray-800 uppercase block">Santé perçue comme altérée</span>
                    <span className="text-[9px] text-gray-400 font-bold">2,5 fois plus de chance d'être en mauvaise santé qu'au niveau national</span>
                  </div>
                  <span className="text-lg font-black text-red-600 font-mono shrink-0">45,1 %</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-red-600 h-full rounded-full" style={{ width: '45.1%' }}></div>
                </div>
                <p className="text-[8px] text-gray-400 font-bold">Moyenne nationale des salarié.es en France : 18%.</p>
              </div>

              {/* Stat 2: Symptômes dépressifs */}
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <div className="pr-4">
                    <span className="text-xs font-black text-gray-800 uppercase block">Symptômes dépressifs (Légers à Sévères)</span>
                    <span className="text-[9px] text-gray-400 font-bold">Une exposition doublée par rapport aux personnes en emploi</span>
                  </div>
                  <span className="text-lg font-black text-red-600 font-mono shrink-0">63,2 %</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-red-600 h-full rounded-full" style={{ width: '63.2%' }}></div>
                </div>
                <p className="text-[8px] text-gray-400 font-bold">Secteur hospitalier national : 40% — Personnes en emploi en France : 33%.</p>
              </div>

              {/* Stat 3: Dépression grave */}
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <div className="pr-4">
                    <span className="text-xs font-black text-gray-800 uppercase block">Symptômes dépressifs Graves</span>
                    <span className="text-[9px] text-gray-400 font-bold">Une prévalence d'exposition multipliée par 4 !</span>
                  </div>
                  <span className="text-lg font-black text-red-600 font-mono shrink-0">10,8 %</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-red-600 h-full rounded-full" style={{ width: '10.8%' }}></div>
                </div>
                <p className="text-[8px] text-gray-400 font-bold">Personnes en emploi en France : 2.5% — Secteur hospitalier : 3%.</p>
              </div>

              {/* Stat 4: Risque suicidaire */}
              <div className="bg-red-900 text-white p-5 rounded-2xl text-center space-y-2 shadow-inner">
                <span className="text-[8px] font-black uppercase tracking-widest text-red-200 block">Alerte Clinique Majeure</span>
                <div className="text-2xl font-black font-mono">1 Agent sur 10</div>
                <p className="text-[10px] leading-relaxed text-red-100 font-bold">
                  A déclaré qu'il <strong>"vaudrait mieux mourir ou envisager de se faire du mal d'une manière ou d'une autre"</strong> en raison de la situation de travail au CHU. Le risque suicidaire est extrêmement lourd et présent.
                </p>
              </div>

              {/* Stat 5: Déficit de suivi de santé */}
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <div className="pr-4">
                    <span className="text-xs font-black text-gray-800 uppercase block">N'ont JAMAIS eu d'examen médical périodique</span>
                    <span className="text-[9px] text-gray-400 font-bold">Déficit structurel de la médecine de prévention (10x pire qu'ailleurs)</span>
                  </div>
                  <span className="text-lg font-black text-amber-600 font-mono shrink-0">22,3 %</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-amber-600 h-full rounded-full" style={{ width: '22.3%' }}></div>
                </div>
                <p className="text-[8px] text-gray-400 font-bold">Moyenne dans la Fonction Publique Hospitalière (FPH) : 2,2%.</p>
              </div>
            </div>
          </div>

          {/* DIAGNOSTIC DETAILE */}
          <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Analyse des structures de travail</span>
              <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le système managérial en cause</h3>
            </div>

            <div className="space-y-4 text-xs">
              {/* Jobstrain */}
              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                <div className="flex items-center gap-2 text-[#E30613]">
                  <i className="fa-solid fa-heart-pulse text-lg"></i>
                  <span className="font-black uppercase text-[10px] tracking-wide">49,3% des agents en « Jobstrain »</span>
                </div>
                <p className="text-[10px] text-gray-600 font-medium leading-relaxed text-justify">
                  Près d'un hospitalier sur deux est exposé à la fois à une <strong>demande psychologique forte</strong> (83.58% d'intensité du travail) et à une <strong>latitude décisionnelle faible</strong> (58%). Ce cocktail augmente drastiquement le risque de burn-out, de maladies cardio-vasculaires et de détresse psychique.
                </p>
              </div>

              {/* Hostile Behavior */}
              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                <div className="flex items-center gap-2 text-[#E30613]">
                  <i className="fa-solid fa-hand-fist text-lg"></i>
                  <span className="font-black uppercase text-[10px] tracking-wide">35,28% de comportements hostiles</span>
                </div>
                <p className="text-[10px] text-gray-600 font-medium leading-relaxed text-justify">
                  Plus d'un tiers des agents déclare subir au moins une pratique hostile ou méprisante par mois (hausse de ton, menaces, refus de communication, retrait abusif de responsabilités, déni de reconnaissance). Ce taux est <strong>deux fois supérieur</strong> à la moyenne nationale hospitalière (18.5%).
                </p>
              </div>

              {/* Repos */}
              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                <div className="flex items-center gap-2 text-[#E30613]">
                  <i className="fa-solid fa-hourglass-half text-lg"></i>
                  <span className="font-black uppercase text-[10px] tracking-wide">La négation du temps de repos</span>
                </div>
                <p className="text-[10px] text-gray-600 font-medium leading-relaxed text-justify">
                  L'expertise démontre la destruction volontaire du repos : <strong>50%</strong> des agents ne peuvent pas prendre de pause, <strong>20%</strong> n'ont pas le temps de manger, et <strong>10,5%</strong> n'ont pas les 36h de repos hebdomadaire minimum garantis par la loi. Le manque de collègues est dénoncé par <strong>47%</strong> (1.62x plus que la FPH).
                </p>
              </div>

              {/* Harcèlement Stratégique */}
              <div className="p-5 bg-red-50 rounded-2xl border border-red-100 space-y-2">
                <div className="flex items-center gap-2 text-red-800">
                  <i className="fa-solid fa-user-slash text-lg"></i>
                  <span className="font-black uppercase text-[10px] tracking-wide">Harcèlement institutionnel & stratégique</span>
                </div>
                <p className="text-[10px] text-red-900 font-bold leading-relaxed italic text-justify">
                  "Le harcèlement stratégique au CHU a pour visée la reddition émotionnelle du sujet dont on veut se débarrasser afin de le pousser à la démission."
                </p>
                <p className="text-[10px] text-red-800 font-medium leading-relaxed text-justify">
                  Les experts relèvent l'utilisation de punitions collectives, d'affectations sur des postes inadaptés pour les agents en restriction médicale (RQTH), de chantage au financement ou de mise à l'écart délibérée.
                </p>
              </div>
            </div>
          </div>

          {/* RECOMMANDATIONS */}
          <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Face à la crise : exiger du changement</span>
              <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Les recommandations & exigences CGT</h3>
            </div>

            <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
              Ce diagnostic rigoureux doit servir d'outil de lutte pour imposer une réorganisation complète du CH de Béthune et l'arrêt immédiat des dérives managériales :
            </p>

            <div className="space-y-4 text-xs">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center text-[#E30613] flex-shrink-0 font-black text-xs font-mono">1</div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-gray-800 leading-tight">Titularisation & Recrutements d'Urgence</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">Mettre fin à la précarisation extrême des catégories B et C et embaucher des effectifs stables pour faire baisser l'intensité du travail.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center text-[#E30613] flex-shrink-0 font-black text-xs font-mono">2</div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-gray-800 leading-tight">Restauration des Droits Sociaux</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">Garantir le respect du temps de travail, les pauses physiologiques de repas, l'interdiction des rappels constants sur repos et le droit syndical.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center text-[#E30613] flex-shrink-0 font-black text-xs font-mono">3</div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-gray-800 leading-tight">Plan d'Urgence Risque Suicidaire</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">Prise en charge psychiatrique et médicale directe face aux 10% d'agents en crise psychologique extrême, et renforcement massif du service de santé au travail (SST).</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center text-[#E30613] flex-shrink-0 font-black text-xs font-mono">4</div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-gray-800 leading-tight">En finir avec la politique du chiffre</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">Démanteler le management par objectifs absurdes, réformer la cellule "harcèlement" dirigée par les DRH pour lui redonner une indépendance médicale.</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl">
              <h4 className="font-black text-[10px] text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                <i className="fa-solid fa-bullhorn"></i>
                Message aux Hospitaliers
              </h4>
              <p className="text-[10px] text-amber-900 font-bold leading-relaxed text-justify">
                Ce rapport atteste scientifiquement que vous n'êtes pas coupables de vos difficultés ou de votre souffrance : <strong>c'est l'organisation managériale du CH de Béthune qui est pathogène.</strong> Utilisez ces chiffres et analyses pour préparer vos Assemblées Générales, rédiger des courriers collectifs ou soutenir des actions de grève locale !
              </p>
            </div>

            <button 
              onClick={() => window.print()}
              className="w-full bg-[#E30613] hover:bg-red-700 text-white p-4 rounded-2xl font-black uppercase text-xs shadow-lg shadow-red-200 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-print"></i>
              Imprimer cette synthèse d'expertise officielle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagementPathogene;
