# Programme Officiel — 2ème Année Collège (2AC) — Physique-Chimie

**Cycle** : Secondaire Collégial (الثانوي الإعدادي)  
**Niveau** : 2ème Année Collège (2AC / السنة الثانية إعدادي) — Parcours FR / AR (BIOF)  
**Discipline** : Physique-Chimie (الفيزياء والكيمياء)  
**Organisation** :
- **Semestre 1 (S1)** : La matière et l'environnement (المادة والبيئة)
- **Semestre 2 (S2)** : La lumière et l'image (الضوء والصورة) & L'électricité (الكهرباء)

---

## SEMESTRE 1 (S1) — La matière et l'environnement (المادة والبيئة)

---

### 1. `2ac-chim-air-autour-nous` — L'air qui nous entoure / الهواء من حولنا

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : L'air qui nous entoure
- **Titre officiel AR** : الهواء من حولنا
- **ID** : `2ac-chim-air-autour-nous`

#### Objectifs pédagogiques & concepts clés
- Connaître les couches principales de l'atmosphère terrestre (troposphère, stratosphère, mésosphère, thermosphère) et le rôle protecteur de la couche d'ozone.
- Comprendre que le vent résulte d'un déplacement horizontal d'air d'une zone de **haute pression (anticyclone)** vers une zone de **basse pression (dépression)**.

#### Cartographie des expériences / TP simulables

##### TP 1.1 : Formation du vent (gradient de pression atmosphérique)
- **Nom exact** : Simulation des couches atmosphériques et du déplacement horizontal de l'air (vent)
- **Hypothèse / Problématique** : Qu'est-ce qui met l'air en mouvement à la surface de la Terre pour former le vent ?
- **Matériel virtuel à modéliser en 3D** : Carte en relief low-poly avec deux zones A et B (soleil / nuages), baromètres en A et B, flèches de vent animées, coupe verticale des 4 couches atmosphériques.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Pression zone A : $P_A \in [970\ ;\ 1040]\ \text{hPa}$ ($[9{,}7\times 10^4\ ;\ 1{,}04\times 10^5]\ \text{Pa}$)
  - Pression zone B : $P_B \in [970\ ;\ 1040]\ \text{hPa}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Sens du vent (de la haute pression vers la basse pression)
  - Vitesse qualitative du vent proportionnelle à $|P_A - P_B|$
  - Type météorologique (anticyclone / dépression)
- **Modèle mathématique & équations exactes** :
  - Modèle qualitatif linéaire : $v_{\text{vent}} \propto |P_A - P_B|$, direction de $\max(P_A, P_B)$ vers $\min(P_A, P_B)$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Régler $P_A = 1030\ \text{hPa}$ (anticyclone) et $P_B = 990\ \text{hPa}$ (dépression) : observer le vent souffler de A vers B.
  2. Égaliser les pressions ($P_A = P_B = 1013\ \text{hPa}$) : le vent devient nul.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 2. `2ac-chim-proprietes-air` — Quelques propriétés de l'air et ses constituants / بعض خصائص الهواء ومكوناته

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Quelques propriétés de l'air et ses constituants
- **Titre officiel AR** : بعض خصائص الهواء ومكوناته
- **ID** : `2ac-chim-proprietes-air`

#### Objectifs pédagogiques & concepts clés
- Vérifier que l'air est compressible, expansible et possède une **masse** ($\approx 1{,}29\ \text{g/L}$ ou $1{,}29\ \text{kg/m}^3$ à $0\ ^\circ\text{C}$ et $1013\ \text{hPa}$, $\approx 1{,}20\ \text{g/L}$ à $20\ ^\circ\text{C}$).
- Connaître la composition volumique de l'air : environ **78 % diazote ($\text{N}_2$)**, **21 % dioxygène ($\text{O}_2$)**, **1 % autres gaz** (argon, $\text{CO}_2$, vapeur d'eau…).
- Utiliser la règle simplifiée $V_{\text{O}_2} \approx \frac{1}{5} V_{\text{air}}$ et $V_{\text{N}_2} \approx \frac{4}{5} V_{\text{air}}$.

#### Cartographie des expériences / TP simulables

##### TP 2.1 : Détermination de la masse d'un litre d'air
- **Nom exact** : Mesure expérimentale de la masse de $1\ \text{L}$ d'air par déplacement d'eau
- **Hypothèse / Problématique** : L'air a-t-il une masse ? Quelle est la masse d'un litre d'air dans les conditions ambiantes ?
- **Matériel virtuel à modéliser en 3D** : Ballon de sport gonflé, pompe, balance électronique, bouteille graduée de $1{,}5\ \text{L}$ retournée sur une cuve à eau, tuyau de transfert.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume d'air transféré dans la bouteille : $V \in [0{,}5\ ;\ 2{,}0]\ \text{L}$ ($[5\times 10^{-4}\ ;\ 2\times 10^{-3}]\ \text{m}^3$)
  - Température ambiante : $T \in \{0\ ^\circ\text{C}, 20\ ^\circ\text{C}, 25\ ^\circ\text{C}\}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse initiale du ballon $m_1$ (g), masse finale $m_2$ (g)
  - Masse d'air sortie $\Delta m = m_1 - m_2$ (g)
  - Masse volumique $\rho_{\text{air}} = \Delta m / V$ ($\text{g/L}$ et $\text{kg/m}^3$)
