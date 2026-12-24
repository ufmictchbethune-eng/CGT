
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppState } from '../types';

interface LetterGeneratorProps {
  state: AppState;
}

interface TemplateField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'date' | 'select';
  placeholder?: string;
  options?: string[];
  description?: string;
}

interface LetterTemplate {
  id: string;
  title: string;
  icon: string;
  description: string;
  articles: string[];
  fields: TemplateField[];
  generate: (data: Record<string, string>, institution: string) => string;
}

const TEMPLATES: LetterTemplate[] = [
  {
    id: 'entretien-rh',
    title: "Entretien RH Accompagné",
    icon: "fa-user-shield",
    description: "Demander un entretien auprès de votre hiérarchie ou des RH en précisant votre droit à l'accompagnement syndical.",
    articles: ["Article L. 511-1 du CGFP"],
    fields: [
      { id: 'nom', label: 'Votre Nom complet', type: 'text', placeholder: 'Jean Dupont' },
      { id: 'service', label: 'Votre Service / Unité', type: 'text', placeholder: 'Médecine interne, 3ème étage' },
      { id: 'destinataire', label: 'Destinataire', type: 'select', options: ['Direction des Ressources Humaines', 'Cadre de Santé', 'Direction de Pôle'] },
      { id: 'motif', label: 'Motif de la demande', type: 'textarea', placeholder: 'Sujet que vous souhaitez aborder (conditions de travail, projet de carrière, etc.)' },
    ],
    generate: (data, inst) => `À l'attention de la ${data.destinataire || 'hiérarchie'} 
${inst}

Objet : Demande d'entretien formel

Madame, Monsieur,

Je souhaite par la présente solliciter un entretien afin d'aborder les points suivants : 
${data.motif || "[Précisez ici brièvement les motifs de votre demande]"}.

Compte tenu de l'importance des sujets évoqués, je vous informe que je souhaite exercer mon droit à être accompagné(e) lors de cet échange par un représentant de l'organisation syndicale CGT ${inst}, conformément aux dispositions en vigueur sur l'accompagnement des agents.

Dans l'attente de votre retour concernant une date de rencontre, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

Fait à Béthune, le ${new Date().toLocaleDateString('fr-FR')}
${data.nom || "[Votre Nom]"}`
  },
  {
    id: 'sous-effectif',
    title: "Alerte Sous-Effectif",
    icon: "fa-users-slash",
    description: "Signaler officiellement une situation de travail dégradée par manque de personnel mettant en danger la sécurité des soins.",
    articles: ["Article L. 411-1 du CGFP (Obligation de sécurité)"],
    fields: [
      { id: 'nom', label: 'Votre Nom', type: 'text' },
      { id: 'service', label: 'Service concerné', type: 'text' },
      { id: 'shift', label: 'Horaire / Poste', type: 'select', options: ['Matin', 'Après-midi', 'Journée', 'Nuit'] },
      { id: 'present', label: 'Effectif Présent', type: 'text', placeholder: '2 IDE, 1 AS' },
      { id: 'manquant', label: 'Effectif Manquant par rapport au planning', type: 'text', placeholder: '1 AS, 1 IDE' },
      { id: 'risques', label: 'Risques identifiés', type: 'textarea', placeholder: 'Délai de réponse aux sonnettes, erreurs potentielles de traitement, épuisement physique...' },
    ],
    generate: (data, inst) => `À l'attention de la Direction de Soins et du Cadre de Pôle
Copie : Élus CGT au CSE / F3SCT

Objet : Signalement de mise en danger - Travail en sous-effectif critique

Madame, Monsieur,

En qualité d'agent au sein du service ${data.service || "[Service]"}, je tiens à vous alerter officiellement sur la situation de ce jour (${new Date().toLocaleDateString('fr-FR')}) en poste de ${data.shift || "[Poste]"}.

L'effectif présent est de ${data.present || "[Effectif présent]"} alors que le planning prévisionnel et la charge de soins exigent ${data.manquant || "[Effectif manquant]"} supplémentaire(s).

Cette situation génère des risques immédiats :
${data.risques || "Sécurité des patients compromise, épuisement des agents présents, impossibilité d'assurer la continuité des soins dans les normes de sécurité."}

En vertu de l'article L. 411-1 du CGFP, l'administration est tenue d'assurer la sécurité et de protéger la santé physique et mentale des agents. Je décline toute responsabilité en cas d'incident decoulant directement de ce manque de moyens humains que je vous signale par la présente.

Je vous demande de prendre les mesures immédiates nécessaires pour rétablir un effectif conforme.

Cordialement,
${data.nom || "[Votre Nom]"}`
  },
  {
    id: 'dgi-csc-f3sct',
    title: "Saisine F3SCT (DGI)",
    icon: "fa-triangle-exclamation",
    description: "Informer les élus et la direction d'un Danger Grave et Imminent nécessitant une intervention urgente.",
    articles: ["Article L. 412-1 & L. 412-2 du CGFP"],
    fields: [
      { id: 'nom', label: 'Votre Nom', type: 'text' },
      { id: 'lieu', label: 'Localisation précise du danger', type: 'text' },
      { id: 'description', label: 'Nature du danger', type: 'textarea', placeholder: 'Plafond menaçant de s\'écrouler, agression imminente, matériel défectueux dangereux...' },
    ],
    generate: (data, inst) => `À l'attention du Président de la F3SCT
Copie : Élus CGT à la F3SCT (Secrétariat)

Objet : Signalement d'un Danger Grave et Imminent (DGI)

Conformément aux dispositions du Code Général de la Fonction Publique, je vous informe par la présente de l'existence d'un danger grave et imminent situé à ${data.lieu || "[Lieu précis]"}.

Nature du danger :
${data.description || "[Décrivez ici précisément le danger]"}

Ce danger présente un risque immédiat pour la santé et la sécurité des agents ainsi que des usagers du service. J'exerce par la même occasion mon droit d'alerte.

Je vous demande de procéder immédiatement à une enquête et de prendre les mesures conservatoires nécessaires.

Fait à ${inst}, le ${new Date().toLocaleDateString('fr-FR')} ${new Date().toLocaleTimeString('fr-FR')}
Signature : ${data.nom || "[Votre Nom]"}`
  },
  {
    id: 'temps-partiel',
    title: "Demande de Temps Partiel",
    icon: "fa-clock",
    description: "Formuler une demande de temps partiel anticipée en citant les bases légales.",
    articles: ["Article L. 612-1 du CGFP"],
    fields: [
      { id: 'nom', label: 'Votre Nom', type: 'text' },
      { id: 'quotite', label: 'Quotité demandée', type: 'select', options: ['50%', '60%', '70%', '80%', '90%'] },
      { id: 'debut', label: 'Date de début souhaitée', type: 'date' },
      { id: 'duree', label: 'Durée souhaitée', type: 'select', options: ['6 mois', '12 mois'] },
      { id: 'motif', label: 'Motif (Optionnel)', type: 'textarea', placeholder: 'Raisons familiales, convenance personnelle...' },
    ],
    generate: (data, inst) => `À l'attention de la Direction des Ressources Humaines
Sous couvert de la hiérarchie directe

Objet : Demande d'autorisation de travail à temps partiel

Madame, Monsieur,

En application de l'article L. 612-1 du Code Général de la Fonction Publique, j'ai l'honneur de vous solliciter pour une autorisation de travail à temps partiel à hauteur de ${data.quotite || "[XX%]"}.

Je souhaiterais que cette organisation prenne effet le ${data.debut || "[Date]"} pour une durée de ${data.duree || "[Durée]"}.

${data.motif ? `Ma demande est motivée par : ${data.motif}` : "Cette demande est motivée par des convenances personnelles."}

Je reste à votre disposition pour échanger sur l'organisation des créneaux de travail liés à cette demande afin d'assurer la continuité du service.

Dans l'attente de votre décision, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

Cordialement,
${data.nom || "[Votre Nom]"}`
  },
  {
    id: 'protection-fonctionnelle',
    title: "Protection Fonctionnelle",
    icon: "fa-gavel",
    description: "Demander la protection de l'administration suite à des faits de violence, menaces ou harcèlement.",
    articles: ["Articles L. 134-1 à L. 134-12 du CGFP"],
    fields: [
      { id: 'nom', label: 'Votre Nom', type: 'text' },
      { id: 'date_faits', label: 'Date des faits', type: 'date' },
      { id: 'nature', label: 'Nature des faits', type: 'select', options: ['Menaces', 'Violence physique', 'Injures/Diffamation', 'Harcèlement moral'] },
      { id: 'details', label: 'Résumé des faits', type: 'textarea', placeholder: 'Décrivez brièvement ce qu\'il s\'est passé et qui est impliqué...' },
    ],
    generate: (data, inst) => `À l'attention de Monsieur le Directeur Général du ${inst}

Objet : Demande d'octroi de la protection fonctionnelle

Monsieur le Directeur Général,

Je vous sollicite par la présente pour obtenir le bénéfice de la protection fonctionnelle prévue par les articles L. 134-1 et suivants du Code Général de la Fonction Publique.

En effet, dans le cadre de mes fonctions, j'ai été victime des faits suivants le ${data.date_faits || "[Date]"} :
${data.nature || "[Nature]"} - ${data.details || "[Détails des faits]"}

Ces faits ont été subis à l'occasion de mon service et portent atteinte à ma dignité et à ma sécurité. 

La protection fonctionnelle oblige l'administration à protéger ses agents contre les attaques dont ils font l'objet et à réparer le cas échéant le préjudice qui en est résulté. Je vous demande donc de mettre en œuvre toutes les mesures d'accompagnement juridique et de soutien nécessaires.

Je reste à votre disposition pour vous fournir tout élément complémentaire (témoignages, rapports).

Je vous prie de recevoir, Monsieur le Directeur Général, l'assurance de ma considération distinguée.

Fait à ${inst}, le ${new Date().toLocaleDateString('fr-FR')}
Signature : ${data.nom || "[Votre Nom]"}`
  }
];

