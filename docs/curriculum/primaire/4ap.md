# Programme Marocain — Éveil Scientifique (`النشاط العلمي`) — 4ème Année Primaire (4AP)

> **Note de périmètre (Laboratoire Virtuel Physique-Chimie)** : Ce document couvre exclusivement les unités **Sciences Physiques** du curriculum révisé 2021 (**المنهاج المنقح - 2021**) : **Unité 2** (*Classification de la matière, ses propriétés et ses transformations*, incluant *Lumière et couleurs*) et **Unité 4** (*Formes et modes de transfert d'énergie — Forces et mouvement*, incluant chaleur, électricité et machines simples). Les unités purement **SVT** (Unité 1, Unité 3, Unité 5) et **Terre/Espace** (Unité 6) sont **exclues** des fiches TP 3D. Références nationales consultées : *Al Mounir* (`المنير في النشاط العلمي`), *Al Mourchid* (`المرشد في النشاط العلمي`), *Fadaa* (`فضاء النشاط العلمي`).

---

## Leçon 1 : Classification et propriétés de la matière (solide, liquide, gaz)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 4ème année primaire (`4AP` / 4AEP)
- **Semestre** : `S1` (Unité 2 : *Classification de la matière, ses propriétés et ses transformations*)
- **Unité / Domaine** : Matière et propriétés (`تصنيف المادة وخصائصها وتغيراتها`)
- **Titre officiel (FR)** : Classification et propriétés de la matière
- **Titre officiel (AR)** : تصنيف وخواص المادة (الصلبة والسائلة والغازية)
- **ID unique** : `4ap-ev-classification-matiere`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Comparer les propriétés macroscopiques des trois états : **solide** (volume et forme propres), **liquide** (volume propre, sans forme propre), **gaz** (ni forme ni volume propres).
- Mesurer une **masse** avec une balance (en `g` / `kg`) et un **volume** de liquide avec une éprouvette graduée (en `mL` / `L`).

### 3. Cartographie des expériences / TP simulables

#### TP 1.1 : Mesure de la masse (balance à double plateau / électronique) et du volume (éprouvette)
- **Nom exact du TP / de la manipulation** : Déterminer la masse et le volume de différents corps
- **Hypothèse / Problématique** : Un objet plus grand est-il toujours plus lourd ? Comment mesurer la masse et le volume avec précision ?
- **Matériel virtuel à modéliser en 3D** : Balance à deux plateaux (avec masses marquées `10 g` à `500 g`) + bascule optionnelle vers balance électronique, éprouvette graduée (`0` à `250 mL`), échantillons (cube bois, bloc fer, eau, huile, bille).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Objet testé : `Cube bois` | `Cube fer` | `Cube aluminium` | `Eau` | `Huile`
  - Volume de l'échantillon `V` : `20 cm^3` à `100 cm^3` (`2e-5` à `1e-4 m^3`)
  - Masse marquée ajoutée sur le plateau droit `m_ref` : `10 g` à `1000 g`
- **Grandeurs mesurables / observables (Outputs)** :
  - Inclinaison du fléau de la balance et équilibre atteint.
  - Masse `m` (en `g` et `kg`).
  - Niveau d'eau initial `V_1` et final `V_2` dans l'éprouvette (méthode par déplacement d'eau : `V = V_2 - V_1`).
- **Modèle mathématique & équations exactes** :
  - `m = rho * V` avec masses volumiques de référence (SI) : fer `7870 kg/m^3`, aluminium `2700 kg/m^3`, eau `1000 kg/m^3`, huile `920 kg/m^3`, bois (pin) `550 kg/m^3`.
  - Volume par déplacement : `V_solide = V_2 - V_1`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer deux cubes de même volume (`50 cm^3`), bois (`27.5 g`) et fer (`393.5 g`).
  2. Mesurer le volume d'un solide immergé dans `100 mL` d'eau : lire `V_2` et soustraire `100 mL`.
  3. Équilibrer la balance à deux plateaux avec des masses marquées pour trouver la masse d'un flacon d'huile.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 2 : Les changements d'état de la matière

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 4ème année primaire (`4AP` / 4AEP)
- **Semestre** : `S1` (Unité 2 : *Classification de la matière, ses propriétés et ses transformations*)
- **Unité / Domaine** : Matière et transformations (`تغيرات المادة`)
- **Titre officiel (FR)** : Les transformations de la matière (changements d'état et dissolution)
- **Titre officiel (AR)** : تغيرات المادة
- **ID unique** : `4ap-ev-changements-etat`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Nommer les quatre changements d'état usuels de l'eau : **fusion**, **solidification**, **vaporisation / évaporation**, **condensation / liquéfaction**.
- Distinguer une **transformation physique** (réversible, sans nouvelle substance) d'une **transformation chimique** simple (ex. combustion / rouille — approche introductive).

### 3. Cartographie des expériences / TP simulables

#### TP 2.1 : Cycle complet des changements d'état de l'eau (chauffage et refroidissement)
- **Nom exact du TP / de la manipulation** : Suivre la température de l'eau de `-20 °C` à `120 °C` (courbe de chauffe)
- **Hypothèse / Problématique** : Que devient la température de l'eau lorsqu'on continue à la chauffer pendant qu'elle fond ou qu'elle bout ?
- **Matériel virtuel à modéliser en 3D** : Bécher/ballon transparent sur plaque chauffante réglable, thermomètre digital + colonne d'alcool, couvercle froid optionnel pour observer la condensation en gouttelettes, graphe `T(t)` temps réel.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Puissance de chauffage / refroidissement `P` : `-200 W` (froid) à `+500 W` (chauffage)
  - Masse d'eau `m` : `0.10 kg` à `0.50 kg`
  - Vitesse de simulation : `1x` à `10x`
- **Grandeurs mesurables / observables (Outputs)** :
  - État présent (`Solide`, `Solide+Liquide`, `Liquide`, `Liquide+Gaz`, `Gaz`).
  - Température `T` (en `°C`) et courbe `T(t)` montrant les **paliers à `0 °C` et `100 °C`**.
  - Phénomènes visuels : fonte de la glace, bulles d'ébullition, buée/vapeur et gouttelettes de condensation.
- **Modèle mathématique & équations exactes** :
  - Enthalpie massique (eau pure à pression normale `1 atm`) :
    - `c_glace = 2090 J/(kg·K)`, `L_fusion = 334000 J/kg` (à `0 °C`)
    - `c_eau = 4185 J/(kg·K)`, `L_vap = 2260000 J/kg` (à `100 °C`)
    - `dH = P * dt` ; `T` et fractions massiques déduites directement de l'enthalpie spécifique `h = H / m`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Chauffer de la glace depuis `-10 °C` jusqu'à l'ébullition : repérer les deux paliers à `0 °C` et `100 °C`.
  2. Doubler la masse d'eau (`0.2 kg` → `0.4 kg`) et constater que le chauffage prend deux fois plus de temps.
  3. Activer le couvercle froid au-dessus de la vapeur pour observer la condensation.
- **Mode de représentation recommandé** : `Hybride` (3D + courbe `T(t)`)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 3 : La lumière et les couleurs

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 4ème année primaire (`4AP` / 4AEP)
- **Semestre** : `S1` (Unité 2 : *Matière et lumière*)
- **Unité / Domaine** : Optique simple (`الضوء والألوان`)
- **Titre officiel (FR)** : La lumière et les couleurs
- **Titre officiel (AR)** : الضوء والألوان
- **ID unique** : `4ap-ev-lumiere-couleurs`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Savoir que la **lumière blanche** est composée de plusieurs couleurs (spectre / arc-en-ciel : rouge, orange, jaune, vert, bleu, indigo, violet).
- Comprendre comment un **prisme** décompose la lumière blanche (dispersion) et comment des **filtres colorés** ou le **disque de Newton** illustrent la synthèse des couleurs.

### 3. Cartographie des expériences / TP simulables

#### TP 3.1 : Décomposition de la lumière blanche par un prisme et filtres colorés
- **Nom exact du TP / de la manipulation** : Décomposer un faisceau lumineux avec un prisme en verre et tester des filtres RVB
- **Hypothèse / Problématique** : La lumière blanche est-elle vraiment « blanche » ou contient-elle d'autres couleurs ?
- **Matériel virtuel à modéliser en 3D** : Banc optique sombre, lampe émettrice de lumière blanche, fente fine, prisme triangulaire en verre, filtres transparents (rouge, vert, bleu), écran blanc de projection.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mode : `Prisme (dispersion)` | `Filtres colorés` | `Disque de Newton`
  - Angle d'incidence sur le prisme `i` : `30°` à `65°`
  - Filtre interposé : `Aucun` | `Rouge` | `Vert` | `Bleu` | `Jaune`
  - Vitesse du disque de Newton : `0` à `1200 tr/min`
- **Grandeurs mesurables / observables (Outputs)** :
  - Faisceau dispersé en arc-en-ciel sur l'écran (avec filtrage des couleurs absorbées).
  - Fusion perceptive en blanc/gris clair lorsque le disque de Newton tourne vite.
- **Modèle mathématique & équations exactes** :
  - Loi de Snell-Descartes appliquée à 7 longueurs d'onde représentatives (`lambda` de `400 nm` à `700 nm`).
  - Indice de réfraction simplifié (loi de Cauchy) : `n(lambda) = A + B / lambda^2` (verre crown : `A = 1.504`, `B = 4.2e-15 m^2`).
  - Filtre coloré : transmission multiplicative des composantes RVB.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Envoyer un faisceau blanc sur le prisme et repérer l'ordre des couleurs (rouge moins dévié, violet plus dévié).
  2. Interposer un filtre rouge avant le prisme : seul le faisceau rouge apparaît sur l'écran.
  3. Faire tourner le disque de Newton de `0` à `1000 tr/min` pour observer la recomposition du blanc.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 4 : Énergie et propagation thermique (conduction)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 4ème année primaire (`4AP` / 4AEP)
- **Semestre** : `S2` (Unité 4 : *Formes et modes de transfert d'énergie — Forces et mouvement*)
- **Unité / Domaine** : Énergie et chaleur (`الطاقة والانتشار الحراري`)
- **Titre officiel (FR)** : L'énergie et la propagation thermique
- **Titre officiel (AR)** : الطاقة والانتشار الحراري
- **ID unique** : `4ap-ev-energie-conduction-thermique`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Reconnaître quelques **sources d'énergie** (soleil, vent, eau, combustibles, électricité).
- Comprendre que la chaleur se propage d'un corps chaud vers un corps froid (**conduction thermique**).
- Distinguer les **conducteurs thermiques** (métaux : cuivre, fer, aluminium) des **isolants thermiques** (bois, plastique, polystyrène, laine).

### 3. Cartographie des expériences / TP simulables

#### TP 4.1 : Comparaison des conducteurs et isolants thermiques
- **Nom exact du TP / de la manipulation** : Chauffer une extrémité de plusieurs tiges (cuivre, fer, bois, plastique)
- **Hypothèse / Problématique** : Tous les matériaux conduisent-ils la chaleur à la même vitesse ?
- **Matériel virtuel à modéliser en 3D** : Bain-marie ou brûleur chauffant à droite, 4 tiges horizontales identiques (`Cuivre`, `Aluminium`, `Fer`, `Bois`/`Plastique`), petits plots de cire fixés le long de chaque tige + code couleur thermique (heatmap).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Température de la source chaude `T_source` : `40 °C` à `120 °C`
  - Vitesse de simulation : `1x` à `10x`
  - Interrupteur `Démarrer le chauffage`
- **Grandeurs mesurables / observables (Outputs)** :
  - Gradient de couleur thermique progressant le long de chaque barre.
  - Instant de fonte/chute de chaque plot de cire (en `s`).
  - Classement du meilleur conducteur au meilleur isolant.
- **Modèle mathématique & équations exactes** :
  - Équation de la chaleur 1D (différences finies sur `N = 20` nœuds) : `dT/dt = alpha * d^2T/dx^2`.
  - Diffusivité thermique `alpha = k / (rho * c)` (ordre respecté : cuivre `1.1e-4 m^2/s`, aluminium `9.7e-5 m^2/s`, fer `2.3e-5 m^2/s`, bois `1.0e-7 m^2/s`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Lancer le chauffage à `90 °C` et chronométrer la chute du plot sur le cuivre vs le fer vs le bois.
  2. Identifier pourquoi la casserole est en métal (conducteur) et sa poignée en plastique/bois (isolant).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 5 : Électricité — Circuit électrique simple, pannes et conducteurs

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 4ème année primaire (`4AP` / 4AEP)
- **Semestre** : `S2` (Unité 4 : *Formes et modes de transfert d'énergie*)
- **Unité / Domaine** : Électricité (`الكهرباء — الدارة الكهربائية البسيطة`)
- **Titre officiel (FR)** : Le circuit électrique simple, détection de panne et conducteurs/isolants
- **Titre officiel (AR)** : الدارة الكهربائية البسيطة — الكشف عن عطب — التوصيل الكهربائي للمواد
- **ID unique** : `4ap-ev-circuit-electrique-simple`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Réaliser un **circuit électrique simple** : pile (générateur), lampe, interrupteur, fils de connexion.
- Distinguer **circuit fermé** (le courant passe, la lampe brille) et **circuit ouvert**.
- Détecter une **panne** (pile vide, lampe grillée, fil coupé/débranché).
- Classer les matériaux en **conducteurs électriques** (métaux, mine de crayon/graphite) et **isolants électriques** (plastique, bois, verre, caoutchouc).

### 3. Cartographie des expériences / TP simulables

#### TP 5.1 : Construire un circuit simple et diagnostiquer une panne
- **Nom exact du TP / de la manipulation** : Montage pile + interrupteur + lampe et test de matériaux conducteurs/isolants
- **Hypothèse / Problématique** : Quelles conditions sont nécessaires pour qu'une lampe s'allume ? Quels matériaux laissent passer le courant électrique ?
- **Matériel virtuel à modéliser en 3D** : Pile plate `4.5 V` (ou pile `1.5 V` / `9 V`), support de lampe avec ampoule à incandescence, interrupteur à levier, fils souples colorés (rouge/noir), pince de test pour insérer un échantillon (`cuivre`, `fer`, `aluminium`, `graphite`, `bois`, `plastique`, `verre`, `eau pure`, `eau salée`), schéma normalisé 2D synchronisé en encadré.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension de la pile `U` : `0 V` (pile usée) | `1.5 V` | `4.5 V` | `9.0 V`
  - État de l'interrupteur : `Ouvert` / `Fermé`
  - Objet inséré dans le circuit : `Fil direct` | `Cuivre` | `Fer` | `Graphite` | `Plastique` | `Bois` | `Verre` | `Eau salée`
  - Mode `Panne cachée` (génère aléatoirement lampe grillée / pile vide / fil coupé)
- **Grandeurs mesurables / observables (Outputs)** :
  - Luminosité de l'ampoule (`Éteinte`, `Faible`, `Normale`, `Très forte / grillée`).
  - Flèches animées du sens conventionnel du courant (`+` vers `-`).
  - Intensité `I` (en `A`) en mode avancé.
- **Modèle mathématique & équations exactes** :
  - Loi d'Ohm sur le circuit série : `I = U / (R_lampe + R_objet)` si l'interrupteur est fermé et aucun composant en panne, sinon `I = 0`.
  - Valeurs typiques : `R_lampe = 15 Ω`, `R_metal ≈ 0.1 Ω`, `R_graphite ≈ 5 Ω`, `R_eau_salee ≈ 30 Ω`, `R_isolant = 1e9 Ω`.
  - Puissance dissipée dans la lampe : `P = R_lampe * I^2`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Fermer l'interrupteur avec une pile `4.5 V` et observer l'allumage de la lampe.
  2. Tester successivement `fer`, `graphite` et `plastique` pour dresser le tableau conducteurs / isolants.
  3. Activer le mode « Panne cachée » et utiliser une lampe/pile témoin pour identifier le composant défectueux.
- **Mode de représentation recommandé** : `Hybride` (scène 3D + schéma normalisé 2D)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 6 : Forces, mouvement et machines simples

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 4ème année primaire (`4AP` / 4AEP)
- **Semestre** : `S2` (Unité 4 : *Forces et mouvement*)
- **Unité / Domaine** : Mécanique simple (`القوى والحركات — الآلات وحركة الأجسام`)
- **Titre officiel (FR)** : Effet des forces sur le mouvement et machines simples
- **Titre officiel (AR)** : تأثير القوى على حركة الأجسام — الآلات وحركة الأجسام
- **ID unique** : `4ap-ev-forces-machines-simples`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Vérifier que l'effort nécessaire pour soulever une charge peut être réduit à l'aide d'une **machine simple** (poulie, plan incliné, levier simple).
- Observer le rôle des forces sur le changement de vitesse ou de direction d'un corps.

### 3. Cartographie des expériences / TP simulables

#### TP 6.1 : Plan incliné pour hisser une caisse
- **Nom exact du TP / de la manipulation** : Comparer la force pour soulever une caisse verticalement vs la tirer sur un plan incliné
- **Hypothèse / Problématique** : Est-il plus facile de monter une charge lourde sur une pente douce que de la soulever tout droit ?
- **Matériel virtuel à modéliser en 3D** : Rampe / plan incliné à angle réglable, bloc/caisse de masse `m`, dynamomètre à ressort gradué en newtons (`N`), cordelette de traction, repère de hauteur `h`.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Angle d'inclinaison `theta` : `10°` à `90°` (`90°` = levage vertical)
  - Masse de la caisse `m` : `1.0 kg` à `5.0 kg`
  - Frottement `mu` : `0.0` (lisse) à `0.3` (rugueux)
- **Grandeurs mesurables / observables (Outputs)** :
  - Force affichée sur le dynamomètre `F` (en `N`).
  - Longueur de la rampe `L = h / sin(theta)` (compromis force / distance).
  - Comparaison avec le poids `P = m * g`.
- **Modèle mathématique & équations exactes** :
  - Équilibre quasi statique en montée à vitesse constante :
    - `F = m * g * (sin(theta) + mu * cos(theta))` (avec `g = 9.81 m/s^2`).
    - À `theta = 90°` : `F = m * g = P`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Soulever `m = 2 kg` verticalement (`theta = 90°`) : lire `F ≈ 19.6 N`.
  2. Régler `theta = 30°` sans frottement : lire `F ≈ 9.8 N` (force divisée par 2, mais distance doublée).
  3. Ajouter du frottement (`mu = 0.2`) et constater l'augmentation de la force nécessaire.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Tableau récapitulatif — 4AP

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `4ap-ev-classification-matiere` | Classification et propriétés de la matière | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `4ap-ev-changements-etat` | Transformations de la matière (changements d'état) | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `4ap-ev-lumiere-couleurs` | La lumière et les couleurs | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `4ap-ev-energie-conduction-thermique` | L'énergie et la propagation thermique | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `4ap-ev-circuit-electrique-simple` | Circuit électrique simple, détection de panne et conducteurs/isolants | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `4ap-ev-forces-machines-simples` | Effet des forces sur le mouvement et machines simples | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
