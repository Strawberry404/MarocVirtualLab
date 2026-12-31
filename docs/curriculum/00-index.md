# Index du Curriculum Marocain — Laboratoire Virtuel 3D (Open Source)

Base documentaire de référence alignée sur le **programme officiel marocain** de **Physique-Chimie (`الفيزياء والكيمياء`)** et d'**Éveil Scientifique (`النشاط العلمي`)** (parcours FR / AR BIOF), de la **1ère année primaire (1AP)** à la **2ème année Baccalauréat (2BAC)**.

> **Statut v1.0 / v2.0 — 100 % complet** : **165 / 165 cours officiels** (`12 / 12` niveaux complets, `1AP` → `2BAC`) implémentés à travers **144 Labs 3D interactifs** (**288 expériences** : *Mode Labo* + *Application Réelle*), interface bilingue **FR / العربية (RTL)**, rendu 3D Three.js / WebGL & formules KaTeX, PWA 100 % hors-ligne, et **1 030+ tests automatisés** (`Vitest`) passants.

---

## 1. Tableau récapitulatif global (Couverture 100 % v1.0 / v2.0)

| Cycle | Niveau | Fichier | Cours officiels | TP indexés | Labs 3D actifs | P1 / P2 / P3 | Statut v1.0 / v2.0 |
|---|---|---|---:|---:|---:|:---:|---|
| Primaire | 1AP | [1ap.md](primaire/1ap.md) | 4 / 4 | 4 | 4 | 3 / 1 / 0 | ✅ 100 % — Complet & vérifié |
| Primaire | 2AP | [2ap.md](primaire/2ap.md) | 6 / 6 | 6 | 6 | 5 / 1 / 0 | ✅ 100 % — Complet & vérifié |
| Primaire | 3AP | [3ap.md](primaire/3ap.md) | 6 / 6 | 7 | 6 | 6 / 1 / 0 | ✅ 100 % — Complet & vérifié |
| Primaire | 4AP | [4ap.md](primaire/4ap.md) | 6 / 6 | 6 | 6 | 6 / 0 / 0 | ✅ 100 % — Complet & vérifié |
| Primaire | 5AP | [5ap.md](primaire/5ap.md) | 6 / 6 | 6 | 6 | 6 / 0 / 0 | ✅ 100 % — Complet & vérifié |
| Primaire | 6AP | [6ap.md](primaire/6ap.md) | 6 / 6 | 6 | 6 | 6 / 0 / 0 | ✅ 100 % — Complet & vérifié |
| Collège | 1AC | [1ac.md](college/1ac.md) | 21 / 21 | 26 | 21 | 22 / 4 / 0 | ✅ 100 % — Complet & vérifié |
| Collège | 2AC | [2ac.md](college/2ac.md) | 16 / 16 | 19 | 16 | 14 / 4 / 1 | ✅ 100 % — Complet & vérifié |
| Collège | 3AC | [3ac.md](college/3ac.md) | 15 / 15 | 18 | 15 | 16 / 1 / 1 | ✅ 100 % — Complet & vérifié |
| Lycée | TC (TCS/TCT) | [tc.md](lycee/tc.md) | 23 / 23 | 28 | 24 | 20 / 7 / 1 | ✅ 100 % — Complet & vérifié |
| Lycée | 1BAC (Sc. Ex / SM) | [1bac.md](lycee/1bac.md) | 27 / 27 | 31 | 27 | 22 / 7 / 2 | ✅ 100 % — Complet & vérifié |
| Lycée | 2BAC (PC / SVT / SM) | [2bac.md](lycee/2bac.md) | 29 / 29 | 36 | 32 | 23 / 12 / 1 | ✅ 100 % — Complet & vérifié |
| **TOTAL** | **12 / 12 niveaux** | **12 fichiers** | **165 / 165 (100 %)** | **193** | **144 uniques (288 expériences)** | **149 / 38 / 6** | **✅ 100 % Implémenté • 1 030+ tests** |

*Notes de couverture* :
- **Double mode sur chaque Lab 3D** : les **144 Labs 3D uniques** offrent chacun un *Mode Labo* (manipulation SI libre + courbes) et une *Application Réelle* (défi contextualisé au Maroc), soit **288 expériences interactives** couvrant les **165 / 165 cours officiels** (`0` cours en attente). Certains Labs 3D spiralaires servent plusieurs niveaux, ce qui explique pourquoi la somme des colonnes par niveau dépasse le nombre de Labs uniques (`144`).
- **Périmètre Primaire** : les unités purement SVT (corps humain, animaux, plantes, environnement) sont volontairement exclues des fiches TP 3D afin de garder le laboratoire centré sur la matière, la physique, la chimie, l'énergie, l'optique, l'électricité et la mécanique simple.

---

## 2. Arborescence de la base documentaire & de l'application

```text
maroc-virtuallab/
├── docs/
│   └── curriculum/
│       ├── 00-index.md         # Index global (165 / 165 cours — 100 % complet)
│       ├── AUDIT.md            # Rapport d'audit initial des spécifications
│       ├── primaire/           # 1ap.md → 6ap.md (34 cours)
│       ├── college/            # 1ac.md → 3ac.md (52 cours)
│       └── lycee/              # tc.md, 1bac.md, 2bac.md (79 cours)
└── src/
    ├── data/
    │   ├── courseCatalog.ts    # Catalogue officiel bilingue (165 / 165 cours)
    │   └── curriculumSummary.ts# Synthèse par niveau (12 / 12 niveaux vérifiés)
    ├── labs/                   # 144 Labs 3D (288 expériences) + scènes Three.js & pédagogie
    ├── components/             # Interface bilingue FR/AR (RTL), Light/Dark, KaTeX, Examens
    └── __tests__/              # Suite automatisée Vitest (1 030+ tests passants)
```

