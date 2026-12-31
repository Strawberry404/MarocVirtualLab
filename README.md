# Maroc VirtualLab 3D — المختبر الافتراضي المغربي ثلاثي الأبعاد

[![Version](https://img.shields.io/badge/Version-v2.2-0ea5e9.svg)](#chiffres-clés-v22)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](LICENSE)
[![Cours Officiels](https://img.shields.io/badge/Cours%20Officiels-165%2F165%20(100%25)-059669.svg)](#fonctionnalités-clés)
[![Labs 3D](https://img.shields.io/badge/Labs%203D-144%20(288%20Exp%C3%A9riences)-2563eb.svg)](#fonctionnalités-clés)
[![Annales](https://img.shields.io/badge/Annales-30%20(2BAC%2F1BAC%2F3AC)%20%2B%20PDF-f59e0b.svg)](#3-30-annales-officielles-2bac--1bac--3ac--export-pdf)
[![Tests](https://img.shields.io/badge/Tests-1%20058%2B%20Vitest-16a34a.svg)](#démarrage-rapide-quick-start)
[![PWA v4](https://img.shields.io/badge/PWA%20v4-100%25%20Hors--Ligne-8b5cf6.svg)](#7-pwa-v4-hors-ligne--performance-94--js)
[![React 18](https://img.shields.io/badge/React-18-61dafb.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL%20%2F%20GLSL-000000.svg?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![KaTeX](https://img.shields.io/badge/KaTeX-Formules%20SI-0ea5e9.svg)](https://katex.org/)

---

## Présentation bilingue (FR / العربية)

**Français :**
**Maroc VirtualLab 3D v2.2** est un laboratoire virtuel 3D **open source** conçu pour les élèves et enseignants marocains, strictement aligné sur le **programme officiel du Ministère de l'Éducation Nationale (MEN)** en **Physique-Chimie (`الفيزياء والكيمياء`)** et **Éveil Scientifique (`النشاط العلمي`)**, de la **1ère année primaire (`1AP`)** à la **2ème année Baccalauréat (`2BAC` — BIOF, Tronc Commun, Sc. Ex, PC, SVT, SM)**.

Entièrement **bilingue Français / Arabe (RTL)** et installable en **PWA v4 100 % hors-ligne** avec chargement lazy (**`-94 %` de JavaScript initial**), la version **v2.2** réunit **165 / 165 cours officiels (`100 %`)**, **144 Labs 3D interactifs (`288` expériences)**, **30 Annales officielles (`2BAC`, `1BAC`, `3AC`) exportables en PDF**, un **Formulaire SI & Glossaire BIOF `FR↔AR`**, le **QR Code Classe hors-ligne** pour DataShow, la **Fiche Élève MEN PDF** et plus de **1 058 tests automatisés** — sans backend ni connexion internet requise.

<div dir="rtl">

**العربية :**
**المختبر الافتراضي المغربي ثلاثي الأبعاد (الإصدار v2.2)** هو مختبر علمي رقمي **مفتوح المصدر**، مطابق بشكل كامل **للمنهاج المغربي الرسمي** لمادتي **الفيزياء والكيمياء** و**النشاط العلمي**، من **السنة الأولى ابتدائي (`1AP`)** إلى **السنة الثانية بكالوريا (`2BAC` — مسلك دولي BIOF وجميع الشعب العلمية)**.

يوفر الإصدار **v2.2** تغطية شاملة بـ **165 / 165 درساً رسمياً (`100%`)**، و**144 مختبراً ثلاثي الأبعاد (`288` تجربة تفاعلية)**، و**30 امتحاناً وطنياً وجهوياً (`2BAC` / `1BAC` / `3AC`) مع التصدير PDF**، و**دليل القوانين الدولية SI ومعجم BIOF (`FR↔AR`)**، و**رمز QR للقسم بدون إنترنت للعرض على DataShow**، و**جذاذة التلميذ الرسمية PDF**، مع تحميل كسول يخفض حجم JS الأولي بـ **`-94%`** و**PWA v4** وأزيد من **1058 اختباراً آلياً**.

</div>

---

## Chiffres clés (v2.2)

| Pilier | Détail |
| :--- | :--- |
| **165 / 165 cours officiels (`100 %`)** | Couverture intégrale du cursus marocain **`1AP` → `2BAC` BIOF** sur les 12 niveaux (Primaire `1AP`–`6AP`, Collège `1AC`–`3AC`, Lycée `TC`, `1BAC`, `2BAC`). |
| **144 Labs 3D (`288` expériences)** | Double mode sur chaque TP : **Mode Labo** (manipulation libre SI + courbes temps réel) et **Application Réelle** (défis contextualisés au Maroc). |
| **30 Annales `2BAC`/`1BAC`/`3AC` + PDF** | Banque d'annales officielles corrigées, notées sur `/ 20`, liées aux Labs 3D correspondants et imprimables en **PDF**. |
| **Formulaire SI & Glossaire BIOF `FR↔AR`** | Référentiel instantané des formules KaTeX, constantes SI officielles et lexique scientifique bilingue **Français ↔ العربية**. |
| **Espace Professeur & DataShow** | **Mode Projection**, **Masquer/Révéler**, **QR Code Classe hors-ligne** (réseau local), **Fiche Élève MEN PDF** et plan de séance minuté. |
| **Performance `-94 %` JS & PWA `v4`** | Chargement lazy massif des scènes 3D (`-94 %` de bundle initial), **Service Worker PWA v4** 100 % hors-ligne et raccourcis écran d'accueil (`2BAC`, `3AC`, `Programme`). |
| **Qualité & Fiabilité (`1 058+` tests)** | Suite automatisée **Vitest** de **1 058+ tests** vérifiant curriculum MEN, physique SI, bilinguisme FR/AR, annales et intégrité des Labs 3D. |

---

## Fonctionnalités clés

### 1. 165 / 165 Cours Officiels (`1AP` → `2BAC` BIOF — `100 % intégral`)
- Fiches structurées selon les orientations pédagogiques officielles du MEN : objectifs, rappels, relations SI, protocoles expérimentaux, observations, interprétations et synthèses bilingues **FR / العربية**.
- Parcours spiralaire couvrant le **Primaire (`1AP`–`6AP`)**, le **Collège (`1AC`–`3AC`)** et le **Lycée (`TC`, `1BAC`, `2BAC`)**.

### 2. 144 Labs 3D Physiques & Chimiques (`288 expériences`)
- **Double mode sur chaque TP** :
  - **Mode Labo (`lab`)** : réglage fin des grandeurs physiques en unités SI, scénarios préconfigurés, appareils de mesure virtuels (multimètre, oscilloscope, pH-mètre, chronomètre, balance, dynamomètre) et tracé de courbes en temps réel.
  - **Application Réelle (`real`)** : mises en situation concrètes ancrées dans le quotidien marocain (satellite Mohammed VI-A, chauffe-eau & prévention CO, huile d'olive, bouillie bordelaise, bijoutier de Fès, thé à la menthe, météo de l'Atlas, énergie solaire, etc.).
- **Moteur 3D WebGL / GLSL** : eau animée en GLSL (`GLSL Water`), lasers volumétriques (`Volumetric Lasers`), résistances CEI 60062, verrerie réaliste et bancs optiques/électriques/mécaniques.

### 3. 30 Annales Officielles (`2BAC` / `1BAC` / `3AC`) + Export PDF
- **30 sujets d'examens** (National `2BAC`, Régional `1BAC` & `3AC`) avec barème officiel `/ 20`, corrigés détaillés en **KaTeX** et **export PDF** prêt à imprimer.
- **Liaison directe vers les Labs 3D** : chaque exercice d'annale renvoie vers la simulation 3D associée pour vérifier expérimentalement les résultats en classe ou à la maison.

### 4. Formulaire SI, Glossaire BIOF `FR↔AR` & Outils Élève
- **Formulaire SI KaTeX** : accès rapide aux lois physiques, unités SI et constantes officielles ($g$, $c$, $h$, $N_A$, $R$, $F$, $\mu_0$).
- **Glossaire BIOF `FR↔AR`** : traduction instantanée des notions de Physique-Chimie pour accompagner la transition Collège/Lycée BIOF.
- **Cahier de Labo & Mode Examen `/ 20`** : relevé des mesures en tableau SI, chronomètre d'examen et progression locale.

### 5. Espace Professeur (`Studio Enseignant`) & Guide Terrain
- **Mode Projection (DataShow)** : affichage à fort contraste et mesures agrandies, lisible depuis le fond de la classe.
- **Masquer / Révéler les résultats** : cache les valeurs numériques et courbes pendant le raisonnement au tableau avant la vérification 3D.
- **QR Code Classe hors-ligne** : projette un QR code pointant vers le serveur local du PC enseignant pour que les élèves ouvrent le TP en 1 scan, sans internet.
- **Fiche Élève MEN PDF** : génération instantanée d'une fiche de TP structurée conforme aux normes MEN, prête à distribuer ou imprimer.
- Consultez le guide complet bilingue : **[docs/GUIDE_PROFESSEUR_MAROC.md](docs/GUIDE_PROFESSEUR_MAROC.md)**.

### 6. PWA `v4` Hors-Ligne & Performance (`-94 %` JS)
- **Chargement lazy (`-94 %` JS initial)** : démarrage quasi instantané même sur les PC anciens des salles informatiques scolaires ou smartphones d'entrée de gamme.
- **PWA `v4` 100 % autonome** (`public/manifest.json` + `public/sw.js`) : fonctionne sans internet après le premier chargement, avec **raccourcis écran d'accueil** (`2ème Bac`, `3ème Collège`, `Programme 100 %`).
- **Partage en réseau local (Wi-Fi / LAN de classe)** : un seul PC enseignant peut servir toute la classe hors-ligne via `npm run preview -- --host`.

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

# 4. Exécuter la suite de tests automatisés (1 058+ tests Vitest)
npm test

# 5. Compiler le bundle de production (TypeScript + Vite)
npm run build

# 6. Servir hors-ligne sur le réseau local de la classe (DataShow + QR Code)
npm run preview -- --host
```

### Déploiement & Guide Classe Hors-Ligne
- **[docs/GUIDE_PROFESSEUR_MAROC.md](docs/GUIDE_PROFESSEUR_MAROC.md)** — Guide terrain bilingue FR/AR : workflow DataShow en 3 minutes, salle informatique hors-ligne et annales liées aux Labs 3D.
- **[DEPLOY.md](DEPLOY.md)** — Déploiement en 1 clic sur **Vercel**, **Netlify**, **Cloudflare Pages** ou hébergement local.

---

## Structure du projet

```text
maroc-virtuallab/
├── public/                 # Manifeste PWA (shortcuts), Service Worker v4 (sw.js), og-card.svg, icônes
├── src/
│   ├── components/         # Interface élève, Espace Professeur, QR Code, Annales, Formulaire SI, Glossaire BIOF
│   ├── data/               # 165 cours officiels (1AP–2BAC, 100%), 30 Annales, glossaire FR/AR & quiz
│   ├── labs/               # 144 simulations 3D Three.js + shaders GLSL (chargement lazy -94 % JS)
│   ├── physics/            # Moteurs physiques & modèles numériques SI
│   ├── types/              # Types TypeScript stricts
│   ├── utils/              # Export Fiche Élève MEN PDF, Annales PDF, QR Code & stockage local
│   └── __tests__/          # Suite de 1 058+ tests Vitest (curriculum, physique SI, annales, bilinguisme)
├── docs/                   # Guide Professeur Maroc (FR/AR), programme officiel & rapports de conformité
├── CONTRIBUTORS.md         # Liste officielle des contributeurs (FR/AR)
├── DEPLOY.md               # Guide de déploiement & usage hors-ligne
└── LICENSE                 # Licence MIT
```

---

## Contribuer — Guide Open-Source (Enseignants & Développeurs Marocains)

**Maroc VirtualLab 3D** est un bien commun éducatif. Les contributions des **professeurs de Physique-Chimie / Éveil Scientifique**, **inspecteurs pédagogiques**, **étudiants** et **développeurs** sont les bienvenues !

### Pour les enseignants & pédagogues (sans coder)
- **Relire & enrichir les 165 cours et 30 annales** : vérifier la conformité avec les cadres référentiels du MEN et les examens nationaux/régionaux.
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

- **[docs/GUIDE_PROFESSEUR_MAROC.md](docs/GUIDE_PROFESSEUR_MAROC.md)** — Guide terrain bilingue (FR / العربية) pour enseignants marocains (DataShow, hors-ligne, Annales).
- **[docs/STATE_VALIDATION_REPORT.md](docs/STATE_VALIDATION_REPORT.md)** — Protocole de validation et suivi de conformité MEN.
- **[docs/curriculum/00-index.md](docs/curriculum/00-index.md)** — Index général, taxonomie et glossaire bilingue FR/AR.
- **[docs/curriculum/AUDIT.md](docs/curriculum/AUDIT.md)** — Audit pédagogique et structuration du curriculum.

---

## Licence

Ce projet est distribué sous licence **MIT** — voir le fichier **[LICENSE](LICENSE)** pour plus de détails.
Libre d'utilisation, de modification et de redistribution dans tous les établissements scolaires publics et privés.
