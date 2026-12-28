# Rapport de Conformité & Validation d'État — Maroc VirtualLab 3D

**Rôle** : `state-compliance-auditor` / `state-report-updater` (Coordination globale & conformité au programme officiel marocain)  
**Référentiel audité** : [docs/curriculum/00-index.md](curriculum/00-index.md), [docs/curriculum/AUDIT.md](curriculum/AUDIT.md), [src/labs/index.ts](../src/labs/index.ts), [src/labs/extendedLabs.ts](../src/labs/extendedLabs.ts), [src/labs/wave2Labs.ts](../src/labs/wave2Labs.ts), [src/labs/pedagogyData.ts](../src/labs/pedagogyData.ts), [src/labs/courseSheetsData.ts](../src/labs/courseSheetsData.ts), [src/labs/extendedPedagogy.ts](../src/labs/extendedPedagogy.ts), [src/labs/wave2Pedagogy.ts](../src/labs/wave2Pedagogy.ts), [src/labs/realWorldData.ts](../src/labs/realWorldData.ts), [src/App.tsx](../src/App.tsx), [src/components/WelcomeScreen.tsx](../src/components/WelcomeScreen.tsx), [src/components/TeacherPanel.tsx](../src/components/TeacherPanel.tsx), [src/components/StudentIntuitionCard.tsx](../src/components/StudentIntuitionCard.tsx), [src/components/LabNotebook.tsx](../src/components/LabNotebook.tsx), [src/components/SciCalculator.tsx](../src/components/SciCalculator.tsx), [src/components/CourseModal.tsx](../src/components/CourseModal.tsx), [DEPLOY.md](../DEPLOY.md), [src/__tests__/labs.test.ts](../src/__tests__/labs.test.ts), [src/__tests__/numericalValidation.test.ts](../src/__tests__/numericalValidation.test.ts)  
**Périmètre** : Programme officiel marocain de Physique-Chimie (`الفيزياء والكيمياء`) et d'Éveil Scientifique (`النشاط العلمي`), parcours bilingue FR / AR (BIOF), de la **1AP à la 2BAC**.  
**Verdict global** : **SOCLE ÉTENDU OPÉRATIONNEL ET CONFORME** (`34/34` TP 3D validés, `34/34` références officielles vérifiées sur disque, `205/205` tests Vitest verts).

---

## 1. Synthèse exécutive de conformité

### 1.1 Indicateurs clés de couverture

| Indicateur | Valeur actuelle | Base officielle (`docs/curriculum/`) | Taux / Statut |
|---|---:|---:|---|
| **TP 3D interactifs implémentés** | **34** | 193 TP simulables recensés | **17,6 %** (5 lots multi-cycles actifs) |
| **Leçons officielles uniques couvertes** | **33** *(note 1)* | 165 leçons (`ev` + `phys` + `chim`) | **20,0 %** |
| **TP de priorité `P1` implémentés** | **33** *(+ 1 `P2`)* | 149 TP `P1` recensés | **22,1 %** des `P1` |
| **Références officielles (`curriculumId`) validées** | **34 / 34** | 12 fichiers Markdown officiels | **100 % CONFORME** |
| **Double mode (`Mode Labo` + `Application Réelle`)** | **34 / 34** | `ALL_REAL_WORLD` — défis `checkGoal` solvables | **100 % CONFORME** |
| **Fiches de cours & Quiz Examen bilingues (FR/AR)** | **34 / 34** | `ALL_COURSE_SHEETS` + onglet `Quiz Examen` (`CourseModal`) | **100 % CONFORME** *(12 quiz dédiés + 22 quiz générés)* |
| **Tests automatisés Vitest** | **205 / 205** | `labs.test.ts` (137) + `numericalValidation.test.ts` (68) | **100 % PASSÉ** |
| **Points `to-verify` documentaires (`AUDIT.md`)** | **25 leçons** | À confirmer par inspection MEN | **Suivi ouvert** *(4 leçons / 5 TP implémentés concernés)* |

> *Note 1* : Les **34 TP 3D** couvrent **33 leçons officielles uniques** car `elastic-pendulum` et `simple-pendulum` implémentent deux TP distincts rattachés à la même leçon officielle `2bac-phys-systemes-oscillants` (systèmes oscillants mécaniques).

### 1.2 Taux de couverture par cycle scolaire et par lot

Le tableau ci-dessous distingue la **couverture stricte** (rattachement principal du `curriculumId` dans le cycle) et la **couverture spiralaire étendue** (TP explicitement tagués multi-niveaux dans `levels` pour réemploi pédagogique dans le cycle). Le laboratoire couvre désormais de bout en bout **Primaire (`3AP`, `4AP`, `5AP`, `6AP` et `2AP` en spirale), Collège (`1AC`, `2AC`, `3AC`) et Lycée (`TC`, `1BAC`, `2BAC`)**.

| Cycle | Niveaux | Leçons officielles | TP recensés | Leçons principales couvertes | TP principaux implémentés | Taux strict (TP) | Taux strict (Leçons) | TP accessibles via spirale (`levels`) |
|---|---|---:|---:|---:|---:|---:|---:|---|
| **Primaire** | `1AP` – `6AP` | 34 | 35 | 3 (`3AP`, `4AP`, `6AP`) | 3 | **8,6 %** | **8,8 %** | **7 TP** (`2AP`, `3AP`, `4AP`, `5AP`, `6AP`) |
| **Collège** | `1AC` – `3AC` | 52 | 63 | 7 (`1AC`: 2, `2AC`: 2, `3AC`: 3) | 7 | **11,1 %** | **13,5 %** | **11 TP** (`1AC`: 5, `2AC`: 4, `3AC`: 3) |
| **Lycée** | `TC`, `1BAC`, `2BAC` | 79 | 95 | 23 (`TC`: 3, `1BAC`: 4, `2BAC`: 16) | 24 (`TC`: 3, `1BAC`: 4, `2BAC`: 17) | **25,3 %** *(47,2 % en 2BAC)* | **29,1 %** *(55,2 % en 2BAC)* | **27 TP** (`TC`: 6, `1BAC`: 6, `2BAC`: 18) |
| **TOTAL** | **12 niveaux** | **165** | **193** | **33** | **34** | **17,6 %** | **20,0 %** | **34 TP uniques** |

