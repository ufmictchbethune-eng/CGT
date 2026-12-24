
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AppState } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList, Bar, ComposedChart, ReferenceArea, BarChart, ReferenceLine, Area, AreaChart } from 'recharts';

interface ChiffresProps {
  state: AppState;
}

const ETP_DATA = [
  { year: '2009', etp: 10779, pop: 1230820 },
  { year: '2010', etp: 10779, pop: 1243641 },
  { year: '2011', etp: 10853, pop: 1260226, ratio: 60.3, budget: 793500000 },
  { year: '2012', etp: 11144, pop: 1279343, ratio: 60, budget: 801500000 },
  { year: '2013', etp: 11153, pop: 1298562, ratio: 60, budget: 805400000 },
  { year: '2014', etp: 11441, pop: 1317668, ratio: 59, budget: 834000000 },
  { year: '2015', etp: 11402, pop: 1335103 },
  { year: '2016', etp: 11293, pop: 1348183 },
  { year: '2017', etp: 11222, pop: 1362672 },
  { year: '2018', etp: 11178, pop: 1380672 },
  { year: '2019', etp: 11149, pop: 1400039 },
  { year: '2020', etp: 11205, pop: 1415223 },
  { year: '2021', etp: 11471, pop: 1434367, at: 883, beds: 2349, places: 563 },
  { year: '2022', etp: 11533, pop: 1450000, ratio: 57, budget: 1195400000, at: 981 },
  { year: '2023', etp: 11609, pop: 1470000, ratio: 55.7, budget: 1283200000, at: 1039 },
  { year: '2024', etp: 11653, pop: 1490000, ratio: 55.6, budget: 1333400000, at: 1063, beds: 2230, places: 765 },
  { year: '2025', etp: 11889, pop: 1510000, ratio: 55, budget: 1716280053 },
];

const ACTIVITY_DATA = [
  { year: '2017', stays: 280000, consults: 840000, etp: 11222 },
  { year: '2018', stays: 280000, consults: 870000, etp: 11178 },
  { year: '2019', stays: 290000, consults: 900000, etp: 11149 },
  { year: '2020', stays: 260000, consults: 800000, etp: 11205 },
  { year: '2021', stays: 282945, consults: 914680, etp: 11471, beds: 2349, places: 563 },
  { year: '2022', stays: 292420, consults: 939942, etp: 11533 },
  { year: '2023', stays: 306823, consults: 974212, etp: 11609 },
  { year: '2024', stays: 311667, consults: 1012558, etp: 11653, beds: 2230, places: 765 },
];

const DEPARTURE_DATA = [
  {
    year: 'N-1 (2021)',
    'Fins de contrat': 358,
    'Disponibilités': 259,
    'Démissions': 267,
    'Retraites': 183,
    'Congés parentaux': 108,
    'Mutations': 53,
    'Congés sans traitement': 9,
    'Détachements': 23,
    'Décès': 12,
    'Abandons de poste': 6,
    'Fins de période d\'essai': 0,
    'Licenciements / Révocations': 6,
    total: 1288
  },
  {
    year: '2022',
    'Fins de contrat': 89,
    'Disponibilités': 357,
    'Démissions': 275,
    'Retraites': 225,
    'Congés parentaux': 12,
    'Mutations': 40, // Estimation based on gap (user said non précisé)
    'Congés sans traitement': 125,
    'Détachements': 5,
    'Décès': 12,
    'Abandons de poste': 18,
    'Fins de période d\'essai': 73,
    'Licenciements / Révocations': 5,
    total: 1467
  },
  {
    year: '2023',
    'Fins de contrat': 344,
    'Disponibilités': 304,
    'Démissions': 221,
    'Retraites': 280,
    'Congés parentaux': 102,
    'Mutations': 101,
    'Congés sans traitement': 11,
    'Détachements': 25,
    'Décès': 8,
    'Abandons de poste': 8,
    'Fins de période d\'essai': 77,
    'Licenciements / Révocations': 7,
    total: 1507
  }
];

const DEPARTURE_COLORS: Record<string, string> = {
  'Fins de contrat': '#ef4444',
  'Disponibilités': '#f59e0b',
  'Démissions': '#3b82f6',
  'Retraites': '#10b981',
  'Congés parentaux': '#A855F7',
  'Mutations': '#6366f1',
  'Congés sans traitement': '#f43f5e',
  'Détachements': '#8b5cf6',
  'Décès': '#6b7280',
  'Abandons de poste': '#06b6d4',
  'Fins de période d\'essai': '#ec4899',
  'Licenciements / Révocations': '#111827'
};

const FINANCE_DATA = [
  { year: '2021', reimbursement: 31801010, etp: 539, debt: 390000000 },
  { year: '2022', reimbursement: 29623834, etp: 502, debt: 391000000 },
  { year: '2023', reimbursement: 63349230, etp: 1074, debt: 392000000, isWall: true },
  { year: '2024', reimbursement: 34341958, etp: 582, debt: 408000000 },
  { year: '2025*', reimbursement: 35756479, etp: 606, debt: 438000000, isProjected: true },
  { year: '2026*', reimbursement: 38993902, etp: 661, debt: 498000000, isProjected: true },
];

const URGENCES_DATA = [
  { year: '2017', total: 188377 },
  { year: '2018', total: 195363 },
  { year: '2019', total: 197795 },
  { year: '2020', total: 157220 },
  { year: '2021', total: 195566, daily: 536, hospRate: 16 },
  { year: '2022', total: 216198 },
  { year: '2023', total: 220144 },
  { year: '2024', total: 228885, daily: 627, hospRate: 15 },
];

const COTISATIONS_DATA = [
  { year: '1947', sal: 2.00, pat: 5.00, total: 7.00, csg: 0, pop: 40.5 },
  { year: '1950', sal: 2.50, pat: 6.00, total: 8.50, csg: 0, pop: 41.8 },
  { year: '1967', sal: 3.00, pat: 8.50, total: 11.50, csg: 0, pop: 49.5 },
  { year: '1970', sal: 3.00, pat: 9.50, total: 12.50, csg: 0, pop: 50.8 },
  { year: '1975', sal: 3.50, pat: 10.50, total: 14.00, csg: 0, pop: 52.7 },
  { year: '1980', sal: 4.50, pat: 12.80, total: 17.30, csg: 0, pop: 54.1 },
  { year: '1983', sal: 5.10, pat: 12.80, total: 17.90, csg: 0, pop: 54.9 },
  { year: '1985', sal: 5.50, pat: 12.80, total: 18.30, csg: 0, pop: 55.4 },
  { year: '1990', sal: 5.50, pat: 12.80, total: 18.30, csg: 0, pop: 57.0 },
  { year: '1995', sal: 6.80, pat: 12.80, total: 19.60, csg: 0, pop: 58.0 },
  { year: '1996', sal: 6.80, pat: 12.80, total: 19.60, csg: 0, pop: 58.2 },
  { year: '1998', sal: 0.75, pat: 12.80, total: 13.55, csg: 1.1, pop: 58.7 },
  { year: '2000', sal: 0.75, pat: 12.80, total: 13.55, csg: 3.8, pop: 59.2 },
  { year: '2005', sal: 0.75, pat: 12.80, total: 13.55, csg: 3.8, pop: 61.1 },
  { year: '2010', sal: 0.75, pat: 12.80, total: 13.55, csg: 3.8, pop: 63.0 },
  { year: '2017', sal: 0.10, pat: 12.90, total: 13.00, csg: 6.9, pop: 66.8 },
  { year: '2018', sal: 0.00, pat: 13.00, total: 13.00, csg: 6.9, pop: 67.2 },
  { year: '2019', sal: 0.00, pat: 13.00, total: 13.00, csg: 6.9, pop: 67.3 },
  { year: '2023', sal: 0.00, pat: 13.00, total: 13.00, csg: 6.9, pop: 68.1 }
];

const INFLATION_DATA = [
  { year: '2000', inflation: 100, indexPoint: 100, valueEuro: 4.2437 },
  { year: '2002', inflation: 103.5, indexPoint: 101.5, valueEuro: 4.3073 },
  { year: '2005', inflation: 109.2, indexPoint: 104.2, valueEuro: 4.4219 },
  { year: '2008', inflation: 115.8, indexPoint: 107.5, valueEuro: 4.5620 },
  { year: '2010', inflation: 118.4, indexPoint: 109.1, valueEuro: 4.6303 },
  { year: '2012', inflation: 123.1, indexPoint: 109.1, valueEuro: 4.6303 },
  { year: '2014', inflation: 124.6, indexPoint: 109.1, valueEuro: 4.6303 },
  { year: '2016', inflation: 125.1, indexPoint: 109.8, valueEuro: 4.6581 },
  { year: '2017', inflation: 126.4, indexPoint: 110.4, valueEuro: 4.6860 },
  { year: '2019', inflation: 130.2, indexPoint: 110.4, valueEuro: 4.6860 },
  { year: '2021', inflation: 133.5, indexPoint: 110.4, valueEuro: 4.6860 },
  { year: '2022', inflation: 140.4, indexPoint: 114.3, valueEuro: 4.8500 },
  { year: '2023', inflation: 147.3, indexPoint: 116.0, valueEuro: 4.9227 },
  { year: '2024', inflation: 150.5, indexPoint: 116.0, valueEuro: 4.9227 },
];

const BUDGET_SECU_DIST = [
  { name: 'Retraites', budget: 272, color: '#f87171' },
  { name: 'Maladie', budget: 247, color: '#3b82f6' },
  { name: 'Famille', budget: 56, color: '#a855f7' },
  { name: 'Chômage (Fr. Travail)', budget: 45, color: '#0284c7' },
  { name: 'Autonomie', budget: 39, color: '#f59e0b' },
  { name: 'AT-MP', budget: 16, color: '#ec4899' },
  { name: 'Autres', budget: 10, color: '#94a3b8' },
];

