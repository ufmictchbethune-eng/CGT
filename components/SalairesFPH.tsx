import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState } from '../types';

interface SalairesFPHProps {
  state: AppState;
}

interface Echelon {
  num: number | string;
  im: number;
  duration: string;
}

interface Grade {
  name: string;
  category: 'A' | 'B' | 'C';
  echelons: Echelon[];
}

interface Profession {
  id: string;
  name: string;
  description: string;
  grades: Grade[];
}

interface HistoricalGrid {
  id: string;
  name: string;
  echelons: {
    num: string | number;
    duration: string;
    im: number;
    salary: number;
    ratio: number;
  }[];
}

const HISTORICAL_2011_DATA: HistoricalGrid[] = [
  {
    id: 'cat_c_echelle_3',
    name: '1. CATÉGORIE C — ÉCHELLE 3 (Page 2)',
    echelons: [
      { num: 1, duration: '1 an', im: 295, salary: 1365.85, ratio: 1.00 },
      { num: 2, duration: '2 ans', im: 296, salary: 1370.48, ratio: 1.00 },
      { num: 3, duration: '2 ans', im: 297, salary: 1375.11, ratio: 1.01 },
      { num: 4, duration: '3 ans', im: 298, salary: 1379.74, ratio: 1.01 },
      { num: 5, duration: '3 ans', im: 300, salary: 1389.00, ratio: 1.02 },
      { num: 6, duration: '3 ans', im: 305, salary: 1412.15, ratio: 1.03 },
      { num: 7, duration: '4 ans', im: 312, salary: 1444.56, ratio: 1.06 },
      { num: 8, duration: '4 ans', im: 319, salary: 1476.97, ratio: 1.08 },
      { num: 9, duration: '4 ans', im: 326, salary: 1509.38, ratio: 1.11 },
      { num: 10, duration: '4 ans', im: 338, salary: 1564.94, ratio: 1.15 },
      { num: 11, duration: '—', im: 355, salary: 1643.65, ratio: 1.20 }
    ]
  },
{
    id: 'cat_c_echelle_4',
    name: '2b. CATÉGORIE C — ÉCHELLE 4 (Page 3)',
    echelons: [
      { num: 1, duration: '1 an', im: 296, salary: 1370.48, ratio: 1.00 },
      { num: 2, duration: '2 ans', im: 297, salary: 1375.11, ratio: 1.01 },
      { num: 3, duration: '2 ans', im: 298, salary: 1379.74, ratio: 1.01 },
      { num: 4, duration: '3 ans', im: 300, salary: 1389.00, ratio: 1.02 },
      { num: 5, duration: '3 ans', im: 308, salary: 1426.04, ratio: 1.04 },
      { num: 6, duration: '3 ans', im: 316, salary: 1463.08, ratio: 1.07 },
      { num: 7, duration: '4 ans', im: 325, salary: 1504.75, ratio: 1.10 },
      { num: 8, duration: '4 ans', im: 335, salary: 1551.05, ratio: 1.14 },
      { num: 9, duration: '4 ans', im: 345, salary: 1597.35, ratio: 1.17 },
      { num: 10, duration: '4 ans', im: 356, salary: 1648.28, ratio: 1.21 },
      { num: 11, duration: '—', im: 369, salary: 1708.47, ratio: 1.25 }
    ]
  },
  {
    id: 'cat_c_echelle_6',
    name: '2c. CATÉGORIE C — ÉCHELLE 6 (Page 4)',
    echelons: [
      { num: 1, duration: '2 ans', im: 325, salary: 1504.75, ratio: 1.10 },
      { num: 2, duration: '2 ans', im: 336, salary: 1555.68, ratio: 1.14 },
      { num: 3, duration: '3 ans', im: 347, salary: 1606.61, ratio: 1.18 },
      { num: 4, duration: '3 ans', im: 360, salary: 1666.80, ratio: 1.22 },
      { num: 5, duration: '3 ans', im: 377, salary: 1745.51, ratio: 1.28 },
      { num: 6, duration: '4 ans', im: 394, salary: 1824.22, ratio: 1.34 },
      { num: 7, duration: '4 ans', im: 416, salary: 1926.08, ratio: 1.41 }
    ]
  },
  {
    id: 'autre_cat_c',
    name: '2. AUTRE CATÉGORIE C (Page 3)',
    echelons: [
      { num: 1, duration: '1 an', im: 297, salary: 1375.11, ratio: 1.01 },
      { num: 2, duration: '2 ans', im: 298, salary: 1379.74, ratio: 1.01 },
      { num: 3, duration: '2 ans', im: 299, salary: 1384.37, ratio: 1.01 },
      { num: 4, duration: '3 ans', im: 308, salary: 1426.04, ratio: 1.04 },
      { num: 5, duration: '3 ans', im: 318, salary: 1472.34, ratio: 1.08 },
      { num: 6, duration: '3 ans', im: 328, salary: 1518.64, ratio: 1.11 },
      { num: 7, duration: '4 ans', im: 338, salary: 1564.94, ratio: 1.15 },
      { num: 8, duration: '4 ans', im: 350, salary: 1620.50, ratio: 1.19 },
      { num: 9, duration: '4 ans', im: 362, salary: 1676.06, ratio: 1.23 },
      { num: 10, duration: '4 ans', im: 379, salary: 1754.77, ratio: 1.28 },
      { num: 11, duration: '—', im: 392, salary: 1814.96, ratio: 1.33 }
    ]
  },
  {
    id: 'cat_b_classe_normale',
    name: '3. CATÉGORIE B — CLASSE NORMALE (Page 5)',
    echelons: [
      { num: 1, duration: '1 an', im: 308, salary: 1426.04, ratio: 1.04 },
      { num: 2, duration: '2 ans', im: 324, salary: 1500.12, ratio: 1.10 },
      { num: 3, duration: '3 ans', im: 343, salary: 1588.09, ratio: 1.16 },
      { num: 4, duration: '3 ans', im: 367, salary: 1699.21, ratio: 1.24 },
      { num: 5, duration: '4 ans', im: 390, salary: 1805.70, ratio: 1.32 },
      { num: 6, duration: '4 ans', im: 416, salary: 1926.08, ratio: 1.41 },
      { num: 7, duration: '4 ans', im: 446, salary: 2064.98, ratio: 1.51 },
      { num: 8, duration: '—', im: 481, salary: 2227.03, ratio: 1.63 }
    ]
  },
  {
    id: 'cat_b_classe_superieure',
    name: '4. CATÉGORIE B — CLASSE SUPÉRIEURE (Page 5)',
    echelons: [
      { num: 1, duration: '2 ans', im: 411, salary: 1902.93, ratio: 1.39 },
      { num: 2, duration: '2 ans', im: 442, salary: 2046.46, ratio: 1.50 },
      { num: 3, duration: '3 ans', im: 466, salary: 2157.58, ratio: 1.58 },
      { num: 4, duration: '3 ans', im: 490, salary: 2268.70, ratio: 1.66 },
      { num: 5, duration: '4 ans', im: 515, salary: 2384.45, ratio: 1.75 },
      { num: 6, duration: '—', im: 534, salary: 2472.42, ratio: 1.81 }
    ]
  },
  {
    id: 'agent_chef_classe_exceptionnelle',
    name: '5. AGENT CHEF DE CLASSE EXCEPTIONNELLE (Page 5)',
    echelons: [
      { num: 1, duration: '2 ans', im: 377, salary: 1745.51, ratio: 1.28 },
      { num: 2, duration: '2 ans ½', im: 397, salary: 1838.11, ratio: 1.35 },
      { num: 3, duration: '2 ans ½', im: 421, salary: 1949.23, ratio: 1.43 },
      { num: 4, duration: '3 ans', im: 445, salary: 2060.35, ratio: 1.51 },
      { num: 5, duration: '3 ans', im: 467, salary: 2162.21, ratio: 1.58 },
      { num: 6, duration: '4 ans', im: 490, salary: 2268.70, ratio: 1.66 },
      { num: 7, duration: '—', im: 514, salary: 2379.82, ratio: 1.74 }
    ]
  },
  {
    id: 'corps_direction_filiere_technique',
    name: '6. CORPS DE DIRECTION OU FILIÈRE TECHNIQUE (Page 5 bis / Page 6)',
    echelons: [
      { num: 4, duration: '—', im: 411, salary: 1902.93, ratio: 1.39 },
      { num: 5, duration: '3 ans', im: 430, salary: 1990.90, ratio: 1.46 },
      { num: 6, duration: '3 ans', im: 454, salary: 2102.02, ratio: 1.54 },
      { num: 7, duration: '4 ans', im: 475, salary: 2199.25, ratio: 1.61 },
      { num: 8, duration: '—', im: 500, salary: 2315.00, ratio: 1.69 }
    ]
  },
  {
    id: 'tsh_2011',
    name: '7. TECHNICIEN SUPÉRIEUR HOSPITALIER (Page 8)',
    echelons: [
      { num: 1, duration: '1 an', im: 308, salary: 1426.04, ratio: 1.04 },
      { num: 2, duration: '1 an ½', im: 318, salary: 1472.34, ratio: 1.08 },
      { num: 3, duration: '1 an ½', im: 325, salary: 1504.75, ratio: 1.10 },
      { num: 4, duration: '1 an ½', im: 336, salary: 1555.68, ratio: 1.14 },
      { num: 5, duration: '1 an ½', im: 350, salary: 1620.50, ratio: 1.19 },
      { num: 6, duration: '3 ans', im: 360, salary: 1666.80, ratio: 1.22 },
      { num: 7, duration: '3 ans', im: 369, salary: 1708.47, ratio: 1.25 },
      { num: 8, duration: '3 ans', im: 381, salary: 1764.03, ratio: 1.29 },
      { num: 9, duration: '3 ans', im: 395, salary: 1828.85, ratio: 1.34 },
      { num: 10, duration: '3 ans', im: 412, salary: 1907.56, ratio: 1.40 },
      { num: 11, duration: '3 ans', im: 428, salary: 1981.64, ratio: 1.45 },
      { num: 12, duration: '4 ans', im: 449, salary: 2078.87, ratio: 1.52 },
      { num: 13, duration: '—', im: 473, salary: 2189.99, ratio: 1.60 }
    ]
  },
  {
    id: 'assistant_socio_educatif_2011',
    name: '8. FILIÈRE SOCIO-ÉDUCATIVE — ASSISTANT SOCIO-ÉDUCATIF (Page 8)',
    echelons: [
      { num: 1, duration: '1 an', im: 308, salary: 1426.04, ratio: 1.04 },
      { num: 2, duration: '2 ans', im: 317, salary: 1467.71, ratio: 1.07 },
      { num: 3, duration: '2 ans', im: 336, salary: 1555.68, ratio: 1.14 },
      { num: 4, duration: '2 ans', im: 352, salary: 1629.76, ratio: 1.19 },
      { num: 5, duration: '2 ans', im: 375, salary: 1736.25, ratio: 1.27 },
      { num: 6, duration: '2 ans', im: 397, salary: 1838.11, ratio: 1.35 },
      { num: 7, duration: '3 ans', im: 404, salary: 1870.52, ratio: 1.37 },
      { num: 8, duration: '3 ans', im: 429, salary: 1986.27, ratio: 1.45 },
      { num: 9, duration: '3 ans', im: 451, salary: 2088.13, ratio: 1.53 },
      { num: 10, duration: '4 ans', im: 474, salary: 2194.62, ratio: 1.61 },
      { num: 11, duration: '4 ans', im: 500, salary: 2315.00, ratio: 1.69 },
      { num: 12, duration: '—', im: 534, salary: 2472.42, ratio: 1.81 }
    ]
  },
  {
    id: 'conseiller_esf_2011',
    name: '9. CONSEILLER EN ÉCONOMIE SOCIALE ET FAMILIALE (Page 8)',
    echelons: [
      { num: 1, duration: '1 an', im: 308, salary: 1426.04, ratio: 1.04 },
      { num: 2, duration: '2 ans', im: 317, salary: 1467.71, ratio: 1.07 },
      { num: 3, duration: '2 ans', im: 336, salary: 1555.68, ratio: 1.14 },
      { num: 4, duration: '2 ans', im: 352, salary: 1629.76, ratio: 1.19 },
      { num: 5, duration: '2 ans', im: 375, salary: 1736.25, ratio: 1.27 },
      { num: 6, duration: '3 ans', im: 397, salary: 1838.11, ratio: 1.35 },
      { num: 7, duration: '3 ans', im: 420, salary: 1944.60, ratio: 1.42 },
      { num: 8, duration: '3 ans', im: 446, salary: 2064.98, ratio: 1.51 },
      { num: 9, duration: '4 ans', im: 468, salary: 2166.84, ratio: 1.59 },
      { num: 10, duration: '—', im: 500, salary: 2315.00, ratio: 1.69 }
    ]
  },
  {
    id: 'infirmier_cat_a_classe_norm_2011',
    name: '10a. INFIRMIER DE CATÉGORIE A — CLASSE NORMALE (Page 12)',
    echelons: [
      { num: 1, duration: '1 an', im: 335, salary: 1551.15, ratio: 1.14 },
      { num: 2, duration: '2 ans', im: 349, salary: 1615.97, ratio: 1.18 },
      { num: 3, duration: '3 ans', im: 373, salary: 1727.10, ratio: 1.26 },
      { num: 4, duration: '3 ans', im: 397, salary: 1838.23, ratio: 1.35 },
      { num: 5, duration: '3 ans', im: 422, salary: 1953.99, ratio: 1.43 },
      { num: 6, duration: '3 ans', im: 453, salary: 2097.53, ratio: 1.54 },
      { num: 7, duration: '3 ans', im: 486, salary: 2250.33, ratio: 1.65 },
      { num: 8, duration: '4 ans', im: 501, salary: 2319.78, ratio: 1.70 },
      { num: 9, duration: '4 ans', im: 520, salary: 2407.76, ratio: 1.76 },
      { num: 10, duration: '4 ans', im: 546, salary: 2528.14, ratio: 1.85 },
      { num: 11, duration: '—', im: 566, salary: 2620.75, ratio: 1.92 }
    ]
  },
  {
    id: 'infirmier_cat_a_classe_sup_2011',
    name: '10b. INFIRMIER DE CATÉGORIE A — CLASSE SUPÉRIEURE (Page 12)',
    echelons: [
      { num: 1, duration: '1 an', im: 387, salary: 1791.93, ratio: 1.31 },
      { num: 2, duration: '2 ans', im: 400, salary: 1852.12, ratio: 1.36 },
      { num: 3, duration: '2 ans', im: 415, salary: 1921.57, ratio: 1.41 },
      { num: 4, duration: '2 ans', im: 431, salary: 1995.66, ratio: 1.46 },
      { num: 5, duration: '2 ans', im: 451, salary: 2088.27, ratio: 1.53 },
      { num: 6, duration: '3 ans', im: 473, salary: 2190.13, ratio: 1.60 },
      { num: 7, duration: '3 ans', im: 495, salary: 2292.00, ratio: 1.68 },
      { num: 8, duration: '4 ans', im: 520, salary: 2407.76, ratio: 1.76 },
      { num: 9, duration: '4 ans', im: 539, salary: 2495.73, ratio: 1.83 },
      { num: 10, duration: '4 ans', im: 557, salary: 2579.08, ratio: 1.89 },
      { num: 11, duration: '—', im: 570, salary: 2639.27, ratio: 1.93 }
    ]
  },
  {
    id: 'sage_femme_classe_normale_2011',
    name: '11. SAGE-FEMME DE CLASSE NORMALE (Page 15)',
    echelons: [
      { num: 1, duration: '1 an', im: 349, salary: 1615.87, ratio: 1.18 },
      { num: 2, duration: '2 ans', im: 373, salary: 1726.99, ratio: 1.26 },
      { num: 3, duration: '2 ans', im: 395, salary: 1828.85, ratio: 1.34 },
      { num: 4, duration: '3 ans', im: 416, salary: 1926.08, ratio: 1.41 },
      { num: 5, duration: '4 ans', im: 459, salary: 2125.17, ratio: 1.56 },
      { num: 6, duration: '4 ans', im: 482, salary: 2231.66, ratio: 1.63 },
      { num: 7, duration: '4 ans', im: 543, salary: 2514.09, ratio: 1.84 },
      { num: 8, duration: '—', im: 589, salary: 2727.07, ratio: 2.00 }
    ]
  },
  {
    id: 'sage_femme_classe_sup_2011',
    name: '12. SAGE-FEMME DE CLASSE SUPÉRIEURE (Page 15)',
    echelons: [
      { num: 1, duration: '3 ans', im: 443, salary: 2051.09, ratio: 1.50 },
      { num: 2, duration: '3 ans', im: 471, salary: 2180.73, ratio: 1.60 },
      { num: 3, duration: '3 ans', im: 490, salary: 2268.70, ratio: 1.66 },
      { num: 4, duration: '3 ans', im: 516, salary: 2389.08, ratio: 1.75 },
      { num: 5, duration: '3 ans', im: 555, salary: 2569.65, ratio: 1.88 },
      { num: 6, duration: '3 ans', im: 593, salary: 2745.59, ratio: 2.01 },
      { num: 7, duration: '—', im: 627, salary: 2903.01, ratio: 2.13 }
    ]
  },
  {
    id: 'sage_femme_cadre_2011',
    name: '13a. SAGE-FEMME CADRE (Page 15)',
    echelons: [
      { num: 1, duration: '3 ans', im: 506, salary: 2342.78, ratio: 1.72 },
      { num: 2, duration: '3 ans', im: 538, salary: 2490.94, ratio: 1.82 },
      { num: 3, duration: '3 ans', im: 570, salary: 2639.10, ratio: 1.93 },
      { num: 4, duration: '4 ans', im: 600, salary: 2778.00, ratio: 2.03 },
      { num: 5, duration: '4 ans', im: 638, salary: 2953.94, ratio: 2.16 },
      { num: 6, duration: '—', im: 672, salary: 3111.36, ratio: 2.28 }
    ]
  },
  {
    id: 'sage_femme_cadre_sup_2011',
    name: '13b. SAGE-FEMME CADRE SUPÉRIEUR (Page 15)',
    echelons: [
      { num: 1, duration: '3 ans', im: 619, salary: 2865.97, ratio: 2.10 },
      { num: 2, duration: '3 ans', im: 657, salary: 3041.91, ratio: 2.23 },
      { num: 3, duration: '3 ans', im: 695, salary: 3217.85, ratio: 2.36 },
      { num: 4, duration: '—', im: 734, salary: 3398.42, ratio: 2.49 }
    ]
  },
  {
    id: 'cadre_sup_corps_tech_admin_2011',
    name: '14. CADRE SUPÉRIEUR / CORPS TECHNIQUE OU ADMINISTRATIF (Extrait Page 15 bis)',
    echelons: [
      { num: 1, duration: '2 ans ½', im: 495, salary: 2291.85, ratio: 1.68 },
      { num: 2, duration: '2 ans ½', im: 560, salary: 2592.80, ratio: 1.90 },
      { num: 3, duration: '2 ans ½', im: 601, salary: 2782.63, ratio: 2.04 },
      { num: 4, duration: '2 ans ½', im: 642, salary: 2972.46, ratio: 2.18 },
      { num: 5, duration: '3 ans', im: 695, salary: 3217.85, ratio: 2.36 },
      { num: 6, duration: '3 ans', im: 741, salary: 3430.83, ratio: 2.51 },
      { num: 7, duration: '—', im: 783, salary: 3625.29, ratio: 2.65 }
    ]
  },
  {
    id: 'directeur_hopital_2011',
    name: '15. PERSONNEL DE DIRECTION — DIRECTEUR D’HÔPITAL (Page 19)',
    echelons: [
      { num: 1, duration: '6 mois', im: 452, salary: 2092.76, ratio: 1.53 },
      { num: 2, duration: '1 an', im: 496, salary: 2296.48, ratio: 1.68 },
      { num: 3, duration: '1 an', im: 546, salary: 2527.98, ratio: 1.85 },
      { num: 4, duration: '1 an', im: 582, salary: 2694.66, ratio: 1.97 },
      { num: 5, duration: '1 an ½', im: 619, salary: 2865.97, ratio: 2.10 },
      { num: 6, duration: '2 ans', im: 658, salary: 3046.54, ratio: 2.23 },
      { num: 7, duration: '2 ans', im: 696, salary: 3222.48, ratio: 2.36 },
      { num: 8, duration: '2 ans', im: 734, salary: 3398.42, ratio: 2.49 },
      { num: 9, duration: '—', im: 783, salary: 3625.29, ratio: 2.65 }
    ]
  },
  {
    id: 'directeur_hopital_hors_classe_2011',
    name: '16. DIRECTEUR D’HÔPITAL HORS CLASSE (Page 19)',
    echelons: [
      { num: 1, duration: '2 ans', im: 658, salary: 3046.54, ratio: 2.23 },
      { num: 2, duration: '2 ans', im: 696, salary: 3222.48, ratio: 2.36 },
      { num: 3, duration: '2 ans', im: 734, salary: 3398.42, ratio: 2.49 },
      { num: 4, duration: '3 ans', im: 783, salary: 3625.29, ratio: 2.65 },
      { num: 5, duration: '3 ans', im: 821, salary: 3801.23, ratio: 2.78 },
      { num: 6, duration: '3 ans', im: 881, salary: 4079.03, ratio: 2.99 },
      { num: 7, duration: '—', im: 963, salary: 4458.69, ratio: 3.26 },
      { num: '7 bis', duration: '—', im: 1058, salary: 4898.54, ratio: 3.59 }
    ]
  },
  {
    id: 'directeur_soins_2e_classe_2011',
    name: '17. DIRECTEUR DES SOINS DE 2ème CLASSE (Page 19)',
    echelons: [
      { num: 1, duration: '1 an', im: 456, salary: 2111.28, ratio: 1.55 },
      { num: 2, duration: '2 ans', im: 482, salary: 2231.66, ratio: 1.63 },
      { num: 3, duration: '2 ans', im: 516, salary: 2389.08, ratio: 1.75 },
      { num: 4, duration: '3 ans', im: 543, salary: 2514.09, ratio: 1.84 },
      { num: 5, duration: '3 ans', im: 570, salary: 2639.10, ratio: 1.93 },
      { num: 6, duration: '3 ans', im: 604, salary: 2796.52, ratio: 2.05 },
      { num: 7, duration: '3 ans', im: 634, salary: 2935.42, ratio: 2.15 },
      { num: 8, duration: '—', im: 672, salary: 3111.36, ratio: 2.28 }
    ]
  },
  {
    id: 'cadre_sante_2011',
    name: '18. CADRE DE SANTÉ (Historique 2011)',
    echelons: [
      { num: 1, duration: '1 an', im: 380, salary: 1759.40, ratio: 1.29 },
      { num: 2, duration: '2 ans', im: 416, salary: 1926.08, ratio: 1.41 },
      { num: 3, duration: '2 ans', im: 446, salary: 2064.98, ratio: 1.51 },
      { num: 4, duration: '3 ans', im: 473, salary: 2189.99, ratio: 1.60 },
      { num: 5, duration: '3 ans', im: 497, salary: 2301.11, ratio: 1.68 },
      { num: 6, duration: '4 ans', im: 526, salary: 2435.38, ratio: 1.78 },
      { num: 7, duration: '4 ans', im: 554, salary: 2565.02, ratio: 1.88 },
      { num: 8, duration: '—', im: 611, salary: 2828.93, ratio: 2.07 }
    ]
  },
  {
    id: 'cadre_sup_sante_2011',
    name: '19. CADRE SUPÉRIEUR DE SANTÉ (Historique 2011)',
    echelons: [
      { num: 1, duration: '2 ans', im: 524, salary: 2426.12, ratio: 1.78 },
      { num: 2, duration: '3 ans', im: 544, salary: 2518.72, ratio: 1.85 },
      { num: 3, duration: '3 ans', im: 566, salary: 2620.58, ratio: 1.92 },
      { num: 4, duration: '3 ans', im: 581, salary: 2690.03, ratio: 1.97 },
      { num: 5, duration: '4 ans', im: 621, salary: 2875.23, ratio: 2.11 },
      { num: 6, duration: '—', im: 642, salary: 2972.46, ratio: 2.18 }
    ]
  },
  {
    id: 'iade_classe_normale_2011',
    name: '20. IADE CLASSE NORMALE (Historique 2011)',
    echelons: [
      { num: 1, duration: '1 an', im: 367, salary: 1699.21, ratio: 1.24 },
      { num: 2, duration: '2 ans', im: 394, salary: 1824.22, ratio: 1.34 },
      { num: 3, duration: '3 ans', im: 413, salary: 1912.19, ratio: 1.40 },
      { num: 4, duration: '3 ans', im: 438, salary: 2027.94, ratio: 1.48 },
      { num: 5, duration: '4 ans', im: 461, salary: 2134.43, ratio: 1.56 },
      { num: 6, duration: '4 ans', im: 487, salary: 2254.81, ratio: 1.65 },
      { num: 7, duration: '4 ans', im: 516, salary: 2389.08, ratio: 1.75 },
      { num: 8, duration: '—', im: 544, salary: 2518.72, ratio: 1.84 }
    ]
  },
  {
    id: 'iade_classe_superieure_2011',
    name: '21. IADE CLASSE SUPÉRIEURE (Historique 2011)',
    echelons: [
      { num: 1, duration: '2 ans', im: 454, salary: 2102.02, ratio: 1.54 },
      { num: 2, duration: '2 ans', im: 482, salary: 2231.66, ratio: 1.63 },
      { num: 3, duration: '2 ans', im: 501, salary: 2319.63, ratio: 1.70 },
      { num: 4, duration: '3 ans', im: 524, salary: 2426.12, ratio: 1.78 },
      { num: 5, duration: '3 ans', im: 544, salary: 2518.72, ratio: 1.84 },
      { num: 6, duration: '3 ans ½', im: 566, salary: 2620.58, ratio: 1.92 },
      { num: 7, duration: '—', im: 604, salary: 2796.52, ratio: 2.05 }
    ]
  },
  {
    id: 'ibode_puer_classe_normale_2011',
    name: '22. IBODE / PUÉRICULTRICE CLASSE NORMALE (Historique 2011)',
    echelons: [
      { num: 1, duration: '1 an', im: 341, salary: 1578.83, ratio: 1.16 },
      { num: 2, duration: '2 ans', im: 367, salary: 1699.21, ratio: 1.24 },
      { num: 3, duration: '3 ans', im: 386, salary: 1787.18, ratio: 1.31 },
      { num: 4, duration: '3 ans', im: 411, salary: 1902.93, ratio: 1.39 },
      { num: 5, duration: '4 ans', im: 429, salary: 1986.27, ratio: 1.45 },
      { num: 6, duration: '4 ans', im: 456, salary: 2111.28, ratio: 1.55 },
      { num: 7, duration: '4 ans', im: 485, salary: 2245.55, ratio: 1.64 },
      { num: 8, duration: '—', im: 512, salary: 2370.56, ratio: 1.74 }
    ]
  },
  {
    id: 'ibode_puer_classe_superieure_2011',
    name: '23. IBODE / PUÉRICULTRICE CLASSE SUPÉRIEURE (Historique 2011)',
    echelons: [
      { num: 1, duration: '2 ans', im: 420, salary: 1944.60, ratio: 1.42 },
      { num: 2, duration: '2 ans', im: 455, salary: 2106.65, ratio: 1.54 },
      { num: 3, duration: '2 ans', im: 474, salary: 2194.62, ratio: 1.61 },
      { num: 4, duration: '3 ans', im: 524, salary: 2426.12, ratio: 1.78 },
      { num: 5, duration: '3 ans', im: 544, salary: 2518.72, ratio: 1.84 },
      { num: 6, duration: '3 ans ½', im: 539, salary: 2495.57, ratio: 1.83 },
      { num: 7, duration: '—', im: 570, salary: 2639.10, ratio: 1.93 }
    ]
  }
];

