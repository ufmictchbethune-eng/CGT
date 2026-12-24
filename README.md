# CGT CH Béthune/Beuvry

Source complète de l'application web unifiée.

## Guide de travail

Ouvrez **guide.html** après publication pour suivre les étapes d’installation et de mise à jour. Depuis l’accueil, choisissez **Administration → Ouvrir un brouillon sur cet appareil** pour essayer les modifications sans les publier.

Les onglets **Textes**, **Présentation**, **Médiathèque** et **Tous les réglages** complètent les formulaires existants. La recherche des textes permet de retrouver une phrase dans les pages. La médiathèque accepte tous les formats de fichiers jusqu’à 90 Mo par fichier, ainsi que les liens externes. Le bouton **Aperçu** affiche le brouillon local. Pour publier, connectez l’administration au dépôt GitHub puis chargez le brouillon local et choisissez **Publier**.

Les textes affichés et les champs de configuration sont modifiables dans l’administration. Une nouvelle fonction ou une modification de la logique des calculs nécessite une modification du code. Les formats que le navigateur ne sait pas afficher restent disponibles sous forme de fichiers joints.

Le workflow génère et vérifie le catalogue de textes, vérifie les types, construit l’application puis publie GitHub Pages. Il conserve également une archive web dans les fichiers de l’exécution GitHub Actions.

## Publier sur GitHub Pages

1. Ajoutez le contenu de ce dossier à la racine du dépôt, y compris le dossier `.github` et le fichier `package-lock.json`.
2. Dans GitHub, ouvrez **Settings → Pages → Build and deployment**, puis choisissez **GitHub Actions** comme source.
3. Le workflow **Publier l'application** construit et publie le site lors d’un envoi sur `main`. Il peut aussi être lancé depuis **Actions**. Si votre branche principale porte un autre nom, adaptez la branche dans `.github/workflows/deploy.yml`.
4. L’adresse publiée apparaît dans le résultat du workflow et dans **Settings → Pages**.

La compilation utilise Node.js 24 et `npm ci`, puis `npm run build`. Les fichiers publiables se trouvent dans `dist/`. Pour essayer localement, exécutez `npm ci`, puis `npm run dev` et ouvrez l’adresse affichée.

## Utiliser et installer l’application

L’application fonctionne dans un navigateur sur iPhone, iPad, Android, Windows, Mac et Linux. Après publication, ouvrez `installer.html` pour afficher les étapes propres à votre appareil. Sur les navigateurs compatibles, vous pouvez l’ajouter à l’écran d’accueil ou au bureau. La première ouverture nécessite une connexion. Certaines fonctions et les fichiers qui n’ont pas encore été ouverts peuvent nécessiter Internet.

Il s’agit d’une application web installable. Des applications natives distribuées par les boutiques demandent une préparation et une publication propres à chaque plateforme.

## Utilisation quotidienne

Après publication sur GitHub Pages, ouvrez la page admin.html pour mettre à jour le site. Les contenus sont stockés dans public/content.json et les réglages partagés dans public/app-config.json; la page d'administration enregistre ces fichiers directement dans le dépôt GitHub.

Dans **Actualités** ou **Documents**, ajoutez une fiche, puis choisissez **Ajouter des fichiers** ou **Ajouter un lien**. Plusieurs pièces jointes de tout format peuvent être associées à une fiche. La taille maximale d’un fichier envoyé depuis cette page est de 20 Mo. Modifiez le nom affiché ou le lien dans les champs, retirez les pièces jointes inutiles, puis cliquez sur **Enregistrer**. Les modifications apparaissent après la publication automatique du dépôt. Retirer une pièce jointe d’une fiche ne supprime pas le fichier déjà envoyé du dépôt.

## Organisation

- App.tsx et components/ contiennent l'application React complète : accueil, site syndical, planning, compteurs et outils.
- public/ contient les pages accessibles, les données modifiables, les images et le manifeste.
- public/admin.html réunit tous les écrans d'édition sur une seule page.
- .github/workflows/deploy.yml publie uniquement cette application à la racine du site.

Le dossier séparé de l'ancien Planning+ et ses pages intégrées dans une iframe ne sont plus utilisés.
