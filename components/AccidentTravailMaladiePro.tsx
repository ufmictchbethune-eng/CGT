import React from 'react';
import { Link } from 'react-router-dom';
import { AppState } from '../types';

interface Props {
  state: AppState;
}

const AccidentTravailMaladiePro: React.FC<Props> = ({ state }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-[#E30613] text-white pt-12 pb-8 px-6 rounded-b-[3rem] shadow-xl relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12 blur-xl"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <Link to="/outils" className="absolute left-0 top-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md active:scale-90 transition-transform">
            <i className="fa-solid fa-arrow-left"></i>
          </Link>
          
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg transform rotate-3">
            <i className="fa-solid fa-truck-medical text-3xl text-[#E30613]"></i>
          </div>
          
          <h1 className="text-2xl font-black uppercase tracking-tight mb-2 leading-tight">Accident de Service <br/>& Maladie Imputable</h1>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/90 bg-black/20 px-3 py-1 rounded-full">
            Vos droits statutaires ne réparent pas tout
          </p>
          <p className="text-xs font-medium mt-3 italic opacity-90 max-w-[280px]">
            Exigez l'indemnisation de vos préjudices ! (CITIS, soins remboursés, indemnisation complémentaire...)
          </p>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 -mt-4 relative z-20">
        
        {/* 1. Droits immédiats */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-4 flex items-center gap-2">
            <i className="fa-solid fa-1"></i> Des Droits Immédiats
          </h2>
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#E30613]"></div>
              <h3 className="font-black text-xs uppercase text-gray-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-5 bg-[#E30613] text-white rounded flex items-center justify-center text-[10px]">1</span>
                CITIS
              </h3>
              <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                Congé pour invalidité temporaire imputable au service lorsque l'incapacité résulte d'un accident ou d'une maladie reconnue imputable.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <h3 className="font-black text-xs uppercase text-gray-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-500 text-white rounded flex items-center justify-center text-[10px]">2</span>
                Traitement maintenu
              </h3>
              <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                Le fonctionnaire conserve l'intégralité de son traitement jusqu'à la reprise du service ou la mise à la retraite.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <h3 className="font-black text-xs uppercase text-gray-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-5 bg-emerald-500 text-white rounded flex items-center justify-center text-[10px]">3</span>
                Soins et frais
              </h3>
              <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                Remboursement des honoraires médicaux et des frais directement entraînés par l'accident ou la maladie.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Une indemnisation, même sans faute */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-4 flex items-center gap-2">
            <i className="fa-solid fa-2"></i> Indemnisation, même sans faute
          </h2>
          <p className="text-xs text-gray-700 font-medium leading-relaxed mb-3">
            La jurisprudence <strong className="text-gray-900">Moya-Caville</strong> permet à l'agent d'obtenir réparation de préjudices non couverts par l'ATI ou la rente :
          </p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium">
              <i className="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i> Souffrances physiques et psychiques
            </li>
            <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium">
              <i className="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i> Déficit fonctionnel temporaire ou permanent
            </li>
            <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium">
              <i className="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i> Préjudice moral, troubles dans les conditions d'existence
            </li>
            <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium">
              <i className="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i> Préjudices d'agrément, esthétique ou sexuel
            </li>
            <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium">
              <i className="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i> Frais, aide humaine et autres préjudices patrimoniaux non couverts
            </li>
          </ul>
          <div className="bg-red-50 text-red-800 p-3 rounded-xl border border-red-100 text-[10px] font-bold">
            <i className="fa-solid fa-triangle-exclamation mr-1"></i> L'ATI ou la rente ne réparent pas tout ! Elles couvrent forfaitairement surtout les pertes de revenus. Les autres préjudices doivent être réclamés.
          </div>
        </div>

        {/* 3. En cas de faute */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-4 flex items-center gap-2">
            <i className="fa-solid fa-3"></i> En cas de faute : Réparation Intégrale
          </h2>
          <p className="text-xs text-gray-700 font-medium leading-relaxed mb-3">
            Défaut de prévention, organisation dangereuse, matériel inadapté, alertes ignorées, exposition maintenue...
          </p>
          <p className="text-[10px] text-gray-600 font-medium leading-relaxed mb-3">
            La responsabilité de l'administration peut être engagée pour réparer l'ensemble du dommage, sans double indemnisation.
          </p>
          <div className="bg-gray-800 text-white p-4 rounded-2xl relative overflow-hidden">
            <i className="fa-solid fa-gavel absolute -right-2 -bottom-2 text-5xl opacity-10"></i>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-1 text-gray-300">Conseil d'État - 5 Juin 2025</h4>
            <p className="text-[9px] font-medium leading-relaxed opacity-90">
              Une maladie déjà reconnue imputable ne doit pas faire l'objet d'un nouvel examen du lien avec le service pour l'indemnisation sans faute : il faut prouver les préjudices et leur lien direct avec la maladie.
            </p>
          </div>
        </div>

        {/* 4. Reconnaissance */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-4 flex items-center gap-2">
            <i className="fa-solid fa-4"></i> Reconnaissance (CGFP)
          </h2>
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <h3 className="font-black text-xs uppercase text-gray-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-5 bg-gray-300 text-gray-800 rounded flex items-center justify-center text-[10px]">1</span>
                Maladie au tableau
              </h3>
              <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                Toutes les conditions sont remplies : la maladie est présumée imputable au service.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <h3 className="font-black text-xs uppercase text-gray-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-5 bg-gray-300 text-gray-800 rounded flex items-center justify-center text-[10px]">2</span>
                Tableau, condition manquante
              </h3>
              <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                La maladie peut être reconnue si elle est directement causée par l'exercice des fonctions.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <h3 className="font-black text-xs uppercase text-gray-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-5 bg-gray-300 text-gray-800 rounded flex items-center justify-center text-[10px]">3</span>
                Maladie hors tableau
              </h3>
              <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                Elle peut être reconnue si elle est essentiellement et directement causée par les fonctions et susceptible d'entraîner au moins 25% d'incapacité permanente.
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-[10px] font-bold text-blue-800 text-center">
              Hors tableau ne veut pas dire hors droit ! Le seuil de 25% ne concerne que les maladies non désignées dans un tableau.
            </div>
          </div>
        </div>

        {/* 5. Preuves & 6. Délais */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-3">
              <i className="fa-solid fa-magnifying-glass"></i> Preuves du lien
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium"><i className="fa-solid fa-file-medical text-gray-400 mt-0.5"></i> Certificats, comptes-rendus, avis médecine du travail</li>
              <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium"><i className="fa-solid fa-clipboard-list text-gray-400 mt-0.5"></i> Fiche de poste, expositions, contraintes physiques/psychiques</li>
              <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium"><i className="fa-solid fa-calendar-days text-gray-400 mt-0.5"></i> Plannings, sous-effectif, surcharge, événements traumatiques</li>
              <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium"><i className="fa-solid fa-envelope-open-text text-gray-400 mt-0.5"></i> Courriels, signalements, attestations</li>
              <li className="flex items-start gap-2 text-[10px] text-gray-600 font-medium"><i className="fa-solid fa-book text-gray-400 mt-0.5"></i> DUERP, alertes CSE/formation spécialisée</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-3">
              <i className="fa-solid fa-clock"></i> Délais à ne pas manquer
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-black text-xs text-gray-800 uppercase">Accident</span>
                <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-md">Dans les 15 jours</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-black text-xs text-gray-800 uppercase">Maladie</span>
                <span className="text-[9px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-md text-right max-w-[150px]">15j après constatation (ou dans les 2 ans)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-gray-800 uppercase">Arrêt de travail</span>
                <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-md">Dans les 48 heures</span>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Pour être indemnisé */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#E30613] mb-3 flex items-center gap-2">
            <i className="fa-solid fa-file-invoice-dollar"></i> Pour être indemnisé(e)
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-[10px] text-gray-700 font-medium marker:font-black marker:text-gray-400">
            <li>Conserver la décision reconnaissant l'imputabilité.</li>
            <li>Faire évaluer médicalement les séquelles et chaque poste de préjudice.</li>
            <li>Adresser une demande indemnitaire préalable, précise, justifiée et chiffrée.</li>
            <li>En cas de refus ou de silence, faire vérifier sans attendre les recours et la prescription quadriennale.</li>
          </ol>
        </div>

        {/* Conclusion CGT */}
        <div className="bg-gray-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <i className="fa-solid fa-hand-fist absolute -right-4 -bottom-4 text-7xl opacity-10"></i>
          <h3 className="font-black text-xs uppercase tracking-widest text-[#E30613] mb-2 text-center">La CGT revendique</h3>
          <p className="text-[10px] font-bold text-center mb-4 opacity-90">La santé des agents n'est pas une variable d'ajustement !</p>
          <div className="space-y-3">
            <div className="bg-white/10 p-3 rounded-xl border border-white/10">
              <h4 className="font-black text-[9px] uppercase tracking-wider text-red-400 mb-1">Reconnaissance rapide</h4>
              <p className="text-[9px] opacity-80">Des décisions loyales, motivées, sans laisser les agents dans l'attente.</p>
            </div>
            <div className="bg-white/10 p-3 rounded-xl border border-white/10">
              <h4 className="font-black text-[9px] uppercase tracking-wider text-red-400 mb-1">Information systématique</h4>
              <p className="text-[9px] opacity-80">Chaque agent doit être informé de son droit à une indemnisation complémentaire.</p>
            </div>
          </div>
          <div className="mt-5 text-center">
            <p className="font-black uppercase text-xs tracking-widest mb-1 text-white">Accidenté(e) ou Malade ?</p>
            <p className="text-[10px] font-bold text-[#E30613] uppercase tracking-widest bg-white inline-block px-3 py-1 rounded-full">Ne restez pas seul(e) !</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AccidentTravailMaladiePro;
