import { useEffect, useState } from 'react';
import { readAdminDraft } from './src/adminDraft';

export interface SiteAttachment { name: string; url: string }

export function getAttachments(item: { attachments?: SiteAttachment[]; pdf?: string; url?: string }): SiteAttachment[] {
  const result = [...(item.attachments || [])].filter(a => a && a.url);
  const legacy = item.pdf || item.url;
  if (legacy && !result.some(a => a.url === legacy)) {
    result.push({ name: legacy.split('/').pop()?.split('?')[0] || 'Fichier joint', url: legacy });
  }
  return result;
}

export interface SiteContent {
  name: string; phone: string; email: string; website: string; privacyUrl: string; address: string;
  hours: string[][];
  alerts: { title: string; text: string }[];
  events: { date: string; title: string; time?: string; place?: string }[];
  newsCategories: string[];
  news: { id: string | number; cat: string; title: string; date: string; body: string; pdf?: string; attachments?: SiteAttachment[] }[];
  docCategories: string[];
  docs: { title: string; cat: string; type: string; url?: string; attachments?: SiteAttachment[] }[];
  ui: Record<string, string>;
}

/* Valeurs de secours ; le contenu réel est dans content.json (modifiable via admin.html). */
export const DEFAULT_SITE: SiteContent = {
  name: 'CGT du CH Béthune/Beuvry', phone: '03 21 64 43 03', email: 'cgt.chbethune@gmail.com',
  website: '', privacyUrl: '', address: '', hours: [], alerts: [], events: [],
  newsCategories: ['Local', 'Fédération', 'Droits'], news: [],
  docCategories: ['Tracts', 'Guides', 'Droits', 'Autres'], docs: [],
  ui: {
    appSubtitle: 'Infos syndicales & Planning+',
    navHome: 'Accueil', navNews: 'Actus', navDocs: 'Documents', navReport: 'Signaler', navPlanning: 'Planning', navTools: 'Outils',
    homeQuickTitle: 'Accès rapides', homeAgendaTitle: 'Agenda du syndicat', homeFeaturedTitle: 'À la une',
    tileNewsTitle: 'Actualités', tileNewsSub: 'Dernières infos', tileDocsTitle: 'Documents', tileDocsSub: 'Tracts, guides, droits',
    tileReportTitle: 'Signalement', tileReportSub: 'Transmettre une situation', tileContactTitle: 'Contact', tileContactSub: 'Coordonnées de la CGT',
    tilePlanningTitle: 'Mon planning', tilePlanningSub: 'Horaires, congés, RTT', tileCountersTitle: 'Compteurs', tileCountersSub: 'Heures, CA, RTT, OAT',
    tileToolsTitle: 'Outils+', tileToolsSub: 'Simulateurs, droits, courriers', tileTrainingTitle: 'Formations', tileTrainingSub: 'Se former avec la CGT',
    tileAdhesionTitle: 'Adhésion', tileAdhesionSub: 'Rejoindre la CGT',
    workIntroText: 'Le passage aux 35 heures hebdomadaires en 2002 ne s’est pas mis en place avec un recrutement massif au sein du CH et c’est ce qu’a dénoncé la CGT à ce moment-là. Le résultat est là : ce passage aux 35 heures s’est traduit, dans de nombreux établissements, par une déréglementation du temps de travail, des réorganisations de service, une augmentation de la charge de travail pour le personnel, le recours aux heures supplémentaires…',
    workRttText: 'Au CH Béthune/Beuvry, les 15 RTT sont à la disposition des agents : 5 à disposition de l’encadrement et 10 à la convenance de l’agent dans l’année. Les RTT ne sont pas dans le cycle de travail depuis l’accord local de 2002. De plus, ils peuvent être placés sur un CET. Les services en 12h ne peuvent pas générer de RTT.',
    workRttAbsenceText: 'Il faut 14 jours d’absence pour perdre 1 RTT.',
    newsPageTitle: 'Actualités', newsEmpty: 'Aucune actualité.', newsPdfButton: 'Ouvrir le document PDF',
    docsPageTitle: 'Documents', docsSearch: 'Rechercher un document…', docsEmpty: 'Aucun document.',
    contactPageTitle: 'Contact', phoneLabel: 'Téléphone', emailLabel: 'E-mail',
    reportPageTitle: 'Signalement', reportIntroTitle: 'Signaler une difficulté',
    reportIntroText: 'Décrivez la situation rencontrée. Seul le champ « Message » est obligatoire ; vous pouvez rester anonyme.',
    reportButton: 'Envoyer le signalement',
  },
};

export function useSiteContent(): SiteContent {
  const [site, setSite] = useState<SiteContent>(DEFAULT_SITE);
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4000);
    readAdminDraft()
      .then(draft => draft?.data || fetch('./content.json', { cache: 'no-store', signal: ctrl.signal }).then(r => r.ok ? r.json() : null))
      .then(d => { if (d) setSite(prev => ({ ...prev, ...d })); })
      .catch(() => {})
      .finally(() => clearTimeout(t));
    return () => { clearTimeout(t); ctrl.abort(); };
  }, []);
  return site;
}

export const fmtDate = (d: string) =>
  new Date(d + (d.length <= 10 ? 'T12:00:00' : '')).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
