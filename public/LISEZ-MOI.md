# Application CGT CH Béthune/Beuvry

L'application est une seule application web. L'accueil, les informations syndicales, le planning, les compteurs et les outils utilisent la même navigation et les mêmes données d'installation.

## Mettre en ligne

Déposez le contenu du dossier dans le dépôt GitHub utilisé par le site. Le workflow GitHub Actions construit et publie automatiquement l'application après chaque modification de la branche main.

## Modifier les contenus sans coder

Ouvrez admin.html, indiquez le dépôt GitHub et connectez-vous avec un jeton disposant du droit Contents: Read and write.

Les onglets permettent de modifier :

- Contact : coordonnées, adresse, horaires ;
- Accueil : alertes, intitulés de navigation, textes des tuiles et libellés des pages ;
- Actualités : catégories, dates, titres, textes et pièces jointes ;
- Documents : catégories, titres et fichiers ;
- Agenda : réunions, permanences et événements ;
- Application : logo, valeurs de départ, réglages de la prime, modules visibles, horaires proposés et résultats électoraux.

Les changements sont publiés dans content.json et app-config.json. La page affiche un état d'enregistrement et prévient avant de quitter avec des modifications en attente.

La rubrique Élections professionnelles reste désactivée tant que ses listes locales et ses informations de vote ne sont pas renseignées. Les exemples précédents venaient d'un autre établissement.

## Logo

Le logo actif est icons/logo-cgt-transparent.gif. Son fond blanc extérieur est transparent. Pour le changer, ouvrez Application, choisissez un GIF, PNG, JPG ou WebP, puis Enregistrer.

## Données personnelles et sécurité

Les plannings personnels restent enregistrés sur l'appareil de chaque agent. Le jeton GitHub saisi dans l'administration permet de modifier le dépôt : ne le partagez pas et évitez de le mémoriser sur un appareil partagé. Les fichiers publiés dans un dépôt public sont accessibles publiquement.

Pour revenir sur une modification, utilisez l'historique du dépôt GitHub et restaurez le fichier concerné.
