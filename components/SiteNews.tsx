import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SiteContent, fmtDate, getAttachments } from '../site';
import { AttachmentLink } from './AttachmentLink';

const SiteNews: React.FC<{ site: SiteContent }> = ({ site }) => {
  const [cat, setCat] = useState('Tous');
  const [params, setParams] = useSearchParams();
  const openId = params.get('id');
  const ui = site.ui || {};
  const list = (site.news || []).filter(n => cat === 'Tous' || n.cat === cat).sort((a, b) => b.date.localeCompare(a.date));
  const item = openId ? (site.news || []).find(n => String(n.id) === openId) : null;
  return (
    <div className="space-y-4 animate-fadeIn">
      <h2 className="text-xl font-black text-gray-900 px-1">{ui.newsPageTitle || 'Actualités'}</h2>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['Tous', ...(site.newsCategories || [])].map(c => (
          <button key={c} onClick={() => setCat(c)} className={`shrink-0 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${c === cat ? 'bg-[#E30613] text-white border-[#E30613]' : 'bg-white text-gray-500 border-gray-200'}`}>{c}</button>
        ))}
      </div>
      {list.length === 0 && <div className="bg-white border border-gray-100 rounded-[2rem] p-6 text-xs font-medium text-gray-400 text-center">{ui.newsEmpty || 'Aucune actualité.'}</div>}
      {list.map(n => (
        <button key={n.id} onClick={() => setParams({ id: String(n.id) })} className="w-full text-left bg-white border border-gray-100 shadow-sm rounded-[2rem] p-5 active:scale-[0.98] transition-transform">
          <span className="inline-block bg-red-50 text-[#E30613] rounded-full px-3 py-0.5 text-[10px] font-black uppercase">{n.cat}</span>
          <h3 className="text-sm font-black text-gray-900 mt-2 leading-tight">{n.title}</h3>
          <span className="text-[11px] font-medium text-gray-400">{fmtDate(n.date)}{getAttachments(n).length ? ' · Pièces jointes' : ''}</span>
        </button>
      ))}
      {item && (
        <div className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4" onClick={() => setParams({})}>
          <div className="bg-white w-full max-w-md max-h-[85vh] overflow-y-auto rounded-[2.5rem] p-7 space-y-3 animate-slideUp" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start gap-3">
              <span className="inline-block bg-red-50 text-[#E30613] rounded-full px-3 py-0.5 text-[10px] font-black uppercase">{item.cat}</span>
              <button onClick={() => setParams({})} aria-label="Fermer" className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 font-black">✕</button>
            </div>
            <h3 className="text-lg font-black text-gray-900 leading-tight">{item.title}</h3>
            <span className="text-[11px] font-medium text-gray-400 block">{fmtDate(item.date)}</span>
            <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{item.body}</p>
            {getAttachments(item).length > 0 && <div className="space-y-2">
              <p className="text-xs font-black text-gray-600">Pièces jointes</p>
              {getAttachments(item).map(a => <AttachmentLink key={a.url} file={a} />)}
            </div>}
          </div>
        </div>
      )}
    </div>
  );
};
export default SiteNews;
