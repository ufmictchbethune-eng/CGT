import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

const GuideVote2026: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'step' | 'loss' | 'kiosks'>('step');
  const [photoChecked, setPhotoChecked] = useState<boolean>(false);

  const steps = [
    {
      num: 1,
      title: "Réception des codes",
      desc: "Avant le 20 novembre 2026, vous recevrez par courrier postal à votre domicile une enveloppe contenant votre IDENTIFIANT unique de vote et un QR Code d'accès.",
      icon: "fa-envelope-open-text",
      badge: "Indispensable"
    },
    {
      num: 2,
      title: "Récupération du Défi",
      desc: "Munissez-vous de vos bulletins de salaire d'OCTOBRE ou NOVEMBRE 2026. Ils contiennent une clé alphanumérique unique appelée 'DÉFI COMPLÉMENTAIRE' indispensable pour s'authentifier.",
      icon: "fa-file-invoice-dollar",
      badge: "Nouveauté 2026"
    },
    {
      num: 3,
      title: "Connexion sécurisée",
      desc: "Rendez-vous sur le site de vote officiel (www.electionspro-fph31.webvote.fr) ou scannez le QR code de votre courrier. Saisissez votre Identifiant et votre Défi Complémentaire.",
      icon: "fa-laptop",
      badge: "En 2 clics"
    },
    {
      num: 4,
      title: "Code SMS (OTP)",
      desc: "Une fois les deux premiers codes saisis, cliquez sur 'Demander un mot de passe' et renseignez votre numéro de téléphone portable. Vous recevrez instantanément un code de validation par SMS (valable 1 heure).",
      icon: "fa-mobile-screen",
      badge: "Validation"
    },
    {
      num: 5,
      title: "Votez CGT !",
      desc: "Sélectionnez les listes CGT pour le CSE, CAPL/CAPD et CCP. Validez votre choix. Aucun vote par procuration ou papier n'est possible. Générez votre accusé de réception final !",
      icon: "fa-check-double",
      badge: "Victoire !"
    }
  ];

  const kiosks = [
    { site: "Purpan", locations: "Pavillon administratif (Hall), Bâtiment Turiaf, Passerelle Self Logisud, Vestiaires URM, Self Paule de Viguier, Hall HE" },
    { site: "Rangueil", locations: "Self du personnel, Maison du personnel (niveau -1), Bâtiment H3 (entrée nuit près du PC sécurité)" },
    { site: "Larrey", locations: "À proximité du Self du personnel (niveau -2)" },
    { site: "Hôtel Dieu / La Grave", locations: "Galerie entrée du self (Hôtel Dieu), Entrée près du PC sécurité (La Grave)" },
    { site: "Autres sites", locations: "Selfs ou halls dédiés à l'IUCT-O, Logipharma, Le Chapitre, Salies du Salat, La Fontaine Salée" }
  ];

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
          <span className="text-[8px] font-black text-red-600 uppercase tracking-[0.25em] block mb-0.5">Scrutin du 7 au 10 Décembre 2026</span>
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest italic leading-tight">Comment Voter aux Élections</h2>
        </div>
        <div className="w-10"></div>
      </div>

      {/* ALERT / PHOTOGRAPH CONSEIL */}
      <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-[2.5rem] space-y-4">
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center text-xl shrink-0 shadow-inner">
            <i className="fa-solid fa-camera animate-bounce"></i>
          </div>
          <div className="space-y-1">
            <span className="text-[8px] font-black text-amber-800 uppercase tracking-widest block">Le réflexe sécurité CGT</span>
            <h3 className="font-black text-xs text-amber-900 uppercase leading-tight">Prenez vos documents en photo !</h3>
            <p className="text-[10px] text-amber-800 font-bold leading-relaxed text-justify">
              Pour ne pas être bloqué.e le jour J à cause d'une perte de courrier ou d'un bulletin égaré, faites une photo avec votre smartphone :
            </p>
          </div>
        </div>
        
        <div className="bg-white/80 p-4 rounded-2xl border border-amber-100/50 space-y-3">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-check text-emerald-600 text-xs shrink-0"></i>
            <span className="text-[10px] font-bold text-gray-700">Le courrier postal contenant votre <strong className="text-amber-900">Identifiant</strong> Gedivote.</span>
          </div>
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-check text-emerald-600 text-xs shrink-0"></i>
            <span className="text-[10px] font-bold text-gray-700">Vos bulletins de salaire d'<strong className="text-amber-900">Octobre 2026</strong> et <strong className="text-amber-900">Novembre 2026</strong> (où figure le Défi Complémentaire).</span>
          </div>
        </div>

        <button 
          onClick={() => setPhotoChecked(!photoChecked)}
          className="w-full bg-amber-600 text-white p-3.5 rounded-xl font-black text-[9px] uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <i className={`fa-solid ${photoChecked ? 'fa-square-check' : 'fa-square'}`}></i>
          {photoChecked ? "C'est fait ! Mes photos sont prêtes" : "J'enregistre le conseil !"}
        </button>
      </div>

      {/* CORE TIMING CARD */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-8 rounded-[3.5rem] shadow-xl space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center text-xl shadow-inner shrink-0">
            <i className="fa-solid fa-calendar-days"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-white/70 uppercase tracking-[0.2em] block">Date et Heure du Scrutin</span>
            <h1 className="text-base font-black leading-none uppercase tracking-tighter">Du 7 au 10 Décembre 2026</h1>
          </div>
        </div>
        <div className="border-t border-white/15 pt-3 flex justify-between text-center">
          <div>
            <span className="block text-[8px] font-black text-white/60 uppercase">Ouverture</span>
            <span className="block text-xs font-black">Lundi 7 déc. @ 14h00</span>
          </div>
          <div className="w-px bg-white/15 h-8"></div>
          <div>
            <span className="block text-[8px] font-black text-white/60 uppercase">Clôture</span>
            <span className="block text-xs font-black">Jeudi 10 déc. @ 18h00</span>
          </div>
        </div>
        <p className="text-[10px] text-red-50 text-center font-bold italic">
          ⚠️ Attention : Aucun vote possible après jeudi 18h00 pile ! Ne remettez pas à plus tard.
        </p>
      </div>

      {/* TAB SELECTOR */}
      <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200">
        <button 
          onClick={() => setActiveTab('step')}
          className={`flex-1 py-3 text-center rounded-xl text-[9px] font-black uppercase transition-all ${activeTab === 'step' ? 'bg-[#E30613] text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
        >
          <i className="fa-solid fa-list-ol mr-1.5"></i>
          Comment voter
        </button>
        <button 
          onClick={() => setActiveTab('loss')}
          className={`flex-1 py-3 text-center rounded-xl text-[9px] font-black uppercase transition-all ${activeTab === 'loss' ? 'bg-[#E30613] text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
        >
          <i className="fa-solid fa-circle-question mr-1.5"></i>
          Perte de codes
        </button>
        <button 
          onClick={() => setActiveTab('kiosks')}
          className={`flex-1 py-3 text-center rounded-xl text-[9px] font-black uppercase transition-all ${activeTab === 'kiosks' ? 'bg-[#E30613] text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
        >
          <i className="fa-solid fa-display mr-1.5"></i>
          Kiosques CHU
        </button>
      </div>

      {/* TAB 1: HOW TO VOTE (STEPS) */}
      {activeTab === 'step' && (
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Guide Pédagogique</span>
            <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Le vote étape par étape</h3>
          </div>

          <div className="space-y-6 relative before:absolute before:left-[23px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
            {steps.map((step) => (
              <div key={step.num} className="flex gap-4 items-start relative">
                <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-[#E30613] font-mono font-black text-xs shrink-0 shadow-sm">
                  {step.num}
                </div>
                <div className="bg-gray-50/50 p-5 rounded-2xl border border-gray-100/70 flex-1 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <h4 className="font-black text-[11px] text-gray-900 uppercase tracking-tight">{step.title}</h4>
                    <span className="px-2 py-0.5 bg-red-100 text-[#E30613] rounded text-[8px] font-black uppercase tracking-wider">{step.badge}</span>
                  </div>
                  <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
                    {step.desc}
                  </p>
                  {step.num === 2 && (
                    <div className="mt-2 bg-amber-50 border border-amber-200/50 p-3 rounded-xl flex gap-2 items-start">
                      <i className="fa-solid fa-circle-exclamation text-amber-600 text-xs mt-0.5"></i>
                      <p className="text-[9px] text-amber-800 font-bold leading-normal">
                        <strong>Où trouver le Défi Complémentaire ?</strong> Il s'agit d'une suite de caractères indiquée en bas ou sur le côté de vos fiches de paie d'octobre et novembre 2026.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: IN CASE OF LOSS OF CREDENTIALS */}
      {activeTab === 'loss' && (
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">SOS Identifiants</span>
            <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Que faire si j'ai perdu mes codes ?</h3>
          </div>

          <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
            Pas de panique ! L'administration et le prestataire de vote ont mis en place deux procédures d'urgence de "réassort" pour récupérer vos identifiants à tout moment du scrutin :
          </p>

          <div className="space-y-4">
            {/* LEVEL 1 */}
            <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/50 space-y-2">
              <span className="px-2 py-1 bg-blue-100 text-blue-600 text-[8px] font-black uppercase rounded-lg">Procédure Niveau 1</span>
              <h4 className="font-black text-[11px] text-gray-800 uppercase">J'ai mon adresse email pro CHU</h4>
              <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
                Si vous avez accès à votre adresse email professionnelle (<em>cgt.chbethune@gmail.com</em>) :
              </p>
              <ul className="list-disc pl-4 text-[10px] text-gray-600 font-bold space-y-1">
                <li>Allez sur le site de vote et cliquez sur le lien <strong>"Support en ligne"</strong> ou <strong>"Réassort"</strong>.</li>
                <li>Saisissez vos informations personnelles : Nom, Prénom, Date de naissance.</li>
                <li>Votre identifiant de vote vous sera automatiquement renvoyé sur votre boîte mail pro CHU.</li>
              </ul>
            </div>

            {/* LEVEL 2 */}
            <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100/50 space-y-2">
              <span className="px-2 py-1 bg-red-100 text-[#E30613] text-[8px] font-black uppercase rounded-lg">Procédure Niveau 2</span>
              <h4 className="font-black text-[11px] text-gray-800 uppercase">Je n'ai pas d'email pro ou j'ai tout perdu</h4>
              <p className="text-[10px] text-gray-600 font-bold leading-relaxed text-justify">
                Si vous n'avez pas d'adresse pro ou si vous avez aussi égaré votre bulletin de salaire :
              </p>
              <ul className="list-disc pl-4 text-[10px] text-gray-600 font-bold space-y-1">
                <li><strong>Assistance téléphonique (Numéro Vert)</strong> : Un numéro gratuit de Gedivote sera ouvert 24h/24 et 7j/7 pendant toute la durée du scrutin.</li>
                <li><strong>Cellule d'assistance physique de la DRH</strong> : Une équipe d'assistance locale sera joignable de 9h00 à 18h00 sans interruption au CHU.</li>
                <li>Ils procéderont à une vérification d'identité sécurisée par téléphone (questions sur votre situation) et vous renverront vos codes immédiatement par <strong>SMS</strong> ou sur l'email de votre choix.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KIOSKS AND WORKPLACE VOTING */}
      {activeTab === 'kiosks' && (
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Kiosques de Vote</span>
            <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Où voter au CH de Béthune ?</h3>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex gap-3 items-start">
            <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
              <i className="fa-solid fa-user-clock"></i>
            </div>
            <div className="space-y-0.5">
              <h4 className="font-black text-[10px] text-emerald-950 uppercase">Vote sur le temps de travail</h4>
              <p className="text-[9px] text-emerald-800 font-bold leading-relaxed text-justify">
                Le protocole officiel stipule que les cadres de proximité doivent obligatoirement <strong>anticiper et organiser la libération des agents</strong> pour leur permettre d'aller voter sur leur temps de service !
              </p>
            </div>
          </div>

          <p className="text-[10px] text-gray-500 font-bold leading-relaxed">
            Des kiosques de vote sécurisés équipés d'ordinateurs réservés sont installés par l'administration sur tous les sites du CHU aux emplacements suivants :
          </p>

          <div className="space-y-4">
            {kiosks.map((kiosk, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-1">
                <span className="font-black text-[10px] text-[#E30613] uppercase tracking-wide block">{kiosk.site}</span>
                <p className="text-[10px] text-gray-600 font-bold leading-normal">
                  {kiosk.locations}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WHY VOTING CGT IS IMPORTANT */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 space-y-4">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-[8px] font-black text-red-600 uppercase tracking-widest block">Donner de la force</span>
          <h3 className="font-black text-sm uppercase text-gray-900 tracking-tight">Pourquoi voter CGT ?</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-justify">
          Voter CGT, c'est s'assurer d'avoir des représentant.e.s de combat au CSE et en Formation Spécialisée. Comme le démontre notre bilan du mandat 2025/2026, la CGT est la seule organisation syndicale capable d'opposer des alternatives concrètes, juridiques et humaines face aux directives d'austérité de la direction et de défendre sans relâche vos droits, vos conditions de travail et vos salaires.
        </p>
      </div>

      {/* CALL TO ACTION */}
      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white text-center space-y-4 shadow-xl">
        <h4 className="font-black text-xs uppercase tracking-wider">Un délégué pour vous aider ?</h4>
        <p className="text-[10px] opacity-80 leading-relaxed font-bold">
          Si vous rencontrez la moindre difficulté technique lors de la saisie de vos codes ou si vous n'avez pas reçu vos enveloppes d'identifiants, les délégués CGT sont mobilisés sur chaque site pour vous accompagner.
        </p>
        <a 
          href="mailto:cgt.chbethune@gmail.com"
          className="bg-white text-[#E30613] px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition-transform inline-flex items-center gap-2 mx-auto"
        >
          <i className="fa-solid fa-envelope"></i>
          Demander de l'aide à la CGT
        </a>
      </div>
    </div>
  );
};

export default GuideVote2026;
