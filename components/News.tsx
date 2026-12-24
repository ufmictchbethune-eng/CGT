
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AppState, PublicEvent, NewsItem } from '../types';
import { fetchSyndicalNews } from '../services/newsService';

interface NewsProps {
  state: AppState;
  publicEvents: PublicEvent[];
}

const News: React.FC<NewsProps> = ({ state, publicEvents }) => {
  const [selectedEvent, setSelectedEvent] = useState<PublicEvent | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(true);
  
  const calendarUrl = state.config.publicCalendarUrl || "";
  // Si l'URL commence par http/https, on essaie de la convertir en webcal pour l'abonnement direct si besoin
  const subscriptionUrl = calendarUrl.startsWith('http') ? calendarUrl.replace(/^https?:\/\//, 'webcal://') : calendarUrl;
  const googleCalendarUrl = "https://www.google.com/calendar/render?cid=" + encodeURIComponent(subscriptionUrl.replace('webcal://', 'https://'));

  useEffect(() => {
    const loadNews = async () => {
      setIsLoadingNews(true);
      try {
        const data = await fetchSyndicalNews(state.config.rssFeedUrl);
        setNews(data);
      } catch (error) {
        console.error("Erreur news:", error);
      } finally {
        setIsLoadingNews(false);
      }
    };
    loadNews();

    // Ré-initialiser les plugins Facebook s'ils sont chargés
    if ((window as any).FB) {
      (window as any).FB.XFBML.parse();
    }
  }, []);

  const socialLinks = [
    { name: 'Facebook', icon: 'fa-brands fa-facebook', url: state.config.facebookUrl || '', color: 'hover:text-[#1877F2]' },
    { name: 'Instagram', icon: 'fa-brands fa-instagram', url: state.config.instagramUrl || '', color: 'hover:text-[#E4405F]' },
    { name: 'TikTok', icon: 'fa-brands fa-tiktok', url: state.config.tiktokUrl || '', color: 'hover:text-[#000000]' },
    { name: 'WhatsApp', icon: 'fa-brands fa-whatsapp', url: state.config.whatsappUrl || '', color: 'hover:text-[#25D366]' },
    { name: 'YouTube', icon: 'fa-brands fa-youtube', url: state.config.youtubeUrl || '', color: 'hover:text-[#FF0000]' },
  ].filter(l => l.url);

  const linkify = (text: string) => {
    if (!text) return null;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split(urlRegex).map((part, i) => {
      if (part.startsWith('http')) {
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-[#E30613] font-black underline hover:text-red-700 break-all">
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-10 overflow-x-hidden">
      {/* SLOGAN CGT */}
      <p className="text-[10px] font-black text-center text-[#E30613] tracking-widest italic animate-pulse px-4 leading-tight pt-2">
        "Hospitalier.e.s de tous les services, unissez-vous !"
      </p>

      {/* PHOTO D'ACTION - ARRONDIE COMME LES AUTRES BLOCS */}
      {state.config.infosPosterUrl && <div className="w-full">
        <img 
          src={state.config.infosPosterUrl} 
          alt={`Affiche de campagne CGT ${state.config.institutionName || 'CH Béthune/Beuvry'}`} 
          className="w-full h-auto rounded-[2.5rem] shadow-sm border border-gray-100 object-cover"
          referrerPolicy="no-referrer"
        />
      </div>}

      {/* HEADER & ABONNEMENT CALENDRIER */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-black text-gray-900 leading-tight">Infos <span className="text-[#E30613]">CHU</span></h2>
            <p className="text-gray-500 text-xs font-medium">Calendrier syndical et réseaux sociaux.</p>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-calendar-days text-xl"></i>
          </div>
        </div>

        {/* PROCHAINS ÉVÉNEMENTS */}
        {publicEvents.length > 0 && (
          <div className="space-y-3 pt-2">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Prochains événements</h4>
            <div className="space-y-2">
              {publicEvents
                .filter(ev => new Date(ev.date.replace(/-/g, '/')) >= new Date(new Date().setHours(0,0,0,0)))
                .sort((a, b) => a.date.localeCompare(b.date))
                .slice(0, 3)
                .map(ev => (
                  <button 
                    key={ev.id}
                    onClick={() => setSelectedEvent(ev)}
                    className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-2xl hover:bg-red-50 transition-colors text-left group border border-transparent hover:border-red-100"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex flex-col items-center justify-center border border-gray-100 shadow-sm shrink-0 group-hover:border-red-200">
                      <span className="text-[7px] font-black text-[#E30613] uppercase leading-none mb-0.5">
                        {new Date(ev.date.replace(/-/g, '/')).toLocaleDateString('fr-FR', { month: 'short' })}
                      </span>
                      <span className="text-[14px] font-black text-gray-900 leading-none">
                        {new Date(ev.date.replace(/-/g, '/')).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h5 className="text-[11px] font-black text-gray-800 uppercase truncate leading-tight">{ev.title}</h5>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5">Voir les détails</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-[10px] text-gray-300 group-hover:text-red-300"></i>
                  </button>
                ))
              }
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <a 
              href={subscriptionUrl}
              className="flex flex-col items-center justify-center gap-2 bg-[#000000] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              <i className="fa-brands fa-apple text-xl"></i> iPhone / Mac
            </a>
            <a 
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-2 bg-[#4285F4] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              <i className="fa-brands fa-google text-xl"></i> Android / Google
            </a>
          </div>
          <p className="text-[9px] text-center text-gray-400 font-bold italic px-4 leading-tight">
            Ajoute les événements CGT directement dans ton calendrier mobile.
          </p>
        </div>
      </div>

      {/* COMMUNAUTÉ WHATSAPP */}
      <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white p-6 rounded-[2.5rem] shadow-sm space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-12 -mt-12"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-2xl shadow-inner shrink-0">
            <i className="fa-brands fa-whatsapp"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">Communauté CHU</span>
            <h3 className="text-base font-black leading-none uppercase tracking-tighter">Rejoins la Communauté WhatsApp</h3>
          </div>
        </div>
        <p className="text-[10px] leading-relaxed text-emerald-50 text-justify font-bold">
          Reste informé.e en temps réel de l'actualité du CHU, des luttes, des mobilisations et de tes droits directement sur ton téléphone !
        </p>
        <div className="pt-1">
          <a 
            href="https://chat.whatsapp.com/HZMuiIVWtJnDaDLPWpNoeF" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-white text-[#128C7E] py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            Rejoindre la Communauté <i className="fa-solid fa-chevron-right text-[8px]"></i>
          </a>
        </div>
      </div>

      {/* FIL D'ACTUALITÉS RSS */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 px-3">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613] shadow-sm shrink-0">
             <i className="fa-solid fa-rss animate-pulse"></i>
          </div>
          <h3 className="text-[11px] font-black uppercase tracking-widest text-gray-900">Actualités du syndicat</h3>
        </div>

        {isLoadingNews ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-6 rounded-[2.5rem] animate-pulse space-y-3 border border-gray-100">
                <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                <div className="h-3 bg-gray-50 rounded-full w-full"></div>
              </div>
            ))}
          </div>
        ) : news.length > 0 ? (
          <div className="space-y-4">
            {news.map((item) => (
              <a 
                key={item.id} 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden active:scale-[0.98] transition-all group"
              >
                {item.imageUrl && (
                  <div className="w-full h-44 overflow-hidden relative">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="p-6 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="text-[13px] font-black text-gray-900 leading-tight pr-4 line-clamp-2 uppercase tracking-tight group-hover:text-[#E30613] transition-colors">{item.title}</h4>
                  </div>
                  <p className="text-[11px] font-medium text-gray-500 leading-relaxed line-clamp-2">{item.content}</p>
                  <div className="pt-2 flex items-center gap-2 text-[9px] font-black text-[#E30613] uppercase tracking-widest">
                    Lire l'article <i className="fa-solid fa-arrow-right text-[7px]"></i>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 text-center space-y-4">
            <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-full flex items-center justify-center mx-auto">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Impossible de charger les actualités pour le moment.</p>
            <button 
              onClick={() => {
                setIsLoadingNews(true);
                fetchSyndicalNews(state.config.rssFeedUrl).then(data => {
                  setNews(data);
                  setIsLoadingNews(false);
                });
              }}
              className="bg-[#E30613] text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-md active:scale-95 transition-all"
            >
              Réessayer <i className="fa-solid fa-rotate-right ml-2"></i>
            </button>
          </div>
        )}
      </div>

      {/* VISUALISEUR RÉSEAUX SOCIAUX - FULL BORD À BORD */}
      <div className="space-y-4">
        {(() => {
          const feedUrl = state.config.socialFeedUrl || "";
          const isInstagram = feedUrl.includes('instagram.com');
          const isFacebook = feedUrl.includes('facebook.com');

          return (
            <>
              <div className="flex items-center gap-3 px-3">
                <div className={`w-10 h-10 ${isInstagram ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-[#1877F2]'} rounded-xl flex items-center justify-center text-white shadow-sm shrink-0`}>
                   <i className={`fa-brands ${isInstagram ? 'fa-instagram' : 'fa-facebook-f'} text-xs`}></i>
                </div>
                <h3 className="text-[11px] font-black uppercase tracking-widest text-gray-900">
                  {isInstagram ? 'Instagram' : 'Facebook'} CGT CHU
                </h3>
              </div>
              
              <div className="-mx-4 bg-white border-y border-gray-100 flex justify-center overflow-hidden min-h-[500px] w-[calc(100%+2rem)]">
                {isFacebook ? (
                  <div 
                    className="fb-page w-full" 
                    data-href={feedUrl} 
                    data-tabs="timeline" 
                    data-width="500" 
                    data-height="500" 
                    data-small-header="false" 
                    data-adapt-container-width="true" 
                    data-hide-cover="false" 
                    data-show-facepile="true"
                    style={{ width: '100%' }}
                  >
                    <blockquote cite={feedUrl} className="fb-xfbml-parse-ignore">
                      <a href={feedUrl}>CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</a>
                    </blockquote>
                  </div>
                ) : isInstagram ? (
                  <div className="w-full p-8 flex flex-col items-center justify-center text-center space-y-6">
                    <div className="w-20 h-20 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-[2rem] flex items-center justify-center text-white text-4xl shadow-xl">
                      <i className="fa-brands fa-instagram"></i>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-black text-lg uppercase tracking-tight">Suivez-nous sur Instagram</h4>
                      <p className="text-xs text-gray-500 font-medium px-8">Retrouvez toutes nos vidéos, réels et photos d'action directement sur notre compte officiel.</p>
                    </div>
                    <a 
                      href={feedUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-red-500 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
                    >
                      Ouvrir Instagram <i className="fa-solid fa-external-link text-[10px]"></i>
                    </a>
                  </div>
                ) : (
                  <div className="w-full p-8 flex items-center justify-center text-gray-400 italic text-xs">
                    Lien social non reconnu ou manquant.
                  </div>
                )}
              </div>
            </>
          );
        })()}
      </div>

      {/* MODAL D'ÉVÉNEMENT */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-[3rem] p-8 animate-fadeIn shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto no-scrollbar">
             <div className="flex justify-between items-start">
               <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                  <i className="fa-solid fa-bullhorn text-xl"></i>
               </div>
               <button onClick={() => setSelectedEvent(null)} className="p-2 text-gray-300 hover:text-gray-600"><i className="fa-solid fa-times text-xl"></i></button>
             </div>
             <div className="space-y-2">
                <span className="text-[9px] font-black text-[#E30613] uppercase tracking-[0.2em]">Événement CGT CHU</span>
                <h3 className="text-xl font-black text-gray-900 leading-tight uppercase tracking-tighter">{selectedEvent.title}</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">{new Date(selectedEvent.date.replace(/-/g, '/')).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
             </div>
             {selectedEvent.description && (
               <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <div className="text-xs font-medium text-gray-600 leading-relaxed whitespace-pre-wrap">
                    {linkify(selectedEvent.description)}
                  </div>
               </div>
             )}
             <div className="space-y-3 pt-2">
               {selectedEvent.url && (
                 <a href={selectedEvent.url} target="_blank" rel="noopener noreferrer" className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
                   En savoir plus <i className="fa-solid fa-external-link text-[8px]"></i>
                 </a>
               )}
               <button onClick={() => setSelectedEvent(null)} className="w-full bg-gray-100 text-gray-500 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">
                 Fermer
               </button>
             </div>
          </div>
        </div>
      )}

      {/* SECTION RÉSEAUX SOCIAUX (ICONES) */}
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 text-center">Nos réseaux en direct</h4>
        <div className="flex flex-wrap justify-center gap-6 mb-8 px-4">
          {socialLinks.map((social) => (
            <a 
              key={social.name} 
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`text-2xl text-gray-300 transition-all duration-300 transform hover:scale-125 ${social.color}`}
              title={social.name}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
        <div className="pt-6 border-t border-gray-50">
          <a 
            href={state.config.websiteUrl || "https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-gray-50 hover:bg-red-50 py-4 rounded-2xl transition-colors group"
          >
            <i className="fa-solid fa-globe text-[#E30613]"></i>
            <span className="text-xs font-black text-gray-700 group-hover:text-[#E30613] uppercase tracking-widest">{(state.config.websiteUrl || "site CGT Béthune").replace(/^https?:\/\//, '')}</span>
          </a>
        </div>
      </div>

      {/* NOS LOCAUX */}
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-map-location-dot"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Besoin de nous voir ?</h3>
        </div>
        
        <div className="pt-2">
          <Link 
            to="/locaux" 
            className="flex items-center justify-center gap-3 bg-red-50 hover:bg-[#E30613] py-6 rounded-3xl transition-all group border border-red-100 hover:shadow-lg active:scale-95"
          >
            <i className="fa-solid fa-map-marked-alt text-[#E30613] group-hover:text-white text-xl"></i>
            <span className="text-sm font-black text-gray-800 group-hover:text-white uppercase tracking-widest">Liste de nos locaux</span>
          </Link>
        </div>
      </div>

      {/* PHOTO DE CONCLUSION */}
      <div className="pt-2">
        <img 
          src={state.config.infosConclusionUrl || "https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"} 
          alt="La Lutte est belle" 
          className="w-full h-auto rounded-[3rem] shadow-lg border border-gray-100 object-cover"
        />
      </div>
    </div>
  );
};

export default News;
