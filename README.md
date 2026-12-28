# Maroc VirtualLab 3D

Laboratoire virtuel 3D **open source** (Three.js + React + TypeScript + Vite) strictement aligné sur le **programme officiel marocain** de Physique-Chimie (`الفيزياء والكيمياء`) et d'Éveil Scientifique (`النشاط العلمي`), de la **1ère année primaire (1AP)** à la **2ème année Baccalauréat (2BAC)**, parcours bilingue **FR / العربية (BIOF, RTL)**.

- **34 TP 3D interactifs** implémentés sur **193 TP recensés** (**17,6 %** des TP / **33 sur 165 leçons = 20,0 %**, dont **55,2 % des leçons de 2BAC**).
- Couverture multi-cycles opérationnelle : **Primaire (`3AP`, `4AP`, `5AP`, `6AP`, plus `2AP` en spirale)**, **Collège (`1AC`, `2AC`, `3AC`)** et **Lycée (`TC`, `1BAC`, `2BAC` — `TCS`/`TCT`/`Sc. Ex`/`PC`/`SVT`/`SM`)**.
- **205 / 205 tests Vitest** verts (conformité curriculum, complétude FR/AR, solvabilité des 34 défis et exactitude numérique SI).
- **100 % autonome & hors-ligne** : zéro backend, zéro clé API obligatoire (voir [DEPLOY.md](DEPLOY.md)).

---

## Fonctionnalités clés

### Double interface Élève / Professeur
- **Espace Professeur (`Studio Enseignant`)** :
  - **Mode Projection (DataShow)** : interface épurée et valeurs agrandies pour vidéoprojecteur.
  - **Masquer / Révéler les résultats** : cache les valeurs numériques et les courbes pour faire calculer les élèves au tableau avant validation en direct.
  - **Plan de séance minuté (40 min)** : déroulé pédagogique bilingue prêt à l'emploi (`5 + 15 + 10 + 10 min`).
  - **Fiche TP imprimable & Export Markdown** : impression de la feuille de TP élève (`Imprimer Fiche TP`) et copie Markdown incluant le corrigé enseignant (`Copier Fiche (.md)`).
- **Espace Élève** :
  - **Intuition Physique (`Comprendre simplement`)** : synthèse intuitive, observation clé à repérer, **barre de progression** et **badges de maîtrise** sauvegardés localement.
  - **Cahier de Labo interactif** : capture des mesures en tableau SI au fil des essais et export en 1 clic d'un compte-rendu de TP Markdown bilingue.
  - **Calculatrice scientifique SI** : fonctions mathématiques + accès direct aux constantes officielles (`g`, `π`, `c`, `F`, `μ₀`, `R`).
  - **Fiche de cours & Quiz Examen** : objectifs officiels MEN, relations SI, constats, interprétations, checklist de manipulations et mini-quiz QCM bilingue avec score et explications scientifiques.