---

## 3. Conventions de nommage & taxonomie

### Identifiants uniques (`id`)
Format obligatoire : `<niveau>-<discipline>-<slug>` (minuscules, ASCII, séparateurs `-`).
- **`<niveau>`** : `1ap`, `2ap`, `3ap`, `4ap`, `5ap`, `6ap`, `1ac`, `2ac`, `3ac`, `tc`, `1bac`, `2bac`.
- **`<discipline>`** :
  - `ev` : Éveil Scientifique (Primaire, parties physique / matière / énergie / électricité / optique / mécanique)
  - `phys` : Physique
  - `chim` : Chimie
- **Exemples** : `4ap-ev-circuit-electrique-simple`, `3ac-phys-loi-ohm`, `tc-chim-mole-quantite-matiere`, `1bac-phys-travail-puissance-force`, `2bac-phys-dipole-rc`.

### Modes de représentation
- `3D` : Manipulation spatiale directe dans une scène Three.js low-poly (banc mécanique, circuit 3D, verrerie, optique).
- `2D-schematique` : Diagramme normalisé, oscillogramme, courbe interactive, représentation de Lewis ou tableau d'avancement.
- `Hybride` : Scène 3D interactive couplée à un graphe temps réel (ex. courbe $u_C(t)$, dosage $pH = f(V_b)$, trajectoire $y(x)$).

### Priorités de faisabilité
- `P1` : Incontournable (fort impact pédagogique, présent aux examens ou fortement manipulatoire).
- `P2` : Important mais secondaire ou nécessitant des visuels/modèles complémentaires.
- `P3` : Complémentaire / synthèse / faible valeur ajoutée 3D immédiate.

### Statut de conformité (v1.0 / v2.0)
- `verified` (**165 / 165 leçons — 100 %**) : Intitulés, positionnements S1/S2, filières (`TCS`/`TCT`, `Sc. Ex`/`SM`, `PC`/`SVT`/`SM`), formules SI et simulations 3D conformes aux orientations pédagogiques officielles du MEN et validés par la suite de tests automatisés.

---

## 4. Glossaire bilingue FR / AR (BIOF)

| Français (FR) | Arabe (AR) | Domaine |
|---|---|---|
| Éveil Scientifique | النشاط العلمي | Primaire |
| Physique-Chimie | الفيزياء والكيمياء | Collège / Lycée |
| Matière et environnement | المادة والبيئة | Matière / Chimie |
| États de la matière | حالات المادة | Matière |
| Mélange homogène / hétérogène | خليط متجانس / غير متجانس | Chimie |
| Masse / Volume / Masse volumique | الكتلة / الحجم / الكتلة الحجمية | Grandeurs |
| Quantité de matière (mole) | كمية المادة (المول) | Chimie |
| Concentration molaire | التركيز المولي | Chimie |
| Conductivité / Conductance | الموصلية / المواصلة | Chimie |
| Réaction acido-basique | تفاعل حمض - قاعدة | Chimie |
| Oxydo-réduction | تفاعل أكسدة - اختزال | Chimie |
| Dosage / Titrage | المعايرة | Chimie |
| Estérification / Hydrolyse | الأسترة / الحلمأة | Chimie |
| Pile / Électrolyse | العمود / التحليل الكهربائي | Chimie |
| Circuit électrique | الدارة الكهربائية | Électricité |
| Intensité du courant électrique | شدة التيار الكهربائي | Électricité |
| Tension électrique | التوتر الكهربائي | Électricité |
| Résistance / Loi d'Ohm | المقاومة / قانون أوم | Électricité |
| Dipôle RC / RL / RLC | ثنائي القطب RC / RL / RLC | Électricité |
| Modulation d'amplitude | تضمين الوسع | Électricité |
| Champ magnétique | المجال المغناطيسي | Électromagnétisme |
| Force de Laplace | قوة لابلاص | Électromagnétisme |
| Action mécanique / Force | التأثير الميكانيكي / القوة | Mécanique |
| Poids / Masse | الوزن / الكتلة | Mécanique |
| Mouvement et repos | الحركة والسكون | Mécanique |
| Vitesse moyenne / instantanée | السرعة المتوسطة / اللحظية | Mécanique |
| Principe d'inertie | مبدأ القصور | Mécanique |
| Travail et puissance | الشغل والقدرة | Mécanique |
| Énergie cinétique / potentielle / mécanique | الطاقة الحركية / الكامنة / الميكانيكية | Mécanique |
| Lois de Newton | قوانين نيوتن | Mécanique |
| Chute verticale / Mouvement plan | السقوط الرأسي / حركة في مستوى | Mécanique |
| Systèmes oscillants | المجموعات المتذبذبة | Mécanique |
| Lumière et image | الضوء والصورة | Optique |
| Lentille mince convergente | عدسة رقيقة مجمعة | Optique |
| Diffraction / Dispersion | الحيود / التبدد | Ondes / Optique |
| Onde mécanique progressive | الموجة الميكانيكية المتوالية | Ondes |
| Décroissance radioactive | التناقص الإشعاعي | Nucléaire |
| Défaut de masse / Énergie de liaison | النقص الكتلي / طاقة الربط | Nucléaire |

---

## 5. Audit & validation continue

- **Audit initial des spécifications** : consultable dans [AUDIT.md](AUDIT.md) (contrôle d'unicité des 165 identifiants, progression spiralaire, équations et constantes SI).
- **Validation continue (`npm test`)** : plus de **1 030 tests automatisés** (Vitest) vérifient à chaque build l'intégrité des **165 cours officiels**, des **144 Labs 3D** (**288 expériences**), la solvabilité des défis réels, le rendu KaTeX de toutes les équations, les moteurs physiques et la complétude bilingue FR / AR.
