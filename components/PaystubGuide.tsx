
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AppState } from '../types';
import { SiteContent } from '../site';

interface PaystubGuideProps {
  state: AppState;
  site: SiteContent;
}

const PAYSTUB_ZONES = [
  {
    id: 'header',
    title: 'Identification & Grade',
    description: 'Contient tes informations personnelles, ton grade (ex: IDE, AS, Adjoint admin), ton échelon et ton Indice Majoré (IM).',
    details: 'L\'Indice Majoré est crucial car il sert de base au calcul de ton traitement de base : Traitement Brut = IM x Valeur du point.',
    icon: 'fa-user-tie'
  },
  {
    id: 'traitement',
    title: 'Traitements & Primes',
    description: 'Ton salaire brut global : traitement indiciaire et compléments.',
    details: 'Il comprend le traitement de base (IM x Point), le CTI (Ségur), l\'indemnité de résidence et tes primes (sujétion, service).',
    icon: 'fa-money-bill-wave'
  },
  {
    id: 'retenues',
    title: 'Cotisations Salariales',
    description: 'Ce qui est déduit de ton brut pour la protection sociale.',
    details: "CNRACL (Retraite),CAF, Santé, CGOS, ...C'est ton deuxième salaire + malheureusement des taxes que nous combattons comme la CSG et la Taxe sur les salaires...",
    icon: 'fa-minus-circle'
  },
  {
    id: 'patronal',
    title: 'Cotisations Patronales',
    description: 'Ce que l\'hôpital verse "en plus" pour ta protection.',
    details: 'Le CHU paie environ 30% de ton brut rien que pour la retraite (CNRACL), plus la maladie, la famille et la formation (ANFH).',
    icon: 'fa-building-columns'
  },
  {
    id: 'net',
    title: 'Net à Payer',
    description: 'La somme qui arrive réellement sur ton compte.',
    details: 'C\'est le montant final après déduction de toutes les charges et de l\'impôt à la source.',
    icon: 'fa-euro-sign'
  }
];

