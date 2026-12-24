import React, { useState } from 'react';
import { SiteContent, getAttachments } from '../site';
import { AttachmentLink } from './AttachmentLink';

const SiteDocs: React.FC<{ site: SiteContent }> = ({ site }) => {
  const [cat, setCat] = useState('Tous');
  const [q, setQ] = useState('');
  const ui = site.ui || {};
  const list = (site.docs || []).filter(d => (cat === 'Tous' || d.cat === cat) && d.title.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-4 animate-fadeIn">
      <h2 className="text-xl font-black text-gray-900 px-1">{ui.docsPageTitle || 'Documents'}</h2>
      <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={ui.docsSearch || 'Rechercher un document…'} className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-[#E30613]" />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['Tous', ...(site.docCategories || [])].map(c => (
          <button key={c} onClick={() => setCat(c)} className={`shrink-0 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${c === cat ? 'bg-[#E30613] text-white border-[#E30613]' : 'bg-white text-gray-500 border-gray-200'}`}>{c}</button>
        ))}
      </div>
      {list.length === 0 && <div className="bg-white border border-gray-100 rounded-[2rem] p-6 text-xs font-medium text-gray-400 text-center">{ui.docsEmpty || 'Aucun document.'}</div>}
      {list.map((d, i) => (
        <div key={i} className="bg-white border border-gray-100 shadow-sm rounded-[2rem] p-5 space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#E30613] flex items-center justify-center text-[11px] font-black shrink-0">{d.type || 'DOC'}</div>
            <div className="flex-1 min-w-0"><b className="text-sm font-black text-gray-900 block leading-tight">{d.title}</b><span className="text-[11px] font-medium text-gray-400">{d.cat}</span></div>
          </div>
          {getAttachments(d).map(a => <AttachmentLink key={a.url} file={a} />)}
        </div>
      ))}
    </div>
  );
};
export default SiteDocs;
