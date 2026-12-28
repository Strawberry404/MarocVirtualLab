# Programme Officiel — 3ème Année Collège (3AC) — Physique-Chimie

**Cycle** : Secondaire Collégial (الثانوي الإعدادي)  
**Niveau** : 3ème Année Collège (3AC / السنة الثالثة إعدادي — Examen Régional) — Parcours FR / AR (BIOF)  
**Discipline** : Physique-Chimie (الفيزياء والكيمياء)  
**Organisation** :
- **Semestre 1 (S1)** : Les matériaux (المواد — Chimie)
- **Semestre 2 (S2)** : La mécanique (الميكانيك) et L'électricité (الكهرباء)

---

## SEMESTRE 1 (S1) — Les matériaux (المواد)

---

### 1. `3ac-chim-exemples-materiaux` — Exemples de quelques matériaux utilisés dans la vie quotidienne / أمثلة لبعض المواد المستعملة في حياتنا اليومية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Exemples de quelques matériaux utilisés dans la vie quotidienne
- **Titre officiel AR** : أمثلة لبعض المواد المستعملة في حياتنا اليومية
- **ID** : `3ac-chim-exemples-materiaux`

#### Objectifs pédagogiques & concepts clés
- Distinguer **objet** et **matériau** (un même objet peut être fabriqué avec plusieurs matériaux).
- Classer les matériaux en 3 grandes familles : **métaux**, **verres**, **plastiques (matières organiques)**.
- Identifier les 4 métaux usuels (**Fe, Cu, Al, Zn**) par leur couleur, aimantation et masse volumique.
- Identifier les 3 plastiques usuels (**PE, PS, PVC**) par les tests de flottabilité (eau douce / eau salée), de solubilité (acétone) et de flamme (test de Beilstein pour PVC).

#### Cartographie des expériences / TP simulables

