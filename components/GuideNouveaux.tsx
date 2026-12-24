
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { AppState } from '../types.ts';
import type { SiteContent } from '../site.ts';

const GuideNouveaux: React.FC<{ state: AppState; site: SiteContent }> = ({ state, site }) => {
  const navigate = useNavigate();
  const ui = site.ui || {};

  return (
    <div className="space-y-6 animate-fadeIn pb-24 pt-2">
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4">Le temps de travail pour les nouveaux</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-black text-gray-900 leading-tight">Temps de travail, CA, RTT et CET</h1>
          <p className="text-xs font-bold text-[#E30613] uppercase tracking-widest">{state.config.institutionName || 'CH Béthune/Beuvry'} - Notions de base</p>
        </div>

        <div className="text-xs font-bold text-gray-600 leading-relaxed text-justify space-y-4">
          <p>
            {ui.workIntroText || 'Le passage aux 35 heures hebdomadaires en 2002 ne s’est pas mis en place avec un recrutement massif au sein du CH et c’est ce qu’a dénoncé la CGT à ce moment-là. Le résultat est là : ce passage aux 35 heures s’est traduit, dans de nombreux établissements, par une déréglementation du temps de travail, des réorganisations de service, une augmentation de la charge de travail pour le personnel, le recours aux heures supplémentaires…'}
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-8">
        
        <Section title="La durée du temps de travail" icon="fa-solid fa-clock">
          <p className="italic text-[10px] mb-2">(décret n° 2002-9 et 2002-8 du 4 janvier 2002)</p>
          <p>Elle est fixée à 35 heures par semaine. Cette durée est réduite pour les agents soumis à des sujétions spécifiques, par exemple le travail de nuit. Le décompte du temps de travail est réalisé sur la base d’une durée annuelle de 1 607 heures maximum, sans préjudice des heures supplémentaires susceptibles d’être effectuées.</p>
        </Section>

        <Section title="Les repos variables" icon="fa-solid fa-calendar-day">
          <p>Pour les agents travaillant au moins dix dimanches ou jours fériés par an, la durée annuelle de travail effectif est réduite à 1 582 heures, hors jours de congé supplémentaires (congé hors saison, jours de fractionnement, etc.).</p>
        </Section>

        <Section title="Le travail de nuit" icon="fa-solid fa-moon">
          <p>Il comprend, au minimum, la période comprise entre 21 heures et 6 heures, ou toute autre période de neuf heures consécutives entre 21 heures et 7 heures.</p>
          <p className="mt-2">Pour les agents travaillant exclusivement la nuit, et effectuant au moins 90 % de leur temps de travail de nuit, la durée annuelle de travail effectif est de 1 476 heures, hors jours de congé supplémentaires (congé hors saison, jour de fractionnement, etc.). Pour les agents alternant horaires de jour et horaire de nuit, la durée annuelle de travail effectif est réduite au prorata des périodes de travail de nuit effectuées.</p>
        </Section>

        <div className="bg-blue-50 p-6 rounded-[2.5rem] border border-blue-100 space-y-4">
           <div className="flex items-center gap-3">
              <i className="fa-solid fa-user-gear text-blue-600"></i>
              <h3 className="font-black text-xs text-blue-900 uppercase tracking-widest leading-none">C'est quoi le "travail effectif" ?</h3>
           </div>
           <div className="text-[11px] font-bold text-blue-800 space-y-3 leading-relaxed">
             <p>La durée du travail effectif s’entend comme le temps pendant lequel l’agent est à la disposition de son employeur et doit se conformer à ses directives, sans pouvoir vaquer librement à des occupations personnelles.</p>
             <p>Lorsque l’agent a obligation d’être joignable à tout moment, par tout moyen approprié, pendant le temps de pause et de restauration, les critères de définition du temps de travail effectif sont réunis.</p>
             <p className="bg-white/60 p-4 rounded-2xl border border-blue-200">
               Lorsque le port d’une tenue de travail est rendu obligatoire, les temps d’habillage et de déshabillage sont considérés légalement comme temps de travail effectif ; <span className="text-[#E30613] font-black underline">cette disposition n’est pas toujours respectée par les directions</span> en proposant de rajouter 18 min de "temps personnel" ce qui permet de passer l'amplitude journalière à 8h sans générer de RTT et passer à une semaine à 40h de travail réel... <span className="uppercase font-black">totalement dissimulé</span>.
             </p>
           </div>
        </div>

        <div className="bg-amber-50 p-8 rounded-[3rem] border border-amber-200 space-y-4">
           <div className="flex items-center gap-3">
              <i className="fa-solid fa-triangle-exclamation text-amber-600 text-xl"></i>
              <h3 className="font-black text-sm text-amber-900 uppercase tracking-widest">A savoir absolument</h3>
           </div>
           <div className="text-[11px] font-bold text-amber-800 space-y-4 leading-relaxed">
             <p>• La durée hebdomadaire de travail effective, heures supplémentaires comprises, ne peut excéder <strong className="underline">48 heures</strong> au cours d’une période de sept jours glissants. Sans heures supplémentaires, le temps de travail ne peut excéder <strong className="underline">44 heures</strong>. <span className="text-gray-900 font-black italic">Nous le voyons, de nombreux services dépassent les 44h glissées, si vous ne voulez pas changer d'organisation, la direction vous doit des heures supps pour les heures faites au delà des 44h.</span></p>
             <p>• La durée quotidienne de travail ne peut excéder <strong className="underline">neuf heures</strong> pour les équipes de jour, <strong className="underline">dix heures</strong> pour les équipes de nuit. Les contraintes de continuités du service permettent au chef d’établissement d’imposer une durée quotidienne de travail ne pouvant excéder <strong className="underline">douze heures</strong>.</p>
             <p>• Dans le cas de travail discontinu (coupures), l’amplitude ne peut être supérieure à <strong className="underline">10h30</strong>. Cette durée ne peut être fractionnée en plus de deux vacations d’une durée minimum de trois heures.</p>
             <p>• Repos quotidien : <strong className="underline">12 heures</strong> consécutives minimum. Par dérogation, il peut être fixé à 11h après accord majoritaire. <span className="text-[#E30613] font-black italic">Tant que la CGT est majoritaire aucun risque que l'on dégrade les conditions de travail !</span></p>
             <p>• Le nombre de jours de repos est fixé à <strong className="underline">quatre par quatorzaine</strong>, au moins deux d’entre eux devant être consécutifs, dont un dimanche.</p>
             <p>• Une pause de <strong className="underline">20 minutes</strong> est accordée dès que le temps de travail quotidien est supérieur à six heures consécutives.</p>
             <p className="bg-white/50 p-4 rounded-2xl italic">
               "Les OAT négatives résultent d’erreurs de l’encadrement... l’OAT ne peut pas être déficitaire, vous ne devez rien à la direction."
             </p>
             <p className="font-black text-amber-900 uppercase mt-4">
               Le temps de pause est 20 minutes (40 minutes en 12h) + le temps de restauration + 10min habillage. Souvent, les directions disent que nous n’avons que 30 minutes de pause… Ce n’est pas vrai…
             </p>
           </div>
        </div>

        <Section title="Cycles et horaires de travail" icon="fa-solid fa-arrows-spin">
          <p>La durée du cycle de travail se répète à l’identique d’un cycle à l’autre. Elle ne peut être inférieure à la semaine ni supérieure à douze semaines.</p>
          <p className="mt-2">Le tableau de service (planning) regroupant l’entièreté du cycle doit être affiché au moins <strong className="text-gray-900">quinze jours</strong> avant son application et doit être consultable en permanence par l’agent.</p>
          <p className="mt-2">Toute modification du planning doit être affichée et notifiée à l’agent <strong className="text-gray-900">quarante-huit heures</strong> minimum avant sa mise en vigueur, sauf contrainte impérative de fonctionnement du service. Un agent en formation est considéré en temps de travail effectif décompté pour la durée réellement effectuée.</p>
        </Section>

        <Section title="Les RTT" icon="fa-solid fa-clock-rotate-left">
          <p>{ui.workRttText || 'Au CH Béthune/Beuvry, les 15 RTT sont à la disposition des agents : 5 à disposition de l’encadrement et 10 à la convenance de l’agent dans l’année. Les RTT ne sont pas dans le cycle de travail depuis l’accord local de 2002. De plus, ils peuvent être placés sur un CET. Les services en 12h ne peuvent pas générer de RTT.'}</p>
          <p className="mt-2 font-black text-[#E30613]">{ui.workRttAbsenceText || 'Il faut 14 jours d’absence pour perdre 1 RTT.'}</p>
        </Section>

        <Section title="Les congés annuels" icon="fa-solid fa-umbrella-beach">
          <p>Pour une année de service accompli du 1er janvier au 31 décembre, un agent à temps plein bénéficie de <strong className="text-gray-900">vingt-cinq jours ouvrés</strong> de congé annuel.</p>
          <p className="mt-2">Vous pouvez planifier vos CA pour toute l’année, il n’y a pas d’obligation de les poser par semestres ou trimestres.</p>
          <p className="mt-2">Les agents autorisés à travailler à temps partiel ont droit aux congés auxquels peuvent prétendre les agents accomplissant un service à temps plein, rémunérés selon la quotité autorisée.</p>
          <p className="mt-2">L’agent qui n’a pas exercé ses fonctions pendant la totalité de la période a droit à un congé annuel de deux jours ouvrés par mois ou fraction de mois supérieure à quinze jours écoulés depuis l’entrée en fonction.</p>
        </Section>

        <Section title="CA supplémentaires" icon="fa-solid fa-plus-circle">
          <ul className="list-disc pl-4 space-y-2">
            <li>Un jour supplémentaire si l’agent fractionne ses CA en au moins trois périodes d’au moins cinq jours ouvrés.</li>
            <li>Un jour de « congé hors saison» si 3 à 5 jours pris entre le 1er novembre au 30 avril, et deux jours si au moins 6 jours.</li>
            <li>Les agents effectuant au moins vingt dimanches ou jours fériés par an bénéficient de deux jours de repos compensateurs.</li>
            <li>Le tableau prévisionnel doit être mis à disposition au plus tard le <strong className="text-gray-900">31 mars</strong>.</li>
            <li>Le chef d’établissement doit permettre à chaque agent de bénéficier de <strong className="text-gray-900 underline">trois semaines consécutives</strong> durant la période estivale.</li>
            <li className="font-black">Aucun CA ne doit être posé on les RH : une semaine de congés = 5 CA + 2 RH.</li>
          </ul>
        </Section>

        <Section title="Le CET (compte épargne temps)" icon="fa-solid fa-vault">
          <p>Le CET ne peut être ouvert qu’à la demande écrite de l’agent titulaire ou contractuel d’au moins depuis un an. Les stagiaires ne peuvent donc pas avoir de CET. Le CHU impose de plus en plus, de façons illégales, l’ouverture d’un CET... L’administration ne peut y verser des jours automatiquement.</p>
          <p className="mt-2 font-bold">Capacité du CET :</p>
          <p>Un CET peut comporter au maximum <strong className="text-gray-900">60 jours</strong> (en 7heures). Lorsqu’un CET compte 15 jours épargnés, il est possible d’y ajouter 10 jours maximum par an. Chaque année, vous devez être informés du nombre de jours placés sur le CET.</p>
          <p className="mt-2">Les jours peuvent être utilisés sous forme de congé. Les refus de pose doivent être passés en CAPL. Cas de droit sans refus possible : fin de congé maternité, parental, proche aidant ou solidarité familiale.</p>
          
          <div className="mt-4 p-4 bg-gray-50 rounded-2xl space-y-2">
            <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Indemnisation (plus de 15 jours) :</p>
            <div className="flex justify-between items-center"><span className="font-bold">Catégorie C</span><span className="font-black text-gray-900">75 € / j</span></div>
            <div className="flex justify-between items-center"><span className="font-bold">Catégorie B</span><span className="font-black text-gray-900">90 € / j</span></div>
            <div className="flex justify-between items-center"><span className="font-bold">Catégorie A</span><span className="font-black text-gray-900">135 € / j</span></div>
          </div>
          
          <p className="mt-4 italic">L’agent doit formuler son choix (indemnisation, retraite ou maintien) avant le <strong className="text-gray-900 underline">1er avril</strong> de l’année suivante (N+1).</p>
        </Section>
      </div>

      {(state.config.enabledFeatures?.tract_conges ?? true) && (
        <div className="bg-red-50 p-10 rounded-[4rem] border-2 border-[#E30613] text-center space-y-6">
          <h4 className="text-[11px] font-black text-[#E30613] uppercase tracking-widest">Tract complet à télécharger</h4>
          <a 
            href="https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E30613] text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all"
          >
            <i className="fa-solid fa-file-pdf text-xl"></i> Télécharger le PDF
          </a>
        </div>
      )}

      <div className="text-center py-8">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • GUIDE TEMPS DE TRAVAIL 2026</p>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string, icon: string, children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="space-y-3">
    <div className="flex items-center gap-3 border-b border-gray-50 pb-2">
      <i className={`${icon} text-[#E30613] text-sm`}></i>
      <h3 className="font-black text-xs uppercase text-gray-800 tracking-widest leading-tight">{title}</h3>
    </div>
    <div className="text-[11px] font-medium text-gray-600 leading-relaxed pl-7 text-justify">
      {children}
    </div>
  </div>
);

export default GuideNouveaux;
