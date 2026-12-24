import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AppState } from '../types';

interface AutorisationsAbsenceProps {
  state: AppState;
}

interface AsaItem {
  id: string;
  category: 'famille' | 'parentalite' | 'enfant';
  pour: string;
  droit: string;
  delai: string;
  necessiteService: boolean;
  notes?: string;
}

const ASA_DATA: AsaItem[] = [
  // Évènements familiaux
  {
    id: 'mariage-pacs',
    category: 'famille',
    pour: "Mariage ou PACS de l'intéressé-e",
    droit: "5 jours",
    delai: "1 mois max après le mariage/PACS",
    necessiteService: false,
    notes: "De plein droit. Ne peut pas être différé au-delà de la limite réglementaire d'un mois. Vous pouvez avoir 5 jours pour le PACS et 5 jours pour le mariage même avec la même personne contrairement à ce que dit la direction !"
  },
  {
    id: 'deces-enfant',
    category: 'famille',
    pour: "Décès d'un enfant",
    droit: "12 jours (ouvrables)",
    delai: "1 mois max après le décès",
    necessiteService: false,
    notes: "De plein droit. Majoration de 2 jours d'ASA si déplacement en outre-mer ou métropole/pays différent."
  },
  {
    id: 'deces-enfant-jeune',
    category: 'famille',
    pour: "Décès d'un enfant (<25 ans), personne de <25 ans à charge ou quel que soit l'âge si l'enfant était lui-même parent",
    droit: "14 jours (ouvrables)",
    delai: "1 mois max après le décès",
    necessiteService: false,
    notes: "De plein droit. Couvre aussi les personnes de moins de 25 ans à la charge effective et permanente de l'agent."
  },
  {
    id: 'annonce-handicap-ald',
    category: 'famille',
    pour: "Annonce du handicap, d'un cancer ou d'une affection longue durée (ALD) chez un enfant",
    droit: "5 jours",
    delai: "Au décours direct de l'annonce",
    necessiteService: false,
    notes: "De plein droit. Permet d'accompagner l'annonce de pathologies graves ou invalidantes."
  },
  {
    id: 'deces-conjoint',
    category: 'famille',
    pour: "Décès du conjoint (marié, pacsé, vie maritale)",
    droit: "5 jours",
    delai: "1 mois max après le décès",
    necessiteService: false,
    notes: "De plein droit. Concerne le conjoint, le partenaire de PACS ou le concubin (vie commune)."
  },
  {
    id: 'deces-parents-beaux-parents',
    category: 'famille',
    pour: "Décès du père, de la mère, d'un des beaux-parents (= conjoint d'un parent)",
    droit: "3 jours",
    delai: "1 mois max après le décès",
    necessiteService: false,
    notes: "De plein droit. Les beaux-parents s'entendent comme le père et la mère du conjoint/partenaire."
  },
  {
    id: 'deces-fratrie',
    category: 'famille',
    pour: "Décès du frère ou de la sœur",
    droit: "3 jours",
    delai: "1 mois max après le décès",
    necessiteService: false,
    notes: "De plein droit. Concerne les frères et sœurs de l'agent."
  },
  {
    id: 'deces-grandparent',
    category: 'famille',
    pour: "Décès d'un grand-parent",
    droit: "1 jour (sur justificatif)",
    delai: "Au moment du décès",
    necessiteService: false,
    notes: "ATTENTION : Ce jour d'absence pour le décès d'un grand-parent a été supprimé par décret national (nouvelle preuve d'inhumanité gouvernementale). Cependant, la CGT CH de Béthune conteste ce recul social inacceptable : nous continuons de le demander formellement pour chaque agent et nous nous battons pour qu'il soit maintenu au CH de Béthune. Déposez votre demande !"
  },

  // Parentalité et maternité
  {
    id: 'grossesse-examens',
    category: 'parentalite',
    pour: "Grossesse : examens médicaux et surveillance obligatoires",
    droit: "ASA à chaque suivi / examen",
    delai: "Aux dates du suivi / des examens",
    necessiteService: false,
    notes: "De plein droit pour la future mère. Sur présentation des convocations ou justificatifs."
  },
  {
    id: 'pma-protocole',
    category: 'parentalite',
    pour: "PMA (Procréation Médicalement Assistée) : selon les RDV médicaux du protocole",
    droit: "ASA à chaque RDV",
    delai: "Aux dates définies au protocole",
    necessiteService: false,
    notes: "De plein droit pour la candidate à la PMA."
  },
  {
    id: 'pma-accompagnant',
    category: 'parentalite',
    pour: "Accompagnement PMA pour le conjoint, pacsé-e ou concubin",
    droit: "ASA pour 3 RDV maximum",
    delai: "Aux dates correspondantes aux 3 RDV",
    necessiteService: false,
    notes: "De plein droit pour le conjoint ou partenaire de la patiente engagée dans le protocole PMA."
  },
  {
    id: 'adoption-demarche',
    category: 'parentalite',
    pour: "Démarche d'adoption : étapes obligatoires pour obtenir l'agrément",
    droit: "5 ASA max par procédure",
    delai: "Aux dates de convocations",
    necessiteService: false,
    notes: "De plein droit pour effectuer les démarches administratives ou entretiens obligatoires."
  },
  {
    id: 'grossesse-reduction',
    category: 'parentalite',
    pour: "Grossesse (Réduction d'horaire quotidienne)",
    droit: "1h par jour",
    delai: "À partir du 3ème mois et jusqu'au congé maternité",
    necessiteService: true,
    notes: "⚠️ Soumis aux nécessités de service. Cette réduction d'une heure n'est pas récupérable ni cumulable."
  },
  {
    id: 'allaitement-temps',
    category: 'parentalite',
    pour: "Allaitement",
    droit: "1h par jour (en une ou plusieurs fois)",
    delai: "1 an max après la naissance de l'enfant",
    necessiteService: true,
    notes: "⚠️ Soumis aux nécessités de service. Aménagement d'une heure quotidienne sans diminution de traitement."
  },
  {
    id: 'preparation-naissance',
    category: 'parentalite',
    pour: "Préparation à la naissance (future maman et son conjoint marié/pacsé/concubin)",
    droit: "Aménagement des horaires",
    delai: "Pour assister aux séances de préparation obligatoires",
    necessiteService: true,
    notes: "⚠️ Soumis aux nécessités de service pour assister aux séances dispensées par un médecin ou une sage-femme."
  },

  // Accompagnement enfant malade ou scolarité
  {
    id: 'enfant-malade',
    category: 'enfant',
    pour: "Garde de l'enfant malade (<16 ans)",
    droit: "6 jours par an (ou 12 jours si parent isolé)",
    delai: "Si nécessaire sur justificatif médical",
    necessiteService: true,
    notes: "⚠️ Soumis aux nécessités de service. Certificat médical obligatoire attestant la présence nécessaire du parent. Pas de limite d'âge si l'enfant est en situation de handicap."
  },
  {
    id: 'parents-eleves-delegue',
    category: 'enfant',
    pour: "Délégué / représentant des parents d'élèves",
    droit: "Horaires aménagés si besoin",
    delai: "À l'occasion des réunions officielles",
    necessiteService: true,
    notes: "⚠️ Soumis aux nécessités de service. Pour participer aux conseils d'école, conseils de classe, etc."
  },
  {
    id: 'rentree-scolaire',
    category: 'enfant',
    pour: "Rentrée scolaire (maternelle ou école primaire)",
    droit: "Horaires aménagés",
    delai: "Le jour de la rentrée scolaire",
    necessiteService: true,
    notes: "⚠️ Soumis aux nécessités de service. Facilite l'accompagnement des enfants pour leur premier jour."
  }
];

