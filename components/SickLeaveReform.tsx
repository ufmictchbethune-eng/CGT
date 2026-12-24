import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types.ts';

interface MonthData {
  num: number;
  label: string;
  status: 'plein' | 'orange' | 'demi';
  details: string;
}

interface YearData {
  yearLabel: string;
  months: MonthData[];
}

interface LeaveType {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  icon: string;
  colorClass: string;
  badgeColor: string;
  maxDuration: string;
  years: YearData[];
  rules: string[];
  notes?: string;
}

const SickLeaveReform: React.FC<{ state: AppState }> = ({ state }) => {
  const navigate = useNavigate();
  
  // Define leave types data exactly matching the physical flyer
  const leaveTypes: LeaveType[] = useMemo(() => [
    {
      id: 'cmo',
      name: 'Congé Maladie Ordinaire',
      shortName: 'Maladie Ordinaire',
      subtitle: 'Pour les affections courantes, hors CLM/CLD',
      icon: 'fa-user-doctor',
      colorClass: 'bg-blue-50 text-blue-600 border-blue-100',
      badgeColor: 'bg-blue-600 text-white',
      maxDuration: '1 an maximum',
      years: [
        {
          yearLabel: 'Unique Année (12 mois)',
          months: [
            { num: 1, label: '1er mois', status: 'plein', details: 'Plein traitement (100% de la rémunération indiciaire de base). Limité à 90 jours cumulés (consécutifs ou non) sur 12 mois glissants.' },
            { num: 2, label: '2e mois', status: 'plein', details: 'Plein traitement (100% de la rémunération indiciaire de base). Limité à 90 jours cumulés (consécutifs ou non) sur 12 mois glissants.' },
            { num: 3, label: '3e mois', status: 'plein', details: 'Plein traitement (100% de la rémunération indiciaire de base). Limité à 90 jours cumulés (consécutifs ou non) sur 12 mois glissants.' },
            { num: 4, label: '4e mois', status: 'orange', details: 'Demi-traitement (50% de l’indice de base) + Complément C.G.O.S. (pendant 150 jours max sur l’année, couvrant 45% de la perte de traitement).' },
            { num: 5, label: '5e mois', status: 'orange', details: 'Demi-traitement (50% de l’indice de base) + Complément C.G.O.S. (pendant 150 jours max sur l’année, couvrant 45% de la perte de traitement).' },
            { num: 6, label: '6e mois', status: 'orange', details: 'Demi-traitement (50% de l’indice de base) + Complément C.G.O.S. (pendant 150 jours max sur l’année, couvrant 45% de la perte de traitement).' },
            { num: 7, label: '7e mois', status: 'demi', details: 'Demi-traitement uniquement (50% de la rémunération indiciaire de base, sans complément CGOS).' },
            { num: 8, label: '8e mois', status: 'demi', details: 'Demi-traitement uniquement (50% de la rémunération indiciaire de base, sans complément CGOS).' },
            { num: 9, label: '9e mois', status: 'demi', details: 'Demi-traitement uniquement (50% de la rémunération indiciaire de base, sans complément CGOS).' },
            { num: 10, label: '10e mois', status: 'demi', details: 'Demi-traitement uniquement (50% de la rémunération indiciaire de base, sans complément CGOS).' },
            { num: 11, label: '11e mois', status: 'demi', details: 'Demi-traitement uniquement (50% de la rémunération indiciaire de base, sans complément CGOS).' },
            { num: 12, label: '12e mois', status: 'demi', details: 'Demi-traitement uniquement (50% de la rémunération indiciaire de base, sans complément CGOS).' },
          ]
        }
      ],
      rules: [
        'Après 6 mois consécutifs d’arrêt : prolongation en maladie ordinaire durant les 6 mois suivants, ou passage en congé de longue maladie (CLM) ou de longue durée (CLD) après avis du Comité Médical.',
        'La règle des "90 jours" : Le plein traitement est garanti pour 90 jours cumulés sur 12 mois glissants. Dès le 91e jour d’absence, vous basculez à demi-traitement.',
        'Attention au jour de carence : Chaque nouvel arrêt maladie génère un jour de carence non rémunéré, sauf cas très particuliers (accident de travail, affection de longue durée sous conditions, etc.).'
      ],
      notes: '* Les 3 premiers mois sont de 90 jours cumulés (consécutifs ou non) sur 12 mois glissants. ** Couverture complémentaire CGOS à 45% sous conditions (pendant 150 jours max).'
    },
    {
      id: 'clm',
      name: 'Congé Longue Maladie (CLM)',
      shortName: 'Longue Maladie',
      subtitle: 'Affections de gravité moyenne (octroyé par tranches de 3 à 6 mois)',
      icon: 'fa-briefcase-medical',
      colorClass: 'bg-purple-50 text-purple-600 border-purple-100',
      badgeColor: 'bg-purple-600 text-white',
      maxDuration: '3 ans maximum',
      years: [
        {
          yearLabel: '1ère Année (Mois 1-12)',
          months: Array.from({ length: 12 }, (_, i) => ({
            num: i + 1,
            label: `${i + 1}e mois`,
            status: 'plein' as const,
            details: 'Plein traitement (100% de la rémunération indiciaire de base). Garanti sur toute la première année du CLM.'
          }))
        },
        {
          yearLabel: '2ème Année (Mois 13-24)',
          months: [
            ...Array.from({ length: 4 }, (_, i) => ({
              num: i + 13,
              label: `${i + 13}e mois`,
              status: 'orange' as const,
              details: 'Demi-traitement + Complément C.G.O.S. (couvrant 45% de la perte de traitement, sous réserve d’affiliation et de droits CGOS disponibles).'
            })),
            ...Array.from({ length: 8 }, (_, i) => ({
              num: i + 17,
              label: `${i + 17}e mois`,
              status: 'demi' as const,
              details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS).'
            }))
          ]
        },
        {
          yearLabel: '3ème Année (Mois 25-36)',
          months: [
            ...Array.from({ length: 4 }, (_, i) => ({
              num: i + 25,
              label: `${i + 25}e mois`,
              status: 'orange' as const,
              details: 'Demi-traitement + Complément C.G.O.S. (couvrant 45% de la perte de traitement, sous réserve d’affiliation et de droits CGOS disponibles).'
            })),
            ...Array.from({ length: 8 }, (_, i) => ({
              num: i + 29,
              label: `${i + 29}e mois`,
              status: 'demi' as const,
              details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS).'
            }))
          ]
        }
      ],
      rules: [
        'Octroyé ou renouvelé par périodes de 3 à 6 mois sur proposition de la médecine agréée et après avis obligatoire du Comité Médical.',
        'La maladie doit nécessiter un traitement et des soins prolongés, et présenter un caractère invalidant.',
        'En fin de droits (après 3 ans), l’agent peut être réintégré, mis en disponibilité d’office pour raison de santé, ou mis à la retraite pour invalidité si reconnu inapte définitivement.'
      ],
      notes: '* Les périodes à plein traitement et demi-traitement sont cumulées sur l’ensemble de la carrière pour une même affection.'
    },
    {
      id: 'cld-non-imputable',
      name: 'CLD non imputable au service',
      shortName: 'CLD classique',
      subtitle: 'Concerne 5 pathologies spécifiques graves (Arrêté du 01/10/1997)',
      icon: 'fa-hospital',
      colorClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      badgeColor: 'bg-indigo-600 text-white',
      maxDuration: '5 ans maximum',
      years: [
        {
          yearLabel: 'Années 1 à 3 (Mois 1 à 36)',
          months: Array.from({ length: 12 }, (_, i) => ({
            num: i + 1,
            label: `Mois 1-36`,
            status: 'plein' as const,
            details: 'Plein traitement (100% de la rémunération indiciaire de base). Garanti pendant les 3 premières années complètes (36 mois).'
          }))
        },
        {
          yearLabel: '4ème Année (Mois 37-48)',
          months: [
            ...Array.from({ length: 4 }, (_, i) => ({
              num: i + 37,
              label: `${i + 37}e mois`,
              status: 'orange' as const,
              details: 'Demi-traitement + Complément C.G.O.S. (couvrant 45% de la perte de traitement, sous réserve d’affiliation et de droits CGOS).'
            })),
            ...Array.from({ length: 8 }, (_, i) => ({
              num: i + 41,
              label: `${i + 41}e mois`,
              status: 'demi' as const,
              details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS).'
            }))
          ]
        },
        {
          yearLabel: '5ème Année (Mois 49-60)',
          months: [
            ...Array.from({ length: 4 }, (_, i) => ({
              num: i + 49,
              label: `${i + 49}e mois`,
              status: 'orange' as const,
              details: 'Demi-traitement + Complément C.G.O.S. (couvrant 45% de la perte de traitement, sous réserve d’affiliation et de droits CGOS).'
            })),
            ...Array.from({ length: 8 }, (_, i) => ({
              num: i + 53,
              label: `${i + 53}e mois`,
              status: 'demi' as const,
              details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS).'
            }))
          ]
        }
      ],
      rules: [
        'Le CLD est réservé exclusivement à 5 affections spécifiques : Tuberculose active, Maladies mentales, Affections cancéreuses, Poliomyélite antérieure aiguë, et Déficit immunitaire grave et acquis.',
        'L’agent est placé d’office ou à sa demande en CLD après avoir consommé 1 an de CLM à plein traitement (ce premier an de CLM est alors requalifié et déduit de la période totale du CLD).',
        'L’avis favorable du Comité Médical (ou Conseil Médical) est indispensable pour l’obtention et chaque renouvellement.'
      ],
      notes: '* Les 5 maladies concernées sont fixées réglementairement par l’arrêté du 01/10/1997.'
    },
    {
      id: 'cld-imputable',
      name: 'CLD imputable au service',
      shortName: 'CLD Travail',
      subtitle: 'Les 5 pathologies reconnues comme imputables au service',
      icon: 'fa-circle-exclamation',
      colorClass: 'bg-red-50 text-red-600 border-red-100',
      badgeColor: 'bg-red-600 text-white',
      maxDuration: '8 ans maximum',
      years: [
        {
          yearLabel: 'Années 1 à 5 (Mois 1 à 60)',
          months: Array.from({ length: 12 }, (_, i) => ({
            num: i + 1,
            label: `Mois 1-60`,
            status: 'plein' as const,
            details: 'Plein traitement (100% de la rémunération indiciaire de base). Garanti pendant les 5 premières années de la maladie imputable au service (60 mois).'
          }))
        },
        {
          yearLabel: '6ème Année (Mois 61-72)',
          months: [
            ...Array.from({ length: 4 }, (_, i) => ({
              num: i + 61,
              label: `${i + 61}e mois`,
              status: 'orange' as const,
              details: 'Demi-traitement + Complément C.G.O.S. (couvrant 45% de la perte de traitement, sous réserve d’affiliation).'
            })),
            ...Array.from({ length: 8 }, (_, i) => ({
              num: i + 65,
              label: `${i + 65}e mois`,
              status: 'demi' as const,
              details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS).'
            }))
          ]
        },
        {
          yearLabel: '7ème Année (Mois 73-84)',
          months: [
            ...Array.from({ length: 4 }, (_, i) => ({
              num: i + 73,
              label: `${i + 73}e mois`,
              status: 'orange' as const,
              details: 'Demi-traitement + Complément C.G.O.S. (couvrant 45% de la perte de traitement, sous réserve d’affiliation).'
            })),
            ...Array.from({ length: 8 }, (_, i) => ({
              num: i + 77,
              label: `${i + 77}e mois`,
              status: 'demi' as const,
              details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS).'
            }))
          ]
        },
        {
          yearLabel: '8ème Année (Mois 85-96)',
          months: Array.from({ length: 12 }, (_, i) => ({
            num: i + 85,
            label: `${i + 85}e mois`,
            status: 'demi' as const,
            details: 'Demi-traitement seul (50% de la rémunération indiciaire de base, sans complément CGOS). Garanti sur toute la dernière année (Mois 85 à 96).'
          }))
        }
      ],
      rules: [
        'Concerne les mêmes 5 groupes de pathologies, mais lorsqu’elles sont contractées dans l’exercice des fonctions (imputables au service).',
        'Offre la couverture la plus protectrice avec 5 ans à plein traitement garantis par l’institution.',
        'La reconnaissance de l’imputabilité au service nécessite un dossier administratif rigoureux et l’évaluation du Conseil Médical.'
      ],
      notes: '* Ce statut protège au maximum l’agent face aux pathologies contractées à cause des conditions de travail.'
    }
  ], []);

  const [activeTab, setActiveTab] = useState<string>('cmo');
  const [selectedMonth, setSelectedMonth] = useState<MonthData | null>(null);

  const selectedLeave = useMemo(() => {
    return leaveTypes.find(t => t.id === activeTab) || leaveTypes[0];
  }, [activeTab, leaveTypes]);

  // Set default selected month when tab changes
  React.useEffect(() => {
    setSelectedMonth(selectedLeave.years[0].months[0]);
  }, [activeTab, selectedLeave]);

  return (
    <div className="space-y-8 animate-fadeIn pb-24 pt-2">
      {/* Header */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Comprendre les arrêts maladie</h2>
        <div className="w-10"></div>
      </div>

      {/* Intro Description */}
      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-4">
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-red-50 text-[#E30613] rounded-2xl flex items-center justify-center text-xl shadow-inner">
            <i className="fa-solid fa-hospital-user"></i>
          </div>
          <div>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] block">Guide Interactif FPH</span>
            <h1 className="text-xl font-black text-gray-900 leading-none uppercase tracking-tighter">Mes droits face à l'arrêt maladie</h1>
          </div>
        </div>
        <p className="text-[11px] font-bold text-gray-600 leading-relaxed text-justify">
          Découvrez la durée maximale de votre couverture, le maintien de votre salaire, l'impact du complément C.G.O.S. (Comité de Gestion des Œuvres Sociales) et les règles réglementaires de la Fonction Publique Hospitalière (FPH). Sélectionnez votre type de congé ci-dessous pour voir la grille interactive détaillée mois par mois.
        </p>
      </div>

      {/* Reciprocal Link to Salary Loss Calculator */}
      <div className="bg-gradient-to-br from-[#E30613]/5 to-[#E30613]/10 border border-red-100/50 p-6 rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex gap-3 items-center">
          <div className="w-10 h-10 bg-red-100 text-[#E30613] rounded-2xl flex items-center justify-center text-sm">
            <i className="fa-solid fa-calculator animate-pulse"></i>
          </div>
          <div className="space-y-0.5 text-left">
            <span className="text-[9px] font-black text-[#E30613] uppercase tracking-wider block">Calculateur Perte de Salaire</span>
            <span className="text-[10px] font-bold text-gray-600">Estimez la perte financière réelle en fonction de vos arrêts.</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/calculateur-maladie')}
          className="bg-[#E30613] hover:bg-red-700 text-white px-5 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-md shrink-0"
        >
          Calculer mes pertes
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center">
        {leaveTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveTab(type.id)}
            className={`px-4 py-3 rounded-full text-[9px] font-black uppercase tracking-widest transition-all active:scale-95 border ${
              activeTab === type.id
                ? 'bg-[#E30613] text-white border-[#E30613] shadow-md shadow-red-100'
                : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'
            }`}
          >
            {type.shortName}
          </button>
        ))}
      </div>

      {/* Selected Leave Detail Panel */}
      <div className="bg-white p-8 rounded-[3.5rem] shadow-xl border border-gray-100 space-y-6">
        <div className="flex justify-between items-start border-b border-gray-50 pb-5">
          <div className="space-y-1">
            <span className="text-[8px] font-black text-red-500 uppercase tracking-[0.22em] block">Fiche Synthétique</span>
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight leading-tight">{selectedLeave.name}</h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase">{selectedLeave.subtitle}</p>
          </div>
          <span className="bg-gray-100 text-gray-700 text-[8px] font-black uppercase px-3 py-1.5 rounded-full tracking-widest shrink-0">
            {selectedLeave.maxDuration}
          </span>
        </div>

        {/* Visual Interactive Timeline Grid */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Grille d'Évolution Mensuelle :</span>
            <span className="text-[8px] text-gray-400 italic">Cliquer sur un mois pour voir les détails de paye</span>
          </div>

          <div className="space-y-6">
            {selectedLeave.years.map((year, yearIdx) => (
              <div key={yearIdx} className="space-y-2 bg-gray-50/50 p-4 rounded-3xl border border-gray-100">
                <span className="text-[9px] font-black text-gray-600 uppercase tracking-wider block px-2">
                  {year.yearLabel}
                </span>
                
                <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2">
                  {year.months.map((month, monthIdx) => {
                    const isSelected = selectedMonth?.num === month.num && selectedLeave.years.indexOf(year) === selectedLeave.years.findIndex(y => y.yearLabel === year.yearLabel);
                    
                    let bgClass = '';
                    let borderClass = '';
                    let textClass = 'text-white';

                    if (month.status === 'plein') {
                      bgClass = 'bg-emerald-500 hover:bg-emerald-600';
                      borderClass = isSelected ? 'ring-4 ring-emerald-100 border-2 border-emerald-700' : 'border border-emerald-600/10';
                    } else if (month.status === 'orange') {
                      bgClass = 'bg-amber-500 hover:bg-amber-600';
                      borderClass = isSelected ? 'ring-4 ring-amber-100 border-2 border-amber-700' : 'border border-amber-600/10';
                    } else {
                      bgClass = 'bg-red-500 hover:bg-red-600';
                      borderClass = isSelected ? 'ring-4 ring-red-100 border-2 border-red-700' : 'border border-red-600/10';
                    }

                    return (
                      <button
                        key={monthIdx}
                        onClick={() => setSelectedMonth(month)}
                        className={`h-11 rounded-xl flex flex-col items-center justify-center font-black transition-all active:scale-95 ${bgClass} ${textClass} ${borderClass}`}
                        title={month.details}
                      >
                        <span className="text-[9px] leading-none uppercase tracking-tighter">
                          {month.label.split(' ')[0]}
                        </span>
                        <span className="text-[8px] opacity-60 font-medium">
                          {month.label.split(' ')[1] || 'mois'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Month Details Box */}
          {selectedMonth && (
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100 space-y-3 animate-fadeIn relative overflow-hidden">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  selectedMonth.status === 'plein' ? 'bg-emerald-500' : selectedMonth.status === 'orange' ? 'bg-amber-500' : 'bg-red-500'
                }`}></span>
                <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">
                  Détail du {selectedMonth.label} :
                </span>
                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider ml-auto ${
                  selectedMonth.status === 'plein' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : selectedMonth.status === 'orange' 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-red-100 text-red-800'
                }`}>
                  {selectedMonth.status === 'plein' ? 'Plein Traitement' : selectedMonth.status === 'orange' ? 'Demi-Traitement + CGOS' : 'Demi-Traitement'}
                </span>
              </div>
              <p className="text-[11px] font-bold text-gray-600 leading-relaxed text-justify">
                {selectedMonth.details}
              </p>
            </div>
          )}

          {/* Legend */}
          <div className="border-t border-gray-50 pt-5 space-y-3">
            <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider block">Légende de la rémunération :</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-start gap-2.5 p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
                <span className="w-4 h-4 rounded-full bg-emerald-500 shrink-0 mt-0.5"></span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-black text-emerald-900 uppercase block">Plein Traitement</span>
                  <span className="text-[8px] text-emerald-700 font-bold leading-tight block">Maintien de 100% de la rémunération indiciaire de base.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-amber-50/50 rounded-2xl border border-amber-100/50">
                <span className="w-4 h-4 rounded-full bg-amber-500 shrink-0 mt-0.5"></span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-black text-amber-900 uppercase block">Demi + Complément CGOS</span>
                  <span className="text-[8px] text-amber-700 font-bold leading-tight block">Traitement à 50% + aide du CGOS couvrant 45% des pertes (pendant 150j max).</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-red-50/50 rounded-2xl border border-red-100/50">
                <span className="w-4 h-4 rounded-full bg-red-500 shrink-0 mt-0.5"></span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-black text-red-900 uppercase block">Demi-Traitement Seul</span>
                  <span className="text-[8px] text-red-700 font-bold leading-tight block">Versement de seulement 50% de l’indice. Perte financière critique.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory notes & Details of rules */}
        <div className="space-y-3 pt-4 border-t border-gray-50">
          <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block">Règles réglementaires importantes :</span>
          <ul className="space-y-2.5">
            {selectedLeave.rules.map((rule, idx) => (
              <li key={idx} className="text-[10px] font-bold text-gray-600 leading-relaxed flex gap-2.5 items-start bg-gray-50 p-3 rounded-2xl">
                <i className="fa-solid fa-circle-info text-[#E30613] text-[9px] mt-0.5 shrink-0"></i>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          {selectedLeave.notes && (
            <p className="text-[8px] text-gray-400 italic pt-2">{selectedLeave.notes}</p>
          )}
        </div>
      </div>

      {/* CGOS FOCUS CARD */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50/40 p-8 rounded-[3rem] border border-amber-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 text-white rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-gift text-lg"></i>
          </div>
          <div>
            <span className="text-[8px] font-black text-amber-600 uppercase tracking-[0.2em] block">Comité d'Œuvres Sociales</span>
            <h4 className="font-black text-xs uppercase text-gray-900 tracking-tight">Le Complément C.G.O.S. en détails</h4>
          </div>
        </div>
        <div className="space-y-2 text-[10px] font-bold text-gray-600 leading-relaxed text-justify">
          <p>
            Le C.G.O.S. (Comité de Gestion des Œuvres Sociales des établissements hospitaliers publics) verse une aide financière complémentaire en cas de maladie à demi-traitement pour compenser en partie la perte de salaire.
          </p>
          <p className="bg-white/80 p-3.5 rounded-xl border border-amber-100/50">
            <span className="text-amber-700 font-black">Conditions d'accès :</span> Être titulaire, stagiaire ou contractuel (avec au moins 6 mois d'ancienneté continue au moment de l'arrêt). L'aide couvre <span className="text-[#E30613] font-black">45% de la perte de salaire brut</span> et est versée dans la limite d’un cumul de <span className="text-[#E30613] font-black">150 jours</span> par année civile ou par arrêt maladie de longue durée. Elle n'est pas automatique : vous devez en faire la demande via votre espace CGOS avec votre bulletin de salaire à demi-traitement.
          </p>
        </div>
      </div>

      {/* PATHOLOGY DETAILS FOR CLD */}
      <div className="bg-white p-8 rounded-[3rem] shadow-md border border-gray-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-list-check text-lg"></i>
          </div>
          <h4 className="font-black text-xs uppercase text-gray-900 tracking-tight">Les 5 groupes de pathologies du CLD</h4>
        </div>
        <p className="text-[10px] text-gray-400 uppercase font-black tracking-wider leading-none">Décret national - Arrêté du 01/10/1997 :</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {[
            'Tuberculose active',
            'Maladies mentales',
            'Affections cancéreuses (Cancers)',
            'Poliomyélite antérieure aiguë',
            'Déficit immunitaire grave et acquis (SIDA, etc.)'
          ].map((item, idx) => (
            <div key={idx} className="flex gap-2 items-center bg-gray-50 p-3 rounded-2xl border border-gray-100">
              <span className="w-5 h-5 rounded-full bg-[#E30613] text-white flex items-center justify-center font-black text-[9px] shrink-0">{idx + 1}</span>
              <span className="text-[10px] font-bold text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* POSITION CGT */}
      <div className="bg-[#1A1F25] p-10 rounded-[3.5rem] text-white shadow-2xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#E30613] rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-bullhorn text-lg"></i>
          </div>
          <h4 className="font-black text-lg uppercase italic">La CGT dit NON !</h4>
        </div>
        
        <div className="space-y-4 text-xs font-medium leading-relaxed opacity-80">
          <p>
            Les réformes successives menées par les gouvernements visent à pénaliser les personnels hospitaliers lorsqu'ils tombent malades (jours de carence, réduction du traitement de base à 90% ou 50%, hold-up sur les primes, etc.). C'est une insulte inacceptable pour les agents qui se donnent corps et âme pour faire tourner l'Hôpital public !
          </p>
          <p>
            Pour la CGT, la maladie n'est pas un choix, c'est un risque social qui doit être couvert à 100% ! Nous exigeons :
          </p>
          <ul className="space-y-3 pl-2">
            <li className="flex gap-3"><i className="fa-solid fa-circle-xmark text-red-500 mt-1 shrink-0"></i> L'abrogation pure et simple de tous les jours de carence à l'Hôpital public.</li>
            <li className="flex gap-3"><i className="fa-solid fa-circle-xmark text-red-500 mt-1 shrink-0"></i> Le maintien à 100% du salaire et des primes (y compris la prime de service) sans aucune baisse d'indice.</li>
            <li className="flex gap-3"><i className="fa-solid fa-circle-xmark text-red-500 mt-1 shrink-0"></i> L'amélioration des droits au CGOS pour couvrir 100% des pertes financières.</li>
          </ul>
          <p className="pt-4 font-black italic text-red-400">
            Une question ou besoin d'être défendu face à un refus ou une perte de salaire ? Contacte immédiatement tes délégués CGT CH de Béthune ou viens nous voir au local de ton site !
          </p>
        </div>
      </div>

      <div className="text-center py-6">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • PROTECTION SOCIALE</p>
      </div>
    </div>
  );
};

export default SickLeaveReform;