**Répartition des 34 TP par lot technique (`src/labs/index.ts`)** :
- **Lot 1 — Banc Électrique 3D** : **6 TP** (`ohm-law`, `dipole-rc`, `dipole-rl`, `circuit-rlc`, `resistor-association`, `amplitude-modulation`)
- **Lot 2 — Banc Optique 3D** : **4 TP** (`thin-lens`, `diffraction`, `prism-dispersion`, `light-shadows`)
- **Lot 3 — Banc Mécanique 3D** : **9 TP** (`projectile`, `elastic-pendulum`, `simple-pendulum`, `vertical-fall`, `weight-mass`, `levers-balance`, `work-kinetic-energy`, `kepler-satellites`, `hooke-equilibrium`)
- **Lot 4 — Verrerie & Chimie 3D** : **9 TP** (`acid-base-titration`, `daniell-cell`, `chemical-kinetics`, `combustion-reaction`, `electrolysis`, `density-buoyancy`, `solutions-ph-scale`, `molar-concentration`, `esterification-hydrolysis`)
- **Lot 5 — Ondes, Nucléaire, Électromagnétisme & Primaire** : **6 TP** (`mechanical-wave`, `radioactive-decay`, `primary-circuit`, `states-of-matter`, `laplace-force`, `magnetic-field-solenoid`)

### 1.3 Nouvelles fonctionnalités pédagogiques, matériel 3D réaliste & déploiement validés