- **Modèle mathématique & équations exactes** :
  $$\rho_{\text{air}}(T) = \frac{P_0 \cdot M_{\text{air}}}{R \cdot T}$$
  avec $P_0 = 101325\ \text{Pa}$, $M_{\text{air}} = 0{,}029\ \text{kg/mol}$, $R = 8{,}314\ \text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$.
  À $T = 273{,}15\ \text{K}$ ($0\ ^\circ\text{C}$) : $\rho \approx 1{,}29\ \text{kg/m}^3$. À $T = 293{,}15\ \text{K}$ ($20\ ^\circ\text{C}$) : $\rho \approx 1{,}20\ \text{kg/m}^3$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Transférer $1{,}5\ \text{L}$ d'air à $20\ ^\circ\text{C}$ et calculer $\rho = 1{,}8 / 1{,}5 = 1{,}2\ \text{g/L}$.
  2. Comparer les volumes de $\text{O}_2$ et $\text{N}_2$ dans une salle de classe ($V_{\text{air}} = 100\ \text{m}^3 \Rightarrow V_{\text{O}_2} \approx 21\ \text{m}^3$, $V_{\text{N}_2} \approx 78\ \text{m}^3$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 3. `2ac-chim-molecules-atomes` — Les molécules et les atomes / الجزيئات والذرات

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Les molécules et les atomes
- **Titre officiel AR** : الجزيئات والذرات
- **ID** : `2ac-chim-molecules-atomes`

#### Objectifs pédagogiques & concepts clés
- Connaître la différence entre **atome** (brique élémentaire) et **molécule** (assemblage d'atomes).
- Connaître le symbole, le nom et le modèle sphérique coloré des atomes usuels : H (blanc), C (noir), O (rouge), N (bleu).
- Écrire et lire les formules chimiques des molécules courantes : $\text{H}_2\text{O}$, $\text{O}_2$, $\text{N}_2$, $\text{CO}_2$, $\text{CH}_4$, $\text{C}_4\text{H}_{10}$, $\text{CO}$, $\text{H}_2$.
- Distinguer **corps simple** ($\text{O}_2$, $\text{N}_2$, $\text{H}_2$) et **corps composé** ($\text{H}_2\text{O}$, $\text{CO}_2$, $\text{CH}_4$).

#### Cartographie des expériences / TP simulables

##### TP 3.1 : Constructeur de modèles moléculaires 3D
- **Nom exact** : Assemblage et identification de molécules à partir de modèles atomiques
- **Hypothèse / Problématique** : Comment représenter la composition microscopique d'un corps pur par sa formule chimique ?
- **Matériel virtuel à modéliser en 3D** : Boîte de modèles moléculaires (boules colorées H blanc, C noir, O rouge, N bleu, tiges de liaison) et plateau d'assemblage 3D rotatif.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Sélecteur d'atomes à ajouter : H, C, O, N
  - Sélecteur de molécule cible (`eau`, `dioxygène`, `diazote`, `dioxyde de carbone`, `méthane`, `butane`, `monoxyde de carbone`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Formule chimique générée (ex. $\text{CO}_2$)
  - Nombre de chaque type d'atome
  - Classification : `Corps simple` / `Corps composé`
- **Modèle mathématique & équations exactes** :
  - Dénombrement exact des atomes et vérification des valences usuelles (H : 1, O : 2, N : 3, C : 4).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Construire $\text{H}_2\text{O}$ (1 O + 2 H) et $\text{CO}_2$ (1 C + 2 O) et les classer en corps composés.
  2. Construire $\text{O}_2$ et $\text{N}_2$ et les classer en corps simples.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 4. `2ac-chim-combustions` — Les combustions / الاحتراقات

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Les combustions
- **Titre officiel AR** : الاحتراقات
- **ID** : `2ac-chim-combustions`

#### Objectifs pédagogiques & concepts clés
- Définir une combustion (combustible + comburant $\text{O}_2$ + énergie d'activation = triangle du feu).
- Décrire la combustion du **carbone** dans l'air et dans le dioxygène (test de l'eau de chaux qui se trouble $\Rightarrow \text{CO}_2$).
- Distinguer **combustion complète** (flamme bleue, excès d'oxygène, produits : $\text{CO}_2 + \text{H}_2\text{O}$) et **combustion incomplète** (flamme jaune, manque d'oxygène, produits : carbone $\text{C}$ + monoxyde de carbone $\text{CO}$ + $\text{CO}_2$ + $\text{H}_2\text{O}$).
- Connaître les dangers des combustions (intoxication au $\text{CO}$, incendie, asphyxie, explosion).

#### Cartographie des expériences / TP simulables

##### TP 4.1 : Combustion du butane au bec Bunsen (virole ouverte vs fermée)
- **Nom exact** : Étude de la combustion complète et incomplète du butane
- **Hypothèse / Problématique** : Quelle est l'influence de la quantité d'air (dioxygène) sur la combustion du butane ?
- **Matériel virtuel à modéliser en 3D** : Bec Bunsen avec virole rotative, soucoupe en porcelaine blanche, tube à essai contenant de l'eau de chaux limpide, pince en bois, détecteur de $\text{CO}$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Ouverture de la virole (apport en air / $\text{O}_2$) : $\theta \in [0\%\ ;\ 100\%]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Couleur et forme de la flamme : jaune orangé fumeuse ($0\%$) $\rightarrow$ bleue chaude non éclairante ($100\%$)
  - Dépôt noir de carbone (suie) sur la soucoupe si combustion incomplète
  - Buée ($\text{H}_2\text{O}$) et trouble de l'eau de chaux ($\text{CO}_2$)
  - Alerte concentration en $\text{CO}$ (gaz toxique inodore et incolore)
- **Modèle mathématique & équations exactes** :
  - Combustion complète du butane (virole ouverte, excès de $\text{O}_2$) :
    $$2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \longrightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$$
  - Combustion incomplète (virole fermée, défaut de $\text{O}_2$) : formation simultanée de $\text{C}$ (suie), $\text{CO}$, $\text{CO}_2$ et $\text{H}_2\text{O}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Fermer la virole ($\theta = 0\%$), approcher la soucoupe : dépôt noir de carbone + alerte $\text{CO}$.
  2. Ouvrir la virole ($\theta = 100\%$) : flamme bleue, absence de dépôt noir, eau de chaux qui se trouble.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 4.2 : Combustion du carbone dans l'air et dans le dioxygène pur
- **Nom exact** : Identification du dioxyde de carbone produit lors de la combustion du carbone
- **Hypothèse / Problématique** : Que devient le morceau de carbone lorsqu'il brûle dans le dioxygène ?
- **Matériel virtuel à modéliser en 3D** : Flacon de dioxygène pur bouché, morceau de charbon incandescent tenu par une pince, flacon d'air, eau de chaux.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Milieu : `air (21% O2)` / `dioxygène pur (100% O2)`
  - Masse initiale de carbone : $m_C \in [0{,}5\ ;\ 3{,}0]\ \text{g}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Vivacité de la combustion (incandescence vive avec étincelles dans $\text{O}_2$ pur)
  - Test à l'eau de chaux : trouble blanc laiteux ($\text{CO}_2$)
- **Modèle mathématique & équations exactes** :
  $$\text{C} + \text{O}_2 \longrightarrow \text{CO}_2$$
  Masse de $\text{CO}_2$ formée (si $\text{O}_2$ en excès) : $m_{\text{CO}_2} = m_C \cdot \frac{M_{\text{CO}_2}}{M_C} = m_C \cdot \frac{44}{12}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Plonger le charbon incandescent dans l'air puis dans le dioxygène pur et comparer l'intensité de la combustion.
  2. Verser de l'eau de chaux dans le flacon après combustion et observer le trouble blanc.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 5. `2ac-chim-notion-reaction-chimique` — Notion de réaction chimique / مفهوم التفاعل الكيميائي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Notion de réaction chimique
- **Titre officiel AR** : مفهوم التفاعل الكيميائي
- **ID** : `2ac-chim-notion-reaction-chimique`

#### Objectifs pédagogiques & concepts clés
- Distinguer **transformation physique** (changement d'état, dissolution) et **transformation chimique** (disparition de réactifs, apparition de nouveaux produits).
- Écrire le bilan littéral d'une réaction chimique : $\text{Réactifs} \longrightarrow \text{Produits}$.

#### Cartographie des expériences / TP simulables

##### TP 5.1 : Tri de transformations physiques vs chimiques
- **Nom exact** : Identification expérimentale d'une réaction chimique (vinaigre + bicarbonate, fer + soufre, fusion de la glace)
- **Hypothèse / Problématique** : Comment reconnaître qu'une transformation est chimique et non physique ?
- **Matériel virtuel à modéliser en 3D** : Erlenmeyer avec ballon de baudruche (dégagement de $\text{CO}_2$ vinaigre + bicarbonate), tube à essai chauffé (mélange fer + soufre), bécher avec glace qui fond.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Expérience sélectionnée : `vinaigre + bicarbonate`, `fusion glace`, `dissolution sel`, `fer + soufre (chauffage)`
  - Déclencheur : bouton `Lancer la transformation`
- **Grandeurs mesurables / observables (Outputs)** :
  - Signes observables (effervescence, gonflement du ballon, changement de couleur, dégagement thermique, aimantation avant/après pour Fe+S)
  - Verdict : `Transformation chimique` / `Transformation physique`
- **Modèle mathématique & équations exactes** :
  - Bilan fer + soufre : $\text{Fer} + \text{Soufre} \longrightarrow \text{Sulfure de fer}$ ($\text{Fe} + \text{S} \to \text{FeS}$).
  - Bilan vinaigre + bicarbonate (dégagement gazeux de $\text{CO}_2$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Observer que la limaille de fer est attirée par l'aimant avant chauffage, mais pas le sulfure de fer formé après.
  2. Comparer avec la fusion de la glace où aucune nouvelle substance n'apparaît.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 6. `2ac-chim-lois-reaction-chimique` — Les lois de la réaction chimique / قوانين التفاعل الكيميائي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Les lois de la réaction chimique
- **Titre officiel AR** : قوانين التفاعل الكيميائي
- **ID** : `2ac-chim-lois-reaction-chimique`

#### Objectifs pédagogiques & concepts clés
- Énoncer et vérifier la **loi de conservation de la masse** (Lavoisier) : la masse totale des réactifs consommés est égale à la masse totale des produits formés.
- Énoncer et appliquer la **loi de conservation des atomes** (en genre et en nombre).
- Équilibrer des équations chimiques simples ($\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$, $2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$, $3\,\text{Fe} + 2\,\text{O}_2 \to \text{Fe}_3\text{O}_4$, etc.).

#### Cartographie des expériences / TP simulables

##### TP 6.1 : Vérification de la loi de Lavoisier (enceinte fermée vs ouverte)
- **Nom exact** : Conservation de la masse lors de la réaction du calcaire/bicarbonate avec le vinaigre
- **Hypothèse / Problématique** : La masse change-t-elle au cours d'une réaction chimique qui dégage un gaz ?
- **Matériel virtuel à modéliser en 3D** : Balance électronique, erlenmeyer contenant du vinaigre, ballon de baudruche contenant du bicarbonate de soude fixé sur le goulot (mode `fermé` vs `ouvert`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mode d'enceinte : `fermée (ballon attaché)` / `ouverte (gaz s'échappe)`
  - Masse de bicarbonate : $m_{\text{NaHCO}_3} \in [1\ ;\ 10]\ \text{g}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse affichée avant et après réaction (g)
  - Écart de masse $\Delta m = m_{\text{après}} - m_{\text{avant}}$
- **Modèle mathématique & équations exactes** :
  - Mode fermé : $m_{\text{après}} = m_{\text{avant}} \implies \Delta m = 0$.
  - Mode ouvert : $\Delta m = -m_{\text{CO}_2}$ (le gaz produit s'échappe).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Réaliser la réaction en système ouvert : la balance baisse.
  2. Refaire en système fermé avec le ballon : le ballon gonfle et la balance reste strictement constante.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 6.2 : Atelier d'équilibrage d'équations chimiques (balance à atomes)
- **Nom exact** : Équilibrage interactif d'équations chimiques par conservation des atomes
- **Hypothèse / Problématique** : Comment ajuster les coefficients stœchiométriques pour respecter la conservation des atomes ?
- **Matériel virtuel à modéliser en 3D** : Balance à plateaux symbolique (gauche = réactifs, droite = produits) affichant les modèles moléculaires 3D et le compteur de chaque atome (C, H, O, Fe).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Équation choisie : `C + O2 -> CO2`, `H2 + O2 -> H2O`, `CH4 + O2 -> CO2 + H2O`, `C4H10 + O2 -> CO2 + H2O`, `Fe + O2 -> Fe3O4`
  - Coefficients stœchiométriques entiers : $a, b, c, d \in [1\ ;\ 15]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Nombre d'atomes de chaque type à gauche vs à droite
  - Inclinaison de la balance et validation `Équation équilibrée !`
- **Modèle mathématique & équations exactes** :
  - Pour chaque élément $X$ : $\sum_{\text{réactifs}} \nu_i \, n_{X,i} = \sum_{\text{produits}} \nu_j \, n_{X,j}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Équilibrer la combustion du méthane : $1\,\text{CH}_4 + 2\,\text{O}_2 \to 1\,\text{CO}_2 + 2\,\text{H}_2\text{O}$.
  2. Équilibrer la combustion du butane : $2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \to 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 7. `2ac-chim-substances-naturelles-synthetiques` — Les substances naturelles et synthétiques / المواد الطبيعية والمواد الصناعية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Les substances naturelles et synthétiques
- **Titre officiel AR** : المواد الطبيعية والمواد الصناعية
- **ID** : `2ac-chim-substances-naturelles-synthetiques`

#### Objectifs pédagogiques & concepts clés
- Distinguer une substance **naturelle** (extraite de la nature) d'une substance **synthétique** (fabriquée au laboratoire ou dans l'industrie).
- Comprendre que le pétrole et ses dérivés (plastiques, carburants) subissent des transformations chimiques / raffinage.

#### Cartographie des expériences / TP simulables

##### TP 7.1 : Synthèse du dioxygène (action de l'eau oxygénée ou permanganate) — module illustratif
- **Nom exact** : Préparation et identification du dioxygène synthétique
- **Hypothèse / Problématique** : Peut-on fabriquer au laboratoire un gaz identique au dioxygène naturel de l'air ?
- **Matériel virtuel à modéliser en 3D** : Erlenmeyer, entonnoir à robinet (eau oxygénée), flacon rempli d'eau retourné sur cuve (récupération par déplacement d'eau), bûchette incandescente.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Débit de réactif versé : $q \in [0\ ;\ 100\%]$
  - Action : `Tester à la bûchette incandescente`
- **Grandeurs mesurables / observables (Outputs)** :
  - Volume de gaz recueilli $V_{\text{O}_2}$ (mL)
  - Phénomène visuel : la bûchette incandescente se **rallume** vivement dans le flacon de $\text{O}_2$.
- **Modèle mathématique & équations exactes** :
  - Décomposition qualitative catalysée de $\text{H}_2\text{O}_2$ : $2\,\text{H}_2\text{O}_2 \to 2\,\text{H}_2\text{O} + \text{O}_2$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Recueillir du dioxygène par déplacement d'eau et le tester avec la bûchette incandescente.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P3`
- **Statut de vérification** : `to-verify` *(leçon parfois allégée ou traitée en activité documentaire selon les manuels)*

---

## SEMESTRE 2 (S2) — La lumière et l'image (الضوء والصورة) & L'électricité (الكهرباء)

---

### 8. `2ac-phys-lumiere-autour-nous` — La lumière autour de nous / الضوء من حولنا

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : La lumière autour de nous
- **Titre officiel AR** : الضوء من حولنا
- **ID** : `2ac-phys-lumiere-autour-nous`

#### Objectifs pédagogiques & concepts clés
- Distinguer **sources primaires** (produisent leur propre lumière : Soleil, flamme, lampe allumée, LED) et **sources secondaires / objets diffusants** (renvoient la lumière reçue : Lune, livre, miroir).
- Identifier des **récepteurs de lumière** (œil, photopile, pellicule photo / capteur, chlorophylle).

#### Cartographie des expériences / TP simulables

##### TP 8.1 : Classification interactive sources primaires, secondaires et récepteurs
- **Nom exact** : Mise en évidence de la condition de visibilité d'un objet (diffusion de la lumière)
- **Hypothèse / Problématique** : Pour voir un objet, suffit-il qu'il soit éclairé ?
- **Matériel virtuel à modéliser en 3D** : Pièce sombre modulable, lampe torche, objet diffusant (balle blanche / écran noir), œil de l'observateur, photorésistance (LDR) reliée à un ampèremètre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Lampe : ON / OFF
  - Nature de l'objet : `balle blanche`, `balle noire`, `miroir`, `Lune`
- **Grandeurs mesurables / observables (Outputs)** :
  - Visibilité de l'objet par l'œil, trajet du faisceau source $\rightarrow$ objet $\rightarrow$ œil.
- **Modèle mathématique & équations exactes** :
  - Condition de visibilité : présence d'une source primaire + trajet optique dégagé de l'objet diffusant vers l'œil.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Éteindre la source primaire : la balle blanche devient invisible (elle n'est qu'une source secondaire).
  2. Allumer la lampe et comparer la diffusion sur une balle blanche vs une balle noire.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 9. `2ac-phys-dispersion-lumiere` — Les sources et la dispersion de la lumière / المنابع الضوئية وتبدد الضوء

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : Les sources et la dispersion de la lumière
- **Titre officiel AR** : المنابع الضوئية وتبدد الضوء
- **ID** : `2ac-phys-dispersion-lumiere`

#### Objectifs pédagogiques & concepts clés
- Montrer que la lumière blanche est **polychromatique** (composée d'une infinité de radiations colorées du rouge au violet : spectre continu).
- Connaître le rôle du **prisme** (dispersion) et d'un **filtre coloré** (absorption de certaines radiations, transmission de sa propre couleur).
- Connaître la **synthèse additive** (disque de Newton, couleurs primaires R, V, B).

#### Cartographie des expériences / TP simulables

##### TP 9.1 : Dispersion de la lumière blanche par un prisme
- **Nom exact** : Décomposition de la lumière blanche par un prisme en verre
- **Hypothèse / Problématique** : La lumière blanche est-elle une lumière simple (monochromatique) ou composée ?
- **Matériel virtuel à modéliser en 3D** : Projecteur de lumière blanche (ou laser monochromatique), fente, prisme en verre 3D, écran blanc de réception, filtre coloré insérable.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Source : `lumière blanche` / `laser rouge` / `laser vert` / `laser bleu`
  - Filtre interposé : `aucun`, `rouge`, `vert`, `bleu`
  - Indice du prisme (verre) : $n_D \in [1{,}45\ ;\ 1{,}75]$
  - Angle d'incidence : $i \in [30^\circ\ ;\ 70^\circ]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Spectre projeté sur l'écran (rouge moins dévié, violet plus dévié)
  - Faisceau transmis après filtre
- **Modèle mathématique & équations exactes** :
  - Loi de Snell-Descartes sur les deux faces du prisme (angle au sommet $A = 60^\circ$) :
    $$\sin i = n(\lambda) \sin r, \quad r + r' = A, \quad n(\lambda) \sin r' = \sin i', \quad D = i + i' - A$$
  - Loi de Cauchy (dispersion) : $n(\lambda) = n_0 + \frac{B}{\lambda^2}$ (avec $\lambda_{\text{rouge}} \approx 700\ \text{nm}$, $\lambda_{\text{violet}} \approx 400\ \text{nm}$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Envoyer un faisceau de lumière blanche sur le prisme : observer le spectre continu (arc-en-ciel).
  2. Interposer un filtre rouge : seul le rouge subsiste sur l'écran.
  3. Remplacer la source par un laser vert : le faisceau est dévié sans être décomposé (monochromatique).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 10. `2ac-phys-propagation-lumiere` — La propagation de la lumière / انتشار الضوء

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : La propagation de la lumière
- **Titre officiel AR** : انتشار الضوء
- **ID** : `2ac-phys-propagation-lumiere`

#### Objectifs pédagogiques & concepts clés
- Distinguer milieu **transparent**, **translucide** et **opaque**.
- Énoncer le **principe de propagation rectiligne** de la lumière dans un milieu transparent et homogène.
- Connaître la vitesse de la lumière dans le vide et dans l'air : $c \approx 3 \times 10^8\ \text{m/s}$ ($300\,000\ \text{km/s}$).

#### Cartographie des expériences / TP simulables

##### TP 10.1 : Propagation rectiligne (3 cartons percés)
- **Nom exact** : Vérification expérimentale de la propagation rectiligne de la lumière
- **Hypothèse / Problématique** : Quel trajet suit la lumière dans un milieu homogène et transparent comme l'air ?
- **Matériel virtuel à modéliser en 3D** : Banc optique, source lumineuse (lampe / laser), 3 écrans/cartons percés mobiles verticalement et latéralement, écran blanc final.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Position latérale du carton central : $x_2 \in [-5\ ;\ +5]\ \text{cm}$ ($[-0{,}05\ ;\ +0{,}05]\ \text{m}$)
  - Milieu interposé : `air (transparent)`, `verre dépoli (translucide)`, `bois (opaque)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Rayon lumineux modélisé (visible ou arrêté par le carton)
  - Tache lumineuse sur l'écran final (présente uniquement si les 3 trous sont alignés)
- **Modèle mathématique & équations exactes** :
  - Alignement géométrique : la lumière atteint l'écran $\iff |x_2| \le r_{\text{trou}}$.
  - Temps de propagation : $t = \frac{d}{c}$ avec $c = 3 \times 10^8\ \text{m/s}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Aligner les 3 cartons ($x_2 = 0$) : la tache lumineuse apparaît sur l'écran.
  2. Décaler le carton central de $2\ \text{cm}$ : le rayon est bloqué.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 11. `2ac-phys-applications-propagation` — Applications de la propagation rectiligne de la lumière / تطبيقات الانتشار المستقيمي للضوء

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : Applications de la propagation rectiligne de la lumière
- **Titre officiel AR** : تطبيقات الانتشار المستقيمي للضوء
- **ID** : `2ac-phys-applications-propagation`

#### Objectifs pédagogiques & concepts clés
- Expliquer le fonctionnement de la **chambre noire** (image renversée, taille proportionnelle à la distance objet-sténopé et à la profondeur).
- Distinguer **ombre propre**, **ombre portée**, **cône d'ombre** et **pénombre** (source ponctuelle vs étendue).
- Expliquer les phénomènes d'**éclipse de Soleil** et d'**éclipse de Lune**.

#### Cartographie des expériences / TP simulables

##### TP 11.1 : Chambre noire (sténopé)
- **Nom exact** : Formation de l'image d'un objet lumineux à travers une chambre noire
- **Hypothèse / Problématique** : Quelles sont les caractéristiques de l'image formée par une chambre noire et comment varie sa taille ?
- **Matériel virtuel à modéliser en 3D** : Objet lumineux (flèche/bougie $AB$), boîte noire opaque avec sténopé réglable, écran translucide dépolissant (profondeur réglable).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Hauteur de l'objet : $AB \in [5\ ;\ 30]\ \text{cm}$ ($[0{,}05\ ;\ 0{,}30]\ \text{m}$)
  - Distance objet-sténopé : $d = OA \in [20\ ;\ 150]\ \text{cm}$
  - Profondeur de la chambre noire : $p = OA' \in [10\ ;\ 50]\ \text{cm}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Taille de l'image renversée $A'B'$ (cm)
  - Tracé des deux rayons extrêmes issus de $A$ et $B$ passant par $O$
- **Modèle mathématique & équations exactes** :
  - Théorème de Thalès :
    $$\frac{A'B'}{AB} = \frac{OA'}{OA} \implies A'B' = AB \cdot \frac{p}{d}$$
  - Image **renversée** et **nette** si le diamètre du sténopé est très petit.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Rapprocher l'objet ($d$ diminue) et observer l'agrandissement de l'image $A'B'$.
  2. Doubler la profondeur $p$ de la chambre noire : la taille de l'image double.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 11.2 : Ombres, pénombre et éclipses (Soleil–Terre–Lune)
- **Nom exact** : Formation des ombres et simulation des éclipses
- **Hypothèse / Problématique** : Quelle est la différence entre l'ombre portée obtenue avec une source ponctuelle et avec une source étendue ?
- **Matériel virtuel à modéliser en 3D** : Scène Soleil / Terre / Lune en orbite (mode éclipse) ou lampe / balle opaque / écran blanc (mode labo).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de source : `ponctuelle` / `étendue`
  - Mode : `laboratoire (balle)` / `astronomie (éclipses)`
  - Position angulaire de la Lune sur son orbite : $\theta \in [0^\circ\ ;\ 360^\circ]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Zones visibles : ombre propre, cône d'ombre, ombre portée, zone de pénombre
  - État : `éclipse de Soleil (totale / partielle)`, `éclipse de Lune`, `hors éclipse`
- **Modèle mathématique & équations exactes** :
  - Tangentes géométriques entre les bords de la source et de l'obstacle sphérique (lancer de rayons géométrique analytique).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Aligner Soleil–Lune–Terre pour provoquer une éclipse de Soleil.
  2. Aligner Soleil–Terre–Lune pour provoquer une éclipse de Lune.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 12. `2ac-phys-lentilles-minces` — Les lentilles minces / العدسات الرقيقة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : Les lentilles minces
- **Titre officiel AR** : العدسات الرقيقة
- **ID** : `2ac-phys-lentilles-minces`

#### Objectifs pédagogiques & concepts clés
- Distinguer **lentille convergente** (bords minces, centre épais) et **lentille divergente** (bords épais, centre mince).
- Connaître les éléments caractéristiques : centre optique $O$, axe optique principal, foyers objet $F$ et image $F'$, distance focale $f = OF'$.
- Calculer la **vergence** $C = \frac{1}{f}$ (unité SI : dioptrie, $\delta$ ou $\text{m}^{-1}$).

#### Cartographie des expériences / TP simulables

##### TP 12.1 : Caractéristiques d'une lentille convergente et mesure de sa focale
- **Nom exact** : Détermination de la distance focale $f$ et de la vergence $C$ d'une lentille convergente
- **Hypothèse / Problématique** : Où se concentrent des rayons lumineux parallèles après traversée d'une lentille convergente ?
- **Matériel virtuel à modéliser en 3D** : Banc optique gradué, faisceau laser multi-rayons parallèles, lentille mince convergente (ou divergente), écran blanc mobile.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de lentille : `convergente` / `divergente`
  - Distance focale : $f \in [5\ ;\ 50]\ \text{cm}$ ($[0{,}05\ ;\ 0{,}50]\ \text{m}$)
  - Position de l'écran : $x_{\text{écran}} \in [5\ ;\ 80]\ \text{cm}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Tracé exact des rayons réfractés convergeant en $F'$ (ou divergeant en semblant provenir de $F'$)
  - Vergence calculée $C = 1/f$ (en dioptries $\delta$)
  - Diamètre de la tache lumineuse sur l'écran (minimal à $x_{\text{écran}} = f$)
- **Modèle mathématique & équations exactes** :
  $$C = \frac{1}{f} \quad (\text{SI : }\delta = \text{m}^{-1})$$
  Avec $f > 0$ pour une lentille convergente et $f < 0$ pour une lentille divergente.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Régler une lentille avec $f = 20\ \text{cm}$ ($0{,}20\ \text{m}$) et déplacer l'écran jusqu'à obtenir le point le plus fin : lire $C = +5\ \delta$.
  2. Comparer deux lentilles ($f_1 = 10\ \text{cm}$, $f_2 = 25\ \text{cm}$) pour conclure que la plus convergente a la plus petite focale.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 13. `2ac-phys-image-lentille-convergente` — L'image formée par une lentille convergente / الصورة المحصل عليها بواسطة عدسة مجمعة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : L'image formée par une lentille convergente
- **Titre officiel AR** : الصورة المحصل عليها بواسطة عدسة مجمعة
- **ID** : `2ac-phys-image-lentille-convergente`

#### Objectifs pédagogiques & concepts clés
- Construire géométriquement l'image $A'B'$ d'un objet $AB$ en utilisant les **3 rayons particuliers** (passant par $O$, parallèle à l'axe $\to F'$, passant par $F \to$ parallèle).
- Connaître les caractéristiques de l'image selon la position de l'objet : $OA > 2f$, $OA = 2f$, $f < OA < 2f$, $OA = f$ (image à l'infini), $OA < f$ (image virtuelle droite agrandie = **loupe**).

#### Cartographie des expériences / TP simulables

##### TP 13.1 : Banc d'optique interactif et construction géométrique (5 cas)
- **Nom exact** : Étude des caractéristiques de l'image donnée par une lentille convergente selon la position de l'objet
- **Hypothèse / Problématique** : Comment évoluent la nature, le sens et la taille de l'image lorsqu'on rapproche l'objet de la lentille ?
- **Matériel virtuel à modéliser en 3D** : Banc optique gradué, objet lumineux $AB$ (flèche/F éclairé), lentille convergente sur pied, écran blanc mobile + option `Tracé des 3 rayons`.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Distance focale : $f \in [5\ ;\ 30]\ \text{cm}$ ($[0{,}05\ ;\ 0{,}30]\ \text{m}$)
  - Position de l'objet : $OA = -d$ avec $d \in [2\ ;\ 80]\ \text{cm}$
  - Hauteur de l'objet : $AB \in [1\ ;\ 10]\ \text{cm}$
  - Position de l'écran : $x_{\text{écran}} \in [0\ ;\ 100]\ \text{cm}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Position de l'image $OA'$ (cm), taille $A'B'$ (cm), grandissement $\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$
  - Caractéristiques : `réelle / virtuelle`, `droite / renversée`, `plus petite / égale / plus grande`
  - Flou de l'image sur l'écran selon l'écart $|x_{\text{écran}} - OA'|$
- **Modèle mathématique & équations exactes** :
  - Relation de conjugaison de Descartes (utilisée en moteur de calcul exact) :
    $$\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'} \implies \overline{OA'} = \frac{\overline{OA} \cdot f'}{\overline{OA} + f'}$$
  - Grandissement : $\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$.
  - Hypothèse : conditions de Gauss (lentille mince, rayons paraxiaux).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Placer l'objet à $d = 2f = 20\ \text{cm}$ ($f = 10\ \text{cm}$) et vérifier que l'image est nette à $OA' = 20\ \text{cm}$, réelle, renversée et de même taille ($\gamma = -1$).
  2. Placer l'objet à $d = 6\ \text{cm} < f$ : observer l'image **virtuelle, droite et agrandie** (principe de la loupe).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 14. `2ac-phys-instruments-optiques` — Étude de quelques instruments optiques / دراسة بعض الأجهزة البصرية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Optique (البصريات) — Physique
- **Titre officiel FR** : Étude de quelques instruments optiques (la loupe, l'œil)
- **Titre officiel AR** : دراسة بعض الأجهزة البصرية (المكبرة، العين)
- **ID** : `2ac-phys-instruments-optiques`

#### Objectifs pédagogiques & concepts clés
- Comprendre le principe de la **loupe** (lentille convergente de courte focale, objet placé à $d < f$).
- Assimiler l'œil réduit à une lentille convergente (cristallin) et un écran fixe (rétine).
- Identifier la **myopie** (image devant la rétine $\rightarrow$ correction par lentille divergente) et l'**hypermétropie** (image derrière la rétine $\rightarrow$ correction par lentille convergente).

#### Cartographie des expériences / TP simulables

##### TP 14.1 : Simulateur de l'œil réduit et correction (myopie / hypermétropie)
- **Nom exact** : Modélisation de la vision normale, de la myopie, de l'hypermétropie et de leur correction
- **Hypothèse / Problématique** : Quel type de verre correcteur permet de ramener une image floue sur la rétine ?
- **Matériel virtuel à modéliser en 3D** : Schéma optique 3D/coupe de l'œil (iris, cristallin déformable, rétine fixe), lentille correctrice amovible devant l'œil, faisceau lumineux issu d'un objet lointain.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Défaut visuel : `œil normal (emmétrope)`, `myope`, `hypermétrope`
  - Verre correcteur placé devant l'œil : `aucun`, `lentille divergente`, `lentille convergente`
  - Vergence du verre correcteur : $C_{\text{verre}} \in [-6\ ;\ +6]\ \delta$
- **Grandeurs mesurables / observables (Outputs)** :
  - Position du foyer image par rapport à la rétine (devant / sur / derrière)
  - Rendu visuel de la netteté perçue sur la rétine
- **Modèle mathématique & équations exactes** :
  - Association de lentilles minces accolées (approximation) : $C_{\text{tot}} = C_{\text{œil}} + C_{\text{verre}}$.
  - Image nette sur la rétine (située à $d_r \approx 17\ \text{mm}$) lorsque $f'_{\text{tot}} = d_r$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Activer `myope` : l'image se forme devant la rétine ; choisir une lentille divergente ($C < 0$) pour la ramener exactement sur la rétine.
  2. Activer `hypermétrope` : l'image se forme derrière la rétine ; corriger avec une lentille convergente ($C > 0$).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 15. `2ac-phys-courant-alternatif-sinusoidal` — Le courant électrique alternatif sinusoïdal / التيار الكهربائي المتناوب الجيبي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : Le courant électrique alternatif sinusoïdal
- **Titre officiel AR** : التيار الكهربائي المتناوب الجيبي
- **ID** : `2ac-phys-courant-alternatif-sinusoidal`

#### Objectifs pédagogiques & concepts clés
- Distinguer à l'oscilloscope une **tension continue** (droite horizontale) d'une **tension alternative sinusoïdale** (sinusoïde).
- Déterminer graphiquement : la tension maximale $U_{\max} = S_v \cdot Y$, la période $T = S_h \cdot X$, la fréquence $f = \frac{1}{T}$ (en Hz) et la tension efficace $U_{\text{eff}} = \frac{U_{\max}}{\sqrt{2}}$ (mesurée au voltmètre en mode AC).

#### Cartographie des expériences / TP simulables

##### TP 15.1 : Oscilloscope virtuel (mesure de $U_{\max}$, $U_{\text{eff}}$, $T$ et $f$)
- **Nom exact** : Visualisation et exploitation d'un oscillogramme d'une tension alternative sinusoïdale
- **Hypothèse / Problématique** : Comment mesurer la valeur maximale, la période et la fréquence d'une tension alternative avec un oscilloscope ?
- **Matériel virtuel à modéliser en 3D** : GBF (générateur basse fréquence), oscilloscope à écran quadrillé (8×10 divisions) avec boutons `S_v` et `S_h`, voltmètre AC branché en parallèle.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de signal : `continu (DC)` / `alternatif sinusoïdal (AC)`
  - Tension efficace du GBF : $U_{\text{eff}} \in [1\ ;\ 24]\ \text{V}$ (ou tension continue)
  - Fréquence du signal : $f \in [10\ ;\ 1000]\ \text{Hz}$
  - Sensibilité verticale : $S_v \in \{1, 2, 5, 10\}\ \text{V/div}$
  - Balayage horizontal : $S_h \in \{0{,}5, 1, 2, 5, 10, 20\}\ \text{ms/div}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Oscillogramme en temps réel $u(t) = U_{\max} \sin(2\pi f t)$
  - $U_{\max}$ (V), $U_{\text{eff}}$ (V affichée sur le voltmètre AC), période $T$ (ms et s), fréquence $f$ (Hz)
- **Modèle mathématique & équations exactes** :
  $$u(t) = U_{\max}\sin(2\pi f t), \quad U_{\max} = S_v \cdot Y_{\max}, \quad T = S_h \cdot X, \quad f = \frac{1}{T}, \quad U_{\text{eff}} = \frac{U_{\max}}{\sqrt{2}}$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Régler $S_v = 5\ \text{V/div}$ et $S_h = 5\ \text{ms/div}$ pour un signal de $f = 50\ \text{Hz}$ ($T = 20\ \text{ms} \Rightarrow X = 4\ \text{div}$) et $U_{\text{eff}} = 12\ \text{V}$ ($U_{\max} \approx 17\ \text{V}$).
  2. Vérifier le rapport $\frac{U_{\max}}{U_{\text{eff}}} \approx 1{,}414 = \sqrt{2}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 16. `2ac-phys-installation-electrique-domestique` — L'installation électrique domestique / التركيب الكهربائي المنزلي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 2AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : L'installation électrique domestique
- **Titre officiel AR** : التركيب الكهربائي المنزلي
- **ID** : `2ac-phys-installation-electrique-domestique`

#### Objectifs pédagogiques & concepts clés
- Identifier les fils du réseau domestique ($220\ \text{V} / 50\ \text{Hz}$ au Maroc) : **Phase (P, rouge/marron)**, **Neutre (N, bleu)** et **Terre (T, vert-jaune)**.
- Comprendre le montage en dérivation des appareils domestiques et le rôle du **disjoncteur**, des **fusibles**, de l'**interrupteur placé sur la phase** et de la **prise de terre**.

#### Cartographie des expériences / TP simulables

##### TP 16.1 : Tableau électrique domestique et test de sécurité
- **Nom exact** : Identification des fils (phase/neutre/terre) et test de surcharge/court-circuit domestique
- **Hypothèse / Problématique** : Pourquoi l'interrupteur doit-il être placé sur la phase et quel est le rôle du disjoncteur et du fil de terre ?
- **Matériel virtuel à modéliser en 3D** : Maquette de tableau électrique (disjoncteur principal calibré, fusibles, prise murale 2P+T, tournevis testeur, lampe + fer à repasser + four en dérivation).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Appareils allumés simultanément (charges sur multiprise) : lampe ($0{,}3\ \text{A}$), TV ($0{,}5\ \text{A}$), fer à repasser ($8\ \text{A}$), four ($10\ \text{A}$), radiateur ($9\ \text{A}$)
  - Calibre du disjoncteur : $I_{\max} \in \{10, 16, 20, 32\}\ \text{A}$
  - Position du tournevis testeur : `Phase`, `Neutre`, `Terre`
- **Grandeurs mesurables / observables (Outputs)** :
  - Intensité totale $I_{\text{tot}} = \sum I_k$ (A)
  - État du disjoncteur (`ON` / `disjoncté`)
  - Allumage de la lampe néon du tournevis testeur uniquement au contact de la phase.
- **Modèle mathématique & équations exactes** :
  - Loi des nœuds : $I_{\text{tot}} = \sum_k I_k$ ; coupure de sécurité si $I_{\text{tot}} > I_{\max}$.
  - Tensions efficaces : $U_{P-N} = 220\ \text{V}$, $U_{P-T} = 220\ \text{V}$, $U_{N-T} = 0\ \text{V}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tester les 3 bornes d'une prise avec le tournevis testeur pour repérer la phase.
  2. Brancher simultanément four + radiateur + fer à repasser sur un disjoncteur de $20\ \text{A}$ ($I_{\text{tot}} = 27\ \text{A} > 20\ \text{A}$) et observer la disjonction.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Tableau récapitulatif — 2AC

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `2ac-chim-air-autour-nous` | L'air qui nous entoure | S1 | 1 | 0 P1 / 1 P2 / 0 P3 | `verified` |
| `2ac-chim-proprietes-air` | Quelques propriétés de l'air et ses constituants | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-chim-molecules-atomes` | Les molécules et les atomes | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-chim-combustions` | Les combustions | S1 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-chim-notion-reaction-chimique` | Notion de réaction chimique | S1 | 1 | 0 P1 / 1 P2 / 0 P3 | `verified` |
| `2ac-chim-lois-reaction-chimique` | Les lois de la réaction chimique | S1 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-chim-substances-naturelles-synthetiques` | Les substances naturelles et synthétiques | S1 | 1 | 0 P1 / 0 P2 / 1 P3 | `to-verify` |
| `2ac-phys-lumiere-autour-nous` | La lumière autour de nous | S2 | 1 | 0 P1 / 1 P2 / 0 P3 | `verified` |
| `2ac-phys-dispersion-lumiere` | Les sources et la dispersion de la lumière | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-phys-propagation-lumiere` | La propagation de la lumière | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-phys-applications-propagation` | Applications de la propagation rectiligne | S2 | 2 | 1 P1 / 1 P2 / 0 P3 | `verified` |
| `2ac-phys-lentilles-minces` | Les lentilles minces | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-phys-image-lentille-convergente` | L'image formée par une lentille convergente | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-phys-instruments-optiques` | Étude de quelques instruments optiques | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-phys-courant-alternatif-sinusoidal` | Le courant électrique alternatif sinusoïdal | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `2ac-phys-installation-electrique-domestique` | L'installation électrique domestique | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
