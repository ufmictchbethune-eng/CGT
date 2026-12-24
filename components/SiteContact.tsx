import React from 'react';
import { SiteContent } from '../site';

const Btn: React.FC<{ href: string; icon: string; label: string; primary?: boolean; ext?: boolean }> = ({ href, icon, label, primary, ext }) => (
  <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-transform ${primary ? 'bg-[#E30613] text-white shadow-lg' : 'bg-white border border-gray-200 text-[#E30613]'}`}>
    <i className={icon}></i>{label}
  </a>
);

const SiteContact: React.FC<{ site: SiteContent }> = ({ site }) => {
  const ui = site.ui || {};
  return (
  <div className="space-y-4 animate-fadeIn">
    <h2 className="text-xl font-black text-gray-900 px-1">{ui.contactPageTitle || 'Contact'}</h2>
    <div className="bg-white border border-gray-100 shadow-sm rounded-[2rem] p-6 space-y-3">
      <b className="text-sm font-black text-gray-900 block">{site.name}</b>
      <div className="flex justify-between gap-4 text-xs border-b border-gray-50 pb-3"><span className="font-medium text-gray-500">📞 {ui.phoneLabel || 'Téléphone'}</span><b className="font-black">{site.phone}</b></div>
      <div className="flex justify-between gap-4 text-xs border-b border-gray-50 pb-3"><span className="font-medium text-gray-500">✉️ {ui.emailLabel || 'E-mail'}</span><b className="font-black break-all text-right">{site.email}</b></div>
      {site.address && <div className="text-xs font-medium text-gray-700 whitespace-pre-line">{site.address}</div>}
      {(site.hours || []).map((h, i) => <div key={i} className="flex justify-between gap-4 text-xs"><span className="font-medium text-gray-500">{h[0]}</span><b className="font-black">{h[1]}</b></div>)}
    </div>
    <Btn primary href={'tel:' + site.phone.replace(/\s/g, '')} icon="fa-solid fa-phone" label="Appeler" />
    <Btn href={'mailto:' + site.email} icon="fa-regular fa-envelope" label="Écrire un e-mail" />
    {site.website && <Btn ext href={site.website} icon="fa-solid fa-globe" label="Site web" />}
    {site.privacyUrl && <div className="bg-white border border-gray-100 rounded-[2rem] p-5 text-center"><a href={site.privacyUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-black text-[#E30613] underline">Politique de confidentialité</a></div>}
  </div>
  );
};
export default SiteContact;
