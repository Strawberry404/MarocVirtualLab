# Programme Marocain — Éveil Scientifique (`النشاط العلمي`) — 2ème Année Primaire (2AP)

> **Note de périmètre (Laboratoire Virtuel Physique-Chimie)** : Ce document couvre exclusivement les leçons du curriculum révisé 2021 (**المنهاج المنقح - 2021**) relevant de la **matière**, de la **physique**, du **son**, de la **mécanique simple** (forces et mouvement) et des **états/mélanges simples**. Les unités purement **SVT** (sens, articulations et santé, alimentation, dents, animaux, plantes, saisons) sont **exclues** des fiches TP 3D. Références nationales consultées : *Al Mokhtar* (`المختار في النشاط العلمي`), *Al Jadid* (`الجديد في النشاط العلمي`).

---

## Leçon 1 : Production du son

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 2ème année primaire (`2AP` / 2AEP)
- **Semestre** : `S1` (Unité 3 : *Le son et le mouvement* — `الصوت والحركة`)
- **Unité / Domaine** : Optique, lumière et son — Acoustique simple (`الطاقة: الصوت`)
- **Titre officiel (FR)** : Comment se produit un son ?
- **Titre officiel (AR)** : حدوث الصوت
- **ID unique** : `2ap-ev-production-son`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Comprendre que le son est produit par la **vibration** d'un corps (corde, lame, peau de tambour, diapason).
- Observer que lorsque l'on arrête la vibration, le son s'arrête.
- Identifier des exemples quotidiens de sources sonores.

### 3. Cartographie des expériences / TP simulables

#### TP 1.1 : Vibration d'une règle flexible ou d'une corde tendue
- **Nom exact du TP / de la manipulation** : Produire un son par vibration d'une règle / corde
- **Hypothèse / Problématique** : Que doit faire un objet pour produire un son ?
- **Matériel virtuel à modéliser en 3D** : Table, étau ou main de maintien, règle plate en plastique flexible (ou corde tendue sur caisse de résonance), ondes sonores concentriques stylisées (anneaux translucides), icône haut-parleur.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Longueur libre vibrante `L` : `0.08 m` à `0.25 m`
  - Force d'impulsion initiale : `Faible` / `Moyenne` / `Forte`
  - Action `Arrêter la vibration` (bouton Stop)
- **Grandeurs mesurables / observables (Outputs)** :
  - Oscillation visuelle de la règle (amplitude décroissante).
  - Son synthétisé (Web Audio API) grave ou aigu selon `L`.
  - Fréquence qualitative / numérique `f` (en `Hz`) affichée en mode avancé.
- **Modèle mathématique & équations exactes** :
  - Relation qualitative inverse : plus `L` diminue, plus la fréquence `f` augmente (son plus aigu).
  - Modèle simplifié de lame encastrée : `f ≈ c_mat / L^2` (normalisé pour rester dans la plage audible confortable `150 Hz` à `900 Hz`).
  - Amortissement exponentiel : `y(t) = A_0 * exp(-alpha * t) * sin(2 * pi * f * t)`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Faire vibrer la règle à `L = 0.22 m` (son grave) puis à `L = 0.10 m` (son aigu).
  2. Cliquer sur « Arrêter » pendant la vibration : le son cesse immédiatement.
  3. Donner une impulsion faible puis forte à `L` constante pour observer l'effet sur le volume sonore.
- **Mode de représentation recommandé** : `Hybride` (scène 3D + ondes stylisées)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 2 : Propagation du son

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 2ème année primaire (`2AP` / 2AEP)
- **Semestre** : `S1` (Unité 3 : *Le son et le mouvement*)
- **Unité / Domaine** : Acoustique simple — Milieux de propagation (`انتشار الصوت`)
- **Titre officiel (FR)** : La propagation du son
- **Titre officiel (AR)** : انتشار الصوت
- **ID unique** : `2ap-ev-propagation-son`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Savoir que le son a besoin d'un **milieu matériel** pour se propager (air, eau, solide).
- Constater que le son se propage dans toutes les directions et peut traverser des solides (fil tendu, bois).
- Découvrir la notion simple de téléphone à ficelle (objet technique).

### 3. Cartographie des expériences / TP simulables