const ALL_PRIMES = [
  // 1) Conditions de travail
  {
    category: "Conditions de travail",
    title: "Allocation forfaitaire de télétravail",
    description: "Participation financière aux frais de télétravail.",
    details: "Allocation forfaitaire versée aux agents exerçant leurs fonctions en télétravail pour participer au remboursement des coûts quotidiens liés à l'activité (électricité, chauffage, internet, etc.). Directives de l'arrêté de décembre 2020.",
    icon: "fa-laptop-house"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité de chaussures et vêtements de travail",
    description: "Aide pour l'achat et le nettoyage des vêtements de service.",
    details: "Allouée pour compenser l'achat et l'entretien des vêtements et chaussures réglementaires de travail si l'établissement ne les fournit pas directement ou ne prend pas en charge leur lavage.",
    icon: "fa-shirt"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité forfaitaire de risque",
    description: "Prime de risque pour services à contraintes particulières.",
    details: "Allouée aux personnels disponible la majorité de leurs temps de travail dans des services spécifiques présentant des risques particuliers ou des contraintes psychologiques ou physiques lourdes (urgences, structures de médecine d'urgence, unité psychiatrie, etc.).",
    icon: "fa-triangle-exclamation"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité horaire pour travail de nuit",
    description: "Majoration horaire allouée pour le travail nocturne.",
    details: "Majoration horaire spécifique versée pour chaque heure de travail effectif accomplie pendant la période de nuit (entre 21h et 6h), destinée à compenser la pénibilité des horaires nocturnes.",
    icon: "fa-moon"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité horaire pour travaux supplémentaires",
    description: "Heures supplémentaires d'exécution ordonnées par la hiérarchie.",
    details: "Permet de payer et compenser les heures de travail accomplies au-delà de la durée normale du travail, ordonnées par la hiérarchie ou imposées par les nécessités de service, et non récupérées.",
    icon: "fa-clock-rotate-left"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité d'astreinte",
    description: "Compensation d'astreinte à domicile ou à proximité.",
    details: "Indemnisation réglementaire compensant l'obligation de demeurer soit à domicile, soit à proximité de l'établissement, afin d'être en mesure d'intervenir pour accomplir un travail d'urgence.",
    icon: "fa-house-signal"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité pour travail les dimanches et jours fériés",
    description: "Forfait d'indemnisation pour dimanches travaillés.",
    details: "Forfait de majoration horaire alloué pour chaque heure accomplie un dimanche ou un jour férié, reconnaissant les charges et contraintes de continuité du service public de soins.",
    icon: "fa-calendar-day"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité pour travaux dangereux, incommodes, insalubres ou salissants",
    description: "Sujétion pour conditions d'exercice particulièrement insalubres.",
    details: "Destinée à compenser financièrement l'exposition à des conditions de travail insalubres, pénibles, toxiques ou comportant l'utilisation d'outillages ou de matières salissantes.",
    icon: "fa-biohazard"
  },
  {
    category: "Conditions de travail",
    title: "Indemnité pour l’utilisation d’outillage personnel",
    description: "Compensation pour l'utilisation de son propre matériel.",
    details: "Versée aux ouvriers et agents de la filière technique qui emploient couramment leur propre matériel ou outillage professionnel personnel pour accomplir leurs missions pour l'hôpital.",
    icon: "fa-screwdriver-wrench"
  },

  // 2) Grades
  {
    category: "Grades",
    title: "Indemnité compensatrice de logement",
    description: "Prise en charge de logement pour contraintes de fonction.",
    details: "Versée aux agents de direction ou techniques ayant droit à un logement de fonction pour nécessité absolue de service lorsque l'établissement est dans l'impossibilité d'en fournir un ou de loger l'agent.",
    icon: "fa-house-laptop"
  },
  {
    category: "Grades",
    title: "Indemnité forfaitaire pour travaux supplémentaires",
    description: "Heures supp forfaitisées des cadres de direction (cat A).",
    details: "Forfait alloué aux cadres de la filière administrative (catégorie A) ou technique pour rétribuer la forte charge de dépassement horaire et les responsabilités hiérarchiques.",
    icon: "fa-briefcase"
  },
  {
    category: "Grades",
    title: "Prime d'assistance à la régulation médicale",
    description: "Valorisation indispensable des ARM au SAMU.",
    details: "Allouée aux assistants de régulation médicale (ARM) du SAMU/CRRA pour valoriser l'importance de leurs compétences d'orientation d'urgence et compenser de fortes sujétions.",
    icon: "fa-headset"
  },
  {
    category: "Grades",
    title: "Prime d'encadrement",
    description: "Valorisation des fonctions de gestion et de management.",
    details: "Destinée aux cadres de la filière médico-technique ou rééducation exerçant des responsabilités régulières de gestion d'équipe, de supervision et de régulation d'unité.",
    icon: "fa-users"
  },
  {
    category: "Grades",
    title: "Prime d'engagement pour certains personnels de rééducation",
    description: "Prime de fidélisation pour spécialités en tension.",
    details: "Visant à fidéliser les personnels de la filière rééducation (comme les masseurs-kinésithérapeutes, ergothérapeutes...) recrutés ou en fonction dans des spécialités en forte tension.",
    icon: "fa-handshake"
  },
  {
    category: "Grades",
    title: "Prime d'exercice médical",
    description: "Prime d'exclusivité d'activité publique.",
    details: "Octroyée aux praticiens hospitaliers et médecins s'engageant à exercer de façon exclusive leur activité médicale au sein de l'hôpital public, sans clientèle privée extérieure.",
    icon: "fa-user-doctor"
  },
  {
    category: "Grades",
    title: "Prime de technicité et indemnité forfaitaire technique",
    description: "Sujétion ingénieurs et techniciens supérieurs hospitaliers.",
    details: "Valorise les contraintes techniques, l'expertise d'ingénierie et le niveau de technicité requis pour le corps des ingénieurs et techniciens supérieurs hospitaliers.",
    icon: "fa-gears"
  },
  {
    category: "Grades",
    title: "Prime de sujétion attribuée aux aides-soignants",
    description: "Compensation d'hygiène et de contact aides-soignants.",
    details: "Indemnité mensuelle de base compensant les sujétions inhérentes à l'accomplissement des fonctions d'aide-soignant ou d'auxiliaire de puériculture (contact permanent, manutention, hygiène...).",
    icon: "fa-hand-holding-heart"
  },
  {
    category: "Grades",
    title: "Prime spéciale attribuée aux IDE anesthésistes",
    description: "Prime IADE valorisant la haute technicité d'anesthésie.",
    details: "Spécifique aux infirmiers anesthésistes diplômés d'État (IADE), reconnaissant leur haut niveau de technicité et la responsabilité accrue liée à l'assistance en anesthésie-réanimation.",
    icon: "fa-syringe"
  },
  {
    category: "Grades",
    title: "Prime spéciale de début de carrière",
    description: "Soutien aux infirmiers et paramédicaux débutants.",
    details: "Destinée à revaloriser l'attractivité des personnels infirmiers et de rééducation en début de parcours professionnel au sein des établissements de santé publics.",
    icon: "fa-seedling"
  },
  {
    category: "Grades",
    title: "Prime spéciale attribuée aux auxiliaires médicaux en pratique avancée",
    description: "Prime de reconnaissance pour les IPA qualifiés.",
    details: "Allouée aux infirmiers en pratique avancée (IPA) pour compenser les nouvelles compétences cliniques qualifiées, la responsabilité accrue de prescription et le suivi autonome.",
    icon: "fa-user-nurse"
  },
  {
    category: "Grades",
    title: "Prime spécifique attribuée à certains agents paramédicaux",
    description: "Valorisation de compétences spécifiques hospitalières.",
    details: "Versée à diverses catégories de personnels de soins et paramédicaux pour compenser les contraintes de service et valoriser leur niveau de compétences techniques professionnelles.",
    icon: "fa-stethoscope"
  },

  // 3) Fonctions
  {
    category: "Fonctions",
    title: "Complément de rémunération pour les directeurs généraux des CHR ou CHU",
    description: "Aide de responsabilité de direction générale de pôle régional.",
    details: "Destiné aux directeurs généraux de Centres Hospitaliers Universitaires en rémunération de la complexité extrême et la responsabilité liées à la conduite de ces grands établissements de recours.",
    icon: "fa-circle-user"
  },
  {
    category: "Fonctions",
    title: "Complément indemnitaire annuel",
    description: "Part variable (CIA) du régime indemnitaire RIFSEEP.",
    details: "Tenant compte de l'engagement professionnel, de la manière de servir et de la réalisation d'objectifs professionnels évalués lors de l'entretien d'évaluation annuel.",
    icon: "fa-chart-pie"
  },
  {
    category: "Fonctions",
    title: "Émoluments dus par les incapables majeurs aux gérants de tutelle",
    description: "Compensation de gestion de protection des majeurs.",
    details: "Indemnisation et frais de mandat perçus par les mandataires ou gérants de tutelle hospitaliers chargés de la protection juridique et de l'aide aux dossiers des résidents majeurs protégés.",
    icon: "fa-gavel"
  },
  {
    category: "Fonctions",
    title: "Indemnité d'intérim",
    description: "Compensation pour gestion temporaire d'un poste vacant.",
    details: "Allouée à un agent qui assure temporairement la direction ou la gérance vacante d'un autre établissement public ou d'importantes fonctions d'encadrement en sus de ses tâches habituelles.",
    icon: "fa-user-tie"
  },
  {
    category: "Fonctions",
    title: "Indemnité de direction commune",
    description: "Prime de responsabilité lors d'établissements mutualisés.",
    details: "Allouée aux personnels de direction assurant de façon conjointe la gestion et l'administration de plusieurs établissements fusionnés ou partageant un pôle commun.",
    icon: "fa-arrows-split-up-and-left"
  },
  {
    category: "Fonctions",
    title: "Indemnité de responsabilité des régisseurs d’avance et des régisseurs de recettes",
    description: "Responsabilité pécuniaire d'encaissement de fonds publics.",
    details: "Compense la responsabilité pécuniaire et personnelle de l'agent qui opère le maniement direct des recettes d'avances ou de recettes réglementées de son service.",
    icon: "fa-wallet"
  },
  {
    category: "Fonctions",
    title: "Indemnité fixe de fonctions, de sujétions et d’expertise",
    description: "Partie fixe (IFSE) du régime indemnitaire de référence RIFSEEP.",
    details: "Indemnité mensuelle rétribuant le niveau de responsabilité du poste, l'expertise requise et les sujétions d'exercice professionnel de l'agent sur ses fonctions.",
    icon: "fa-award"
  },
  {
    category: "Fonctions",
    title: "Indemnité pour l'aide aux autopsies",
    description: "Sujétion d'aide technique de recherche mortuaire.",
    details: "Versée aux techniciens ou aides de laboratoire de pathologie contribuant aux opérations techniques d'autopsies médico-légales ou scientifiques en médecine.",
    icon: "fa-flask-vial"
  },
  {
    category: "Fonctions",
    title: "Indemnité pour la conduite de certains véhicules",
    description: "Compensation de conduite automobile d'appareils spéciaux.",
    details: "Accordée aux conducteurs de poids lourds, d'ambulances du SAMU, d'engins routiers spéciaux de chantier ou de transports en commun de l'établissement.",
    icon: "fa-truck"
  },
  {
    category: "Fonctions",
    title: "Indemnité pour la réalisation de toilettes mortuaires ou de mises en bières",
    description: "Sujétion émotionnelle liée aux soins post-mortem.",
    details: "Allouée pour compenser la pénibilité des toilettes mortuaires, habillage des défunts et manutention de mise en bière des corps par l'agent ou adjoint technique habilité.",
    icon: "fa-heart-pulse"
  },
  {
    category: "Fonctions",
    title: "Indemnité spéciale de manipulation d'argent et de valeurs",
    description: "Risque lié à la manipulation permanente de liquidités.",
    details: "Allouée aux encaisseurs, caissiers ou billettistes obligés de manipuler quotidiennement et couramment d'importantes liquidités, chèques ou valeurs fiduciaires.",
    icon: "fa-scale-unbalanced-flip"
  },
  {
    category: "Fonctions",
    title: "Prime d'engagement collectif",
    description: "Projet d'équipe d'unité pour la qualité des soins.",
    details: "Ancienne prime d'intéressement collectif, reformulée par décret en juillet 2021. Récompense la réalisation d'un projet d'unité d'exercice ou d'amélioration collective du service.",
    icon: "fa-people-group"
  },
  {
    category: "Fonctions",
    title: "Prime d'exercice en soins critiques",
    description: "Compensation de 118 euros net pour infirmiers de réa.",
    details: "Indemnité forfaitaire mensuelle spécifique de 118€ net versée aux infirmiers et cadres de santé exerçant en réanimation, soins intensifs continus et néonatalogie avancée.",
    icon: "fa-heart-crack"
  },
  {
    category: "Fonctions",
    title: "Prime de collaborateur du praticien chef de pôle d'activité clinique ou médico-technique",
    description: "Soutien et appui permanent pour le chef de pôle.",
    details: "Allouée aux assistants de pôle, adjoints ou cadres administratifs apportant un soutien de secrétariat direct et structurel au praticien chef de pôle d'activité clinique ou médico-technique.",
    icon: "fa-paste"
  },
  {
    category: "Fonctions",
    title: "Prime d'assistant de soins en gérontologie",
    description: "Valorisation de la formation certifiée ASG gériatrique.",
    details: "Attribuée aux aides-soignants ou aides médico-psychologiques ayant validé la formation certifiante d'assistant de gérontologie et exerçant auprès des aînés dépendants.",
    icon: "fa-hand-holding-medical"
  },
  {
    category: "Fonctions",
    title: "Prime de coopération",
    description: "Compensation des protocoles de coopération de soins.",
    details: "Allouée aux professionnels de santé engagés dans des protocoles de coopération nationale ou locale autorisant des délégations d'actes cliniques ou transferts d'activités.",
    icon: "fa-people-arrows"
  },
  {
    category: "Fonctions",
    title: "Prime de laboratoire",
    description: "Sujétion technique liée aux analyses médicales.",
    details: "Octroyée à certains personnels effectuant des analyses biologiques régulières ou de la recherche complexe au sein des laboratoires d'analyses médicales hospitaliers.",
    icon: "fa-vial-circle-check"
  },
  {
    category: "Fonctions",
    title: "Prime « Grand âge »",
    description: "Prime de 118 euros brut mensuel d'aînés.",
    details: "Revalorisation de 118€ brut mensuel versée aux aides-soignants, auxiliaires de puériculture et ASH titulaires ou contractuels travaillant en EHPAD, USLD ou services gériatriques.",
    icon: "fa-person-cane"
  },
  {
    category: "Fonctions",
    title: "Prime pour études et projets de travaux neufs",
    description: "Aide pour conception de chantiers immobiliers d'envergure.",
    details: "Versée aux techniciens, ingénieurs ou administratifs de direction de travaux supervisant les études techniques de rénovation lourde ou chantiers neufs du CHU.",
    icon: "fa-drafting-compass"
  },
  {
    category: "Fonctions",
    title: "Prime pour les agents exerçant des fonctions administratives au sein d'un comité de protection des personnes",
    description: "Appui administratif du secrétariat CPP.",
    details: "Allouée aux personnels assurant à demeure le secrétariat et le suivi technique et administratif réglementaire des Comités de Protection des Personnes (CPP).",
    icon: "fa-folder-closed"
  },
  {
    category: "Fonctions",
    title: "Prime de fonction et de résultats (PFR)",
    description: "Part modulable d'objectifs de certains cadres.",
    details: "Dispositif indemnitaire de certains cadres hospitaliers permettant de moduler en partie les primes selon les objectifs de performance assignés et les résultats attestés.",
    icon: "fa-gauge"
  },

  // 4) Localisation de l'établissement
  {
    category: "Localisation de l'établissement",
    title: "Indemnité de résidence",
    description: "Compensation du coût locatif local.",
    details: "Destinée à amortir le coût de la vie locale, calculée en pourcentage du traitement brut selon 3 zones territoriales définies nationalement (le CH de Béthune est classé en zone 2 à 1%).",
    icon: "fa-map-pin"
  },
  {
    category: "Localisation de l'établissement",
    title: "Indemnité de sujétion géographique",
    description: "Prime de relocalisation et d'éloignement Outre-Mer.",
    details: "Visant à compenser l'écart d'installation géographique (ex-IPSI) et à inciter l'affectation d'agents titulaires métropolitains dans des zones d'Outre-mer en tension.",
    icon: "fa-location-crosshairs"
  },
  {
    category: "Localisation de l'établissement",
    title: "Indemnité exceptionnelle de mobilité",
    description: "Prime de soutien suite à une mutation forcée d'unité.",
    details: "Allouée aux agents de la FPH faisant l'objet d'un déménagement ou transfert d'affectation obligatoire suite à une fusion ou restructuration d'unités de soin.",
    icon: "fa-truck-ramp-box"
  },
  {
    category: "Localisation de l'établissement",
    title: "Prime d'attractivité territoriale",
    description: "Prime d'incitation à l'attrait d'affectation en tension.",
    details: "Visant à attirer et fidéliser des personnels paramédicaux ou de soins exerçant dans des territoires géographiques souffrant d'un important déficit de recrutement.",
    icon: "fa-earth-europe"
  },
  {
    category: "Localisation de l'établissement",
    title: "Prime spéciale d'installation",
    description: "Aide pour première installation en zone urbaine difficile.",
    details: "Destinée aux nouveaux fonctionnaires qui reçoivent leur première affectation dans certaines agglomérations tendues spécifiques (IDF/Lille) pour les aider à s'installer.",
    icon: "fa-building-circle-check"
  },
  {
    category: "Localisation de l'établissement",
    title: "Prime spécifique d'installation",
    description: "Aide d'installation d'outre-mer.",
    details: "Allouée aux fonctionnaires mutés dans un département d'outre-mer pour pallier l'éloignement et faciliter leur insertion géographique de long terme.",
    icon: "fa-plane-arrival"
  },

  // 5) Charges de famille
  {
    category: "Charges de famille",
    title: "Supplément familial de traitement",
    description: "SFT indexé sur le nombre d'enfants à charge.",
    details: "Dû mensuellement aux agents de la fonction publique (titulaires/contractuels) ayant des mineurs fiscalement à charge. Comporte un montant fixe et un taux proportionnel au traitement brut.",
    icon: "fa-children"
  },

  // 6) Compensations de frais
  {
    category: "Compensations de frais",
    title: "Forfait mobilités durables",
    description: "Remboursement partiel des trajets propres domicile-travail.",
    details: "Permet de payer jusqu'à 300€ d'indemnité annuelle pour l'utilisation certifiée d'un mode de transport propre (vélo personnel, covoiturage...) pour effectuer ses trajets quotidiens.",
    icon: "fa-bicycle"
  },
  {
    category: "Compensations de frais",
    title: "Indemnité de stage",
    description: "Aide aux frais d'hébergement d'étudiants d'enseignement.",
    details: "Destinée à participer au remboursement des frais réels de nourriture, hôtel ou transports engagés par les stagiaires hospitaliers en cours d'études.",
    icon: "fa-graduation-cap"
  },
  {
    category: "Compensations de frais",
    title: "Indemnité de formation",
    description: "Prise en charge de séjours d'études agréés.",
    details: "Remplit l'obligation de prise en charge des déplacements de formations d'apprentissage professionnel de direction ou tout statut validé par l'ANFH ou l'hôpital.",
    icon: "fa-chalkboard-user"
  },
  {
    category: "Compensations de frais",
    title: "Indemnité forfaitaire mensuelle",
    description: "Frais forfaitaires pour déplacements d'exercice.",
    details: "Indemnisation globale du coût des liaisons de service courantes incombant à l'exécution de certaines fonctions mobiles réglementairement.",
    icon: "fa-file-invoice"
  },
  {
    category: "Compensations de frais",
    title: "Prime de vie chère",
    description: "Surrémunération du coût de la vie ultramarine.",
    details: "Indemnité d'outre-mer (majoration de vie chère ou surrémunération) destinée à neutraliser la cherté du coût des denrées alimentaires dans les îles.",
    icon: "fa-scale-unbalanced"
  },
  {
    category: "Compensations de frais",
    title: "Remboursement des frais de déplacement et de changement de résidence",
    description: "Déplacement professionnel réglementaire ordonné.",
    details: "Obligation de reversement à l'agent de tout coût engagé personnellement pour des déplacements professionnels ordonnés ou mutation du fait de l'établissement.",
    icon: "fa-compass"
  },

  // 7) Suppléments de traitement
  {
    category: "Suppléments de traitement",
    title: "Complément de traitement indiciaire",
    description: "CTI pérennisant la revalorisation de base Ségur.",
    details: "Intègre 49 points d'indice (env. 240€ brut mensuel) pour la base des cotisations de retraite. La CGT milite pour 85 points pour contrer l'inflation du coût de la vie hospitalière.",
    icon: "fa-plus"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnisation des jours de CET",
    description: "Achat négocié de rachat des jours non pris sur le CET.",
    details: "Permet le versement indemnitaire forfaitaire au titre des jours accumulés sur un Compte Épargne Temps au-delà de la limite réglementaire de 15 jours d'exercice.",
    icon: "fa-clock"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité compensatrice de congés annuels",
    description: "Solde de congés restants non pris en fin de CDD.",
    details: "Allouée exceptionnellement aux agents contractuels temporaires arrivant au terme de leur mandat sans possibilité de liquider la totalité de leurs congés annuels dus.",
    icon: "fa-calendar-check"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité compensatrice de la hausse de la CSG",
    description: "Comble de compensation de l'impôt salarial CSG.",
    details: "Dispositif d'appoint mensuel s'appliquant pour compenser pour l'agent le coût sur sa paie nette de l'augmentation du prélèvement de CSG nationale.",
    icon: "fa-money-bill-transfer"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité de départ volontaire",
    description: "Prime forfaitaire d'aide à la reconversion professionnelle.",
    details: "Aide accordée à l'agent démissionnant d'office de son poste titulaire pour un projet validé de reconversion de carrière ou création réglementaire d'entreprise.",
    icon: "fa-person-walking-arrow-right"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité de fin de contrat",
    description: "Prime de précarité de 10% de fin de CDD.",
    details: "Allouée aux agents contractuels à l'issue de leur contrat temporaire d'un an (décret n° 2020-1296), sauf s'ils reçoivent une proposition correspondante de CDI ou titularisation de service.",
    icon: "fa-handshake-slash"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité de maintien de la rémunération",
    description: "Aide garantissant le maintien de ressource nette.",
    details: "Frais transitoires d'amortissement de salaire protégeant de dégressivité nette de rémunération l'agent relocalisé d'office pour inaptitude médicale ou technique.",
    icon: "fa-lock"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité de sujétion spéciale",
    description: "Prime de sujétion spéciale de l'arrêté historique.",
    details: "Prime mensuelle calculée sur la base du traitement brut, également appelée prime des 13 heures de la filière de soins de l'hôpital.",
    icon: "fa-star-of-life"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité différentielle de traitement",
    description: "Correctif automatique assurant le salaire plancher légal.",
    details: "Complément alloué automatiquement si le traitement indiciaire brut ou net tombe sous le seuil du SMIC ou de revalorisation minimum réglementaire. Attention : cette indemnité compensatrice SMIC ne comporte pas de cotisations et ne compte donc pas pour le calcul de la retraite !",
    icon: "fa-arrows-left-right-to-line"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité dégressive",
    description: "Amortissement progressif de la perte de primes.",
    details: "Garantie versée pour amortir de manière lissée la perte de primes survenant suite à un changement de poste ou de grade imposé.",
    icon: "fa-chart-line-down"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité spécifique de rupture conventionnelle",
    description: "Aide forfaitaire négociée de rupture conventionnelle.",
    details: "Versée suite à l'accord d'une démission acceptée réglementairement par la direction du CHU, calculée selon l'ancienneté réglementaire acquise.",
    icon: "fa-handshake-simple-slash"
  },
  {
    category: "Suppléments de traitement",
    title: "Indemnité spécifique",
    description: "Aide spécifique d'affectations techniques ouvrières.",
    details: "Attribuée de manière transitoire ou spécifique à des branches de métiers n'entrant pas dans d'autres classifications ou régimes d'exercice.",
    icon: "fa-tag"
  },
  {
    category: "Suppléments de traitement",
    title: "Prime de pouvoir d’achat exceptionnelle",
    description: "Mesure d'aide ponctuelle face à la poussée inflationniste.",
    details: "Montant exceptionnel exonéré pour contrer la revalorisation de grille insuffisante du point face à l'inflation lourde du quotidien.",
    icon: "fa-cart-shopping"
  },
  {
    category: "Suppléments de traitement",
    title: "Prime de service",
    description: "Prime annuelle globale de fin d'exercice de la FPH.",
    details: "Calculée sur la base d'un taux de l'indice. Réduite en cas d'absences (maladie, grève). La CGT combat cette modulation arbitraire et demande un vrai 13ème mois pour tous !",
    icon: "fa-award"
  },
  {
    category: "Suppléments de traitement",
    title: "Prime exceptionnelle Covid-19",
    description: "Prime unique d'état d'urgence sanitaire.",
    details: "Octroyée pour rémunérer la continuité intensive et la restructuration d'urgence absolue de soins durant la crise virale sanitaire.",
    icon: "fa-shield-virus"
  },
  {
    category: "Suppléments de traitement",
    title: "Nouvelle bonification indiciaire",
    description: "Nouvelle bonification indiciaire (NBI).",
    details: "Attribution fixe de points d'indice supplémentaires (NBI) calculant une part supplémentaire de cotisation de base de retraite liée à la responsabilité du poste.",
    icon: "fa-medal"
  }
];

