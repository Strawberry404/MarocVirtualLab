# Programme Marocain — Éveil Scientifique (`النشاط العلمي`) — 6ème Année Primaire (6AP)

> **Note de périmètre (Laboratoire Virtuel Physique-Chimie)** : Ce document couvre exclusivement les deux unités **Sciences Physiques** du curriculum révisé 2021 (**المنهاج المنقح - 2021**), niveau certifiant de fin du primaire : **Unité 1** (*Classification de la matière, ses propriétés et ses transformations* : air, combustions, transformations physiques/chimiques) et **Unité 4** (*Formes d'énergie — Forces et mouvement* : énergie électrique, consommation, leviers). Les unités purement **SVT** (Unité 2 : système nerveux/alimentation ; Unité 3 : écosystème ; Unité 5 : reproduction humaine) et **Sciences de la Terre** (Unité 6) sont **exclues** des fiches TP 3D. Références nationales consultées : *Al Moufid* (`المفيد في النشاط العلمي`), *Fadaa* (`فضاء النشاط العلمي`), *Al Tajdid* (`التجديد في النشاط العلمي`).

---

## Leçon 1 : L'air qui nous entoure (propriétés et composition)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 6ème année primaire (`6AP` / 6AEP)
- **Semestre** : `S1` (Unité 1 : *Classification de la matière, ses propriétés et ses transformations*)
- **Unité / Domaine** : Matière et gaz (`الهواء من حولنا`)
- **Titre officiel (FR)** : L'air qui nous entoure (propriétés et constituants)
- **Titre officiel (AR)** : الهواء من حولنا
- **ID unique** : `6ap-ev-air-composition`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Vérifier expérimentalement que l'air possède une **masse** (`≈ 1.2 g/L` dans les conditions usuelles), est **compressible** et **expansible**, et n'a pas de forme propre.
- Connaître la composition volumique approchée de l'air sec : **≈ 78 % diazote (`N₂`)**, **≈ 21 % dioxygène (`O₂`)**, **≈ 1 % autres gaz** (argon, `CO₂`, etc.) — souvent simplifiée à `4/5` diazote et `1/5` dioxygène en 6AP.

### 3. Cartographie des expériences / TP simulables

#### TP 1.1 : Pesée de l'air (ballon gonflé vs dégonflé)
- **Nom exact du TP / de la manipulation** : Démontrer que l'air a une masse et mesurer la masse de 1 L d'air
- **Hypothèse / Problématique** : L'air est invisible ; a-t-il quand même une masse mesurable ?
- **Matériel virtuel à modéliser en 3D** : Ballon de foot/baudruche sur balance électronique (`0.1 g`), pompe à main, éprouvette retournée sur cuve à eau pour transvaser exactement `1.0 L` d'air.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume d'air ajouté `V_air` : `0.0 L` à `3.0 L` (pas `0.5 L`)
  - Température ambiante `T` : `0 °C` à `40 °C`
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse du ballon avant (`m_0`) et après pompage (`m_1`), différence `Delta_m` (en `g`).
  - Masse volumique déduite `rho_air = Delta_m / V_air` (en `g/L` ou `kg/m^3`).
- **Modèle mathématique & équations exactes** :
  - Loi des gaz parfaits (à `P = 101325 Pa`, `M_air ≈ 0.02897 kg/mol`, `R = 8.314 J/(mol·K)`) :
    - `rho_air(T) = (P * M_air) / (R * (T + 273.15))`
    - À `20 °C` : `rho_air ≈ 1.20 kg/m^3` (`1.20 g/L`).
    - `m_1 = m_0 + rho_air * V_air`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tarer le ballon dégonflé, puis pomper `1.0 L` d'air à `20 °C` : lire `+1.2 g`.
  2. Transvaser `2.0 L` d'air : vérifier la proportionnalité (`+2.4 g`).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 2 : Les combustions (conditions, produits et dangers)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 6ème année primaire (`6AP` / 6AEP)
- **Semestre** : `S1` (Unité 1 : *Classification de la matière, ses propriétés et ses transformations*)
- **Unité / Domaine** : Chimie / Transformations chimiques (`الاحتراقات`)
- **Titre officiel (FR)** : Les combustions
- **Titre officiel (AR)** : الاحتراقات (شروط الاحتراق ونتائجه وأخطاره)
- **ID unique** : `6ap-ev-combustions`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Identifier les **trois conditions** de la combustion (triangle du feu) : **combustible**, **comburant** (dioxygène `O₂` de l'air), **source de chaleur**.
- Observer que la bougie s'éteint sous un bocal dès que le dioxygène disponible est épuisé.
- Reconnaître les produits usuels (chaleur, lumière, `CO₂` troublant l'eau de chaux, vapeur d'eau, suie) et les dangers (`CO`, asphyxie, incendie).

### 3. Cartographie des expériences / TP simulables

#### TP 2.1 : Bougie sous cloche graduée (rôle du dioxygène)
- **Nom exact du TP / de la manipulation** : Enfermer une bougie allumée sous des bocaux de volumes différents
- **Hypothèse / Problématique** : Pourquoi une bougie s'éteint-elle quand on la recouvre d'un verre ? La durée dépend-elle du volume d'air ?
- **Matériel virtuel à modéliser en 3D** : Bougie allumée fixée dans une assiette, cloches/bocaux en verre transparent de volumes variés, chronomètre, graphique `% O₂(t)` et tube à eau de chaux optionnel (devient trouble).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume de la cloche `V_cloche` : `0.25 L` | `0.50 L` | `1.00 L` | `2.00 L`
  - Combustible : `Bougie (paraffine)` | `Aucune (contrôle)`
  - Eau de chaux présente (`Oui` / `Non`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Durée de combustion `t_ext` jusqu'à extinction (en `s`).
  - Diminution visuelle de la hauteur de flamme puis extinction.
  - Courbe du taux de `O₂` (`21 %` → seuil d'extinction `≈ 16 %` / `15 %`) et trouble blanc de l'eau de chaux.
- **Modèle mathématique & équations exactes** :
  - Débit de consommation d'oxygène constant (petite bougie) : `dV_O2/dt = q_O2` (`≈ 0.0025 L/s`).
  - Durée jusqu'à extinction : `t_ext = V_cloche * (0.21 - 0.16) / q_O2` (proportionnelle à `V_cloche` : pour `0.5 L` → `10 s`, pour `1.0 L` → `20 s`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Recouvrir la bougie avec la cloche de `0.5 L` puis de `1.0 L` : observer que la durée double.
  2. Vérifier la présence de `CO₂` produit grâce à l'eau de chaux qui se trouble.
  3. Identifier comment éteindre un feu en supprimant un côté du triangle du feu (priver d'air).
- **Mode de représentation recommandé** : `Hybride` (scène 3D + graphe `% O₂`)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 3 : Transformations physiques et chimiques de la matière

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 6ème année primaire (`6AP` / 6AEP)
- **Semestre** : `S1` (Unité 1 : *Classification de la matière, ses propriétés et ses transformations*)
- **Unité / Domaine** : Chimie / Matière (`تغيرات المادة 1 و 2`)
- **Titre officiel (FR)** : Les transformations de la matière (physiques et chimiques)
- **Titre officiel (AR)** : تغيرات المادة (1) و (2) — التحولات الفيزيائية والكيميائية
- **ID unique** : `6ap-ev-transformations-physiques-chimiques`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Distinguer une **transformation physique** (changement d'état, découpage, dissolution — réversible, aucune nouvelle substance) d'une **transformation chimique** (combustion, rouille, vinaigre + bicarbonate — apparition de nouvelles substances, généralement irréversible).
- Reconnaître les indices d'une transformation chimique : changement de couleur, dégagement gazeux, formation d'un précipité, dégagement de chaleur/lumière.

### 3. Cartographie des expériences / TP simulables

#### TP 3.1 : Comparer une transformation physique et une transformation chimique
- **Nom exact du TP / de la manipulation** : Banc comparatif de 4 réactions/transformations (fusion glace, dissolution sel, vinaigre + bicarbonate, oxydation/rouille du fer)
- **Hypothèse / Problématique** : Comment savoir si une transformation crée de nouvelles substances ou non ?
- **Matériel virtuel à modéliser en 3D** : Paillasse à 2 stations (gauche/droite), béchers, erlenmeyer avec ballon de baudruche gonflé par le `CO₂` (vinaigre + bicarbonate), plaque chauffante, balance électronique pour vérifier la conservation de la masse.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Expérience sélectionnée : `Fusion de la glace` | `Dissolution du sel` | `Vinaigre + Bicarbonate` | `Fer + Air humide (rouille)`
  - Quantité de réactif (ex. masse de bicarbonate `m_b` : `1 g` à `10 g`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Phénomène observable (bulles de gaz + gonflement du ballon, dépôt brun-rouge, fonte simple).
  - Réversibilité indiquée et conservation de la masse totale `m_tot` en système fermé.
  - Classification `Physique` / `Chimique`.
- **Modèle mathématique & équations exactes** :
  - Conservation de la masse (Lavoisier, système fermé) : `m_avant = m_apres`.
  - Réaction vinaigre/bicarbonate (quantitatif simplifié) : `NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑`.
    - `n_CO2 = m_b / M_NaHCO3` (`M_NaHCO3 = 84 g/mol`), volume de gaz à `20 °C` : `V_CO2 ≈ n_CO2 * 24.0 L/mol`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Verser `4.2 g` de bicarbonate dans du vinaigre (système fermé avec ballon) : `≈ 1.2 L` de `CO₂` gonfle le ballon, masse totale constante.
  2. Comparer avec la fusion de la glace (aucun gaz, aucune couleur nouvelle, réversible).
  3. Identifier la rouille comme transformation chimique lente du fer.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 4 : L'énergie électrique (sources et production)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 6ème année primaire (`6AP` / 6AEP)
- **Semestre** : `S2` (Unité 4 : *Formes d'énergie — Forces et mouvement*)
- **Unité / Domaine** : Énergie (`الطاقة الكهربائية — مصادرها وأنواعها`)
- **Titre officiel (FR)** : L'énergie électrique (sources de production)
- **Titre officiel (AR)** : الطاقة الكهربائية (مصادرها وأنواعها)
- **ID unique** : `6ap-ev-energie-electrique-sources`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Identifier les principales centrales de production d'électricité : **thermique**, **hydraulique (barrage)**, **éolienne**, **solaire photovoltaïque** (exemples marocains : Noor Ouarzazate, parcs éoliens de Tarfaya/Tanger, barrages).
- Distinguer **sources renouvelables** et **sources non renouvelables**.

### 3. Cartographie des expériences / TP simulables

#### TP 4.1 : Comparaison des sources renouvelables (panneau solaire, éolienne, turbine hydraulique)
- **Nom exact du TP / de la manipulation** : Produire de l'électricité à partir du soleil, du vent et de l'eau
- **Hypothèse / Problématique** : Comment l'éclairement, le vent ou la hauteur d'eau influent-ils sur la puissance électrique produite ?
- **Matériel virtuel à modéliser en 3D** : Trois mini-maquettes côte à côte (ou sélecteur) : panneau photovoltaïque + lampe/soleil orientable, éolienne à 3 pales, barrage miniature avec turbine, wattmètre digital et ampoule témoin.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Source : `Solaire` | `Éolienne` | `Hydraulique`
  - Paramètre moteur : éclairement `G` (`0` à `1000 W/m^2`), vitesse du vent `v` (`0` à `15 m/s`), ou hauteur de chute `h` (`1` à `20 m`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Puissance électrique produite `P_elec` (en `W`).
  - Éclat de l'ampoule / vitesse de rotation de la turbine.
  - Indicateur `Renouvelable / Faible émission CO₂`.
- **Modèle mathématique & équations exactes** :
  - Solaire : `P_sol = eta_pv * S * G` (ex. `eta_pv = 0.20`, `S = 0.5 m^2`).
  - Éolienne : `P_eol = (1/2) * rho_air * S_rotor * C_p * v^3` (limitée à `P_max` nominale).
  - Hydraulique : `P_hyd = eta_t * rho_eau * g * Q * h` (`rho_eau = 1000 kg/m^3`, `g = 9.81 m/s^2`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Doubler la vitesse du vent (`5` → `10 m/s`) : constater la forte hausse de `P_eol` (facteur `2^3 = 8` tant que sous la limite nominale).
  2. Réduire l'éclairement du panneau solaire de `1000` à `200 W/m^2` (nuage) : la puissance chute à `20 %`.
  3. Doubler la hauteur de chute d'eau dans le barrage : la puissance électrique double.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 5 : Consommation de l'énergie électrique et rationalisation

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 6ème année primaire (`6AP` / 6AEP)
- **Semestre** : `S2` (Unité 4 : *Formes d'énergie*)
- **Unité / Domaine** : Énergie (`استهلاك الطاقة الكهربائية وترشيدها`)
- **Titre officiel (FR)** : La consommation de l'énergie électrique et sa rationalisation
- **Titre officiel (AR)** : استهلاك الطاقة الكهربائية
- **ID unique** : `6ap-ev-consommation-electricite`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Calculer l'énergie électrique consommée : `E = P × t` (en **kWh** pour la facture ou en **J** en SI).
- Comparer la consommation d'appareils domestiques (ampoule LED vs incandescente, chauffage, réfrigérateur) et proposer des gestes d'économie d'énergie.

### 3. Cartographie des expériences / TP simulables

#### TP 5.1 : Simulateur de facture et d'énergie électrique (`E = P × t`)
- **Nom exact du TP / de la manipulation** : Comparer la consommation quotidienne/mensuelle de plusieurs appareils domestiques
- **Hypothèse / Problématique** : Quels appareils consomment le plus sur une facture d'électricité, et combien économise-t-on avec des LED ?
- **Matériel virtuel à modéliser en 3D** : Compteur électrique à disque / écran digital (en `kWh`), banc d'appareils commutables (ampoule incandescente `60 W`, ampoule LED `9 W`, TV `100 W`, radiateur `2000 W`, réfrigérateur `150 W`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Appareils actifs (On/Off)
  - Durée d'utilisation quotidienne `t_j` : `0 h` à `24 h`
  - Période de calcul : `1 jour` | `30 jours` (1 mois)
- **Grandeurs mesurables / observables (Outputs)** :
  - Puissance instantanée `P` (en `W` et `kW`).
  - Énergie consommée `E` (en `kWh` et équivalent SI en `MJ` / `J`).
  - Comparaison graphique LED vs incandescence.
- **Modèle mathématique & équations exactes** :
  - `E (kWh) = P (kW) * t (h)`.
  - Conversion SI : `E (J) = P (W) * t (s)` (`1 kWh = 3.6e6 J`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer `5` ampoules incandescentes (`5 × 60 W = 300 W`) et `5` LED (`5 × 9 W = 45 W`) allumées `4 h/jour` sur `30 jours` (`36 kWh` vs `5.4 kWh`).
  2. Vérifier la consommation d'un radiateur `2000 W` pendant `2 h` (`4 kWh = 14.4 MJ`).
- **Mode de représentation recommandé** : `Hybride` (compteur 3D + tableau/graphe 2D)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Leçon 6 : Les leviers — loi et types de leviers

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 6ème année primaire (`6AP` / 6AEP)
- **Semestre** : `S2` (Unité 4 : *Formes d'énergie — Forces et mouvement*)
- **Unité / Domaine** : Mécanique simple (`الرافعات: قانون الرافعات وأنواعها`)
- **Titre officiel (FR)** : Les leviers : loi des leviers et types de leviers
- **Titre officiel (AR)** : الرافعات: قانون الرافعات — أنواع الرافعات
- **ID unique** : `6ap-ev-leviers-loi-types`
- **Statut de vérification** : `verified`

### 2. Objectifs pédagogiques & concepts clés
- Identifier les trois points caractéristiques d'un levier : **point d'appui** (`O`), **force motrice** (`F_m`), **force résistante** (`F_r`).
- Appliquer la **loi d'équilibre du levier** : `F_m × d_m = F_r × d_r` (condition d'équilibre horizontal).
- Classer les **trois genres de leviers** avec des objets usuels : 1er genre (ciseaux, balançoire, pied-de-biche), 2e genre (brouette, casse-noix), 3e genre (pince à épiler, canne à pêche).

### 3. Cartographie des expériences / TP simulables

#### TP 6.1 : Équilibre d'une règle-levier graduée (`F_m × d_m = F_r × d_r`)
- **Nom exact du TP / de la manipulation** : Équilibrer une barre de levier en déplaçant des masses ou en changeant le point d'appui
- **Hypothèse / Problématique** : Où placer une petite force pour soulever une charge lourde ?
- **Matériel virtuel à modéliser en 3D** : Barre horizontale graduée de `-1.0 m` à `+1.0 m` montée sur un pivot triangulaire (point d'appui), masses marquées accrochables (`1 kg`, `2 kg`, `5 kg`), flèches vectorielles verticales (`F_r`, `F_m`), niveau à bulle d'équilibre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Genre de levier : `1er genre (appui central)` | `2e genre (charge au milieu)` | `3e genre (effort au milieu)`
  - Masse résistante `m_r` : `1 kg` à `10 kg` (⇒ `F_r = m_r * g`)
  - Bras de levier résistant `d_r` : `0.10 m` à `1.00 m`
  - Bras de levier moteur `d_m` : `0.10 m` à `1.00 m`
  - Masse motrice `m_m` : `0.5 kg` à `10 kg` (ou calcul automatique à l'équilibre)
- **Grandeurs mesurables / observables (Outputs)** :
  - Moment moteur `M_m = F_m * d_m` et moment résistant `M_r = F_r * d_r` (en `N·m`).
  - Angle d'inclinaison de la barre (`Équilibre`, `Bascule gauche`, `Bascule droite`).
  - Avantage mécanique `AM = d_m / d_r`.
- **Modèle mathématique & équations exactes** :
  - Loi des moments autour du point d'appui `O` : `M_m = F_m * d_m`, `M_r = F_r * d_r`.
  - Équilibre si `M_m = M_r` (soit `m_m * d_m = m_r * d_r` avec `g = 9.81 m/s^2`).
  - Dynamique de bascule (amortie) : `I * d^2theta/dt^2 = (M_r - M_m) * cos(theta) - b * dtheta/dt`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. 1er genre : placer `m_r = 4 kg` à `d_r = 0.25 m`. Trouver `d_m` pour qu'une masse `m_m = 1 kg` équilibre la barre (`d_m = 1.00 m`).
  2. 2e genre (brouette) : vérifier que l'avantage mécanique est toujours `> 1` (`d_m > d_r`).
  3. 3e genre (pince à épiler) : vérifier qu'il faut une force motrice supérieure à la charge (`d_m < d_r`).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Tableau récapitulatif — 6AP

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `6ap-ev-air-composition` | L'air qui nous entoure (propriétés et constituants) | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `6ap-ev-combustions` | Les combustions | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `6ap-ev-transformations-physiques-chimiques` | Transformations de la matière (physiques et chimiques) | S1 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `6ap-ev-energie-electrique-sources` | L'énergie électrique (sources de production) | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `6ap-ev-consommation-electricite` | Consommation de l'énergie électrique et rationalisation | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
| `6ap-ev-leviers-loi-types` | Les leviers : loi des leviers et types de leviers | S2 | 1 | P1: 1, P2: 0, P3: 0 | `verified` |
