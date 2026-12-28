# Guide de Déploiement — Maroc VirtualLab 3D

L'application est une SPA statique 100 % autonome (React + TypeScript + Vite + Three.js, **zéro backend requis**, **zéro clé API obligatoire**, compatible **hors-ligne** sur réseau local scolaire marocain).

## 1. Vérifier les tests et compiler le bundle de production
```powershell
npm test
npm run build
```
Le dossier `dist/` généré contient tout le site statique prêt à être hébergé.

## 2. Déployer en 1 clic sur Vercel / Netlify / Cloudflare Pages
- **Build command** : `npm run build`
- **Output directory** : `dist`
- **Node version** : `20.x`

## 3. Importer dans Google AI Studio (Apps / Build)
1. Ouvrir **Google AI Studio → Build** (`https://aistudio.google.com/apps`).
2. Importer le projet (via GitHub ou ZIP du dossier `maroc-virtuallab` sans `node_modules/` ni `dist/`).
3. AI Studio détecte automatiquement `package.json` (`vite`, `react`, `three`, `tailwindcss`) et sert l'application en direct avec lien public partageable.

## 4. Utilisation 100 % hors-ligne dans un lycée / collège marocain
Sur un PC enseignant relié au vidéoprojecteur (DataShow), sans connexion Internet :
```powershell
npm run preview -- --host
```
Tous les élèves connectés au Wi-Fi local de la salle peuvent ouvrir l'adresse affichée sur leurs smartphones/tablettes/PC.
