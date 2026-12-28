# Index du Curriculum Marocain — Laboratoire Virtuel 3D (Open Source)

Base documentaire de référence alignée sur le **programme officiel marocain** de **Physique-Chimie (`الفيزياء والكيمياء`)** et d'**Éveil Scientifique (`النشاط العلمي`)** (parcours FR / AR BIOF), de la **1ère année primaire (1AP)** à la **2ème année Baccalauréat (2BAC)**.

> **Phase actuelle** : Documentation & spécifications uniquement. Aucun code (React, TypeScript, Vite, Three.js) n'a été créé.

---

## 1. Tableau récapitulatif global

| Cycle | Niveau | Fichier | Leçons | TP simulables | P1 | P2 | P3 | `verified` (leçons) | `to-verify` (leçons) |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Primaire | 1AP | [1ap.md](primaire/1ap.md) | 4 | 4 | 3 | 1 | 0 | 0 | 4 |
| Primaire | 2AP | [2ap.md](primaire/2ap.md) | 6 | 6 | 5 | 1 | 0 | 5 | 1 |
| Primaire | 3AP | [3ap.md](primaire/3ap.md) | 6 | 7 | 6 | 1 | 0 | 5 | 1 |
| Primaire | 4AP | [4ap.md](primaire/4ap.md) | 6 | 6 | 6 | 0 | 0 | 6 | 0 |
| Primaire | 5AP | [5ap.md](primaire/5ap.md) | 6 | 6 | 6 | 0 | 0 | 6 | 0 |
| Primaire | 6AP | [6ap.md](primaire/6ap.md) | 6 | 6 | 6 | 0 | 0 | 6 | 0 |
| Collège | 1AC | [1ac.md](college/1ac.md) | 21 | 26 | 22 | 4 | 0 | 19 | 2 |
| Collège | 2AC | [2ac.md](college/2ac.md) | 16 | 19 | 14 | 4 | 1 | 15 | 1 |
| Collège | 3AC | [3ac.md](college/3ac.md) | 15 | 18 | 16 | 1 | 1 | 14 | 1 |
| Lycée | TC (TCS/TCT) | [tc.md](lycee/tc.md) | 23 | 28 | 20 | 7 | 1 | 19 | 4 |
| Lycée | 1BAC (Sc. Ex / SM) | [1bac.md](lycee/1bac.md) | 27 | 31 | 22 | 7 | 2 | 23 | 4 |
| Lycée | 2BAC (PC / SVT / SM) | [2bac.md](lycee/2bac.md) | 29 | 36 | 23 | 12 | 1 | 22 | 7 |
| **TOTAL** | **12 niveaux** | **12 fichiers** | **165** | **193** | **149** | **38** | **6** | **140** | **25** |

*Note Primaire* : Les unités purement SVT (corps humain, animaux, plantes, environnement) sont volontairement exclues des fiches TP 3D afin de garder le laboratoire centré sur la matière, la physique, la chimie, l'énergie, l'optique, l'électricité et la mécanique simple.

---

## 2. Arborescence de la base documentaire

```text
maroc-virtuallab/
├── .agents/
│   ├── orchestrator-curriculum.md
│   ├── research-primaire.md
│   ├── research-college.md
│   ├── research-lycee-tc.md
│   ├── research-lycee-1bac.md
│   ├── research-lycee-2bac.md
│   └── spec-auditor.md
└── docs/
    └── curriculum/
        ├── 00-index.md
        ├── AUDIT.md
        ├── primaire/
        │   ├── 1ap.md
        │   ├── 2ap.md
        │   ├── 3ap.md
        │   ├── 4ap.md
        │   ├── 5ap.md
        │   └── 6ap.md
        ├── college/
        │   ├── 1ac.md
        │   ├── 2ac.md
        │   └── 3ac.md
        └── lycee/
            ├── tc.md
            ├── 1bac.md
            └── 2bac.md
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

### Statuts de vérification
- `verified` : Intitulé, positionnement et contenu conformes aux orientations pédagogiques officielles et aux manuels marocains courants.
- `to-verify` : Intitulé exact, découpage S1/S2 ou portée filière à confirmer manuellement (aucun intitulé inventé).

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

## 5. Audit & validation

Le rapport d'audit complet (doublons, cohérence des équations/unités SI, points `to-verify` et planification par lots `Batch 1`, `Batch 2`, etc.) est généré dans [AUDIT.md](AUDIT.md).
