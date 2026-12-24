import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

const MesDroitsResume: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'intro' | 'temps_travail' | 'conges' | 'salaire' | 'maladie' | 'autres'>('intro');

  // Helper to render quick action buttons to other tools in the app
  const renderLinkButton = (path: string, label: string, icon: string, colorClass: string = 'bg-red-600 hover:bg-red-700') => (
    <button
      onClick={() => navigate(path)}
      className={`${colorClass} text-white px-4 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-md flex items-center gap-1.5 shrink-0`}
    >
      <i className={`fa-solid ${icon}`}></i>
      {label}
    </button>
  );

  return (
    <div className="space-y-8 animate-fadeIn pb-24 pt-2">
      {/* HEADER */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          aria-label="Retour"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="text-center flex-1">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-[0.25em] block mb-0.5">Guide Pratique CGT CHU</span>
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest italic leading-tight">Mes Droits En Résumé</h2>
        </div>
        <div className="w-10"></div>
      </div>

      {/* HERO INTRODUCTION CARD */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-8 rounded-[3.5rem] shadow-xl space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-book-open animate-pulse"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">S'informer et se défendre</span>
            <h1 className="text-lg font-black leading-none uppercase tracking-tighter">Mes Droits avec la CGT du CHU</h1>
          </div>
        </div>
        <p className="text-[11px] leading-relaxed text-red-50 text-justify font-bold">
          Temps de travail, congés annuels, salaires, conditions de travail, contrats, arrêts maladie et accidents professionnels. Ce condensé interactif résume vos droits essentiels décrits dans notre livret syndical, enrichi de raccourcis interactifs vers les outils et simulateurs de l’application.
        </p>
      </div>

      {/* HORIZONTAL TAB SELECTOR */}
      <div className="flex overflow-x-auto gap-2 pb-2 -mx-4 px-4 scrollbar-none">
        {[
          { id: 'intro', label: 'La CGT & Lutte', icon: 'fa-users' },
          { id: 'temps_travail', label: 'Temps de travail', icon: 'fa-clock' },
          { id: 'conges', label: 'Congés & Fériés', icon: 'fa-calendar-days' },
          { id: 'salaire', label: 'Salaire & Contrats', icon: 'fa-wallet' },
          { id: 'maladie', label: 'Maladies & AT', icon: 'fa-hand-holding-medical' },
          { id: 'autres', label: 'Autres Droits', icon: 'fa-circle-info' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-3 px-4 rounded-2xl border flex items-center gap-2 font-black uppercase text-[9px] tracking-wider shrink-0 transition-all active:scale-95 ${
              activeTab === tab.id
                ? 'bg-gray-950 text-white border-gray-950 shadow-md'
                : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'
            }`}
          >
            <i className={`fa-solid ${tab.icon}`}></i>
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="space-y-6">
        
        {/* TAB 1: INTRO & CGT */}
        {activeTab === 'intro' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Qui sommes-nous ?</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">La CGT : Le syndicat de lutte du CHU</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-black text-[10px] text-gray-800 uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    La CGT, qu'est-ce que c'est ?
                  </h4>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                    Plus d'un siècle de luttes syndicales pour défendre vos droits et améliorer vos conditions de vie. Grâce à la mobilisation collective, nous avons obtenu la semaine à 35h, les congés payés, les RTT, la Sécurité sociale et l'amélioration de la sécurité au travail.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-black text-[10px] text-gray-800 uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    Notre mandat : défendre vos droits
                  </h4>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                    La CGT est là pour faire entendre la voix de tous et toutes au quotidien. En participant à ses actions et en vous syndiquant, vous renforcez le rapport de force face à la direction. La force des hospitaliers, c'est le collectif de lutte !
                  </p>
                </div>
              </div>

              <div className="bg-red-50/50 border border-red-100/50 p-6 rounded-2xl space-y-2">
                <h4 className="font-black text-[10px] text-red-800 uppercase flex items-center gap-1.5">
                  <i className="fa-solid fa-landmark"></i>
                  La Sécurité Sociale : Une conquête syndicale
                </h4>
                <p className="text-[10px] text-red-900/80 font-bold leading-relaxed text-justify">
                  Élaborée à la sortie de la Seconde Guerre mondiale par le Conseil National de la Résistance (CNR), la Sécurité sociale a été mise en place sous l'impulsion du ministre communiste et ancien dirigeant de la CGT, <strong>Ambroise Croizat</strong>. C'est le principe de la cotisation sociale qui finance nos hôpitaux publics.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Nos moyens d'action</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Faire entendre la voix des hospitaliers</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">La grève comme rapport de force</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                      Quand tous les autres moyens de pression ont échoué, la grève permet d'instaurer le rapport de force nécessaire.
                    </p>
                  </div>
                  {renderLinkButton('/declare-greviste', 'Déclarer grève', 'fa-bullhorn')}
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Expertise Management Pathogène</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                      Soutien et recours face au management toxique, pressions professionnelles ou souffrance au travail.
                    </p>
                  </div>
                  {renderLinkButton('/management-pathogene', 'Voir l’outil', 'fa-shield-halved', 'bg-purple-600 hover:bg-purple-700')}
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Rejoindre la CGT du CHU</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                      Adhérer à la CGT permet de préserver vos acquis sociaux et de s'organiser collectivement.
                    </p>
                  </div>
                  {renderLinkButton('/adhesion', 'Adhérer en ligne', 'fa-right-to-bracket', 'bg-emerald-600 hover:bg-emerald-700')}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TEMPS DE TRAVAIL */}
        {activeTab === 'temps_travail' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Durées Légales</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le Temps de Travail au CHU</h3>
              </div>

              {/* Annual limits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-red-50/30 p-4 rounded-2xl border border-red-100/50">
                  <span className="text-xl font-black text-red-600 block">1607 h</span>
                  <span className="text-[10px] font-black text-gray-800 uppercase block">Durée annuelle maximale</span>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed mt-1">
                    Maximum d'heures par an de base pour les agents à temps plein (hors heures supplémentaires).
                  </p>
                </div>

                <div className="bg-orange-50/30 p-4 rounded-2xl border border-orange-100/50">
                  <span className="text-xl font-black text-orange-600 block">1561 h / 1547 h</span>
                  <span className="text-[10px] font-black text-gray-800 uppercase block">Réduction Dimanches & Fériés</span>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed mt-1">
                    1561h si vous travaillez au moins 10 dimanches/fériés par an. 1547h si vous en travaillez au moins 19.
                  </p>
                </div>

                <div className="bg-purple-50/30 p-4 rounded-2xl border border-purple-100/50">
                  <span className="text-xl font-black text-purple-600 block">1449 h</span>
                  <span className="text-[10px] font-black text-gray-800 uppercase block">Agents de Nuit</span>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed mt-1">
                    Durée de travail annuelle maximale fixée à 1449h pour les agents travaillant à 100% de nuit.
                  </p>
                </div>

                <div className="bg-blue-50/30 p-4 rounded-2xl border border-blue-100/50">
                  <span className="text-xl font-black text-blue-600 block">19 RTT</span>
                  <span className="text-[10px] font-black text-gray-800 uppercase block">Génération de RTT</span>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed mt-1">
                    Pour un rythme en 7h42, vous générez 19 RTT par an, dont 7 sont à planifier selon le même principe que les CA.
                  </p>
                </div>
              </div>

              {/* Weekly and daily limits list */}
              <div className="space-y-3.5 pt-2">
                <h4 className="font-black text-[10px] uppercase text-gray-800 tracking-wider">Limites quotidiennes & hebdomadaires</h4>
                
                <div className="divide-y divide-gray-100 text-[10px] font-bold text-gray-600">
                  <div className="py-2.5 flex justify-between gap-4">
                    <span>Durée maximale par semaine (glissante)</span>
                    <span className="text-gray-900 font-black shrink-0">44h (48h avec Heures Supp)</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span>Repos minimum par quinzaine</span>
                    <span className="text-gray-900 font-black shrink-0">4 RH (dont 2 consécutifs et 1 dimanche)</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span>Repos minimum journalier</span>
                    <span className="text-gray-900 font-black shrink-0">12h consécutives (Soir/matin d'affilée illégaux)</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span>Heures de nuit payées / majorées</span>
                    <span className="text-gray-900 font-black shrink-0">Période de 21h00 à 06h00</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span>Délai légal de communication des plannings</span>
                    <span className="text-gray-900 font-black shrink-0">15 jours avant application</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CRITICAL WARNINGS CARD */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Illégalités courantes</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">OAT négative et Abus de planning</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100/50 space-y-2">
                  <h4 className="font-black text-[10px] text-red-800 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-xmark"></i>
                    L'OAT négative est STRICTEMENT illégale
                  </h4>
                  <p className="text-[10px] text-red-900/80 font-bold leading-relaxed text-justify">
                    L'OAT négative n'existe pas réglementairement, c'est une <strong>erreur d'encadrement</strong> dans l'élaboration des plannings. Au 31 décembre, votre OAT doit être soldée. Il est formellement illégal de vous obliger à rattraper des heures négatives sur l'année suivante, ou d'utiliser vos congés annuels pour combler ce déficit.
                  </p>
                </div>

                <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100/50 space-y-2">
                  <h4 className="font-black text-[10px] text-orange-800 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-piggy-bank"></i>
                    Compte Épargne Temps (CET)
                  </h4>
                  <p className="text-[10px] text-orange-900/80 font-bold leading-relaxed text-justify">
                    Un CET ne peut être ouvert <strong>qu'à votre propre demande exclusive</strong>. Personne ne peut vous l'imposer. Vous pouvez y déposer vos jours de CA, de RTT restants et des heures supplémentaires non récupérées (cf. note de service n°629 de 2024).
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                {renderLinkButton('/', 'Aller au Planning', 'fa-calendar')}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONGES */}
        {activeTab === 'conges' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Réglementation</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Les Congés Annuels (CA)</h3>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-gray-100 p-4 rounded-2xl space-y-1">
                    <span className="text-lg font-black text-red-600 block">25 CA d'office</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                      Attribués d'office par an sur la base des jours ouvrés (du lundi au vendredi). Pour poser une semaine complète de vacances, seuls 5 CA doivent être prélevés.
                    </p>
                  </div>

                  <div className="border border-gray-100 p-4 rounded-2xl space-y-1">
                    <span className="text-lg font-black text-purple-600 block">Jusqu'à +3 CA hors-saison</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                      Générés si vous fractionnez vos congés en dehors de la période estivale (au moins 3 périodes d'au moins 5 jours, et 6 jours pris en continu entre le 1er nov et le 30 avril).
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-5 rounded-2xl space-y-2">
                  <h4 className="font-black text-[10px] text-gray-800 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-umbrella-beach"></i>
                    Droit aux congés d'été
                  </h4>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                    Tout agent a le droit strict de poser <strong>3 semaines consécutives de congés</strong> pendant la période estivale définie du 15 juin au 15 septembre. La planification globale du service doit être faite collectivement pour garantir l'équité.
                  </p>
                </div>

                <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100/50 space-y-2">
                  <h4 className="font-black text-[10px] text-red-800 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-briefcase-medical"></i>
                    Congés et Arrêts Maladie
                  </h4>
                  <p className="text-[10px] text-red-900/80 font-bold leading-relaxed text-justify">
                    <strong>En arrêt maladie, vos congés ne sont jamais perdus !</strong> S'ils n'ont pas pu être pris à cause d'un arrêt de travail (maladie ordinaire, maternité, paternité), ils doivent être reportés sur une période de 15 mois réglementaire.
                  </p>
                </div>

                <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100/50 space-y-2">
                  <h4 className="font-black text-[10px] text-orange-800 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-minus"></i>
                    Perte de RTT en cas d'absence
                  </h4>
                  <p className="text-[10px] text-orange-900/80 font-bold leading-relaxed text-justify">
                    Attention : conformément à la réglementation, vous perdez automatiquement <strong>1 jour de RTT tous les 11 jours d'absence accumulés</strong> (maladie, congés spéciaux, etc.).
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Repos spécifiques</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Jours Fériés & Repos variables</h3>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                  Il y a 11 jours fériés par an en France. Vos droits diffèrent selon votre régime de travail :
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-2xl space-y-1.5">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Régime Repos Fixe</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                      Si vous travaillez moins de 10 dimanches/fériés par an, un jour férié tombant sur un de vos Repos Hebdomadaires (RH) habituels est définitivement perdu.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-2xl space-y-1.5">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Régime Repos Variable</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                      Si vous travaillez au moins 10 dimanches/fériés, vous recevez une indemnité pour les heures de férié effectuées, et récupérez intégralement ce jour férié en repos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                {renderLinkButton('/autorisations-absence', 'Autorisations d’Absence (ASA)', 'fa-file-shield', 'bg-blue-600 hover:bg-blue-700')}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SALAIRE & CONTRATS */}
        {activeTab === 'salaire' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Rémunération FPH</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Comment est calculé votre salaire ?</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-red-50/30 p-5 rounded-2xl border border-red-100/30 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-center md:text-left">
                    <span className="text-xs font-black text-red-600 uppercase block">Formule Légale</span>
                    <span className="text-base font-black text-gray-900 uppercase tracking-tight">Indice Majoré (IM) x Valeur du point</span>
                    <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
                      Votre traitement indiciaire brut mensuel de base dépend de la grille associée à votre grade et de la valeur réglementaire du point d'indice.
                    </p>
                  </div>
                  <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-red-100 text-center shrink-0">
                    <span className="text-xs font-black text-red-600 block">Valeur Actuelle</span>
                    <span className="text-xl font-black text-gray-900">4,92 €</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-5 rounded-2xl space-y-3">
                  <h4 className="font-black text-[10px] text-gray-800 uppercase flex items-center gap-1.5">
                    <i className="fa-solid fa-chart-line"></i>
                    Le Décrochage par rapport à l'Inflation
                  </h4>
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                    Depuis les années 2000, la valeur du point d'indice est gelée de manière quasi permanente. Les hospitaliers perdent continuellement du pouvoir d'achat. 
                    Si la valeur du point avait suivi l'évolution réelle de l'inflation, elle s'élèverait à <strong>6,41 €</strong> aujourd'hui !
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div className="bg-white p-3 rounded-xl border border-gray-100 text-center">
                      <span className="text-[8px] text-gray-400 font-black uppercase block">Traitement Actuel Moyen</span>
                      <span className="text-xs font-black text-gray-800">2 200 € Bruts</span>
                      <span className="text-[8px] text-gray-400 font-bold block">(IM 447 x 4,92)</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-red-100 text-center">
                      <span className="text-[8px] text-red-600 font-black uppercase block">Si indexé sur l'inflation</span>
                      <span className="text-xs font-black text-red-600">2 865 € Bruts</span>
                      <span className="text-[8px] text-red-500 font-bold block">(IM 447 x 6,41)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {renderLinkButton('/salaires-fph', 'Grilles des Salaires', 'fa-network-wired')}
                {renderLinkButton('/avancement-grade', 'Avancement de Grade', 'fa-arrow-trend-up', 'bg-emerald-600 hover:bg-emerald-700')}
                {renderLinkButton('/prime', 'Simuler mes primes', 'fa-calculator', 'bg-blue-600 hover:bg-blue-700')}
                {renderLinkButton('/fiche-paie', 'Comprendre ma fiche de paie', 'fa-file-invoice-dollar', 'bg-purple-600 hover:bg-purple-700')}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Précarité organisée</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Les Contractuels au CHU (CDD, CDI)</h3>
              </div>

              <div className="space-y-4 text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                <p>
                  Au CH de Béthune, près d'un agent sur 5 est contractuel. Cette précarité fragilise notre statut et sert de moyen de pression sur les équipes.
                </p>
                
                <div className="bg-orange-50/40 p-4 rounded-xl border border-orange-100/50 space-y-1.5">
                  <span className="font-black text-[9px] uppercase text-orange-800 block">Travail égal = Salaire égal</span>
                  <p className="text-orange-950">
                    La direction ne peut légalement pas vous rémunérer en dessous du premier échelon correspondant à votre grade et vos fonctions réelles.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="font-black text-[9px] uppercase text-gray-800 block">Votre contrat écrit doit obligatoirement mentionner :</span>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    <li>Le poste précis occupé et les fonctions.</li>
                    <li>La durée du contrat et la période d'essai éventuelle.</li>
                    <li>Le motif juridique précis du recrutement.</li>
                  </ul>
                </div>

                <p className="bg-red-50/50 text-red-900/80 p-3 rounded-xl border border-red-100/50 font-bold">
                  La mention générique <span className="font-black">"Besoin de service"</span> ou <span className="font-black">"Poste vacant"</span> sur un CDD sans autre précision n'est pas réglementaire car elle masque un recrutement permanent. La CGT exige la <strong>stagiairisation immédiate</strong> à l'embauche pour tous !
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MALADIES & ACCIDENTS */}
        {activeTab === 'maladie' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Statut Titulaire / Stagiaire</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Couverture Maladie des Agents Publics</h3>
              </div>

              {/* DISEASE COVERAGE FOR TITULAIRES */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-2xl space-y-2">
                  <span className="font-black text-[10px] text-gray-800 uppercase block">1. Congé Maladie Ordinaire (CMO)</span>
                  <div className="space-y-1 text-[10px] text-gray-600 font-bold">
                    <p className="flex justify-between border-b border-gray-100 pb-1">
                      <span>3 premiers mois (max 90j sur 12 mois glissants)</span>
                      <span className="text-gray-900 font-black">90% du salaire brut</span>
                    </p>
                    <p className="flex justify-between border-b border-gray-100 py-1">
                      <span>5 mois suivants en demi-traitement</span>
                      <span className="text-gray-900 font-black">50% + Complément CGOS possible</span>
                    </p>
                    <p className="flex justify-between py-1">
                      <span>4 mois restants en demi-traitement simple</span>
                      <span className="text-gray-900 font-black">50% du salaire brut</span>
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl space-y-2">
                  <span className="font-black text-[10px] text-gray-800 uppercase block">2. Congé Longue Maladie (CLM)</span>
                  <div className="space-y-1 text-[10px] text-gray-600 font-bold">
                    <p className="flex justify-between border-b border-gray-100 pb-1">
                      <span>1ère année (12 mois)</span>
                      <span className="text-gray-900 font-black">100% du traitement brut</span>
                    </p>
                    <p className="flex justify-between py-1">
                      <span>2ème et 3ème années</span>
                      <span className="text-gray-900 font-black">50% + Complément CGOS</span>
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl space-y-2">
                  <span className="font-black text-[10px] text-gray-800 uppercase block">3. Congé Longue Durée (CLD)</span>
                  <p className="text-[9px] text-gray-400 font-bold leading-none uppercase">Jusqu'à 5 ans maximum (8 ans si imputable au travail) :</p>
                  <div className="space-y-1 text-[10px] text-gray-600 font-bold">
                    <p className="flex justify-between border-b border-gray-100 pb-1">
                      <span>3 premières années</span>
                      <span className="text-gray-900 font-black">100% du traitement brut</span>
                    </p>
                    <p className="flex justify-between py-1">
                      <span>Années restantes (4e et 5e)</span>
                      <span className="text-gray-900 font-black">50% + Complément CGOS</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTRACTUALS COVERAGE */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Agents non-titulaires</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Régime de Maladie des Contractuels</h3>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                  Pendant votre arrêt, vous êtes rémunéré conjointement par <strong>l'Hôpital (subrogation) et la CPAM</strong>. Un délai de carence s'applique (3 jours pour la CPAM, 1 jour pour l'hôpital). Le maintien de salaire dépend de votre ancienneté :
                </p>

                <div className="space-y-3">
                  <div className="border border-gray-100 p-4 rounded-xl space-y-1">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Après 4 mois de service</span>
                    <p className="text-[10px] text-gray-500 font-bold flex justify-between">
                      <span>30 jours à plein traitement (90%) et 30 jours à demi-traitement</span>
                    </p>
                  </div>

                  <div className="border border-gray-100 p-4 rounded-xl space-y-1">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Après 2 ans d'ancienneté</span>
                    <p className="text-[10px] text-gray-500 font-bold flex justify-between">
                      <span>60 jours à plein traitement (90%) et 60 jours à demi-traitement</span>
                    </p>
                  </div>

                  <div className="border border-gray-100 p-4 rounded-xl space-y-1">
                    <span className="font-black text-[10px] text-gray-800 uppercase block">Après 3 ans d'ancienneté</span>
                    <p className="text-[10px] text-gray-500 font-bold flex justify-between">
                      <span>90 jours à plein traitement (90%) et 90 jours à demi-traitement</span>
                    </p>
                  </div>
                </div>

                <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100/50 space-y-1.5">
                  <span className="font-black text-[9px] uppercase text-orange-800 block">Législation - Visites de contrôle</span>
                  <p className="text-[10px] text-orange-900 font-bold leading-relaxed text-justify">
                    Dans la FPH, <strong>aucune disposition législative ou réglementaire</strong> n'autorise un contrôle administratif à votre domicile pour vérifier votre présence lors d'un congé maladie ordinaire ! Le CHU peut uniquement programmer une convocation d'entretien formelle avec un médecin agréé.
                  </p>
                </div>
              </div>
            </div>

            {/* ACCIDENTS DU TRAVAIL (CITIS) */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">CITIS & Maladies Pro</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Accidents du Travail et de Trajet</h3>
              </div>

              <div className="space-y-4 text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                <p>
                  Un accident survenu pendant votre temps ou sur le lieu de travail, ou pendant le trajet direct domicile-travail est considéré comme accident du travail / de trajet.
                </p>

                <div className="bg-red-50/50 p-4 rounded-xl border border-red-100/50 space-y-1.5">
                  <span className="font-black text-[9px] uppercase text-red-800 block">Délai critique de 15 jours</span>
                  <p className="text-[10px] text-red-900 font-bold">
                    C'est à VOUS de déclarer l'accident du travail sur l'application interne <strong>C4U</strong> (ou format papier) dans un délai maximal de <strong>15 jours</strong>, même sans disposer immédiatement du certificat médical initial.
                  </p>
                </div>

                <p>
                  Pendant l'instruction de votre dossier et en attendant l'avis du Conseil Médical, <strong>votre traitement est maintenu à 100%</strong> de manière obligatoire.
                </p>

                <div className="bg-gray-50 p-4 rounded-xl space-y-2">
                  <span className="font-black text-[9px] uppercase text-gray-800 block">Maladies Professionnelles (TMS, Burnout, Hernies...)</span>
                  <p className="text-[10px] text-gray-500">
                    Si votre médecin suspecte une usure liée à vos tâches, il doit remplir un protocole spécifique. Contactez au plus tôt les délégués CGT qui siègent en Conseil Médical pour appuyer votre dossier d'imputabilité !
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {renderLinkButton('/reforme-maladie', 'Guide Réforme Maladie', 'fa-hospital-user')}
                {renderLinkButton('/calculateur-maladie', 'Calculateur Perte de Salaire', 'fa-calculator', 'bg-blue-600 hover:bg-blue-700')}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: AUTRES DROITS */}
        {activeTab === 'autres' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Carrière & Évaluation</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Entretien Professionnel Annuel</h3>
              </div>

              <div className="space-y-4 text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                <p>
                  Chaque agent (titulaire, stagiaire ou contractuel de plus de 12 mois) a droit à un entretien d’évaluation professionnel annuel avec son cadre de proximité (N+1).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="font-black text-[9px] uppercase text-gray-800 block">Convocation & Délai</span>
                    <p className="mt-1">
                      Votre cadre doit vous convoquer formellement au moins <strong>8 jours à l’avance</strong>.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="font-black text-[9px] uppercase text-gray-800 block">Signature ≠ Approbation</span>
                    <p className="mt-1">
                      Signer le compte-rendu prouve uniquement que vous l’avez lu. Cela ne vaut pas approbation du contenu.
                    </p>
                  </div>
                </div>

                <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100/50">
                  <span className="font-black text-[9px] uppercase text-orange-800 block">Droit de recours - CAPL</span>
                  <p className="text-orange-950 mt-1">
                    Vous disposez de <strong>15 jours après réception de la fiche finale</strong> pour formuler des observations écrites ou contester l’évaluation auprès de la CAPL (où la CGT siège activement pour vous défendre).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {renderLinkButton('/notation', 'Simuler l’entretien (Notation)', 'fa-star-half-stroke')}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Formation syndicale</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le Droit à la Formation Continue</h3>
              </div>

              <div className="space-y-4 text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                <p>
                  Chaque professionnel doit pouvoir bénéficier d'une formation professionnelle pour évoluer ou envisager une reconversion.
                </p>

                <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100/50">
                  <span className="font-black text-[9px] uppercase text-purple-800 block">12 jours de congés syndicaux par an</span>
                  <p className="text-purple-950 mt-1">
                    Tout agent (syndiqué ou non) a droit à <strong>12 jours de formation syndicale par an</strong> sur son temps de travail (maintien de salaire intégral garanti par la loi).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {renderLinkButton('/anfh', 'Formations ANFH', 'fa-graduation-cap')}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Confidentialité</span>
                <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Protéger sa Vie Privée au Travail</h3>
              </div>

              <div className="space-y-4 text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
                <p>
                  Le respect de la vie privée est un <strong>droit constitutionnel absolu</strong>, y compris à l'hôpital.
                </p>
                <p className="bg-red-50/50 text-red-950 p-4 rounded-xl border border-red-100/50">
                  Toute sollicitation de l'employeur concernant la gestion de vos plannings ou les demandes de rappels de repos doit impérativement se faire <strong>sur votre temps de travail effectif</strong>. Vous n'avez aucune obligation de répondre à la direction sur vos repos ou vos congés personnels !
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {renderLinkButton('/retrait-portable', 'Refus de portable pro', 'fa-mobile-screen-button')}
                {renderLinkButton('/desiderata', 'Saisir mes desiderata', 'fa-clipboard-list', 'bg-blue-600 hover:bg-blue-700')}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* CGT CONTACT CARD - SITE PHONE & EMAILS */}
      <div className="bg-[#1A1F25] p-10 rounded-[3.5rem] text-white shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#E30613] rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-phone text-lg"></i>
            </div>
            <h4 className="font-black text-lg uppercase italic leading-none">Besoin d'aide ?</h4>
          </div>
          <button
            onClick={() => navigate('/contacts')}
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-wider transition-all"
          >
            Tous les contacts
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] font-bold opacity-90">
          <div className="border-l-2 border-red-500 pl-3 space-y-0.5">
            <span className="block text-gray-400 text-[8px] uppercase">Hôtel-Dieu</span>
            <span className="block text-white">05.61.77.84.70</span>
            <span className="block text-gray-500 font-normal">cgt.chbethune@gmail.com</span>
          </div>

          <div className="border-l-2 border-red-500 pl-3 space-y-0.5">
            <span className="block text-gray-400 text-[8px] uppercase">Purpan haut</span>
            <span className="block text-white">05.61.77.77.08</span>
            <span className="block text-gray-500 font-normal">cgt.chbethune@gmail.com</span>
          </div>

          <div className="border-l-2 border-red-500 pl-3 space-y-0.5">
            <span className="block text-gray-400 text-[8px] uppercase">Purpan plaine (HE, PDV...)</span>
            <span className="block text-white">05.61.77.10.88</span>
            <span className="block text-gray-500 font-normal">cgt.chbethune@gmail.com</span>
          </div>

          <div className="border-l-2 border-red-500 pl-3 space-y-0.5">
            <span className="block text-gray-400 text-[8px] uppercase">Rangueil</span>
            <span className="block text-white">05.61.32.25.67</span>
            <span className="block text-gray-500 font-normal">cgt.chbethune@gmail.com</span>
          </div>
        </div>

        <p className="text-[10px] text-gray-400 text-center font-normal pt-4 border-t border-white/5">
          Pour les autres sites (Larrey, La Grave, IUCT...), consultez la rubrique Contacts.
        </p>
      </div>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">
          CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • S'ORGANISER • SE DÉFENDRE • LUTTER
        </p>
      </div>
    </div>
  );
};

export default MesDroitsResume;
