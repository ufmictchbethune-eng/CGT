import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppState } from '../types';
import { SiteContent, fmtDate, getAttachments } from '../site';

const Tile: React.FC<{ to: string; icon: string; title: string; sub: string; wide?: boolean }> = ({ to, icon, title, sub, wide }) => (
  <Link to={to} className={`bg-white border border-gray-100 shadow-sm rounded-[2rem] p-5 flex flex-col gap-1.5 active:scale-95 transition-transform ${wide ? 'col-span-2' : ''}`}>
    <i className={`${icon} text-2xl text-[#E30613] mb-1`}></i>
    <b className="text-sm font-black text-gray-900 leading-tight">{title}</b>
    <span className="text-[11px] font-medium text-gray-400 leading-snug">{sub}</span>
  </Link>
);

const InstallBanner: React.FC = () => {
  const [ev, setEv] = useState<any>(null);
  const [hidden, setHidden] = useState(() => { try { return localStorage.getItem('installNo') === '1'; } catch { return false; } });
  const standalone = (navigator as any).standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  useEffect(() => {
    const h = (e: Event) => { e.preventDefault(); setEv(e); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);
  if (standalone || hidden || !/^https?:/.test(location.protocol) || (!ios && !ev)) return null;
  const close = () => { setHidden(true); try { localStorage.setItem('installNo', '1'); } catch {} };
  return (
    <div className="bg-white border border-red-100 rounded-[2rem] p-5 shadow-sm space-y-3">
      <b className="text-sm font-black text-gray-900"><i className="fa-solid fa-mobile-screen mr-2 text-[#E30613]"></i>Installer l'application</b>
      {ios ? (
        <ol className="list-decimal pl-5 text-xs font-medium text-gray-600 space-y-1">
          <li>Touchez <b>Partager</b> (carré avec une flèche) dans Safari</li>
          <li>Choisissez <b>« Sur l'écran d'accueil »</b></li>
          <li>Touchez <b>Ajouter</b></li>
        </ol>
      ) : <p className="text-xs font-medium text-gray-600">Ajoutez l'application sur votre écran d'accueil pour y accéder en un geste.</p>}
      <div className="flex gap-2">
        {ev && <button onClick={async () => { ev.prompt(); await ev.userChoice; close(); }} className="flex-1 bg-[#E30613] text-white py-3 rounded-2xl font-black text-xs uppercase tracking-widest">Installer</button>}
        <button onClick={close} className="flex-1 bg-gray-50 text-gray-400 py-3 rounded-2xl font-black text-xs uppercase tracking-widest">Plus tard</button>
      </div>
    </div>
  );
};

const SiteHome: React.FC<{ state: AppState; site: SiteContent }> = ({ state, site }) => {
  const today = new Date().toISOString().slice(0, 10);
  const events = (site.events || []).filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const top = (site.news || []).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);
  const f = state.config.enabledFeatures || {};
  const ui = site.ui || {};
  const tiles = [
    { id: 'news', to: '/actus', icon: 'fa-regular fa-newspaper', title: ui.tileNewsTitle || 'Actualités', sub: ui.tileNewsSub || 'Dernières infos' },
    { id: 'docs', to: '/docs', icon: 'fa-regular fa-file-lines', title: ui.tileDocsTitle || 'Documents', sub: ui.tileDocsSub || 'Tracts, guides, droits' },
    { id: 'report', to: '/signaler', icon: 'fa-solid fa-bullhorn', title: ui.tileReportTitle || 'Signalement', sub: ui.tileReportSub || 'Transmettre une situation' },
    { id: 'contact', to: '/contact-cgt', icon: 'fa-solid fa-phone', title: ui.tileContactTitle || 'Contact', sub: ui.tileContactSub || 'Coordonnées de la CGT' },
    { id: 'planning', to: '/planning', icon: 'fa-regular fa-calendar-check', title: ui.tilePlanningTitle || 'Mon planning', sub: ui.tilePlanningSub || 'Horaires, congés, RTT' },
    { id: 'counters', to: '/dashboard', icon: 'fa-solid fa-chart-line', title: ui.tileCountersTitle || 'Compteurs', sub: ui.tileCountersSub || 'Heures, CA, RTT, OAT' },
    { id: 'tools', to: '/outils', icon: 'fa-solid fa-screwdriver-wrench', title: ui.tileToolsTitle || 'Outils+', sub: ui.tileToolsSub || 'Simulateurs, droits, courriers' },
    (f.tab_formations ?? true)
      ? { id: 'training', to: '/formations', icon: 'fa-solid fa-lightbulb', title: ui.tileTrainingTitle || 'Formations', sub: ui.tileTrainingSub || 'Se former avec la CGT' }
      : { id: 'training', to: '/settings', icon: 'fa-solid fa-sliders', title: 'Réglages', sub: 'Profil et préférences' },
    ...((f.tool_adhesion ?? true) ? [{ id: 'adhesion', to: '/adhesion', icon: 'fa-solid fa-handshake-angle', title: ui.tileAdhesionTitle || 'Adhésion', sub: ui.tileAdhesionSub || 'Rejoindre la CGT', wide: true }] : [])
  ];
  const order = String(ui.homeTileOrder || '').split(',').map(x => x.trim());
  const hidden = String(ui.hiddenHomeTiles || '').split(',');
  const orderedTiles = [...new Set([...order, ...tiles.map(t => t.id)])]
    .map(id => tiles.find(t => t.id === id)).filter((t): t is typeof tiles[number] => !!t && !hidden.includes(t.id));
  return (
    <div className="space-y-6 animate-fadeIn">
      <InstallBanner />
      {(site.alerts || []).map((a, i) => (
        <div key={i} className="bg-amber-50 border border-amber-300 rounded-[2rem] p-5">
          <b className="text-sm font-black text-amber-900">⚠️ {a.title}</b>
          <p className="text-xs font-medium text-amber-900/80 mt-1 whitespace-pre-line">{a.text}</p>
        </div>
      ))}
      <div>
        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3 px-1">{ui.homeQuickTitle || 'Accès rapides'}</h2>
        <div className="grid grid-cols-2 gap-3">
          {orderedTiles.map(t => <Tile key={t.id} {...t} />)}
        </div>
      </div>
      {events.length > 0 && (
        <div>
          <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3 px-1">{ui.homeAgendaTitle || 'Agenda du syndicat'}</h2>
          <div className="space-y-2">
            {events.map((e, i) => {
              const d = new Date(e.date + 'T12:00:00');
              return (
                <div key={i} className="bg-white border border-gray-100 shadow-sm rounded-[2rem] p-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E30613] flex flex-col items-center justify-center shrink-0 leading-none">
                    <span className="text-xl font-black">{d.getDate()}</span>
                    <span className="text-[9px] font-black uppercase">{d.toLocaleDateString('fr-FR', { month: 'short' })}</span>
                  </div>
                  <div className="min-w-0">
                    <b className="text-sm font-black text-gray-900 block leading-tight">{e.title}</b>
                    <span className="text-[11px] font-medium text-gray-400">{[e.time, e.place].filter(Boolean).join(' · ')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {top.length > 0 && (
        <div>
          <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3 px-1">{ui.homeFeaturedTitle || 'À la une'}</h2>
          <div className="space-y-2">
            {top.map(n => (
              <Link key={n.id} to={`/actus?id=${n.id}`} className="block bg-white border border-gray-100 shadow-sm rounded-[2rem] p-5 active:scale-[0.98] transition-transform">
                <span className="inline-block bg-red-50 text-[#E30613] rounded-full px-3 py-0.5 text-[10px] font-black uppercase">{n.cat}</span>
                <h3 className="text-sm font-black text-gray-900 mt-2 leading-tight">{n.title}</h3>
                <span className="text-[11px] font-medium text-gray-400">{fmtDate(n.date)}{getAttachments(n).length ? ' · Pièces jointes' : ''}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-[#E30613]">
        <a className="underline" href="./installer.html">Installer l’application sur mon appareil</a>
        <a className="underline" href="./admin.html">Administration</a>
        <a className="underline" href="./guide.html">Guide de travail</a>
      </div>
    </div>
  );
};
export default SiteHome;