- **Double interface Élève / Professeur (`src/components/WelcomeScreen.tsx`, `src/App.tsx`)** :
  - **Espace Professeur (`src/components/TeacherPanel.tsx`)** :
    - **Mode Projection DataShow (`projectorMode`)** : masque automatiquement le panneau latéral, agrandit les titres et valeurs numériques pour une projection lisible en classe.
    - **Masquer / Révéler les résultats (`hideResults`)** : floute/masque les valeurs de sortie, les courbes et les bandeaux de statut afin de faire calculer les élèves au tableau avant révélation instantanée.
    - **Plan de séance minuté (40 min)** : déroulé didactique bilingue FR/AR en 4 phases (`5 min` situation-problème & hypothèse, `15 min` manipulation 3D résultats masqués + calcul, `10 min` révélation & constats collectifs, `10 min` défi Application Réelle + Quiz Examen).
    - **Fiche TP imprimable & Export Markdown** : impression directe (`Imprimer Fiche TP` avec objectifs, équations SI, protocole et tableau de mesures vierge) et copie Markdown avec **corrigé enseignant** (`Copier Fiche (.md)`).
  - **Espace Élève (`StudentIntuitionCard.tsx`, `LabNotebook.tsx`, `SciCalculator.tsx`, `CourseModal.tsx`)** :
    - **Intuition Physique (`StudentIntuitionCard`)** : explication intuitive bilingue, indice « À repérer » issu des constats officiels, **barre de progression** et **badges trophée** (`Trophy`, enregistrés automatiquement dans `localStorage` sous `maroc-virtuallab-completed` dès qu'un défi Application Réelle est réussi).
    - **Cahier de Labo interactif (`LabNotebook`)** : enregistrement d'essais successifs en tableau SI horodaté, suppression sélective et export en un clic d'un **compte-rendu de TP Markdown bilingue** prêt à remettre à l'enseignant.
    - **Calculatrice scientifique SI (`SciCalculator`)** : évaluateur mathématique sécurisé (`√`, `^`, `log`, `ln`, trigonométrie en degrés) avec accès rapide aux **constantes physiques du programme marocain** (`g = 9,81`, `π`, `c = 3×10⁸`, `F = 96 500`, `μ₀ = 4π×10⁻⁷`, `R = 8,314`).
    - **Fiche de cours & Mini-Quiz Examen (`CourseModal`)** : synthèse, objectifs officiels MEN, formules SI, constats, interprétations, checklist de manipulations à tester et onglet **Quiz Examen** avec correction immédiate et score final (QCM dédiés sur les 12 nouveaux TP des Vagues 1 & 2, synthèse déterministe automatique sur les 22 TP du socle).
- **Double mode sur 100 % des 34 TP (`Mode Labo` + `Application Réelle`)** :
  - Chaque TP propose un **Mode Labo (`lab`)** libre en unités SI (scénarios préconfigurés, relevés numériques, courbes temps réel) et un mode **Application Réelle (`real`)** ancré dans le quotidien et le contexte marocain (chauffe-eau à gaz & prévention CO, huile d'olive marocaine, bouillie bordelaise agricole, bijoutier de Fès / couronne d'Archimède, satellite d'observation Mohammed VI-A / orbite géostationnaire, capteur météo dans l'Atlas, radio AM marocaine, corde de oud, thé à la menthe marocain) avec validation automatique `checkGoal`.
- **Matériel 3D réaliste (`src/labs/sceneHelpers.ts`, `electricScene.ts`, `extendedScene.ts`, `wave2Scene.ts`)** :
  - **Banc Électrique** : résistance céramique montée à **code couleur CEI 60062 à 4 anneaux dynamique**, **multimètre numérique 3D jaune** à écran LCD live et sélecteur rotatif, **oscilloscope de paillasse 3D temps réel** avec graticule et **sondes coaxiales BNC**, **générateur CC digital** (écran LCD, bouton rotatif, bornes `+`/`−`, voyant LED), condensateur électrolytique bleu à 5 barres lumineuses de charge et flèches 3D de sens conventionnel du courant.
  - **Banc Chimie & Matière** : **bec Bunsen 3D** à virole d'air rotative, tuyau gaz, flamme animée bleue/jaune, suie et eau de chaux ; **montage de chauffage à reflux 3D** (potence, élévateur, chauffe-ballon rougeoyant, ballon à fond rond en ébullition, réfrigérant à boules Allihn + tuyaux eau froide/tiède, flacon catalyseur `H₂SO₄` lumineux et flacon arôme banane) ; cuve d'électrolyse à dépôt de cuivre et 2 tubes gradués ; éprouvette graduée + balance électronique `0,1 g` + couronne d'Archimède ; pH-mètre digital + papier pH & échelle universelle 1–14 + pissette ; fiole jaugée conique à trait de jauge blanc + cristaux bleus `CuSO₄·5H₂O` + pulvérisateur agricole.
  - **Banc Mécanique, Optique & Électromagnétisme** : **globe terrestre 3D texturé** à halo atmosphérique, champ d'étoiles et **satellite Mohammed VI-A** (panneaux photovoltaïques, vecteur vitesse/force, anneau GEO verrouillable) ; **solénoïde à spires de cuivre dynamiques + 8 boussoles 3D** orientées selon le champ fini (+ pièce en fer attirée en mode électroaimant) ; levier gradué 3D / rocher & barre à mine ; plan incliné 3D avec jauges `Ec`/`Epp` ; potence + ressort hélicoïdal 3D + règle graduée cm / peson ; banc optique d'ombres & modélisation d'éclipse solaire.
- **Filtrage complet & clôture de réserve d'audit** :
  - Dans `src/App.tsx`, `ALL_LEVEL_OPTIONS` couvre désormais **100 % des 12 niveaux** (`['Tous', '1AP', '2AP', '3AP', '4AP', '5AP', '6AP', '1AC', '2AC', '3AC', 'TC', '1BAC', '2BAC']`) — l'observation mineure de l'audit précédent est **résolue**.
- **Guide de déploiement autonome (`DEPLOY.md`)** :
  - Application SPA statique **zéro backend / zéro clé API** déployable en 1 clic sur Vercel, Netlify, Cloudflare Pages ou Google AI Studio (Apps / Build), et exploitable **100 % hors-ligne** en salle de classe sur réseau Wi-Fi local (`npm run preview -- --host`).

---

## 2. Matrice complète de validation des 34 TP implémentés

Toutes les lignes ci-dessous ont été croisées avec `src/labs/index.ts`, `src/labs/pedagogyData.ts` (`ALL_COURSE_SHEETS`, `ALL_REAL_WORLD`) et vérifiées par la suite Vitest (**205 / 205 tests passés**).

| # | ID (`lab.id`) | `curriculumId` officiel | Lot | Niveaux (`levels`) | Filières (`streams`) | Mode Labo | Application Réelle (`ALL_REAL_WORLD`) | Fiche de cours & Quiz (`ALL_COURSE_SHEETS` / `CourseModal`) | Statut |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | `ohm-law` | `3ac-phys-loi-ohm` | Lot 1 | `1AC`, `3AC`, `TC` | `Commun`, `TCS`, `TCT` | ✅ Résistance CEI + multimètre 3D + `U=f(I)` | ✅ Protection LED 12 V (`I ∈ [18 ; 32] mA`) | ✅ `3ac.md` FR/AR + Quiz auto | **Validé** |
| 2 | `dipole-rc` | `2bac-phys-dipole-rc` | Lot 1 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Oscillo 3D BNC + condensateur + `uC(t)` | ✅ Flash photo (`τ ∈ [0,45 ; 0,55] s`, charge) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 3 | `dipole-rl` | `2bac-phys-dipole-rl` | Lot 1 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Oscillo 3D BNC + bobine + `i(t)` | ✅ Bobine d'allumage/relais (`τ ∈ [8 ; 12] ms`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 4 | `circuit-rlc` | `2bac-phys-oscillations-libres-rlc` | Lot 1 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Oscillo 3D BNC + 4 régimes `uC(t)` | ✅ Capteur critique (`\|Rt − Rc\| ≤ 10 %`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 5 | `resistor-association` | `tc-phys-association-conducteurs-ohmiques` | Lot 1 | `1AC`, `TC` | `Commun`, `TCS`, `TCT` | ✅ Montage Série / Parallèle 3D + `U=Req·I` | ✅ Dégivrage vitre 12 V (`Req ∈ [75 ; 85] Ω`) | ✅ `tc.md` FR/AR + Quiz auto | **Validé** |
| 6 | `amplitude-modulation` | `2bac-phys-modulation-amplitude` | Lot 1 | `2BAC` | `PC`, `SM` | ✅ Oscillogramme AM + enveloppe | ✅ Radio AM marocaine (`m ∈ [0,40 ; 0,85]`, `fp/fs ≥ 10`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** *(to-verify filière)* |
| 7 | `thin-lens` | `1bac-phys-lentille-mince-convergente` | Lot 2 | `2AC`, `1BAC` | `Commun`, `Sc. Ex`, `SM` | ✅ Banc optique 3D + conjugaison | ✅ Vidéoprojecteur (`OA' > 0`, `\|γ\| ≥ 2`) | ✅ `1bac.md` FR/AR + Quiz auto | **Validé** |
| 8 | `diffraction` | `2bac-phys-propagation-onde-lumineuse` | Lot 2 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Laser + fente + profil `sinc²` | ✅ Diamètre d'un cheveu (`L ∈ [2,8 ; 3,4] cm`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 9 | `prism-dispersion` | `2ac-phys-dispersion-lumiere` | Lot 2 | `4AP`, `2AC`, `2BAC` | `Commun`, `PC`, `SVT`, `SM` | ✅ Prisme 3D + loi de Cauchy | ✅ Spectroscope (`ΔD ≥ 2,2°`, sans RT) | ✅ `2ac.md` FR/AR + Quiz auto | **Validé** |
| 10 | `light-shadows` | `3ap-ev-lumiere-ombres` | Lot 2 | `3AP`, `2AC` | `Commun` | ✅ Banc d'ombres 3D + Thalès `R_ombre(d₂)` | ✅ Théâtre d'ombres / Éclipse (`r=0,25 m`, `R ∈ [0,85 ; 1,05] m`) | ✅ `3ap.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 11 | `projectile` | `2bac-phys-mouvements-plans` | Lot 3 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Parabole 3D + vecteurs + `y(x)` | ✅ Tir basketball (`x=14 m`, `y=3,05 ± 0,45 m`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** *(to-verify E/B)* |
| 12 | `elastic-pendulum` | `2bac-phys-systemes-oscillants` | Lot 3 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Ressort 3D + `x(t)` | ✅ Suspension voiture (`T₀ ∈ [0,8 ; 1,6] s`, `γ ≥ 0,80 s⁻¹`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** *(to-verify SVT)* |
| 13 | `simple-pendulum` | `2bac-phys-systemes-oscillants` | Lot 3 | `TC`, `2BAC` | `TCS`, `TCT`, `PC`, `SM` | ✅ Pendule 3D + RK4 `θ(t)` | ✅ Horloge battant la seconde (`T₀ ∈ [1,95 ; 2,05] s`, `θ₀ ≤ 20°`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** *(to-verify SVT)* |
| 14 | `vertical-fall` | `2bac-phys-chute-verticale` | Lot 3 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Bille en fluide + `v(t)` | ✅ Viscosimètre huile d'olive (`vlim ∈ [2,2 ; 2,8] m/s`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 15 | `weight-mass` | `3ac-phys-poids-et-masse` | Lot 3 | `6AP`, `3AC`, `TC` | `Commun`, `TCS`, `TCT` | ✅ Dynamomètre 3D multi-astres + `P(m)` | ✅ Pesée colis lunaire (`g=1,62`, `P ∈ [8,8 ; 10,6] N`) | ✅ `3ac.md` FR/AR + Quiz auto | **Validé** |
| 16 | `levers-balance` | `6ap-ev-leviers-loi-types` | Lot 3 | `6AP` | `Commun` | ✅ Levier gradué 3D + moments `M₂(d₂)` | ✅ Soulever une pierre (`F₁≥15 N`, `F₂≤5 N`, `\|M₁−M₂\|≤0,3`) | ✅ `6ap.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 17 | `work-kinetic-energy` | `1bac-phys-travail-energie-cinetique` | Lot 3 | `1BAC` | `Sc. Ex`, `SM` | ✅ Plan incliné 3D + jauges `Ec`/`Epp` | ✅ Descente montagne (`α≥15°`, `L≥8 m`, `μ≥0,25`, `vB≤4,5 m/s`) | ✅ `1bac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 18 | `kepler-satellites` | `2bac-phys-satellites-planetes` | Lot 3 | `2BAC` | `PC`, `SM` | ✅ Globe Terre 3D + satellite + `v(h)` | ✅ Satellite télécom GEO / Mohammed VI-A (`T ∈ [23,5 ; 24,5] h`) | ✅ `2bac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 19 | `hooke-equilibrium` | `tc-phys-equilibre-deux-forces` | Lot 3 | `TC` | `TCS`, `TCT` | ✅ Potence + ressort 3D + règle cm + `T(Δℓ)` | ✅ Calibration peson (`m=1,0 kg`, `Δℓ ∈ [19 ; 21] cm`) | ✅ `tc.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 20 | `acid-base-titration` | `2bac-chim-dosages-acido-basiques` | Lot 4 | `1BAC`, `2BAC` | `Sc. Ex`, `SM`, `PC`, `SVT` | ✅ Burette + BBT + `pH=f(Vb)` | ✅ Acidité d'un vinaigre (`\|Vb − VbE\| ≤ 0,6 mL`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 21 | `daniell-cell` | `2bac-chim-piles-production-energie` | Lot 4 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Pile Zn/Cu 3D + pont salin | ✅ Capteur météo Atlas (`I ≤ 300 mA`, `Q ≥ 1200 C`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 22 | `chemical-kinetics` | `2bac-chim-suivi-temporel-vitesse` | Lot 4 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Réacteur 3D + `x(t)` & `t₁/₂` | ✅ Réacteur industriel (`t₁/₂ ≤ 6,0 s`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 23 | `combustion-reaction` | `2ac-chim-combustions` | Lot 4 | `6AP`, `2AC` | `Commun` | ✅ Bec Bunsen 3D (bleu/jaune) + `CO(air)` | ✅ Chauffe-eau gaz / Prévention CO (`Q≥3`, `r≥1`, `CO=0`) | ✅ `2ac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 24 | `electrolysis` | `2bac-chim-electrolyse` | Lot 4 | `2BAC` | `PC`, `SM` | ✅ Cuve 3D + dépôt Cu + tubes + `m(Δt)` | ✅ Galvanoplastie cuivrage (`m(Cu) ∈ [1,50 ; 2,50] g`) | ✅ `2bac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 25 | `density-buoyancy` | `1ac-phys-masse-volumique` | Lot 4 | `1AC` | `Commun` | ✅ Éprouvette + balance 3D + `m(V)` | ✅ Couronne d'Archimède / Fès (Or pur, `m ≥ 900 g`) | ✅ `1ac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 26 | `solutions-ph-scale` | `3ac-chim-solutions-acides-basiques` | Lot 4 | `3AC` | `Commun` | ✅ pH-mètre + papier pH + `pH(D)` | ✅ Sécurité Eau de Javel (`pH < 10,0`, `D ≥ 32×`) | ✅ `3ac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 27 | `molar-concentration` | `tc-chim-concentration-molaire` | Lot 4 | `TC`, `1BAC` | `TCS`, `TCT`, `Sc. Ex`, `SM` | ✅ Fiole jaugée + balance 3D + `C(V)` | ✅ Bouillie bordelaise (`V=0,50 L`, `C ∈ [0,095 ; 0,105] mol/L`) | ✅ `tc.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** *(to-verify S1/S2)* |
| 28 | `esterification-hydrolysis` | `2bac-chim-esterification-hydrolyse` | Lot 4 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Chauffage à reflux 3D + `x(t)` | ✅ Arôme banane (`r ≥ 88 %`, `H₂SO₄`, `θ ≥ 75 °C`) | ✅ `2bac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |
| 29 | `mechanical-wave` | `2bac-phys-ondes-mecaniques-periodiques` | Lot 5 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Corde 3D + `λ = v/N` + `y(x,t)` | ✅ Accordage corde de oud (`λ ∈ [1,90 ; 2,10] m`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 30 | `radioactive-decay` | `2bac-phys-decroissance-radioactive` | Lot 5 | `2BAC` | `PC`, `SVT`, `SM` | ✅ Noyaux 3D + `N(t)` & `t₁/₂` | ✅ Traceur scintigraphie (`t₁/₂ ≤ 6 s`, `a₀ ∈ [12 ; 18] Bq`) | ✅ `2bac.md` FR/AR + Quiz auto | **Validé** |
| 31 | `primary-circuit` | `4ap-ev-circuit-electrique-simple` | Lot 5 | `4AP`, `5AP`, `6AP`, `1AC` | `Commun` | ✅ Pile + lampe + 5 matériaux 3D | ✅ Réparation lampe de poche (conducteur + K fermé) | ✅ `4ap.md` FR/AR + Quiz auto | **Validé** |
| 32 | `states-of-matter` | `1ac-phys-changements-etat` | Lot 5 | `2AP`, `4AP`, `1AC` | `Commun` | ✅ Eau solide/liquide/gaz + paliers | ✅ Bouilloire thé marocain (`T = 100 °C`) | ✅ `1ac.md` FR/AR + Quiz auto | **Validé** |
| 33 | `laplace-force` | `1bac-phys-forces-electromagnetiques-laplace` | Lot 5 | `1BAC` | `Sc. Ex`, `SM` | ✅ Rails de Laplace 3D + vecteur `F` | ✅ Actionneur électromagnétique (`I > 0`, `F ∈ [180 ; 220] mN`) | ✅ `1bac.md` FR/AR + Quiz auto | **Validé** |
| 34 | `magnetic-field-solenoid` | `1bac-phys-champ-magnetique-courant` | Lot 5 | `1BAC` | `Sc. Ex`, `SM` | ✅ Solénoïde + 8 boussoles 3D + `B(\|I\|)` | ✅ Électroaimant industriel (`I > 0`, `B ∈ [18 ; 25] mT`) | ✅ `1bac.md` FR/AR + **Quiz dédié (2 Q)** | **Validé** |

---

## 3. Analyse des écarts (Feuille de route vers 100 % du programme officiel)

Pour atteindre **100 % des 165 leçons / 193 TP**, il reste **132 leçons** (**159 TP** simulables), dont **116 TP de priorité `P1`** (haute valeur manipulatoire ou exigibles aux examens normalisés). Elles sont regroupées ci-dessous par **Cycle**, **Niveau** et **Filière**.

### 3.1 Cycle Primaire — Éveil Scientifique (`Commun`, 31 leçons / 32 TP restants, dont 29 `P1`)

| Niveau | Filière | Couvert (strict) | Spirale | Chapitres `P1` prioritaires restants (IDs officiels) |
|---|---|---:|---:|---|
| **1AP** | `Commun` | 0 / 4 | 0 TP | Pousser/tirer (`1ap-ev-pousser-tirer`), chute des objets (`1ap-ev-chute-objets`), propriétés eau/solides (`1ap-ev-proprietes-eau-solides`). |
| **2AP** | `Commun` | 0 / 6 | 1 TP | Production & propagation du son (`2ap-ev-production-son`, `2ap-ev-propagation-son`), effet d'une force (`2ap-ev-effet-force`), mouvement vertical (`2ap-ev-mouvement-vertical`), états de la matière (`2ap-ev-etats-matiere`). |
| **3AP** | `Commun` | **1 / 6** | 1 TP | Propriétés de l'aimant (`3ap-ev-proprietes-aimant`), types de forces (`3ap-ev-types-forces`), thermomètre & chaleur (`3ap-ev-thermometre-chaleur`), propriétés de l'air (`3ap-ev-proprietes-matiere-air`). *(Couvert : `3ap-ev-lumiere-ombres`)* |
| **4AP** | `Commun` | **1 / 6** | 3 TP | Classification de la matière (`4ap-ev-classification-matiere`), changements d'état (`4ap-ev-changements-etat`), lumière & couleurs (`4ap-ev-lumiere-couleurs`), conduction thermique (`4ap-ev-energie-conduction-thermique`), forces & machines simples (`4ap-ev-forces-machines-simples`). *(Couvert : `4ap-ev-circuit-electrique-simple`)* |
| **5AP** | `Commun` | 0 / 6 | 1 TP | Boussole & champ magnétique (`5ap-ev-champ-magnetique-boussole`), alternateur (`5ap-ev-alternateur-production-electricite`), sécurité électrique domestique (`5ap-ev-courant-domestique-securite`), mélanges, dissolution & séparation (`5ap-ev-melanges-types`, `5ap-ev-dissolution-facteurs`, `5ap-ev-separation-melanges`). |
| **6AP** | `Commun` | **1 / 6** | 4 TP | Composition de l'air (`6ap-ev-air-composition`), combustions 6AP (`6ap-ev-combustions` — déjà accessible en spirale via `combustion-reaction`), transformations physiques/chimiques (`6ap-ev-transformations-physiques-chimiques`), sources & consommation électrique (`6ap-ev-energie-electrique-sources`, `6ap-ev-consommation-electricite`). *(Couvert : `6ap-ev-leviers-loi-types`)* |

### 3.2 Cycle Collège — Physique-Chimie (`Commun`, 45 leçons / 56 TP restants, dont 45 `P1`)

| Niveau | Filière | Couvert (strict) | Spirale | Chapitres `P1` prioritaires restants (IDs officiels) |
|---|---|---:|---:|---|
| **1AC** | `Commun` | **2 / 21** | 5 TP | **Mesures** : volume (`1ac-phys-volume`), masse & balance (`1ac-phys-masse`), pression atmosphérique & gaz (`1ac-phys-pression`). **Chimie** : eau, mélanges, dissolution, séparation (`1ac-chim-melanges`, `1ac-chim-dissolution`, `1ac-chim-separation-melanges`). **Électricité** : montages série/dérivation (`1ac-phys-types-montages`), courant continu, tension, résistance, loi des nœuds (`1ac-phys-loi-noeuds`), loi d'additivité des tensions (`1ac-phys-loi-additivite-tensions`). *(Couverts : `1ac-phys-changements-etat`, `1ac-phys-masse-volumique`)* |
| **2AC** | `Commun` | **2 / 16** | 4 TP | **Chimie** : propriétés de l'air (`2ac-chim-proprietes-air`), molécules/atomes (`2ac-chim-molecules-atomes`), lois de la réaction chimique (`2ac-chim-lois-reaction-chimique`). **Optique** : propagation rectiligne (`2ac-phys-propagation-lumiere` — couvert en spirale via `light-shadows`), lentilles minces & formation d'image (`2ac-phys-lentilles-minces`, `2ac-phys-image-lentille-convergente`). **Électricité** : courant alternatif sinusoïdal (`2ac-phys-courant-alternatif-sinusoidal`), installation domestique (`2ac-phys-installation-electrique-domestique`). *(Couverts : `2ac-phys-dispersion-lumiere`, `2ac-chim-combustions`)* |
| **3AC** | `Commun` | **3 / 15** | 3 TP | **Chimie (Examen régional)** : matériaux & atomes/ions (`3ac-chim-materiaux-electricite-atomes`), réactions des matériaux avec l'air (`3ac-chim-reactions-materiaux-air`), action des acides/bases sur métaux (`3ac-chim-reactions-materiaux-solutions`), **tests de reconnaissance des ions** (`3ac-chim-tests-reconnaissance-ions`). **Mécanique** : mouvement/repos (`3ac-phys-mouvement-repos`), vitesse moyenne (`3ac-phys-vitesse-moyenne`), forces & équilibre à 2 forces (`3ac-phys-actions-mecaniques-forces`, `3ac-phys-equilibre-corps-deux-forces`). **Électricité** : puissance & énergie électriques (`3ac-phys-puissance-electrique`, `3ac-phys-energie-electrique`). *(Couverts : `3ac-phys-loi-ohm`, `3ac-phys-poids-et-masse`, `3ac-chim-solutions-acides-basiques`)* |

### 3.3 Cycle Lycée — Tronc Commun (`TCS` / `TCT`, 20 leçons / 25 TP restants, dont 17 `P1`)

| Niveau | Filières | Couvert (strict) | Spirale | Chapitres `P1` prioritaires restants (IDs officiels) |
|---|---|---:|---:|---|
| **TC** | `TCS`, `TCT` | **3 / 23** | 6 TP | **Mécanique** : gravitation universelle (`tc-phys-gravitation-universelle`), principe d'inertie (`tc-phys-principe-inertie`), équilibre d'un solide soumis à 3 forces (`tc-phys-equilibre-trois-forces`), équilibre autour d'un axe fixe / moment (`tc-phys-equilibre-axe-fixe`). **Électricité** : dipôles passifs (`tc-phys-dipoles-passifs`), dipôle actif / point de fonctionnement (`tc-phys-dipole-actif`), électronique `TCT` (`tc-phys-transistor`, `tc-phys-amplificateur-operationnel` — `to-verify`). **Chimie** : extraction/séparation/CCM (`tc-chim-extraction-separation-identification`), modèle de l'atome & géométrie des molécules (`tc-chim-modele-atome`, `tc-chim-geometrie-molecules`), **mole & quantité de matière** (`tc-chim-mole-quantite-matiere`), bilan de matière / tableau d'avancement (`tc-chim-transformation-bilan-matiere`). *(Couverts : `tc-phys-association-conducteurs-ohmiques`, `tc-phys-equilibre-deux-forces`, `tc-chim-concentration-molaire`)* |

### 3.4 Cycle Lycée — 1ère Année Baccalauréat (`Sc. Ex` / `SM`, 23 leçons / 27 TP restants, dont 18 `P1`)

La **1BAC** compte désormais **4 leçons principales couvertes (`4/27`)** et **6 TP accessibles en spirale** (`thin-lens`, `work-kinetic-energy`, `laplace-force`, `magnetic-field-solenoid`, `molar-concentration`, `acid-base-titration`).

| Domaine | Filières | Chapitres `P1` prioritaires restants (IDs officiels) |
|---|---|---|
| **Mécanique & Énergie** | `Sc. Ex`, `SM` | Rotation autour d'un axe fixe (`1bac-phys-rotation-axe-fixe`), **travail et puissance d'une force** (`1bac-phys-travail-puissance-force`), **énergie potentielle de pesanteur & énergie mécanique** (`1bac-phys-travail-energie-potentielle-pesanteur`). |
| **Électrostatique & Électricité** | `SM` *(électrostat.)* / `Sc. Ex & SM` | Champ & énergie potentielle électrostatiques (`1bac-phys-champ-electrostatique`, `1bac-phys-energie-potentielle-electrostatique` — `SM`), transfert d'énergie et comportement global d'un circuit (`1bac-phys-transfert-energie-circuit`, `1bac-phys-comportement-global-circuit`). |
| **Magnétisme** | `Sc. Ex`, `SM` | **Champ magnétique (aimants, boussole, spectre)** (`1bac-phys-champ-magnetique`). *(Déjà couverts : `1bac-phys-champ-magnetique-courant`, `1bac-phys-forces-electromagnetiques-laplace`)* |
| **Optique** | `Sc. Ex`, `SM` | Miroir plan (`1bac-phys-miroir-plan`), instruments d'optique (`1bac-phys-instruments-optique` — `P2`/`to-verify`). |
| **Chimie physique & analytique** | `Sc. Ex`, `SM` | Concentration d'électrolytes (`1bac-chim-concentration-electrolytes`), suivi d'une transformation & tableau d'avancement (`1bac-chim-suivi-transformation-chimique`), **conductance et conductivité (loi de Kohlrausch)** (`1bac-chim-conductance-conductivite`), **réactions d'oxydo-réduction** (`1bac-chim-reactions-oxydoreduction`), **dosages directs (redox & conductimétrique)** (`1bac-chim-dosages-directs`). |
| **Chimie organique** | `Sc. Ex`, `SM` | **Molécules organiques & squelettes carbonés (alcanes, alcènes, isomérie)** (`1bac-chim-molecules-squelettes-carbones`), **groupes caractéristiques & réactivité des alcools** (`1bac-chim-groupes-caracteristiques-reactivite`). |

### 3.5 Cycle Lycée — 2ème Année Baccalauréat (`PC` / `SVT` / `SM`, 13 leçons / 19 TP restants, dont 7 `P1`)

La **2BAC** franchit le cap de la majorité des chapitres : **55,2 % des leçons (`16/29`)** et **47,2 % des TP (`17/36`)** sont déjà opérationnels en 3D (avec `kepler-satellites`, `electrolysis` et `esterification-hydrolysis` nouvellement livrés). Pour finaliser 100 % des exigences du Baccalauréat national :

| Domaine | Filières | Chapitres prioritaires restants (IDs officiels) |
|---|---|---|
| **Ondes & Nucléaire** | `PC`, `SVT`, `SM` | **Ondes mécaniques progressives & retard $\tau$** (`2bac-phys-ondes-mecaniques-progressives`, `P1`), noyaux, défaut de masse & énergie de liaison (`2bac-phys-noyaux-masse-energie`, `P2`), ondes électromagnétiques (`2bac-phys-ondes-electromagnetiques`, `PC`/`SM`). |
| **Mécanique** | `PC`, `SVT`, `SM` | **Lois de Newton sur plan incliné/horizontal** (`2bac-phys-lois-de-newton`, `P1` — commun), mouvement de rotation d'un solide (`2bac-phys-rotation-solide`, `PC`/`SM`), aspects énergétiques des oscillations (`2bac-phys-aspects-energetiques-oscillations`), atome et mécanique de Newton (`2bac-phys-atome-mecanique-newton`). |
| **Chimie** | `PC`, `SVT`, `SM` | **Transformations rapides/lentes** (`2bac-chim-transformations-rapides-lentes`, `P1`), **transformations non totales / taux d'avancement final $\tau$** (`2bac-chim-transformations-deux-sens`, `P1`), état d'équilibre & quotient de réaction $Q_r$ (`2bac-chim-etat-equilibre-systeme`), réactions acido-basiques & $pK_a$ (`2bac-chim-reactions-acido-basiques`), critère d'évolution spontanée (`2bac-chim-evolution-spontanee`), **contrôle de l'évolution (anhydrides, saponification)** (`2bac-chim-controle-evolution-systemes`, `P1` — `PC`/`SM`, `to-verify`). |

---

## 4. Protocole de validation institutionnelle (Inspection Pédagogique MEN)

Ce protocole permet à un **inspecteur pédagogique du Ministère de l'Éducation Nationale (MEN)** ou à un comité académique régional (AREF) de vérifier objectivement la conformité scientifique, didactique et technique de chaque TP.

### Étape 1 — Contrôle automatisé d'intégrité et de stabilité numérique (Vitest)
Exécuter la suite de tests automatisés avant toute homologation :

```powershell
npm test
# ou : npx vitest run
```

Les deux suites automatisées valident **205 assertions** sans aucune erreur :
- **[src/__tests__/labs.test.ts](../src/__tests__/labs.test.ts) (`137` tests)** :
  1. **Intégrité du catalogue** : unicité exacte des **34 `lab.id`** dans `ALL_LABS`.
  2. **Traçabilité officielle** : chaque `lab.curriculumId` existe textuellement dans le fichier `officialFile` correspondant sous `docs/curriculum/`.
  3. **Complétude bilingue FR/AR** : aucune chaîne vide dans les 34 fiches de cours (`ALL_COURSE_SHEETS` : `summary`, `objectives ≥ 2`, `keyPoints ≥ 1`, `observations ≥ 2`, `interpretations ≥ 1`, `toTest ≥ 2`).
  4. **Validité des défis « Application Réelle » (`ALL_REAL_WORLD`)** : `presetParams` strictement dans `[min, max]`, défi **non résolu** à l'état initial (`checkGoal(presetParams).passed === false`), et **prouvé solvable** dans les bornes manipulables.
  5. **Stabilité numérique SI** : absence totale de `NaN`, `Infinity`, `undefined` ou points non finis aux défauts, bornes `min`/`max`, `presetParams` et 100 % des scénarios (`t = 0`, `1,5`, `10 s`).
- **[src/__tests__/numericalValidation.test.ts](../src/__tests__/numericalValidation.test.ts) (`68` tests)** :
  - **2 tests par TP × 34 TP** validant l'exactitude analytique des formules SI en Mode Labo (loi d'Ohm, RC/RL/RLC, Thalès, loi des moments, TEC, solénoïde $B=\mu_0 n I$, 3ᵉ loi de Kepler $T^2/r^3$, Faraday, masse volumique, dilution pH, Hooke, concentration molaire, équilibre $K=4$ d'estérification) ainsi que les solutions exactes des 34 défis « Application Réelle ».

### Étape 2 — Grille de vérification manuelle par TP (Classe & Didactique)
Pour chaque TP audité dans l'interface web (`npm run dev` ou déploiement autonome `DEPLOY.md`), l'inspecteur suit le parcours en 6 points :
1. **Filtrage Profil & Double Espace** : Sur `WelcomeScreen`, tester le basculement **Espace Élève / Espace Professeur**, la sélection Cycle/Niveau/Filière (`1AP`–`2BAC`) et la bascule **FR ↔ العربية (RTL)**.
2. **Outils Enseignant (`TeacherPanel`)** : Activer **Mode Projection (DataShow)** et **Masquer résultats**, vérifier le floutage des résultats/courbes pour le calcul au tableau, tester l'impression de la Fiche TP et la copie Markdown.
3. **Vérification des scénarios (`Mode Labo`)** : Cliquer sur chaque scénario préconfiguré et comparer les sorties aux valeurs analytiques SI (ex. `kepler-satellites` : $h = 35\,600\text{ km} \Rightarrow T \approx 23{,}77\text{ h}$, $T^2/r^3 = 9{,}90 \times 10^{-14}\text{ s}^2/\text{m}^3$ ; `esterification-hydrolysis` : équimolaire 1:1 $\Rightarrow r = 66{,}7\ \%$, excès 1:5 $\Rightarrow r = 94{,}5\ \%$).
4. **Cohérence visuelle 3D** : Confirmer la réactivité immédiate du matériel 3D réaliste (anneaux CEI de la résistance, écran de l'oscilloscope, couleur de flamme du bec Bunsen, orientation des 8 boussoles autour du solénoïde, niveau d'eau/flottaison, reflux et bulles d'ébullition).
5. **Validation du défi (`Application Réelle`) & Progression Élève** : Vérifier que le défi démarre non atteint, le résoudre et constater l'incrémentation automatique de la barre de progression et du badge trophée dans `StudentIntuitionCard`.
6. **Cahier de Labo, Calculatrice SI, Cours & Quiz Examen** : Enregistrer au moins 2 mesures dans `LabNotebook`, exporter le compte-rendu Markdown, tester une constante dans `SciCalculator`, relire la fiche de cours et compléter le **Quiz Examen** dans `CourseModal`.

### Étape 3 — Levée des 25 points `to-verify` recensés dans `AUDIT.md`
Avant publication officielle à l'échelle nationale, l'inspection pédagogique statue sur les **25 leçons `to-verify`** listées à la section 6 de [docs/curriculum/AUDIT.md](curriculum/AUDIT.md), en priorité sur les **4 leçons (5 TP) déjà implémentées en 3D** :
- `tc-chim-concentration-molaire` (`molar-concentration`) : confirmer le positionnement exact S1/S2 selon les établissements (`TC`).
- `2bac-phys-modulation-amplitude` (`amplitude-modulation`) : confirmer la portée exacte et les allègements éventuels entre `PC` et `SM`.
- `2bac-phys-mouvements-plans` (`projectile`) : le mouvement d'un projectile est commun (`PC`/`SVT`/`SM`), confirmer l'extension particule chargée dans $\vec{E}$ et $\vec{B}$ (`PC`/`SM` vs `SVT`).
- `2bac-phys-systemes-oscillants` (`elastic-pendulum`, `simple-pendulum`) : confirmer le niveau d'exigence exact en `SVT` sur le pendule simple/pesant/torsion par rapport au pendule élastique.

Les **21 autres points `to-verify`** (notamment `1ap` titres de manuels, `tc` électronique `transistor`/`AO`, `1bac` `énergie interne` et `champ électrostatique` `SM`, `2bac` `contrôle de l'évolution`) seront arbitrés avant le développement des lots correspondants.