##### TP 1.1 : Tests d'identification des métaux (Fe, Cu, Al, Zn)
- **Nom exact** : Identification expérimentale des quatre métaux usuels (fer, cuivre, aluminium, zinc)
- **Hypothèse / Problématique** : Comment identifier un échantillon métallique inconnu parmi le fer, le cuivre, l'aluminium et le zinc ?
- **Matériel virtuel à modéliser en 3D** : 4 plaques métalliques (dont 1 échantillon mystère), aimant droit, balance électronique, éprouvette graduée (mesure de $\rho$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Échantillon : `fer`, `cuivre`, `aluminium`, `zinc`, `mystère`
  - Test appliqué : `observation couleur`, `aimant`, `masse volumique`
- **Grandeurs mesurables / observables (Outputs)** :
  - Couleur (rouge-brique pour Cu, gris pour Fe/Al/Zn)
  - Attraction magnétique (oui uniquement pour **Fe**)
  - Masse volumique $\rho$ : Al ($2{,}7\ \text{g/cm}^3$), Zn ($7{,}1\ \text{g/cm}^3$), Fe ($7{,}9\ \text{g/cm}^3$), Cu ($8{,}9\ \text{g/cm}^3$)
- **Modèle mathématique & équations exactes** :
  $$\rho = \frac{m}{V} \quad (\text{SI : kg}\cdot\text{m}^{-3})$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Distinguer l'aluminium du zinc par leur masse volumique (tous deux gris et non magnétiques).
  2. Identifier un échantillon mystère grâce à l'arbre de décision (couleur $\to$ aimant $\to \rho$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 1.2 : Tests d'identification des plastiques (PE, PS, PVC)
- **Nom exact** : Tri et identification des matières plastiques (PE, PS, PVC)
- **Hypothèse / Problématique** : Quelles propriétés physiques et chimiques permettent de distinguer le polyéthylène (PE), le polystyrène (PS) et le polychlorure de vinyle (PVC) ?
- **Matériel virtuel à modéliser en 3D** : Bécher d'eau douce, bécher d'eau salée saturée, bécher d'acétone, bec Bunsen + fil de cuivre (test de la flamme verte pour PVC), 3 pastilles plastiques (PE, PS, PVC).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Plastique testé : `PE`, `PS`, `PVC`, `inconnu`
  - Test sélectionné : `eau douce`, `eau salée saturée`, `acétone`, `flamme (fil de cuivre)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Flotte dans l'eau douce : **PE** (non PS, non PVC)
  - Flotte dans l'eau salée saturée : **PE, PS** (coule : PVC)
  - Soluble dans l'acétone : **PS**
  - Flamme verte (présence de chlore) : **PVC**
- **Modèle mathématique & équations exactes** :
  - Comparaison de densités : $\rho_{\text{PE}} \approx 0{,}94\ \text{g/cm}^3 < \rho_{\text{eau}} = 1{,}00 < \rho_{\text{PS}} \approx 1{,}05 < \rho_{\text{eau salée}} \approx 1{,}15 < \rho_{\text{PVC}} \approx 1{,}38\ \text{g/cm}^3$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Plonger les 3 plastiques dans l'eau douce : seul le PE flotte.
  2. Identifier le PS restant par flottaison dans l'eau salée ou dissolution dans l'acétone, puis confirmer le PVC par la flamme verte.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 2. `3ac-chim-materiaux-electricite-atomes` — Les matériaux et l'électricité (Atomes et ions) / المواد والكهرباء (الذرات والأيونات)

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Les matériaux et l'électricité (Les atomes et les ions)
- **Titre officiel AR** : المواد والكهرباء (الذرات والأيونات)
- **ID** : `3ac-chim-materiaux-electricite-atomes`

#### Objectifs pédagogiques & concepts clés
- Décrire la structure de l'atome : **noyau** (charge $+Ze$) entouré d'un **nuage électronique** ($Z$ électrons, charge totale $-Ze$).
- Savoir que l'atome est électriquement neutre ($q_{\text{atome}} = 0$) avec $e = 1{,}6 \times 10^{-19}\ \text{C}$.
- Définir un **ion** (cation positif = perte d'électrons, anion négatif = gain d'électrons) et distinguer ion **monoatomique** et **polyatomique**.
- Calculer la charge du noyau, des électrons et de l'ion en fonction de $e$ et en Coulombs (C).

#### Cartographie des expériences / TP simulables

##### TP 2.1 : Constructeur interactif d'atome et d'ion
- **Nom exact** : Modélisation de la structure de l'atome et formation des cations et anions
- **Hypothèse / Problématique** : Comment un atome électriquement neutre se transforme-t-il en un ion chargé ?
- **Matériel virtuel à modéliser en 3D** : Modèle planétaire/couches 3D (noyau central avec indication $+Ze$, orbitales sphériques avec électrons mobiles), compteur de charge.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Numéro atomique $Z$ (sélecteur d'élément) : $Z \in [1\ ;\ 26]$ (ex. H, C, N, O, Na, Mg, Al, Cl, Ca, Fe)
  - Électrons perdus ou gagnés : $\Delta n_e \in [-3\ ;\ +3]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Charge du noyau : $q_n = +Z \cdot e$ (en fonction de $e$ et en C)
  - Charge des électrons : $q_e = -(Z + \Delta n_e) \cdot e$
  - Charge totale : $q_{\text{ion}} = q_n + q_e = -\Delta n_e \cdot e$
  - Formule symbolique générée (ex. $\text{Al}^{3+}$, $\text{Cl}^-$, $\text{O}^{2-}$, $\text{Fe}^{2+}$) et nature (`atome neutre`, `cation`, `anion`).
- **Modèle mathématique & équations exactes** :
  $$e = 1{,}6 \times 10^{-19}\ \text{C}, \quad q_{\text{noyau}} = +Z e, \quad q_{\text{électrons}} = -N_e e, \quad q_{\text{ion}} = (Z - N_e) e$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Sélectionner l'atome d'aluminium ($Z = 13$) et lui retirer 3 électrons : obtenir le cation $\text{Al}^{3+}$ ($q_e = -10e$, $q_{\text{ion}} = +3e = +4{,}8 \times 10^{-19}\ \text{C}$).
  2. Sélectionner le chlore ($Z = 17$) et lui ajouter 1 électron : obtenir l'anion $\text{Cl}^-$ ($q_e = -18e$, $q_{\text{ion}} = -e = -1{,}6 \times 10^{-19}\ \text{C}$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 3. `3ac-chim-reactions-materiaux-air` — Réactions de quelques matériaux avec l'air / تفاعلات بعض المواد مع الهواء

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Réactions de quelques matériaux avec l'air
- **Titre officiel AR** : تفاعلات بعض المواد مع الهواء
- **ID** : `3ac-chim-reactions-materiaux-air`

#### Objectifs pédagogiques & concepts clés
- Décrire l'**oxydation du fer** à l'air humide (formation de rouille poreuse $\text{Fe}_2\text{O}_3$, $4\,\text{Fe} + 3\,\text{O}_2 \to 2\,\text{Fe}_2\text{O}_3$) et connaître les méthodes de protection (peinture, vernis, galvanisation, alliage inox).
- Décrire l'**oxydation de l'aluminium** (formation d'alumine imperméable $\text{Al}_2\text{O}_3$, $4\,\text{Al} + 3\,\text{O}_2 \to 2\,\text{Al}_2\text{O}_3$).
- Analyser les produits de la **combustion des matériaux organiques** (papier, bois, PE, PS, PVC) : $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{C}$, $\text{CO}$, et gaz toxiques éventuels ($\text{HCl}$ pour le PVC, $\text{HCN}$ pour le nylon).

#### Cartographie des expériences / TP simulables

##### TP 3.1 : Facteurs de corrosion du fer (air sec, eau bouillie, air humide, eau salée)
- **Nom exact** : Mise en évidence des facteurs responsables de la formation de la rouille
- **Hypothèse / Problématique** : Quelles conditions sont nécessaires pour que le fer rouille ? Le sel accélère-t-il la corrosion ?
- **Matériel virtuel à modéliser en 3D** : 4 tubes à essai sur portoir avec clous en fer : (1) air sec + dessiccateur $\text{CaCl}_2$ bouché, (2) eau bouillie sans air + huile, (3) eau du robinet + air, (4) eau salée + air.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Temps écoulé (accéléré) : $t \in [0\ ;\ 14]\ \text{jours}$
  - Métal testé : `fer (clou)` / `aluminium (plaque)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Taux de corrosion visuel (couche rouge-brun poreuse pour Fe, couche gris-terne protectrice pour Al)
  - Comparaison des 4 tubes
- **Modèle mathématique & équations exactes** :
  - Oxydation du fer : $4\,\text{Fe} + 3\,\text{O}_2 \longrightarrow 2\,\text{Fe}_2\text{O}_3$
  - Oxydation de l'aluminium : $4\,\text{Al} + 3\,\text{O}_2 \longrightarrow 2\,\text{Al}_2\text{O}_3$
  - Cinétique visuelle qualitative : corrosion nulle en (1) et (2), modérée en (3), forte en (4).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Avancer le temps à 10 jours et constater que seul le fer en présence simultanée d'air et d'eau rouille (plus vite en eau salée).
  2. Comparer avec l'aluminium qui forme une fine pellicule d'alumine empêchant l'oxydation en profondeur.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 3.2 : Combustion d'un matériau organique et détection des produits
- **Nom exact** : Identification des produits de combustion du papier / polyéthylène (PE) / PVC
- **Hypothèse / Problématique** : Quels éléments chimiques peut-on déduire de la combustion des matières organiques ?
- **Matériel virtuel à modéliser en 3D** : Échantillon au-dessus d'un bec Bunsen, entonnoir renversé relié à un flacon d'eau de chaux et un détecteur $\text{HCl}$ / buée.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Matériau organique : `papier`, `bois`, `PE (polyéthylène)`, `PVC`
- **Grandeurs mesurables / observables (Outputs)** :
  - Présence de buée ($\text{H}_2\text{O} \Rightarrow$ atome H), trouble de l'eau de chaux ($\text{CO}_2 \Rightarrow$ atome C), dépôt noir (C), alerte $\text{HCl}$ (atome Cl pour le PVC).
- **Modèle mathématique & équations exactes** :
  - Analyse élémentaire qualitative : détection de $\text{H}_2\text{O} \implies \text{H}$ présent ; $\text{CO}_2 \implies \text{C}$ présent ; $\text{HCl} \implies \text{Cl}$ présent.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Brûler du papier et vérifier la formation de $\text{H}_2\text{O}$ et $\text{CO}_2$.
  2. Brûler du PVC et observer le dégagement de gaz chlorhydrique $\text{HCl}$ (danger des combustions plastiques).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 4. `3ac-chim-solutions-acides-basiques` — Les solutions acides et basiques / المحاليل الحمضية والمحاليل القاعدية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Les solutions acides et basiques
- **Titre officiel AR** : المحاليل الحمضية والمحاليل القاعدية
- **ID** : `3ac-chim-solutions-acides-basiques`

#### Objectifs pédagogiques & concepts clés
- Connaître l'**échelle de pH** (de $0$ à $14$ à $25\ ^\circ\text{C}$) :
  - **Acide** : $\text{pH} < 7$ (majorité d'ions $\text{H}^+$).
  - **Neutre** : $\text{pH} = 7$ ($[\text{H}^+] = [\text{HO}^-]$).
  - **Basique** : $\text{pH} > 7$ (majorité d'ions $\text{HO}^-$).
- Mesurer le pH avec le **papier pH** (valeur approchée) et le **pH-mètre** (valeur précise).
- Connaître l'effet de la **dilution** sur le pH : lorsqu'on dilue une solution acide ou basique avec de l'eau distillée, son pH se rapproche toujours de **7** (sans le dépasser).

#### Cartographie des expériences / TP simulables

##### TP 4.1 : Mesure de pH et dilution d'une solution acide ou basique
- **Nom exact** : Classification des solutions aqueuses selon leur pH et étude de l'effet de la dilution
- **Hypothèse / Problématique** : Comment mesurer précisément l'acidité d'une solution ? Comment évolue le pH lorsqu'on ajoute de l'eau distillée ?
- **Matériel virtuel à modéliser en 3D** : Bécher gradué, pH-mètre numérique avec sonde plongeante, bandelette de papier pH + échelle colorée, flacons de solutions (acide chlorhydrique, jus de citron, vinaigre, eau distillée, eau salée, eau de savon, eau de Javel, soude NaOH).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Solution initiale : sélecteur (pH initial de $1{,}0$ à $13{,}0$)
  - Volume initial : $V_0 \in [10\ ;\ 100]\ \text{mL}$
  - Volume d'eau distillée ajouté : $V_{\text{eau}} \in [0\ ;\ 900]\ \text{mL}$
- **Grandeurs mesurables / observables (Outputs)** :
  - pH affiché au pH-mètre (précision $0{,}1$) et couleur du papier pH
  - Courbe $\text{pH} = f(V_{\text{eau}})$ tendant asymptotiquement vers $7$
  - Classification : `Solution acide` / `neutre` / `basique`
- **Modèle mathématique & équations exactes** :
  - Pour un acide fort dilué (facteur de dilution $D = \frac{V_0 + V_{\text{eau}}}{V_0}$) :
    $$[\text{H}^+] = \frac{10^{-\text{pH}_0}}{D} \quad (\text{avec autoprotolyse de l'eau } K_e = 10^{-14} \text{ pour borner à } \text{pH} \to 7)$$
  - Exactitude complète (équation du second degré) : $[\text{H}^+]^2 - c_a [\text{H}^+] - K_e = 0 \implies \text{pH} = -\log_{10}[\text{H}^+]$ pour un acide fort, et symétriquement pour une base forte ($\text{pH} = 14 + \log_{10}[\text{HO}^-]$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Mesurer le pH d'une solution d'acide chlorhydrique ($\text{pH} = 2{,}0$), diluer 10 fois ($V_{\text{eau}} = 9 V_0$) et vérifier $\text{pH} \approx 3{,}0$.
  2. Diluer une solution de soude ($\text{pH} = 12{,}0$) 10 fois et observer que le pH **diminue** vers $11{,}0$ (se rapproche de 7).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 5. `3ac-chim-reactions-materiaux-solutions` — Réactions de quelques matériaux avec les solutions acides et basiques / تفاعلات بعض المواد مع المحاليل الحمضية والقاعدية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Réactions de quelques matériaux avec les solutions acides et basiques
- **Titre officiel AR** : تفاعلات بعض المواد مع المحاليل الحمضية والقاعدية
- **ID** : `3ac-chim-reactions-materiaux-solutions`

#### Objectifs pédagogiques & concepts clés
- Écrire les équations-bilan des réactions de **HCl** ($\text{H}^+ + \text{Cl}^-$) avec :
  - **Fer** : $\text{Fe} + 2\,\text{H}^+ \to \text{Fe}^{2+} + \text{H}_2\uparrow$
  - **Zinc** : $\text{Zn} + 2\,\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$
  - **Aluminium** : $2\,\text{Al} + 6\,\text{H}^+ \to 2\,\text{Al}^{3+} + 3\,\text{H}_2\uparrow$
  - **Cuivre** : **aucune réaction**.
- Identifier le dihydrogène ($\text{H}_2$) par le test de la flamme (**détonation / « pop »**).
- Connaître la réactivité de la **soude (NaOH)** avec l'aluminium et le zinc (dégagement de $\text{H}_2$), et absence de réaction avec le fer et le cuivre.

#### Cartographie des expériences / TP simulables

##### TP 5.1 : Action de l'acide chlorhydrique (HCl) et de la soude (NaOH) sur Fe, Zn, Al et Cu
- **Nom exact** : Étude de la réactivité des métaux usuels avec HCl et NaOH
- **Hypothèse / Problématique** : Tous les métaux réagissent-ils avec l'acide chlorhydrique et la solution d'hydroxyde de sodium ?
- **Matériel virtuel à modéliser en 3D** : 4 tubes à essai sur portoir contenant respectivement de la grenaille/poudre de Fe, Zn, Al, Cu, compte-gouttes (HCl ou NaOH), allumette (test de $\text{H}_2$), pH-mètre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Réactif versé : `HCl (acide chlorhydrique)` / `NaOH (soude)`
  - Métal : `Fe (fer)`, `Zn (zinc)`, `Al (aluminium)`, `Cu (cuivre)`
  - Action : `Approcher une allumette enflammée`
- **Grandeurs mesurables / observables (Outputs)** :
  - Effervescence (bulles de $\text{H}_2$) ou absence de réaction
  - Couleur finale de la solution (vert pâle pour $\text{Fe}^{2+}$, incolore pour $\text{Zn}^{2+}$ et $\text{Al}^{3+}$)
  - Évolution du pH (augmente quand $\text{H}^+$ est consommé par HCl)
  - Bruit/flash de détonation « pop » si $\text{H}_2$ présent
  - Équation chimique simplifiée équilibrée
- **Modèle mathématique & équations exactes** :
  - Avec HCl :
    - $\text{Fe} + 2\,\text{H}^+ \to \text{Fe}^{2+} + \text{H}_2\uparrow$
    - $\text{Zn} + 2\,\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$
    - $2\,\text{Al} + 6\,\text{H}^+ \to 2\,\text{Al}^{3+} + 3\,\text{H}_2\uparrow$
    - $\text{Cu} + \text{H}^+ \to \text{pas de réaction}$
  - Avec NaOH : réaction uniquement avec **Al** et **Zn** (dégagement de $\text{H}_2$) ; pas de réaction avec **Fe** et **Cu**.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Verser HCl sur les 4 métaux : observer l'effervescence dans Fe, Zn, Al et l'absence de réaction dans Cu ; tester le gaz à l'allumette.
  2. Verser NaOH sur Al et Fe : constater que seul Al est attaqué.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 6. `3ac-chim-tests-reconnaissance-ions` — Tests de reconnaissance de quelques ions / روائز الكشف عن بعض الأيونات

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Tests de reconnaissance de quelques ions
- **Titre officiel AR** : روائز الكشف عن بعض الأيونات
- **ID** : `3ac-chim-tests-reconnaissance-ions`

#### Objectifs pédagogiques & concepts clés
- Identifier les ions métalliques à l'aide de la solution d'**hydroxyde de sodium (soude, $\text{Na}^+ + \text{HO}^-$)** :
  - $\text{Cu}^{2+}$ $\rightarrow$ précipité **bleu** ($\text{Cu(OH)}_2$)
  - $\text{Fe}^{2+}$ $\rightarrow$ précipité **vert** ($\text{Fe(OH)}_2$)
  - $\text{Fe}^{3+}$ $\rightarrow$ précipité **rouille / brun-orangé** ($\text{Fe(OH)}_3$)
  - $\text{Zn}^{2+}$ $\rightarrow$ précipité **blanc** ($\text{Zn(OH)}_2$, soluble dans excès de soude)
  - $\text{Al}^{3+}$ $\rightarrow$ précipité **blanc** ($\text{Al(OH)}_3$, soluble dans excès de soude)
- Identifier l'ion chlorure **$\text{Cl}^-$** à l'aide du **nitrate d'argent ($\text{Ag}^+ + \text{NO}_3^-$)** : précipité **blanc** ($\text{AgCl}$) qui **noircit à la lumière**.

#### Cartographie des expériences / TP simulables

##### TP 6.1 : Laboratoire d'analyse ionique (précipités NaOH et $\text{AgNO}_3$)
- **Nom exact** : Identification expérimentale des ions $\text{Cu}^{2+}$, $\text{Fe}^{2+}$, $\text{Fe}^{3+}$, $\text{Zn}^{2+}$, $\text{Al}^{3+}$ et $\text{Cl}^-$
- **Hypothèse / Problématique** : Quel réactif permet d'identifier les ions présents dans une solution aqueuse inconnue ?
- **Matériel virtuel à modéliser en 3D** : Portoir de 6 tubes à essai (solutions ioniques colorées/incolores + solution inconnue), deux flacons compte-gouttes (`NaOH` et `AgNO3`), lampe UV/lumière solaire (pour le noircissement d'AgCl).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Solution testée : `CuSO4`, `FeSO4`, `FeCl3`, `ZnCl2`, `AlCl3`, `NaCl`, `solution inconnue`
  - Réactif ajouté : `NaOH (soude)` / `AgNO3 (nitrate d'argent)`
  - Exposition à la lumière : `obscurité` / `lumière`
- **Grandeurs mesurables / observables (Outputs)** :
  - Couleur et texture du précipité formé (bleu, vert, rouille, blanc gélatineux, blanc cailleboté noircissant à la lumière)
  - Équation de précipitation correspondante
- **Modèle mathématique & équations exactes** :
  - $\text{Cu}^{2+} + 2\,\text{HO}^- \to \text{Cu(OH)}_{2\downarrow}$ (bleu)
  - $\text{Fe}^{2+} + 2\,\text{HO}^- \to \text{Fe(OH)}_{2\downarrow}$ (vert)
  - $\text{Fe}^{3+} + 3\,\text{HO}^- \to \text{Fe(OH)}_{3\downarrow}$ (rouille)
  - $\text{Zn}^{2+} + 2\,\text{HO}^- \to \text{Zn(OH)}_{2\downarrow}$ (blanc)
  - $\text{Al}^{3+} + 3\,\text{HO}^- \to \text{Al(OH)}_{3\downarrow}$ (blanc)
  - $\text{Ag}^+ + \text{Cl}^- \to \text{AgCl}_{\downarrow}$ (blanc, noircit à la lumière)
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Ajouter quelques gouttes de NaOH dans les solutions de $\text{Cu}^{2+}$, $\text{Fe}^{2+}$ et $\text{Fe}^{3+}$ et observer la couleur caractéristique de chaque précipité.
  2. Identifier les deux ions d'une solution inconnue de $\text{FeCl}_3$ en utilisant successivement `NaOH` (rouille $\Rightarrow \text{Fe}^{3+}$) et `AgNO3` + lumière (blanc noircissant $\Rightarrow \text{Cl}^-$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 7. `3ac-chim-dangers-materiaux` — Dangers de quelques matériaux utilisés dans la vie quotidienne / أخطار بعض المواد المستعملة في حياتنا اليومية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matériaux (المواد) — Chimie
- **Titre officiel FR** : Dangers de quelques matériaux utilisés dans la vie quotidienne
- **Titre officiel AR** : أخطار بعض المواد المستعملة في حياتنا اليومية
- **ID** : `3ac-chim-dangers-materiaux`

#### Objectifs pédagogiques & concepts clés
- Reconnaître les pictogrammes de sécurité chimique (corrosif, inflammable, toxique, irritant, danger pour l'environnement).
- Connaître les règles de sécurité (gants, lunettes, dilution acide dans l'eau et **jamais** l'eau dans l'acide) et l'intérêt du tri/recyclage.

#### Cartographie des expériences / TP simulables

##### TP 7.1 : Lecture d'étiquettes et simulation des consignes de sécurité
- **Nom exact** : Atelier interactif des pictogrammes de sécurité et bonnes pratiques au laboratoire
- **Hypothèse / Problématique** : Quelles précautions prendre lors de la manipulation d'une solution acide ou basique concentrée ?
- **Matériel virtuel à modéliser en 3D** : Paillasse de chimie, flacons étiquetés (pictogrammes GHS/SGH), équipements de protection individuelle (EPI : blouse, lunettes, gants).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Produit choisi + ordre de mélange (`acide dans eau` vs `eau dans acide`)
  - EPI équipés (cases à cocher)
- **Grandeurs mesurables / observables (Outputs)** :
  - Score de sécurité / validation des pictogrammes et alerte de projection si `eau dans acide`.
- **Modèle mathématique & équations exactes** :
  - Modèle à règles logiques pédagogiques (aucun calcul physique continu).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Associer les pictogrammes aux dangers (corrosif pour NaOH/HCl concentré, toxique pour méthanol).
  2. Choisir l'ordre correct de dilution (verser l'acide doucement dans l'eau).
- **Mode de représentation recommandé** : `2D-schematique`
- **Niveau de priorité / faisabilité** : `P3`
- **Statut de vérification** : `to-verify` *(souvent traité en fin de S1 comme leçon courte ou activité de synthèse)*

---

## SEMESTRE 2 (S2) — La mécanique (الميكانيك) et L'électricité (الكهرباء)

---

### 8. `3ac-phys-mouvement-repos` — Le mouvement et le repos / الحركة والسكون

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Mécanique (الميكانيك) — Physique
- **Titre officiel FR** : Le mouvement et le repos
- **Titre officiel AR** : الحركة والسكون
- **ID** : `3ac-phys-mouvement-repos`

#### Objectifs pédagogiques & concepts clés
- Comprendre la **relativité du mouvement** : un corps est en mouvement ou au repos par rapport à un **référentiel** choisi.
- Identifier la **trajectoire** d'un point mobile (rectiligne, circulaire, curviligne).
- Distinguer **mouvement de translation** (rectiligne, circulaire, curviligne) et **mouvement de rotation**.

#### Cartographie des expériences / TP simulables

##### TP 8.1 : Relativité du mouvement et trajectoires (bus / observateur)
- **Nom exact** : Observation de la trajectoire d'un point mobile dans différents référentiels
- **Hypothèse / Problématique** : Un même objet peut-il être à la fois en mouvement et au repos selon le référentiel choisi ?
- **Matériel virtuel à modéliser en 3D** : Route avec un bus en mouvement (contenant un passager assis A et un passager marchant B), observateur fixe C sur le trottoir, roue de vélo avec point marqué sur la jante.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Référentiel choisi (caméra attachée) : `trottoir (C)`, `bus (A)`
  - Vitesse du bus : $v_{\text{bus}} \in [0\ ;\ 20]\ \text{m/s}$
  - Mode : `bus et passagers` / `point sur roue de vélo`
- **Grandeurs mesurables / observables (Outputs)** :
  - État de mouvement de A, B, C (`au repos` / `en mouvement`)
  - Tracé persistant de la trajectoire (droite, cercle, cycloïde)
- **Modèle mathématique & équations exactes** :
  - Transformation galiléenne de position : $\vec{r}_{M/R'}(t) = \vec{r}_{M/R}(t) - \vec{r}_{R'/R}(t)$.
  - Pour un point sur une roue de rayon $r$ roulant sans glisser : $x(t) = r(\omega t - \sin\omega t)$, $y(t) = r(1 - \cos\omega t)$ (cycloïde dans le référentiel route, cercle dans le référentiel cadre du vélo).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Passer du référentiel `trottoir` au référentiel `bus` : le passager A passe de `en mouvement` à `au repos`.
  2. Observer la trajectoire d'un point de la jante d'une roue de vélo depuis le vélo (cercle) puis depuis le sol (cycloïde).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 9. `3ac-phys-vitesse-moyenne` — La vitesse moyenne / السرعة المتوسطة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Mécanique (الميكانيك) — Physique
- **Titre officiel FR** : La vitesse moyenne
- **Titre officiel AR** : السرعة المتوسطة
- **ID** : `3ac-phys-vitesse-moyenne`

#### Objectifs pédagogiques & concepts clés
- Calculer la **vitesse moyenne** $v_m = \frac{d}{t}$ (unité SI : $\text{m/s}$, conversion $1\ \text{m/s} = 3{,}6\ \text{km/h}$).
- Exploiter une **chronophotographie** pour identifier un mouvement **uniforme**, **accéléré** ou **ralenti (retardé)**.
- Calculer la **distance d'arrêt** $D_A = D_R + D_F$ avec $D_R = v \cdot t_R$ et sensibiliser à la sécurité routière.

#### Cartographie des expériences / TP simulables

##### TP 9.1 : Chronophotographie (uniforme, accéléré, ralenti)
- **Nom exact** : Étude de la nature du mouvement d'un mobile par chronophotographie
- **Hypothèse / Problématique** : Comment reconnaître si un mouvement est uniforme, accéléré ou ralenti à partir des positions successives à intervalles de temps égaux ?
- **Matériel virtuel à modéliser en 3D** : Piste rectiligne graduée, chariot / voiture miniature, stroboscope virtuel laissant des silhouettes fantômes à intervalles $\tau$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Accélération constante : $a \in [-5\ ;\ +5]\ \text{m/s}^2$
  - Vitesse initiale : $v_0 \in [0\ ;\ 20]\ \text{m/s}$
  - Intervalle entre prises : $\tau \in [0{,}2\ ;\ 1{,}0]\ \text{s}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Distances successives $d_i$ entre deux positions consécutives
  - Vitesse moyenne $v_m = d_{\text{tot}}/t_{\text{tot}}$ (en m/s et km/h)
  - Nature du mouvement (`uniforme`, `accéléré`, `ralenti`)
- **Modèle mathématique & équations exactes** :
  $$x(t) = v_0 t + \frac{1}{2} a t^2, \quad v(t) = v_0 + a t, \quad v_m = \frac{x(t_f) - x(t_0)}{t_f - t_0}$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Régler $a = 0$ : les distances $d_i$ sont égales (mouvement uniforme).
  2. Régler $a > 0$ puis $a < 0$ et comparer l'espacement des silhouettes.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 9.2 : Distance d'arrêt et sécurité routière ($D_A = D_R + D_F$)
- **Nom exact** : Influence de la vitesse, de l'état de la route et du temps de réaction sur la distance d'arrêt
- **Hypothèse / Problématique** : Si la vitesse d'une voiture double, sa distance d'arrêt double-t-elle aussi ?
- **Matériel virtuel à modéliser en 3D** : Route avec obstacle soudain (panneau stop / piéton), véhicule, marqueurs visuels colorés pour $D_R$ (jaune) et $D_F$ (rouge).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Vitesse initiale : $v \in [20\ ;\ 120]\ \text{km/h}$ ($[5{,}56\ ;\ 33{,}33]\ \text{m/s}$)
  - Temps de réaction du conducteur : $t_R \in [0{,}5\ ;\ 2{,}5]\ \text{s}$ (défaut $1\ \text{s}$)
  - État de la chaussée : `route sèche` ($\mu = 0{,}8$), `route mouillée` ($\mu = 0{,}45$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Distance de réaction $D_R$ (m), distance de freinage $D_F$ (m), distance d'arrêt $D_A$ (m)
  - Indicateur `Arrêt avant l'obstacle` / `Collision !`
- **Modèle mathématique & équations exactes** :
  $$D_R = v \cdot t_R, \quad D_F = \frac{v^2}{2 \mu g}, \quad D_A = D_R + D_F$$
  (avec $v$ en $\text{m/s}$ et $g = 9{,}81\ \text{m/s}^2$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer $D_A$ à $50\ \text{km/h}$ vs $100\ \text{km/h}$ sur route sèche ($t_R = 1\ \text{s}$) : montrer que $D_F$ est **multipliée par 4**.
  2. Passer en mode `route mouillée` à $90\ \text{km/h}$ et observer la collision potentielle.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 10. `3ac-phys-actions-mecaniques-forces` — Les actions mécaniques – Notion de force / التأثيرات الميكانيكية - مفهوم القوة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Mécanique (الميكانيك) — Physique
- **Titre officiel FR** : Les actions mécaniques – Notion de force
- **Titre officiel AR** : التأثيرات الميكانيكية - مفهوم القوة
- **ID** : `3ac-phys-actions-mecaniques-forces`

#### Objectifs pédagogiques & concepts clés
- Distinguer **effet statique** (déformation, maintien en équilibre) et **effet dynamique** (mise en mouvement, modification de la vitesse ou de la trajectoire).
- Classer les actions mécaniques : **de contact** (localisée / répartie) et **à distance** (toujours répartie).
- Réaliser le **bilan des forces** exercées sur un système étudié.
- Connaître les **4 caractéristiques d'une force** : point d'application, droite d'action (direction), sens, intensité $F$ (mesurée au **dynamomètre**, unité SI : **Newton, N**).
- Représenter une force par un **vecteur $\vec{F}$** à une échelle donnée.

#### Cartographie des expériences / TP simulables

##### TP 10.1 : Dynamomètre et représentation vectorielle d'une force
- **Nom exact** : Mesure de l'intensité d'une force au dynamomètre et tracé du vecteur force $\vec{F}$
- **Hypothèse / Problématique** : Comment mesurer une force et la représenter fidèlement sur un schéma ?
- **Matériel virtuel à modéliser en 3D** : Dynamomètre à ressort vertical gradué en Newtons (0 à 10 N), potence, masses marquées suspendues, vecteur flèche 3D/2D superposé.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Intensité de la force appliquée : $F \in [0\ ;\ 10]\ \text{N}$
  - Angle d'application (pour mode vecteur libre) : $\theta \in [0^\circ\ ;\ 360^\circ]$
  - Échelle choisie : `1 cm ↔ 1 N`, `1 cm ↔ 2 N`, `1 cm ↔ 5 N`
- **Grandeurs mesurables / observables (Outputs)** :
  - Allongement du ressort $\Delta l$ (cm)
  - Intensité $F$ lue sur le dynamomètre (N)
  - Longueur exacte de la flèche vectorielle (cm) et fiche des 4 caractéristiques
- **Modèle mathématique & équations exactes** :
  - Loi de Hooke (dynamomètre idéal) : $F = k \cdot \Delta l$.
  - Longueur de représentation : $L_{\text{vecteur}} = \frac{F}{E}$ (où $E$ est l'échelle en $\text{N/cm}$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Suspendre un solide exerçant $F = 4\ \text{N}$ et vérifier que sa flèche mesure $2\ \text{cm}$ à l'échelle `1 cm ↔ 2 N`.
  2. Identifier la droite d'action, le sens et le point d'application sur un exemple de solide posé sur un plan horizontal.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 11. `3ac-phys-equilibre-corps-deux-forces` — Équilibre d'un corps soumis à deux forces / توازن جسم خاضع لقوتين

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Mécanique (الميكانيك) — Physique
- **Titre officiel FR** : Équilibre d'un corps soumis à deux forces
- **Titre officiel AR** : توازن جسم خاضع لقوتين
- **ID** : `3ac-phys-equilibre-corps-deux-forces`

#### Objectifs pédagogiques & concepts clés
- Énoncer les **conditions d'équilibre** d'un corps solide soumis à deux forces $\vec{F}_1$ et $\vec{F}_2$ :
  - Même droite d'action ;
  - Même intensité ($F_1 = F_2$) ;
  - Sens opposés ($\vec{F}_1 + \vec{F}_2 = \vec{0}$).

#### Cartographie des expériences / TP simulables

##### TP 11.1 : Solide léger en équilibre entre deux dynamomètres
- **Nom exact** : Vérification expérimentale des conditions d'équilibre d'un solide soumis à deux forces
- **Hypothèse / Problématique** : Quelles relations doivent vérifier deux forces $\vec{F}_1$ et $\vec{F}_2$ pour qu'un corps léger reste immobile ?
- **Matériel virtuel à modéliser en 3D** : Plaque de carton très légère (poids négligeable devant $F_1, F_2$) tendue par deux dynamomètres réglables en angle et en intensité, vecteurs $\vec{F}_1$ et $\vec{F}_2$ affichés.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Intensité $F_1 \in [1\ ;\ 10]\ \text{N}$, direction $\theta_1 \in [0^\circ\ ;\ 360^\circ]$
  - Intensité $F_2 \in [1\ ;\ 10]\ \text{N}$, direction $\theta_2 \in [0^\circ\ ;\ 360^\circ]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Vecteur somme résultant $\vec{F}_1 + \vec{F}_2$ (affiché en vert) et sa norme (N)
  - État dynamique du solide : `Équilibre stable` (si $\vec{F}_1 + \vec{F}_2 = \vec{0}$ et même droite d'action) ou `En mouvement / rotation`
- **Modèle mathématique & équations exactes** :
  - Somme vectorielle : $\vec{R} = \vec{F}_1 + \vec{F}_2 = (F_1 \cos\theta_1 + F_2 \cos\theta_2,\; F_1 \sin\theta_1 + F_2 \sin\theta_2)$.
  - Équilibre $\iff \|\vec{R}\| = 0$ (soit $F_1 = F_2$ et $|\theta_1 - \theta_2| = 180^\circ$) et moments nuls (droites colinéaires).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Régler $F_1 = 5\ \text{N}, \theta_1 = 0^\circ$ et $F_2 = 5\ \text{N}, \theta_2 = 180^\circ$ : constater l'équilibre.
  2. Déséquilibrer l'intensité ($F_2 = 7\ \text{N}$) ou l'angle ($\theta_2 = 150^\circ$) et observer le déplacement dans le sens de $\vec{R}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 12. `3ac-phys-poids-et-masse` — Le poids et la masse / الوزن والكتلة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Mécanique (الميكانيك) — Physique
- **Titre officiel FR** : Le poids et la masse
- **Titre officiel AR** : الوزن والكتلة
- **ID** : `3ac-phys-poids-et-masse`

#### Objectifs pédagogiques & concepts clés
- Distinguer **masse** ($m$, invariable, mesurée à la balance, en kg) et **poids** ($P$, force gravitationnelle exercée par l'astre, variable selon le lieu/l'altitude, mesurée au dynamomètre, en N).
- Connaître les 4 caractéristiques du vecteur poids $\vec{P}$ (point d'application = centre de gravité $G$, verticale du lieu, vers le bas / centre de l'astre, intensité $P = m \cdot g$).
- Exploiter la relation de proportionnalité **$P = m \cdot g$** (avec $g \approx 9{,}81\ \text{N/kg}$ sur Terre, $g \approx 1{,}62\ \text{N/kg}$ sur la Lune).

#### Cartographie des expériences / TP simulables

##### TP 12.1 : Proportionnalité $P = m \cdot g$ sur Terre, sur la Lune et sur Mars
- **Nom exact** : Étude de la relation entre le poids et la masse et variation de $g$ selon l'astre
- **Hypothèse / Problématique** : Le poids d'un objet reste-t-il le même sur la Terre et sur la Lune ? Que vaut le rapport $P/m$ ?
- **Matériel virtuel à modéliser en 3D** : Balance électronique, dynamomètre vertical sur potence, jeu de masses marquées ($0{,}1\ \text{kg}$ à $1{,}0\ \text{kg}$), fond/gravité sélectionnable (`Terre`, `Lune`, `Mars`, `Jupiter`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Masse suspendue : $m \in [0{,}1\ ;\ 2{,}0]\ \text{kg}$
  - Lieu / Astre : `Terre` ($g = 9{,}81\ \text{N/kg}$), `Lune` ($g = 1{,}62\ \text{N/kg}$), `Mars` ($g = 3{,}72\ \text{N/kg}$), `Jupiter` ($g = 24{,}79\ \text{N/kg}$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse $m$ (kg, constante partout) et poids $P$ (N, variable selon l'astre)
  - Droite $P = f(m)$ passant par l'origine avec calcul de sa pente $g = P/m$
- **Modèle mathématique & équations exactes** :
  $$P = m \cdot g \quad (\text{SI : N})$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Mesurer $P$ pour 4 masses différentes sur Terre et vérifier que la courbe $P = f(m)$ est une droite passant par l'origine de pente $g \approx 9{,}81\ \text{N/kg}$.
  2. Transporter une masse de $1\ \text{kg}$ sur la Lune : constater que la balance indique toujours $1\ \text{kg}$ mais le dynamomètre affiche $1{,}62\ \text{N}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 13. `3ac-phys-loi-ohm` — La résistance électrique – La loi d'Ohm / المقاومة الكهربائية - قانون أوم

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : La résistance électrique – La loi d'Ohm
- **Titre officiel AR** : المقاومة الكهربائية - قانون أوم
- **ID** : `3ac-phys-loi-ohm`

#### Objectifs pédagogiques & concepts clés
- Tracer et exploiter la **caractéristique intensité-tension $U = f(I)$** d'un conducteur ohmique (droite passant par l'origine).
- Énoncer et appliquer la **loi d'Ohm** : **$U = R \cdot I$** (avec $U$ en V, $R$ en $\Omega$, $I$ en A).

#### Cartographie des expériences / TP simulables

##### TP 13.1 : Tracé de la caractéristique $U = f(I)$ d'un conducteur ohmique
- **Nom exact** : Vérification expérimentale de la loi d'Ohm pour un conducteur ohmique
- **Hypothèse / Problématique** : La tension aux bornes d'un conducteur ohmique est-elle proportionnelle à l'intensité du courant qui le traverse ?
- **Matériel virtuel à modéliser en 3D** : Générateur de tension réglable, conducteur ohmique (résistance $R$), ampèremètre en série, voltmètre en dérivation, bouton `Enregistrer le point`.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension du générateur : $U \in [0\ ;\ 12]\ \text{V}$
  - Résistance testée : $R \in [10\ ;\ 500]\ \Omega$
- **Grandeurs mesurables / observables (Outputs)** :
  - Intensité $I$ (A et mA), tension $U$ (V), rapport $U/I$ ($\Omega$)
  - Nuage de points et droite de régression $U = f(I)$ dont le coefficient directeur vaut $R$
- **Modèle mathématique & équations exactes** :
  $$U = R \cdot I \quad \Longleftrightarrow \quad I = \frac{U}{R} \quad \Longleftrightarrow \quad R = \frac{U}{I}$$
  (Hypothèse : conducteur ohmique linéaire à température constante).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Choisir $R = 100\ \Omega$, relever 5 couples $(I, U)$ pour $U = 2, 4, 6, 8, 10\ \text{V}$ et vérifier que la pente vaut $100\ \Omega$.
  2. Comparer deux conducteurs ($R_1 = 50\ \Omega$ et $R_2 = 200\ \Omega$) sur le même graphique.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 14. `3ac-phys-puissance-electrique` — La puissance électrique / القدرة الكهربائية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : La puissance électrique
- **Titre officiel AR** : القدرة الكهربائية
- **ID** : `3ac-phys-puissance-electrique`

#### Objectifs pédagogiques & concepts clés
- Connaître la **puissance électrique** $P$ (unité SI : **Watt, W** ; $\text{mW}$, $\text{kW}$, $\text{MW}$) et les **grandeurs nominales** d'un appareil ($U_{\text{nom}}, P_{\text{nom}}$).
- Appliquer **$P = U \cdot I$** (en courant continu et pour un appareil résistif en alternatif).
- Pour un appareil de chauffage (conducteur ohmique) : **$P = R \cdot I^2 = \frac{U^2}{R}$**.
- Vérifier que la puissance totale d'une installation vaut $P_{\text{tot}} = \sum P_i$ et ne doit pas dépasser la puissance maximale $P_{\max} = U \cdot I_{\max}$.

#### Cartographie des expériences / TP simulables

##### TP 14.1 : Puissance consommée et adaptation nominale (lampe / résistance chauffante)
- **Nom exact** : Vérification de la relation $P = U \cdot I$ et comparaison à la puissance nominale
- **Hypothèse / Problématique** : Que se passe-t-il lorsqu'on alimente une lampe sous une tension inférieure ou supérieure à sa tension nominale ?
- **Matériel virtuel à modéliser en 3D** : Générateur variable, lampe ($6\ \text{V} - 3\ \text{W}$ ou $12\ \text{V} - 12\ \text{W}$) / thermoplongeur résistif, ampèremètre, voltmètre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension d'alimentation : $U \in [0\ ;\ 18]\ \text{V}$
  - Résistance de l'appareil (en mode chauffage) : $R \in [5\ ;\ 100]\ \Omega$
- **Grandeurs mesurables / observables (Outputs)** :
  - $U$ (V), $I$ (A), puissance calculée $P = U \cdot I$ (W)
  - État : `sous-tension` (éclat faible), `fonctionnement normal`, `surtension (danger / lampe grillée)`
- **Modèle mathématique & équations exactes** :
  $$P = U \cdot I, \quad P_{\text{ohmique}} = R \cdot I^2 = \frac{U^2}{R} \quad (\text{SI : W})$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Alimenter une lampe nominale ($12\ \text{V} - 12\ \text{W}$) à $6\ \text{V}$, $12\ \text{V}$ et $16\ \text{V}$ et observer l'évolution de $P$.
  2. Vérifier sur une résistance de $20\ \Omega$ sous $10\ \text{V}$ que $U \cdot I = R \cdot I^2 = 5\ \text{W}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 15. `3ac-phys-energie-electrique` — L'énergie électrique / الطاقة الكهربائية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 3AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : L'énergie électrique
- **Titre officiel AR** : الطاقة الكهربائية
- **ID** : `3ac-phys-energie-electrique`

#### Objectifs pédagogiques & concepts clés
- Appliquer **$E = P \cdot t = U \cdot I \cdot t$** (unité SI : **Joule, J** ; unité usuelle : **Wh** et **kWh**, avec $1\ \text{Wh} = 3600\ \text{J}$).
- Pour un appareil chauffant : **$E = R \cdot I^2 \cdot t$**.
- Exploiter un **compteur électrique** à disque : **$E = n \cdot C$** (où $n$ est le nombre de tours du disque et $C$ la constante du compteur en $\text{Wh/tr}$).

#### Cartographie des expériences / TP simulables

##### TP 15.1 : Compteur électrique virtuel et calcul de facture énergétique
- **Nom exact** : Mesure de l'énergie électrique consommée par un compteur à disque ($E = n \cdot C$)
- **Hypothèse / Problématique** : Comment le compteur électrique mesure-t-il l'énergie consommée par les appareils d'une maison ?
- **Matériel virtuel à modéliser en 3D** : Compteur électrique (disque tournant avec repère rouge, constante $C$, afficheur kWh), chronomètre, interrupteurs d'appareils (lampe $100\ \text{W}$, fer à repasser $1200\ \text{W}$, chauffe-eau $2000\ \text{W}$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Appareils allumés (sélecteur multiple) $\Rightarrow P_{\text{tot}} \in [0\ ;\ 4000]\ \text{W}$
  - Constante du compteur : $C \in \{1, 2, 2{,}5, 4\}\ \text{Wh/tr}$
  - Accélération du temps : $\times 1$ à $\times 60$
- **Grandeurs mesurables / observables (Outputs)** :
  - Nombre de tours $n$ effectués par le disque, vitesse de rotation du disque
  - Énergie $E$ en **J**, **Wh** et **kWh**
  - Coût estimé (MAD) selon le tarif unitaire (ex. $1{,}00\ \text{DH/kWh}$)
- **Modèle mathématique & équations exactes** :
  $$E = P \cdot t = n \cdot C \quad (\text{1 Wh} = 3600\ \text{J},\; \text{1 kWh} = 3{,}6\times 10^6\ \text{J})$$
  Vitesse angulaire du disque : $\frac{dn}{dt} = \frac{P_{\text{tot}}}{3600 \cdot C}$ (en $\text{tours/s}$, avec $P_{\text{tot}}$ en W et $C$ en $\text{Wh/tr}$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Allumer un fer à repasser de $1200\ \text{W}$ avec $C = 2\ \text{Wh/tr}$ : compter le temps pour 10 tours ($E = 20\ \text{Wh} = 72\,000\ \text{J}$, soit $t = 60\ \text{s}$).
  2. Comparer la vitesse de rotation du disque entre une lampe de $100\ \text{W}$ et un chauffe-eau de $2000\ \text{W}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

## Tableau récapitulatif — 3AC

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `3ac-chim-exemples-materiaux` | Exemples de quelques matériaux | S1 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-chim-materiaux-electricite-atomes` | Les matériaux et l'électricité (Atomes et ions) | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-chim-reactions-materiaux-air` | Réactions de quelques matériaux avec l'air | S1 | 2 | 1 P1 / 1 P2 / 0 P3 | `verified` |
| `3ac-chim-solutions-acides-basiques` | Les solutions acides et basiques | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-chim-reactions-materiaux-solutions` | Réactions avec les solutions acides et basiques | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-chim-tests-reconnaissance-ions` | Tests de reconnaissance de quelques ions | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-chim-dangers-materiaux` | Dangers de quelques matériaux | S1 | 1 | 0 P1 / 0 P2 / 1 P3 | `to-verify` |
| `3ac-phys-mouvement-repos` | Le mouvement et le repos | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-vitesse-moyenne` | La vitesse moyenne | S2 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-actions-mecaniques-forces` | Les actions mécaniques – Notion de force | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-equilibre-corps-deux-forces` | Équilibre d'un corps soumis à deux forces | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-poids-et-masse` | Le poids et la masse | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-loi-ohm` | La résistance électrique – La loi d'Ohm | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-puissance-electrique` | La puissance électrique | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `3ac-phys-energie-electrique` | L'énergie électrique | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