### Double mode sur 100 % des 34 TP
- **Mode Labo (`lab`)** : manipulation libre des paramètres SI, scénarios préconfigurés, relevés numériques et courbes temps réel.
- **Application Réelle (`real`)** : mise en situation contextualisée (chauffe-eau à gaz & prévention CO, huile d'olive, bouillie bordelaise agricole, bijoutier de Fès / couronne d'Archimède, satellite Mohammed VI-A / orbite géostationnaire, capteur météo dans l'Atlas, radio AM, corde de oud, thé à la menthe marocain, etc.) avec défi interactif vérifié automatiquement.

### Matériel 3D réaliste
- **Électricité & Électromagnétisme** : résistance céramique à **code couleur CEI 60062 à 4 anneaux dynamique**, **multimètre numérique 3D jaune** à écran LCD, **oscilloscope 3D temps réel avec sondes coaxiales BNC**, **générateur CC digital**, condensateur électrolytique bleu à barres de charge, flèches 3D du sens conventionnel du courant, **solénoïde à spires de cuivre dynamiques + 8 boussoles 3D** et rails de Laplace.
- **Chimie & Matière** : **bec Bunsen 3D** à virole d'air rotative et flamme bleue/jaune animée + eau de chaux, **montage de chauffage à reflux 3D** (chauffe-ballon, ballon en ébullition, réfrigérant à boules Allihn, catalyseur `H₂SO₄`, arôme banane), cuve d'électrolyse à dépôt de cuivre et tubes gradués, éprouvette graduée + balance électronique `0,1 g`, sonde pH-mètre + papier pH & échelle universelle 1–14, fiole jaugée + cristaux de `CuSO₄·5H₂O`, burette de titrage et pile Daniell.
- **Mécanique & Optique** : **globe terrestre 3D texturé + satellite Mohammed VI-A** en orbite circulaire/géostationnaire, levier gradué 3D, plan incliné avec jauges `Ec`/`Epp`, potence + ressort hélicoïdal 3D + règle graduée cm / peson, banc optique lentille/laser/prisme et banc de propagation rectiligne / ombres & éclipse.

---

## Catalogue des 34 TP 3D (Lots 1 à 5)

| Lot | Nb | TP 3D implémentés (`Niveaux`) |
|---|---:|---|
| **Lot 1 — Banc Électrique 3D** | **6** | Loi d'Ohm & circuit CC (`1AC/3AC/TC`), Dipôle RC (`2BAC`), Dipôle RL (`2BAC`), Oscillations libres RLC (`2BAC`), Association de résistances série/parallèle (`1AC/TC`), Modulation d'amplitude AM (`2BAC`). |
| **Lot 2 — Banc Optique 3D** | **4** | Lentille mince convergente (`2AC/1BAC`), Diffraction laser (`2BAC`), Dispersion par prisme (`4AP/2AC/2BAC`), Propagation rectiligne & formation des ombres (`3AP/2AC`). |
| **Lot 3 — Banc Mécanique 3D** | **9** | Projectile Terre/Mars/Lune (`2BAC`), Pendule élastique (`2BAC`), Pendule simple RK4 (`TC/2BAC`), Chute verticale avec frottement fluide (`2BAC`), Poids et masse (`6AP/3AC/TC`), Leviers & loi des moments (`6AP`), Travail & théorème de l'énergie cinétique (`1BAC`), Satellites & lois de Kepler (`2BAC`), Équilibre à 2 forces & loi de Hooke (`TC`). |
| **Lot 4 — Verrerie & Chimie 3D** | **9** | Dosage acido-basique pH-métrique (`1BAC/2BAC`), Pile Daniell Zn/Cu (`2BAC`), Cinétique chimique & `t₁/₂` (`2BAC`), Combustion complète/incomplète du butane (`6AP/2AC`), Électrolyse & loi de Faraday (`2BAC`), Masse volumique & flottabilité (`1AC`), Solutions acides/basiques & dilution pH (`3AC`), Concentration molaire & dissolution (`TC/1BAC`), Estérification & hydrolyse (`2BAC`). |
| **Lot 5 — Ondes, Nucléaire, EM & Primaire** | **6** | Onde mécanique progressive périodique (`2BAC`), Décroissance radioactive & demi-vie (`2BAC`), Circuit électrique simple — conducteurs/isolants (`4AP/5AP/6AP/1AC`), États de la matière & paliers de l'eau (`2AP/4AP/1AC`), Force électromagnétique de Laplace (`1BAC`), Champ magnétique d'un solénoïde (`1BAC`). |

---

## Base documentaire & conformité officielle

- **[docs/STATE_VALIDATION_REPORT.md](docs/STATE_VALIDATION_REPORT.md)** : matrice complète des **34 TP**, taux de couverture par cycle/niveau, analyse des écarts vers les 165 leçons / 193 TP et protocole de validation institutionnelle MEN.
- **[docs/curriculum/00-index.md](docs/curriculum/00-index.md)** : index général, taxonomie, glossaire bilingue FR/AR et métriques (**165 leçons / 193 TP simulables / 149 P1**).
- **[docs/curriculum/AUDIT.md](docs/curriculum/AUDIT.md)** : audit indépendant, **25 points `to-verify`** consolidés et découpage en 5 lots.
- **12 fichiers de programme** : `docs/curriculum/primaire/1ap.md`–`6ap.md`, `college/1ac.md`–`3ac.md`, `lycee/tc.md`, `1bac.md`, `2bac.md`.
- **Équipe de sous-agents** (`.agents/`) : 7 définitions spécialisées (`orchestrator-curriculum`, `research-primaire`, `research-college`, `research-lycee-tc`, `research-lycee-1bac`, `research-lycee-2bac`, `spec-auditor`).

---

## Lancer en local, tester & déployer

```bash
npm install
npm run dev
```

Exécuter la suite de tests automatisés (**205 assertions Vitest**) et compiler le bundle de production :

```bash
npm test
npm run build
```

### Déploiement & utilisation hors-ligne en classe
Consultez le guide complet **[DEPLOY.md](DEPLOY.md)** pour :
- le déploiement en 1 clic sur **Vercel**, **Netlify** ou **Cloudflare Pages** (`npm run build` → `dist/`),
- l'import direct dans **Google AI Studio (Apps / Build)**,
- l'exécution **100 % hors-ligne** sur PC enseignant + vidéoprojecteur (DataShow) partagé en Wi-Fi local (`npm run preview -- --host`).

*Aucun dépôt Git (`git init`) n'a été initialisé automatiquement.*