const getBestHistoricalGridId = (profId: string, gradeName: string, category: string): string => {
  const nameLower = gradeName.toLowerCase();
  
  if (category === 'C') {
    if (nameLower.includes('echelle c1') || nameLower.includes('échelle c1') || nameLower.includes(' c1') || nameLower.includes(' c 1')) return 'cat_c_echelle_4';
    if (nameLower.includes('echelle c2') || nameLower.includes('échelle c2') || nameLower.includes(' c2') || nameLower.includes(' c 2')) return 'autre_cat_c';
    if (nameLower.includes('echelle c3') || nameLower.includes('échelle c3') || nameLower.includes(' c3') || nameLower.includes(' c 3')) return 'cat_c_echelle_6';
    return 'cat_c_echelle_3';
  }

  if (profId && (profId.toLowerCase().includes('ibode') || profId.toLowerCase().includes('puer'))) {
    if (nameLower.includes('supérieure') || nameLower.includes('2ème grade') || nameLower.includes('grade 2') || nameLower.includes('sup')) {
      return 'ibode_puer_classe_superieure_2011';
    }
    return 'ibode_puer_classe_normale_2011';
  }

  if (profId && profId.toLowerCase().includes('iade')) {
    if (nameLower.includes('supérieure') || nameLower.includes('2ème grade') || nameLower.includes('grade 2') || nameLower.includes('sup')) {
      return 'iade_classe_superieure_2011';
    }
    return 'iade_classe_normale_2011';
  }
  
  if (profId === 'directeur') {
    if (nameLower.includes('hors classe') || nameLower.includes('1er grade')) return 'directeur_hopital_hors_classe_2011';
    if (nameLower.includes('directeur des soins') && nameLower.includes('classe normale')) return 'directeur_soins_2e_classe_2011';
    return 'directeur_hopital_2011';
  }
  
  if (profId === 'sage_femme') {
    if (nameLower.includes('classe normale') || nameLower.includes('premier grade')) return 'sage_femme_classe_normale_2011';
    if (nameLower.includes('classe supérieure') || nameLower.includes('deuxième grade')) return 'sage_femme_classe_sup_2011';
    if (nameLower.includes('cadre supérieur')) return 'sage_femme_cadre_sup_2011';
    if (nameLower.includes('cadre') || nameLower.includes('troisième grade')) return 'sage_femme_cadre_2011';
  }

  if (profId === 'cadre') {
    if (nameLower.includes('supérieur') || nameLower.includes('sup')) {
      return 'cadre_sup_sante_2011';
    }
    return 'cadre_sante_2011';
  }
  
  if (profId === 'tech' || profId === 'technicien_b') {
    return 'tsh_2011';
  }
  
  if (profId === 'socio_educatif') {
    if (nameLower.includes('assistant') || nameLower.includes('normal')) return 'assistant_socio_educatif_2011';
  }
  
  if ((profId === 'ide' || nameLower.includes('infirmier') || profId.toLowerCase().includes('merm') || nameLower.includes('merm') || nameLower.includes('manipulateur')) && category === 'A') {
    if (nameLower.includes('supérieure') || nameLower.includes('grade 2') || nameLower.includes('sup')) {
      return 'infirmier_cat_a_classe_sup_2011';
    }
    return 'infirmier_cat_a_classe_norm_2011';
  }
  
  if (nameLower.includes('infirmier') && nameLower.includes('classe supérieure') && category === 'A') {
    return 'infirmier_cat_a_classe_sup_2011';
  }
  
  if (nameLower.includes('infirmier') && nameLower.includes('classe normale') && category === 'A') {
    return 'infirmier_cat_a_classe_norm_2011';
  }
  
  if (category === 'B') {
    if (nameLower.includes('classe normale') || nameLower.includes('grade 1') || nameLower.includes(' b1') || nameLower.includes('premier grade')) {
      return 'cat_b_classe_normale';
    }
    return 'cat_b_classe_superieure';
  }
  
  return '';
};

const SMIC_IM = 377; // Seuil de traitement minimum / effet SMIC pour 2026
const POINT_VALEUR = 4.92278; // Valeur officielle du point d'indice FPH mensuel

const getIndemnity2026 = (im: number): number => {
  if (im >= SMIC_IM) return 0;
  // Indemnité différentielle calculée pour compenser l'effet SMIC (indice minimum 377 au 1er juin 2026)
  return Math.max(0, (SMIC_IM - im) * POINT_VALEUR);
};

