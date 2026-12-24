import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

const defaultTimelineEvents: any[] = [];

const defaultCandidatesData: any[] = [];

const ElectionsPro2026: React.FC<{ state: AppState }> = ({ state }) => {
  const config2026 = state.config.elections2026 || {};
  const activeTimeline = config2026.timelineEvents && config2026.timelineEvents.length > 0 ? config2026.timelineEvents : defaultTimelineEvents;
  const activeCandidates = config2026.candidatesData && config2026.candidatesData.length > 0 ? config2026.candidatesData : defaultCandidatesData;
  const activeReasons = config2026.reasons && config2026.reasons.length > 0 ? config2026.reasons : [
    { icon: "fa-hospital", title: "Défense inconditionnelle de l'hôpital public", desc: "La CGT refuse la marchandisation de la santé et milite pour un service public financé à la hauteur des besoins par la Sécurité Sociale." },
    { icon: "fa-hand-fist", title: "Un syndicat combatif et de proximité", desc: "Toujours aux côtés des agents sur le terrain, nous luttons contre les fermetures de lits et les suppressions de postes." },
    { icon: "fa-trophy", title: "Des résultats concrets obtenus par la lutte", desc: "Primes soins critiques, Ségur, embauches ciblées, arrêts de réorganisations destructrices... Rien n'est donné, tout s'arrache." },
    { icon: "fa-scale-balanced", title: "Indépendance et aucune compromission", desc: "Face à une direction qui applique la politique d'austérité du gouvernement, la CGT ne signe pas d'accords au rabais." },
    { icon: "fa-users", title: "Solidarité entre toutes les professions", desc: "De l'ouvrier au médecin, du contractuel au titulaire, la CGT rassemble et défend l'ensemble de la communauté hospitalière sans division." }
  ];
  
  const defaultQuickLinks = [
    { icon: 'fa-file-pdf', title: 'Tract Bilan', url: 'https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE' },
    { icon: 'fa-bullhorn', title: 'Prof. de foi', url: 'https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE' },
    { icon: 'fa-video', title: 'Vidéo', url: 'https://www.youtube.com/channel/UCOaniW1D0VBQwVcO618-jMg' },
    { icon: 'fa-envelope-open-text', title: 'Comment Voter', url: '/guide-vote' }
  ];

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bilan' | 'candidats' | 'raisons' | 'resultats'>('candidats');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [candidateFilter, setCandidateFilter] = useState<'Tous' | 'CSE' | 'CAPD' | 'CAPL' | 'CCP'>('Tous');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const hasConfiguredElectionContent = activeTimeline.length > 0 || activeCandidates.length > 0;
  
  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeTimeline.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? activeTimeline.length - 1 : prev - 1));
  };

  if (!hasConfiguredElectionContent) {
    return (
      <div className="space-y-4 animate-fadeIn pt-4">
        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 text-center shadow-sm">
          <h2 className="text-lg font-black text-gray-900">Élections professionnelles</h2>
          <p className="text-sm text-gray-500 mt-3">Cette rubrique n'a pas encore de contenu propre au CH Béthune/Beuvry. Ajoutez les informations avant de la rendre visible.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center leading-tight">Élections 2026</h2>
        <div className="w-10"></div>
      </div>

      <div className="mx-2 mb-4 text-center">
        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest leading-tight">
          Élections 2026 <span className="text-[#E30613]">{state.config.institutionName || 'CH Béthune/Beuvry'}</span>
        </h2>
      </div>

      {config2026.votePlatformUrl && (
        <div className="mx-4 mb-6 text-center">
          <a 
            href={config2026.votePlatformUrl}
            target="_blank" 
            rel="noreferrer" 
            className="inline-block bg-[#E30613] text-white px-6 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg shadow-red-500/30 w-full"
          >
            <i className="fa-solid fa-laptop mr-2"></i>
            Accéder à la plateforme de vote
          </a>
        </div>
      )}
      
      {(() => {
        const activeQuickLinks = config2026.quickLinks && config2026.quickLinks.length > 0 ? config2026.quickLinks : defaultQuickLinks;
        return activeQuickLinks.length > 0 && (
        <div className="flex gap-3 overflow-x-auto pb-2 px-2 scrollbar-hide -mt-2">
          {activeQuickLinks.map((link: any, idx: number) => {
            const isInternal = link.url && link.url.startsWith('/');
            const content = (
              <div className="flex flex-col items-center gap-2 flex-shrink-0 w-24">
                <div className="w-14 h-14 bg-white rounded-[1.5rem] shadow-sm border border-gray-100 flex items-center justify-center text-[#E30613] text-xl active:scale-95 transition-transform">
                  <i className={`fa-solid ${link.icon || 'fa-link'}`}></i>
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-700 text-center leading-tight">
                  {link.title}
                </span>
              </div>
            );
            
            if (isInternal) {
              return (
                <button key={idx} onClick={() => navigate(link.url)} className="focus:outline-none">
                  {content}
                </button>
              );
            }
            return (
              <a key={idx} href={link.url || '#'} target={link.url ? '_blank' : '_self'} rel="noreferrer" className="focus:outline-none block">
                {content}
              </a>
            );
          })}
        </div>
      );
      })()}

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-2">
        <button 
          onClick={() => setActiveTab('bilan')}
          className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === 'bilan' ? 'bg-[#E30613] text-white shadow-lg' : 'bg-white text-gray-500 border border-gray-200'}`}
        >
          Bilan 2022-2026
        </button>
        <button 
          onClick={() => setActiveTab('candidats')}
          className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === 'candidats' ? 'bg-[#E30613] text-white shadow-lg' : 'bg-white text-gray-500 border border-gray-200'}`}
        >
          Vos Candidat.e.s
        </button>
        <button 
          onClick={() => setActiveTab('raisons')}
          className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === 'raisons' ? 'bg-[#E30613] text-white shadow-lg' : 'bg-white text-gray-500 border border-gray-200'}`}
        >
          {activeReasons.length} Raisons
        </button>
        <button 
          onClick={() => setActiveTab('resultats')}
          className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === 'resultats' ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-gray-500 border border-gray-200'}`}
        >
          Résultats
        </button>
      </div>

      {activeTab === 'bilan' && (
        <div className="bg-white p-6 md:p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
          <div className="text-center">
            <h3 className="font-black text-lg uppercase tracking-tight text-gray-900">Bilan des Luttes 2022-2026</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">L'action syndicale en images</p>
          </div>
          <div className="relative bg-gray-900 rounded-3xl p-0 text-white overflow-hidden min-h-[400px] flex flex-col justify-end text-center shadow-xl group">
            
            {/* IMAGE DE FOND DU DIAPORAMA */}
            <img 
               src={activeTimeline[currentSlide].image} 
               alt="Illustration de la lutte" 
               className="absolute inset-0 w-full h-full object-cover opacity-80 transition-opacity duration-500"
              onError={(e) => {
                 e.currentTarget.style.display = 'none';
                 if (e.currentTarget.nextElementSibling) {
                  (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                }
              }}
            />
            {/* FALLBACK ICON SI PAS D'IMAGE */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800" style={{ display: 'none' }}>
              <i className="fa-solid fa-bullhorn text-6xl text-white/20"></i>
            </div>
            
            {/* DEGRADE POUR LE TEXTE */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/30 to-transparent"></div>
            
            <div className="z-10 w-full p-6 pb-20 relative">
              <span className="inline-block bg-[#E30613] text-white font-black text-xs px-3 py-1 rounded-full mb-4 shadow-lg border border-red-400">
                {activeTimeline[currentSlide].year}
              </span>
              <p className="text-sm md:text-base font-bold leading-relaxed mb-2 px-2 text-white drop-shadow-md">
                {activeTimeline[currentSlide].text}
              </p>
            </div>

            {/* BOUTON AGRANDIR */}
             <button 
               onClick={() => setIsFullscreen(true)}
               className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/60 backdrop-blur-md transition-all active:scale-90 text-white"
             >
               <i className="fa-solid fa-expand text-sm"></i>
             </button>

            {/* CONTROLES */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 z-20">
              <button onClick={handlePrevSlide} className="w-12 h-12 rounded-full bg-black/40 flex items-center justify-center hover:bg-[#E30613] backdrop-blur-md transition-all active:scale-90 border border-white/30 text-white">
                <i className="fa-solid fa-chevron-left text-lg"></i>
              </button>
              <button onClick={handleNextSlide} className="w-12 h-12 rounded-full bg-black/40 flex items-center justify-center hover:bg-[#E30613] backdrop-blur-md transition-all active:scale-90 border border-white/30 text-white">
                <i className="fa-solid fa-chevron-right text-lg"></i>
              </button>
            </div>
            
            {/* INDICATEURS */}
            <div className="absolute top-4 left-0 right-0 flex justify-center gap-1 px-8 z-20 flex-wrap">
              {activeTimeline.map((_, idx) => (
                <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-6 bg-[#E30613] shadow-[0_0_8px_rgba(227,6,19,0.8)]' : 'w-2 bg-white/50'}`} />
              ))}
            </div>
            
            {/* INSTRUCTIONS COMPONENT */}
            <div className="absolute bottom-2 right-4 z-10 text-white/40 text-[8px] uppercase tracking-widest font-bold">
               {currentSlide + 1} / {activeTimeline.length}
            </div>
          </div>
          
          <div className="bg-red-50 p-4 rounded-2xl border border-red-100 text-center">
            <h4 className="font-black text-[#E30613] text-xs uppercase mb-1">Comment modifier ce diaporama ?</h4>
            <p className="text-[10px] text-gray-700 leading-relaxed font-medium">Pour modifier le texte ou ajouter des images, accédez à la <strong>Page d'Administration</strong>.</p>
            <p className="font-bold leading-relaxed text-[10px] text-gray-700">Pour que les photos s'affichent, placez vos images dans le dossier <code className="bg-white px-1 py-0.5 rounded text-[10px]">public/images/luttes/</code> en respectant les noms de fichiers.</p>
          </div>
        </div>
      )}

      {activeTab === 'candidats' && (
        <div className="space-y-6">
          <div className="bg-[#E30613] p-8 rounded-[3rem] shadow-lg text-white text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
             <i className="fa-solid fa-users text-4xl mb-3 opacity-90"></i>
             <h3 className="font-black text-xl uppercase tracking-tight">Vos Candidat.e.s</h3>
             <p className="text-[10px] font-bold uppercase tracking-widest text-red-100 mt-2">Élections 2026 - Le terrain avant tout</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {['Tous', 'CSE', 'CAPD', 'CAPL', 'CCP'].map(filter => (
              <button
                key={filter}
                onClick={() => setCandidateFilter(filter as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${candidateFilter === filter ? 'bg-[#E30613] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(() => {
              let allCandidates: any[] = [];
              activeCandidates.forEach((siteData: any) => {
                siteData.people.forEach((p: any) => {
                  if (candidateFilter === 'Tous' || (p.instance && p.instance.includes(candidateFilter))) {
                    allCandidates.push({ ...p, site: siteData.site });
                  }
                });
              });
              
              allCandidates.sort((a, b) => {
                const instA = a.instance || '';
                const instB = b.instance || '';
                if (instA === instB) return (a.name || '').localeCompare(b.name || '');
                return instA.localeCompare(instB);
              });
              
              if (allCandidates.length === 0) { 
                return <p className="text-center text-gray-500 text-xs font-bold w-full col-span-1 md:col-span-2">Aucun candidat trouvé pour ce filtre.</p>;
              }
              
              return allCandidates.map((person, pIdx) => (
                    <div 
                      key={pIdx} 
                      onClick={() => setSelectedCandidate(person)}
                      className="flex gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm hover:border-red-200 transition-colors group cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-xl bg-gray-100 shrink-0 border border-gray-200 overflow-hidden relative">
                         <img 
                            src={person.image} 
                            alt={person.name} 
                            className="w-full h-full object-cover"
                           onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              if (e.currentTarget.nextElementSibling) {
                                (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                             }
                           }}
                         />
                         <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400" style={{ display: 'none' }}>
                            <i className="fa-solid fa-user"></i>
                         </div>
                      </div>
                      <div className="min-w-0 flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-2">
                          <p className="font-black text-xs text-gray-900 truncate leading-tight group-hover:text-[#E30613] transition-colors">{person.name}</p>
                          {person.isElected && (
                            <span className="bg-[#E30613] text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest flex-shrink-0">
                              Élu.e
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] font-black text-[#E30613] uppercase tracking-widest truncate mt-0.5">{person.site}</p>
                        <p className="text-[9px] text-gray-500 font-bold leading-tight mt-0.5 line-clamp-1" title={person.job}>{person.job}</p>
                        {person.instance && (
                          <span className="inline-block bg-red-50 text-[#E30613] text-[9px] font-black px-2 py-0.5 rounded mt-1.5 w-fit border border-red-100 truncate max-w-full" title={person.instance}>
                            {person.instance}
                          </span>
                        )}
                      </div>
                    </div>
              ));
            })()}
          </div>
        </div>
      )}

      {activeTab === 'raisons' && (
        <div className="bg-white p-6 md:p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
           <div className="text-center mb-8">
             <div className="w-16 h-16 bg-red-50 text-[#E30613] rounded-full flex items-center justify-center mx-auto mb-4">
               <span className="font-black text-2xl">{activeReasons.length}</span>
             </div>
             <h3 className="font-black text-xl uppercase tracking-tight text-gray-900">Raisons de voter CGT</h3>
           </div>
           
           <div className="space-y-4">
             {activeReasons.map((reason, idx) => (
               <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-red-200 transition-colors">
                 <div className="w-10 h-10 rounded-xl bg-white text-[#E30613] flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                   <i className={`fa-solid ${reason.icon}`}></i>
                 </div>
                 <div>
                   <h4 className="font-black text-sm text-gray-900 leading-tight mb-1">{reason.title}</h4>
                   <p className="text-[10px] text-gray-600 font-medium leading-relaxed">{reason.desc}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      )}

      {activeTab === 'resultats' && (
        <div className="bg-white p-6 md:p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
           <div className="text-center">
             <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-full mb-3">
               <i className="fa-solid fa-square-poll-vertical text-xl"></i>
             </div>
             <h3 className="font-black text-lg uppercase tracking-tight text-gray-900">Résultats du Scrutin 2022</h3>
             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Au CH de Béthune</p>
           </div>
           
           <div className="grid grid-cols-7 gap-2">
              {state.config.electionResults && state.config.electionResults.map((union: any) => {
                const isCGT = union.name === 'CGT';
                return (
                  <div 
                    key={union.id} 
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                      isCGT 
                        ? 'col-span-2 bg-red-50 border-red-200 shadow-sm' 
                        : 'bg-gray-50 border-gray-100'
                    } text-center`}
                  >
                    <span className={`text-[9px] font-black ${isCGT ? 'text-red-600' : 'text-gray-900'} uppercase mb-1`}>{union.name}</span>
                    <span className={`font-black ${isCGT ? 'text-2xl' : 'text-sm'}`} style={{ color: union.color }}>
                      {union.score.toString().replace('.', ',')}%
                    </span>
                  </div>
                );
              })}
           </div>
           
           <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 mt-6 text-left space-y-4">
             <h4 className="font-black text-[#E30613] text-sm uppercase mb-4 text-center">Analyse du scrutin</h4>
             {(state.config.electionComment || `Victoire de la CGT. Nous ne laisserons plus rien passer !\n\nAvec 41,3% des suffrages, la CGT reste première organisation syndicale du CH de Béthune loin devant les autres organisations (19,1 % CFDT; 14,5 % FO; 12,2% UNSA; 7,8% SUD; 5,1% CFE CGC) et nous gardons nos 14 élu.e.s (7 titulaires, 7 suppléants) dans la future instance CSE. La CGT gagne également un siège au conseil de surveillance de l’hôpital !\n\nLa direction avait pourtant choisit de privatiser le scrutin avec un vote électronique catastrophique qui a privé de participation de nombreux agent.e.s du fait de la complexité et de la non-anticipation des dysfonctionnements, la participation a chuté à 24,7%, la direction en est totalement responsable.\n\nPourtant la colère des agents du CHU s’est fortement exprimée par le vote CGT, colère contre une direction qui applique violemment les mesures d’austérité et contre des signataires d’un « Ségur » qui n’a pas été à la hauteur des enjeux.\n\nLa CGT du CH de Béthune progresse en siège dans les Commissions Administratives Paritaires de soignant.e.s mais aussi de Catégorie C ouvrière, logistique et administrative qui ont été particulièrement maltraités par la direction et le gouvernement.\n\nLa direction du CH de Béthune a l’intention de diminuer le nombre d’élu.e.s du personnel pour la santé au travail et nous nous battrons pour, au contraire, que ce nombre augmente au CH de Béthune tant les besoins sont immenses pour améliorer les conditions de travail et donc les conditions de soins.\n\nNous avons de nouveau entendu le mandat donné par les agent.e.s du CH de Béthune de continuer à nous battre tous ensemble pour gagner de nouveaux droits, mais aussi pour défendre un hôpital humain, d’accès universel et 100% public, et nous ne lâcherons rien !\n\nNous remercions celles et ceux qui nous ont fait une nouvelle fois confiance, et nous savons que nous allons nous retrouver très vite dans la rue et dans la grève pour de meilleures conditions de travail et des augmentations de salaires, pour défendre l’hôpital public et la Sécurité Sociale et contre la réforme des retraites scélérate de Macron.`).split('\n\n').map((paragraph: string, idx: number) => (
               <p key={idx} className="text-xs text-gray-700 font-medium leading-relaxed text-justify">
                 {paragraph}
               </p>
             ))}
           </div>
        </div>
      )}

      {/* WARNING MESSAGE DEUX ELECTIONS IN BOTTOM */}
      <div className="bg-red-50 p-6 rounded-[2rem] border border-red-200 shadow-sm mx-2">
        <h3 className="font-black text-[#E30613] text-sm uppercase mb-3 flex items-center gap-2">
          <i className="fa-solid fa-triangle-exclamation"></i>
          Attention, deux élections en 2026 !
        </h3>
        <p className="text-sm text-gray-800 font-medium leading-relaxed mb-4">
          En 2026 il y a deux élections : celles des administrateurs <strong>CNRACL notre caisse de retraite</strong> et celle des représentants dans <strong>chaque établissement</strong>.
        </p>
        <div className="flex flex-col gap-3 text-center">
          <span className="font-black text-red-600 text-sm uppercase tracking-wide">Votez bien CGT pour les deux élections !</span>
          <a href="https://elections-cnracl.fr/Identification" target="_blank" rel="noreferrer" className="inline-block bg-[#E30613] text-white px-5 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-colors">
            Vote CNRACL <i className="fa-solid fa-arrow-up-right-from-square ml-1"></i>
          </a>
        </div>
      </div>

      <div className="text-center py-8">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • ÉLECTIONS 2026</p>
      </div>

      {selectedCandidate && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedCandidate(null)}
        >
          <div 
            className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative animate-in zoom-in duration-200"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedCandidate(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors z-10"
            >
              <i className="fa-solid fa-times"></i>
            </button>
            <div className="w-full aspect-square bg-gray-100 relative">
               <img 
                 src={selectedCandidate.image} 
                 alt={selectedCandidate.name} 
                 className="w-full h-full object-cover"
                 onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextElementSibling) {
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                   }
                 }}
               />
               <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400" style={{ display: 'none' }}>
                  <i className="fa-solid fa-user text-6xl"></i>
               </div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-2xl font-black text-gray-900 mb-1">{selectedCandidate.name}</h3>
              {selectedCandidate.isElected && (
                <div className="mb-3">
                  <span className="bg-[#E30613] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                    Élu.e
                  </span>
                </div>
              )}
              <p className="text-[#E30613] font-black uppercase tracking-widest text-sm mb-2">{selectedCandidate.site}</p>
              <p className="text-gray-600 font-bold mb-4">{selectedCandidate.job}</p>
              {selectedCandidate.instance && (
                <span className="inline-block bg-red-50 text-[#E30613] text-xs font-black px-4 py-2 rounded-xl border border-red-100">
                  {selectedCandidate.instance}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center animate-fadeIn p-4" onClick={() => setIsFullscreen(false)}>
          <button 
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white z-50"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
          
          <div className="w-full max-w-4xl max-h-[80vh] flex flex-col relative" onClick={(e) => e.stopPropagation()}>
            <img 
              src={activeTimeline[currentSlide].image} 
              alt="Lutte"
              className="w-full h-full object-contain max-h-[70vh] rounded-xl"
            />
            
            <div className="mt-6 text-center text-white px-4">
               <span className="inline-block bg-[#E30613] text-white font-black text-xs px-3 py-1 rounded-full mb-3">
                 {activeTimeline[currentSlide].year}
               </span>
               <p className="text-lg font-bold drop-shadow-md">
                 {activeTimeline[currentSlide].text}
               </p>
            </div>
            
            <button onClick={(e) => { e.stopPropagation(); handlePrevSlide(); }} className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 sm:-ml-8 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-[#E30613] transition-colors">
              <i className="fa-solid fa-chevron-left text-xl"></i>
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleNextSlide(); }} className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 sm:-mr-8 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-[#E30613] transition-colors">
              <i className="fa-solid fa-chevron-right text-xl"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ElectionsPro2026;