const LetterGenerator: React.FC<LetterGeneratorProps> = ({ state }) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [copySuccess, setCopySuccess] = useState(false);

  const selectedTemplate = TEMPLATES.find(t => t.id === selectedTemplateId);
  const institution = state.config.institutionName || 'CH Béthune/Beuvry';

  const handleCopy = () => {
    if (!selectedTemplate) return;
    const text = selectedTemplate.generate(formData, institution);
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="flex items-center gap-4 mb-2">
        <Link to="/outils" className="w-10 h-10 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#E30613] transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </Link>
        <div>
          <h1 className="text-xl font-black text-gray-900 uppercase tracking-tight">Générateur de Courriers</h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Alerte et Droits Administratifs</p>
        </div>
      </div>

      {!selectedTemplateId || !selectedTemplate ? (
        <div className="grid grid-cols-1 gap-4">
          {TEMPLATES.map(template => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplateId(template.id)}
              className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-5 text-left hover:border-red-200 hover:shadow-md transition-all group group-active:scale-[0.98]"
            >
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-[#E30613] group-hover:bg-[#E30613] group-hover:text-white transition-colors shrink-0">
                <i className={`fa-solid ${template.icon} text-xl`}></i>
              </div>
              <div>
                <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight mb-1">{template.title}</h3>
                <p className="text-[10px] text-gray-500 font-medium leading-relaxed">{template.description}</p>
              </div>
              <i className="fa-solid fa-chevron-right ml-auto text-gray-300 group-hover:text-[#E30613] transition-colors"></i>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#E30613] shadow-sm">
                      <i className={`fa-solid ${selectedTemplate.icon}`}></i>
                   </div>
                   <h2 className="font-black text-sm uppercase tracking-tight text-red-900">{selectedTemplate.title}</h2>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-red-800 tracking-tight leading-relaxed">Références légales :</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.articles.map(art => (
                      <span key={art} className="bg-white/80 px-2 py-1 rounded-lg text-[9px] font-black text-red-600 uppercase border border-red-200">
                        {art}
                      </span>
                    ))}
                  </div>
                </div>
             </div>
             <i className={`fa-solid ${selectedTemplate.icon} absolute -right-4 -bottom-4 text-7xl text-red-200/50`}></i>
          </div>

          <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
            <div className="space-y-5">
              {selectedTemplate.fields.map(field => (
                <div key={field.id} className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-1 tracking-widest">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea
                      placeholder={field.placeholder}
                      value={formData[field.id] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs font-bold focus:border-[#E30613] outline-none transition-all min-h-[100px]"
                    />
                  ) : field.type === 'select' ? (
                    <select
                      value={formData[field.id] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs font-bold focus:border-[#E30613] outline-none appearance-none cursor-pointer"
                    >
                      <option value="">Sélectionnez...</option>
                      {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.id] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs font-bold focus:border-[#E30613] outline-none transition-all"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-50">
              <div className="bg-gray-900 rounded-[2.5rem] p-6 text-white overflow-hidden relative group">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">Aperçu du courrier</span>
                   <button 
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-4 py-2 ${copySuccess ? 'bg-green-500' : 'bg-[#E30613]'} rounded-xl text-[10px] font-black uppercase transition-all active:scale-95`}
                   >
                     <i className={`fa-solid ${copySuccess ? 'fa-check' : 'fa-copy'}`}></i>
                     {copySuccess ? 'Copié !' : 'Copier le texte'}
                   </button>
                </div>
                <div className="relative">
                   <pre className="text-[11px] font-medium leading-relaxed whitespace-pre-wrap font-sans opacity-90 min-h-[200px]">
                    {selectedTemplate.generate(formData, institution)}
                   </pre>
                </div>
              </div>
            </div>

            <button 
              onClick={() => {
                setSelectedTemplateId(null);
                setFormData({});
              }}
              className="w-full py-4 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:text-[#E30613] transition-colors"
            >
              Retour à la liste
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LetterGenerator;
