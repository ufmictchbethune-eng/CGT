import React, { useState } from 'react';
import { SiteContent } from '../site';

const field = "w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-[#E30613]";
const lab = "block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 mt-4";

const SiteReport: React.FC<{ site: SiteContent }> = ({ site }) => {
  const [v, setV] = useState({ service: '', msg: '', nom: '', mail: '', tel: '' });
  const [sent, setSent] = useState(false);
  const ui = site.ui || {};
  const set = (k: string) => (e: React.ChangeEvent<any>) => setV({ ...v, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [`Service / lieu : ${v.service || '-'}`, '', v.msg, '', `Nom : ${v.nom || 'anonyme'}`, `E-mail : ${v.mail || '-'}`, `Téléphone : ${v.tel || '-'}`].join('\n');
    setSent(true);
    location.href = `mailto:${site.email}?subject=${encodeURIComponent('Signalement')}&body=${encodeURIComponent(body)}`;
  };
  return (
    <div className="animate-fadeIn">
      <h2 className="text-xl font-black text-gray-900 px-1 mb-3">{ui.reportPageTitle || 'Signalement'}</h2>
      <div className="bg-white border border-gray-100 shadow-sm rounded-[2rem] p-5">
        <b className="text-sm font-black text-gray-900">{ui.reportIntroTitle || 'Signaler une difficulté'}</b>
        <p className="text-xs font-medium text-gray-500 mt-1">{ui.reportIntroText || 'Décrivez la situation rencontrée. Seul le champ « Message » est obligatoire ; vous pouvez rester anonyme.'}</p>
      </div>
      <form onSubmit={submit}>
        <label className={lab}>Service / lieu</label>
        <input className={field} value={v.service} onChange={set('service')} placeholder="Ex. : service, bâtiment…" />
        <label className={lab}>Message *</label>
        <textarea className={field} rows={5} required value={v.msg} onChange={set('msg')} placeholder="Que s'est-il passé ?" />
        <label className={lab}>Nom (facultatif)</label>
        <input className={field} value={v.nom} onChange={set('nom')} autoComplete="name" />
        <label className={lab}>E-mail (facultatif)</label>
        <input className={field} type="email" value={v.mail} onChange={set('mail')} autoComplete="email" />
        <label className={lab}>Téléphone (facultatif)</label>
        <input className={field} type="tel" value={v.tel} onChange={set('tel')} autoComplete="tel" />
        <button type="submit" className="w-full mt-6 bg-[#E30613] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-transform">{ui.reportButton || 'Envoyer le signalement'}</button>
        <p className="text-[11px] font-medium text-gray-400 mt-3">L'envoi ouvre votre messagerie avec le message prérempli (destinataire : {site.email}). Pensez à y joindre vos photos ou vidéos.</p>
        {sent && <p className="text-[11px] font-black text-[#E30613] mt-2">Ouverture de votre messagerie…</p>}
      </form>
    </div>
  );
};
export default SiteReport;