#### TP 2.1 : Propagation du son à travers l'air, l'eau et un solide
- **Nom exact du TP / de la manipulation** : Comparer la propagation du son dans différents milieux
- **Hypothèse / Problématique** : Le son peut-il traverser l'eau, le bois ou le vide ?
- **Matériel virtuel à modéliser en 3D** : Source sonore (clochette ou réveil), enceinte/milieu interchangeable (air, bocal d'eau, barre de bois, cloche à vide simplifiée), récepteur/oreille stylisée, indicateur d'ondes et barre de niveau reçu.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Milieu de propagation : `Air` | `Eau` | `Bois (solide)` | `Vide (sans air)`
  - Distance source-récepteur `d` : `0.5 m` à `5.0 m`
- **Grandeurs mesurables / observables (Outputs)** :
  - Propagation visuelle d'un front d'onde sphérique.
  - Niveau sonore reçu (indicateur visuel `0 %` à `100 %` + son audible ou coupé).
  - Temps de trajet `t` (en `ms`).
- **Modèle mathématique & équations exactes** :
  - Vitesse du son `c` dans chaque milieu (SI) :
    - Air (20 °C) : `c = 343 m/s`
    - Eau : `c = 1480 m/s`
    - Bois (chêne) : `c ≈ 3500 m/s`
    - Vide : pas de propagation (`amplitude = 0`).
  - Temps de propagation : `t = d / c`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Faire sonner la clochette dans l'air puis dans la cloche à vide : le son disparaît dans le vide.
  2. Comparer la vitesse de propagation dans l'air et dans le bois à `d = 3.0 m`.
  3. Tester le téléphone à deux gobelets (mode bonus) : fil tendu (son transmis) vs fil détendu (son très atténué).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 3 : Intensité du son et nuisance sonore (bruit)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 2ème année primaire (`2AP` / 2AEP)
- **Semestre** : `S1` (Unité 3 : *Le son et le mouvement*)
- **Unité / Domaine** : Acoustique simple — Intensité et prévention (`شدة الصوت والضجيج`)
- **Titre officiel (FR)** : Intensité du son et bruit gênant
- **Titre officiel (AR)** : شدة الصوت — الضجيج صوت مزعج
- **ID unique** : `2ap-ev-intensite-son-bruit`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Distinguer un son **faible** d'un son **fort**.
- Comprendre que le son devient plus faible lorsqu'on s'éloigne de la source.
- Reconnaître que le **bruit** (son trop fort ou prolongé) nuit à l'ouïe et savoir s'en protéger.

### 3. Cartographie des expériences / TP simulables

#### TP 3.1 : Mesure qualitative du niveau sonore selon la distance et la source
- **Nom exact du TP / de la manipulation** : Éloigner le récepteur d'une source sonore et observer l'intensité
- **Hypothèse / Problématique** : Un son est-il toujours aussi fort quand on s'éloigne de sa source ?
- **Matériel virtuel à modéliser en 3D** : Banc gradué (`1 m` à `10 m`), source sonore commutable (chuchotement, musique douce, marteau-piqueur), sonomètre simple avec aiguille/code couleur (vert = doux, orange = fort, rouge = danger), personnage récepteur mobile.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de source (`L_ref` à `1 m`) : `Chuchotement (30 dB)` | `Conversation (60 dB)` | `Circulation (80 dB)` | `Sirène / Marteau-piqueur (100 dB)`
  - Distance `d` : `1.0 m` à `10.0 m`
- **Grandeurs mesurables / observables (Outputs)** :
  - Niveau sonore estimé `L` (en `dB`).
  - Zone de confort / gêne / danger pour l'oreille.
  - Barre visuelle de vibration.
- **Modèle mathématique & équations exactes** :
  - Atténuation géométrique en champ libre : `L(d) = L_ref - 20 * log10(d / 1.0)` (avec `d >= 1.0 m`, plancher `20 dB`).
  - Seuil d'alerte danger auditif : `L >= 85 dB`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Placer la sirène à `1 m` (danger rouge) puis l'éloigner à `8 m` et observer la baisse du niveau sonore.
  2. Comparer la conversation (`60 dB`) et la circulation (`80 dB`) à `2 m`.
  3. Identifier la distance minimale sûre pour descendre sous `85 dB`.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

## Leçon 4 : Effet d'une force et types de forces simples

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 2ème année primaire (`2AP` / 2AEP)
- **Semestre** : `S1` (Unité 3 : *Le son et le mouvement*)
- **Unité / Domaine** : Mécanique simple — Forces (`مفعول القوة وبعض أنواع القوى`)
- **Titre officiel (FR)** : Effet d'une force et quelques types de forces
- **Titre officiel (AR)** : مفعول القوة — بعض أنواع القوى
- **ID unique** : `2ap-ev-effet-force`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Identifier qu'une force peut **mettre en mouvement**, **arrêter**, **accélérer/ralentir** ou **déformer** un corps.
- Distinguer force de **contact** (pousser/tirer/frapper) et force **à distance** simple (aimant qui attire le fer).

### 3. Cartographie des expériences / TP simulables

#### TP 4.1 : Action d'une force sur une balle et sur une éponge (ou ressort)
- **Nom exact du TP / de la manipulation** : Mettre en mouvement, dévier, arrêter et déformer un objet
- **Hypothèse / Problématique** : Quels effets une force peut-elle produire sur un objet ?
- **Matériel virtuel à modéliser en 3D** : Piste plate, balle roulante, éponge déformable, aimant droit, bille en fer, bille en plastique, flèches d'action simples.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mode : `Piste (balle)` | `Déformation (éponge)` | `Attraction magnétique (aimant)`
  - Intensité de la force `F` : `0 N` à `15 N`
  - Distance aimant-bille `d` : `0.02 m` à `0.20 m`
- **Grandeurs mesurables / observables (Outputs)** :
  - Vitesse `v` (en `m/s`) et déplacement de la balle.
  - Écrasement `Delta_x` (en `cm`) de l'éponge.
  - Attraction à distance uniquement pour la bille en fer (pas pour le plastique).
- **Modèle mathématique & équations exactes** :
  - Éponge / ressort (loi de Hooke simplifiée) : `Delta_x = F / k` (avec `k = 500 N/m`).
  - Aimant (modèle qualitatif décroissant) : force d'attraction `F_mag = C / d^2` au-delà d'un seuil de contact.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Appuyer sur l'éponge avec `F = 5 N` puis `10 N` et observer la déformation double.
  2. Approcher l'aimant de la bille en fer vs la bille en plastique pour distinguer la force à distance.
  3. Lancer la balle puis appliquer une force opposée pour la freiner/arrêter.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 5 : Mouvement d'un corps montant et descendant

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 2ème année primaire (`2AP` / 2AEP)
- **Semestre** : `S1` (Unité 3 : *Le son et le mouvement*)
- **Unité / Domaine** : Mécanique simple — Mouvement vertical (`حركة جسم صعودا وسقوطا`)
- **Titre officiel (FR)** : Mouvement d'un corps en montée et en chute
- **Titre officiel (AR)** : حركة جسم صعودا وسقوطا
- **ID unique** : `2ap-ev-mouvement-vertical`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Décrire la trajectoire verticale d'une balle lancée vers le haut.
- Comprendre que la vitesse diminue à la montée, s'annule au sommet, puis augmente à la descente.
- Relier la chute au poids / à l'attraction de la Terre (niveau intuitif).

### 3. Cartographie des expériences / TP simulables

#### TP 5.1 : Lancer vertical d'une balle
- **Nom exact du TP / de la manipulation** : Suivre une balle lancée verticalement vers le haut
- **Hypothèse / Problématique** : Comment évolue la vitesse d'une balle quand on la lance en l'air ?
- **Matériel virtuel à modéliser en 3D** : Lanceur vertical simple au sol, règle verticale graduée (`0` à `5 m`), balle colorée avec traînée/points stroboscopiques, bouton ralenti (`0.25x`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Vitesse initiale `v_0` : `2.0 m/s` à `9.0 m/s`
  - Vitesse de lecture : `1x` | `0.5x` | `0.25x` (ralenti)
- **Grandeurs mesurables / observables (Outputs)** :
  - Hauteur instantanée `y(t)` (en `m`) et hauteur maximale `h_max`.
  - Vitesse `v(t)` (en `m/s`) et phase (`Montée` / `Sommet` / `Descente`).
  - Points stroboscopiques espacés puis rapprochés en montant, et inversement en descendant.
- **Modèle mathématique & équations exactes** :
  - Chute libre 1D verticale (sans air, `g = 9.81 m/s^2`) :
    - `y(t) = v_0 * t - (1/2) * g * t^2`
    - `v(t) = v_0 - g * t`
    - `h_max = v_0^2 / (2 * g)`
    - `t_sommet = v_0 / g`
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Lancer à `v_0 = 4.4 m/s` au ralenti : noter `h_max ≈ 1.0 m` et l'arrêt momentané au sommet.
  2. Doubler la vitesse (`v_0 = 8.8 m/s`) et observer que la balle monte beaucoup plus haut (`≈ 4.0 m`).
  3. Compter le temps de montée et le comparer au temps de descente (symétrie).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 6 : États de la matière (solide et liquide) et mélanges simples

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 2ème année primaire (`2AP` / 2AEP)
- **Semestre** : `S2` (Unité 6 : *États de la matière* — `to-verify` selon l'édition)
- **Unité / Domaine** : Matière et propriétés (`المادة وحالاتها`)
- **Titre officiel (FR)** : Les états de la matière (solide et liquide) et la fusion/solidification simple
- **Titre officiel (AR)** : حالات المادة (الصلبة والسائلة)
- **ID unique** : `2ap-ev-etats-matiere`
- **Statut de vérification** : `to-verify` (certains manuels 2AP traitent aussi la dissolution sucre/sel et la fusion de la glace)

### 2. Objectifs pédagogiques & concepts clés
- Reconnaître les propriétés des **solides** (compacts et en poudre) et des **liquides**.
- Observer que la **glace fond** en se réchauffant (passage solide → liquide) et que l'**eau gèle** en refroidissant (liquide → solide).

### 3. Cartographie des expériences / TP simulables

#### TP 6.1 : Fusion d'un glaçon et solidification de l'eau
- **Nom exact du TP / de la manipulation** : Chauffer un glaçon / refroidir de l'eau liquide
- **Hypothèse / Problématique** : Que devient un glaçon lorsqu'il reste dans une pièce chaude ?
- **Matériel virtuel à modéliser en 3D** : Bécher transparent, glaçon cubique / eau liquide, thermomètre digital simple, plaque thermique/glacière réversible (`Refroidir` / `Chauffer`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Température ambiante / consigne `T_consigne` : `-15 °C` à `+40 °C`
  - Vitesse de simulation : `1x` à `10x`
- **Grandeurs mesurables / observables (Outputs)** :
  - État observé (`Solide`, `Mélange solide+liquide`, `Liquide`).
  - Température `T` (en `°C`) affichée sur le thermomètre.
  - Proportion fondue (taille du glaçon vs niveau d'eau).
- **Modèle mathématique & équations exactes** :
  - Modèle thermique simplifié avec palier à `T_f = 0 °C` :
    - Tant que `T < 0 °C` : réchauffement/refroidissement sensible (`dT/dt = k * (T_consigne - T)`).
    - À `T = 0 °C` : changement d'état progressif à température constante selon le signe de `(T_consigne - 0)`.
    - Fraction liquide `f_liq` dans `[0, 1]`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Laisser un glaçon (`-5 °C`) à température ambiante (`25 °C`) : observer le palier à `0 °C` pendant la fonte.
  2. Refroidir l'eau liquide à `-10 °C` : observer la solidification progressive.
  3. Comparer la vitesse de fonte à `15 °C` vs `35 °C`.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

## Tableau récapitulatif — 2AP

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `2ap-ev-production-son` | Comment se produit un son ? | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `2ap-ev-propagation-son` | La propagation du son | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `2ap-ev-intensite-son-bruit` | Intensité du son et bruit gênant | S1 | 1 | P1: 0, P2: 1, P3: 0 | `verified` |
| `2ap-ev-effet-force` | Effet d'une force et quelques types de forces | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `2ap-ev-mouvement-vertical` | Mouvement d'un corps en montée et en chute | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `2ap-ev-etats-matiere` | Les états de la matière (solide et liquide) et fusion/solidification | S2 | 1 | P1: 1, P2: 0, P3: 0 | `to-verify` |
