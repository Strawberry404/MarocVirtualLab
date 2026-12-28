# Programme Marocain — Éveil Scientifique (`النشاط العلمي`) — 3ème Année Primaire (3AP)

> **Note de périmètre (Laboratoire Virtuel Physique-Chimie)** : Ce document couvre exclusivement les leçons du curriculum révisé 2021 (**المنهاج المنقح - 2021**) relevant des **Sciences Physiques** (forces et magnétisme, chaleur et lumière, propriétés de la matière et air). Les unités purement **SVT** (Unité 1 : êtres vivants et cycles de vie ; Unité 2 : santé humaine et respiration/alimentation) ainsi que la géographie/astronomie descriptive de l'Unité 6 sont **exclues** des fiches TP 3D. Références nationales consultées : *Al Wadih* (`الواضح في النشاط العلمي`), *Manhal* (`منهل النشاط العلمي`).

---

## Leçon 1 : L'aimant et ses propriétés

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 3ème année primaire (`3AP` / 3AEP)
- **Semestre** : `S1` (Unité 3 : *Formes et modes de transfert d'énergie — Forces et mouvement*)
- **Unité / Domaine** : Magnétisme et forces à distance (`القوى والحركة — المغناطيس`)
- **Titre officiel (FR)** : Quelles sont les propriétés de l'aimant ?
- **Titre officiel (AR)** : بماذا يتميز المغناطيس؟
- **ID unique** : `3ap-ev-proprietes-aimant`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Identifier les **deux pôles** d'un aimant : pôle Nord (`N`, rouge) et pôle Sud (`S`, bleu).
- Savoir que deux pôles **de même nom se repoussent** et deux pôles **de noms différents s'attirent**.
- Distinguer les matériaux **magnétiques** (fer, acier, nickel) des matériaux non magnétiques (bois, plastique, verre, aluminium, cuivre).

### 3. Cartographie des expériences / TP simulables

#### TP 1.1 : Attraction / répulsion entre pôles et tri magnétique
- **Nom exact du TP / de la manipulation** : Tester deux aimants droits et trier des objets du quotidien
- **Hypothèse / Problématique** : Tous les métaux sont-ils attirés par un aimant ? Comment réagissent deux aimants face à face ?
- **Matériel virtuel à modéliser en 3D** : Deux aimants droits bicolores (N rouge / S bleu), chariot/glissière basse friction, lot d'objets (clou en fer, pièce en aluminium, cube en bois, règle en plastique, fil de cuivre), flèches de force attraction/répulsion.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mode : `Deux aimants` | `Tri de matériaux`
  - Orientation de l'aimant mobile : `N-S` / `S-N`
  - Distance `d` : `0.02 m` à `0.25 m`
- **Grandeurs mesurables / observables (Outputs)** :
  - Phénomène observé : `Attraction`, `Répulsion` ou `Aucun effet`.
  - Distance de déclenchement du mouvement.
  - Tableau de classement magnétique / non magnétique.
- **Modèle mathématique & équations exactes** :
  - Loi qualitative dipolaire simplifiée (1D) : `F = s * C / (d + d_0)^3` (où `s = +1` attraction pour pôles opposés, `s = -1` répulsion pour pôles identiques ; `C` constante ajustée pour un mouvement fluide à l'écran).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Approcher N face à S : les deux aimants s'attirent et se collent.
  2. Approcher N face à N : l'aimant mobile recule (répulsion).
  3. Tester un clou en fer vs une pièce en aluminium pour montrer que seul le fer (ferromagnétique) est attiré.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 2 : Les types de forces (contact et à distance)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 3ème année primaire (`3AP` / 3AEP)
- **Semestre** : `S1` (Unité 3 : *Forces et mouvement*)
- **Unité / Domaine** : Mécanique simple (`القوى والحركة`)
- **Titre officiel (FR)** : Quels sont les types de forces ?
- **Titre officiel (AR)** : ما أنواع القوى؟
- **ID unique** : `3ap-ev-types-forces`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Classer les forces en **forces de contact** (musculaire, ressort, vent/eau) et **forces à distance** (magnétique, pesanteur/attraction terrestre).
- Savoir qu'une force peut mettre un objet en mouvement ou modifier sa trajectoire.

### 3. Cartographie des expériences / TP simulables

#### TP 2.1 : Action d'un ressort et d'un élastique sur un objet
- **Nom exact du TP / de la manipulation** : Déplacer un corps à l'aide d'un ressort ou d'un élastique (`كيف أحرك جسماً بواسطة نابض أو شريط مطاط؟`)
- **Hypothèse / Problématique** : Comment un ressort comprimé ou un élastique tendu peut-il mettre un chariot en mouvement ?
- **Matériel virtuel à modéliser en 3D** : Rail droit gradué, chariot de masse `m`, ressort hélicoïdal fixé au mur, élastique tendu en alternative, butée de déclenchement.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Élément moteur : `Ressort comprimé` | `Élastique tendu`
  - Compression / étirement initial `x_0` : `0.02 m` à `0.12 m`
  - Raideur `k` : `10 N/m` à `40 N/m`
- **Grandeurs mesurables / observables (Outputs)** :
  - Force élastique initiale `F_e` (en `N`).
  - Vitesse de sortie `v_max` (en `m/s`) et distance parcourue `d` (en `m`).
- **Modèle mathématique & équations exactes** :
  - Loi de Hooke : `F_e = k * x_0`.
  - Énergie élastique convertie en énergie cinétique : `(1/2) * k * x_0^2 = (1/2) * m * v_max^2` ⇒ `v_max = x_0 * sqrt(k / m)`.
  - Freinage par frottement sur le rail : `d = v_max^2 / (2 * mu * g)` (`m = 0.25 kg`, `mu = 0.15`, `g = 9.81 m/s^2`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comprimer le ressort à `x_0 = 0.05 m` puis `0.10 m` et observer l'augmentation de la distance parcourue.
  2. Remplacer le ressort par un ressort plus raide (`k` doublé) à compression constante.
  3. Identifier la force exercée (contact) vs la gravité qui maintient le chariot sur le rail (à distance).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 3 : Exploitation de la force de l'eau et du vent

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 3ème année primaire (`3AP` / 3AEP)
- **Semestre** : `S1` (Unité 3 : *Formes et modes de transfert d'énergie — Forces et mouvement*)
- **Unité / Domaine** : Énergie mécanique simple (`استغلال قوة الماء وقوة الرياح`)
- **Titre officiel (FR)** : Exploiter la force de l'eau et du vent
- **Titre officiel (AR)** : كيف أستغل قوة الماء؟ / كيف أستغل قوة الرياح؟
- **ID unique** : `3ap-ev-force-eau-vent`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Comprendre que l'**eau en mouvement** et le **vent** exercent une force capable de faire tourner une turbine ou un moulinet.
- Relier ce principe à des applications concrètes (moulin à eau, éolienne, barrage).

### 3. Cartographie des expériences / TP simulables

#### TP 3.1 : Moulin à vent et roue à eau
- **Nom exact du TP / de la manipulation** : Faire tourner une hélice (vent) ou une roue à aubes (jet d'eau)
- **Hypothèse / Problématique** : Qu'est-ce qui fait tourner plus vite un moulinet ou une roue à eau ?
- **Matériel virtuel à modéliser en 3D** : Maquette de roue à aubes ou moulinet à 4 pales avec compteur de tours, ventilateur / robinet à jet réglable, fil + petite masse optionnelle à soulever.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Source : `Vent (ventilateur)` | `Eau (jet)`
  - Vitesse du fluide `v_f` : `0 m/s` à `10 m/s` (ou débit d'eau réglable)
  - Charge soulevée `m_charge` : `0 kg` à `0.10 kg`
- **Grandeurs mesurables / observables (Outputs)** :
  - Vitesse de rotation `N` (en `tr/min` ou `rad/s`).
  - Temps pour soulever la petite masse de `0.30 m` (si charge active).
- **Modèle mathématique & équations exactes** :
  - Couple moteur simplifié proportionnel au flux dynamique : `tau_m = c * v_f^2`.
  - Régime permanent avec frottement visqueux : `omega = max(0, (tau_m - m_charge * g * r) / b)`.
  - Vitesse en tours/min : `N = omega * 60 / (2 * pi)`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Doubler la vitesse du vent et noter l'accélération de la rotation.
  2. Ajouter une petite charge et vérifier qu'il faut un débit d'eau minimal pour la soulever.
  3. Couper le vent/l'eau : la roue ralentit puis s'arrête.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

## Leçon 4 : La chaleur, le thermomètre et l'échange thermique

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 3ème année primaire (`3AP` / 3AEP)
- **Semestre** : `S2` (Unité 4 : *La chaleur et la lumière*)
- **Unité / Domaine** : Chaleur et température (`الحرارة والضوء`)
- **Titre officiel (FR)** : Utilisation du thermomètre et échange thermique
- **Titre officiel (AR)** : كيف أستعمل المحرار؟ / ماذا يحدث عندما يلامس جسم ساخن جسماً بارداً؟
- **ID unique** : `3ap-ev-thermometre-chaleur`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Lire correctement la température sur un **thermomètre** (œil face au niveau du liquide, attendre la stabilisation).
- Savoir que lorsqu'un corps chaud touche un corps froid, le corps chaud se refroidit et le corps froid se réchauffe jusqu'à atteindre la même température (**équilibre thermique**).

### 3. Cartographie des expériences / TP simulables

#### TP 4.1 : Lecture correcte d'un thermomètre à liquide
- **Nom exact du TP / de la manipulation** : Mesurer la température d'un liquide avec un thermomètre
- **Hypothèse / Problématique** : Comment lire la température sans erreur ?
- **Matériel virtuel à modéliser en 3D** : Bécher sur paillasse, thermomètre à alcool rouge gradué de `-10 °C` à `100 °C`, loupe de lecture frontale, curseur de hauteur d'œil pour illustrer l'erreur de parallaxe.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Température réelle du bain `T_bain` : `0 °C` à `90 °C`
  - Position verticale de l'œil : `-30°` (trop bas) / `0°` (face) / `+30°` (trop haut)
- **Grandeurs mesurables / observables (Outputs)** :
  - Hauteur de la colonne rouge montant progressivement.
  - Valeur exacte `T` (en `°C`) vs valeur lue biaisée par parallaxe.
- **Modèle mathématique & équations exactes** :
  - Cinétique de réponse du thermomètre (1er ordre) : `T_th(t) = T_bain + (T_0 - T_bain) * exp(-t / tau)` avec `tau = 3 s`.
  - Biais visuel de parallaxe simple : `T_lue = T_th + e * tan(theta_oeil)`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Plonger le thermomètre dans un bain à `45 °C` et attendre la stabilisation.
  2. Lire la graduation en se plaçant trop haut ou trop bas pour observer l'erreur de parallaxe.
- **Mode de représentation recommandé** : `Hybride` (scène 3D + zoom 2D graduation)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

#### TP 4.2 : Mise en contact d'un récipient d'eau chaude et d'eau froide
- **Nom exact du TP / de la manipulation** : Échange thermique entre un corps chaud et un corps froid
- **Hypothèse / Problématique** : Que deviennent les températures quand on met en contact de l'eau chaude et de l'eau froide ?
- **Matériel virtuel à modéliser en 3D** : Bain-marie (grand bécher d'eau froide + petit bécher d'eau chaude plongé dedans), deux thermomètres gradués, graphe `T(t)` temps réel avec deux courbes (rouge et bleue).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Température initiale eau chaude `T_c0` : `40 °C` à `80 °C`
  - Température initiale eau froide `T_f0` : `5 °C` à `25 °C`
  - Volume d'eau chaude `V_c` et volume d'eau froide `V_f` : `0.1 L` à `0.5 L`
- **Grandeurs mesurables / observables (Outputs)** :
  - Courbes `T_chaude(t)` (descendante) et `T_froide(t)` (montante).
  - Température d'équilibre finale `T_eq` (en `°C`).
- **Modèle mathématique & équations exactes** :
  - Conservation de l'énergie thermique (sans pertes extérieures) : `T_eq = (V_c * T_c0 + V_f * T_f0) / (V_c + V_f)` (même capacité thermique massique `c_eau = 4185 J/(kg·K)`, `rho = 1000 kg/m^3`).
  - Relaxation exponentielle vers l'équilibre : `T_c(t) = T_eq + (T_c0 - T_eq) * exp(-t / tau)` et `T_f(t) = T_eq + (T_f0 - T_eq) * exp(-t / tau)`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Volumes égaux (`0.2 L` à `60 °C` et `0.2 L` à `20 °C`) : équilibre à `40 °C`.
  2. Beaucoup d'eau froide (`0.4 L` à `20 °C`) et peu d'eau chaude (`0.1 L` à `70 °C`) : équilibre à `30 °C`.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 5 : Lumière et formation des ombres

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 3ème année primaire (`3AP` / 3AEP)
- **Semestre** : `S2` (Unité 4 : *La chaleur et la lumière*)
- **Unité / Domaine** : Optique géométrique simple (`الضوء والظل`)
- **Titre officiel (FR)** : Propagation rectiligne de la lumière et variation de l'ombre
- **Titre officiel (AR)** : لماذا لا يصل الضوء إلى جميع الأماكن؟ / كيف يتغير طول الظل؟
- **ID unique** : `3ap-ev-lumiere-ombres`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Distinguer un corps **transparent**, **translucide** et **opaque**.
- Comprendre qu'un corps opaque placé devant une source lumineuse forme une **ombre** derrière lui.
- Observer que la **taille de l'ombre** dépend de la distance entre la source, l'objet et l'écran.

### 3. Cartographie des expériences / TP simulables

#### TP 5.1 : Taille de l'ombre d'un objet opaque
- **Nom exact du TP / de la manipulation** : Déplacer un objet opaque entre une lampe et un écran
- **Hypothèse / Problématique** : Comment faire grandir ou rétrécir l'ombre d'un objet sur un écran ?
- **Matériel virtuel à modéliser en 3D** : Banc optique simple, lampe torche (source quasi ponctuelle), obstacle carré/cylindrique interchangeable (opaque, translucide, transparent), écran blanc gradué, rayons limites en option.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type d'objet : `Opaque (carton)` | `Translucide (papier calque)` | `Transparent (verre)`
  - Distance source-objet `d_1` : `0.20 m` à `1.20 m`
  - Distance source-écran `D` : `0.80 m` à `2.00 m` (contrainte `D > d_1`)
  - Hauteur de l'objet `h_obj` : `0.05 m` à `0.15 m`
- **Grandeurs mesurables / observables (Outputs)** :
  - Ombre portée nette sur l'écran (ou lumière transmise).
  - Taille de l'ombre `h_ombre` (en `cm`).
- **Modèle mathématique & équations exactes** :
  - Théorème de Thalès (source ponctuelle) : `h_ombre = h_obj * (D / d_1)`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Rapprocher l'objet de la lampe (`d_1` diminue) : l'ombre grandit fortement.
  2. Remplacer le carton par du verre transparent : l'ombre disparaît.
  3. Tester `d_1 = 0.50 m`, `D = 1.00 m`, `h_obj = 0.10 m` → vérifier `h_ombre = 0.20 m`.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 6 : Propriétés de la matière et de l'air

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 3ème année primaire (`3AP` / 3AEP)
- **Semestre** : `S2` (Unité 5 : *Propriétés de la matière et ses transformations*)
- **Unité / Domaine** : Matière et gaz (`خصائص المادة وتغيراتها — الهواء`)
- **Titre officiel (FR)** : Propriétés des solides, des liquides et de l'air
- **Titre officiel (AR)** : خاصيات المادة — كيف أتأكد من وجود الهواء وأتعرف خصائصه؟
- **ID unique** : `3ap-ev-proprietes-matiere-air`
- **Statut de vérification** : `to-verify` (intitulés précis variant légèrement selon le manuel)

### 2. Objectifs pédagogiques & concepts clés
- Vérifier que l'**air est une matière** qui occupe un espace (il est invisible mais réel).
- Observer que l'air est **compressible** et **expansible** (expérience de la seringue).
- Distinguer les trois états : solide, liquide et gazeux.

### 3. Cartographie des expériences / TP simulables

#### TP 6.1 : Compression et détente de l'air dans une seringue
- **Nom exact du TP / de la manipulation** : Pousser et tirer le piston d'une seringue bouchée remplie d'air
- **Hypothèse / Problématique** : Peut-on diminuer ou augmenter le volume de l'air enfermé dans une seringue ? Et celui de l'eau ?
- **Matériel virtuel à modéliser en 3D** : Seringue graduée (`0` à `60 mL`) avec bouchon d'étanchéité, mini-manomètre à aiguille, particules de gaz stylisées (points mobiles) ou liquide bleu continu.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Fluide contenu : `Air (gaz)` | `Eau (liquide)`
  - Volume de la seringue `V` : `20 mL` à `60 mL` (volume initial `V_0 = 40 mL`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Pression `P` (en `bar` ou `kPa`).
  - Agitation et densité visuelle des particules d'air.
  - Blocage quasi total du piston si le contenu est de l'eau (incompressibilité pratique).
- **Modèle mathématique & équations exactes** :
  - Loi de Boyle-Mariotte (gaz parfait à température constante `T = cte`) : `P * V = P_0 * V_0` avec `P_0 = 101.3 kPa` (`1.013 bar`).
  - Pour l'eau : modèle incompressible (`V ≈ V_0`, résistance maximale).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comprimer l'air de `40 mL` à `20 mL` : la pression double (`≈ 202.6 kPa`).
  2. Tirer le piston jusqu'à `60 mL` : la pression baisse (`≈ 67.5 kPa`).
  3. Refaire le test avec de l'eau : le piston ne bouge presque pas.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

## Tableau récapitulatif — 3AP

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `3ap-ev-proprietes-aimant` | Quelles sont les propriétés de l'aimant ? | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `3ap-ev-types-forces` | Quels sont les types de forces ? | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `3ap-ev-force-eau-vent` | Exploiter la force de l'eau et du vent | S1 | 1 | P1: 0, P2: 1, P3: 0 | `verified` |
| `3ap-ev-thermometre-chaleur` | Utilisation du thermomètre et échange thermique | S2 | 2 | P1: 2, P2: 0, P3: 0 | `verified` |
| `3ap-ev-lumiere-ombres` | Propagation rectiligne de la lumière et variation de l'ombre | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `3ap-ev-proprietes-matiere-air` | Propriétés des solides, des liquides et de l'air | S2 | 1 | P1: 1, P2: 0, P3: 0 | `to-verify` |
