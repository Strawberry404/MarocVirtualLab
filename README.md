# Maroc VirtualLab 3D — المختبر الافتراضي المغربي ثلاثي الأبعاد

[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](LICENSE)
[![Labs 3D](https://img.shields.io/badge/Labs%203D-144%20Simulations-2563eb.svg)](#fonctionnalités-clés)
[![Cours Officiels](https://img.shields.io/badge/Cours%20Officiels-165%2F165%20(100%25)-059669.svg)](#fonctionnalités-clés)
[![React 18](https://img.shields.io/badge/React-18-61dafb.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL%20%2F%20GLSL-000000.svg?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![KaTeX](https://img.shields.io/badge/KaTeX-Formules%20SI-0ea5e9.svg)](https://katex.org/)
[![PWA Offline](https://img.shields.io/badge/PWA-100%25%20Hors--Ligne-8b5cf6.svg)](#pwa-hors-ligne--écoles-publiques)

---

## Présentation bilingue (FR / العربية)

**Français :**
**Maroc VirtualLab 3D v1.0** est un laboratoire virtuel 3D **open source** conçu pour les élèves et enseignants marocains, strictement aligné sur le **programme officiel du Ministère de l'Éducation Nationale (MEN)** en **Physique-Chimie (`الفيزياء والكيمياء`)** et **Éveil Scientifique (`النشاط العلمي`)**, de la **1ère année primaire (`1AP`)** à la **2ème année Baccalauréat (`2BAC` — BIOF, Tronc Commun, Sc. Ex, PC, SVT, SM)**.

Entièrement **bilingue Français / Arabe (RTL)** et installable en **PWA 100 % hors-ligne**, il offre **144 Labs 3D interactifs** (**288 expériences** en *Mode Labo* + *Application Réelle*) ainsi que **165 / 165 cours officiels** — soit **100 % du programme officiel marocain** sur l'ensemble des 12 niveaux (`1AP` → `2BAC`) — pour démocratiser l'expérimentation scientifique dans toutes les écoles publiques du Maroc, sans backend ni connexion internet requise.

<div dir="rtl">

**العربية :**
**المختبر الافتراضي المغربي ثلاثي الأبعاد (الإصدار v1.0)** هو مختبر علمي رقمي **مفتوح المصدر**، مطابق بشكل كامل **للمنهاج المغربي الرسمي** لمادتي **الفيزياء والكيمياء** و**النشاط العلمي**، من **السنة الأولى ابتدائي (`1AP`)** إلى **السنة الثانية بكالوريا (`2BAC` — مسلك دولي BIOF وجميع الشعب العلمية)**.

يوفر التطبيق **144 مختبراً ثلاثي الأبعاد** (**288 تجربة تفاعلية** تجمع بين *وضع المختبر* و*التطبيق الواقعي*) و**165 / 165 درساً رسمياً** (تغطية **100% للمنهاج المغربي الرسمي** من `1AP` إلى `2BAC`)، مع دعم كامل للغتين **العربية (RTL) والفرنسية** وإمكانية الاشتغال **بدون إنترنت (PWA Offline)** في جميع المؤسسات التعليمية العمومية المغربية.

</div>

---

## Chiffres clés (v1.0)

| Pilier | Détail |
| :--- | :--- |
| **144 Labs 3D** | **288 expériences complètes** : chaque TP dispose d'un **Mode Labo** (manipulation libre SI + courbes temps réel) et d'une **Application Réelle** (défis contextualisés au Maroc). |
| **165 / 165 cours officiels (100 %)** | Couverture intégrale (**100 %**) du cursus marocain **`1AP` → `2BAC` BIOF** sur les 12 niveaux (Primaire `1AP`–`6AP`, Collège `1AC`–`3AC`, Lycée `TC`, `1BAC`, `2BAC`). |
| **Rendu 3D & Shaders GLSL** | Scènes Three.js / WebGL avec **eau animée en GLSL (`GLSL Water`)**, **lasers volumétriques (`Volumetric Lasers`)**, verrerie réaliste, bancs optiques, électriques et mécaniques. |
| **Formules scientifiques KaTeX** | Typographie mathématique rigoureuse (`KaTeX`) pour les lois physiques, équations chimiques, unités SI et corrigés bilingues. |
| **Mode Examen Chronométré `/ 20`** | Évaluations minutées notées sur **`20`**, avec barème officiel, suivi des scores et explications détaillées. |
| **Espace Professeur** | **Mode Projection (DataShow)**, **masquer/révéler les résultats**, **lien TP partageable**, plan de séance minuté et **fiche TP imprimable / PDF**. |
| **PWA Hors-Ligne** | Zéro backend, zéro clé API, Service Worker (`sw.js`) & manifeste installable pour les salles informatiques et écoles publiques sans connexion stable. |

---

## Fonctionnalités clés

### 1. 144 Labs 3D Physiques & Chimiques (`288 expériences`)
- **Double mode sur chaque TP** :
  - **Mode Labo (`lab`)** : réglage fin des grandeurs physiques en unités SI, scénarios préconfigurés, appareils de mesure virtuels (multimètre, oscilloscope, pH-mètre, chronomètre, balance, dynamomètre) et tracé de courbes en temps réel.
  - **Application Réelle (`real`)** : mises en situation concrètes ancrées dans le quotidien marocain (satellite Mohammed VI-A, chauffe-eau & prévention CO, huile d'olive, bouillie bordelaise, bijoutier de Fès, thé à la menthe, météo de l'Atlas, énergie solaire, etc.) avec validation automatique des défis.
- **Couverture disciplinaire complète** : Électricité & Électronique (Ohm, RC, RL, RLC, AM), Optique géométrique & ondulatoire (lentilles, prisme, diffraction, ombres), Mécanique & Astronomie (projectiles, pendules, Hooke, Kepler, leviers, énergie), Chimie & Matière (titrage pH-métrique, pile Daniell, cinétique, électrolyse, estérification, combustions, états de la matière), Ondes, Nucléaire, Électromagnétisme et Éveil Scientifique.

### 2. 165 / 165 Cours Officiels (`1AP` → `2BAC` BIOF — `100 % intégral`)
- Fiches structurées selon les orientations pédagogiques officielles du MEN : objectifs, rappels, relations SI, protocoles expérimentaux, observations, interprétations et synthèses bilingues **FR / العربية**.
- Parcours spiralaire couvrant le **Primaire (`1AP`–`6AP`)**, le **Collège (`1AC`–`3AC`)** et le **Lycée (`TC`, `1BAC`, `2BAC`)**.

### 3. Moteur Graphique 3D : GLSL Water & Volumetric Lasers
- **GLSL Water** : shaders personnalisés pour les fluides, surfaces d'eau animées, ondes mécaniques, poussée d'Archimède, éprouvettes et verrerie de chimie.
- **Volumetric Lasers** : faisceaux laser volumétriques, halos lumineux, dispersion spectrale par prisme et figures de diffraction en temps réel.
- **Matériel 3D réaliste** : résistances à code couleur CEI 60062 dynamique, oscilloscopes BNC, bec Bunsen à flamme réglable, montage à reflux, solénoïdes, rails de Laplace et globe terrestre orbital.

### 4. Formules Scientifiques KaTeX & Outils Élève
- **Rendu KaTeX** haute précision pour toutes les expressions mathématiques, équations différentielles, bilans de matière et formules SI.
- **Cahier de Labo interactif** : relevé des mesures en tableau SI et export en 1 clic d'un compte-rendu de TP.
- **Calculatrice scientifique SI** : accès rapide aux constantes physiques officielles ($g$, $c$, $h$, $N_A$, $R$, $F$, $\mu_0$).

### 5. Mode Examen Chronométré `/ 20`
- Entraînement en conditions d'examen avec **chronomètre intégré** et notation automatique sur **`20`**.
- Correction scientifique détaillée formule par formule, progression locale et badges de maîtrise.

### 6. Espace Professeur (`Studio Enseignant`)
- **Mode Projection (DataShow)** : affichage à fort contraste et mesures agrandies, lisible depuis le fond de la classe.
- **Masquer / Révéler les résultats** : cache temporairement les valeurs numériques et courbes pour faire calculer les élèves au tableau avant de révéler la vérification 3D.
- **Lien TP partageable** : partage direct d'un TP préconfiguré (mode, niveau, paramètres) aux élèves en un clic.
- **Fiche TP imprimable / PDF & Export Markdown** : génération instantanée de la fiche élève imprimable en PDF et du corrigé enseignant.

### 7. PWA Hors-Ligne pour les Écoles Publiques Marocaines
- **100 % autonome** : aucune base de données distante, aucun compte obligatoire, aucune clé API requise.
- **Installation PWA** (`public/manifest.json` + `public/sw.js`) : fonctionne sans internet après le premier chargement sur Windows, Linux, Android, iOS et tablettes scolaires.
- **Partage en réseau local (Wi-Fi de classe)** : un seul PC enseignant peut servir toute la classe hors-ligne via `npm run preview -- --host`.

---

## Démarrage rapide (Quick Start)

### Prérequis
- **Node.js** `>= 18` et **npm** `>= 9`

### Installation & Commandes

```bash
# 1. Cloner le dépôt
git clone https://github.com/<votre-organisation>/maroc-virtuallab.git
cd maroc-virtuallab

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement local
npm run dev

# 4. Exécuter la suite de tests automatisés (Vitest)
npm test

# 5. Compiler le bundle de production (TypeScript + Vite)
npm run build
```

### Déploiement & Classe Hors-Ligne
Consultez **[DEPLOY.md](DEPLOY.md)** pour le déploiement en 1 clic sur **Vercel**, **Netlify**, **Cloudflare Pages** ou l'hébergement local sur PC enseignant + DataShow.

---

## Structure du projet

```text
maroc-virtuallab/
├── public/                 # Manifeste PWA, Service Worker (sw.js), icônes
├── src/
│   ├── components/         # Interface élève, Espace Professeur, Mode Examen, KaTeX
│   ├── data/               # 165 cours officiels (1AP–2BAC, 100%), quiz & métadonnées FR/AR
│   ├── labs/               # 144 simulations 3D Three.js + shaders GLSL
│   ├── physics/            # Moteurs physiques & modèles numériques SI
│   ├── types/              # Types TypeScript stricts
│   ├── utils/              # Export PDF/Markdown, partage de liens TP, stockage local
│   └── __tests__/          # Suite de tests Vitest (curriculum, physique SI, bilinguisme)
├── docs/                   # Programme officiel marocain & rapports de conformité
├── CONTRIBUTORS.md         # Liste officielle des contributeurs (FR/AR)
├── DEPLOY.md               # Guide de déploiement & usage hors-ligne
└── LICENSE                 # Licence MIT
```

---

## Contribuer — Guide Open-Source (Enseignants & Développeurs Marocains)

**Maroc VirtualLab 3D** est un bien commun éducatif. Les contributions des **professeurs de Physique-Chimie / Éveil Scientifique**, **inspecteurs pédagogiques**, **étudiants** et **développeurs** sont les bienvenues !

### Pour les enseignants & pédagogues (sans coder)
- **Relire & enrichir les 165 cours** : vérifier la conformité avec les cadres référentiels du MEN et les examens nationaux/régionaux.
- **Améliorer la terminologie bilingue FR / العربية (BIOF)** : signaler toute imprécision linguistique ou notation scientifique à ajuster.
- **Proposer des exercices & sujets d'examen `/ 20`** : soumettre des énoncés contextualisés au Maroc via une *GitHub Issue*.
- **Partager des retours terrain** : indiquer comment les TP se comportent sur DataShow ou sur le matériel informatique des établissements publics.

### Pour les développeurs & designers 3D
1. **Forkez** le dépôt et créez une branche claire (`git checkout -b feat/nouveau-tp` ou `fix/traduction-ar`).
2. **Respectez les standards du projet** :
   - Typage TypeScript strict (`npm run build` sans erreur).
   - Exactitude physique en unités SI et couverture bilingue complète **FR + AR (RTL)** pour chaque nouveau contenu.
   - Ajout ou mise à jour des tests unitaires dans `src/__tests__/`.
3. **Vérifiez localement** avant d'ouvrir une Pull Request :
   ```bash
   npm test
   npm run build
   ```
4. **Ouvrez une Pull Request** en décrivant le niveau scolaire concerné (`1AP`–`2BAC`), le comportement attendu et, si possible, une capture d'écran de la scène 3D.

---

## Contributeurs / المساهمون

Un grand merci aux contributeurs qui font avancer **Maroc VirtualLab 3D** :

- **Salmane Koraichi** ([@salmanekoraichi](https://github.com/salmanekoraichi)) — Fondateur, Architecture & Programme Officiel Marocain 3D
- **Strawberry404** ([@Strawberry404](https://github.com/Strawberry404)) — Contributeur Core (Calculatrice MathLive, filtres multi-domaines FR/AR, visibilité des flèches/labels 3D, lisibilité des formules en mode clair)

Consultez **[CONTRIBUTORS.md](CONTRIBUTORS.md)** pour le tableau complet bilingue (FR/AR) et savoir comment rejoindre les contributeurs via une Pull Request.

---

## Documentation & Conformité Curriculum

- **[docs/STATE_VALIDATION_REPORT.md](docs/STATE_VALIDATION_REPORT.md)** — Protocole de validation et suivi de conformité MEN.
- **[docs/curriculum/00-index.md](docs/curriculum/00-index.md)** — Index général, taxonomie et glossaire bilingue FR/AR.
- **[docs/curriculum/AUDIT.md](docs/curriculum/AUDIT.md)** — Audit pédagogique et structuration du curriculum.

---

## Licence

Ce projet est distribué sous licence **MIT** — voir le fichier **[LICENSE](LICENSE)** pour plus de détails.
Libre d'utilisation, de modification et de redistribution dans tous les établissements scolaires publics et privés.