const PROFESSIONS_DATA: Profession[] = [
  {
    id: 'ide',
    name: 'Infirmier en Soins Généraux (IDE)',
    description: 'Personnels infirmiers de catégorie A de la filière soins de la FPH.',
    grades: [
      {
        name: 'IDE Grade 1 (Classe normale)',
        category: 'A',
        echelons: [
          { num: 1, im: 395, duration: '1 an' },
          { num: 2, im: 424, duration: '1 an ½' },
          { num: 3, im: 447, duration: '2 ans' },
          { num: 4, im: 468, duration: '2 ans' },
          { num: 5, im: 491, duration: '2 ans ½' },
          { num: 6, im: 518, duration: '3 ans' },
          { num: 7, im: 550, duration: '3 ans' },
          { num: 8, im: 580, duration: '3 ans' },
          { num: 9, im: 610, duration: '4 ans' },
          { num: 10, im: 645, duration: '4 ans' },
          { num: 11, im: 678, duration: '—' },
        ],
      },
      {
        name: 'IDE Grade 2 (Classe supérieure)',
        category: 'A',
        echelons: [
          { num: 1, im: 427, duration: '1 an ½' },
          { num: 2, im: 450, duration: '2 ans' },
          { num: 3, im: 478, duration: '2 ans' },
          { num: 4, im: 506, duration: '2 ans' },
          { num: 5, im: 534, duration: '2 ans' },
          { num: 6, im: 563, duration: '2 ans ½' },
          { num: 7, im: 593, duration: '3 ans' },
          { num: 8, im: 624, duration: '3 ans' },
          { num: 9, im: 656, duration: '4 ans' },
          { num: 10, im: 690, duration: '4 ans' },
          { num: 11, im: 727, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ibode_puericultrice',
    name: 'Infirmier Spécialisé (IBODE / Puéricultrice)',
    description: 'Auxiliaires médicaux en soins généraux et spécialisés de catégorie A (IBODE, Puéricultrice).',
    grades: [
      {
        name: '1er Grade',
        category: 'A',
        echelons: [
          { num: 1, im: 427, duration: '1 an ½' },
          { num: 2, im: 450, duration: '2 ans' },
          { num: 3, im: 478, duration: '2 ans' },
          { num: 4, im: 506, duration: '2 ans' },
          { num: 5, im: 534, duration: '2 ans' },
          { num: 6, im: 563, duration: '2 ans ½' },
          { num: 7, im: 593, duration: '3 ans' },
          { num: 8, im: 624, duration: '3 ans' },
          { num: 9, im: 656, duration: '4 ans' },
          { num: 10, im: 690, duration: '4 ans' },
          { num: 11, im: 727, duration: '—' },
        ],
      },
      {
        name: '2ème Grade',
        category: 'A',
        echelons: [
          { num: '1 prov', im: 471, duration: '1 an' },
          { num: '2 prov', im: 495, duration: '2 ans' },
          { num: 1, im: 520, duration: '2 ans' },
          { num: 2, im: 558, duration: '2 ans' },
          { num: 3, im: 582, duration: '2 ans' },
          { num: 4, im: 615, duration: '2 ans ½' },
          { num: 5, im: 648, duration: '3 ans' },
          { num: 6, im: 681, duration: '3 ans' },
          { num: 7, im: 714, duration: '4 ans' },
          { num: 8, im: 743, duration: '4 ans' },
          { num: 9, im: 769, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'iade_active',
    name: 'IADE (hors voie d’extinction)',
    description: 'Infirmier Anesthésiste Diplômé d’État (IADE) de catégorie A.',
    grades: [
      {
        name: 'IADE 1er grade',
        category: 'A',
        echelons: [
          { num: 1, im: 450, duration: '2 ans' },
          { num: 2, im: 478, duration: '2 ans' },
          { num: 3, im: 506, duration: '2 ans' },
          { num: 4, im: 534, duration: '2 ans' },
          { num: 5, im: 563, duration: '2 ans ½' },
          { num: 6, im: 593, duration: '3 ans' },
          { num: 7, im: 624, duration: '3 ans' },
          { num: 8, im: 656, duration: '4 ans' },
          { num: 9, im: 690, duration: '4 ans' },
          { num: 10, im: 727, duration: '—' },
        ],
      },
      {
        name: 'IADE 2ème grade',
        category: 'A',
        echelons: [
          { num: 1, im: 558, duration: '2 ans' },
          { num: 2, im: 582, duration: '2 ans' },
          { num: 3, im: 615, duration: '2 ans ½' },
          { num: 4, im: 648, duration: '3 ans' },
          { num: 5, im: 681, duration: '3 ans' },
          { num: 6, im: 714, duration: '4 ans' },
          { num: 7, im: 743, duration: '4 ans' },
          { num: 8, im: 769, duration: '—' },
        ],
      },
    ],
  },
  {
    id: "iade_extinction",
    name: "IADE (Voie d’extinction)",
    description: "Infirmier Anesthésiste Diplômé d’État (IADE) en voie d'extinction.",
    grades: [
      {
        name: "IADE Classe Normale (Voie d’extinction)",
        category: "A",
        echelons: [
          { num: 1, im: 399, duration: "1 an" },
          { num: 2, im: 425, duration: "2 ans" },
          { num: 3, im: 446, duration: "3 ans" },
          { num: 4, im: 471, duration: "3 ans" },
          { num: 5, im: 494, duration: "4 ans" },
          { num: 6, im: 520, duration: "4 ans" },
          { num: 7, im: 550, duration: "4 ans" },
          { num: 8, im: 584, duration: "—" }
        ]
      },
      {
        name: "IADE Classe Supérieure (Voie d’extinction)",
        category: "A",
        echelons: [
          { num: 1, im: 487, duration: "2 ans" },
          { num: 2, im: 514, duration: "2 ans" },
          { num: 3, im: 534, duration: "2 ans" },
          { num: 4, im: 557, duration: "3 ans" },
          { num: 5, im: 583, duration: "3 ans" },
          { num: 6, im: 603, duration: "3 ans ½" },
          { num: 7, im: 645, duration: "4 ans" },
          { num: 8, im: 687, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "ibode_puer_extinction",
    name: "IBODE / PUER (Voie d’extinction)",
    description: "Infirmier de Bloc Opératoire (IBODE) et Puéricultrice en voie d'extinction.",
    grades: [
      {
        name: "IBODE, PUER Classe Normale (Voie d’extinction)",
        category: "A",
        echelons: [
          { num: 1, im: 399, duration: "1 an" },
          { num: 2, im: 425, duration: "2 ans" },
          { num: 3, im: 446, duration: "3 ans" },
          { num: 4, im: 471, duration: "3 ans" },
          { num: 5, im: 494, duration: "4 ans" },
          { num: 6, im: 520, duration: "4 ans" },
          { num: 7, im: 550, duration: "4 ans" },
          { num: 8, im: 584, duration: "—" }
        ]
      },
      {
        name: "IBODE, PUER Classe Supérieure (Voie d’extinction)",
        category: "A",
        echelons: [
          { num: 1, im: 487, duration: "2 ans" },
          { num: 2, im: 514, duration: "2 ans" },
          { num: 3, im: 534, duration: "2 ans" },
          { num: 4, im: 557, duration: "3 ans" },
          { num: 5, im: 583, duration: "3 ans" },
          { num: 6, im: 603, duration: "3 ans ½" },
          { num: 7, im: 645, duration: "4 ans" },
          { num: 8, im: 687, duration: "—" }
        ]
      }
    ]
  },
  {
    id: 'sage_femme',
    name: 'Sage-Femme Hospitalière / Maïeutique',
    description: 'Corps médical et maïeutique de la FPH revalorisé.',
    grades: [
      {
        name: 'Sage-Femme Premier Grade (Classe normale)',
        category: 'A',
        echelons: [
          { num: 1, im: 465, duration: '1 an ½' },
          { num: 2, im: 492, duration: '2 ans' },
          { num: 3, im: 515, duration: '2 ans' },
          { num: 4, im: 534, duration: '2 ans' },
          { num: 5, im: 556, duration: '3 ans' },
          { num: 6, im: 581, duration: '3 ans' },
          { num: 7, im: 610, duration: '3 ans' },
          { num: 8, im: 647, duration: '4 ans' },
          { num: 9, im: 681, duration: '4 ans' },
          { num: 10, im: 723, duration: '—' },
        ],
      },
      {
        name: 'Sage-Femme Deuxième Grade (2ème grade / Hors classe)',
        category: 'A',
        echelons: [
          { num: 1, im: 568, duration: '1 an ½' },
          { num: 2, im: 598, duration: '2 ans' },
          { num: 3, im: 628, duration: '3 ans' },
          { num: 4, im: 658, duration: '3 ans' },
          { num: 5, im: 693, duration: '3 ans' },
          { num: 6, im: 728, duration: '3 ans' },
          { num: 7, im: 760, duration: '4 ans' },
          { num: 8, im: 794, duration: '4 ans' },
          { num: 9, im: 832, duration: '4 ans' },
          { num: 10, im: 835, duration: '—' },
        ],
      },
      {
        name: 'Sage-Femme Troisième Grade (Classe exceptionnelle)',
        category: 'A',
        echelons: [
          { num: 1, im: 735, duration: '1 an' },
          { num: 2, im: 780, duration: '1 an 6 mois' },
          { num: 3, im: 825, duration: '2 ans' },
          { num: 4, im: 875, duration: '2 ans' },
          { num: 5, im: 925, duration: '2 ans 6 mois' },
          { num: 6, im: 975, duration: '3 ans' },
          { num: 7, im: 1027, duration: '—' },
        ],
      },
      {
        name: 'Coordonnateur Maïeutique',
        category: 'A',
        echelons: [
          { num: 1, im: 674, duration: '1 an' },
          { num: 2, im: 709, duration: '2 ans' },
          { num: 3, im: 743, duration: '2 ans' },
          { num: 4, im: 776, duration: '2 ans' },
          { num: 5, im: 811, duration: '3 ans' },
          { num: 6, im: 835, duration: '3 ans' },
          { num: 'Spécial', im: 895, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'as',
    name: 'Aide-Soignant (AS) / Auxiliaire de Puériculture (AP)',
    description: 'Aides-soignants et auxiliaires de puériculture reclassés en catégorie B depuis le Ségur de la santé.',
    grades: [
      {
        name: 'AS / AP Grade 1 (Classe normale - B1)',
        category: 'B',
        echelons: [
          { num: 1, im: 373, duration: '1 an ½' },
          { num: 2, im: 375, duration: '1 an ½' },
          { num: 3, im: 377, duration: '2 ans' },
          { num: 4, im: 388, duration: '2 ans' },
          { num: 5, im: 401, duration: '2 ans ½' },
          { num: 6, im: 414, duration: '3 ans' },
          { num: 7, im: 429, duration: '3 ans' },
          { num: 8, im: 444, duration: '3 ans' },
          { num: 9, im: 461, duration: '3 ans' },
          { num: 10, im: 485, duration: '4 ans' },
          { num: 11, im: 517, duration: '—' },
        ],
      },
      {
        name: 'AS / AP Grade 2 (Classe supérieure - B2)',
        category: 'B',
        echelons: [
          { num: 1, im: 387, duration: '1 an ½' },
          { num: 2, im: 399, duration: '2 ans' },
          { num: 3, im: 411, duration: '2 ans' },
          { num: 4, im: 424, duration: '2 ans' },
          { num: 5, im: 442, duration: '2 ans' },
          { num: 6, im: 460, duration: '2 ans ½' },
          { num: 7, im: 480, duration: '3 ans' },
          { num: 8, im: 499, duration: '3 ans' },
          { num: 9, im: 519, duration: '3 ans' },
          { num: 10, im: 539, duration: '4 ans' },
          { num: 11, im: 560, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'aes',
    name: 'Accompagnant Éducatif et Social (AES) / AMP',
    description: 'Aides médico-psychologiques et accompagnants éducatifs et sociaux.',
    grades: [
      {
        name: 'AES / AMP - Échelle C2 (Classe normale)',
        category: 'C',
        echelons: [
          { num: 1, im: 367, duration: '1 an' },
          { num: 2, im: 369, duration: '1 an' },
          { num: 3, im: 370, duration: '1 an' },
          { num: 4, im: 373, duration: '1 an' },
          { num: 5, im: 374, duration: '1 an' },
          { num: 6, im: 376, duration: '1 an' },
          { num: 7, im: 377, duration: '2 ans' },
          { num: 8, im: 385, duration: '2 ans' },
          { num: 9, im: 397, duration: '3 ans' },
          { num: 10, im: 409, duration: '3 ans' },
          { num: 11, im: 417, duration: '4 ans' },
          { num: 12, im: 425, duration: '—' },
        ],
      },
      {
        name: 'AES / AMP Principal - Échelle C3',
        category: 'C',
        echelons: [
          { num: 1, im: 373, duration: '1 an' },
          { num: 2, im: 375, duration: '1 an' },
          { num: 3, im: 376, duration: '2 ans' },
          { num: 4, im: 385, duration: '2 ans' },
          { num: 5, im: 398, duration: '2 ans' },
          { num: 6, im: 408, duration: '2 ans' },
          { num: 7, im: 420, duration: '3 ans' },
          { num: 8, im: 435, duration: '3 ans' },
          { num: 9, im: 455, duration: '3 ans' },
          { num: 10, im: 478, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ouvrier',
    name: 'Ouvrier / Agent d\'Entretien / Maîtrise',
    description: 'Personnels ouvriers, d\'entretien et agents de maîtrise.',
    grades: [
      {
        name: 'Agent d\'entretien qualifié (Échelle C1)',
        category: 'C',
        echelons: [
          { num: 1, im: 366, duration: '1 an' },
          { num: 2, im: 367, duration: '1 an' },
          { num: 3, im: 368, duration: '1 an' },
          { num: 4, im: 369, duration: '1 an' },
          { num: 5, im: 370, duration: '1 an' },
          { num: 6, im: 371, duration: '1 an' },
          { num: 7, im: 372, duration: '3 ans' },
          { num: 8, im: 373, duration: '3 ans' },
          { num: 9, im: 376, duration: '3 ans' },
          { num: 10, im: 377, duration: '4 ans' },
          { num: 11, im: 387, duration: '—' },
        ],
      },
      {
        name: 'Ouvrier Principal 2ème Cl. / Agent Maîtrise (Échelle C2)',
        category: 'C',
        echelons: [
          { num: 1, im: 367, duration: '1 an' },
          { num: 2, im: 369, duration: '1 an' },
          { num: 3, im: 370, duration: '1 an' },
          { num: 4, im: 373, duration: '1 an' },
          { num: 5, im: 374, duration: '1 an' },
          { num: 6, im: 376, duration: '1 an' },
          { num: 7, im: 377, duration: '2 ans' },
          { num: 8, im: 385, duration: '2 ans' },
          { num: 9, im: 397, duration: '3 ans' },
          { num: 10, im: 409, duration: '3 ans' },
          { num: 11, im: 417, duration: '4 ans' },
          { num: 12, im: 425, duration: '—' },
        ],
      },
      {
        name: 'Ouvrier Princ. 1ère Cl. / Maîtrise Princ. (Échelle C3)',
        category: 'C',
        echelons: [
          { num: 1, im: 373, duration: '1 an' },
          { num: 2, im: 375, duration: '1 an' },
          { num: 3, im: 376, duration: '2 ans' },
          { num: 4, im: 385, duration: '2 ans' },
          { num: 5, im: 398, duration: '2 ans' },
          { num: 6, im: 408, duration: '2 ans' },
          { num: 7, im: 420, duration: '3 ans' },
          { num: 8, im: 435, duration: '3 ans' },
          { num: 9, im: 455, duration: '3 ans' },
          { num: 10, im: 478, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ashq',
    name: 'Agent des Services Hospitaliers Qualifié (ASHQ)',
    description: 'Agents de catégorie C de la filière soignante participant à l’hygiène hospitalière.',
    grades: [
      {
        name: 'ASHQ - Échelle C1 (Classe normale)',
        category: 'C',
        echelons: [
          { num: 1, im: 366, duration: '1 an' },
          { num: 2, im: 367, duration: '1 an' },
          { num: 3, im: 368, duration: '1 an' },
          { num: 4, im: 369, duration: '1 an' },
          { num: 5, im: 370, duration: '1 an' },
          { num: 6, im: 371, duration: '1 an' },
          { num: 7, im: 372, duration: '3 ans' },
          { num: 8, im: 373, duration: '3 ans' },
          { num: 9, im: 376, duration: '3 ans' },
          { num: 10, im: 377, duration: '4 ans' },
          { num: 11, im: 387, duration: '—' },
        ],
      },
      {
        name: 'ASHQ - Échelle C2 (Classe supérieure)',
        category: 'C',
        echelons: [
          { num: 1, im: 367, duration: '1 an' },
          { num: 2, im: 369, duration: '1 an' },
          { num: 3, im: 370, duration: '1 an' },
          { num: 4, im: 373, duration: '1 an' },
          { num: 5, im: 374, duration: '1 an' },
          { num: 6, im: 376, duration: '1 an' },
          { num: 7, im: 377, duration: '2 ans' },
          { num: 8, im: 385, duration: '2 ans' },
          { num: 9, im: 397, duration: '3 ans' },
          { num: 10, im: 409, duration: '3 ans' },
          { num: 11, im: 417, duration: '4 ans' },
          { num: 12, im: 425, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'psychologue',
    name: 'Psychologue Clinicien',
    description: 'Filière socio-éducative, personnels de catégorie A de la FPH.',
    grades: [
      {
        name: 'Psychologue Classe Normale',
        category: 'A',
        echelons: [
          { num: 1, im: 395, duration: '1 an' },
          { num: 2, im: 405, duration: '1 an' },
          { num: 3, im: 416, duration: '2 ans' },
          { num: 4, im: 436, duration: '2 ans' },
          { num: 5, im: 462, duration: '2 ans ½' },
          { num: 6, im: 497, duration: '3 ans' },
          { num: 7, im: 524, duration: '3 ans' },
          { num: 8, im: 562, duration: '3 ans ½' },
          { num: 9, im: 595, duration: '4 ans' },
          { num: 10, im: 634, duration: '4 ans' },
          { num: 11, im: 678, duration: '—' },
        ],
      },
      {
        name: 'Psychologue Hors Classe',
        category: 'A',
        echelons: [
          { num: 1, im: 525, duration: '2 ans' },
          { num: 2, im: 595, duration: '2 ans ½' },
          { num: 3, im: 629, duration: '2 ans ½' },
          { num: 4, im: 673, duration: '2 ans ½' },
          { num: 5, im: 720, duration: '2 ans ½' },
          { num: 6, im: 768, duration: '3 ans' },
          { num: 7, im: 811, duration: '3 ans' },
          { num: 8, im: 826, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'cadre',
    name: 'Cadre de Santé',
    description: 'Cadres paramédicaux de catégorie A de la filière de soins (avec options de reclassement et voie d\'extinction).',
    grades: [
      {
        name: 'Cadre de santé paramédical (ayant opté pour le reclassement)',
        category: 'A',
        echelons: [
          { num: 1, im: 465, duration: '1 an' },
          { num: 2, im: 492, duration: '2 ans' },
          { num: 3, im: 520, duration: '2 ans' },
          { num: 4, im: 558, duration: '2 ans' },
          { num: 5, im: 582, duration: '2 ans' },
          { num: 6, im: 615, duration: '2 ans ½' },
          { num: 7, im: 648, duration: '3 ans' },
          { num: 8, im: 681, duration: '3 ans' },
          { num: 9, im: 714, duration: '4 ans' },
          { num: 10, im: 743, duration: '4 ans' },
          { num: 11, im: 769, duration: '—' },
        ],
      },
      {
        name: 'Cadre supérieur de santé paramédical (ayant opté pour le reclassement)',
        category: 'A',
        echelons: [
          { num: 1, im: 585, duration: '2 ans' },
          { num: 2, im: 620, duration: '2 ans' },
          { num: 3, im: 655, duration: '2 ans' },
          { num: 4, im: 695, duration: '2 ans ½' },
          { num: 5, im: 735, duration: '2 ans ½' },
          { num: 6, im: 773, duration: '3 ans' },
          { num: 7, im: 811, duration: '3 ans' },
          { num: 8, im: 826, duration: '—' },
        ],
      },
      {
        name: 'Cadre supérieur de santé paramédical Hors classe (ayant opté pour le reclassement)',
        category: 'A',
        echelons: [
          { num: 1, im: 700, duration: '2 ans' },
          { num: 2, im: 735, duration: '2 ans' },
          { num: 3, im: 773, duration: '2 ans ½' },
          { num: 4, im: 811, duration: '3 ans' },
          { num: 5, im: 835, duration: '—' },
          { num: 'Spécial', im: 895, duration: '—' },
        ],
      },
      {
        name: 'Cadre de santé (n’ayant pas opté pour le reclassement - voie d’extinction)',
        category: 'A',
        echelons: [
          { num: 1, im: 414, duration: '1 an' },
          { num: 2, im: 449, duration: '2 ans' },
          { num: 3, im: 481, duration: '2 ans' },
          { num: 4, im: 508, duration: '3 ans' },
          { num: 5, im: 534, duration: '3 ans' },
          { num: 6, im: 564, duration: '4 ans' },
          { num: 7, im: 593, duration: '4 ans' },
          { num: 8, im: 652, duration: '4 ans' },
          { num: 9, im: 692, duration: '—' },
        ],
      },
      {
        name: 'Cadre supérieur de santé (n’ayant pas opté pour le reclassement - voie d’extinction)',
        category: 'A',
        echelons: [
          { num: 1, im: 556, duration: '2 ans' },
          { num: 2, im: 579, duration: '3 ans' },
          { num: 3, im: 604, duration: '3 ans' },
          { num: 4, im: 620, duration: '3 ans' },
          { num: 5, im: 662, duration: '3 ans' },
          { num: 6, im: 685, duration: '4 ans' },
          { num: 7, im: 725, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'secretary',
    name: 'Secrétaire Médicale / AMA',
    description: 'Assistants médico-administratifs de catégorie B (filière administrative).',
    grades: [
      {
        name: 'Secrétaire Médicale Grade 1 (Classe normale - B1)',
        category: 'B',
        echelons: [
          { num: 1, im: 373, duration: '1 an' },
          { num: 2, im: 374, duration: '1 an' },
          { num: 3, im: 375, duration: '1 an' },
          { num: 4, im: 376, duration: '1 an' },
          { num: 5, im: 377, duration: '2 ans' },
          { num: 6, im: 386, duration: '2 ans' },
          { num: 7, im: 401, duration: '2 ans' },
          { num: 8, im: 420, duration: '3 ans' },
          { num: 9, im: 436, duration: '3 ans' },
          { num: 10, im: 446, duration: '3 ans' },
          { num: 11, im: 462, duration: '3 ans' },
          { num: 12, im: 482, duration: '4 ans' },
          { num: 13, im: 508, duration: '—' },
        ],
      },
      {
        name: 'Secrétaire Médicale Grade 2 (Classe supérieure - B2)',
        category: 'B',
        echelons: [
          { num: 1, im: 376, duration: '1 an' },
          { num: 2, im: 377, duration: '1 an' },
          { num: 3, im: 384, duration: '2 ans' },
          { num: 4, im: 395, duration: '2 ans' },
          { num: 5, im: 406, duration: '2 ans' },
          { num: 6, im: 421, duration: '2 ans' },
          { num: 7, im: 441, duration: '3 ans' },
          { num: 8, im: 457, duration: '3 ans' },
          { num: 9, im: 466, duration: '3 ans' },
          { num: 10, im: 485, duration: '3 ans' },
          { num: 11, im: 509, duration: '4 ans' },
          { num: 12, im: 539, duration: '—' },
        ],
      },
      {
        name: 'Secrétaire Médicale Grade 3 (Classe exceptionnelle - B3)',
        category: 'B',
        echelons: [
          { num: 1, im: 397, duration: '1 an' },
          { num: 2, im: 409, duration: '2 ans' },
          { num: 3, im: 424, duration: '2 ans' },
          { num: 4, im: 446, duration: '2 ans' },
          { num: 5, im: 470, duration: '2 ans' },
          { num: 6, im: 489, duration: '3 ans' },
          { num: 7, im: 513, duration: '3 ans' },
          { num: 8, im: 539, duration: '3 ans' },
          { num: 9, im: 556, duration: '3 ans' },
          { num: 10, im: 574, duration: '3 ans' },
          { num: 11, im: 592, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ama_arm',
    name: 'Assistant Médico-Administratif (Branche ARM)',
    description: 'Assistants médico-administratifs branche Assistance de régulation médicale (ARM).',
    grades: [
      {
        name: 'AMA Branche ARM Classe Supérieure (Premier Grade)',
        category: 'B',
        echelons: [
          { num: '1', im: 376, duration: '1 an' },
          { num: '1 ', im: 376, duration: '1 an' },
          { num: '1  ', im: 376, duration: '1 an' },
          { num: 2, im: 377, duration: '1 an' },
          { num: 3, im: 384, duration: '2 ans' },
          { num: 4, im: 395, duration: '2 ans' },
          { num: 5, im: 406, duration: '2 ans' },
          { num: 6, im: 421, duration: '2 ans' },
          { num: 7, im: 441, duration: '3 ans' },
          { num: 8, im: 457, duration: '3 ans' },
          { num: 9, im: 466, duration: '3 ans' },
          { num: 10, im: 485, duration: '3 ans' },
          { num: 11, im: 509, duration: '4 ans' },
          { num: 12, im: 539, duration: '—' },
        ],
      },
      {
        name: 'AMA Branche ARM Classe Exceptionnelle (Deuxième Grade)',
        category: 'B',
        echelons: [
          { num: '1', im: 397, duration: '1 an' },
          { num: '1 ', im: 397, duration: '1 an' },
          { num: '1  ', im: 397, duration: '1 an' },
          { num: '1   ', im: 397, duration: '1 an' },
          { num: 2, im: 409, duration: '2 ans' },
          { num: 3, im: 424, duration: '2 ans' },
          { num: 4, im: 446, duration: '2 ans' },
          { num: 5, im: 470, duration: '2 ans' },
          { num: 6, im: 489, duration: '3 ans' },
          { num: 7, im: 513, duration: '3 ans' },
          { num: 8, im: 539, duration: '3 ans' },
          { num: 9, im: 556, duration: '3 ans' },
          { num: 10, im: 574, duration: '3 ans' },
          { num: 11, im: 592, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'admin',
    name: 'Adjoint Administratif Hospitalier',
    description: 'Adjoints administratifs hospitaliers de catégorie C de la FPH.',
    grades: [
      {
        name: 'Adjoint Administratif (Échelle C1)',
        category: 'C',
        echelons: [
          { num: 1, im: 366, duration: '1 an' },
          { num: 2, im: 367, duration: '1 an' },
          { num: 3, im: 368, duration: '1 an' },
          { num: 4, im: 369, duration: '1 an' },
          { num: 5, im: 370, duration: '1 an' },
          { num: 6, im: 371, duration: '1 an' },
          { num: 7, im: 372, duration: '3 ans' },
          { num: 8, im: 373, duration: '3 ans' },
          { num: 9, im: 376, duration: '3 ans' },
          { num: 10, im: 377, duration: '4 ans' },
          { num: 11, im: 387, duration: '—' },
        ],
      },
      {
        name: 'Adjoint Administratif Principal 2ème classe (Échelle C2)',
        category: 'C',
        echelons: [
          { num: 1, im: 367, duration: '1 an' },
          { num: 2, im: 369, duration: '1 an' },
          { num: 3, im: 370, duration: '1 an' },
          { num: 4, im: 373, duration: '1 an' },
          { num: 5, im: 374, duration: '1 an' },
          { num: 6, im: 376, duration: '1 an' },
          { num: 7, im: 377, duration: '2 ans' },
          { num: 8, im: 385, duration: '2 ans' },
          { num: 9, im: 397, duration: '3 ans' },
          { num: 10, im: 409, duration: '3 ans' },
          { num: 11, im: 417, duration: '4 ans' },
          { num: 12, im: 425, duration: '—' },
        ],
      },
      {
        name: 'Adjoint Administratif Principal 1ère classe (Échelle C3)',
        category: 'C',
        echelons: [
          { num: 1, im: 373, duration: '1 an' },
          { num: 2, im: 375, duration: '1 an' },
          { num: 3, im: 376, duration: '2 ans' },
          { num: 4, im: 385, duration: '2 ans' },
          { num: 5, im: 398, duration: '2 ans' },
          { num: 6, im: 408, duration: '2 ans' },
          { num: 7, im: 420, duration: '3 ans' },
          { num: 8, im: 435, duration: '3 ans' },
          { num: 9, im: 455, duration: '3 ans' },
          { num: 10, im: 478, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'adjoint_cadres',
    name: 'Adjoint des Cadres Hospitaliers',
    description: 'Filière administrative, corps des adjoints des cadres hospitaliers de catégorie B (classe normale B1, classe supérieure B2, classe exceptionnelle B3).',
    grades: [
      {
        name: 'Adjoint des Cadres Hospitaliers de Classe Normale (B1)',
        category: 'B',
        echelons: [
          { num: 1, im: 373, duration: '1 an' },
          { num: 2, im: 374, duration: '1 an' },
          { num: 3, im: 375, duration: '1 an' },
          { num: 4, im: 376, duration: '1 an' },
          { num: 5, im: 377, duration: '2 ans' },
          { num: 6, im: 386, duration: '2 ans' },
          { num: 7, im: 401, duration: '2 ans' },
          { num: 8, im: 420, duration: '3 ans' },
          { num: 9, im: 436, duration: '3 ans' },
          { num: 10, im: 446, duration: '3 ans' },
          { num: 11, im: 462, duration: '3 ans' },
          { num: 12, im: 482, duration: '4 ans' },
          { num: 13, im: 508, duration: '—' },
        ],
      },
      {
        name: 'Adjoint des Cadres Hospitaliers de Classe Supérieure (B2)',
        category: 'B',
        echelons: [
          { num: 1, im: 376, duration: '1 an' },
          { num: 2, im: 377, duration: '1 an' },
          { num: 3, im: 384, duration: '2 ans' },
          { num: 4, im: 395, duration: '2 ans' },
          { num: 5, im: 406, duration: '2 ans' },
          { num: 6, im: 421, duration: '2 ans' },
          { num: 7, im: 441, duration: '3 ans' },
          { num: 8, im: 457, duration: '3 ans' },
          { num: 9, im: 466, duration: '3 ans' },
          { num: 10, im: 485, duration: '3 ans' },
          { num: 11, im: 509, duration: '4 ans' },
          { num: 12, im: 539, duration: '—' },
        ],
      },
      {
        name: 'Adjoint des Cadres Hospitaliers de Classe Exceptionnelle (B3)',
        category: 'B',
        echelons: [
          { num: 1, im: 397, duration: '1 an' },
          { num: 2, im: 409, duration: '2 ans' },
          { num: 3, im: 424, duration: '2 ans' },
          { num: 4, im: 446, duration: '2 ans' },
          { num: 5, im: 470, duration: '2 ans' },
          { num: 6, im: 489, duration: '3 ans' },
          { num: 7, im: 513, duration: '3 ans' },
          { num: 8, im: 539, duration: '3 ans' },
          { num: 9, im: 556, duration: '3 ans' },
          { num: 10, im: 574, duration: '3 ans' },
          { num: 11, im: 592, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'tech',
    name: 'Technicien Supérieur Hospitalier (TSH)',
    description: 'Filière technique, personnels d’encadrement technique de catégorie B.',
    grades: [
      {
        name: 'Technicien Supérieur Hospitalier 2e classe (B2)',
        category: 'B',
        echelons: [
          { num: 1, im: 376, duration: '1 an' },
          { num: 2, im: 377, duration: '1 an' },
          { num: 3, im: 384, duration: '2 ans' },
          { num: 4, im: 395, duration: '2 ans' },
          { num: 5, im: 406, duration: '2 ans' },
          { num: 6, im: 421, duration: '2 ans' },
          { num: 7, im: 441, duration: '3 ans' },
          { num: 8, im: 457, duration: '3 ans' },
          { num: 9, im: 466, duration: '3 ans' },
          { num: 10, im: 485, duration: '3 ans' },
          { num: 11, im: 509, duration: '4 ans' },
          { num: 12, im: 539, duration: '—' },
        ],
      },
      {
        name: 'Technicien Supérieur Hospitalier 1ère classe (B3)',
        category: 'B',
        echelons: [
          { num: 1, im: 397, duration: '1 an' },
          { num: 2, im: 409, duration: '2 ans' },
          { num: 3, im: 424, duration: '2 ans' },
          { num: 4, im: 446, duration: '2 ans' },
          { num: 5, im: 470, duration: '2 ans' },
          { num: 6, im: 489, duration: '3 ans' },
          { num: 7, im: 513, duration: '3 ans' },
          { num: 8, im: 539, duration: '3 ans' },
          { num: 9, im: 556, duration: '3 ans' },
          { num: 10, im: 574, duration: '3 ans' },
          { num: 11, im: 592, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ingenieur',
    name: 'Ingénieur Hospitalier',
    description: 'Filière technique, personnels d’encadrement supérieur de catégorie A.',
    grades: [
      {
        name: 'Ingénieur Hospitalier',
        category: 'A',
        echelons: [
          { num: 1, im: 395, duration: '1 an ½' },
          { num: 2, im: 424, duration: '2 ans' },
          { num: 3, im: 450, duration: '2 ans' },
          { num: 4, im: 483, duration: '2 ans ½' },
          { num: 5, im: 518, duration: '3 ans' },
          { num: 6, im: 545, duration: '4 ans' },
          { num: 7, im: 583, duration: '4 ans' },
          { num: 8, im: 615, duration: '4 ans' },
          { num: 9, im: 642, duration: '4 ans' },
          { num: 10, im: 678, duration: '—' },
        ],
      },
      {
        name: 'Ingénieur Hospitalier Principal',
        category: 'A',
        echelons: [
          { num: 1, im: 524, duration: '2 ans' },
          { num: 2, im: 560, duration: '2 ans ½' },
          { num: 3, im: 602, duration: '3 ans' },
          { num: 4, im: 655, duration: '3 ans' },
          { num: 5, im: 690, duration: '3 ans' },
          { num: 6, im: 735, duration: '3 ans' },
          { num: 7, im: 773, duration: '3 ans' },
          { num: 8, im: 811, duration: '3 ans' },
          { num: 9, im: 826, duration: '—' },
        ],
      },
      {
        name: 'Ingénieur Hospitalier Hors Classe',
        category: 'A',
        echelons: [
          { num: 1, im: 700, duration: '2 ans' },
          { num: 2, im: 735, duration: '2 ans' },
          { num: 3, im: 773, duration: '2 ans ½' },
          { num: 4, im: 811, duration: '3 ans' },
          { num: 5, im: 835, duration: '—' },
          { num: 'Spécial', im: 895, duration: '—' },
        ],
      },
      {
        name: 'Ingénieur Hospitalier en Chef',
        category: 'A',
        echelons: [
          { num: 1, im: 409, duration: '1 an' },
          { num: 2, im: 455, duration: '1 an' },
          { num: 3, im: 490, duration: '1 an ½' },
          { num: 4, im: 528, duration: '1 an ½' },
          { num: 5, im: 560, duration: '2 ans' },
          { num: 6, im: 596, duration: '2 ans' },
          { num: 7, im: 649, duration: '2 ans' },
          { num: 8, im: 710, duration: '2 ans ½' },
          { num: 9, im: 748, duration: '3 ans' },
          { num: 10, im: 797, duration: '3 ans' },
          { num: 11, im: 826, duration: '—' },
        ],
      },
      {
        name: 'Ingénieur Hospitalier en Chef Hors Classe',
        category: 'A',
        echelons: [
          { num: 1, im: 633, duration: '1 an ½' },
          { num: 2, im: 694, duration: '1 an ½' },
          { num: 3, im: 748, duration: '2 ans' },
          { num: 4, im: 797, duration: '2 ans' },
          { num: 5, im: 835, duration: '2 ans ½' },
          { num: 6, im: 895, duration: '3 ans' },
          { num: 7, im: 977, duration: '4 ans' },
          { num: 8, im: 977, duration: '—' },
        ],
      },
      {
        name: 'Ingénieur Hospitalier en Chef de Classe Exceptionnelle',
        category: 'A',
        echelons: [
          { num: 1, im: 835, duration: '3 ans' },
          { num: 2, im: 895, duration: '3 ans' },
          { num: 3, im: 977, duration: '3 ans' },
          { num: 4, im: 977, duration: '3 ans' },
          { num: 5, im: 1129, duration: '3 ans' },
          { num: 6, im: 1178, duration: '3 ans' },
          { num: 'Spécial', im: 1284, duration: '—' },
        ],
      },
      {
        name: 'Ingénieur Général Hospitalier',
        category: 'A',
        echelons: [
          { num: 1, im: 835, duration: '3 ans' },
          { num: 2, im: 895, duration: '3 ans' },
          { num: 3, im: 977, duration: '3 ans' },
          { num: 4, im: 977, duration: '3 ans' },
          { num: 5, im: 1129, duration: '3 ans' },
          { num: 6, im: 1178, duration: '3 ans' },
          { num: 7, im: 1284, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'attache_admin',
    name: 'Attaché d’Administration Hospitalière',
    description: 'Filière administrative, personnels d\'encadrement de catégorie A.',
    grades: [
      {
        name: 'Attaché d’administration hospitalière',
        category: 'A',
        echelons: [
          { num: 1, im: 395, duration: '1 an ½' },
          { num: 2, im: 415, duration: '2 ans' },
          { num: 3, im: 435, duration: '2 ans' },
          { num: 4, im: 455, duration: '2 ans' },
          { num: 5, im: 485, duration: '2 ans ½' },
          { num: 6, im: 518, duration: '3 ans' },
          { num: 7, im: 550, duration: '3 ans' },
          { num: 8, im: 580, duration: '3 ans' },
          { num: 9, im: 610, duration: '3 ans' },
          { num: 10, im: 645, duration: '4 ans' },
          { num: 11, im: 678, duration: '—' },
        ],
      },
      {
        name: 'Attaché principal d’administration hospitalière',
        category: 'A',
        echelons: [
          { num: 1, im: 505, duration: '2 ans' },
          { num: 2, im: 540, duration: '2 ans' },
          { num: 3, im: 580, duration: '2 ans' },
          { num: 4, im: 610, duration: '2 ans' },
          { num: 5, im: 655, duration: '2 ans' },
          { num: 6, im: 695, duration: '2 ans ½' },
          { num: 7, im: 735, duration: '2 ans ½' },
          { num: 8, im: 773, duration: '3 ans' },
          { num: 9, im: 811, duration: '3 ans' },
          { num: 10, im: 826, duration: '—' },
        ],
      },
      {
        name: 'Attaché d’administration Hors Classe',
        category: 'A',
        echelons: [
          { num: 1, im: 660, duration: '2 ans' },
          { num: 2, im: 700, duration: '2 ans' },
          { num: 3, im: 735, duration: '2 ans' },
          { num: 4, im: 773, duration: '2 ans ½' },
          { num: 5, im: 811, duration: '3 ans' },
          { num: 6, im: 835, duration: '—' },
          { num: 'Spécial HEA 1', im: 895, duration: '—' },
          { num: 'Spécial HEA 2', im: 930, duration: '—' },
          { num: 'Spécial HEA 3', im: 977, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ampa',
    name: 'Auxiliaire Médical en Pratique Avancée (AMPA)',
    description: 'Filière de soins, auxiliaires médicaux en pratique avancée de catégorie A.',
    grades: [
      {
        name: 'Auxiliaire médical en pratique avancée - 1er grade',
        category: 'A',
        echelons: [
          { num: 1, im: 450, duration: '2 ans' },
          { num: 2, im: 478, duration: '2 ans' },
          { num: 3, im: 506, duration: '2 ans' },
          { num: 4, im: 534, duration: '2 ans' },
          { num: 5, im: 563, duration: '2 ans ½' },
          { num: 6, im: 593, duration: '3 ans' },
          { num: 7, im: 624, duration: '3 ans' },
          { num: 8, im: 656, duration: '4 ans' },
          { num: 9, im: 690, duration: '4 ans' },
          { num: 10, im: 727, duration: '—' },
        ],
      },
      {
        name: 'Auxiliaire médical en pratique avancée - 2ème grade',
        category: 'A',
        echelons: [
          { num: 1, im: 558, duration: '2 ans' },
          { num: 2, im: 582, duration: '2 ans' },
          { num: 3, im: 615, duration: '2 ans ½' },
          { num: 4, im: 648, duration: '3 ans' },
          { num: 5, im: 681, duration: '3 ans' },
          { num: 6, im: 714, duration: '4 ans' },
          { num: 7, im: 743, duration: '4 ans' },
          { num: 8, im: 769, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'directeur',
    name: 'Directeur d’Hôpital / Directeur des Soins',
    description: 'Personnels de direction de la FPH (catégorie A / A+).',
    grades: [
      {
        name: 'Directeur d’Hôpital (3ème Grade)',
        category: 'A',
        echelons: [
          { num: 1, im: 1040, duration: '1 an ½' },
          { num: 2, im: 1084, duration: '1 an ½' },
          { num: 3, im: 1127, duration: '1 an ½' },
          { num: 4, im: 1169, duration: '1 an ½' },
          { num: 5, im: 1210, duration: '1 an ½' },
          { num: 6, im: 1248, duration: '1 an ½' },
          { num: 7, im: 1284, duration: '1 an ½' },
          { num: 8, im: 1317, duration: '1 an ½' },
          { num: 9, im: 1349, duration: '1 an ½' },
          { num: 10, im: 1378, duration: '1 an ½' },
          { num: 11, im: 1405, duration: '1 an ½' },
          { num: 12, im: 1430, duration: '1 an ½' },
          { num: 13, im: 1452, duration: '1 an ½' },
          { num: 14, im: 1472, duration: '1 an ½' },
          { num: 15, im: 1490, duration: '1 an ½' },
          { num: 16, im: 1501, duration: '1 an ½' },
          { num: 17, im: 1509, duration: '1 an ½' },
          { num: 18, im: 1515, duration: '1 an ½' },
          { num: 19, im: 1520, duration: '1 an ½' },
          { num: 20, im: 1525, duration: '1 an ½' },
          { num: 21, im: 1530, duration: '1 an ½' },
          { num: 22, im: 1535, duration: '1 an ½' },
          { num: 23, im: 1540, duration: '1 an ½' },
          { num: 24, im: 1545, duration: '1 an ½' },
          { num: 25, im: 1550, duration: '1 an ½' },
          { num: 26, im: 1555, duration: '1 an ½' },
          { num: 27, im: 1560, duration: '1 an ½' },
          { num: 28, im: 1565, duration: '1 an ½' },
          { num: 29, im: 1570, duration: '1 an ½' },
          { num: 30, im: 1575, duration: '—' },
        ],
      },
      {
        name: 'Directeur d’Hôpital (Grade transitoire)',
        category: 'A',
        echelons: [
          { num: 1, im: 902, duration: '1 an ½' },
          { num: 2, im: 950, duration: '1 an ½' },
          { num: 3, im: 996, duration: '1 an ½' },
          { num: 4, im: 1040, duration: '1 an ½' },
          { num: 5, im: 1084, duration: '1 an ½' },
          { num: 6, im: 1127, duration: '1 an ½' },
          { num: 7, im: 1169, duration: '1 an ½' },
          { num: 8, im: 1210, duration: '1 an ½' },
          { num: 9, im: 1246, duration: '1 an ½' },
          { num: 10, im: 1278, duration: '1 an ½' },
          { num: 11, im: 1318, duration: '1 an ½' },
          { num: 12, im: 1329, duration: '1 an ½' },
          { num: 13, im: 1348, duration: '1 an ½' },
          { num: 14, im: 1364, duration: '1 an ½' },
          { num: 15, im: 1379, duration: '1 an ½' },
          { num: 16, im: 1395, duration: '1 an ½' },
          { num: 17, im: 1405, duration: '1 an ½' },
          { num: 18, im: 1416, duration: '1 an ½' },
          { num: 19, im: 1424, duration: '1 an ½' },
          { num: 20, im: 1431, duration: '1 an ½' },
          { num: 21, im: 1436, duration: '1 an ½' },
          { num: 22, im: 1441, duration: '1 an ½' },
          { num: 23, im: 1446, duration: '1 an ½' },
          { num: 24, im: 1451, duration: '1 an ½' },
          { num: 25, im: 1456, duration: '1 an ½' },
          { num: 26, im: 1461, duration: '1 an ½' },
          { num: 27, im: 1466, duration: '1 an ½' },
          { num: 28, im: 1471, duration: '1 an ½' },
          { num: 29, im: 1476, duration: '1 an ½' },
          { num: 30, im: 1481, duration: '1 an ½' },
          { num: 31, im: 1486, duration: '1 an ½' },
          { num: 32, im: 1491, duration: '1 an ½' },
          { num: 33, im: 1496, duration: '1 an ½' },
          { num: 34, im: 1501, duration: '1 an ½' },
          { num: 35, im: 1506, duration: '1 an ½' },
          { num: 36, im: 1511, duration: '1 an ½' },
          { num: 37, im: 1515, duration: '—' },
        ],
      },
      {
        name: 'Directeur d’Hôpital (2ème Grade)',
        category: 'A',
        echelons: [
          { num: 1, im: 668, duration: '1 an ½' },
          { num: 2, im: 708, duration: '1 an ½' },
          { num: 3, im: 746, duration: '1 an ½' },
          { num: 4, im: 800, duration: '1 an ½' },
          { num: 5, im: 852, duration: '1 an ½' },
          { num: 6, im: 902, duration: '1 an ½' },
          { num: 7, im: 950, duration: '1 an ½' },
          { num: 8, im: 996, duration: '1 an ½' },
          { num: 9, im: 1040, duration: '1 an ½' },
          { num: 10, im: 1084, duration: '1 an ½' },
          { num: 11, im: 1127, duration: '1 an ½' },
          { num: 12, im: 1169, duration: '1 an ½' },
          { num: 13, im: 1210, duration: '1 an ½' },
          { num: 14, im: 1244, duration: '1 an ½' },
          { num: 15, im: 1271, duration: '1 an ½' },
          { num: 16, im: 1293, duration: '1 an ½' },
          { num: 17, im: 1308, duration: '1 an ½' },
          { num: 18, im: 1318, duration: '1 an ½' },
          { num: 19, im: 1323, duration: '1 an ½' },
          { num: 20, im: 1328, duration: '1 an ½' },
          { num: 21, im: 1333, duration: '1 an ½' },
          { num: 22, im: 1337, duration: '1 an ½' },
          { num: 23, im: 1342, duration: '1 an ½' },
          { num: 24, im: 1347, duration: '1 an ½' },
          { num: 25, im: 1352, duration: '1 an ½' },
          { num: 26, im: 1357, duration: '1 an ½' },
          { num: 27, im: 1362, duration: '1 an ½' },
          { num: 28, im: 1367, duration: '1 an ½' },
          { num: 29, im: 1372, duration: '1 an ½' },
          { num: 30, im: 1377, duration: '1 an ½' },
          { num: 31, im: 1382, duration: '1 an ½' },
          { num: 32, im: 1387, duration: '—' },
        ],
      },
      {
        name: 'Directeur d’Hôpital (1er Grade)',
        category: 'A',
        echelons: [
          { num: 'Élève directeur', im: 374, duration: '—' },
          { num: 1, im: 488, duration: '1 an' },
          { num: 2, im: 536, duration: '1 an' },
          { num: 3, im: 582, duration: '1 an' },
          { num: 4, im: 626, duration: '1 an' },
          { num: 5, im: 668, duration: '1 an' },
          { num: 6, im: 708, duration: '1 an' },
          { num: 7, im: 746, duration: '1 an ½' },
          { num: 8, im: 800, duration: '1 an ½' },
          { num: 9, im: 849, duration: '1 an ½' },
          { num: 10, im: 893, duration: '1 an ½' },
          { num: 11, im: 932, duration: '1 an ½' },
          { num: 12, im: 966, duration: '1 an ½' },
          { num: 13, im: 995, duration: '1 an ½' },
          { num: 14, im: 1007, duration: '1 an ½' },
          { num: 15, im: 1012, duration: '1 an ½' },
          { num: 16, im: 1017, duration: '1 an ½' },
          { num: 17, im: 1021, duration: '1 an ½' },
          { num: 18, im: 1025, duration: '1 an ½' },
          { num: 19, im: 1029, duration: '1 an ½' },
          { num: 20, im: 1032, duration: '1 an ½' },
          { num: 21, im: 1035, duration: '1 an ½' },
          { num: 22, im: 1038, duration: '1 an ½' },
          { num: 23, im: 1041, duration: '1 an ½' },
          { num: 24, im: 1044, duration: '1 an ½' },
          { num: 25, im: 1047, duration: '1 an ½' },
          { num: 26, im: 1050, duration: '1 an ½' },
          { num: 27, im: 1053, duration: '1 an ½' },
          { num: 28, im: 1056, duration: '1 an ½' },
          { num: 29, im: 1059, duration: '1 an ½' },
          { num: 30, im: 1062, duration: '—' },
        ],
      },
      {
        name: 'Directeur d’Établissement Social et Médico-Social (Classe normale)',
        category: 'A',
        echelons: [
          { num: 'Élève directeur', im: 374, duration: '—' },
          { num: 1, im: 445, duration: '1 an' },
          { num: 2, im: 466, duration: '1 an' },
          { num: 3, im: 510, duration: '1 an' },
          { num: 4, im: 560, duration: '2 ans' },
          { num: 5, im: 596, duration: '2 ans' },
          { num: 6, im: 633, duration: '3 ans' },
          { num: 7, im: 672, duration: '3 ans' },
          { num: 8, im: 710, duration: '3 ans' },
          { num: 9, im: 748, duration: '—' },
        ],
      },
      {
        name: 'Directeur d’Établissement Sanitaire, Social et Médico-Social (Hors classe)',
        category: 'A',
        echelons: [
          { num: 1, im: 633, duration: '2 ans' },
          { num: 2, im: 672, duration: '2 ans' },
          { num: 3, im: 710, duration: '2 ans' },
          { num: 4, im: 748, duration: '3 ans' },
          { num: 5, im: 797, duration: '3 ans' },
          { num: 6, im: 835, duration: '3 ans' },
          { num: '7 HEA 1', im: 895, duration: '—' },
          { num: '7 HEA 2', im: 930, duration: '—' },
          { num: '7 HEA 3', im: 977, duration: '—' },
          { num: 'Fonc. HEB 1', im: 977, duration: '—' },
          { num: 'Fonc. HEB 2', im: 1018, duration: '—' },
          { num: 'Fonc. HEB 3', im: 1072, duration: '—' },
        ],
      },
      {
        name: 'Directeur des Soins (Classe exceptionnelle)',
        category: 'A',
        echelons: [
          { num: 1, im: 806, duration: '1 an ½' },
          { num: 2, im: 826, duration: '2 ans' },
          { num: 3, im: 835, duration: '2 ans ½' },
          { num: '4 HEA 1', im: 895, duration: '—' },
          { num: 'Spécial HEB', im: 977, duration: '—' },
        ],
      },
      {
        name: 'Directeur des Soins - emploi fonctionnel (Groupe II)',
        category: 'A',
        echelons: [
          { num: 1, im: 724, duration: '1 an ½' },
          { num: 2, im: 769, duration: '1 an ½' },
          { num: 3, im: 795, duration: '2 ans' },
          { num: 4, im: 818, duration: '2 ans' },
          { num: 5, im: 835, duration: '2 ans ½' },
          { num: '6 HEA 1', im: 895, duration: '—' },
          { num: '6 HEA 2', im: 930, duration: '—' },
          { num: '6 HEA 3', im: 977, duration: '—' },
        ],
      },
      {
        name: 'Directeur des Soins - emploi fonctionnel (Groupe I)',
        category: 'A',
        echelons: [
          { num: 1, im: 826, duration: '2 ans' },
          { num: 2, im: 835, duration: '2 ans ½' },
          { num: '3 HEA 1', im: 895, duration: '3 ans' },
          { num: 'HEA 2', im: 930, duration: '—' },
          { num: 'HEA 3', im: 977, duration: '—' },
          { num: '4 HEB 1', im: 977, duration: '—' },
          { num: 'HEB 2', im: 1018, duration: '—' },
          { num: 'HEB 3', im: 1072, duration: '—' },
        ],
      },
      {
        name: 'Directeur des Soins (Classe normale)',
        category: 'A',
        echelons: [
          { num: 1, im: 580, duration: '1 an' },
          { num: 2, im: 600, duration: '1 an' },
          { num: 3, im: 625, duration: '1 an' },
          { num: 4, im: 658, duration: '2 ans' },
          { num: 5, im: 693, duration: '2 ans' },
          { num: 6, im: 727, duration: '2 ans' },
          { num: 7, im: 755, duration: '3 ans' },
          { num: 8, im: 787, duration: '3 ans' },
          { num: 9, im: 808, duration: '—' },
        ],
      },
      {
        name: 'Directeur des Soins (Hors classe)',
        category: 'A',
        echelons: [
          { num: 1, im: 673, duration: '1 an' },
          { num: 2, im: 704, duration: '1 an' },
          { num: 3, im: 735, duration: '1 an' },
          { num: 4, im: 757, duration: '2 ans' },
          { num: 5, im: 780, duration: '2 ans' },
          { num: 6, im: 804, duration: '2 ans' },
          { num: 7, im: 826, duration: '3 ans' },
          { num: 8, im: 835, duration: '3 ans' },
          { num: 9, im: 895, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'socio_educatif',
    name: 'Assistant Social / Éducateur Spécialisé / Anim.',
    description: 'Filière socio-éducative de la FPH (revalorisée en catégorie A : Assistants, Éducateurs et Cadres).',
    grades: [
      {
        name: 'Assistant Socio-Éducatif / Éducateur 1er Grade (Classe normale)',
        category: 'A',
        echelons: [
          { num: 1, im: 395, duration: '2 ans' },
          { num: 2, im: 409, duration: '2 ans' },
          { num: 3, im: 420, duration: '2 ans' },
          { num: 4, im: 431, duration: '2 ans' },
          { num: 5, im: 445, duration: '2 ans' },
          { num: 6, im: 457, duration: '2 ans' },
          { num: 7, im: 470, duration: '2 ans' },
          { num: 8, im: 487, duration: '2 ans' },
          { num: 9, im: 507, duration: '2 ans' },
          { num: 10, im: 528, duration: '2 ans ½' },
          { num: 11, im: 551, duration: '2 ans ½' },
          { num: 12, im: 571, duration: '3 ans' },
          { num: 13, im: 581, duration: '3 ans' },
          { num: 14, im: 597, duration: '—' },
        ],
      },
      {
        name: 'Assistant Socio-Éducatif / Éducateur 2ème Grade (Classe supérieure)',
        category: 'A',
        echelons: [
          { num: 1, im: 438, duration: '1 an' },
          { num: 2, im: 453, duration: '2 ans' },
          { num: 3, im: 467, duration: '2 ans' },
          { num: 4, im: 483, duration: '2 ans' },
          { num: 5, im: 502, duration: '2 ans' },
          { num: 6, im: 527, duration: '2 ans' },
          { num: 7, im: 550, duration: '2 ans ½' },
          { num: 8, im: 571, duration: '3 ans' },
          { num: 9, im: 590, duration: '3 ans' },
          { num: 10, im: 610, duration: '3 ans' },
          { num: 11, im: 632, duration: '—' },
        ],
      },
      {
        name: 'Cadre socio-éducatif',
        category: 'A',
        echelons: [
          { num: 1, im: 443, duration: '1 an' },
          { num: 2, im: 454, duration: '2 ans' },
          { num: 3, im: 468, duration: '2 ans' },
          { num: 4, im: 486, duration: '2 ans' },
          { num: 5, im: 511, duration: '2 ans' },
          { num: 6, im: 536, duration: '2 ans' },
          { num: 7, im: 566, duration: '3 ans' },
          { num: 8, im: 591, duration: '3 ans' },
          { num: 9, im: 613, duration: '3 ans' },
          { num: 10, im: 639, duration: '3 ans' },
          { num: 11, im: 663, duration: '—' },
        ],
      },
      {
        name: 'Cadre supérieur socio-éducatif',
        category: 'A',
        echelons: [
          { num: 1, im: 541, duration: '2 ans' },
          { num: 2, im: 566, duration: '2 ans' },
          { num: 3, im: 584, duration: '2 ans ½' },
          { num: 4, im: 608, duration: '2 ans ½' },
          { num: 5, im: 625, duration: '3 ans' },
          { num: 6, im: 650, duration: '3 ans' },
          { num: 7, im: 674, duration: '3 ans' },
          { num: 8, im: 685, duration: '—' },
        ],
      },
      {
        name: 'Cadre supérieur socio-éducatif de classe exceptionnelle',
        category: 'A',
        echelons: [
          { num: 1, im: 608, duration: '2 ans' },
          { num: 2, im: 625, duration: '3 ans' },
          { num: 3, im: 655, duration: '3 ans' },
          { num: 4, im: 689, duration: '3 ans' },
          { num: 5, im: 725, duration: '3 ans' },
          { num: 6, im: 769, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'filiere_ouvriere',
    name: 'Agent d’Entretien Qualifié (AEQ) / Ouvrier',
    description: 'Filière technique et ouvrière de catégorie C de la FPH (AEQ, OP, OQ, MO).',
    grades: [
      {
        name: 'AEQ / Ouvrier - Échelle C1 (Classe normale)',
        category: 'C',
        echelons: [
          { num: 1, im: 366, duration: '1 an' },
          { num: 2, im: 367, duration: '1 an' },
          { num: 3, im: 368, duration: '1 an' },
          { num: 4, im: 369, duration: '1 an' },
          { num: 5, im: 370, duration: '1 an' },
          { num: 6, im: 371, duration: '1 an' },
          { num: 7, im: 372, duration: '3 ans' },
          { num: 8, im: 373, duration: '3 ans' },
          { num: 9, im: 376, duration: '3 ans' },
          { num: 10, im: 377, duration: '4 ans' },
          { num: 11, im: 387, duration: '—' },
        ],
      },
      {
        name: 'Ouvrier Qualifié - Échelle C2 (Classe supérieure)',
        category: 'C',
        echelons: [
          { num: 1, im: 367, duration: '1 an' },
          { num: 2, im: 369, duration: '1 an' },
          { num: 3, im: 370, duration: '1 an' },
          { num: 4, im: 373, duration: '1 an' },
          { num: 5, im: 374, duration: '1 an' },
          { num: 6, im: 376, duration: '1 an' },
          { num: 7, im: 377, duration: '2 ans' },
          { num: 8, im: 385, duration: '2 ans' },
          { num: 9, im: 397, duration: '3 ans' },
          { num: 10, im: 409, duration: '3 ans' },
          { num: 11, im: 417, duration: '4 ans' },
          { num: 12, im: 425, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'moniteur_atelier',
    name: 'Moniteur d’Atelier',
    description: 'Filière technique et ouvrière de catégorie C (Moniteur d’atelier).',
    grades: [
      {
        name: 'Moniteur d’Atelier',
        category: 'C',
        echelons: [
          { num: 1, im: 366, duration: '1 an' },
          { num: 2, im: 366, duration: '2 ans' },
          { num: 3, im: 366, duration: '2 ans' },
          { num: 4, im: 367, duration: '2 ans' },
          { num: 5, im: 370, duration: '2 ans' },
          { num: 6, im: 373, duration: '2 ans' },
          { num: 7, im: 377, duration: '3 ans' },
          { num: 8, im: 389, duration: '3 ans' },
          { num: 9, im: 412, duration: '3 ans' },
          { num: 10, im: 430, duration: '3 ans' },
          { num: 11, im: 436, duration: '4 ans' },
          { num: 12, im: 455, duration: '4 ans' },
          { num: 13, im: 478, duration: '—' },
        ],
      },
    ],
  },
  {
    id: 'ambulancier',
    name: 'Ambulancier Hospitalier / Conducteur SMUR',
    description: 'Filière transport sanitaire, personnels de catégorie C.',
    grades: [
      {
        name: 'Ambulancier - Échelle C2 (Classe normale)',
        category: 'C',
        echelons: [
          { num: 1, im: 367, duration: '1 an' },
          { num: 2, im: 369, duration: '1 an' },
          { num: 3, im: 370, duration: '1 an' },
          { num: 4, im: 373, duration: '1 an' },
          { num: 5, im: 374, duration: '1 an' },
          { num: 6, im: 376, duration: '1 an' },
          { num: 7, im: 377, duration: '2 ans' },
          { num: 8, im: 385, duration: '2 ans' },
          { num: 9, im: 397, duration: '3 ans' },
          { num: 10, im: 409, duration: '3 ans' },
          { num: 11, im: 417, duration: '4 ans' },
          { num: 12, im: 425, duration: '—' },
        ],
      },
      {
        name: 'Ambulancier Principal - Échelle C3',
        category: 'C',
        echelons: [
          { num: 1, im: 373, duration: '1 an' },
          { num: 2, im: 375, duration: '1 an' },
          { num: 3, im: 376, duration: '2 ans' },
          { num: 4, im: 385, duration: '2 ans' },
          { num: 5, im: 398, duration: '2 ans' },
          { num: 6, im: 408, duration: '2 ans' },
          { num: 7, im: 420, duration: '3 ans' },
          { num: 8, im: 435, duration: '3 ans' },
          { num: 9, im: 455, duration: '3 ans' },
          { num: 10, im: 478, duration: '—' },
        ],
      },
    ],
  },
  {
    id: "ide_b_extinction",
    name: "Infirmier B (Voie d’extinction)",
    description: "Infirmiers n'ayant pas opté pour le reclassement en catégorie A lors du droit d'option (corps en voie d'extinction).",
    grades: [
      {
        name: "Infirmier Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Infirmier Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "merm_b_extinction",
    name: "Manipulateur Radio B (Voie d’extinction)",
    description: "Manipulateurs d'électroradiologie médicale n'ayant pas opté pour la catégorie A lors du droit d'option.",
    grades: [
      {
        name: "MERM Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "MERM Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "tlm_b_extinction",
    name: "Technicien Labo B (Voie d’extinction)",
    description: "Techniciens de laboratoire restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Technicien de Labo Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Technicien de Labo Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "pph_b_extinction",
    name: "Préparateur en Pharmacie Hospitalière B (Voie d’extinction)",
    description: "Préparateurs en pharmacie restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Préparateur Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Préparateur Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "kine_b_extinction",
    name: "Kinésithérapeute B (Voie d’extinction)",
    description: "Masseurs-kinésithérapeutes restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Kinésithérapeute Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Kinésithérapeute Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "ergotherapeute_b_extinction",
    name: "Ergothérapeute B (Voie d’extinction)",
    description: "Ergothérapeutes restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Ergothérapeute Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Ergothérapeute Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "psychomotricien_b_extinction",
    name: "Psychomotricien B (Voie d’extinction)",
    description: "Psychomotriciens restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Psychomotricien Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Psychomotricien Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "orthoptiste_b_extinction",
    name: "Orthoptiste B (Voie d’extinction)",
    description: "Orthoptistes restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Orthoptiste Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Orthoptiste Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "podologue_b_extinction",
    name: "Pédicure-Podologue B (Voie d’extinction)",
    description: "Pédicures-podologues restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Pédicure-Podologue Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Pédicure-Podologue Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "orthophoniste_b_extinction",
    name: "Orthophoniste B (Voie d’extinction)",
    description: "Orthophonistes restés en catégorie B (corps en voie d'extinction).",
    grades: [
      {
        name: "Orthophoniste Classe Normale (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 377, duration: "2 ans" },
          { num: 2, im: 391, duration: "3 ans" },
          { num: 3, im: 408, duration: "3 ans" },
          { num: 4, im: 427, duration: "4 ans" },
          { num: 5, im: 449, duration: "4 ans" },
          { num: 6, im: 482, duration: "4 ans" },
          { num: 7, im: 520, duration: "4 ans" },
          { num: 8, im: 559, duration: "—" }
        ]
      },
      {
        name: "Orthophoniste Classe Supérieure (Catégorie B)",
        category: "B",
        echelons: [
          { num: 1, im: 460, duration: "1 an" },
          { num: 2, im: 474, duration: "2 ans" },
          { num: 3, im: 500, duration: "2 ans" },
          { num: 4, im: 526, duration: "2 ans ½" },
          { num: 5, im: 549, duration: "2 ans ½" },
          { num: 6, im: 566, duration: "2 ans ½" },
          { num: 7, im: 580, duration: "2 ans ½" },
          { num: 8, im: 590, duration: "3 ans" },
          { num: 9, im: 605, duration: "3 ans" },
          { num: 10, im: 625, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "dieteticien",
    name: "Diététicien (Catégorie A)",
    description: "Filière de rééducation, personnels de la FPH reclassés en catégorie A.",
    grades: [
      {
        name: "Diététicien Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "Diététicien Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "animateur_b",
    name: "Animateur Hospitalier (Catégorie B)",
    description: "Filière socio-éducative, agents d’animation de catégorie B.",
    grades: [
      {
        name: "Animateur Grade 1 (Classe normale - B1)",
        category: "B",
        echelons: [
          { num: 1, im: 373, duration: "1 an" },
          { num: 2, im: 374, duration: "1 an" },
          { num: 3, im: 375, duration: "1 an" },
          { num: 4, im: 376, duration: "1 an" },
          { num: 5, im: 377, duration: "2 ans" },
          { num: 6, im: 386, duration: "2 ans" },
          { num: 7, im: 401, duration: "2 ans" },
          { num: 8, im: 420, duration: "3 ans" },
          { num: 9, im: 436, duration: "3 ans" },
          { num: 10, im: 446, duration: "3 ans" },
          { num: 11, im: 462, duration: "3 ans" },
          { num: 12, im: 482, duration: "4 ans" },
          { num: 13, im: 508, duration: "—" }
        ]
      },
      {
        name: "Animateur Grade 2 (Classe supérieure - B2)",
        category: "B",
        echelons: [
          { num: 1, im: 376, duration: "1 an" },
          { num: 2, im: 377, duration: "1 an" },
          { num: 3, im: 384, duration: "2 ans" },
          { num: 4, im: 395, duration: "2 ans" },
          { num: 5, im: 406, duration: "2 ans" },
          { num: 6, im: 421, duration: "2 ans" },
          { num: 7, im: 441, duration: "3 ans" },
          { num: 8, im: 457, duration: "3 ans" },
          { num: 9, im: 466, duration: "3 ans" },
          { num: 10, im: 485, duration: "3 ans" },
          { num: 11, im: 509, duration: "4 ans" },
          { num: 12, im: 539, duration: "—" }
        ]
      },
      {
        name: "Animateur Grade 3 (Classe exceptionnelle - B3)",
        category: "B",
        echelons: [
          { num: 1, im: 397, duration: "1 an" },
          { num: 2, im: 409, duration: "2 ans" },
          { num: 3, im: 424, duration: "2 ans" },
          { num: 4, im: 446, duration: "2 ans" },
          { num: 5, im: 470, duration: "2 ans" },
          { num: 6, im: 489, duration: "3 ans" },
          { num: 7, im: 513, duration: "3 ans" },
          { num: 8, im: 539, duration: "3 ans" },
          { num: 9, im: 556, duration: "3 ans" },
          { num: 10, im: 574, duration: "3 ans" },
          { num: 11, im: 592, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "moniteur_educateur_b",
    name: "Moniteur Éducateur (Catégorie B)",
    description: "Filière socio-éducative, agents de catégorie B.",
    grades: [
      {
        name: "Moniteur Éducateur (Classe normale - B1)",
        category: "B",
        echelons: [
          { num: 1, im: 373, duration: "1 an" },
          { num: 2, im: 374, duration: "1 an" },
          { num: 3, im: 375, duration: "1 an" },
          { num: 4, im: 376, duration: "1 an" },
          { num: 5, im: 377, duration: "2 ans" },
          { num: 6, im: 386, duration: "2 ans" },
          { num: 7, im: 401, duration: "2 ans" },
          { num: 8, im: 420, duration: "3 ans" },
          { num: 9, im: 436, duration: "3 ans" },
          { num: 10, im: 446, duration: "3 ans" },
          { num: 11, im: 462, duration: "3 ans" },
          { num: 12, im: 482, duration: "4 ans" },
          { num: 13, im: 508, duration: "—" }
        ]
      },
      {
        name: "Moniteur Éducateur Principal (Classe supérieure - B2)",
        category: "B",
        echelons: [
          { num: 1, im: 376, duration: "1 an" },
          { num: 2, im: 377, duration: "1 an" },
          { num: 3, im: 384, duration: "2 ans" },
          { num: 4, im: 395, duration: "2 ans" },
          { num: 5, im: 406, duration: "2 ans" },
          { num: 6, im: 421, duration: "2 ans" },
          { num: 7, im: 441, duration: "3 ans" },
          { num: 8, im: 457, duration: "3 ans" },
          { num: 9, im: 466, duration: "3 ans" },
          { num: 10, im: 485, duration: "3 ans" },
          { num: 11, im: 509, duration: "4 ans" },
          { num: 12, im: 539, duration: "—" }
        ]
      },
      {
        name: "Moniteur Éducateur Classe Exceptionnelle (B3)",
        category: "B",
        echelons: [
          { num: 1, im: 397, duration: "1 an" },
          { num: 2, im: 409, duration: "2 ans" },
          { num: 3, im: 424, duration: "2 ans" },
          { num: 4, im: 446, duration: "2 ans" },
          { num: 5, im: 470, duration: "2 ans" },
          { num: 6, im: 489, duration: "3 ans" },
          { num: 7, im: 513, duration: "3 ans" },
          { num: 8, im: 539, duration: "3 ans" },
          { num: 9, im: 556, duration: "3 ans" },
          { num: 10, im: 574, duration: "3 ans" },
          { num: 11, im: 592, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "technicien_b",
    name: "Technicien Hospitalier (Catégorie B)",
    description: "Filière technique, agents de maîtrise et techniciens de catégorie B.",
    grades: [
      {
        name: "Technicien Grade 1 (Classe normale - B1)",
        category: "B",
        echelons: [
          { num: 1, im: 373, duration: "1 an" },
          { num: 2, im: 374, duration: "1 an" },
          { num: 3, im: 375, duration: "1 an" },
          { num: 4, im: 376, duration: "1 an" },
          { num: 5, im: 377, duration: "2 ans" },
          { num: 6, im: 386, duration: "2 ans" },
          { num: 7, im: 401, duration: "2 ans" },
          { num: 8, im: 420, duration: "3 ans" },
          { num: 9, im: 436, duration: "3 ans" },
          { num: 10, im: 446, duration: "3 ans" },
          { num: 11, im: 462, duration: "3 ans" },
          { num: 12, im: 482, duration: "4 ans" },
          { num: 13, im: 508, duration: "—" }
        ]
      },
      {
        name: "Technicien Grade 2 (Classe supérieure - B2)",
        category: "B",
        echelons: [
          { num: 1, im: 376, duration: "1 an" },
          { num: 2, im: 377, duration: "1 an" },
          { num: 3, im: 384, duration: "2 ans" },
          { num: 4, im: 395, duration: "2 ans" },
          { num: 5, im: 406, duration: "2 ans" },
          { num: 6, im: 421, duration: "2 ans" },
          { num: 7, im: 441, duration: "3 ans" },
          { num: 8, im: 457, duration: "3 ans" },
          { num: 9, im: 466, duration: "3 ans" },
          { num: 10, im: 485, duration: "3 ans" },
          { num: 11, im: 509, duration: "4 ans" },
          { num: 12, im: 539, duration: "—" }
        ]
      },
      {
        name: "Technicien Grade 3 (Classe exceptionnelle - B3)",
        category: "B",
        echelons: [
          { num: 1, im: 397, duration: "1 an" },
          { num: 2, im: 409, duration: "2 ans" },
          { num: 3, im: 424, duration: "2 ans" },
          { num: 4, im: 446, duration: "2 ans" },
          { num: 5, im: 470, duration: "2 ans" },
          { num: 6, im: 489, duration: "3 ans" },
          { num: 7, im: 513, duration: "3 ans" },
          { num: 8, im: 539, duration: "3 ans" },
          { num: 9, im: 556, duration: "3 ans" },
          { num: 10, im: 574, duration: "3 ans" },
          { num: 11, im: 592, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "merm_a",
    name: "Manipulateur Radio (Catégorie A)",
    description: "Manipulateurs d'électroradiologie médicale reclassés en catégorie A (Ségur).",
    grades: [
      {
        name: "MERM Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "MERM Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "tlm_a",
    name: "Technicien de Laboratoire (Catégorie A)",
    description: "Techniciens de laboratoire médical reclassés en catégorie A (Ségur).",
    grades: [
      {
        name: "TLM Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "TLM Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "pph_a",
    name: "Préparateur en Pharmacie Hospitalière (Catégorie A)",
    description: "Préparateurs en pharmacie hospitalière reclassés en catégorie A (Ségur).",
    grades: [
      {
        name: "PPH Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "PPH Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "kine_a",
    name: "Kinésithérapeute (Catégorie A)",
    description: "Masseurs-kinésithérapeutes de la FPH (catégorie A revalorisée).",
    grades: [
      {
        name: "Kinésithérapeute Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 427, duration: "1 an ½" },
          { num: 2, im: 450, duration: "2 ans" },
          { num: 3, im: 478, duration: "2 ans" },
          { num: 4, im: 506, duration: "2 ans" },
          { num: 5, im: 534, duration: "2 ans" },
          { num: 6, im: 563, duration: "2 ans ½" },
          { num: 7, im: 593, duration: "3 ans" },
          { num: 8, im: 624, duration: "3 ans" },
          { num: 9, im: 656, duration: "4 ans" },
          { num: 10, im: 690, duration: "4 ans" },
          { num: 11, im: 727, duration: "—" }
        ]
      },
      {
        name: "Kinésithérapeute Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: "1 provisoire", im: 471, duration: "1 an" },
          { num: "2 provisoire", im: 495, duration: "2 ans" },
          { num: 1, im: 520, duration: "2 ans" },
          { num: 2, im: 558, duration: "2 ans" },
          { num: 3, im: 582, duration: "2 ans" },
          { num: 4, im: 615, duration: "2 ans ½" },
          { num: 5, im: 648, duration: "3 ans" },
          { num: 6, im: 681, duration: "3 ans" },
          { num: 7, im: 714, duration: "4 ans" },
          { num: 8, im: 743, duration: "4 ans" },
          { num: 9, im: 769, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "ergotherapeute_a",
    name: "Ergothérapeute (Catégorie A)",
    description: "Ergothérapeutes de la FPH (catégorie A revalorisée).",
    grades: [
      {
        name: "Ergothérapeute Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "Ergothérapeute Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "psychomotricien_a",
    name: "Psychomotricien (Catégorie A)",
    description: "Psychomotriciens de la FPH (catégorie A revalorisée).",
    grades: [
      {
        name: "Psychomotricien Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "Psychomotricien Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "orthoptiste_a",
    name: "Orthoptiste (Catégorie A)",
    description: "Orthoptistes de la FPH (catégorie A revalorisée).",
    grades: [
      {
        name: "Orthoptiste Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "Orthoptiste Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "pedicure_podologue_a",
    name: "Pédicure-Podologue (Catégorie A)",
    description: "Pédicures-podologues de la FPH (catégorie A revalorisée).",
    grades: [
      {
        name: "Pédicure-Podologue Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 395, duration: "1 an" },
          { num: 2, im: 424, duration: "1 an ½" },
          { num: 3, im: 447, duration: "2 ans" },
          { num: 4, im: 468, duration: "2 ans" },
          { num: 5, im: 491, duration: "2 ans ½" },
          { num: 6, im: 518, duration: "3 ans" },
          { num: 7, im: 550, duration: "3 ans" },
          { num: 8, im: 580, duration: "3 ans" },
          { num: 9, im: 610, duration: "4 ans" },
          { num: 10, im: 645, duration: "4 ans" },
          { num: 11, im: 678, duration: "—" }
        ]
      },
      {
        name: "Pédicure-Podologue Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: 1, im: 450, duration: "2 ans" },
          { num: 2, im: 478, duration: "2 ans" },
          { num: 3, im: 506, duration: "2 ans" },
          { num: 4, im: 534, duration: "2 ans" },
          { num: 5, im: 563, duration: "2 ans ½" },
          { num: 6, im: 593, duration: "3 ans" },
          { num: 7, im: 624, duration: "3 ans" },
          { num: 8, im: 656, duration: "4 ans" },
          { num: 9, im: 690, duration: "4 ans" },
          { num: 10, im: 727, duration: "—" }
        ]
      }
    ]
  },
  {
    id: "orthophoniste_a",
    name: "Orthophoniste (Catégorie A)",
    description: "Orthophonistes de la FPH (catégorie A revalorisée).",
    grades: [
      {
        name: "Orthophoniste Grade 1 (Classe normale)",
        category: "A",
        echelons: [
          { num: 1, im: 427, duration: "1 an ½" },
          { num: 2, im: 450, duration: "2 ans" },
          { num: 3, im: 478, duration: "2 ans" },
          { num: 4, im: 506, duration: "2 ans" },
          { num: 5, im: 534, duration: "2 ans" },
          { num: 6, im: 563, duration: "2 ans ½" },
          { num: 7, im: 593, duration: "3 ans" },
          { num: 8, im: 624, duration: "3 ans" },
          { num: 9, im: 656, duration: "4 ans" },
          { num: 10, im: 690, duration: "4 ans" },
          { num: 11, im: 727, duration: "—" }
        ]
      },
      {
        name: "Orthophoniste Grade 2 (Classe supérieure)",
        category: "A",
        echelons: [
          { num: "1 provisoire", im: 471, duration: "1 an" },
          { num: "2 provisoire", im: 495, duration: "2 ans" },
          { num: 1, im: 520, duration: "2 ans" },
          { num: 2, im: 558, duration: "2 ans" },
          { num: 3, im: 582, duration: "2 ans" },
          { num: 4, im: 615, duration: "2 ans ½" },
          { num: 5, im: 648, duration: "3 ans" },
          { num: 6, im: 681, duration: "3 ans" },
          { num: 7, im: 714, duration: "4 ans" },
          { num: 8, im: 743, duration: "4 ans" },
          { num: 9, im: 769, duration: "—" }
        ]
      }
    ]
  }
];

const SalairesFPH: React.FC<SalairesFPHProps> = ({ state }) => {
  const navigate = useNavigate();
  const [selectedProfId, setSelectedProfId] = useState<string>(PROFESSIONS_DATA[0].id);
  const [selectedGradeIdx, setSelectedGradeIdx] = useState<number>(0);
  const [customIm, setCustomIm] = useState<string>('');
  const [showImTester, setShowImTester] = useState<boolean>(false);
  const [showCalculator, setShowCalculator] = useState<boolean>(false);
  const [show2011Comparison, setShow2011Comparison] = useState<boolean>(true);
  const [manualHistId, setManualHistId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);

  // Flatten all grades with their profession context for searching
  const allGrades = React.useMemo(() => {
    const list: { profId: string; profName: string; gradeName: string; gradeIdx: number; category: string }[] = [];
    PROFESSIONS_DATA.forEach(prof => {
      prof.grades.forEach((grade, idx) => {
        list.push({
          profId: prof.id,
          profName: prof.name,
          gradeName: grade.name,
          gradeIdx: idx,
          category: grade.category
        });
      });
    });
    return list;
  }, []);

  const filteredGrades = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return allGrades.filter(g => 
      g.gradeName.toLowerCase().includes(query) || 
      g.profName.toLowerCase().includes(query)
    ).slice(0, 8);
  }, [searchQuery, allGrades]);

  // Automatically reset manual historical selection when selection changes
  useEffect(() => {
    setManualHistId('');
  }, [selectedProfId, selectedGradeIdx]);

  const selectedProf = PROFESSIONS_DATA.find(p => p.id === selectedProfId) || PROFESSIONS_DATA[0];
  
  // Safely fallback grade selection when profession changes
  const activeGradeIdx = selectedGradeIdx >= selectedProf.grades.length ? 0 : selectedGradeIdx;
  const selectedGrade = selectedProf.grades[activeGradeIdx] || selectedProf.grades[0];

  const autoHistId = getBestHistoricalGridId(selectedProfId, selectedGrade?.name || '', selectedGrade?.category || '');
  const activeHistId = manualHistId || autoHistId;
  const selectedHistoricalGrid = HISTORICAL_2011_DATA.find(h => h.id === activeHistId);

  const handleProfChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProfId(e.target.value);
    setSelectedGradeIdx(0); // Reset grade selection when profession changes
  };

  // Custom index calculations
  const parsedCustomIm = parseInt(customIm, 10);
  const customRatio = !isNaN(parsedCustomIm) ? (parsedCustomIm / SMIC_IM) : null;
  const customSalary = !isNaN(parsedCustomIm) ? (parsedCustomIm * POINT_VALEUR) : null;
  const isCustomUnderSmic = !isNaN(parsedCustomIm) && parsedCustomIm < SMIC_IM;
  const customIndemnity = isCustomUnderSmic ? getIndemnity2026(parsedCustomIm) : 0;

  // Inflation calculations since 2010
  const POINT_VALEUR_INFLATION = 6.05; // si le point d'indice avait suivi l'inflation INSEE depuis 2010
  const customSalaryInflation = !isNaN(parsedCustomIm) ? (parsedCustomIm * POINT_VALEUR_INFLATION) : null;
  const customLoss = (customSalaryInflation !== null && customSalary !== null) ? (customSalaryInflation - customSalary) : null;

  return (
    <div className="space-y-6 animate-fadeIn pb-10 pt-2">
      {/* Sticky Header */}
      <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-md p-6 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex items-center justify-between print:hidden -mx-4 px-8 mb-4">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-widest text-center flex-1 px-4 italic leading-tight">Grilles de Salaires FPH 2026</h2>
        <div className="w-10"></div>
      </div>

            {/* Interactive Custom IM Tester (Collapsible) */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <button
          onClick={() => setShowImTester(!showImTester)}
          className="w-full flex items-center justify-between font-black text-xs uppercase tracking-widest text-gray-800 focus:outline-none"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
              <i className="fa-solid fa-calculator"></i>
            </div>
            <span>TESTE TON INDICE MAJORÉ (IM)</span>
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 text-gray-400 transition-transform duration-300 ${showImTester ? 'rotate-180' : ''}`}>
            <i className="fa-solid fa-chevron-down"></i>
          </div>
        </button>
        {showImTester && (
        <div className="space-y-4 pt-4 mt-4 border-t border-gray-50 animate-fadeIn">
          <p className="text-[11px] text-gray-500 leading-relaxed font-semibold">
            Renseigne l'<strong>Indice Majoré</strong> inscrit sur ta fiche de paie (ne pas confondre avec l'Indice Brut) pour voir ton rapport direct au SMIC, ton salaire indiciaire brut actuel, et le montant qu'il devrait être si la valeur du point d'indice avait suivi l'indice Insee de l'inflation depuis 2010 :
          </p>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Saisir ton Indice Majoré (IM)</label>
            <input
              type="number"
              value={customIm}
              onChange={(e) => setCustomIm(e.target.value)}
              placeholder="Ex: 390"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
            />
          </div>
          {customRatio !== null && customSalary !== null && customSalaryInflation !== null && customLoss !== null && (
            <div className="space-y-4">
              <div className={`p-5 rounded-3xl border ${isCustomUnderSmic ? 'bg-red-50 border-red-100 text-red-900' : 'bg-emerald-50 border-emerald-100 text-emerald-900'} space-y-3`}>
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider">Indice {parsedCustomIm}</span>
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${isCustomUnderSmic ? 'bg-red-200 text-red-800' : 'bg-emerald-200 text-emerald-800'}`}>
                    {isCustomUnderSmic ? 'Impacté SMIC' : 'Au dessus du SMIC'}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] block uppercase font-bold text-gray-500">Salaire Brut Réel Actuel</span>
                    <span className="text-lg font-black">{customSalary.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
                  </div>
                  <div>
                    <span className="text-[9px] block uppercase font-bold text-gray-500">Rapport au SMIC</span>
                    <span className="text-lg font-black">{customRatio.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SMIC</span>
                  </div>
                </div>
                {isCustomUnderSmic && (
                  <div className="pt-2 border-t border-red-200 text-[10px] font-bold text-red-700 leading-relaxed space-y-1">
                    <p>
                      ⚠️ Ton indice brut de base est inférieur à {SMIC_IM}. L'établissement doit te verser une <strong>indemnité différentielle de {customIndemnity.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</strong> pour atteindre légalement le niveau minimum de traitement.
                    </p>
                    <p className="text-[#E30613] font-black uppercase text-[9px] tracking-wider mt-1 flex items-center gap-1">
                      <i className="fa-solid fa-triangle-exclamation"></i> Attention : cette indemnité compensatrice SMIC ne compte pas pour la retraite (aucune cotisation n'y est associée) !
                    </p>
                  </div>
                )}
              </div>

              {/* Simulation avec inflation depuis 2010 */}
              <div className="p-5 rounded-3xl border border-red-200 bg-red-50/40 text-red-950 space-y-3">
                <div className="flex justify-between items-center border-b border-red-100 pb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-red-800 flex items-center gap-1.5">
                    <i className="fa-solid fa-chart-line"></i> Traitement indexé inflation depuis 2010
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-red-100 text-red-800 rounded-full">
                    Si indexation INSEE
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] block uppercase font-bold text-red-700">Salaire revalorisé</span>
                    <span className="text-lg font-black text-red-950">{customSalaryInflation.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
                  </div>
                  <div>
                    <span className="text-[9px] block uppercase font-bold text-red-700">Valeur du point</span>
                    <span className="text-lg font-black text-red-950">6,05 € <span className="text-[10px] font-medium text-red-600">(au lieu de 4,92 €)</span></span>
                  </div>
                </div>
                <div className="pt-3 border-t border-red-100 flex flex-col gap-1">
                  <div className="text-[10px] font-black text-[#E30613] uppercase tracking-wide flex items-center gap-1.5">
                    <i className="fa-solid fa-triangle-exclamation"></i> Perte de salaire mensuelle :
                  </div>
                  <div className="text-xl font-black text-[#E30613]">
                    - {customLoss.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € / mois
                  </div>
                  <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
                    Soit une perte de <strong>18,6% de ton pouvoir d'achat</strong> mensuel brut liée au gel et au sous-indexage de la valeur du point d'indice par les gouvernements successifs depuis 2010 !
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        )}
      </div>
      {/* Selector Area (Dropdown and Grade tabs) */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-user-doctor"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">1. Choix de la Profession</h3>
        </div>

        {/* Search Bar for Grades */}
        <div className="relative space-y-1">
          <label htmlFor="grade-search" className="text-[10px] font-black uppercase text-gray-400 tracking-wider flex items-center justify-between">
            <span>Rechercher directement un grade</span>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-[9px] text-[#E30613] hover:underline font-bold"
              >
                Effacer
              </button>
            )}
          </label>
          <div className="relative">
            <input
              id="grade-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)} // delay to allow item click
              placeholder="Ex: Auxiliaire de Puériculture, Aide-soignant, Infirmier, TSH..."
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-10 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <i className="fa-solid fa-magnifying-glass text-xs"></i>
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <i className="fa-solid fa-circle-xmark text-xs"></i>
              </button>
            )}
          </div>

          {/* Floating matched list */}
          {isSearchFocused && searchQuery.trim() && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-100 rounded-2xl shadow-lg z-50 overflow-hidden max-h-60 overflow-y-auto">
              {filteredGrades.length > 0 ? (
                <div className="divide-y divide-gray-50">
                  {filteredGrades.map((g) => (
                    <button
                      key={`${g.profId}-${g.gradeIdx}`}
                      type="button"
                      onMouseDown={() => {
                        setSelectedProfId(g.profId);
                        setSelectedGradeIdx(g.gradeIdx);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-3 hover:bg-red-50/50 transition-colors flex flex-col gap-0.5"
                    >
                      <span className="text-[11px] font-black text-gray-800 leading-tight">
                        {g.gradeName} <span className="text-[9px] text-[#E30613] bg-red-50 px-1.5 py-0.5 rounded ml-1 font-bold">Cat. {g.category}</span>
                      </span>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">
                        {g.profName}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-400 text-[10px] font-bold uppercase tracking-wider">
                  Aucun grade correspondant
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Métier ou corps d'emploi</label>
          <select 
            value={selectedProfId} 
            onChange={handleProfChange} 
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
          >
            {PROFESSIONS_DATA.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <p className="text-[10px] text-gray-400 font-semibold italic">
          {selectedProf.description}
        </p>

        {/* Grade sub-navigation (Tabs) */}
        {selectedProf.grades.length > 1 && (
          <div className="pt-2">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-2">Grade ou Avancement</label>
            <div className="flex flex-col gap-2">
              {selectedProf.grades.map((g, idx) => (
                <button
                  key={g.name}
                  onClick={() => setSelectedGradeIdx(idx)}
                  className={`py-3 px-4 rounded-2xl font-black text-[10px] uppercase tracking-wider text-left transition-all ${
                    idx === activeGradeIdx 
                      ? 'bg-red-50 text-[#E30613] border border-red-100' 
                      : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100'
                  }`}
                >
                  <i className="fa-solid fa-angles-right mr-2"></i> {g.name} (Cat. {g.category})
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Salary Grid Table */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4 overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
              <i className="fa-solid fa-list-ol"></i>
            </div>
            <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">2. Grilles indiciaires</h3>
          </div>
          <span className="text-[9px] font-black px-2 py-1 bg-gray-100 text-gray-500 rounded-full uppercase">
            Cat. {selectedGrade?.category}
          </span>
        </div>

        <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
          Les salaires impactés par l’effet SMIC (indices majorés inférieurs à <span className="font-bold text-[#E30613]">{SMIC_IM}</span>) sont identifiés en <span className="text-[#E30613] font-bold underline">rouge</span> sur les grilles. L'administration y ajoute une indemnité différentielle pour combler le manque à gagner, masquant le tassement de nos grilles de rémunérations ! <span className="text-amber-600 font-black block mt-1"><i className="fa-solid fa-circle-exclamation mr-1 animate-pulse"></i> Vigilance : cette indemnité compensatrice SMIC ne compte pas pour le calcul de la retraite car aucune cotisation n'y est associée !</span>
        </p>

        {selectedHistoricalGrid && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-red-50/50 rounded-2xl border border-red-100/60">
            <div className="flex items-start gap-2.5">
              <input
                id="toggle-2011"
                type="checkbox"
                checked={show2011Comparison}
                onChange={(e) => setShow2011Comparison(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 rounded border-gray-300 text-[#E30613] focus:ring-[#E30613] cursor-pointer"
              />
              <label htmlFor="toggle-2011" className="text-[10px] font-bold text-gray-700 cursor-pointer select-none">
                Comparer avec la grille historique de 2011 (Ratio SMIC de l'époque)
              </label>
            </div>
            {show2011Comparison && (
              <div className="text-[9px] text-gray-400 font-bold sm:text-right">
                Comparé à : <span className="text-[#E30613]">{selectedHistoricalGrid.name.replace(/^\d+\.\s*/, '')}</span>
              </div>
            )}
          </div>
        )}

        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-left border-collapse border border-gray-100 min-w-0">
            <thead>
              <tr className="bg-gray-50 text-[9px] font-black uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="py-1.5 px-1 text-center w-10">Éch.</th>
                <th className="py-1.5 px-1">Durée</th>
                <th className="py-1.5 px-1 text-center w-12">IM</th>
                <th className="py-1.5 px-1 text-right pr-2">Brut mensuel</th>
                <th className="py-1.5 px-1 text-center w-20">Ratio SMIC</th>
                {show2011Comparison && selectedHistoricalGrid && (
                  <th className="py-1.5 px-1 text-center w-20 text-[#E30613] bg-gray-50/50">Ratio 2011</th>
                )}
              </tr>
            </thead>
            <tbody>
              {selectedGrade?.echelons.map(e => {
                const isUnderSmic = e.im < SMIC_IM;
                const ratioToSmic = e.im / SMIC_IM;
                const baseSalary = e.im * POINT_VALEUR;
                const indemnity = getIndemnity2026(e.im);
                const histEchelon = selectedHistoricalGrid?.echelons.find(he => String(he.num).trim() === String(e.num).trim());

                return (
                  <tr 
                    key={e.num} 
                    className={`border-b border-gray-50 text-[10px] transition-colors ${
                      isUnderSmic 
                        ? 'bg-red-50/70 hover:bg-red-100/60' 
                        : 'hover:bg-gray-50/50'
                    }`}
                  >
                    <td className="py-1.5 px-1 text-center font-black text-gray-700">
                      {e.num}
                    </td>
                    <td className="py-1.5 px-1 text-gray-500 font-bold">
                      {e.duration}
                    </td>
                    <td className="py-1.5 px-1 text-center font-black">
                      <span className={`px-1 py-0.5 rounded text-[10px] ${isUnderSmic ? 'text-[#E30613] bg-red-50 font-black' : 'text-gray-700'}`}>
                        {e.im}
                      </span>
                    </td>
                    <td className="py-1.5 px-1 text-right pr-2 font-bold text-gray-800">
                      <div>{baseSalary.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</div>
                      {isUnderSmic && (
                        <div className="text-[8px] text-[#E30613] font-bold mt-0.5 leading-none">
                          (+{indemnity.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € ind)
                        </div>
                      )}
                    </td>
                    <td className="py-1.5 px-1 text-center font-black">
                      <span className={`inline-block px-1.5 py-0.5 rounded-full text-[8px] uppercase font-black tracking-wider ${
                        isUnderSmic 
                          ? 'bg-red-100 text-red-800 border border-red-200' 
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}>
                        {ratioToSmic.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                    {show2011Comparison && selectedHistoricalGrid && (
                      <td className="py-1.5 px-1 text-center font-black bg-gray-50/20">
                        {histEchelon ? (
                          <span className="inline-block px-1.5 py-0.5 rounded-full text-[8px] uppercase font-black tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
                            {histEchelon.ratio.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2011 Reference Grid Card */}
      {show2011Comparison && selectedHistoricalGrid && (
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4 overflow-hidden animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
                <i className="fa-solid fa-clock-rotate-left"></i>
              </div>
              <div>
                <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Grille Historique de Référence (2011)</h3>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">SMIC 2011 : 1 365,85 € brut / Indice de référence 295</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <label htmlFor="grid-select" className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Sélection :</label>
              <select
                id="grid-select"
                value={activeHistId}
                onChange={(e) => setManualHistId(e.target.value)}
                className="text-[10px] font-bold bg-gray-50 border border-gray-200 rounded-lg py-1 px-2 text-gray-700 focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                {HISTORICAL_2011_DATA.map(hg => (
                  <option key={hg.id} value={hg.id}>
                    {hg.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
            Visualisez la grille de <span className="font-bold text-gray-700">{selectedHistoricalGrid.name.replace(/^\d+\.\s*/, '')}</span> en 2011 pour comparer le tassement historique de notre pouvoir d'achat. À l'époque, aucun échelon ne subissait l'effet SMIC !
          </p>

          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-left border-collapse border border-gray-100 min-w-0">
              <thead>
                <tr className="bg-amber-50/40 text-[9px] font-black uppercase tracking-wider text-amber-800 border-b border-gray-100">
                  <th className="py-1.5 px-1 text-center w-10">Éch.</th>
                  <th className="py-1.5 px-1">Durée 2011</th>
                  <th className="py-1.5 px-1 text-center w-12">IM 2011</th>
                  <th className="py-1.5 px-1 text-right pr-2">Brut (2011)</th>
                  <th className="py-1.5 px-1 text-center w-20">Ratio SMIC (2011)</th>
                </tr>
              </thead>
              <tbody>
                {selectedHistoricalGrid.echelons.map(he => (
                  <tr key={he.num} className="border-b border-gray-50 text-[10px] hover:bg-amber-50/10 transition-colors">
                    <td className="py-1.5 px-1 text-center font-black text-gray-700">
                      {he.num}
                    </td>
                    <td className="py-1.5 px-1 text-gray-500 font-bold">
                      {he.duration}
                    </td>
                    <td className="py-1.5 px-1 text-center font-black text-gray-700">
                      {he.im}
                    </td>
                    <td className="py-1.5 px-1 text-right pr-2 font-bold text-gray-800">
                      {he.salary.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                    </td>
                    <td className="py-1.5 px-1 text-center font-black">
                      <span className="inline-block px-1.5 py-0.5 rounded-full text-[8px] uppercase font-black tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
                        {he.ratio.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SMIC
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CGT Analysis Card */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-[#E30613]">
            <i className="fa-solid fa-hand-fist"></i>
          </div>
          <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">Le combat de la CGT</h3>
        </div>

        <h4 className="font-black text-sm text-gray-800 uppercase tracking-tight">Halte à la "smicardisation" générale !</h4>
        <p className="text-xs text-gray-600 leading-relaxed font-semibold">
          Aujourd'hui, l'augmentation du SMIC sans revalorisation correspondante de la valeur du point d'indice (4.92 €) a provoqué un tassement catastrophique de nos grilles de salaires. Plusieurs premiers échelons des catégories C, B et même de début de catégorie A se retrouvent historiquement sous le SMIC, obligeant à verser une indemnité différentielle de compensation.
        </p>

        <div className="bg-red-50 p-5 rounded-2xl border border-red-100 space-y-3">
          <h5 className="font-black text-xs text-red-800 uppercase tracking-wider">Les revendications claires de la CGT CH de Béthune :</h5>
          <ul className="list-disc pl-5 text-[11px] text-gray-700 space-y-2 font-semibold leading-relaxed">
            <li>L'augmentation immédiate de la <strong>valeur du point d'indice jusqu'à 6 euros minimum</strong> pour pallier l'inflation historique.</li>
            <li>Le <strong>rehaussement de l'ensemble des grilles indiciaires</strong> pour qu'aucun début de carrière ne commence au niveau du SMIC.</li>
            <li>Une réelle reconnaissance de l'ancienneté, des diplômes et de la pénibilité de nos métiers de santé et du social.</li>
            <li>L'intégration de toutes les primes récurrentes dans le calcul de la retraite. La stagnation de tou.te.s les contractuel.le.s déplus de 6 mois de présence.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SalairesFPH;
