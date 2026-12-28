# Programme Officiel — 1ère Année Collège (1AC) — Physique-Chimie

**Cycle** : Secondaire Collégial (الثانوي الإعدادي)  
**Niveau** : 1ère Année Collège (1AC / السنة الأولى إعدادي) — Parcours FR / AR (BIOF)  
**Discipline** : Physique-Chimie (الفيزياء والكيمياء)  
**Organisation** :
- **Semestre 1 (S1)** : La matière / L'eau et la matière (المادة / الماء والمادة)
- **Semestre 2 (S2)** : L'électricité (الكهرباء)

---

## SEMESTRE 1 (S1) — La matière / L'eau et la matière (المادة)

---

### 1. `1ac-chim-eau-environnement` — L'eau dans notre environnement / الماء في محيطنا

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : L'eau dans notre environnement
- **Titre officiel AR** : الماء في محيطنا
- **ID** : `1ac-chim-eau-environnement`

#### Objectifs pédagogiques & concepts clés
- Identifier les sources naturelles d'eau et leur répartition (eau douce, eau salée).
- Connaître et décrire les étapes du cycle de l'eau (évaporation, condensation, précipitations, ruissellement, infiltration).
- Connaître les trois états physiques de l'eau dans la nature.
- Utiliser le **sulfate de cuivre anhydre** ($\text{CuSO}_4$) pour détecter la présence d'eau (changement de couleur blanc $\rightarrow$ bleu).

#### Cartographie des expériences / TP simulables

