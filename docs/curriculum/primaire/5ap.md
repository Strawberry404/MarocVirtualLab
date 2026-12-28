# Programme Marocain — Éveil Scientifique (`النشاط العلمي`) — 5ème Année Primaire (5AP)

> **Note de périmètre (Laboratoire Virtuel Physique-Chimie)** : Ce document couvre exclusivement les unités **Sciences Physiques** du curriculum révisé 2021 (**المنهاج المنقح - 2021**) : **Unité 4** (*Formes d'énergie et électricité / Magnétisme*) et **Unité 5** (*Mélanges et matière*). Les unités purement **SVT** (Unité 1 : organes/santé humaine ; Unité 2 : reproduction animale et végétale ; Unité 3 : sol et environnement) et **Astronomie** (Unité 6 : système solaire) sont **exclues** des fiches TP 3D. Références nationales consultées : *Al Mounir* (`المنير في النشاط العلمي`), *Al Wadih* (`الواضح في النشاط العلمي`).

---

## Leçon 1 : L'aimant et le champ magnétique (boussole)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 5ème année primaire (`5AP` / 5AEP)
- **Semestre** : `S2` (Unité 4 : *Formes d'énergie et électricité*)
- **Unité / Domaine** : Magnétisme (`المغناطيس والمجال المغناطيسي`)
- **Titre officiel (FR)** : L'aimant, le champ magnétique et la boussole
- **Titre officiel (AR)** : المغناطيس والمجال المغناطيسي
- **ID unique** : `5ap-ev-champ-magnetique-boussole`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Visualiser les **lignes de champ magnétique** autour d'un aimant droit ou en U (à l'aide de limaille de fer).
- Comprendre le principe de la **boussole** (aiguille aimantée qui s'oriente selon la direction Nord-Sud du champ magnétique terrestre ou d'un aimant proche).

### 3. Cartographie des expériences / TP simulables

#### TP 1.1 : Spectre magnétique (limaille de fer) et orientation d'une boussole
- **Nom exact du TP / de la manipulation** : Cartographier le champ magnétique autour d'un aimant droit ou en U
- **Hypothèse / Problématique** : Où l'action de l'aimant est-elle la plus forte ? Comment se comporte une boussole près d'un aimant ?
- **Matériel virtuel à modéliser en 3D** : Aimant droit ou en U posé sous une plaque de verre translucide, nuage de particules fines (limaille de fer), boussole mobile manipulable, flèches des lignes de champ (du Nord vers le Sud à l'extérieur).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Forme de l'aimant : `Aimant droit` | `Aimant en U`
  - Position de la boussole `(x, y)` dans le plan autour de l'aimant
  - Afficher les lignes de champ (`Oui` / `Non`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Alignment visuel de la limaille formant le spectre magnétique.
  - Orientation angulaire `theta` (en `°`) de l'aiguille de la boussole.
  - Intensité relative du champ `|B|` (maximum aux pôles).
- **Modèle mathématique & équations exactes** :
  - Champ d'un dipôle magnétique 2D/3D (à l'extérieur) :
    - `B(r) = (mu_0 / (4 * pi)) * (3 * (m · r_hat) * r_hat - m) / |r|^3`
    - L'aiguille de la boussole s'aligne sur le vecteur `B(r) + B_terre`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Saupoudrer virtuellement la limaille sur l'aimant droit et repérer la concentration aux deux pôles.
  2. Déplacer la boussole du pôle Nord vers le pôle Sud et observer sa rotation continue.
  3. Passer à l'aimant en U pour observer le champ presque uniforme entre les deux branches.
- **Mode de représentation recommandé** : `Hybride` (vue 3D + coupe 2D champ)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 2 : Production de l'électricité (dynamo / alternateur)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 5ème année primaire (`5AP` / 5AEP)
- **Semestre** : `S2` (Unité 4 : *Formes d'énergie et électricité*)
- **Unité / Domaine** : Énergie et électricité (`الإنتاج الكهربائي — المنوب`)
- **Titre officiel (FR)** : La production d'électricité (alternateur / dynamo)
- **Titre officiel (AR)** : الإنتاج الكهربائي (المنوب / الدينامو)
- **ID unique** : `5ap-ev-alternateur-production-electricite`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Comprendre qu'un **aimant en mouvement près d'une bobine** produit un courant électrique (principe du **dynamo / alternateur**).
- Relier la vitesse de rotation de la turbine / du galet à l'intensité de la lumière d'une lampe.
- Identifier la transformation d'**énergie mécanique → énergie électrique** (éolienne, barrage, vélo).

### 3. Cartographie des expériences / TP simulables

#### TP 2.1 : Déplacer un aimant dans une bobine et faire tourner un alternateur
- **Nom exact du TP / de la manipulation** : Produire un courant électrique avec une bobine et un aimant tournant
- **Hypothèse / Problématique** : Que faut-il faire pour qu'un aimant et une bobine produisent de l'électricité sans pile ?
- **Matériel virtuel à modéliser en 3D** : Bobine de fil de cuivre enroulé, aimant tournant actionné par manivelle/turbine, ampoule de vélo + galvanomètre / voltmètre à aiguille centrée en `0`, mini-graphe `U(t)`.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Vitesse de rotation `N` : `0` à `300 tr/min` (`omega` de `0` à `31.4 rad/s`)
  - Nombre de spires `n_spires` : `100` à `500`
  - Force de l'aimant : `Standard` | `Fort`
- **Grandeurs mesurables / observables (Outputs)** :
  - Oscillation de l'aiguille du galvanomètre (courant alternatif) ou clignotement/éclat de la lampe.
  - Tension maximale `U_max` (en `V`) et courbe sinusoïdale `U(t)`.
- **Modèle mathématique & équations exactes** :
  - Loi de Faraday simplifiée : `U(t) = U_max * sin(omega * t)` avec `U_max = n_spires * B * S * omega`.
  - Si `N = 0` (aimant immobile) : `U(t) = 0 V` et la lampe est éteinte.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Immobiliser l'aimant devant la bobine : aucune tension n'est produite.
  2. Doubler la vitesse de rotation (`100` → `200 tr/min`) : la tension maximale double et la lampe brille plus fort.
  3. Doubler le nombre de spires de la bobine et observer l'augmentation de `U_max`.
- **Mode de représentation recommandé** : `Hybride` (3D + oscilloscope simple `U(t)`)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 3 : Le courant électrique domestique et la sécurité

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 5ème année primaire (`5AP` / 5AEP)
- **Semestre** : `S2` (Unité 4 : *Formes d'énergie et électricité*)
- **Unité / Domaine** : Électricité (`التيار الكهربائي المنزلي وسلامة استخدامه`)
- **Titre officiel (FR)** : Le courant électrique domestique et la sécurité
- **Titre officiel (AR)** : التيار الكهربائي المنزلي وسلامة استخدامه
- **ID unique** : `5ap-ev-courant-domestique-securite`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Reconnaître les composants d'une installation domestique simple (compteur, disjoncteur, fusibles, prises avec terre, interrupteurs).
- Comprendre le danger de la **surcharge électrique** (multiprise) et du **court-circuit**, ainsi que le rôle protecteur du **fusible / disjoncteur**.

### 3. Cartographie des expériences / TP simulables

#### TP 3.1 : Simulation de surcharge et déclenchement d'un disjoncteur / fusible
- **Nom exact du TP / de la manipulation** : Brancher plusieurs appareils sur un circuit domestique protégé
- **Hypothèse / Problématique** : Pourquoi un disjoncteur saute-t-il quand on branche trop d'appareils à la fois ?
- **Matériel virtuel à modéliser en 3D** : Tableau électrique mural avec disjoncteur calibré, multiprise, icônes/modèles 3D d'appareils (lampe `60 W`, téléviseur `150 W`, fer à repasser `1200 W`, radiateur `2000 W`), ampèremètre mural.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Appareils allumés (interrupteurs individuels On/Off) : Lampe (`60 W`), TV (`150 W`), Micro-ondes (`1000 W`), Fer à repasser (`1200 W`), Radiateur (`2000 W`)
  - Calibre du disjoncteur `I_max` : `10 A` | `16 A` | `20 A`
- **Grandeurs mesurables / observables (Outputs)** :
  - Puissance totale `P_tot` (en `W`) et intensité totale `I_tot` (en `A`).
  - Alerte surchauffe visuelle (fils rougissants) et déclenchement automatique du disjoncteur si `I_tot > I_max`.
- **Modèle mathématique & équations exactes** :
  - Tension secteur Maroc : `U = 220 V` (en régime efficace simplifié `220 V` / `230 V`).
  - Additivité en dérivation : `P_tot = sum(P_i)` et `I_tot = P_tot / U`.
  - Déclenchement : si `I_tot > I_max`, ouverture automatique du disjoncteur (`I_tot = 0 A`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Sur un disjoncteur `10 A` (`P_max = 2200 W`), allumer le radiateur (`2000 W`) + lampe (`60 W`) : fonctionne.
  2. Ajouter le fer à repasser (`1200 W`) : `P_tot = 3260 W`, `I_tot ≈ 14.8 A > 10 A` → le disjoncteur saute.
  3. Passer le calibre à `16 A` (`3520 W`) et vérifier le maintien.
- **Mode de représentation recommandé** : `Hybride` (tableau 3D + schéma électrique)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 4 : Les mélanges et leurs types

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 5ème année primaire (`5AP` / 5AEP)
- **Semestre** : `S2` (Unité 5 : *Les mélanges et la matière*)
- **Unité / Domaine** : Chimie / Matière (`الخلائط وأنواعها`)
- **Titre officiel (FR)** : Les mélanges et leurs types (homogène et hétérogène)
- **Titre officiel (AR)** : الخلائط وأنواعها (خليط متجانس وغير متجانس)
- **ID unique** : `5ap-ev-melanges-types`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Définir un **mélange** (au moins deux constituants).
- Distinguer un **mélange homogène** (constituants non distinguables à l'œil nu : eau + sel, eau + sirop) d'un **mélange hétérogène** (constituants distinguables : eau + sable, eau + huile).

### 3. Cartographie des expériences / TP simulables

#### TP 4.1 : Préparation et classification de mélanges dans un bécher
- **Nom exact du TP / de la manipulation** : Mélanger différents solides et liquides avec de l'eau
- **Hypothèse / Problématique** : Quelles substances disparaissent à l'œil nu dans l'eau ? Lesquelles restent visibles ?
- **Matériel virtuel à modéliser en 3D** : Bécher gradué rempli d'eau (`200 mL`), flacons de substances (`sel`, `sucre`, `sable`, `huile`, `terre`, `sirop`), agitateur en verre tournant.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Substance ajoutée : `Sel` | `Sucre` | `Sable` | `Huile` | `Terre` | `Sirop`
  - Action `Agiter` (0 à 10 s) et `Laisser reposer`
- **Grandeurs mesurables / observables (Outputs)** :
  - Aspect visuel : phase unique limpide/colorée vs deux phases séparées / dépôt au fond.
  - Classification validée : `Homogène` ou `Hétérogène`.
- **Modèle mathématique & équations exactes** :
  - Critère miscibilité/solubilité binaire + décantation selon la différence de masse volumique :
    - Huile (`920 kg/m^3`) flotte sur l'eau (`1000 kg/m^3`).
    - Sable (`2650 kg/m^3`) se dépose au fond.
    - Sel et sucre se dissolvent (tant que non saturés).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Ajouter du sel dans l'eau et agiter : mélange homogène.
  2. Ajouter de l'huile, agiter puis laisser reposer : l'huile remonte à la surface (hétérogène).
  3. Ajouter du sable et observer le dépôt rapide au fond (hétérogène).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 5 : La dissolution et les facteurs qui l'influencent

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 5ème année primaire (`5AP` / 5AEP)
- **Semestre** : `S2` (Unité 5 : *Les mélanges et la matière*)
- **Unité / Domaine** : Chimie / Solutions (`الذوبان ومميزاته`)
- **Titre officiel (FR)** : La dissolution dans l'eau et ses caractéristiques
- **Titre officiel (AR)** : الذوبان ومميزاته (العوامل المؤثرة في الذوبان)
- **ID unique** : `5ap-ev-dissolution-facteurs`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Vocabulaire exact : **soluté**, **solvant**, **solution**, **solution saturée**.
- Vérifier la **conservation de la masse** lors d'une dissolution : `m_solution = m_solvant + m_solute`.
- Identifier les facteurs accélérant la dissolution : **agitation**, **température** élevée, **fractionnement** (sel fin vs gros sel).

### 3. Cartographie des expériences / TP simulables

#### TP 5.1 : Dissolution du sel/sucre — conservation de la masse et vitesse
- **Nom exact du TP / de la manipulation** : Étudier la masse totale, la saturation et la vitesse de dissolution
- **Hypothèse / Problématique** : La masse change-t-elle quand le sel disparaît dans l'eau ? Peut-on dissoudre une quantité infinie de sel ?
- **Matériel virtuel à modéliser en 3D** : Bécher sur balance électronique (`0.1 g`), thermoplaque réglable, agitateur magnétique, salière/doseur gradué (`sel` ou `sucre`), chronomètre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Soluté : `Sel (NaCl)` | `Sucre`
  - Masse ajoutée `m_solute` : `0 g` à `120 g` (pour `V_eau = 100 mL` = `100 g`)
  - Température de l'eau `T` : `10 °C` à `80 °C`
  - Agitation : `Sans` | `Avec agitation`
  - Forme du soluté : `Morceau` | `Poudre fine`
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse totale lue sur la balance `m_tot` (en `g`).
  - Temps de dissolution complète `t_diss` (en `s`).
  - État : `Non saturée` (tout dissous) vs `Saturée` (dépôt résiduel au fond).
- **Modèle mathématique & équations exactes** :
  - Conservation de la masse : `m_tot = m_eau + m_solute`.
  - Solubilité approchée dans `100 mL` d'eau :
    - Sel : `s_NaCl(T) ≈ 35.7 + 0.03 * T` (en `g / 100 mL`, faible dépendance à `T`).
    - Sucre : `s_sucre(T) ≈ 180 + 2.0 * T` (forte dépendance à `T`).
  - Vitesse cinétique qualitative : `t_diss = t_0 * f_granulometrie / (f_agitation * (1 + 0.04 * (T - 20)))`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Peser `100 g` d'eau + `20 g` de sel avant puis après dissolution : vérifier `m_tot = 120.0 g`.
  2. Ajouter `50 g` de sel dans `100 mL` d'eau à `20 °C` : constater la saturation (`≈ 13.7 g` non dissous).
  3. Comparer le temps de dissolution d'un morceau de sucre à `20 °C` sans agitation vs en poudre à `60 °C` avec agitation.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 6 : Séparation des constituants d'un mélange

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 5ème année primaire (`5AP` / 5AEP)
- **Semestre** : `S2` (Unité 5 : *Les mélanges et la matière*)
- **Unité / Domaine** : Chimie / Techniques de séparation (`فصل مكونات خليط`)
- **Titre officiel (FR)** : Séparation des constituants d'un mélange
- **Titre officiel (AR)** : فصل مكونات خليط (التصفيق، الترشيح، التبخير)
- **ID unique** : `5ap-ev-separation-melanges`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Choisir la technique adaptée à chaque mélange : **décantation** (*التصفيق*), **filtration** (*الترشيح*), **évaporation / vaporisation** (*التبخير*).
- Identifier le **filtrat** (liquide limpide récupéré) et le **résidu** (particules retenues par le filtre).

### 3. Cartographie des expériences / TP simulables

#### TP 6.1 : Décantation, filtration et évaporation d'un mélange eau + sable + sel
- **Nom exact du TP / de la manipulation** : Purifier une eau boueuse et salée en trois étapes
- **Hypothèse / Problématique** : Comment séparer le sable, la boue et le sel dissous d'un même échantillon d'eau ?
- **Matériel virtuel à modéliser en 3D** : Bécher initial (eau + sable + sel), ampoule à décanter, entonnoir + papier filtre + erlenmeyer, capsule d'évaporation sur plaque chauffante.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mélange de départ : `Eau + sable` | `Eau + huile` | `Eau + sel` | `Eau + sable + sel`
  - Technique choisie : `Décantation` | `Filtration` | `Évaporation`
- **Grandeurs mesurables / observables (Outputs)** :
  - Composition après traitement (sable retenu, huile isolée, cristaux de sel obtenus).
  - Limpidité visuelle du liquide récupéré.
- **Modèle mathématique & équations exactes** :
  - Logique d'état massique :
    - Décantation : sépare les phases non miscibles de densités différentes (laisse les fines en suspension).
    - Filtration : retient `100 %` des solides non dissous (`m_residu = m_sable`), laisse passer eau + soluté dissous (`filtrat`).
    - Évaporation : vaporise l'eau (`m_eau -> 0`), laisse `m_sel` sous forme de cristaux solides.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Filtrer de l'eau salée : constater que le sel passe à travers le filtre (filtrat encore salé).
  2. Évaporer ensuite le filtrat pour récupérer les cristaux blancs de sel.
  3. Utiliser l'ampoule à décanter pour séparer l'eau et l'huile.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Tableau récapitulatif — 5AP

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `5ap-ev-champ-magnetique-boussole` | L'aimant, le champ magnétique et la boussole | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `5ap-ev-alternateur-production-electricite` | Production d'électricité (alternateur / dynamo) | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `5ap-ev-courant-domestique-securite` | Courant électrique domestique et sécurité | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `5ap-ev-melanges-types` | Les mélanges et leurs types (homogène et hétérogène) | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `5ap-ev-dissolution-facteurs` | Dissolution dans l'eau et facteurs qui l'influencent | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `5ap-ev-separation-melanges` | Séparation des constituants d'un mélange | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
