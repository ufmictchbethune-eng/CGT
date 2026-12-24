import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppState } from '../types.ts';
import { DEFAULT_CONFIG } from '../constants.tsx';

const ContactPage: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const sites = (state.config.sites && state.config.sites.length > 0) ? state.config.sites : (DEFAULT_CONFIG.sites || []);

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Nos Locaux & Contacts</h2>
        <div className="w-10"></div>
      </div>
      
      {/* SUIS LA CGT */}
      {(state.config.facebookUrl || state.config.instagramUrl || state.config.tiktokUrl || state.config.whatsappUrl || state.config.youtubeUrl || state.config.websiteUrl) && (
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm text-center">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Suis la CGT {state.config.institutionName || 'CH Béthune/Beuvry'}</h4>
        <div className="flex flex-wrap justify-center gap-6 mb-8 px-4">
          {state.config.facebookUrl && <a href={state.config.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#1877F2] transition-all duration-300 transform hover:scale-125" title="Facebook"><i className="fa-brands fa-facebook"></i></a>}
          {state.config.instagramUrl && <a href={state.config.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#E4405F] transition-all duration-300 transform hover:scale-125" title="Instagram"><i className="fa-brands fa-instagram"></i></a>}
          {state.config.tiktokUrl && <a href={state.config.tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-black transition-all duration-300 transform hover:scale-125" title="TikTok"><i className="fa-brands fa-tiktok"></i></a>}
          {state.config.whatsappUrl && <a href={state.config.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#25D366] transition-all duration-300 transform hover:scale-125" title="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>}
          {state.config.youtubeUrl && <a href={state.config.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-[#FF0000] transition-all duration-300 transform hover:scale-125" title="YouTube"><i className="fa-brands fa-youtube"></i></a>}
        </div>
        {state.config.websiteUrl && (<div className="pt-6 border-t border-gray-50">
          <a href={state.config.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-gray-50 py-4 rounded-2xl group">
            <i className="fa-solid fa-globe text-[#E30613]"></i>
            <span className="text-xs font-black text-gray-700 group-hover:text-[#E30613] uppercase">{(state.config.websiteUrl).replace(/^https?:\/\//, '')}</span>
          </a>
        </div>)}
      </div>
      )}

      {/* ENVOYEZ-NOUS UNE INFO & SE SYNDIQUER */}
      <div className="grid grid-cols-1 gap-4">
        <a 
          href={`mailto:${state.config.contactEmail || 'cgt.chbethune@gmail.com'}`}
          className="bg-white border border-gray-100 p-6 rounded-[2.5rem] flex items-center justify-between group hover:border-gray-200 transition-colors shadow-sm active:scale-[0.98]"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-gray-100 transition-colors">
              <i className="fa-solid fa-bullhorn text-xl"></i>
            </div>
            <div>
              <h3 className="font-black text-gray-800 uppercase text-xs tracking-tight">Envoyez-nous une info...</h3>
              <p className="text-[10px] text-gray-400 font-bold mt-0.5">Partagez une information avec nous</p>
            </div>
          </div>
          <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-gray-400 transition-colors"></i>
        </a>

        {(state.config.enabledFeatures?.tool_adhesion ?? true) && (
          <Link to="/adhesion" className="bg-gradient-to-br from-[#E30613] to-red-700 p-6 rounded-[2.5rem] shadow-lg text-white relative overflow-hidden group active:scale-[0.98] transition-transform flex items-center justify-between">
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0">
                <i className="fa-solid fa-user-plus text-xl"></i>
              </div>
              <div>
                <h3 className="font-black uppercase text-xs tracking-tight">Se Syndiquer</h3>
                <p className="text-[10px] text-white/80 font-bold mt-0.5">Adhésion en ligne</p>
              </div>
            </div>
            <i className="fa-solid fa-chevron-right text-white/50 relative z-10 group-hover:text-white transition-colors"></i>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
          </Link>
        )}
      </div>

      {/* CONTACT GÉNÉRAL */}
      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white shadow-xl shadow-red-100 relative overflow-hidden group">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
             <i className="fa-solid fa-headset text-2xl"></i>
             <h3 className="font-black text-sm uppercase tracking-tight">Contact général</h3>
          </div>
          <div className="space-y-3">
            <a href={`tel:${(state.config.contactPhone || '03 21 64 43 03').replace(/[\s.]/g, '')}`} className="flex items-center gap-3 text-2xl font-black active:scale-95 transition-transform">
              <i className="fa-solid fa-phone-flip text-base"></i>
              {state.config.contactPhone || '03.21.64.43.03'}
            </a>
            <a href={`mailto:${state.config.contactEmail || 'cgt.chbethune@gmail.com'}`} className="flex items-center gap-3 text-xs font-bold active:scale-95 transition-transform truncate underline decoration-white/30">
              <i className="fa-solid fa-envelope text-base"></i>
              {state.config.contactEmail || 'cgt.chbethune@gmail.com'}
            </a>
          </div>
        </div>
        <i className="fa-solid fa-hospital absolute -right-6 -bottom-6 text-9xl opacity-10"></i>
      </div>

      <div className="space-y-4 px-1">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4 mb-2">Liste des locaux syndicaux</h3>
        
        {sites.map((site, idx) => (
          <div key={idx} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-red-50 text-[#E30613] rounded-xl flex items-center justify-center shrink-0">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-gray-900 text-xs uppercase leading-tight tracking-tight">{site.name}</h4>
                {site.location && (
                  <p className="text-[10px] text-[#E30613] font-bold italic">_ {site.location}</p>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-2 pt-2 border-t border-gray-50">
              <a href={`tel:${site.phone.replace(/\./g, '')}`} className="flex items-center gap-3 text-sm font-black text-gray-700 active:text-[#E30613]">
                <i className="fa-solid fa-phone text-[#E30613] text-xs"></i>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-[10px] font-bold text-gray-400 truncate active:text-[#E30613] underline decoration-gray-100">
                <i className="fa-solid fa-envelope text-[#E30613] text-xs"></i>
                {site.email}
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • RÉSEAU DE PROXIMITÉ 2026</p>
      </div>
    </div>
  );
};

export default ContactPage;