##### TP 1.1 : Test de présence d'eau au sulfate de cuivre anhydre
- **Nom exact** : Mise en évidence de l'eau dans différentes substances à l'aide du sulfate de cuivre anhydre
- **Hypothèse / Problématique** : Comment prouver expérimentalement qu'un liquide ou un aliment solide contient de l'eau ?
- **Matériel virtuel à modéliser en 3D** : Coupelle en porcelaine (ou verre de montre), spatule, poudre de sulfate de cuivre anhydre blanche, compte-gouttes, flacons de réactifs (eau distillée, huile végétale, jus d'orange, lait, alcool pur), tranche de pomme / pain.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Substance testée : sélecteur discret (`eau distillée`, `huile`, `jus d'orange`, `lait`, `tranche de pomme`, `alcool anhydre`)
  - Volume déposé : $V \in [0{,}5\ ;\ 5{,}0]\ \text{mL}$ (i.e. $[0{,}5 \times 10^{-6}\ ;\ 5{,}0 \times 10^{-6}]\ \text{m}^3$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Couleur de la poudre : blanc $\rightarrow$ bleu turquoise (intensité proportionnelle à la fraction massique d'eau)
  - Indicateur binaire : `Contient de l'eau (Oui / Non)`
- **Modèle mathématique & équations exactes** :
  - Réaction d'hydratation qualitative : $\text{CuSO}_{4(s)} \text{ (blanc)} + 5\,\text{H}_2\text{O}_{(l)} \rightarrow \text{CuSO}_4\cdot 5\text{H}_2\text{O}_{(s)} \text{ (bleu)}$
  - Intensité de coloration bleue modélisée par saturation : $S = \min\left(1,\; w_{\text{eau}} \cdot \frac{V}{V_0}\right)$ où $w_{\text{eau}} \in [0, 1]$ est la fraction massique d'eau de l'échantillon et $V_0 = 1\ \text{mL}$ ($10^{-6}\ \text{m}^3$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tester l'eau distillée puis l'huile végétale pour établir le témoin positif et négatif.
  2. Tester un aliment apparemment sec (tranche de pomme fraîche vs biscuit sec) pour vérifier la présence d'eau cachée.
  3. Tester du lait et un jus de fruit pour conclure qu'un liquide non limpide contient majoritairement de l'eau.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 1.2 : Cycle de l'eau interactif
- **Nom exact** : Simulation du cycle naturel de l'eau
- **Hypothèse / Problématique** : Comment l'eau se renouvelle-t-elle naturellement à la surface de la Terre sous l'effet de l'énergie solaire ?
- **Matériel virtuel à modéliser en 3D** : Diorama low-poly (océan, soleil, nuages, relief montagneux, neige, rivière, nappe phréatique, flèches de flux animées).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Rayonnement solaire / Température ambiante : $T \in [5\ ;\ 45]\ ^\circ\text{C}$ ($[278{,}15\ ;\ 318{,}15]\ \text{K}$)
  - Vent : $v_{\text{vent}} \in [0\ ;\ 20]\ \text{m/s}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Débits visuels (évaporation, formation nuageuse, précipitations, ruissellement)
  - État dominant de l'eau à chaque zone du relief (solide / liquide / gaz)
- **Modèle mathématique & équations exactes** :
  - Modèle qualitatif pédagogique : débit d'évaporation croissant avec la température et le vent : $\Phi_{\text{évap}} = k \cdot (T - T_{\min}) \cdot (1 + \alpha v_{\text{vent}})$ (en $\text{kg}\cdot\text{s}^{-1}$, unités arbitraires normalisées).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Augmenter $T$ de $15\ ^\circ\text{C}$ à $35\ ^\circ\text{C}$ et observer l'accélération de l'évaporation et des précipitations.
  2. Diminuer la température en altitude pour déclencher la neige (état solide) sur le sommet.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 2. `1ac-phys-etats-physiques` — Les trois états physiques de la matière / الحالات الفيزيائية الثلاث للمادة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : Les trois états physiques de la matière
- **Titre officiel AR** : الحالات الفيزيائية الثلاث للمادة
- **ID** : `1ac-phys-etats-physiques`

#### Objectifs pédagogiques & concepts clés
- Distinguer les solides compacts, les solides divisés, les liquides et les gaz.
- Énoncer les propriétés physiques de chaque état : forme propre / variable, volume propre / variable, surface libre plane et horizontale d'un liquide au repos, compressibilité et expansibilité des gaz.

#### Cartographie des expériences / TP simulables

##### TP 2.1 : Horizontalité de la surface libre d'un liquide au repos
- **Nom exact** : Étude de la surface libre d'un liquide dans un récipient incliné
- **Hypothèse / Problématique** : La surface libre d'un liquide au repos suit-elle l'inclinaison du récipient ?
- **Matériel virtuel à modéliser en 3D** : Bécher ou cristallisoir transparent avec liquide coloré, support inclinable, fil à plomb, équerre / niveau virtuel.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Angle d'inclinaison du récipient : $\theta \in [-45^\circ\ ;\ +45^\circ]$ ($[-0{,}785\ ;\ +0{,}785]\ \text{rad}$)
  - Nature du contenu : `liquide (eau)`, `solide compact (cube de bois)`, `solide divisé (sable)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Angle de la surface libre par rapport à l'horizontale : $\alpha$ (en degrés)
  - Angle entre le fil à plomb (verticale) et la surface libre ($\approx 90^\circ$ pour un liquide au repos)
- **Modèle mathématique & équations exactes** :
  - Pour un liquide au repos : $\alpha = 0\ \text{rad}$ (surface équipotentielle de pesanteur perpendiculaire à $\vec{g}$).
  - Pour un solide divisé (sable) : angle de talus limité $|\alpha| \le \phi_{\text{talus}} \approx 32^\circ$.
  - Conservation du volume de liquide $V = \text{constante}$ lors de l'inclinaison.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Incliner le bécher d'eau à $+25^\circ$ puis $-30^\circ$ et vérifier au fil à plomb que la surface reste horizontale.
  2. Comparer le comportement du sable (solide divisé) à celui de l'eau.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 2.2 : Compressibilité et expansibilité d'un gaz (seringue)
- **Nom exact** : Mise en évidence de la compressibilité et de l'expansibilité de l'air
- **Hypothèse / Problématique** : Un gaz possède-t-il un volume propre comme un liquide ou un solide ?
- **Matériel virtuel à modéliser en 3D** : Seringue graduée bouchée à son extrémité, piston mobile, manomètre (ou jauge relative).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Position du piston (volume intérieur) : $V \in [10\ ;\ 60]\ \text{mL}$ ($[10^{-5}\ ;\ 6\times 10^{-5}]\ \text{m}^3$)
  - Contenu de la seringue : `air (gaz)`, `eau (liquide)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Volume $V$ (mL et $\text{m}^3$)
  - Pression $P$ (hPa ou Pa)
  - Sensation / force exercée sur le piston (résistance mécanique)
- **Modèle mathématique & équations exactes** :
  - Gaz (transformation isotherme à $T$ constante) — loi de Boyle-Mariotte (observée qualitativement en 1AC) :
    $$P \cdot V = P_0 \cdot V_0 \implies P = \frac{P_0 V_0}{V}$$
    avec $P_0 = 1{,}013 \times 10^5\ \text{Pa}$, $V_0 = 30\times 10^{-6}\ \text{m}^3$.
  - Liquide : quasi-incompressible ($V = V_0$, blocage du piston).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comprimer l'air de $30\ \text{mL}$ à $15\ \text{mL}$ et observer que le volume diminue et que la pression double.
  2. Tirer le piston jusqu'à $60\ \text{mL}$ (expansibilité) et noter la diminution de pression.
  3. Remplacer l'air par de l'eau et tenter de comprimer : le piston ne bouge pas.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 3. `1ac-phys-volume` — Le volume des liquides et des solides / حجم السوائل والأجسام الصلبة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : Le volume des liquides et des solides
- **Titre officiel AR** : حجم السوائل والأجسام الصلبة
- **ID** : `1ac-phys-volume`

#### Objectifs pédagogiques & concepts clés
- Connaître la notion de volume et son unité internationale ($\text{m}^3$) et les unités usuelles ($\text{L}$, $\text{mL}$, $\text{cm}^3$, $\text{dm}^3$).
- Maîtriser la lecture du ménisque dans une éprouvette graduée (regard horizontal).
- Mesurer le volume d'un solide de forme quelconque par **déplacement d'eau** ($V = V_2 - V_1$).
- Calculer le volume de solides de formes géométriques simples (cube, pavé droit, cylindre, sphère).

#### Cartographie des expériences / TP simulables

##### TP 3.1 : Mesure du volume d'un liquide et erreur de parallaxe
- **Nom exact** : Lecture correcte du volume d'un liquide à l'éprouvette graduée
- **Hypothèse / Problématique** : Comment la position de l'œil influence-t-elle la lecture du volume dans une éprouvette graduée ?
- **Matériel virtuel à modéliser en 3D** : Éprouvette graduée (100 mL), liquide coloré avec ménisque concave réaliste, marqueur « œil de l'observateur » déplaçable verticalement.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume réel de liquide : $V_{\text{réel}} \in [10\ ;\ 90]\ \text{mL}$ ($[10^{-5}\ ;\ 9\times 10^{-5}]\ \text{m}^3$)
  - Hauteur de l'œil (angle de visée) : $\beta \in [-20^\circ\ ;\ +20^\circ]$
- **Grandeurs mesurables / observables (Outputs)** :
  - Volume lu $V_{\text{lu}}$ (mL), volume réel $V_{\text{réel}}$ (mL), erreur de parallaxe $\Delta V = V_{\text{lu}} - V_{\text{réel}}$.
- **Modèle mathématique & équations exactes** :
  - Modèle géométrique de parallaxe : $\Delta V = k \cdot \tan(\beta)$ où $k$ dépend de la distance œil-éprouvette et du rayon de l'éprouvette.
  - $\Delta V = 0$ uniquement lorsque la ligne de visée est horizontale ($\beta = 0$) au niveau du bas du ménisque.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Placer l'œil au-dessus du ménisque ($\beta = +15^\circ$) et constater la sous-estimation du volume.
  2. Aligner le regard horizontalement avec le bas du ménisque ($\beta = 0^\circ$) pour obtenir la valeur exacte.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 3.2 : Volume d'un solide quelconque par déplacement d'eau
- **Nom exact** : Mesure du volume d'un solide par la méthode de déplacement d'eau
- **Hypothèse / Problématique** : Comment mesurer le volume d'un objet de forme irrégulière (pierre, clé, boulon) ?
- **Matériel virtuel à modéliser en 3D** : Éprouvette graduée (250 mL), eau colorée, solides immergeables (pierre, cylindre métallique, boulon, bille), pince.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume d'eau initial : $V_1 \in [50\ ;\ 150]\ \text{mL}$
  - Solide sélectionné (avec volume vrai connu : ex. pierre $35\ \text{cm}^3$, cylindre $50\ \text{cm}^3$, bille $15\ \text{cm}^3$)
  - État : `hors de l'eau` / `immergé`
- **Grandeurs mesurables / observables (Outputs)** :
  - $V_1$ (mL), $V_2$ (mL), volume calculé $V = V_2 - V_1$ (en $\text{mL}$, $\text{cm}^3$ et $\text{m}^3$).
- **Modèle mathématique & équations exactes** :
  $$V_{\text{solide}} = V_2 - V_1$$
  Hypothèse : le solide est totalement immergé, ne réagit pas avec l'eau, ne l'absorbe pas et ne retient pas de bulles d'air. Conversion : $1\ \text{mL} = 1\ \text{cm}^3 = 10^{-6}\ \text{m}^3$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Immerger une pierre avec $V_1 = 100\ \text{mL}$, relever $V_2 = 135\ \text{mL}$ et calculer $V = 35\ \text{cm}^3$.
  2. Vérifier que changer $V_1$ (ex. $80\ \text{mL}$) ne modifie pas le résultat $V_2 - V_1$.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 4. `1ac-phys-masse` — La masse des solides et des liquides / كتلة الأجسام الصلبة والسوائل

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : La masse des solides et des liquides
- **Titre officiel AR** : كتلة الأجسام الصلبة والسوائل
- **ID** : `1ac-phys-masse`

#### Objectifs pédagogiques & concepts clés
- Comprendre que la masse caractérise la quantité de matière d'un corps.
- Connaître l'unité SI ($\text{kg}$) et ses sous-multiples/multiples ($\text{g}$, $\text{mg}$, $\text{t}$).
- Mesurer la masse d'un solide et d'un liquide avec une balance électronique (usage du bouton **TARE**) et par double pesée ($m = m_2 - m_1$).

#### Cartographie des expériences / TP simulables

##### TP 4.1 : Double pesée d'un liquide et utilisation de la touche TARE
- **Nom exact** : Mesure de la masse d'un liquide à l'aide d'une balance électronique
- **Hypothèse / Problématique** : Comment mesurer uniquement la masse d'un liquide contenu dans un bécher ?
- **Matériel virtuel à modéliser en 3D** : Balance électronique (plateau, afficheur LCD, bouton `TARE`, bouton `ON/OFF`), bécher vide, éprouvette avec eau ou huile.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Masse du récipient vide : $m_1 \in [50\ ;\ 200]\ \text{g}$ ($[0{,}05\ ;\ 0{,}20]\ \text{kg}$)
  - Volume de liquide versé : $V \in [0\ ;\ 200]\ \text{mL}$
  - Liquide : `eau` ($\rho = 1000\ \text{kg/m}^3$), `huile` ($\rho = 850\ \text{kg/m}^3$), `eau salée` ($\rho = 1100\ \text{kg/m}^3$)
  - Action : bouton `TARE` (ON/OFF)
- **Grandeurs mesurables / observables (Outputs)** :
  - Affichage balance : $m_{\text{affichée}}$ (en g et kg)
  - Calcul de vérification : $m_{\text{liquide}} = m_2 - m_1$
- **Modèle mathématique & équations exactes** :
  - Sans tare : $m_{\text{affichée}} = m_1 + \rho \cdot V$
  - Avec tare après pose du bécher vide : $m_{\text{affichée}} = \rho \cdot V$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Peser le bécher vide ($m_1 = 80\ \text{g}$), verser $100\ \text{mL}$ d'eau ($m_2 = 180\ \text{g}$) et déduire $m = 100\ \text{g}$.
  2. Refaire la mesure en appuyant sur `TARE` après avoir posé le bécher vide et lire directement $100\ \text{g}$.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 5. `1ac-phys-masse-volumique` — La masse volumique / الكتلة الحجمية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : La masse volumique
- **Titre officiel AR** : الكتلة الحجمية
- **ID** : `1ac-phys-masse-volumique`

#### Objectifs pédagogiques & concepts clés
- Définir la masse volumique $\rho = \frac{m}{V}$ comme grandeur caractéristique d'une substance.
- Connaître son unité SI ($\text{kg/m}^3$) et l'unité usuelle ($\text{g/cm}^3$ ou $\text{g/mL}$, avec $1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$).
- Utiliser $\rho$ pour identifier un matériau ou prévoir s'il flotte ou coule dans un liquide.

#### Cartographie des expériences / TP simulables

##### TP 5.1 : Détermination expérimentale de la masse volumique et flottabilité
- **Nom exact** : Mesure de $\rho$ pour différents matériaux et test de flottabilité dans l'eau
- **Hypothèse / Problématique** : Deux corps de même volume ont-ils la même masse ? La masse volumique permet-elle de prédire la flottabilité ?
- **Matériel virtuel à modéliser en 3D** : Balance électronique, éprouvette graduée (déplacement d'eau), cuve transparente remplie de liquide, série de blocs (bois, plastique, glace, aluminium, fer, cuivre, or).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Matériau du bloc : sélecteur (`bois`, `glace`, `aluminium`, `fer`, `cuivre`, `or`, `inconnu`)
  - Volume du bloc : $V \in [10\ ;\ 100]\ \text{cm}^3$ ($[10^{-5}\ ;\ 10^{-4}]\ \text{m}^3$)
  - Liquide de la cuve : `eau` ($1000\ \text{kg/m}^3$), `huile` ($850\ \text{kg/m}^3$), `eau salée` ($1200\ \text{kg/m}^3$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse $m$ (g, kg), volume $V$ ($\text{cm}^3$, $\text{m}^3$), masse volumique $\rho$ ($\text{g/cm}^3$, $\text{kg/m}^3$)
  - Droite $m = f(V)$ (proportionnalité)
  - Comportement dans le liquide : flotte / coule / fraction immergée
- **Modèle mathématique & équations exactes** :
  $$\rho = \frac{m}{V} \quad (\text{SI : }\text{kg}\cdot\text{m}^{-3})$$
  - Condition de flottabilité : le solide flotte si $\rho_{\text{solide}} < \rho_{\text{liquide}}$, coule si $\rho_{\text{solide}} > \rho_{\text{liquide}}$.
  - Fraction immergée si flottant : $f_{\text{imm}} = \frac{\rho_{\text{solide}}}{\rho_{\text{liquide}}}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tracer $m = f(V)$ pour 3 cubes d'aluminium et vérifier que le quotient $m/V$ est constant ($\approx 2{,}7\ \text{g/cm}^3$).
  2. Tester un glaçon dans l'eau ($\rho = 917 < 1000$) puis dans l'huile ($\rho = 917 > 850$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 6. `1ac-phys-pression` — La pression et la pression atmosphérique / الضغط والضغط الجوي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : La pression et la pression atmosphérique
- **Titre officiel AR** : الضغط والضغط الجوي
- **ID** : `1ac-phys-pression`

#### Objectifs pédagogiques & concepts clés
- Définir la pression d'un gaz et la pression atmosphérique ($P_{\text{atm}} \approx 1013\ \text{hPa} = 1{,}013 \times 10^5\ \text{Pa}$).
- Connaître les instruments de mesure : manomètre (gaz enfermé) et baromètre (pression atmosphérique).
- Connaître l'unité SI (Pascal, Pa) et les unités usuelles (hPa, bar, atm).
- Comprendre qualitativement la variation de $P$ avec le volume $V$ (compression/détente) et de $P_{\text{atm}}$ avec l'altitude.

#### Cartographie des expériences / TP simulables

##### TP 6.1 : Mesure de la pression d'un gaz enfermé (seringue + manomètre)
- **Nom exact** : Étude de la variation de la pression de l'air enfermé en fonction de son volume
- **Hypothèse / Problématique** : Comment varie la pression d'un gaz lorsqu'on modifie son volume à température constante ?
- **Matériel virtuel à modéliser en 3D** : Seringue graduée reliée par un tuyau souple à un manomètre à aiguille (ou numérique).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume de la seringue : $V \in [10\ ;\ 80]\ \text{mL}$ ($[10^{-5}\ ;\ 8\times 10^{-5}]\ \text{m}^3$)
  - Température (optionnelle, fixée par défaut à $20\ ^\circ\text{C}$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Pression $P$ en Pa, hPa et bar
  - Produit $P \cdot V$
  - Courbe $P = f(V)$ (hyperbole)
- **Modèle mathématique & équations exactes** :
  $$P = \frac{P_0 \cdot V_0}{V} \quad (\text{SI : Pa})$$
  Hypothèse : gaz parfait, transformation isotherme ($T = \text{cte}$), enceinte étanche ($n = \text{cte}$). Valeurs initiales : $V_0 = 40\ \text{mL}$, $P_0 = 1{,}013 \times 10^5\ \text{Pa}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Réduire le volume de $40\ \text{mL}$ à $20\ \text{mL}$ et lire $P \approx 2026\ \text{hPa}$.
  2. Augmenter le volume de $40\ \text{mL}$ à $80\ \text{mL}$ et lire $P \approx 506{,}5\ \text{hPa}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 6.2 : Pression atmosphérique et altitude (baromètre)
- **Nom exact** : Évolution de la pression atmosphérique avec l'altitude
- **Hypothèse / Problématique** : La pression atmosphérique est-elle la même au niveau de la mer et au sommet d'une montagne ?
- **Matériel virtuel à modéliser en 3D** : Paysage vertical (mer $\rightarrow$ plaine $\rightarrow$ montagne Toubkal 4167 m), baromètre anéroïde / numérique embarqué.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Altitude : $z \in [0\ ;\ 5000]\ \text{m}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Pression atmosphérique $P_{\text{atm}}$ (hPa, Pa, mmHg)
  - Courbe $P_{\text{atm}}(z)$
- **Modèle mathématique & équations exactes** :
  - Formule barométrique simplifiée (atmosphère isotherme à $T \approx 288\ \text{K}$) :
    $$P(z) = P_0 \exp\left(-\frac{M_{\text{air}} \cdot g \cdot z}{R \cdot T}\right) \approx P_0 \exp\left(-\frac{z}{8400}\right)$$
    avec $P_0 = 101325\ \text{Pa}$, $g = 9{,}81\ \text{m/s}^2$, $M_{\text{air}} = 0{,}029\ \text{kg/mol}$, $R = 8{,}314\ \text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Relever $P_{\text{atm}}$ au niveau de la mer ($z = 0\ \text{m} \Rightarrow 1013\ \text{hPa}$).
  2. Monter au sommet du Jbel Toubkal ($z = 4167\ \text{m} \Rightarrow \approx 617\ \text{hPa}$).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### 7. `1ac-phys-modele-particulaire` — Interprétation physique des états de la matière (Le modèle particulaire) / النموذج الدقائقي وتفسير الحالات الفيزيائية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : Le modèle particulaire (Interprétation des états physiques)
- **Titre officiel AR** : النموذج الدقائقي وتفسير الحالات الفيزيائية للمادة
- **ID** : `1ac-phys-modele-particulaire`

#### Objectifs pédagogiques & concepts clés
- Représenter les solides, liquides et gaz par des particules microscopiques (sphères identiques, indivisibles, indéformables).
- Interpréter les propriétés macroscopiques (compacité, fluidité, compressibilité, conservation de la masse lors d'un changement d'état) à l'aide de l'agitation et de l'espacement des particules.

#### Cartographie des expériences / TP simulables

##### TP 7.1 : Boîte à particules interactive (solide / liquide / gaz)
- **Nom exact** : Modélisation microscopique des trois états de la matière
- **Hypothèse / Problématique** : Comment l'organisation et le mouvement des particules expliquent-ils les propriétés des solides, liquides et gaz ?
- **Matériel virtuel à modéliser en 3D** : Enceinte cubique transparente (ou piston cylindrique), particules sphériques colorées animées par moteur de collision simple.
- **Paramètres manipulables (Inputs / Sliders)** :
  - État choisi / Température : $T \in [-30\ ;\ +150]\ ^\circ\text{C}$ ($[243{,}15\ ;\ 423{,}15]\ \text{K}$)
  - Volume de l'enceinte (piston) : $V \in [0{,}5 V_0\ ;\ 2{,}0 V_0]$
  - Nombre de particules $N \in [20\ ;\ 100]$ (fixé lors d'une transformation)
- **Grandeurs mesurables / observables (Outputs)** :
  - Nombre de particules $N$ (constant lors d'un changement d'état), agitation thermique moyenne, pression sur les parois (nombre de chocs/s).
  - Rendu visuel : réseau ordonné vibrant (solide), particules proches désordonnées glissantes (liquide), particules espacées rapides (gaz).
- **Modèle mathématique & équations exactes** :
  - Vitesse quadratique moyenne proportionnelle à $\sqrt{T}$ : $v_{\text{rms}} = \sqrt{\frac{3 k_B T}{m}}$.
  - Conservation du nombre de particules $N = \text{cte}$ et de la masse totale $m_{\text{tot}} = N \cdot m_p = \text{cte}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Observer la vibration autour de positions fixes en mode solide puis la libération progressive en mode liquide puis gaz.
  2. Réduire le volume en mode gaz pour observer l'augmentation de la fréquence des chocs sur les parois (augmentation de $P$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify` *(peut être présenté comme leçon autonome ou intégré dans la leçon des changements d'état selon le manuel)*

---

### 8. `1ac-phys-changements-etat` — La chaleur et les changements d'état physique / الحرارة والتحولات الفيزيائية للمادة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Physique
- **Titre officiel FR** : La chaleur et les changements d'état physique
- **Titre officiel AR** : الحرارة والتحولات الفيزيائية للمادة
- **ID** : `1ac-phys-changements-etat`

#### Objectifs pédagogiques & concepts clés
- Distinguer chaleur (transfert d'énergie) et température (grandeur repérable au thermomètre en ${}^\circ\text{C}$ / K).
- Nommer les changements d'état : fusion, solidification, vaporisation, liquéfaction (condensation).
- Vérifier expérimentalement la **conservation de la masse** et la **non-conservation du volume** lors d'un changement d'état.
- Tracer et exploiter la courbe de changement d'état d'un corps pur (palier de température).

#### Cartographie des expériences / TP simulables

##### TP 8.1 : Courbe de chauffage de l'eau pure (fusion et ébullition)
- **Nom exact** : Étude thermométrique de la fusion de la glace et de l'ébullition de l'eau pure
- **Hypothèse / Problématique** : La température continue-t-elle d'augmenter pendant que la glace fond ou que l'eau bout ?
- **Matériel virtuel à modéliser en 3D** : Bécher sur plaque chauffante / bec Bunsen, glace pilée, thermomètre numérique/à alcool, chronomètre, agitateur en verre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Puissance de chauffe : $P \in [0\ ;\ 500]\ \text{W}$
  - Masse d'eau / glace : $m \in [50\ ;\ 300]\ \text{g}$ ($[0{,}05\ ;\ 0{,}30]\ \text{kg}$)
  - Nature de la substance : `eau pure`, `eau salée` (pour comparer palier vs non-palier)
- **Grandeurs mesurables / observables (Outputs)** :
  - Température $T$ (${}^\circ\text{C}$ et K), temps $t$ (s), état physique instantané (solide, solide+liquide, liquide, liquide+vapeur).
  - Courbe en temps réel $T = f(t)$ avec paliers à $0\ ^\circ\text{C}$ et $100\ ^\circ\text{C}$ pour l'eau pure (à $P_{\text{atm}} = 1013\ \text{hPa}$).
- **Modèle mathématique & équations exactes** :
  - Phases sensibles : $\Delta T = \frac{P \cdot \Delta t}{m \cdot c}$ avec $c_{\text{glace}} = 2100\ \text{J}\cdot\text{kg}^{-1}\cdot\text{K}^{-1}$, $c_{\text{eau}} = 4185\ \text{J}\cdot\text{kg}^{-1}\cdot\text{K}^{-1}$.
  - Paliers de changement d'état (à $T_f = 273{,}15\ \text{K}$ et $T_{\text{éb}} = 373{,}15\ \text{K}$) :
    $$\Delta t_f = \frac{m \cdot L_f}{P}, \quad \Delta t_{\text{éb}} = \frac{m \cdot L_v}{P}$$
    avec $L_f = 3{,}34 \times 10^5\ \text{J/kg}$, $L_v = 2{,}26 \times 10^6\ \text{J/kg}$.
  - Hypothèse : pas de pertes thermiques, chauffage uniforme.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Chauffer $100\ \text{g}$ de glace de $-15\ ^\circ\text{C}$ à $100\ ^\circ\text{C}$ et repérer les deux paliers horizontaux à $0\ ^\circ\text{C}$ et $100\ ^\circ\text{C}$.
  2. Doubler la puissance $P$ et vérifier que la durée des paliers est divisée par 2 tandis que les températures de palier restent identiques.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 9. `1ac-chim-melanges` — Les mélanges / الخلائط

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Les mélanges
- **Titre officiel AR** : الخلائط
- **ID** : `1ac-chim-melanges`

#### Objectifs pédagogiques & concepts clés
- Définir un mélange (association de plusieurs substances).
- Distinguer un **mélange homogène** (un seul constituant visible à l'œil nu) d'un **mélange hétérogène** (plusieurs constituants discernables).
- Identifier des liquides miscibles et non miscibles.

#### Cartographie des expériences / TP simulables

##### TP 9.1 : Classification de mélanges (miscibilité et homogénéité)
- **Nom exact** : Préparation et classification de mélanges liquides/liquides et liquides/solides
- **Hypothèse / Problématique** : Tous les liquides se mélangent-ils entre eux de façon uniforme ?
- **Matériel virtuel à modéliser en 3D** : Série de tubes à essai sur portoir, agitateur, eau, huile, alcool, sel, sable, sirop coloré.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Constituant A + Constituant B (sélecteur : `eau`, `huile`, `alcool`, `sel`, `sable`, `sirop`)
  - Agitation : bouton `Agiter` puis temps de repos $t \in [0\ ;\ 60]\ \text{s}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Nombre de phases visibles (1 ou 2)
  - Verdict : `Mélange homogène` / `Mélange hétérogène` (liquides `miscibles` / `non miscibles`)
  - Phénomène visuel : émulsion temporaire puis séparation de l'huile et de l'eau, dépôt de sable au fond.
- **Modèle mathématique & équations exactes** :
  - Logique de miscibilité/solubilité binaire + cinétique de décantation simplifiée : $h_{\text{interface}}(t) = h_0 + (h_\infty - h_0)(1 - e^{-t/\tau})$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Mélanger eau + sirop : reste homogène après repos.
  2. Mélanger eau + huile : émulsion puis séparation en deux phases (hétérogène, non miscibles).
  3. Mélanger eau + sable : dépôt progressif au fond (hétérogène).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 10. `1ac-chim-dissolution` — La dissolution dans l'eau / الذوبان في الماء

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : La dissolution dans l'eau
- **Titre officiel AR** : الذوبان في الماء
- **ID** : `1ac-chim-dissolution`

#### Objectifs pédagogiques & concepts clés
- Définir : soluté, solvant, solution aqueuse, solution diluée, concentrée et **saturée**.
- Vérifier expérimentalement la **conservation de la masse** lors d'une dissolution : $m_{\text{solution}} = m_{\text{solvant}} + m_{\text{soluté}}$.
- Connaître la notion de solubilité maximale (en $\text{g/L}$ ou $\text{kg/m}^3$).

#### Cartographie des expériences / TP simulables

##### TP 10.1 : Dissolution du sel et conservation de la masse / saturation
- **Nom exact** : Étude quantitative de la dissolution du sel (NaCl) dans l'eau
- **Hypothèse / Problématique** : La masse change-t-elle lorsqu'un solide se dissout dans l'eau ? Peut-on dissoudre une quantité infinie de sel ?
- **Matériel virtuel à modéliser en 3D** : Balance électronique, bécher contenant de l'eau, coupelle avec sel (ou sucre), agitateur en verre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume d'eau : $V \in [50\ ;\ 200]\ \text{mL}$ ($[5\times 10^{-5}\ ;\ 2\times 10^{-4}]\ \text{m}^3$)
  - Masse de soluté ajoutée : $m_s \in [0\ ;\ 100]\ \text{g}$ ($[0\ ;\ 0{,}10]\ \text{kg}$)
  - Nature du soluté : `sel (NaCl)` ($s \approx 360\ \text{g/L}$ à $20\ ^\circ\text{C}$), `sucre` ($s \approx 2000\ \text{g/L}$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Masse totale avant et après dissolution ($m_{\text{tot}}$)
  - Concentration massique $C_m = m_{\text{dissoute}} / V$ ($\text{g/L}$ et $\text{kg/m}^3$)
  - Masse de dépôt solide non dissous au fond si saturation atteinte
  - État : `diluée` / `concentrée` / `saturée`
- **Modèle mathématique & équations exactes** :
  - Conservation de la masse : $m_{\text{solution}} = m_{\text{eau}} + m_s$ (toujours vraie, même à saturation).
  - Solubilité à $20\ ^\circ\text{C}$ : $m_{\text{max}} = s \cdot V$.
  - $m_{\text{dissoute}} = \min(m_s, m_{\text{max}})$ ; $m_{\text{dépôt}} = \max(0, m_s - m_{\text{max}})$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Dissoudre $10\ \text{g}$ de sel dans $100\ \text{mL}$ d'eau et vérifier que la balance affiche toujours $110\ \text{g}$ avant et après dissolution.
  2. Ajouter progressivement du sel dans $100\ \text{mL}$ d'eau jusqu'à dépasser $36\ \text{g}$ et observer l'apparition du dépôt (saturation).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 11. `1ac-chim-separation-melanges` — La séparation des constituants d'un mélange / فصل مكونات خليط

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : La séparation des constituants d'un mélange
- **Titre officiel AR** : فصل مكونات خليط
- **ID** : `1ac-chim-separation-melanges`

#### Objectifs pédagogiques & concepts clés
- Choisir la technique de séparation adaptée à la nature du mélange :
  - **Décantation** (mélange hétérogène solide/liquide lourd ou liquides non miscibles avec ampoule à décanter).
  - **Filtration** (mélange hétérogène solide/liquide → filtrat et résidu).
  - **Distillation** (mélange homogène → distillat / eau pure).

#### Cartographie des expériences / TP simulables

##### TP 11.1 : Atelier de séparation (décantation, filtration, distillation)
- **Nom exact** : Séparation des constituants de l'eau boueuse et de l'eau salée
- **Hypothèse / Problématique** : Quelle technique permet d'obtenir un liquide limpide ou de l'eau pure à partir d'un mélange ?
- **Matériel virtuel à modéliser en 3D** : Bécher, entonnoir + papier filtre + erlenmeyer, ampoule à décanter, ballon + chauffe-ballon + colonne/réfrigérant à eau + bécher de récupération (distillat).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mélange de départ : `eau boueuse`, `eau + huile`, `eau salée`
  - Technique choisie : `décantation`, `filtration`, `distillation`
  - Chauffage (pour distillation) : ON/OFF
- **Grandeurs mesurables / observables (Outputs)** :
  - Résultat visuel : filtrat limpide vs trouble, résidu retenu sur le papier filtre, gouttelettes de distillat, résidu blanc de sel après distillation complète.
  - Température des vapeurs lors de la distillation ($100\ ^\circ\text{C}$ pour l'eau pure).
- **Modèle mathématique & équations exactes** :
  - Modèle à états logiques (et thermique simplifié pour la distillation : vaporisation à $T_{\text{éb}} = 373{,}15\ \text{K}$, condensation dans le réfrigérant).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Filtrer de l'eau boueuse décantée et vérifier l'obtention d'un filtrat limpide.
  2. Tenter de filtrer de l'eau salée : constater que le sel passe à travers le filtre, puis choisir la distillation pour récupérer de l'eau pure.
  3. Séparer eau et huile avec l'ampoule à décanter (l'eau la plus dense sort en premier).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 12. `1ac-chim-corps-pur` — Le corps pur et ses caractéristiques / الجسم الخالص ومميزاته

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S1`
- **Unité / Domaine** : Matière (المادة) — Chimie
- **Titre officiel FR** : Le corps pur et ses caractéristiques
- **Titre officiel AR** : الجسم الخالص ومميزاته
- **ID** : `1ac-chim-corps-pur`

#### Objectifs pédagogiques & concepts clés
- Distinguer un **corps pur** (un seul type de constituant, constantes physiques fixes : $T_f$, $T_{\text{éb}}$, $\rho$) d'un **mélange**.
- Interpréter la présence d'un palier de température comme critère de pureté.

#### Cartographie des expériences / TP simulables

##### TP 12.1 : Comparaison ébullition corps pur vs mélange (eau distillée vs eau salée)
- **Nom exact** : Comparaison des courbes d'ébullition d'un corps pur et d'un mélange
- **Hypothèse / Problématique** : Un mélange bout-il à température constante comme un corps pur ?
- **Matériel virtuel à modéliser en 3D** : Deux montages côte à côte (bécher + plaque chauffante + thermomètre + chronomètre).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Concentration en sel du second bécher : $C_m \in [0\ ;\ 200]\ \text{g/L}$ ($[0\ ;\ 200]\ \text{kg/m}^3$)
  - Puissance de chauffe : $P \in [100\ ;\ 500]\ \text{W}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Deux courbes superposées $T(t)$ : palier plat à $100\ ^\circ\text{C}$ pour l'eau pure, pente croissante au-dessus de $100\ ^\circ\text{C}$ pour l'eau salée.
- **Modèle mathématique & équations exactes** :
  - Élévation ébullioscopique simplifiée : $\Delta T_{\text{éb}} = K_{\text{éb}} \cdot b$ (avec $b$ molalité, $K_{\text{éb}} = 0{,}512\ \text{K}\cdot\text{kg}\cdot\text{mol}^{-1}$, facteur de van 't Hoff $i \approx 2$ pour NaCl). À mesure que l'eau s'évapore, $b$ augmente donc $T_{\text{éb}}(t)$ continue de monter.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer l'eau distillée et l'eau salée à $100\ \text{g/L}$ et identifier quel récipient contient le corps pur.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `to-verify` *(souvent traité en fin de leçon « séparation » ou « changements d'état » selon le manuel)*

---

## SEMESTRE 2 (S2) — L'électricité (الكهرباء)

---

### 13. `1ac-phys-circuit-electrique-simple` — Le circuit électrique simple / الدارة الكهربائية البسيطة

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : Le circuit électrique simple
- **Titre officiel AR** : الدارة الكهربائية البسيطة
- **ID** : `1ac-phys-circuit-electrique-simple`

#### Objectifs pédagogiques & concepts clés
- Identifier les dipôles élémentaires d'un circuit simple (générateur/pile, lampe, interrupteur, fils de connexion).
- Réaliser un circuit fermé et observer le rôle de l'interrupteur (ouvert / fermé).
- Connaître les **symboles normalisés** et tracer le schéma d'un circuit électrique.

#### Cartographie des expériences / TP simulables

##### TP 13.1 : Réalisation et schématisation d'un circuit électrique simple
- **Nom exact** : Montage et commande d'une lampe par un interrupteur
- **Hypothèse / Problématique** : Quelles conditions sont nécessaires pour qu'une lampe s'allume ?
- **Matériel virtuel à modéliser en 3D** : Pile plate $4{,}5\ \text{V}$ (ou générateur), lampe sur douille, interrupteur simple, fils de connexion (rouge/noir), mode bascule `Vue 3D / Schéma normalisé`.
- **Paramètres manipulables (Inputs / Sliders)** :
  - État de l'interrupteur : `ouvert` / `fermé`
  - Tension de la pile : $U_g \in [1{,}5\ ;\ 9]\ \text{V}$
  - Mode d'affichage : `3D réaliste` / `Schéma 2D normalisé`
- **Grandeurs mesurables / observables (Outputs)** :
  - État de la lampe (éteinte / allumée, luminosité)
  - État du circuit (`ouvert` / `fermé`)
- **Modèle mathématique & équations exactes** :
  - Logique de boucle fermée : lampe allumée $\iff$ circuit fermé ET présence du générateur ET lampe non grillée.
  - Courant indicatif : $I = U_g / R_{\text{lampe}}$ si interrupteur fermé, $I = 0$ sinon.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Fermer l'interrupteur et observer l'allumage instantané de la lampe ; basculer vers le schéma normalisé.
  2. Débrancher un fil (circuit ouvert) et constater l'extinction de la lampe.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 14. `1ac-phys-conducteurs-isolants` — Les conducteurs et les isolants / الموصلات والعوازل

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : Les conducteurs et les isolants
- **Titre officiel AR** : الموصلات والعوازل
- **ID** : `1ac-phys-conducteurs-isolants`

#### Objectifs pédagogiques & concepts clés
- Distinguer un matériau **conducteur** (laisse passer le courant : métaux, graphite, eau salée) d'un **isolant** (plastique, bois sec, verre, caoutchouc, air, eau distillée).
- Savoir que les métaux sont de bons conducteurs électriques.

#### Cartographie des expériences / TP simulables

##### TP 14.1 : Banc de test de conductivité des matériaux
- **Nom exact** : Classification de divers matériaux en conducteurs et isolants
- **Hypothèse / Problématique** : Tous les matériaux laissent-ils passer le courant électrique ?
- **Matériel virtuel à modéliser en 3D** : Circuit testeur (pile, lampe, deux pinces crocodiles), échantillons (cuivre, fer, aluminium, mine de crayon/graphite, bois sec, plastique, verre, caoutchouc, bécher d'eau distillée / eau salée).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Échantillon inséré entre les pinces crocodiles (sélecteur)
- **Grandeurs mesurables / observables (Outputs)** :
  - Allumage de la lampe (Oui / Non)
  - Classement : `Conducteur` / `Isolant`
- **Modèle mathématique & équations exactes** :
  - $I = \frac{U_g}{R_{\text{lampe}} + R_{\text{échantillon}}}$. Pour un isolant, $R_{\text{échantillon}} \to \infty \implies I \approx 0$ (lampe éteinte).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tester successivement le cuivre, le graphite et le plastique.
  2. Comparer l'eau distillée (isolant/très mauvais conducteur) et l'eau salée (conductrice).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 15. `1ac-phys-types-montages` — Les différents types de montages électriques / أنواع التراكيب الكهربائية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : Les différents types de montages électriques (en série et en dérivation)
- **Titre officiel AR** : أنواع التراكيب الكهربائية (على التوالي وعلى التوازي)
- **ID** : `1ac-phys-types-montages`

#### Objectifs pédagogiques & concepts clés
- Réaliser et schématiser un montage **en série** (une seule boucle) et un montage **en dérivation / parallèle** (plusieurs boucles, nœuds et branches).
- Comparer l'éclat des lampes et l'effet de la panne/déconnexion d'une lampe dans chaque type de montage.

#### Cartographie des expériences / TP simulables

##### TP 15.1 : Comparaison montage en série vs en dérivation
- **Nom exact** : Étude comparative de deux lampes montées en série et en dérivation
- **Hypothèse / Problématique** : Que se passe-t-il pour une lampe lorsqu'une autre lampe est dévissée dans un montage en série puis en dérivation ?
- **Matériel virtuel à modéliser en 3D** : Générateur $6\ \text{V}$, deux lampes identiques $L_1$ et $L_2$ (dévissables), interrupteur, fils de connexion.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de montage : `série` / `dérivation`
  - État de $L_1$ : `vissée` / `dévissée (grillée)`
  - État de $L_2$ : `vissée` / `dévissée (grillée)`
  - Nombre de lampes (optionnel) : $n \in \{1, 2, 3\}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Luminosité relative de chaque lampe (normale, faible, éteinte)
  - Affichage du schéma normalisé correspondant
- **Modèle mathématique & équations exactes** :
  - Série ($n$ lampes identiques de résistance $R$) : $I = \frac{U_g}{n R}$, puissance par lampe $P_i = \frac{U_g^2}{n^2 R}$ (diminue fortement avec $n$). Si une lampe est ouverte, $I = 0$.
  - Dérivation : $U_i = U_g$, $P_i = \frac{U_g^2}{R}$ (indépendant de $n$ et de l'état des autres lampes).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Dévissser $L_1$ en série : $L_2$ s'éteint aussi.
  2. Dévisser $L_1$ en dérivation : $L_2$ reste allumée avec le même éclat (installation domestique).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 16. `1ac-phys-courant-electrique-continu` — Le courant électrique continu / التيار الكهربائي المستمر

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : Le courant électrique continu
- **Titre officiel AR** : التيار الكهربائي المستمر
- **ID** : `1ac-phys-courant-electrique-continu`

#### Objectifs pédagogiques & concepts clés
- Connaître le **sens conventionnel** du courant électrique continu (du pôle $+$ vers le pôle $-$ à l'extérieur du générateur) et le rôle polarisant d'une diode / LED ou d'un moteur.
- Définir l'intensité du courant $I$, son unité SI (Ampère, $\text{A}$ ; sous-multiples $\text{mA}$).
- Savoir brancher un **ampèremètre en série** (borne A/mA vers $+$, borne COM vers $-$) et choisir le meilleur calibre.

#### Cartographie des expériences / TP simulables

##### TP 16.1 : Sens conventionnel (diode + moteur) et mesure à l'ampèremètre
- **Nom exact** : Mise en évidence du sens du courant et mesure de son intensité
- **Hypothèse / Problématique** : Le courant électrique a-t-il un sens ? Comment mesurer son intensité sans endommager l'appareil ?
- **Matériel virtuel à modéliser en 3D** : Pile polarisée, moteur électrique à hélice, diode / LED, interrupteur, ampèremètre numérique (ou à aiguille avec calibres `20 mA`, `200 mA`, `10 A`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Polarité du générateur : `normale` / `inversée`
  - Calibre de l'ampèremètre : `20 mA`, `200 mA`, `10 A`
  - Résistance / charge du circuit : $R \in [10\ ;\ 500]\ \Omega$
- **Grandeurs mesurables / observables (Outputs)** :
  - Sens de rotation du moteur (horaire / antihoraire), état de la diode (passante / bloquante)
  - Flèches animées du sens conventionnel ($+ \to -$)
  - Intensité $I$ affichée (A / mA), alerte de dépassement de calibre si $I > I_{\text{calibre}}$
- **Modèle mathématique & équations exactes** :
  - $I = \frac{U_g}{R}$ (avec $I = 0$ si diode en sens inverse).
  - Pour un ampèremètre à aiguille (cadran à $N = 100$ divisions) : $I = \frac{C \cdot n}{N}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Inverser les bornes de la pile et observer l'inversion du sens de rotation du moteur et le blocage de la diode.
  2. Mesurer $I = 0{,}15\ \text{A}$ ($150\ \text{mA}$) : observer le dépassement sur le calibre `20 mA`, puis sélectionner le calibre optimal `200 mA`.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 17. `1ac-phys-tension-electrique` — La tension électrique / التوتر الكهربائي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : La tension électrique
- **Titre officiel AR** : التوتر الكهربائي
- **ID** : `1ac-phys-tension-electrique`

#### Objectifs pédagogiques & concepts clés
- Définir la tension électrique $U$ (différence de potentiel) et son unité SI (Volt, $\text{V}$ ; $\text{mV}$, $\text{kV}$).
- Savoir brancher un **voltmètre en dérivation** aux bornes d'un dipôle.
- Utiliser la lecture directe (numérique) ou sur cadran à aiguille ($U = \frac{C \cdot n}{N}$).

#### Cartographie des expériences / TP simulables

##### TP 17.1 : Mesure de tension aux bornes d'une pile et d'une lampe
- **Nom exact** : Utilisation du voltmètre branché en dérivation
- **Hypothèse / Problématique** : Comment mesurer la tension aux bornes d'un dipôle ? Quelle tension obtient-on si l'on inverse les bornes V et COM ?
- **Matériel virtuel à modéliser en 3D** : Circuit simple (générateur, interrupteur, lampe), voltmètre numérique (bornes `V` et `COM`, calibres `2 V`, `20 V`, `200 V`).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension du générateur : $U_g \in [1{,}5\ ;\ 12]\ \text{V}$
  - Branchement du voltmètre : aux bornes de `générateur`, `lampe`, `interrupteur fermé`, `interrupteur ouvert`, `fil`
  - Polarité des cordons du voltmètre : `correcte` / `inversée`
  - Calibre : `2 V`, `20 V`, `200 V`
- **Grandeurs mesurables / observables (Outputs)** :
  - Tension mesurée $U$ (V), signe négatif affiché si bornes inversées
- **Modèle mathématique & équations exactes** :
  - Circuit fermé : $U_{\text{lampe}} = U_g$, $U_{\text{interrupteur fermé}} = 0\ \text{V}$, $U_{\text{fil}} = 0\ \text{V}$.
  - Circuit ouvert : $U_{\text{lampe}} = 0\ \text{V}$, $U_{\text{interrupteur ouvert}} = U_g$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Mesurer $U$ aux bornes de la lampe avec interrupteur fermé ($U = 6\ \text{V}$) puis ouvert ($U = 0\ \text{V}$).
  2. Inverser les bornes V et COM pour observer le signe `-`.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 18. `1ac-phys-resistance-electrique` — La résistance électrique / المقاومة الكهربائية

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : La résistance électrique
- **Titre officiel AR** : المقاومة الكهربائية
- **ID** : `1ac-phys-resistance-electrique`

#### Objectifs pédagogiques & concepts clés
- Définir la résistance électrique $R$ d'un conducteur ohmique et son unité SI (Ohm, $\Omega$ ; $\text{k}\Omega$, $\text{M}\Omega$).
- Observer que plus $R$ est grande dans un circuit en série, plus l'intensité $I$ diminue.
- Mesurer $R$ à l'ohmmètre (hors circuit) et déterminer $R$ par le **code des couleurs** (4 anneaux).

#### Cartographie des expériences / TP simulables

##### TP 18.1 : Code des couleurs et mesure à l'ohmmètre
- **Nom exact** : Détermination de la valeur d'une résistance par le code des couleurs et l'ohmmètre
- **Hypothèse / Problématique** : Comment lire rapidement la valeur d'un conducteur ohmique sans le brancher ?
- **Matériel virtuel à modéliser en 3D** : Résistance axiale 3D avec 4 anneaux colorés modifiables, ohmmètre numérique (bornes $\Omega$ et COM).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Anneau 1 (1er chiffre) : 10 couleurs (`noir` à `blanc`)
  - Anneau 2 (2e chiffre) : 10 couleurs (`noir` à `blanc`)
  - Anneau 3 (multiplicateur) : $10^0$ à $10^6$
  - Anneau 4 (tolérance) : `or` ($\pm 5\%$), `argent` ($\pm 10\%$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Valeur nominale $R$ ($\Omega$, $\text{k}\Omega$, $\text{M}\Omega$) et intervalle de tolérance
  - Valeur affichée par l'ohmmètre
- **Modèle mathématique & équations exactes** :
  $$R = (10 \cdot c_1 + c_2) \times 10^{c_3}\quad (\Omega)$$
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Configurer `marron - noir - rouge - or` et vérifier $R = 1000\ \Omega = 1\ \text{k}\Omega \pm 5\%$.
  2. Configurer `rouge - rouge - marron - or` ($220\ \Omega$) et comparer avec l'ohmmètre.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

##### TP 18.2 : Influence d'un conducteur ohmique sur l'intensité du courant
- **Nom exact** : Insertion d'un conducteur ohmique en série dans un circuit avec lampe
- **Hypothèse / Problématique** : Quel est l'effet de l'augmentation de $R$ sur l'intensité du courant et l'éclat d'une lampe ?
- **Matériel virtuel à modéliser en 3D** : Générateur $6\ \text{V}$, lampe, ampèremètre en série, résistance variable / rhéostat.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Résistance ajoutée : $R \in [0\ ;\ 200]\ \Omega$
- **Grandeurs mesurables / observables (Outputs)** :
  - Intensité $I$ (A / mA), éclat de la lampe
- **Modèle mathématique & équations exactes** :
  - $I = \frac{U_g}{R_{\text{lampe}} + R}$ (avec $R_{\text{lampe}}$ modélisée constante pour simplicité pédagogique, ex. $30\ \Omega$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Augmenter $R$ de $0\ \Omega$ à $100\ \Omega$ et observer la diminution de $I$ et de l'éclat de la lampe.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 19. `1ac-phys-loi-noeuds` — La loi des nœuds / قانون العقد

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : La loi des nœuds
- **Titre officiel AR** : قانون العقد
- **ID** : `1ac-phys-loi-noeuds`

#### Objectifs pédagogiques & concepts clés
- Vérifier l'**unicité de l'intensité** dans un circuit en série ($I = I_1 = I_2$).
- Énoncer et vérifier la **loi des nœuds** dans un circuit en dérivation : $I = I_1 + I_2$ (somme des intensités entrantes = somme des intensités sortantes).

#### Cartographie des expériences / TP simulables

##### TP 19.1 : Vérification expérimentale de la loi des nœuds
- **Nom exact** : Mesure des intensités dans un circuit en série puis en dérivation
- **Hypothèse / Problématique** : Comment se répartit l'intensité du courant au niveau d'un nœud électrique ?
- **Matériel virtuel à modéliser en 3D** : Générateur $6\ \text{V}$, deux dipôles (lampes/résistances $R_1$, $R_2$), 3 ampèremètres ($A$, $A_1$, $A_2$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mode : `série` / `dérivation`
  - $R_1 \in [10\ ;\ 200]\ \Omega$, $R_2 \in [10\ ;\ 200]\ \Omega$
  - $U_g \in [3\ ;\ 12]\ \text{V}$
- **Grandeurs mesurables / observables (Outputs)** :
  - $I$, $I_1$, $I_2$ (A et mA)
  - Comparaison $I_1 + I_2$ vs $I$
- **Modèle mathématique & équations exactes** :
  - Série : $I = I_1 = I_2 = \frac{U_g}{R_1 + R_2}$.
  - Dérivation : $I_1 = \frac{U_g}{R_1}$, $I_2 = \frac{U_g}{R_2}$, $I = I_1 + I_2$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Brancher $R_1 = 20\ \Omega$ et $R_2 = 60\ \Omega$ en dérivation sous $6\ \text{V}$ et vérifier $I_1 = 0{,}3\ \text{A}$, $I_2 = 0{,}1\ \text{A}$, $I = 0{,}4\ \text{A}$.
  2. Passer en mode série et constater que les 3 ampèremètres indiquent la même valeur ($0{,}075\ \text{A}$).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 20. `1ac-phys-loi-additivite-tensions` — La loi d'additivité des tensions / قانون إضافية التوترات

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : La loi d'additivité des tensions
- **Titre officiel AR** : قانون إضافية التوترات
- **ID** : `1ac-phys-loi-additivite-tensions`

#### Objectifs pédagogiques & concepts clés
- Vérifier la **loi d'additivité des tensions** en série : $U = U_1 + U_2$.
- Vérifier la **loi d'unicité des tensions** en dérivation : $U = U_1 = U_2$.

#### Cartographie des expériences / TP simulables

##### TP 20.1 : Vérification de l'additivité et de l'unicité des tensions
- **Nom exact** : Mesure des tensions aux bornes de deux dipôles en série puis en dérivation
- **Hypothèse / Problématique** : Comment se répartit la tension du générateur entre deux dipôles montés en série ou en dérivation ?
- **Matériel virtuel à modéliser en 3D** : Générateur $U_g$, deux lampes/résistances $R_1, R_2$, 3 voltmètres ($V$, $V_1$, $V_2$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Mode : `série` / `dérivation`
  - $U_g \in [3\ ;\ 12]\ \text{V}$
  - $R_1 \in [10\ ;\ 200]\ \Omega$, $R_2 \in [10\ ;\ 200]\ \Omega$
- **Grandeurs mesurables / observables (Outputs)** :
  - $U_g$, $U_1$, $U_2$ (V)
  - Somme $U_1 + U_2$ comparée à $U_g$
- **Modèle mathématique & équations exactes** :
  - Série : $U_1 = U_g \frac{R_1}{R_1 + R_2}$, $U_2 = U_g \frac{R_2}{R_1 + R_2}$, $U_1 + U_2 = U_g$.
  - Dérivation : $U_1 = U_2 = U_g$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. En série, avec $R_1 = 20\ \Omega$, $R_2 = 40\ \Omega$, $U_g = 9\ \text{V}$, vérifier $U_1 = 3\ \text{V}$, $U_2 = 6\ \text{V}$ et $U_1 + U_2 = 9\ \text{V}$.
  2. Basculer en dérivation et observer $U_1 = U_2 = 9\ \text{V}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### 21. `1ac-phys-prevention-dangers-electricite` — Prévention des dangers du courant électrique / الوقاية من أخطار التيار الكهربائي

#### Identification exacte
- **Cycle** : Secondaire Collégial
- **Niveau** : 1AC
- **Semestre** : `S2`
- **Unité / Domaine** : Électricité (الكهرباء) — Physique
- **Titre officiel FR** : Prévention des dangers du courant électrique
- **Titre officiel AR** : الوقاية من أخطار التيار الكهربائي
- **ID** : `1ac-phys-prevention-dangers-electricite`

#### Objectifs pédagogiques & concepts clés
- Identifier un **court-circuit** et comprendre ses dangers (échauffement des fils, incendie, destruction du générateur).
- Comprendre le rôle protecteur du **fusible** (coupe-circuit) et de l'isolation des fils.

#### Cartographie des expériences / TP simulables

##### TP 21.1 : Court-circuit et rôle protecteur du fusible
- **Nom exact** : Effet d'un court-circuit sur une lampe et sur un fusible de protection
- **Hypothèse / Problématique** : Que se passe-t-il lorsqu'on relie les deux bornes d'une lampe ou d'un générateur par un fil conducteur ?
- **Matériel virtuel à modéliser en 3D** : Pile/générateur, lampe, fusible à filament visible, fil de court-circuit déplaçable, paille de fer (pour illustrer l'échauffement).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Placement du fil de court-circuit : `aucun`, `aux bornes de L1 (série)`, `aux bornes du générateur`
  - Présence du fusible : `oui` / `non`
  - Calibre du fusible : $I_f \in [0{,}5\ ;\ 5]\ \text{A}$
- **Grandeurs mesurables / observables (Outputs)** :
  - Intensité du courant $I$, température qualitative du fil (rougeoiement/fumée si court-circuit sans fusible)
  - État du fusible : `intact` / `fondu (circuit ouvert)`
- **Modèle mathématique & équations exactes** :
  - Résistance interne du générateur $r \approx 1\ \Omega$, fil de court-circuit $R_{cc} \approx 0{,}2\ \Omega$ : $I_{cc} = \frac{U_g}{r + R_{cc}}$.
  - Fusion du fusible si $I > I_f$ au bout d'un délai court $\Delta t \propto \frac{1}{(I/I_f)^2 - 1}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Court-circuiter une lampe dans un montage série de 2 lampes : la lampe court-circuitée s'éteint, l'autre brille plus fort.
  2. Court-circuiter le générateur sans fusible (échauffement rouge / alerte incendie), puis avec fusible (fusion instantanée et sécurité).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

## Tableau récapitulatif — 1AC

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `1ac-chim-eau-environnement` | L'eau dans notre environnement | S1 | 2 | 1 P1 / 1 P2 / 0 P3 | `verified` |
| `1ac-phys-etats-physiques` | Les trois états physiques de la matière | S1 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-volume` | Le volume des liquides et des solides | S1 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-masse` | La masse des solides et des liquides | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-masse-volumique` | La masse volumique | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-pression` | La pression et la pression atmosphérique | S1 | 2 | 1 P1 / 1 P2 / 0 P3 | `verified` |
| `1ac-phys-modele-particulaire` | Le modèle particulaire | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `to-verify` |
| `1ac-phys-changements-etat` | La chaleur et les changements d'état physique | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-chim-melanges` | Les mélanges | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-chim-dissolution` | La dissolution dans l'eau | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-chim-separation-melanges` | La séparation des constituants d'un mélange | S1 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-chim-corps-pur` | Le corps pur et ses caractéristiques | S1 | 1 | 0 P1 / 1 P2 / 0 P3 | `to-verify` |
| `1ac-phys-circuit-electrique-simple` | Le circuit électrique simple | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-conducteurs-isolants` | Les conducteurs et les isolants | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-types-montages` | Les différents types de montages électriques | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-courant-electrique-continu` | Le courant électrique continu | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-tension-electrique` | La tension électrique | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-resistance-electrique` | La résistance électrique | S2 | 2 | 2 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-loi-noeuds` | La loi des nœuds | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-loi-additivite-tensions` | La loi d'additivité des tensions | S2 | 1 | 1 P1 / 0 P2 / 0 P3 | `verified` |
| `1ac-phys-prevention-dangers-electricite` | Prévention des dangers du courant électrique | S2 | 1 | 0 P1 / 1 P2 / 0 P3 | `verified` |