export const AutorisationsAbsence: React.FC<AutorisationsAbsenceProps> = ({ state }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'all' | 'famille' | 'parentalite' | 'enfant' | 'infos'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Form states for letter generation
  const [formData, setFormData] = useState({
    nom: state.user?.lastName || '',
    prenom: state.user?.name || '',
    service: state.user?.service || '',
    fonction: state.user?.profession || '',
    destinataire: 'Monsieur le Directeur Général du CH de Béthune (S/C de mon cadre de santé)',
    motif: '',
    dateDebut: '',
    dateFin: '',
    precisionDuree: ''
  });
  const [isCopied, setIsCopied] = useState(false);

  // Filter items
  const filteredItems = useMemo(() => {
    let items = ASA_DATA;
    if (selectedTab !== 'all' && selectedTab !== 'infos') {
      items = items.filter(item => item.category === selectedTab);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.pour.toLowerCase().includes(q) || 
        item.droit.toLowerCase().includes(q) || 
        (item.notes && item.notes.toLowerCase().includes(q))
      );
    }
    return items;
  }, [selectedTab, searchQuery]);

  const handleSelectAsaForLetter = (item: AsaItem) => {
    setFormData(prev => ({
      ...prev,
      motif: `autorisation spéciale d'absence pour : ${item.pour}`,
      precisionDuree: `à hauteur de ${item.droit}`
    }));
    // Scroll to form or switch tab to infos to see the letter
    setSelectedTab('infos');
    // Ensure form has focus
    setTimeout(() => {
      document.getElementById('letter-generator-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const letterText = useMemo(() => {
    const institution = state.config.institutionName || 'CH Béthune/Beuvry';
    return `À l'attention de :
${formData.destinataire}

Fait à Béthune, le ${new Date().toLocaleDateString('fr-FR')}

Objet : Demande d'autorisation spéciale d'absence (Décret n° 2026-604)

Madame, Monsieur,

Je soussigné(e), ${formData.prenom || '[Prénom]'} ${formData.nom || '[Nom]'}, exerçant les fonctions de ${formData.fonction || '[Fonction]'} au sein du service ${formData.service || '[Service]'}, sollicite par la présente une autorisation spéciale d'absence (ASA), conformément aux dispositions du décret n° 2026-604 du 6 juillet 2026.

Cette demande est formulée pour le motif suivant :
${formData.motif || '[Précisez le motif exact, ex: Décès de mon conjoint / PMA]'}

Je souhaite bénéficier de cette absence du ${formData.dateDebut ? new Date(formData.dateDebut).toLocaleDateString('fr-FR') : '[Date de début]'} au ${formData.dateFin ? new Date(formData.dateFin).toLocaleDateString('fr-FR') : '[Date de fin]'} inclus${formData.precisionDuree ? ` (${formData.precisionDuree})` : ''}.

Je joins à cette demande le justificatif réglementaire afférent.

Vous remerciant par avance de l'attention que vous porterez à ma situation, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

Signature :
${formData.prenom || ''} ${formData.nom || ''}`;
  }, [formData, state.config.institutionName]);

  const handleCopyText = () => {
    navigator.clipboard.writeText(letterText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* HEADER CARD WITH DECREE INFO */}
      <div className="bg-gradient-to-br from-[#E30613] to-red-700 rounded-[2.5rem] p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/10 rounded-full blur-xl"></div>
        
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <Link to="/outils" className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/20 transition-all flex items-center gap-1">
              <i className="fa-solid fa-arrow-left"></i> Outils+
            </Link>
            <div className="bg-white text-[#E30613] text-[7px] font-black px-2 py-1 rounded-full uppercase tracking-wider animate-scintillate">
              Décret 2026-604
            </div>
          </div>

          <div>
            <h2 className="font-black text-lg leading-tight uppercase tracking-tight">
              Autorisations Spéciales d'Absence (ASA)
            </h2>
            <p className="text-[10px] opacity-90 font-medium mt-1 leading-relaxed">
              Vos droits réels mis à jour selon le décret n° 2026-604 du 6 juillet 2026, applicables dans la Fonction Publique Hospitalière <strong>à compter du 1er janvier 2027</strong>.
            </p>
          </div>

          <div className="bg-black/15 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-[9px] font-bold leading-normal flex items-start gap-2">
            <i className="fa-solid fa-triangle-exclamation text-amber-300 mt-0.5 animate-pulse shrink-0"></i>
            <div>
              <span className="text-amber-300 uppercase block font-black">Alerte CGT CH de Béthune :</span>
              Le gouvernement a supprimé le jour en cas de décès des grands-parents, nouvelle preuve d’inhumanité, nous nous battons pour qu’il soit maintenu au CH de Béthune.
              <span className="block mt-1">Au CH de Béthune, trop souvent, les ASA sont refusées abusivement, ou on demande aux agents de piocher dans leurs CA, CET ou jours de repos ! Ne vous laissez pas faire, utilisez ce guide interactif pour faire respecter la loi.</span>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER TABS & SEARCH */}
      <div className="bg-white rounded-[2rem] border border-gray-100 p-4 shadow-sm space-y-3">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une absence (ex: décès, PMA, garde...)"
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-10 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
          />
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <i className="fa-solid fa-magnifying-glass text-xs"></i>
          </div>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <i className="fa-solid fa-circle-xmark text-xs"></i>
            </button>
          )}
        </div>

        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedTab('all')}
            className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 transition-all ${
              selectedTab === 'all' 
                ? 'bg-[#E30613] text-white shadow-sm' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            Tout
          </button>
          <button
            onClick={() => setSelectedTab('famille')}
            className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 transition-all ${
              selectedTab === 'famille' 
                ? 'bg-red-500 text-white shadow-sm' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            Événements Familiaux
          </button>
          <button
            onClick={() => setSelectedTab('parentalite')}
            className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 transition-all ${
              selectedTab === 'parentalite' 
                ? 'bg-rose-500 text-white shadow-sm' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            Parentalité & Maternité
          </button>
          <button
            onClick={() => setSelectedTab('enfant')}
            className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 transition-all ${
              selectedTab === 'enfant' 
                ? 'bg-amber-500 text-white shadow-sm' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            Enfant & Scolaire
          </button>
          <button
            onClick={() => setSelectedTab('infos')}
            className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 transition-all ${
              selectedTab === 'infos' 
                ? 'bg-gray-800 text-white shadow-sm' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            Modèle de Demande
          </button>
        </div>
      </div>

      {/* RENDER DATA */}
      {selectedTab !== 'infos' && (
        <div className="space-y-2.5">
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 text-center text-gray-400 font-semibold text-xs">
              <i className="fa-solid fa-face-frown text-xl mb-2 block text-gray-300"></i>
              Aucun résultat pour cette recherche.
            </div>
          ) : (
            filteredItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <div 
                  key={item.id} 
                  className={`bg-white rounded-[2rem] border border-gray-100 shadow-sm transition-all overflow-hidden ${
                    isExpanded ? 'ring-1 ring-red-200 shadow-md' : 'hover:shadow-md'
                  }`}
                >
                  {/* Item Header */}
                  <div 
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="p-4 flex justify-between items-center gap-3 cursor-pointer select-none"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${
                          item.category === 'famille' ? 'bg-red-500' :
                          item.category === 'parentalite' ? 'bg-rose-500' : 'bg-amber-500'
                        }`}></span>
                        <span className="text-[7.5px] font-black uppercase tracking-wider text-gray-400">
                          {item.category === 'famille' ? 'Événement familial' :
                           item.category === 'parentalite' ? 'Parentalité / Maternité' : 'Garde / Scolarité'}
                        </span>
                        {item.necessiteService ? (
                          <span className="bg-amber-50 text-amber-600 text-[6.5px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                            Nécessités de Service
                          </span>
                        ) : (
                          <span className="bg-emerald-50 text-emerald-600 text-[6.5px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                            De Plein Droit
                          </span>
                        )}
                      </div>
                      <h3 className="font-black text-gray-800 text-[11px] leading-snug tracking-tight">
                        {item.pour}
                      </h3>
                    </div>
                    
                    <div className="text-right shrink-0 flex flex-col items-end gap-1">
                      <span className="bg-red-50 text-[#E30613] text-[9.5px] font-black px-2.5 py-1 rounded-xl">
                        {item.droit.replace(' (ouvrables)', '')}
                      </span>
                      <i className={`fa-solid fa-chevron-down text-gray-300 text-[9px] transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}></i>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-gray-50 bg-gray-50/50 space-y-3">
                      <div className="grid grid-cols-2 gap-3 text-[10px]">
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100">
                          <span className="text-gray-400 font-bold block uppercase text-[7.5px] tracking-wider mb-0.5">Délai d'octroi</span>
                          <span className="text-gray-700 font-black leading-tight">{item.delai}</span>
                        </div>
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100">
                          <span className="text-gray-400 font-bold block uppercase text-[7.5px] tracking-wider mb-0.5">Régime juridique</span>
                          <span className={`font-black leading-tight ${item.necessiteService ? 'text-amber-600' : 'text-emerald-600'}`}>
                            {item.necessiteService ? 'Nécessités de service' : 'De plein droit'}
                          </span>
                        </div>
                      </div>

                      {!item.necessiteService && (
                        <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-[9px] leading-relaxed text-emerald-800 font-semibold flex items-start gap-2">
                          <i className="fa-solid fa-file-circle-exclamation text-emerald-600 mt-0.5 shrink-0"></i>
                          <div>
                            <strong className="text-emerald-900 font-black block uppercase text-[7.5px] tracking-wider mb-0.5">Justificatif requis :</strong>
                            Cette absence est de plein droit. Veille à joindre tes justificatifs réglementaires dans les plus brefs délais !
                          </div>
                        </div>
                      )}

                      {item.notes && (
                        <div className="bg-white p-3 rounded-xl border border-gray-100 text-[9px] leading-relaxed text-gray-600 font-semibold">
                          <strong className="text-gray-800 font-black block uppercase text-[7px] tracking-wider mb-1">Précisions CGT :</strong>
                          {item.notes}
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSelectAsaForLetter(item)}
                          className="flex-1 bg-red-50 hover:bg-red-100 text-[#E30613] py-2 px-3 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                        >
                          <i className="fa-solid fa-file-pen text-xs"></i>
                          Préparer le courrier
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* DETAILED INFORMATION / RECOURS / MODÈLE FORM */}
      {(selectedTab === 'all' || selectedTab === 'infos') && (
        <div className="space-y-4">
          {/* CGT RECOURS CARD */}
          <div className="bg-white rounded-[2rem] border border-gray-100 p-5 shadow-sm space-y-4">
            <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#E30613] rounded-full"></span>
              <span>Vos Droits & Recours face à la Direction</span>
            </h3>

            <div className="space-y-3 text-[10px] leading-relaxed text-gray-600 font-semibold">
              <div className="flex gap-3 items-start bg-red-50/40 p-3 rounded-2xl border border-red-50/50">
                <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-600 shrink-0 mt-0.5">
                  <i className="fa-solid fa-scale-balanced text-xs"></i>
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-[10.5px] uppercase">Motivation obligatoire des refus</h4>
                  <p className="mt-0.5">
                    Le refus d'octroi d'une ASA motivé par les "nécessités de service" <strong>doit être écrit et dûment argumenté</strong>. L'établissement ne peut pas se contenter d'un refus oral ou d'une mention laconique !
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start bg-amber-50/40 p-3 rounded-2xl border border-amber-50/50">
                <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                  <i className="fa-solid fa-plane-departure text-xs"></i>
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-[10.5px] uppercase">Déplacement Outre-Mer ou Métropole</h4>
                  <p className="mt-0.5">
                    Pour les ASA de décès (conjoint, enfant, fratrie, parents), si vous devez effectuer un déplacement vers l'outre-mer ou depuis l'outre-mer vers la métropole (ou dans un pays de résidence différent), vous bénéficiez légalement d'une <strong>majoration automatique de 2 jours d'ASA supplémentaires</strong> !
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start bg-emerald-50/40 p-3 rounded-2xl border border-emerald-50/50">
                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                  <i className="fa-solid fa-file-shield text-xs"></i>
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-[10.5px] uppercase text-emerald-800">Justificatifs pour les ASA de Plein Droit</h4>
                  <p className="mt-0.5 text-emerald-700">
                    Pour chaque autorisation d'absence de plein droit, il est impératif de <strong>fournir et joindre les justificatifs requis dans les plus brefs délais</strong> afin de valider réglementairement votre situation.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 shrink-0 mt-0.5">
                  <i className="fa-solid fa-clock text-xs"></i>
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-[10.5px] uppercase">Prise par journées ou demi-journées</h4>
                  <p className="mt-0.5">
                    Les ASA peuvent être fractionnées en journées complètes ou demi-journées selon les besoins de l'agent.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* LETTER GENERATOR FORM */}
          <div id="letter-generator-form" className="bg-white rounded-[2rem] border border-gray-100 p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-4 bg-gray-800 rounded-full"></span>
                <span>Générateur de Demande d'ASA</span>
              </h3>
              <span className="bg-gray-100 text-gray-600 text-[7px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                CH de Béthune
              </span>
            </div>

            <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
              Remplis les champs ci-dessous pour générer instantanément un courrier officiel de demande d'ASA à copier pour l'envoyer par mail ou courrier à ta hiérarchie.
            </p>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Prénom</label>
                <input
                  type="text"
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  placeholder="Jean"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Nom</label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  placeholder="Dupont"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Service / Unité</label>
                <input
                  type="text"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  placeholder="Ex: Urgences, Gériatrie..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Grade / Fonction</label>
                <input
                  type="text"
                  value={formData.fonction}
                  onChange={(e) => setFormData({ ...formData, fonction: e.target.value })}
                  placeholder="Ex: Aide-soignant, IDE..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Destinataire</label>
              <select
                value={formData.destinataire}
                onChange={(e) => setFormData({ ...formData, destinataire: e.target.value })}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
              >
                <option value="Monsieur le Directeur Général du CH de Béthune (S/C de mon cadre de santé)">Directeur Général du CH (S/C du cadre)</option>
                <option value="Monsieur le Cadre Supérieur de Santé / Cadre de service">Cadre de service / Cadre Supérieur</option>
                <option value="Madame la Directrice des Ressources Humaines du CH de Béthune">Direction des Ressources Humaines (DRH)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Motif de l'absence</label>
              <input
                type="text"
                value={formData.motif}
                onChange={(e) => setFormData({ ...formData, motif: e.target.value })}
                placeholder="Ex: autorisation spéciale d'absence pour : Décès de mon conjoint"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Date de début</label>
                <input
                  type="date"
                  value={formData.dateDebut}
                  onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Date de fin</label>
                <input
                  type="date"
                  value={formData.dateFin}
                  onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Précision durée (Optionnel)</label>
              <input
                type="text"
                value={formData.precisionDuree}
                onChange={(e) => setFormData({ ...formData, precisionDuree: e.target.value })}
                placeholder="Ex: à hauteur de 5 jours ou 1h par jour"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            {/* LETTER PREVIEW */}
            <div className="bg-gray-900 text-gray-100 p-4 rounded-2xl font-mono text-[9px] leading-relaxed relative overflow-hidden shadow-inner">
              <div className="absolute top-2 right-2 flex gap-1">
                <button
                  onClick={handleCopyText}
                  className="bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-lg transition-all"
                  title="Copier le texte"
                >
                  {isCopied ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[8px] font-black uppercase">
                      <i className="fa-solid fa-check"></i> Copié !
                    </span>
                  ) : (
                    <span>
                      <i className="fa-solid fa-copy mr-1"></i> Copier
                    </span>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap select-all pr-12">{letterText}</pre>
            </div>

            <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-100 flex items-start gap-2.5 text-[9.5px] leading-normal text-amber-800 font-semibold">
              <i className="fa-solid fa-circle-info text-amber-600 mt-0.5 shrink-0"></i>
              <div>
                <span className="font-black block text-amber-900 uppercase">Comment l'envoyer ?</span>
                1. Copie le texte ci-dessus.<br />
                2. Colle-le dans un mail professionnel (adresse e-mail de la CGT du CH de Béthune) ou imprime-le.<br />
                3. Transmets-le à ta hiérarchie en joignant le justificatif requis.<br />
                4. Conserve une copie ou preuve d'envoi. En cas de refus injustifié, contacte tes représentants CGT au CHU !
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutorisationsAbsence;