const BUDGET_ETAT_DIST = [
  { name: 'Aide Entreprises', budget: 160, color: '#e11d48' },
  { name: 'Éducation', budget: 82, color: '#3b82f6' },
  { name: 'Dette (Intérêts)', budget: 52, color: '#475569' },
  { name: 'Défense', budget: 47, color: '#64748b' },
  { name: 'Écologie/Logement', budget: 45, color: '#16a34a' },
  { name: 'Recherche/Univ', budget: 31, color: '#06b6d4' },
  { name: 'Sécurité/Police', budget: 24, color: '#1e293b' },
  { name: 'Travail/Emploi', budget: 18, color: '#f59e0b' },
  { name: 'Santé (État)', budget: 15, color: '#10b981' },
  { name: 'Justice', budget: 10, color: '#4338ca' },
  { name: 'Culture/Médias', budget: 6, color: '#db2777' },
  { name: 'Autres', budget: 10, color: '#cbd5e1' },
];

const GDP_DATA = [
  { year: '1945', social: 12, wages: 88, profit: 100 },
  { year: '1950', social: 25, wages: 120, profit: 140 },
  { year: '1960', social: 45, wages: 185, profit: 220 },
  { year: '1970', social: 150, wages: 300, profit: 260 },
  { year: '1980', social: 280, wages: 420, profit: 300 },
  { year: '1990', social: 410, wages: 530, profit: 450 },
  { year: '2000', social: 550, wages: 650, profit: 600 },
  { year: '2010', social: 710, wages: 780, profit: 700 },
  { year: '2024', social: 880, wages: 920, profit: 800 }
];

const EMPLOYMENT_DATA = [
  { year: '1979', unemployedCount: 1.3, exemptions: 1.5, socialShare: 11.5 },
  { year: '1985', unemployedCount: 2.4, exemptions: 2.0, socialShare: 13.0 },
  { year: '1990', unemployedCount: 2.3, exemptions: 2.5, socialShare: 14.2 },
  { year: '1995', unemployedCount: 3.0, exemptions: 6.0, socialShare: 15.5 },
  { year: '2000', unemployedCount: 2.6, exemptions: 18.0, socialShare: 16.8 },
  { year: '2005', unemployedCount: 2.7, exemptions: 24.0, socialShare: 18.0 },
  { year: '2010', unemployedCount: 2.9, exemptions: 31.0, socialShare: 19.2 },
  { year: '2015', unemployedCount: 3.6, exemptions: 45.0, socialShare: 20.5 },
  { year: '2020', unemployedCount: 3.8, exemptions: 67.0, socialShare: 21.8 },
  { year: '2024', unemployedCount: 3.0, exemptions: 80.0, socialShare: 23.5 },
];

