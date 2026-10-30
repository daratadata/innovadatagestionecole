# InnovaData Gestion École : mise en ligne et installation (PWA)

Ce dossier est une **application web installable (PWA)**. Elle ne contient aucun serveur : toutes les données des écoles restent dans l'appareil de chaque utilisateur (base IndexedDB du navigateur). L'hébergeur ne voit jamais les données.

## Contenu
- `index.html` : l'application
- `manifest.webmanifest` : nom, couleurs, icônes et raccourcis de l'application installée
- `sw.js` : fonctionnement hors connexion et mises à jour
- `xlsx.full.min.js` : bibliothèque Excel (import/export, fonctionne hors connexion)
- `icons/` : icônes (192, 512, maskable, iPhone)

## 1. Tester sur votre ordinateur
Dans ce dossier, ouvrir un terminal et lancer : `python -m http.server 8080`, puis ouvrir `http://localhost:8080` dans Chrome. (Le mode hors connexion ne fonctionne qu'en `localhost` ou en HTTPS, pas en ouvrant le fichier directement.)

## 2. Mettre en ligne (HTTPS gratuit)
Choisir **une** option, puis envoyer **tout le contenu** du dossier, sans changer la structure :
- **Netlify Drop** (le plus simple) : glisser-déposer le dossier sur app.netlify.com/drop.
- **Cloudflare Pages** ou **GitHub Pages** : créer un projet, envoyer les fichiers. L'adresse peut être dans un sous-dossier : les chemins de l'application sont relatifs.
- Un **nom de domaine à vous** (ex. gestion.innovadata.ci) est recommandé : adresse stable, nécessaire pour Google Play.

## 3. Vérifier
1. Ouvrir l'adresse dans Chrome : une icône d'installation apparaît dans la barre d'adresse (ordinateur) ou « Installer l'application » dans le menu (Android).
2. Installer, puis couper internet : l'application doit s'ouvrir et fonctionner.
3. Chrome > Outils de développement > Lighthouse : audit « Progressive Web App ».

## 4. Publier une mise à jour
1. Remplacer `index.html` (et les autres fichiers modifiés) sur l'hébergeur.
2. **Changer la valeur `VERSION` dans `sw.js`** (ex. `idep-2026-11-v2`). Sans ce changement, les clients ne reçoivent pas la nouvelle version.
3. À la prochaine ouverture, les clients voient « Une nouvelle version est disponible » et touchent « Mettre à jour ». Leurs données sont conservées.

## 5. Écoles pilotes déjà équipées de l'ancien fichier HTML
L'ancien fichier (ouvert depuis le téléphone ou l'ordinateur) et la nouvelle adresse web **ne partagent pas leurs données**. Pour chaque école :
1. Dans l'ancienne version : Paramètres > Données > **Sauvegarder (JSON)**.
2. Ouvrir la nouvelle adresse, activer la licence (même nom, même code).
3. Paramètres > Données > **Restaurer**, choisir le fichier. Les données sont mises à niveau automatiquement.

## 6. Boutiques d'applications (optionnel)
Outil conseillé : **pwabuilder.com** (saisir l'adresse de l'application, choisir la plateforme).
- **Windows / Microsoft Store** : paquet MSIX généré par PWABuilder. Inscription individuelle gratuite (identité vérifiée).
- **Android / Google Play** : application « TWA » générée par PWABuilder ou Bubblewrap. Compte développeur : 25 $ une seule fois. Un compte personnel récent doit faire un test fermé (12 testeurs pendant 14 jours) ; un compte d'organisation en est dispensé. Il faut aussi publier le fichier `.well-known/assetlinks.json` fourni par l'outil sur votre domaine. **À vérifier avant : la politique de paiement de Google Play** (vos licences sont vendues hors boutique).
- Les boutiques demandent des **captures d'écran** : prenez-les avec des données fictives.
- Sans boutique : l'installation depuis le navigateur est gratuite et immédiate.

## 7. Points d'attention
- **Licences** : la vérification des codes se fait dans l'application et la clé secrète est dans le code. Cela empêche le partage occasionnel, pas un développeur déterminé. Gardez `GENERATEUR_CODES_PRIVE.html` strictement privé. Un contrôle côté serveur serait la prochaine étape si nécessaire.
- **Sauvegardes** : les données n'existent que sur l'appareil. Recommandez une sauvegarde JSON chaque semaine. Sur iPhone, installer l'application sur l'écran d'accueil et sauvegarder régulièrement.
- **Deux onglets ouverts en même temps** : la dernière modification enregistrée l'emporte. Utiliser un seul onglet.