const PaystubGuide: React.FC<PaystubGuideProps> = ({ state, site }) => {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState<{title: string, description: string, details: string, icon: string} | null>(null);

  const handleZoneClick = (zoneId: string) => {
    const zone = PAYSTUB_ZONES.find(z => z.id === zoneId);
    if (zone) setSelectedItem(zone);
  };

  const handleLineClick = (title: string, description: string, details: string, icon: string = 'fa-circle-info') => {
    setSelectedItem({ title, description, details, icon });
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      {/* Header */}
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between -mx-4 px-8 mb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Comprendre sa fiche de paie</h2>
        <div className="w-10"></div>
      </div>

      {/* Intro */}
      <div className="bg-indigo-50 p-6 rounded-[2.5rem] border border-indigo-100 shadow-sm flex items-start gap-4 mx-2">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
          <i className="fa-solid fa-lightbulb"></i>
        </div>
        <p className="text-[10px] font-bold text-indigo-900 leading-relaxed italic">
          "Ta fiche de paie indique que tu as en réalité deux salaires : un sur ton compte tous les mois (net) et un pour les grands risques de la vie (retraite, invalidité, maladie, etc...) qui regroupe l'intégralité des cotisations et impôts. Tu as donc un salaire direct ex: 2000 euros sur ton compte et un salaire socialisé d'environ 2000 euros, le tout constitue bien ton salaire. Baisser les cotisations c'est baisser ton salaire !!!"
        </p>
      </div>

      {/* Ambroise Croizat Bio */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col sm:flex-row gap-6 items-center mx-2 overflow-hidden transition-all hover:shadow-md">
        <div className="w-24 h-24 rounded-2xl bg-gray-100 overflow-hidden flex-shrink-0 shadow-inner border border-gray-200">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/b/be/Ambroise_Croizat.jpg" 
            alt="Ambroise Croizat"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 space-y-2 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h4 className="font-black text-xs uppercase text-gray-900 tracking-wider">Ambroise Croizat</h4>
            <span className="text-[8px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">CGT</span>
          </div>
          <p className="text-[10px] font-bold text-gray-500 leading-relaxed italic">
            Fondateur de la Sécurité Sociale, Secrétaire de la <span className="text-red-600">CGT Métallurgie</span> et Ministre du Travail en 1945. 
            Il a instauré le principe révolutionnaire de : "Chacun cotise selon ses moyens et reçoit selon ses besoins". 
            Le salaire socialisé, c'est notre héritage commun.
          </p>
        </div>
      </div>

      {/* VIDÉO EXPLICATIVE (DEMANDE UTILISATEUR) */}
      <div className="mx-2 overflow-hidden rounded-[2.5rem] border border-gray-100 shadow-sm aspect-video" id="youtube_paystub_video">
        <iframe 
          className="w-full h-full"
          src="https://www.youtube.com/embed/YcALBLzwEp0?si=fzwbzOwKnTZi9AQQ" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin" 
          allowFullScreen
        ></iframe>
      </div>

      <div className="bg-[#E30613] p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-lg mx-2 border-2 border-red-500">
        <div className="relative z-10 space-y-3 text-center">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-yellow-300">Notre Engagement Historique</span>
          <h3 className="text-base font-black uppercase italic leading-tight tracking-tight px-2">
            "La CGT le Syndicat de la fiche de paie et de la Sécurité Sociale"
          </h3>
          <div className="pt-2 flex items-center justify-center gap-2 text-[10px] font-bold text-red-100">
            <i className="fa-solid fa-magnifying-glass text-yellow-300"></i>
            <span>Clique sur les zones ou les lignes pour déchiffrer ton bulletin.</span>
          </div>
        </div>
        <i className="fa-solid fa-file-invoice-dollar absolute -right-6 -bottom-6 text-8xl opacity-10"></i>
      </div>

      {/* Main Paystub Mockup */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
            <i className="fa-solid fa-list-ul"></i>
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black uppercase text-gray-900 tracking-wider">Toutes les indemnités possibles</h4>
            <p className="text-[9px] text-gray-400 font-bold">Découvre les primes spécifiques du CHU</p>
          </div>
        </div>
        
        <div className="relative group">
          <select 
            defaultValue=""
            onChange={(e) => {
              const prime = ALL_PRIMES.find(p => p.title === e.target.value);
              if (prime) handleLineClick(prime.title, prime.description, prime.details, prime.icon);
              e.target.value = ""; // Reset for next selection
            }}
            className="w-full bg-white border-2 border-red-100 rounded-2xl py-4 px-6 text-xs font-black text-gray-700 appearance-none focus:outline-none focus:ring-4 focus:ring-red-500/10 focus:border-red-500 transition-all cursor-pointer shadow-sm hover:border-red-200"
          >
            <option value="" disabled>— Sélectionne une prime pour voir le détail —</option>
            {Array.from(new Set(ALL_PRIMES.map(p => p.category))).map(cat => (
              <optgroup key={cat} label={cat} className="font-black text-gray-500 bg-gray-50">
                {ALL_PRIMES.filter(p => p.category === cat).map(prime => (
                  <option key={prime.title} value={prime.title} className="font-semibold text-gray-800 bg-white">
                    {prime.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            <i className="fa-solid fa-chevron-down"></i>
          </div>
        </div>
      </div>

      <div className="relative bg-white p-4 rounded-[2.5rem] border border-gray-200 shadow-xl overflow-hidden aspect-[1/1.6] w-full flex flex-col gap-2 origin-top">
        {/* Mockup Header */}
        <div 
          onClick={() => handleZoneClick('header')}
          className={`h-16 border-2 rounded-xl transition-all flex flex-col p-2 gap-1 cursor-pointer ${selectedItem?.title === 'Identification & Grade' ? 'border-[#E30613] bg-red-50' : 'border-dashed border-gray-200 hover:border-gray-300'}`}
        >
          <div className="w-2/3 h-2 bg-gray-200 rounded-full"></div>
          <div className="w-1/2 h-2 bg-gray-100 rounded-full"></div>
          <div className="mt-auto flex justify-between">
            <div className="w-10 h-2 bg-blue-100 rounded-full"></div>
            <div className="w-10 h-2 bg-blue-50 rounded-full"></div>
          </div>
        </div>

        {/* Mockup Body - Detailed Table */}
        <div className="flex-1 border border-gray-100 rounded-xl overflow-hidden flex flex-col text-xs font-mono leading-tight bg-white">
          <div className="bg-gray-100 p-3 flex font-bold border-b text-gray-600 text-[10px] tracking-wider">
            <span className="flex-1">DÉSIGNATION</span>
            <div className="flex gap-4 text-center">
              <span className="w-12 text-right">BASE</span>
              <span className="w-16 text-right">SALARIÉ</span>
              <span className="w-16 text-right">CH</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto bg-white p-3 space-y-3">
            {/* Subsection: Traitements */}
            <div className="space-y-1">
              <div 
                onClick={() => handleZoneClick('traitement')}
                className="flex justify-between items-center text-blue-800 font-black mb-2 border-b border-blue-100 pb-2 cursor-pointer hover:bg-blue-50 px-1"
              >
                <span className="text-[10px]">TOTAL BRUT (TRAITEMENT & PRIMES)</span>
                <span>2 537,14</span>
              </div>
              
              <div 
                onClick={() => handleLineClick('Traitement Indiciaire', 'C\'est ton salaire de base lié à ton grade.', 'Il est calculé en fonction de ton Indice Majoré (qualification) multiplié par la valeur du point d\'indice (pour suivre l\'inflation normalement). C\'est la part principale qui compte pour ta pension de retraite.')}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>TRAITEMENT INDICIAIRE</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">400</span>
                  <span className="w-16 text-right font-bold">1 969,11</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('N.B.I.', 'Nouvelle Bonification Indiciaire.', 'Points d\'indice supplémentaires versés si tu occupes un poste avec des responsabilités ou une technicité particulière. Elle compte aussi pour la retraite.')}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>N.B.I. (BONIFICATION)</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">15</span>
                  <span className="w-16 text-right font-bold">73,85</span>
                  <span className="w-16"></span>
                </div>
              </div>
              
              <div 
                onClick={() => handleLineClick('C.T.I. Ségur', 'Le complément de traitement indiciaire.', 'Issu des négociations Ségur et d\'un accord FO, UNSA, CFDT pour 49 points d\'indice modifiables alors que la CGT demandait 85 points (=300€ net) qui auraient rattrapé les salaires des hospitaliers à hauteur des grilles équivalentes dans les autres fonctions publiques. Plus la CGT aura de score aux élections moins les autres syndicats pourront acter des miettes avec le gouvernement.')}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>C.T.I. SEGUR</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">49</span>
                  <span className="w-16 text-right font-bold">241,00</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('revendication CGT : habiter dans les communes de l\'agglomération Béthune devrait donner droit à 3% d\'indemnité de résidence comme dans la région parisienne au vu de l\'explosion des loyers.', 'Actuellement, le taux de l\'indemnité de résidence dépend de la commune d\'affectation.', 'La CGT revendique le passage à 3% pour tout le bassin Béthune face à la crise du logement et l\'explosion des loyers.', 'fa-map-location-dot')}
                className="flex justify-between text-red-600 pl-1 py-2.5 hover:bg-red-50 cursor-pointer rounded border-b border-red-50 last:border-0 font-bold"
              >
                <span>INDEMNITÉ RÉSIDENCE</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">3.00%</span>
                  <span className="w-16 text-right font-bold">66,46</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick(
                  'Indemnité de Sujétion Spéciale (10%)', 
                  'Indemnité versée aux aides-soignant.e.s et auxiliaires de puériculture.', 
                  'Cette indemnité rajoute 10% au salaire indiciaire brut et compte intégralement pour le calcul de la retraite. C\'est une victoire historique majeure obtenue de haute lutte suite à une grève nationale des aides-soignant.e.s et auxiliaires de puériculture !'
                )}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>INDEMNITE SUJETION</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">10.00%</span>
                  <span className="w-16 text-right font-bold">196,91</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('S.F.T.', 'Supplément Familial de Traitement.', 'Une aide financière versée si tu as au moins un enfant à charge. Elle comprend une part fixe et une part variable selon ton traitement brut.')}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>S.F.T. (1 ENFANT)</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">FIXE</span>
                  <span className="w-16 text-right font-bold">2,29</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Indemnité de Nuit', 'Majoration pour le travail nocturne.', 'Versée pour chaque heure travaillée entre 21h et 6h. C\'est une reconnaissance de la pénibilité du travail de nuit mais ça ne compte pas pour la retraite.')}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>TRAVAIL DE NUIT</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">70h</span>
                  <span className="w-16 text-right font-bold">78,40</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Indem. Dimanches / Fériés', 'Majoration pour travail les jours de repos.', 'Forfait versé pour chaque dimanche ou jour férié travaillé (payé avec 1 mois de décalage si dimanche fait au delà du 10 du mois). Ne compte pas pour la retraite...')}
                className="flex justify-between text-gray-800 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>INDEM. DIMANCHE/FERIE</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">1.00</span>
                  <span className="w-16 text-right font-bold">60,00</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Prime de Service', 'Reconnaissance de ton engagement annuel.', 'Versée généralement en février, avec acompte en novembre son montant dépend de ta note de 2020 et de Indice Majoré. Elle est souvent source d\'erreurs, d\'où l\'intérêt de notre calculateur dans outils+ ! Cette prime va changer et être plus dépendante de l\'entretien annuel nous nous battons pour un véritable 13ème mois contre la prime au "mérite"')}
                className="flex justify-between text-blue-600 pl-1 py-2.5 hover:bg-blue-50 cursor-pointer rounded border-b border-blue-50 last:border-0 italic"
              >
                <span>PRIME DE SERVICE (ESTIM.)</span>
                <div className="flex gap-4">
                  <span className="w-12"></span>
                  <span className="w-16 text-right font-bold">125,00</span>
                  <span className="w-16"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Transfert Primes Points', 'Transformation d\'une part des primes en salaire de base.', 'Retirée de tes primes pour être ajoutée à ton traitement indiciaire brut pour la base de tes cotisations. C\'est une opération neutre sur le net mais qui font compter un peu de tes primes pour ta retraite. (pas assez !)')}
                className="flex justify-between text-pink-600 pl-1 py-2.5 hover:bg-pink-50 cursor-pointer rounded italic"
              >
                <span>T.P.P. (TRANSFERT)</span>
                <div className="flex gap-4">
                  <span className="w-12"></span>
                  <span className="w-16 text-right">-32,42</span>
                  <span className="w-16"></span>
                </div>
              </div>
            </div>

            {/* Subsection: Cotisations */}
            <div className="space-y-1 mt-6">
              <div 
                onClick={() => handleZoneClick('retenues')}
                className="flex justify-between items-center text-purple-800 font-black mb-2 border-b border-purple-100 pb-2 cursor-pointer hover:bg-purple-50 px-1"
              >
                <span className="text-[10px]">COTISATIONS & PROTECTION SOCIALE</span>
                <span>-616,36</span>
              </div>

              <div 
                onClick={() => handleLineClick('CNRACL (Pension)', 'Ta cotisation principale pour la retraite.', 'Le taux est de 11,10% + 33% en plus pour financer le régime de retraite des fonctionnaires. C\'est près de 1000 euros par agent par mois en moyenne directement versé à un retraité. Les contractuel.le.s n\'y cotisent pas et cela met en déficit notre régime, un des derniers avec des élections. La CGT y est majoritaire (vote bientôt en décembre 2026 !)')}
                className="flex justify-between text-gray-700 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>CNRACL (PENSION)</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">11.1%</span>
                  <span className="w-16 text-right font-bold">218,57</span>
                  <span className="w-16 text-right text-[10px] text-gray-400 font-bold">678,90</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('RAFP', 'Retraite Additionnelle de la Fonction Publique.', 'Une retraite complémentaire obligatoire calculée sur tes primes (Ségur, sujétion...). Tu cotises 5% et l\'hôpital verse aussi 5%.')}
                className="flex justify-between text-gray-700 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>RAFP (COMPLÉMENTAIRE)</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">5.0%</span>
                  <span className="w-16 text-right font-bold">31,48</span>
                  <span className="w-16 text-right text-[10px] text-gray-400 font-bold">31,48</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('CSG Déductible', 'Impôt qui finance la sécurité sociale.', 'Une partie de la CSG est déductible du montant sur lequel on calcule tes impôts sur le revenu.')}
                className="flex justify-between text-gray-700 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>CSG DEDUCTIBLE</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">6.8%</span>
                  <span className="w-16 text-right font-bold">187,89</span>
                  <span className="w-16 text-right text-[10px] text-gray-400 font-bold"></span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('CSG / CRDS Non Déductible', 'Part non déductible de tes impôts.', 'Sert à financer la dette sociale de l\'État et la protection sociale (remboursement de la dette de la sécu).')}
                className="flex justify-between text-gray-700 pl-1 py-2.5 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0"
              >
                <span>CSG / CRDS N.D.</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">2.9%</span>
                  <span className="w-16 text-right font-bold">80,14</span>
                  <span className="w-16 text-right text-[10px] text-gray-400 font-bold"></span>
                </div>
              </div>

              {/* Patronal Details */}
              <div 
                onClick={() => handleLineClick('Assurance Maladie', 'Cotisation patronale pour la santé.', 'Macron a supprimé les cotisations sociales maladie et remplacé par la CSG, c\'est un scandale ! nous sommes pour le retour des cotisations sociales beaucoup plus justes. ces cotisations finance l\'Assurance Maladie')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>MALADIE / MATERNITÉ</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">13%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">343,46</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Allocations Familiales', 'Cotisation pour les aides aux familles.', 'Versée uniquement par l\'hôpital pour financer la CAF et les aides à la famille (SFT, prime naissance...).')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>ALLOC. FAMILIALES</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">3.4%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">95,42</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Accident du Travail', 'Protection contre les risques pros.', 'Cotisation payée par l\'employeur pour te couvrir en cas d\'accident de service ou de maladie pro.')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>ACCIDENT DU TRAVAIL</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">1.5%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">42,12</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('A.N.F.H.', 'Fonds pour ta formation continue.', 'L\'hôpital cotise à cet organisme pour financer tes formations professionnelles durant ta carrière.')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>FORMATION (ANFH)</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">2.1%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">59,00</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('C.G.O.S.', 'Contribution aux œuvres sociales hospitalières.', 'L\'hôpital verse 1,5% de sa masse salariale pour financer tes prestations sociales (vacances, chèques, aides...).')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>C.G.O.S.</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">1.5%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">42,12</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('F.E.H.', 'Fonds pour l\'Emploi Hospitalier.', 'Finance les surcoûts liés aux temps partiels, à l\'insertion des handicapés et à la mobilité des agents.')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>F.E.H. (EMPLOI)</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">1.0%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">28,12</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Taxe sur Salaires', 'Impôt versé par l\'hôpital sur les rémunérations.', 'Les établissements de santé n\'étant pas soumis à la TVA, ils paient cette taxe sur les salaires bruts versés.')}
                className="flex justify-between text-gray-400 pl-1 py-2 hover:bg-gray-50 cursor-pointer rounded border-b border-gray-50 last:border-0 italic"
              >
                <span>TAXE SUR LES SALAIRES</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">13.6%</span>
                  <span className="w-16"></span>
                  <span className="w-16 text-right text-[9px] font-bold">382,49</span>
                </div>
              </div>

              <div 
                onClick={() => handleLineClick('Impôt Source (PAS)', 'Le prélèvement à la source.', 'C\'est l\'avance sur ton impôt sur le revenu. Le taux est transmis directement par le fisc à ton employeur.')}
                className="flex justify-between text-pink-700 font-black pl-1 py-3 hover:bg-pink-50 cursor-pointer rounded mt-2 border-t border-pink-100"
              >
                <span>PRÉLÈVEMENT SOURCE</span>
                <div className="flex gap-4">
                  <span className="w-12 text-right opacity-60">5.5%</span>
                  <span className="w-16 text-right font-bold">117,99</span>
                  <span className="w-16"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mockup Footer */}
        <div 
          onClick={() => handleZoneClick('net')}
          className={`h-20 border-2 rounded-xl transition-all flex flex-col p-3 cursor-pointer ${selectedItem?.title === 'Net à Payer' ? 'border-green-500 bg-green-50' : 'border-dashed border-gray-200 hover:border-gray-300'}`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-black uppercase text-gray-400 font-sans tracking-widest">NET À PAYER</span>
            <span className="text-xl font-black text-green-600">1 929,70 €</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
             <div className="bg-green-500 h-full w-full opacity-30"></div>
          </div>
        </div>
      </div>

      {/* Explanation Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key={selectedItem.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white p-8 rounded-[3rem] shadow-2xl space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#E30613]/10 rounded-2xl flex items-center justify-center text-[#E30613]">
                  <i className={`fa-solid ${selectedItem.icon || 'fa-info-circle'} text-2xl`}></i>
                </div>
                <div>
                  <h4 className="font-black text-gray-900 uppercase text-[10px] leading-tight">{selectedItem.title}</h4>
                  <p className="text-[9px] text-[#E30613] font-black tracking-widest uppercase mt-1">L'essentiel</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-700 leading-relaxed italic border-l-4 border-[#E30613] pl-4">
                  {selectedItem.description}
                </p>
                <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                  <p className="text-xs text-gray-500 font-bold leading-relaxed">
                    {selectedItem.details}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => setSelectedItem(null)}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-lg"
              >
                J'ai compris
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cotisations spécifiques contractuels */}
      <div id="contractuels-contributions-card" className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#E30613]">Statuts & Droits spécifiques</span>
          <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">Agents Contractuels & IRCANTEC</h3>
          <p className="text-[10px] text-gray-500 font-bold leading-relaxed italic">
            Tu es contractuel.le (CDD/CDI) au CH ? Tes cotisations de retraite diffèrent de celles des fonctionnaires titulaires. Tu ne cotises pas à la CNRACL ni à la RAFP, mais au Régime Général de la Sécurité Sociale (CNAV) et à l'IRCANTEC.
          </p>
        </div>
        
        <div className="space-y-4">
          {/* Régime de Base CNAV */}
          <div className="p-4 bg-blue-50/50 rounded-3xl border border-blue-100/50 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[11px] font-black uppercase text-blue-900 flex items-center gap-2">
                <i className="fa-solid fa-umbrella text-blue-600"></i> Retraite de base : CNAV
              </span>
              <span className="text-[9px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-black uppercase">Sécurité Sociale</span>
            </div>
            <p className="text-[9px] text-blue-800 font-bold italic leading-relaxed">
              La retraite de base des contractuels est gérée par la Caisse Nationale d'Assurance Vieillesse (Régime Général).
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-sans">
              <div className="bg-white p-2 rounded-xl border border-blue-100/30">
                <p className="font-bold text-gray-400 text-[8px] uppercase tracking-wider">Part Plafonnée (&lt; PASS)</p>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-600">Salarié :</span>
                  <span className="font-black text-blue-900">6.90%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Employeur :</span>
                  <span className="font-black text-blue-900">8.55%</span>
                </div>
              </div>
              <div className="bg-white p-2 rounded-xl border border-blue-100/30">
                <p className="font-bold text-gray-400 text-[8px] uppercase tracking-wider">Part Déplafonnée (Total)</p>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-600">Salarié :</span>
                  <span className="font-black text-blue-900">0.40%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Employeur :</span>
                  <span className="font-black text-blue-900">2.02%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Complémentaire IRCANTEC */}
          <div className="p-4 bg-purple-50/50 rounded-3xl border border-purple-100/50 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[11px] font-black uppercase text-purple-900 flex items-center gap-2">
                <i className="fa-solid fa-layer-group text-purple-600"></i> Complémentaire : IRCANTEC
              </span>
              <span className="text-[9px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-black uppercase">Obligatoire</span>
            </div>
            <p className="text-[9px] text-purple-800 font-bold italic leading-relaxed">
              L'Ircantec est la retraite complémentaire par points. Les taux de prélèvement réels appliquent un taux d'appel à 125%.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-sans">
              <div className="bg-white p-2 rounded-xl border border-purple-100/30">
                <p className="font-bold text-gray-400 text-[8px] uppercase tracking-wider">Tranche A (sous plafond SS)</p>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-600">Salarié :</span>
                  <span className="font-black text-purple-900">3.50%</span>
                </div>
                <p className="text-[7px] text-gray-400 leading-none mt-0.5">(Taux de calcul: 2.80% x 125%)</p>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-600">Employeur :</span>
                  <span className="font-black text-purple-900">5.25%</span>
                </div>
                <p className="text-[7px] text-gray-400 leading-none mt-0.5">(Taux de calcul: 4.20% x 125%)</p>
              </div>
              <div className="bg-white p-2 rounded-xl border border-purple-100/30">
                <p className="font-bold text-gray-400 text-[8px] uppercase tracking-wider">Tranche B (au-delà du plafond)</p>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-600">Salarié :</span>
                  <span className="font-black text-purple-900">8.69%</span>
                </div>
                <p className="text-[7px] text-gray-400 leading-none mt-0.5">(Taux de calcul: 6.95% x 125%)</p>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-600">Employeur :</span>
                  <span className="font-black text-purple-900">15.69%</span>
                </div>
                <p className="text-[7px] text-gray-400 leading-none mt-0.5">(Taux de calcul: 12.55% x 125%)</p>
              </div>
            </div>
          </div>

          {/* Absence de RAFP */}
          <div className="p-3 bg-amber-50/50 rounded-2xl border border-amber-100/50 flex gap-3 items-start">
            <div className="w-6 h-6 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 shrink-0 mt-0.5">
              <i className="fa-solid fa-triangle-exclamation text-xs"></i>
            </div>
            <div>
              <h5 className="font-black text-[10px] uppercase text-amber-900">Pas de cotisation RAFP</h5>
              <p className="text-[9px] text-amber-800 leading-relaxed font-bold italic">
                Contrairement aux titulaires, les contractuels ne cotisent pas aux 5% de la RAFP (Retraite Additionnelle). Vos primes et indemnités complémentaires entrent directement dans l'assiette de calcul de vos points IRCANTEC !
              </p>
            </div>
          </div>

          {/* Revendication CGT */}
          <div className="p-3 bg-red-50 rounded-2xl border border-red-100 flex gap-3 items-start">
            <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center text-red-600 shrink-0 mt-0.5">
              <i className="fa-solid fa-bullhorn text-xs"></i>
            </div>
            <div>
              <h5 className="font-black text-[10px] uppercase text-red-900">Revendication CGT : Égalité des droits !</h5>
              <p className="text-[9px] text-red-800 leading-relaxed font-bold italic">
                La CGT refuse la précarité institutionnelle. Nous luttons pour la titularisation (mise en stage) de tous les contractuels occupant des besoins permanents, pour l'égalité salariale immédiate et une protection sociale robuste pour tous.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CGT Alert */}
      <div className="bg-[#E30613] p-8 rounded-[3rem] text-white shadow-xl shadow-red-100">
        <div className="flex items-center gap-4 mb-4">
          <i className="fa-solid fa-triangle-exclamation text-2xl"></i>
          <h4 className="font-black text-sm uppercase tracking-tight">Une erreur sur ta paie ?</h4>
        </div>
        <p className="text-sm font-bold mb-6 leading-relaxed opacity-90">
          Chaque année, des milliers d'euros ne sont pas versés par erreur. Ne reste pas dans le doute.
        </p>
        <div className="bg-white/10 p-5 rounded-2xl border border-white/20">
           <p className="text-[11px] font-black uppercase tracking-[0.2em] mb-3 opacity-80">Contacter nous</p>
           <div className="flex flex-wrap gap-3 text-xs font-bold text-yellow-300">
             {site.phone && <a className="underline" href={'tel:' + site.phone.replace(/\s/g, '')}>Téléphone · {site.phone}</a>}
             {site.email && <a className="underline break-all" href={'mailto:' + site.email}>E-mail · {site.email}</a>}
             {site.website && <a className="underline" href={site.website} target="_blank" rel="noopener noreferrer">Site web</a>}
             <Link to="/contact-cgt" className="underline">Toutes nos coordonnées</Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PaystubGuide;