const Chiffres: React.FC<ChiffresProps> = ({ state }) => {
  let customData: any = {};
  try {
    if (state.config.chiffresData) {
      customData = JSON.parse(state.config.chiffresData);
    }
  } catch (e) {
    console.error("Invalid chiffresData JSON");
  }

  const finalEtpData = customData.ETP_DATA || ETP_DATA;
  const finalActivityData = customData.ACTIVITY_DATA || ACTIVITY_DATA;
  const finalDepartureData = customData.DEPARTURE_DATA || DEPARTURE_DATA;

  const contactEmail = state.config.contactEmail || 'cgt.chbethune@gmail.com';
  const bannerUrl = state.config.contactsBannerUrl || "https://ufmictchbethune-eng.github.io/CGT-CH-BETHUNE";
  const suggestionMail = `mailto:${contactEmail}?subject=Suggestion d'amélioration - Appli Planning Agent&body=Bonjour l'équipe CGT,%0D%0A%0D%0AJ'utilise l'application planning et j'aimerais vous suggérer l'amélioration suivante :%0D%0A%0D%0A[Votre suggestion ici]%0D%0A%0D%0AMerci !`;

  // Calcul de la courbe théorique basée sur la démographie
  const basePop = ETP_DATA[0].pop || 1230820;
  const baseEtp = ETP_DATA[0].etp || 10779;
  const dataWithProjection = ETP_DATA.map(d => {
    const theoreticalEtp = (d.pop && basePop) ? Math.round(baseEtp * (d.pop / basePop)) : undefined;
    return {
      ...d,
      theoreticalEtp,
      gapRange: (d.etp && theoreticalEtp) ? [d.etp, theoreticalEtp] : (theoreticalEtp ? [theoreticalEtp, theoreticalEtp] : undefined)
    };
  });

  const activityWithRequirement = ACTIVITY_DATA.map(ad => {
    const etpInfo = ETP_DATA.find(e => e.year === ad.year);
    const theoreticalEtp = (etpInfo && etpInfo.pop && basePop) ? Math.round(baseEtp * (etpInfo.pop / basePop)) : undefined;
    return { ...ad, theoreticalEtp };
  });

  // Calcul de la courbe théorique des cotisations selon la population
  const cotisationsWithTheory = COTISATIONS_DATA;

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      {/* PHOTO D'ACTUALITÉ ÉLECTORALE EN HAUT */}
      <div className="w-full">
        <img 
          src={bannerUrl} 
          alt="Actualité" 
          className="w-full h-auto rounded-[2.5rem] shadow-sm border border-gray-100 object-cover"
        />
      </div>

      {/* INFOGRAPHIE ÉLECTORALE */}
      {(state.config.electionResults && state.config.electionResults.length > 0) && (
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
              <i className="fa-solid fa-chart-pie"></i>
            </div>
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Enjeux de la représentativité syndicale au {(state.config.institutionName || 'CH Béthune/Beuvry').toUpperCase()} (CSE 2022)</h3>
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-7 gap-1">
              {state.config.electionResults.map((union) => {
                const isCGT = union.name === 'CGT';
                return (
                  <div 
                    key={union.id} 
                    className={`flex flex-col items-center justify-center p-1.5 rounded-xl border transition-all ${
                      isCGT 
                        ? 'col-span-2 bg-red-50 border-red-200 shadow-sm' 
                        : 'bg-gray-50 border-gray-100 opacity-80'
                    } text-center`}
                  >
                    <span className={`text-[8px] font-black ${isCGT ? 'text-red-600' : 'text-gray-900'} uppercase`}>{union.name}</span>
                    <span className={`font-black ${isCGT ? 'text-lg' : 'text-[11px]'}`} style={{ color: union.color }}>
                      {union.score.toString().replace('.', ',')}%
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Sièges au CSE ({state.config.electionResults.reduce((acc, curr) => acc + curr.seats, 0)})</span>
                </div>
                <div className="flex h-6 w-full rounded-full overflow-hidden shadow-inner bg-gray-100 border border-gray-200">
                  {(() => {
                    const totalSeats = state.config.electionResults.reduce((acc, curr) => acc + curr.seats, 0);
                    return state.config.electionResults.map((union) => (
                      <div 
                        key={union.id}
                        title={`${union.name}: ${union.seats} sièges`}
                        style={{ 
                          width: totalSeats > 0 ? `${(union.seats / totalSeats) * 100}%` : '0%', 
                          backgroundColor: union.color 
                        }}
                        className="h-full transition-all duration-1000 flex items-center justify-center border-r border-black/5"
                      >
                         {union.seats > 0 && (
                           <span className="text-[8px] font-black text-white leading-none text-center">
                             {union.name} ({union.seats})
                           </span>
                         )}
                      </div>
                    ));
                  })()}
                </div>
              </div>
            </div>

            {state.config.electionComment && (
              <div className="bg-red-50 p-4 rounded-2xl border border-red-50">
                <p className="text-[9px] font-bold text-red-800 leading-relaxed italic text-center">
                  {state.config.electionComment}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AUTRE CHIFFRE CLÉ DU CHU */}
      {(state.config.enabledFeatures?.info_sous_effectif ?? true) && (
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <div>
              <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Sous effectif au CH de Béthune</h3>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={dataWithProjection} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 800, fill: '#9ca3af' }} 
                dy={10}
                interval={1}
              />
              <YAxis 
                yAxisId="left"
                hide={true}
                domain={['dataMin - 1000', 'dataMax + 1000']}
              />
              <YAxis 
                yAxisId="right"
                hide={true}
                domain={['dataMin - 100000', 'dataMax + 50000']}
              />
              <YAxis 
                yAxisId="budget"
                hide={true}
                domain={[700000000, 1500000000]}
              />
              <YAxis 
                yAxisId="at"
                hide={true}
                domain={[0, 2000]}
              />
              <YAxis 
                yAxisId="ratio"
                hide={true}
                domain={[50, 70]}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '1rem', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}
                formatter={(value: any, name: string) => {
                  if (value === undefined || value === null || isNaN(value)) return ['-', name];
                  if (name === 'etp') return [`${value.toLocaleString()} ETP`, 'Effectif Réel'];
                  if (name === 'theoreticalEtp') return [`${value.toLocaleString()} ETP`, 'Effectif théorique (selon Pop.)'];
                  if (name === 'ratio') return [`${value}%`, 'Part Masse Salariale'];
                  if (name === 'budget') return [`${(value / 1000000).toLocaleString()} M€`, 'Recettes Secu'];
                  if (name === 'at') return [`${value}`, 'Accidents du Travail'];
                  return [`${value.toLocaleString()} Hab.`, 'Pop. Haute-Garonne'];
                }}
                labelStyle={{ color: '#E30613', fontWeight: 'black', marginBottom: '4px' }}
              />
              <ReferenceArea 
                yAxisId="left"
                x1="2009" 
                x2="2012" 
                fill="#8b5cf6" 
                fillOpacity={0.05} 
                label={{ 
                  value: 'Grands emprunts', 
                  position: 'insideTop', 
                  fill: '#8b5cf6', 
                  fontSize: 6, 
                  fontWeight: 900,
                  dy: 10 
                }} 
              />
              <ReferenceLine 
                x="2012" 
                stroke="#b45309" 
                strokeDasharray="3 3"
                yAxisId="left"
                label={(props: any) => {
                  const { viewBox } = props;
                  if (!viewBox || isNaN(viewBox.x)) return <g />;
                  const { x } = viewBox;
                  return (
                    <g>
                      <text 
                        x={x} 
                        y={50} 
                        fill="#b45309" 
                        fontSize={6} 
                        fontWeight={900} 
                        textAnchor="middle"
                      >
                        <tspan x={x} dy="0">↓ Perte AAA</tspan>
                        <tspan x={x} dy="8">(CHU TLS)</tspan>
                      </text>
                    </g>
                  );
                }}
              />
              <ReferenceArea 
                yAxisId="left"
                x1="2013" 
                x2="2015" 
                fill="#3b82f6" 
                fillOpacity={0.05} 
                label={{ 
                  value: 'Constructions (PPR, URM...)', 
                  position: 'insideTop', 
                  fill: '#3b82f6', 
                  fontSize: 6, 
                  fontWeight: 900,
                  dy: 10 
                }} 
              />
              <ReferenceArea 
                yAxisId="left"
                x1="2016" 
                x2="2019" 
                fill="#ef4444" 
                fillOpacity={0.05} 
                label={{ 
                  value: 'Plan "AVENIR"', 
                  position: 'insideTop', 
                  fill: '#ef4444', 
                  fontSize: 7, 
                  fontWeight: 900,
                  dy: 10 
                }} 
              />
              <ReferenceArea 
                yAxisId="left"
                x1="2020" 
                x2="2021" 
                fill="#10b981" 
                fillOpacity={0.05} 
                label={{ 
                  value: 'COVID-19', 
                  position: 'insideTop', 
                  fill: '#10b981', 
                  fontSize: 7, 
                  fontWeight: 900,
                  dy: 10 
                }} 
              />
              <ReferenceArea 
                yAxisId="left"
                x1="2022" 
                x2="2025" 
                fill="#ea580c" 
                fillOpacity={0.05} 
                label={(props: any) => {
                  const { x, y, width } = props;
                  if (isNaN(x) || isNaN(y) || isNaN(width)) return <g />;
                  return (
                    <text x={x + width / 2} y={y + 10} fill="#ea580c" fontSize={7} fontWeight={900} textAnchor="middle">
                      <tspan x={x + width / 2} dy="0">AUSTÉRITÉ</tspan>
                      <tspan x={x + width / 2} dy="9">MACRONISTE</tspan>
                    </text>
                  );
                }} 
              />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="gapRange" 
                stroke="none" 
                fill="#94a3b8" 
                fillOpacity={0.2}
                animationDuration={2500}
              />
              <ReferenceArea 
                yAxisId="left"
                x1="2021" 
                x2="2024" 
                y1={11800} 
                y2={12500} 
                fill="none"
                label={{ 
                  value: 'SOUS-EFFECTIF', 
                  position: 'center', 
                  fill: '#94a3b8', 
                  fontSize: 12, 
                  fontWeight: 900, 
                  opacity: 0.4 
                }}
              />
              {ETP_DATA.map((d, i) => (d.beds ? (
                <ReferenceArea 
                  key={`capacity-staff-${i}`}
                  yAxisId="left"
                  x1={d.year} 
                  x2={d.year}
                  fill="transparent"
                  label={(props: any) => {
                    const { x, y, width } = props;
                    if (isNaN(x) || isNaN(y) || isNaN(width)) return <g />;
                    return (
                      <g>
                        <rect x={x - 45} y={180} width={90} height={25} rx={6} fill="white" stroke="#3b82f6" strokeWidth={1} fillOpacity={0.9} />
                        <text x={x} y={192} fill="#1e40af" fontSize={7} fontWeight="900" textAnchor="middle">
                          {d.beds} LITS
                        </text>
                        <text x={x} y={200} fill="#1e40af" fontSize={7} fontWeight="900" textAnchor="middle">
                          & {d.places} PLACES
                        </text>
                      </g>
                    );
                  }}
                />
              ) : null))}
              <Bar 
                yAxisId="right"
                dataKey="pop" 
                fill="#3b82f6" 
                opacity={0.1}
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
              <Bar 
                yAxisId="budget"
                dataKey="budget" 
                fill="#f59e0b" 
                opacity={0.15}
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
              <Bar 
                yAxisId="at"
                dataKey="at" 
                fill="#ef4444" 
                opacity={0.3}
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="theoreticalEtp" 
                stroke="#94a3b8" 
                strokeWidth={1} 
                strokeDasharray="3 3"
                dot={false}
                activeDot={false}
              />
              <Line 
                yAxisId="ratio"
                type="monotone" 
                dataKey="ratio" 
                stroke="#A855F7" 
                strokeWidth={2} 
                strokeDasharray="5 5"
                dot={{ r: 3, fill: '#A855F7', strokeWidth: 1, stroke: '#fff' }}
                activeDot={{ r: 5, fill: '#A855F7', strokeWidth: 0 }}
                connectNulls
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="etp" 
                stroke="#E30613" 
                strokeWidth={3} 
                dot={{ r: 2, fill: '#E30613', strokeWidth: 1, stroke: '#fff' }}
                activeDot={{ r: 4, fill: '#E30613', strokeWidth: 0 }}
                animationDuration={2000}
              >
                <LabelList 
                  dataKey="etp" 
                  position="top" 
                  offset={10}
                  content={({ x, y, value, index, payload }: any) => {
                    if (value === undefined || value === null || isNaN(value) || isNaN(x) || isNaN(y)) return null;
                    const isLast = index === ETP_DATA.length - 1;
                    const prev = ETP_DATA[index - 1];
                    const diff = (prev && prev.etp && value) ? ((value as number) - prev.etp) : 0;
                    
                    // On n'affiche les labels que pour les points clés ou les derniers pour éviter la surcharge
                    if (!isLast && index % 3 !== 0) return null;

                    return (
                      <g>
                        <text 
                          x={x} 
                          y={y - 12} 
                          fill={isLast ? '#E30613' : '#9ca3af'} 
                          fontSize={8} 
                          fontWeight="black" 
                          textAnchor="middle"
                        >
                          {value ? Math.round(value as number) : ''}
                        </text>
                        {diff !== 0 && (
                          <text 
                            x={x} 
                            y={y + 15} 
                            fill={diff > 0 ? '#10b981' : '#ef4444'} 
                            fontSize={7} 
                            fontWeight="black" 
                            textAnchor="middle"
                          >
                            {diff > 0 ? `+${Math.round(diff)}` : Math.round(diff)}
                          </text>
                        )}
                      </g>
                    );
                  }}
                />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#E30613]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Effectifs CHU (ETP)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3b82f6] opacity-30"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Pop. Haute-Garonne</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f59e0b] opacity-30"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Recettes Sécurité Sociale</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ef4444] opacity-40"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Accidents du Travail</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 border-t-2 border-dashed border-[#A855F7]"></div>
            <span className="text-[9px] font-black uppercase text-[#A855F7] leading-none">Part Masse Salariale (%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 border-t border-dashed border-gray-400"></div>
            <span className="text-[9px] font-black uppercase text-gray-400 leading-none">Si suivi démographie (Théorique)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-2 bg-gray-400/20 rounded-sm"></div>
            <span className="text-[9px] font-black uppercase text-gray-400 leading-none">Zone de sous-effectif</span>
          </div>
        </div>

        <div className="bg-red-50 p-4 rounded-2xl border border-red-100 flex flex-col gap-3">
          <p className="text-[9px] font-bold text-red-800 leading-relaxed italic text-center">
            🪙 2009-2012 : Période des "Grands Emprunts" pour financer les futurs bâtiments. En 2012, la <span className="underline italic">perte du triple AAA par le CH de Béthune</span> fait augmenter considérablement les taux d'intérêts des banques et annonce l'austérité à venir.
          </p>
          <div className="h-px bg-red-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-bold text-red-800 leading-relaxed italic text-center">
            🏗️ 2013-2015 : Ouverture du PPR (Pierre-Paul Riquet), de l'URM et de l'Oncopôle. Une période de grands investissements immobiliers qui a masqué le début du décrochage des effectifs.
          </p>
          <div className="h-px bg-red-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-bold text-red-800 leading-relaxed italic text-center">
            Entre 2016 et 2019, le <span className="underline">Plan "AVENIR" (COPERMO)</span> a imposé une baisse de -144 ETP (-336 ETP prévus au départ mais limité par nos mobilisations - dixit la cour des comptes) alors que la population haut-garonnaise augmentait de +50 000 habitants.
          </p>
          <div className="h-px bg-red-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-black text-red-900 border-l-2 border-green-400 pl-3 py-1">
             🦠 COVID-19 : La crise sanitaire force une reprise des embauches (+322 ETP entre 2020 et 2021), confirmant que les suppressions précédentes étaient intenables.
          </p>
          <div className="h-px bg-red-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-black text-red-900 border-l-2 border-orange-600 pl-3 py-1">
             🍊 2022-2025 : Période d'austérité macroniste accentuée. Malgré les promesses du Ségur, la pression sur la masse salariale s'intensifie et les conditions de travail continuent de se dégrader, menant à une crise d'attractivité sans précédent.
          </p>
          <div className="h-px bg-red-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-black text-red-900 border-l-2 border-red-600 pl-3 py-1">
             ⚠️ ALERTE SANTÉ : Hausse continue des accidents du travail (+20% depuis 2021), après la suppression des CHSCT signe d'un épuisement généralisé des équipes.
          </p>
          <div className="h-px bg-red-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-black text-red-900 border-l-2 border-red-400 pl-3 py-1">
             📉 DÉCALAGE : Si les effectifs avaient suivi la démographie depuis 2009, il y aurait <span className="text-[11px] underline">1 396 ETP supplémentaires</span> aujourd'hui pour assurer les soins.
          </p>
          <p className="text-[9px] font-black text-red-900 border-l-2 border-red-400 pl-3 py-1">
             ⚠️ ALERTE : La part de la masse salariale dans le budget s'effondre (de 60,3% en 2011 à 55,6% en 2024), prouvant que l'austérité budgétaire se fait sur le dos des personnels.
          </p>

          <div className="bg-white/50 p-4 rounded-xl border border-red-100 mt-2">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-[#E30613] text-center mb-2">
               ⚖️ ANALYSE CGT
            </h4>
            <p className="text-[9px] font-bold text-[#E30613] leading-relaxed italic text-center">
              "Ce graphique montre une « tempête parfaite » : un budget qui augmente insuffisamment, une population qui explose, des effectifs qui ne suivent pas, une part salariale qui chute et, par conséquent, une dégradation de la santé des agents (Accidents du Travail)."
            </p>
          </div>
        </div>

        <div className="bg-red-600 p-5 rounded-2xl border-2 border-red-700 shadow-lg mt-6 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
          </div>
          <h3 className="text-[11px] font-black uppercase mb-3 border-b border-white/20 pb-2 flex items-center gap-2">
            🚀 CONCLUSION : LA SOLUTION EXISTE
          </h3>
          <p className="text-[10px] font-bold leading-relaxed mb-4">
            Si on annulait la <span className="underline decoration-yellow-400 decoration-2 underline-offset-2">taxe sur les salaires</span> et la <span className="underline decoration-yellow-400 decoration-2 underline-offset-2">dette des hôpitaux</span>, nous pourrions retrouver un effectif correspondant aux besoins réels du bassin de population.
          </p>
          <div className="grid grid-cols-2 gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
            <div className="text-center">
              <span className="block text-[8px] font-black uppercase text-white/70">Effectif Actuel (2024)</span>
              <span className="text-base font-black tracking-tighter">11 653 ETP</span>
            </div>
            <div className="text-center border-l border-white/10">
              <span className="block text-[8px] font-black uppercase text-white/70">Besoin Démographique</span>
              <span className="text-base font-black tracking-tighter text-yellow-300">13 049 ETP</span>
            </div>
            <div className="col-span-2 pt-2 border-t border-white/10 flex flex-col items-center justify-center">
              <span className="text-[9px] font-black uppercase text-yellow-100">Déficience de soins accumulée :</span>
              <span className="text-2xl font-black text-yellow-400 drop-shadow-sm">+1 396 ETP</span>
            </div>
          </div>
        </div>
      </div>
    )}

      {/* POIDS DE LA DETTE ET EMPLOIS FANTÔMES */}
      {(state.config.enabledFeatures?.info_dette_fantomes ?? true) && (
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600">
              <i className="fa-solid fa-hand-holding-dollar"></i>
            </div>
            <div>
              <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Poids de la dette & "Emplois Fantômes"</h3>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={FINANCE_DATA} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 800, fill: '#9ca3af' }} 
                dy={10}
              />
              <YAxis yAxisId="money" hide={true} domain={[0, 70000000]} />
              <YAxis yAxisId="etp" hide={true} domain={[0, 2000]} />
              
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '1rem', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  fontSize: '9px',
                  fontWeight: 'bold'
                }}
                formatter={(value: any, name: string) => {
                  if (value === undefined || value === null || isNaN(value)) return ['-', name];
                  if (name === 'etp') return [`~ ${value} ETP`, 'Équivalent hospitaliers'];
                  if (name === 'reimbursement') return [`${(value / 1000000).toFixed(1)} M€`, 'Remboursement Capital'];
                  if (name === 'debt') return [`${(value / 1000000).toFixed(0)} M€`, 'Encours de la dette'];
                  return [value, name];
                }}
              />
              
              <Bar 
                yAxisId="money"
                dataKey="reimbursement" 
                fill="#475569" 
                opacity={0.1}
                radius={[4, 4, 0, 0]}
                barSize={30}
              >
                 <LabelList 
                    dataKey="reimbursement" 
                    position="top" 
                    content={(props: any) => {
                      const { x, y, width, value } = props;
                      if (isNaN(x) || isNaN(y) || isNaN(width) || value === undefined || value === null) return null;
                      return (
                        <text x={x + width / 2} y={y - 10} fill="#475569" fontSize={9} fontWeight="900" textAnchor="middle">
                          {(value / 1000000).toFixed(1)} M€
                        </text>
                      );
                    }}
                  />
              </Bar>

              <Bar 
                yAxisId="etp"
                dataKey="etp" 
                fill="#E30613" 
                opacity={0.6}
                radius={[4, 4, 0, 0]}
                barSize={15}
              />

              <Line 
                yAxisId="etp"
                type="monotone" 
                dataKey="etp" 
                stroke="#E30613" 
                strokeWidth={2}
                dot={{ r: 4, fill: '#E30613', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, fill: '#E30613', strokeWidth: 0 }}
              >
                 <LabelList 
                    dataKey="etp" 
                    position="top" 
                    content={(props: any) => {
                      const { x, y, value } = props;
                      if (isNaN(x) || isNaN(y) || value === undefined || value === null) return null;
                      return (
                        <text x={x} y={y - 20} fill="#E30613" fontSize={9} fontWeight="900" textAnchor="middle">
                          {value} ETP
                        </text>
                      );
                    }}
                  />
              </Line>

              {FINANCE_DATA.map((d, i) => d.isWall ? (
                <ReferenceArea 
                  key={`wall-${i}`}
                  yAxisId="money"
                  x1={d.year} 
                  x2={d.year} 
                  fill="#ef4444" 
                  fillOpacity={0.1}
                  label={{ 
                    value: 'MUR 2023', 
                    position: 'insideTop', 
                    fill: '#ef4444', 
                    fontSize: 7, 
                    fontWeight: 900,
                    dy: -10 
                  }}
                />
              ) : null)}
              <ReferenceArea 
                yAxisId="money"
                x1="2025*" 
                x2="2026*" 
                fill="#64748b" 
                fillOpacity={0.05} 
                label={{ 
                  value: 'PROJECTIONS', 
                  position: 'insideTop', 
                  fill: '#64748b', 
                  fontSize: 7, 
                  fontWeight: 900,
                  dy: -10 
                }} 
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#E30613]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">"Emplois Fantômes" (ETP Perdus)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-400 opacity-30"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Remboursement Capital (M€)</span>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col gap-4">
          <div className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#E30613] mb-2 flex items-center gap-2">
              <i className="fa-solid fa-triangle-exclamation"></i>
              La ponction s'aggrave (2024 - 2026)
            </h4>
            <p className="text-[9px] font-black text-slate-800 border-l-2 border-red-600 pl-3 py-1">
              📈 ACCÉLÉRATION : D'ici 2026, c'est l'équivalent de <span className="text-[11px] underline">661 emplois à temps plein</span> qui seront siphonnés chaque année par le remboursement bancaire. Entre 2024 et 2026, la hausse est de +4,6 M€ (+79 ETP confisqués en plus).
            </p>
            <p className="text-[9px] font-black text-slate-800 border-l-2 border-red-400 pl-3 py-1">
               🧱 MUR DE 2023 : Un choc financier massif (remboursement obligataire) a siphoné l'équivalent de <span className="text-[11px] underline">1 074 soignants</span> que l'on aurait pu embaucher en une seule année.
            </p>
          </div>

          <div className="h-px bg-slate-200 w-1/2 mx-auto"></div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2 flex items-center gap-2">
              <i className="fa-solid fa-skull-crossbones"></i>
              Le piège de 2026 : Fuite en avant
            </h4>
            <p className="text-[9px] font-medium text-slate-700 leading-relaxed text-justify px-2">
              Une partie importante des richesses que vous créez au CH de Béthune est au profit des créanciers. En 2026, les investissements (Immobilisations) bondissent à 99 M€. Pour payer, la direction prévoit de <span className="font-bold underline text-red-600">doubler la souscription de nouveaux emprunts</span> (passant de 30 M€ à 60 M€). L'encours total s'approche des <span className="font-black">500 millions d'euros</span>.
            </p>
          </div>

          <div className="h-px bg-slate-200 w-full"></div>

          <div className="bg-[#E30613]/5 p-5 rounded-2xl border border-[#E30613]/10 space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#E30613] text-center">
               ⚖️ ANALYSE CGT
            </h4>
            <p className="text-[9px] font-bold text-[#E30613] leading-relaxed italic text-center">
              customData.comment_budget || "L'argument de la rigueur budgétaire est un mensonge. On refuse d'embaucher les 1200 postes manquant, d'augmenter les salaires, de financer à 100% la mutuelle (PSC) des agents ou d'appliquer les soins gratuits sous prétexte de caisses vides. Pourtant, la direction prévoit sereinement de verser 39 M€ aux banques en 2026 (soit l'équivalent de 661 postes) et de s'endetter de 60 M€ supplémentaires."
            </p>
            <p className="text-[10px] font-black text-red-900 border-t border-red-100 pt-3 text-center uppercase tracking-tight leading-relaxed">
              LA SANTÉ DES AGENTS ET DES PATIENTS EST SACRIFIÉE SUR L'AUTEL DU SERVICE DE LA DETTE AUPRES DES CAPITALISTES. <span className="normal-case font-bold block mt-2 text-red-700">La CGT exige l'abolition totale de la dette des hôpitaux. Les investissements hospitaliers doivent être financés par des augmentations de cotisations sociales au bénéfice de la Sécurité Sociale et donc de tout le monde et pas des banques.</span>
            </p>
          </div>
        </div>
      </div>
    )}

      {/* TAXE SUR LES SALAIRES */}
      {(state.config.enabledFeatures?.info_taxe_salaires ?? true) && (
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-hand-holding-dollar"></i>
          </div>
          <div>
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Taxe sur les salaires : Le hold-up fiscal</h3>
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">L'Hôpital public finance l'État au lieu des soins</span>
          </div>
        </div>

        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={[
              { year: '2023', taxe: 58499804, etp: 991, deficit: 30200000 },
              { year: '2024', taxe: 59699168, etp: 1012, deficit: 12700000 }
            ]} margin={{ top: 30, right: 30, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
              <YAxis yAxisId="taxe" hide domain={[0, 'dataMax + 10000000']} />
              <YAxis yAxisId="etp" hide domain={['dataMin - 100', 'dataMax + 100']} />
              <YAxis yAxisId="deficit" hide domain={[0, 'dataMax + 20000000']} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px' }}
                formatter={(value: any, name: string) => {
                  if (value === undefined || value === null || isNaN(value)) return ['-', name];
                  return [
                    name === 'taxe' ? `${(value / 1000000).toFixed(1)} M€` : 
                    name === 'deficit' ? `${(value / 1000000).toFixed(1)} M€` :
                    `${value} ETP`,
                    name === 'taxe' ? 'Montant Taxe' : 
                    name === 'deficit' ? 'Déficit hors cessions' :
                    'Équivalent Postes'
                  ];
                }}
              />
              <Bar yAxisId="taxe" dataKey="taxe" fill="#475569" opacity={0.15} radius={[4, 4, 0, 0]} barSize={60}>
                <LabelList 
                  dataKey="taxe" 
                  position="top" 
                  content={(props: any) => {
                    const { x, y, width, value } = props;
                    if (isNaN(x) || isNaN(y) || isNaN(width) || value === undefined || value === null) return null;
                    return (
                      <text x={x + width / 2} y={y - 12} fill="#475569" fontSize={10} fontStyle="italic" fontWeight="600" textAnchor="middle">
                        Taxe: {(value / 1000000).toFixed(1)} M€
                      </text>
                    );
                  }}
                />
              </Bar>
              <Bar yAxisId="deficit" dataKey="deficit" fill="#f59e0b" opacity={0.4} radius={[4, 4, 0, 0]} barSize={30}>
                <LabelList 
                  dataKey="deficit" 
                  position="top" 
                  content={(props: any) => {
                    const { x, y, width, value } = props;
                    if (isNaN(x) || isNaN(y) || isNaN(width) || value === undefined || value === null) return null;
                    return (
                      <text x={x + width / 2} y={y - 8} fill="#b45309" fontSize={9} fontWeight="900" textAnchor="middle">
                        Déficit: -{(value / 1000000).toFixed(1)} M€
                      </text>
                    );
                  }}
                />
              </Bar>
              <Line 
                yAxisId="etp"
                type="monotone"
                dataKey="etp" 
                stroke="#E30613" 
                strokeWidth={3}
                dot={{ r: 6, fill: '#E30613', strokeWidth: 3, stroke: '#fff' }}
                activeDot={{ r: 8, fill: '#E30613', strokeWidth: 0 }}
              >
                <LabelList 
                  dataKey="etp" 
                  position="top" 
                  content={(props: any) => {
                    const { x, y, value } = props;
                    if (isNaN(x) || isNaN(y) || value === undefined || value === null) return null;
                    return (
                      <g>
                        <rect x={x - 25} y={y - 35} width={50} height={20} rx={10} fill="#E30613" />
                        <text x={x} y={y - 21} fill="#fff" fontSize={10} fontWeight="900" textAnchor="middle">
                          {value} ETP
                        </text>
                      </g>
                    );
                  }}
                />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#E30613]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">équivalent en ETP</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-400 opacity-20"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">montant taxe sur les salaires</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f59e0b] opacity-40"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Déficit hors cessions</span>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col gap-4">
          <p className="text-[9px] font-black text-slate-800 border-l-2 border-red-600 pl-3 py-1 text-justify italic">
             ⚖️ LE PARADOXE : L'Hôpital est totalement financé par la Sécurité Sociale et la protection sociale (pas par les impôts), mais il paye des impôts à hauteur de <span className="text-[11px] underline">59,7 millions d'euros</span> en 2024. C'est un non-sens total qu'il faut abolir.
          </p>
          <p className="text-[9px] font-black text-slate-800 border-l-2 border-orange-500 pl-3 py-1 text-justify">
             📉 RÉSULTAT COMPTABLE : Le CHU affiche un déficit (hors cessions) de <span className="text-[10px] underline font-bold">-30,2 M€ en 2023</span> et de <span className="text-[10px] underline font-bold">-12,7 M€ en 2024</span>. Sans cette taxe injuste de 60 M€, le CH de Béthune serait largement bénéficiaire et pourrait investir massivement dans nos conditions de travail.
          </p>
          <div className="h-px bg-slate-200 w-1/2 mx-auto"></div>
          <p className="text-[9px] font-black text-slate-800 border-l-2 border-slate-400 pl-3 py-1 text-justify uppercase tracking-tight">
             🚫 VOTE À L'ASSEMBLÉE : Cette année, le RN, LR, Renaissance, Horizon et le PS ont voté CONTRE l'abrogation de cette taxe. Ils ont choisi de maintenir cette ponction massive sur vos salaires et sur les moyens de l'hôpital.
          </p>
          <div className="h-px bg-slate-200 w-full"></div>
          <div className="bg-[#E30613]/5 p-5 rounded-2xl border border-[#E30613]/10 space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#E30613] text-center">
               ⚖️ ANALYSE CGT
            </h4>
            <p className="text-[9px] font-bold text-[#E30613] leading-relaxed italic text-center">
              "Chaque année, l'équivalent de <span className="font-black underline">1 012 soignants</span> au CH de Béthune s'évaporent pour payer une taxe injuste. Ramené à la valeur moyenne d'un ETP (59 000€), ce sont des services entiers que l'on pourrait rouvrir demain. Il faut vite en finir avec ça. La CGT exige l'abrogation de la taxe sur les salaires qui permettrait 5 milliards d'euros de recettes supplémentaires pour les hôpitaux pour augmenter les salaires et embaucher."
            </p>
          </div>
        </div>
      </div>
    )}

      {/* NOUVELLE INFOGRAPHIE : ACTIVITÉ VS EFFECTIFS */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
            <i className="fa-solid fa-hospital-user"></i>
          </div>
          <div>
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Et pourtant il y a toujours plus d'activité</h3>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={activityWithRequirement} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 800, fill: '#9ca3af' }} 
                dy={10}
              />
              <YAxis yAxisId="activity" hide domain={[0, 'dataMax + 100000']} />
              <YAxis yAxisId="etp" hide domain={['dataMin - 500', 'dataMax + 1500']} />
              
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                formatter={(value: any, name: string) => {
                  if (value === undefined || value === null || isNaN(value)) return ['-', name];
                  if (name === 'stays') return [`${value.toLocaleString()}`, 'Séjours'];
                  if (name === 'consults') return [`${value.toLocaleString()}`, 'Consultations'];
                  if (name === 'etp') return [`${value.toLocaleString()} ETP`, 'Effectifs Réels'];
                  if (name === 'theoreticalEtp') return [`${value.toLocaleString()} ETP`, 'Besoin Démographique'];
                  return [value, name];
                }}
              />

              <Bar 
                yAxisId="activity"
                dataKey="stays" 
                fill="#3b82f6" 
                opacity={0.3}
                radius={[4, 4, 0, 0]}
                barSize={20}
                name="stays"
              />
              <Bar 
                yAxisId="activity"
                dataKey="consults" 
                fill="#10b981" 
                opacity={0.2}
                radius={[4, 4, 0, 0]}
                barSize={20}
                name="consults"
              />
              
              <Line 
                yAxisId="etp"
                type="monotone" 
                dataKey="theoreticalEtp" 
                stroke="#94a3b8" 
                strokeWidth={1} 
                strokeDasharray="3 3"
                dot={false}
                activeDot={false}
                name="theoreticalEtp"
              />

              <Line 
                yAxisId="etp"
                type="monotone" 
                dataKey="etp" 
                stroke="#E30613" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#E30613', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, fill: '#E30613', strokeWidth: 0 }}
                name="etp"
              >
                <LabelList 
                  dataKey="etp" 
                  position="top" 
                  content={(props: any) => {
                    const { x, y, value } = props;
                    if (isNaN(x) || isNaN(y) || value === undefined || value === null) return <g />;
                    return (
                      <text x={x} y={y - 10} fill="#E30613" fontSize={9} fontWeight="900" textAnchor="middle">
                        {value} ETP
                      </text>
                    );
                  }}
                />
              </Line>

              {/* ANNOTATIONS LITS ET PLACES */}
              {ACTIVITY_DATA.map((d, i) => (d.beds ? (
                <ReferenceArea 
                  key={`capacity-${i}`}
                  yAxisId="activity"
                  x1={d.year} 
                  x2={d.year}
                  fill="transparent"
                  label={(props: any) => {
                    const { x, y, width } = props;
                    if (isNaN(x) || isNaN(y) || isNaN(width)) return <g />;
                    return (
                      <g>
                        <rect x={x - 45} y={y + 160} width={90} height={25} rx={6} fill="white" stroke="#3b82f6" strokeWidth={1} fillOpacity={0.9} />
                        <text x={x} y={y + 172} fill="#1e40af" fontSize={7} fontWeight="900" textAnchor="middle">
                          {d.beds} LITS
                        </text>
                        <text x={x} y={y + 180} fill="#1e40af" fontSize={7} fontWeight="900" textAnchor="middle">
                          & {d.places} PLACES
                        </text>
                      </g>
                    );
                  }}
                />
              ) : null))}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#E30613]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Effectifs Réels (ETP)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 border-t border-dashed border-gray-400"></div>
            <span className="text-[9px] font-black uppercase text-gray-400 leading-none">Besoin Démographique (Théorique)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3b82f6] opacity-30"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Nombre de Séjours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#10b981] opacity-30"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Consultations Externes</span>
          </div>
        </div>

        <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 italic text-center">
          <p className="text-[9px] font-bold text-blue-800 leading-relaxed italic text-center">
            ⚠️ <span className="underline italic text-red-600">Observation CGT</span> : On constate une explosion de l'activité (consultations et séjours) alors que les capacités d'accueil permanentes (Lits) fondent au profit des PLACES (ambulatoire), mettant les équipes sous une pression constante.
          </p>
        </div>

        <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 space-y-3">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-700 text-center">
             ⏱️ La "Durée Moyenne de Séjour" (DMS) en baisse : On fait tourner les lits plus vite !
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/60 p-2 rounded-xl text-center border border-amber-200/50">
              <span className="block text-[7px] font-black uppercase text-amber-600 mb-1">Médecine</span>
              <span className="text-[10px] font-black text-amber-900 line-through opacity-40 text-[8px]">4,63 j</span>
              <div className="flex items-center justify-center gap-1">
                <i className="fa-solid fa-arrow-trend-down text-red-500 text-[10px]"></i>
                <span className="text-[11px] font-black text-red-600 tracking-tighter">4,39 j</span>
              </div>
            </div>
            <div className="bg-white/60 p-2 rounded-xl text-center border border-amber-200/50">
              <span className="block text-[7px] font-black uppercase text-amber-600 mb-1">Chirurgie</span>
              <span className="text-[10px] font-black text-amber-900 line-through opacity-40 text-[8px]">6,88 j</span>
              <div className="flex items-center justify-center gap-1">
                <i className="fa-solid fa-arrow-trend-down text-red-500 text-[10px]"></i>
                <span className="text-[11px] font-black text-red-600 tracking-tighter">6,49 j</span>
              </div>
            </div>
            <div className="bg-white/60 p-2 rounded-xl text-center border border-amber-200/50">
              <span className="block text-[7px] font-black uppercase text-amber-600 mb-1">SSR/SMR</span>
              <span className="text-[10px] font-black text-amber-900 line-through opacity-40 text-[8px]">31,6 j</span>
              <div className="flex items-center justify-center gap-1">
                <i className="fa-solid fa-arrow-trend-down text-red-500 text-[10px]"></i>
                <span className="text-[11px] font-black text-red-600 tracking-tighter">30,72 j</span>
              </div>
            </div>
          </div>
          <p className="text-[9px] font-bold text-amber-900 leading-relaxed italic text-center px-1">
            <span className="font-black text-red-700 uppercase tracking-tighter underline mr-1">Conclusion :</span> Pour absorber cette hausse d'activité (+10% de séjours) avec des lits souvent fermés ou limités, la direction impose de faire sortir les patients de plus en plus vite. C'est l'illustration parfaite du virage ambulatoire et de la pression de l'Hôpital-Entreprise : il faut faire du chiffre, au détriment du temps de prise en charge et au prix d'une intensification folle de la charge de travail pour les soignants.
          </p>
        </div>
      </div>

      {/* INFOGRAPHIE : URGENCES */}
      {(state.config.enabledFeatures?.info_urgences ?? true) && (
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
            <i className="fa-solid fa-truck-medical"></i>
          </div>
          <div>
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Le Crash Test Permanent : Les Urgences du CHU</h3>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={URGENCES_DATA} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 800, fill: '#9ca3af' }} 
                dy={10}
              />
              <YAxis hide domain={[0, 'dataMax + 20000']} />
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                formatter={(value: any) => [`${value.toLocaleString()}`, 'Passages']}
              />
              <Bar 
                dataKey="total" 
                fill="#f97316" 
                radius={[6, 6, 0, 0]}
                barSize={25}
              >
                <LabelList 
                  dataKey="total" 
                  position="top" 
                  formatter={(val: number) => val > 150000 ? `${(val/1000).toFixed(0)}k` : ''}
                  style={{ fontSize: '8px', fontWeight: '900', fill: '#f97316' }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-orange-800 mb-3 text-center">Comparatif détaillé (2021 vs 2024)</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm">
                <div className="text-[7px] font-black text-gray-400 uppercase mb-1">Purpan Adultes</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[8px] line-through opacity-40">76k</span>
                  <span className="text-sm font-black text-orange-600">91 595</span>
                  <span className="text-[8px] font-black text-red-500">+19%</span>
                </div>
                <div className="text-[6px] font-bold text-red-800 mt-1 italic">Attente moy. : 6-8h (jusqu'à 24h pour un lit)</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm">
                <div className="text-[7px] font-black text-gray-400 uppercase mb-1">Rangueil Adultes</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[8px] line-through opacity-40">39k</span>
                  <span className="text-sm font-black text-orange-600">46 133</span>
                  <span className="text-[8px] font-black text-red-500">+18%</span>
                </div>
                <div className="text-[6px] font-bold text-red-800 mt-1 italic">Tension extrême sur les filières cardio/neuro</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm">
                <div className="text-[7px] font-black text-gray-400 uppercase mb-1">Urgences Pédiatriques</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[8px] line-through opacity-40">55k</span>
                  <span className="text-sm font-black text-orange-600">65 200</span>
                  <span className="text-[8px] font-black text-red-500">+18%</span>
                </div>
                <div className="text-[6px] font-bold text-red-800 mt-1 italic">Pics hivernaux saturés (Bronchiolite)</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm">
                <div className="text-[7px] font-black text-gray-400 uppercase mb-1">Gynéco/Obs</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[8px] line-through opacity-40">24k</span>
                  <span className="text-sm font-black text-orange-600">25 957</span>
                  <span className="text-[8px] font-black text-red-500">+6%</span>
                </div>
                <div className="text-[6px] font-bold text-red-800 mt-1 italic">Concentration régionale des urgences maternité</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-50 p-4 rounded-2xl border border-red-100 flex flex-col items-center text-center">
              <i className="fa-solid fa-people-arrows text-red-400 mb-2"></i>
              <span className="text-[8px] font-black text-red-800 uppercase mb-1">Charge de travail quotidienne</span>
              <div className="text-xl font-black text-red-600">+91</div>
              <span className="text-[8px] font-bold text-red-700 uppercase">patients / jour (vs 2021)</span>
              <div className="mt-2 text-[7px] font-bold text-red-800/60 border-t border-red-200/50 pt-2 w-full space-y-0.5">
                <div className="flex justify-between"><span>PURPAN Ad. :</span> <span>251/j</span></div>
                <div className="flex justify-between"><span>RANGUEIL :</span> <span>126/j</span></div>
                <div className="flex justify-between"><span>PÉDIATRIE :</span> <span>178/j</span></div>
                <div className="flex justify-between"><span>GYNÉCO/OBS :</span> <span>71/j</span></div>
                <div className="mt-1 font-black text-red-900 border-t border-red-200/50 pt-1 text-center">TOTAL : 627 passages/jour</div>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <i className="fa-solid fa-door-closed text-slate-400 mb-2"></i>
              <span className="text-[8px] font-black text-slate-800 uppercase mb-1">Taux d'hospitalisation</span>
              <div className="text-xl font-black text-slate-600">11%</div>
              <span className="text-[8px] font-bold text-slate-700 uppercase">à Purpan (vs 13%)</span>
              <div className="mt-2 text-[7px] font-bold text-slate-800/60 leading-tight">
                Moins de lits = plus de tris.<br/>
                UHCD saturées : Patients bloqués sur des brancards 24h à 48h.
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <i className="fa-solid fa-triangle-exclamation text-7xl"></i>
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
              <i className="fa-solid fa-magnifying-glass-chart"></i> ANALYSE CGT
            </h4>
            <p className="text-[9px] font-bold leading-relaxed italic text-justify">
              "Du fait de l'augmentation de la population et du désert médical Béthune (manque 200 médecins généralistes) les urgences du CHU débordent : <span className="text-orange-400 text-[10px]">+ 17 % de passages en 3 ans</span>, frôlant les 229 000 patients en 2024 ! Avec près de 100 patients supplémentaires à gérer chaque jour par rapport à 2021, les équipes sont essorées. Face au manque de lits dans les étages, on bricole, on fait patienter sur des brancards, on renvoie chez eux des patients faute de place. Et pendant que les agents sacrifient leur santé pour tenir l'hôpital debout, la Direction trouve 50 millions d'euros pour payer les intérêts et les dettes aux banques, mais refuse les revendications des professionnels des urgences adultes et pédiatriques"
            </p>
          </div>
        </div>
      </div>
    )}

      {/* BUDGET COMPARISON: SECU VS STATE */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-scale-balanced"></i>
          </div>
          <div>
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Où va l'argent public (2024) ?</h3>
            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter italic">Comparaison Budget de la Sécu vs Budget de l'État</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 h-80">
          {/* Column 1: Social Security Budget */}
          <div className="flex flex-col h-full">
            <div className="text-center mb-2">
              <span className="block text-[8px] font-black uppercase text-gray-400 tracking-tighter">Budget Sécu (cotisations sociales et CSG)</span>
              <span className="text-sm font-black text-blue-600 tracking-tighter">685 Mds€</span>
            </div>
            <div className="flex-1 flex flex-col-reverse w-full bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
              {BUDGET_SECU_DIST.map((item, idx) => (
                <div 
                  key={idx}
                  style={{ 
                    height: `${(item.budget / 685) * 100}%`,
                    backgroundColor: item.color
                  }}
                  className="w-full flex items-center justify-center relative group"
                >
                  <div className="hidden group-hover:flex absolute z-10 bg-white border border-gray-200 p-2 rounded-lg shadow-xl -top-2 left-1/2 -translate-x-1/2 -translate-y-full flex-col items-center">
                    <span className="text-[8px] font-black uppercase text-gray-400 whitespace-nowrap">{item.name}</span>
                    <span className="text-[10px] font-black text-gray-900">{item.budget} Mds€</span>
                  </div>
                  {item.budget > 15 && (
                    <span className="text-[7px] font-black text-white leading-none text-center px-1 uppercase tracking-tighter drop-shadow-sm">
                      {item.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-x-1">
              {BUDGET_SECU_DIST.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1 min-w-0">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[6px] font-bold truncate uppercase tracking-tighter text-gray-500">
                    {item.name}: {item.budget} G
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-1 border-t border-gray-100 mt-1 space-y-0.5">
              <div className="flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation text-[6px] text-red-400"></i>
                <span className="text-[6px] font-black text-red-400 uppercase tracking-tighter italic">Fraudes sociales (travail dissimulé) : 8-10 Mds€</span>
              </div>
              <div className="flex items-center gap-1">
                <i className="fa-solid fa-circle-exclamation text-[6px] text-red-400"></i>
                <span className="text-[6px] font-black text-red-400 uppercase tracking-tighter italic">Exonérations cotisations sociales : ~80 Mds€</span>
              </div>
            </div>
          </div>

          {/* Column 2: State Budget */}
          <div className="flex flex-col h-full">
            <div className="text-center mb-2">
              <span className="block text-[8px] font-black uppercase text-gray-400 tracking-tighter">Budget Etat (impôts et taxes)</span>
              <span className="text-sm font-black text-red-600 tracking-tighter">500 Mds€</span>
            </div>
            <div className="flex justify-center flex-1 w-full bg-gray-50/50">
              <div className="flex-1 flex flex-col-reverse w-full bg-gray-100 rounded-2xl overflow-hidden border border-gray-200" style={{ height: '73%' }}> {/* (500/685)*100 */}
                {BUDGET_ETAT_DIST.map((item, idx) => (
                  <div 
                    key={idx}
                    style={{ 
                      height: `${(item.budget / 500) * 100}%`,
                      backgroundColor: item.color
                    }}
                    className="w-full flex items-center justify-center relative group"
                  >
                    <div className="hidden group-hover:flex absolute z-10 bg-white border border-gray-200 p-2 rounded-lg shadow-xl -top-2 left-1/2 -translate-x-1/2 -translate-y-full flex-col items-center">
                      <span className="text-[8px] font-black uppercase text-gray-400 whitespace-nowrap">{item.name}</span>
                      <span className="text-[10px] font-black text-gray-900">{item.budget} Mds€</span>
                    </div>
                    {item.budget > 15 && (
                      <span className="text-[7px] font-black text-white leading-none text-center px-1 uppercase tracking-tighter drop-shadow-sm">
                        {item.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-x-1">
              {BUDGET_ETAT_DIST.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1 min-w-0">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                  <span className={`text-[6px] font-bold truncate uppercase tracking-tighter ${item.name === 'Aide Entreprises' ? 'text-red-600 font-black' : 'text-gray-500'}`}>
                    {item.name}: {item.budget} G
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-1 border-t border-gray-100 mt-1 space-y-0.5">
                <div className="flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation text-[6px] text-red-400"></i>
                  <span className="text-[6px] font-black text-red-400 uppercase tracking-tighter italic">Fraude fiscale : 80-100 Mds€</span>
                </div>
                <div className="flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation text-[6px] text-red-400"></i>
                  <span className="text-[6px] font-black text-red-400 uppercase tracking-tighter italic">Optimisation fiscale : ~30 Mds€</span>
                </div>
              </div>
            </div>
          </div>

        <div className="bg-red-50 p-5 rounded-2xl border-2 border-red-100 space-y-4">
          <div className="flex items-start gap-3">
             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border border-red-100 mt-1">
               <i className="fa-solid fa-lightbulb text-red-500"></i>
             </div>
             <p className="text-[10px] font-black text-red-900 leading-relaxed uppercase tracking-tight italic">
               "Les aides publiques aux entreprises (en rouge) sont devenues le 1er poste de dépense de l'État : plus que l'Éducation Nationale et la Défense réunies !"
             </p>
          </div>
          <p className="text-[9px] font-medium text-red-800 leading-relaxed text-justify px-2">
            Ta fiche de paie indique que tu as en réalité <span className="font-black underline italic">deux salaires</span> : un sur ton compte tous les mois (net) et un pour les grands risques de la vie (retraite, invalidité, maladie, etc...) qui regroupe l'intégralité des cotisations et impôts. Tu as donc un <span className="font-bold">salaire direct</span> (ex: 2000€ sur ton compte) et un <span className="font-black italic">salaire socialisé</span> (environ 2000€ de cotisations). <span className="font-black italic underline">C'est ton salaire lié à ta qualification personnelle (diplôme et ancienneté).</span> <span className="font-black text-red-600">Baisser les cotisations c'est baisser ton salaire !!!</span>
          </p>
        </div>
      </div>

      {/* INFOGRAPHIE : ÉVOLUTION DES COTISATIONS */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
            <i className="fa-solid fa-hand-holding-medical"></i>
          </div>
          <div>
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Évolution des taux de cotisation Assurance Maladie</h3>
            <span className="text-[8px] font-bold text-gray-400">Salariés du secteur privé – Part salariale et patronale</span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={cotisationsWithTheory} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCsg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A855F7" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 800, fill: '#9ca3af' }} 
                dy={10}
              />
              <YAxis yAxisId="left" hide domain={[0, 25]} />
              <YAxis yAxisId="right" hide domain={[0, 75]} />
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                formatter={(value: any, name: string) => {
                  if (name === 'sal') return [`${value.toFixed(2)} %`, 'Taux Salarial'];
                  if (name === 'pat') return [`${value.toFixed(2)} %`, 'Taux Patronal'];
                  if (name === 'csg') return [`${value.toFixed(2)} %`, 'Part CSG (Maladie)'];
                  if (name === 'pop') return [`${value.toFixed(1)} M`, 'Pop. Française'];
                  return [value, name];
                }}
              />
              <ReferenceLine x="1967" stroke="#9ca3af" strokeDasharray="3 3" yAxisId="left" label={{ value: 'Fin élec. sécu', position: 'top', fill: '#9ca3af', fontSize: 6, fontWeight: 900 }} />
              <ReferenceLine x="1983" stroke="#9ca3af" strokeDasharray="3 3" yAxisId="left" label={{ value: 'Reprise/Fin élec.', position: 'top', fill: '#9ca3af', fontSize: 6, fontWeight: 900 }} />
              <ReferenceLine x="1996" stroke="#9ca3af" strokeDasharray="3 3" yAxisId="left" label={{ value: 'Plan Juppé', position: 'top', fill: '#9ca3af', fontSize: 6, fontWeight: 900 }} />
              <ReferenceLine x="2017" stroke="#ef4444" strokeDasharray="3 3" yAxisId="left" label={{ value: 'Plan Macron', position: 'top', fill: '#ef4444', fontSize: 6, fontWeight: 900 }} />
              <Bar yAxisId="right" dataKey="pop" fill="#94a3b8" opacity={0.15} barSize={12} radius={[4, 4, 0, 0]} name="pop" />
              <Area yAxisId="left" type="monotone" dataKey="pat" stackId="1" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPat)" name="pat" />
              <Area yAxisId="left" type="monotone" dataKey="sal" stackId="1" stroke="#ef4444" fillOpacity={1} fill="url(#colorSal)" name="sal" />
              <Area yAxisId="left" type="monotone" dataKey="csg" stackId="1" stroke="#A855F7" fillOpacity={1} fill="url(#colorCsg)" name="csg" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3b82f6]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Taux Patronal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">Taux Salarial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#A855F7]"></div>
            <span className="text-[9px] font-black uppercase text-gray-500">CSG (Part Maladie)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-md bg-[#94a3b8] opacity-20"></div>
            <span className="text-[9px] font-black uppercase text-gray-400">Pop. Française (Millions)</span>
          </div>
        </div>

        <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 flex flex-col gap-4">
          <p className="text-[9px] font-bold text-indigo-900 leading-relaxed italic text-center">
            "Nos hôpitaux sont financés exclusivement par la sécu qui elle même est financée par les cotisations sociales. Voilà l'évolution des cotisations sociales qui explique pourquoi il y a moins d'argent pour les hôpitaux ! Il est urgent d'augmenter le taux de cotisation sociale et les salaires !"
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/60 p-4 rounded-xl border border-indigo-200/50 space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-800 border-b border-indigo-100 pb-2">
                1947–1998 : L'Âge d'Or
              </h4>
              <ul className="space-y-2">
                <li className="text-[9px] font-bold text-indigo-900 flex items-start gap-2">
                   <span className="text-red-500">•</span>
                   <span>Les cotisations étaient uniques et transparentes.</span>
                </li>
                <li className="text-[9px] font-bold text-indigo-900 flex items-start gap-2">
                   <span className="text-red-500">•</span>
                   <span>Hausses régulières (7% en 1947 → 19,6% en 1995) pour financer l'extension de la couverture (médicaments, hospitalisation, généralisation des droits).</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/60 p-4 rounded-xl border border-indigo-200/50 space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-800 border-b border-indigo-100 pb-2">
                1998 : Le tournant de la CSG
              </h4>
              <p className="text-[9px] font-bold text-indigo-900 leading-relaxed">
                La CSG (impôt prélevé sur tous les revenus) a progressivement remplacé une partie des cotisations maladie. En 2023, la CSG représente <span className="font-black text-indigo-600">9,2 %</span> (dont 6,9 % affectés à la maladie).
              </p>
            </div>
          </div>

          <div className="bg-red-600 p-5 rounded-2xl border-2 border-red-700 shadow-lg text-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
              <i className="fa-solid fa-triangle-exclamation text-7xl"></i>
            </div>
            <h3 className="text-[11px] font-black uppercase mb-3 border-b border-white/20 pb-2 flex items-center gap-2">
              ⚠️ 2018 À AUJOURD'HUI : LA SUPPRESSION MACRONISTE
            </h3>
            <p className="text-[10px] font-bold leading-relaxed">
              Macron a supprimé la cotisation salariale maladie (0,75 %). Le financement est désormais assuré par :
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                <span className="block text-[8px] font-black uppercase text-white/70">La CSG</span>
                <span className="text-sm font-black tracking-tighter">6,9 % (Maladie)</span>
              </div>
              <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                <span className="block text-[8px] font-black uppercase text-white/70">Cotisations Patronales</span>
                <span className="text-sm font-black tracking-tighter">13 %</span>
              </div>
            </div>
            <p className="text-[9px] font-bold mt-4 opacity-80 leading-tight">
              Autres recettes : Taxes sur les tabacs, alcools, produits pharmaceutiques, etc.
            </p>
          </div>
        </div>

        {/* INFOGRAPHIE : CHÔMAGE VS EXONÉRATIONS */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-person-digging"></i>
          </div>
          <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Les cotisations sociales empêchent d'embaucher ?</h3>
        </div>

        <p className="text-[10px] text-gray-500 font-bold leading-relaxed px-4">
          Depuis 1979, les politiques d'exonérations de cotisations sociales se sont multipliées (80 Mds€ en 2024), sans effet notable sur le chômage. En parallèle, la part des salariés dont le salaire est financé par la Sécu (Hôpitaux, EHPAD, Social...) ne cesse de croître pour répondre aux besoins de la population.
        </p>

        <div className="h-[250px] w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={EMPLOYMENT_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }}
              />
              <YAxis 
                yAxisId="left"
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 900, fill: '#ef4444' }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 8, fontWeight: 900, fill: '#3b82f6' }}
                unit="Md€"
              />
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
              />
              <Legend 
                verticalAlign="top" 
                align="center" 
                iconType="circle"
                wrapperStyle={{ paddingBottom: '20px', fontSize: '8px', fontWeight: 'black', textTransform: 'uppercase' }}
              />
              <Bar 
                yAxisId="right"
                name="Exonérations (Mds€)" 
                dataKey="exemptions" 
                fill="#3b82f6" 
                opacity={0.3}
                radius={[4, 4, 0, 0]} 
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                name="Nombre de chômeurs (en millions)" 
                dataKey="unemployedCount" 
                stroke="#ef4444" 
                strokeWidth={3} 
                dot={{ r: 3, fill: '#ef4444', strokeWidth: 0 }} 
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                name="Salariés financés Sécu (%)" 
                dataKey="socialShare" 
                stroke="#10b981" 
                strokeWidth={3} 
                dot={{ r: 3, fill: '#10b981', strokeWidth: 0 }} 
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-50">
          <p className="text-[8px] font-black uppercase text-blue-800 tracking-tighter leading-tight text-center">
            Salariés "Sécu" : Hospitalièrs, salariés sécu, ASE, soignants libéraux, cliniques privées, EHPAD, cabinets médicaux...
          </p>
        </div>
      </div>

      {/* INFOGRAPHIE : INFLATION VS POINT D'INDICE */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <div>
              <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-800 leading-tight">Inflation (INSEE) vs Valeur du Point d'Indice</h3>
              <span className="text-[8px] font-bold text-gray-400">Base 100 en 2000 – La chute continue du pouvoir d'achat</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={INFLATION_DATA} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInflation" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 8, fontWeight: 800, fill: '#9ca3af' }} 
                  dy={10}
                />
                <YAxis hide domain={[90, 160]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                  formatter={(value: any, name: string, props: any) => {
                    if (name === 'inflation') return [value.toFixed(1), 'Inflation (IPC)'];
                    if (name === 'indexPoint') {
                      const euroValue = props.payload.valueEuro;
                      return [`${value.toFixed(1)} (${euroValue.toFixed(4)}€)`, 'Point d\'indice'];
                    }
                    return [value, name];
                  }}
                />
                <Area type="monotone" dataKey="inflation" stroke="#ef4444" fill="url(#colorInflation)" strokeWidth={3} name="inflation" />
                <Area type="monotone" dataKey="indexPoint" stroke="#3b82f6" fill="url(#colorLoss)" strokeWidth={3} name="indexPoint" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-4 px-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500"></div>
              <span className="text-[9px] font-black uppercase text-gray-500">Inflation (IPC INSEE)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-500"></div>
              <span className="text-[9px] font-black uppercase text-gray-500">Point d'Indice (Base 100 vs Euros)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-100 rounded opacity-60"></div>
              <span className="text-[9px] font-black uppercase text-red-600">Perte de pouvoir d'achat</span>
            </div>
          </div>

          <div className="bg-red-50 p-5 rounded-2xl border border-red-100 space-y-4">
             <div className="flex items-center gap-3 border-b border-red-200 pb-3">
               <div className="text-xl">📉</div>
               <p className="text-[10px] font-black text-red-900 uppercase tracking-tighter italic">
                 "LE GEL DU POINT D'INDICE EST UNE BAISSE DE SALAIRE DÉGUISÉE. DEPUIS 2000, NOUS AVONS PERDU PLUS DE 25% DE REMUNERATION"
               </p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-red-800 flex items-center gap-2">
                    <i className="fa-solid fa-snowflake"></i> LES ANNÉES DE GEL
                  </h4>
                  <p className="text-[8px] font-bold text-red-900/70 leading-relaxed text-justify">
                    De 2010 à 2016, puis de 2017 à 2022, le point d'indice est resté bloqué alors que les prix s'envolaient. Chaque passage à la caisse nous rappelle que notre travail est dévalué.
                  </p>
                </div>
                <div className="space-y-2 text-right">
                  <h4 className="text-[9px] font-black text-blue-800 flex items-center justify-end gap-2">
                    NOTRE REVENDICATION <i className="fa-solid fa-bullhorn text-[8px]"></i>
                  </h4>
                  <p className="text-[8px] font-bold text-blue-900 leading-relaxed">
                    Indexation immédiate du point d'indice sur l'inflation et rattrapage des années perdues. <br />
                    <span className="text-red-600 font-black text-[10px] text-right block mt-1 tracking-tighter uppercase leading-tight">Augmenter le point,<br />c'est respecter les agents !</span>
                  </p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* GDP Infographic: Evolution of wealth since 1945 */}
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6 mx-0 overflow-hidden">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#E30613] mx-auto mb-2">
            <i className="fa-solid fa-chart-line text-xl"></i>
          </div>
          <h3 className="text-sm font-black uppercase text-gray-900 tracking-tight flex items-center justify-center gap-2">
            Y'a plus de richesses en France ?
            <span className="bg-red-50 text-[#E30613] text-[8px] px-1.5 py-0.5 rounded-md border border-red-100">En Mds€</span>
          </h3>
          <p className="text-[10px] text-gray-500 font-bold leading-relaxed px-4">
            Depuis 1945, la richesse produite (PIB) a explosé (exprimée ici en milliards d'euros). Le financement de la Sécu (salaire socialisé) n'est pas une "charge" mais une part de cette richesse conquise par les travailleurs. 100% des richesses sont produites par celles et ceux qui travaillent !
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={GDP_DATA}
              margin={{ top: 20, right: 0, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} 
                dy={10}
              />
              <YAxis 
                hide 
                axisLine={false} 
                tickLine={false} 
              />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
              />
              <Legend 
                verticalAlign="top" 
                align="center" 
                iconType="circle"
                wrapperStyle={{ paddingBottom: '20px', fontSize: '9px', fontWeight: 'black', textTransform: 'uppercase' }}
              />
              <Bar 
                name="Salaire Socialisé (Sécu)" 
                dataKey="social" 
                stackId="a" 
                fill="#E30613" 
                radius={[0, 0, 0, 0]} 
              />
              <Bar 
                name="Salaire Direct (Net)" 
                dataKey="wages" 
                stackId="a" 
                fill="#3b82f6" 
                radius={[0, 0, 0, 0]} 
              />
              <Bar 
                name="Propriété Lucrative (Profit)" 
                dataKey="profit" 
                stackId="a" 
                fill="#cbd5e1" 
                radius={[4, 4, 0, 0]} 
              >
                <LabelList 
                  dataKey="profit" 
                  content={(props: any) => {
                    const { x, y, width, index } = props;
                    const entry = GDP_DATA[index];
                    const total = entry.social + entry.wages + entry.profit;
                    return (
                      <text 
                        x={x + width / 2} 
                        y={y - 8} 
                        fill="#64748b" 
                        textAnchor="middle" 
                        dominantBaseline="middle" 
                        fontSize={8} 
                        fontWeight="black"
                      >
                        {total}
                      </text>
                    );
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-red-50 p-5 rounded-2xl border border-red-100 italic">
          <p className="text-[10px] font-bold text-red-900 leading-tight">
            <i className="fa-solid fa-quote-left mr-2 opacity-30"></i>
            Contrairement aux idées reçues, la part des profits pèse de plus en plus lourd. Financer nos services publics et notre Secu est un choix politique, pas un manque de moyens !
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-[#E30613] border border-red-100">
            <i className="fa-solid fa-comments text-2xl"></i>
          </div>
          <h2 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tight">
            Nous contacter ou <span className="text-[#E30613]">nous suggérer une amélioration</span>
          </h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed px-4">
            Une idée pour l'appli ? Un problème sur vos droits ? Nous sommes à votre écoute.
          </p>
        </div>
      </div>

      {/* BULLE ADHÉSION */}
      <Link to="/adhesion" className="block bg-gradient-to-br from-[#E30613] to-red-800 p-8 rounded-[3rem] text-white shadow-xl shadow-red-200 relative overflow-hidden group active:scale-[0.98] transition-all">
        <div className="relative z-10 flex flex-col items-center text-center">
           <i className="fa-solid fa-heart-pulse text-3xl mb-4 animate-pulse"></i>
           <h3 className="text-lg font-black leading-tight uppercase tracking-tight mb-2 italic">
             "Se syndiquer ? t'y penses depuis longtemps, alors c'est le moment"
           </h3>
           <div className="inline-flex items-center gap-2 bg-white text-[#E30613] px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg">
             Je saute le pas <i className="fa-solid fa-arrow-right"></i>
           </div>
        </div>
        <i className="fa-solid fa-users-rays absolute -right-6 -bottom-6 text-9xl opacity-10 group-hover:scale-110 transition-transform duration-700"></i>
      </Link>

      {/* NOS LOCAUX (DÉPLACÉ ICI) */}
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-map-location-dot"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">nos locaux</h3>
        </div>
        
        <div className="pt-2">
          <Link 
            to="/locaux" 
            className="flex items-center justify-center gap-3 bg-red-50 hover:bg-[#E30613] py-6 rounded-3xl transition-all group border border-red-100 hover:shadow-lg active:scale-95"
          >
            <i className="fa-solid fa-map-marked-alt text-[#E30613] group-hover:text-white text-xl"></i>
            <span className="text-sm font-black text-gray-800 group-hover:text-white uppercase tracking-widest">Accéder à tous nos locaux</span>
          </Link>
        </div>
      </div>

      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white shadow-xl shadow-red-100">
        <div className="flex items-center gap-4 mb-6">
           <i className="fa-solid fa-headset text-2xl"></i>
           <h4 className="font-black text-sm uppercase tracking-tight">Permanence Syndicale</h4>
        </div>
        <div className="space-y-6">
          <div className="bg-white/10 p-5 rounded-2xl border border-white/20">
             <div className="text-[10px] font-black uppercase opacity-60 mb-2 tracking-[0.2em]">Téléphone Principal</div>
             <a href={`tel:${(state.config.contactPhone || '03 21 64 43 03').replace(/[\s.]/g, '')}`} className="flex items-center gap-3 text-2xl font-black mb-3 active:scale-95 transition-transform">
                <i className="fa-solid fa-phone-flip text-base"></i>
                {state.config.contactPhone || '03 21 64 43 03'}
             </a>
             <div className="text-[9px] opacity-70 font-bold uppercase tracking-widest">Du lundi au vendredi • 9h - 15h30</div>
          </div>

          <div className="bg-white/10 p-5 rounded-2xl border border-white/20">
             <div className="text-[10px] font-black uppercase opacity-60 mb-2 tracking-[0.2em]">Email Officiel</div>
             <a href={`mailto:${contactEmail}`} className="flex items-center gap-3 text-lg font-black active:scale-95 transition-transform truncate">
                <i className="fa-solid fa-envelope text-base"></i>
                {contactEmail}
             </a>
          </div>
        </div>
      </div>

      <div className="text-center py-4">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">CGT {state.config.institutionName?.toUpperCase() || 'CH BÉTHUNE/BEUVRY'} • CONTACTS 2026</p>
      </div>
    </div>
  );
};

export default Chiffres;
