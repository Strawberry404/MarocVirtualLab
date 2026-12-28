# Programme Officiel — Lycée Tronc Commun (TCS / TCT) — Physique-Chimie (الفيزياء والكيمياء)

> **Parcours** : Option Internationale BIOF (FR) / Parcours Général (AR) — Royaume du Maroc  
> **Filières couvertes** : Tronc Commun Scientifique (**TCS**) et Tronc Commun Technologique (**TCT**)  
> **Convention** : Unités du Système International (SI), identifiants normalisés `<niveau>-<discipline>-<slug>` (`tc-phys-...`, `tc-chim-...`). Les mentions `(TCS/TCT)` précisent la portée commune ; les chapitres ou parties susceptibles d'allègement ou de variation entre TCS et TCT sont marqués `to-verify`.

---

## Partie I — Physique — Semestre 1 (S1) : Mécanique (الميكانيك)

### 1. La gravitation universelle

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : La gravitation universelle
  - **Titre officiel (AR)** : التجاذب الكوني
  - **ID unique** : `tc-phys-gravitation-universelle`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Échelle des longueurs dans l'Univers et notation scientifique ($a \times 10^n$, ordre de grandeur).
  - Énoncé de la loi de la gravitation universelle de Newton et représentation vectorielle des forces d'attraction mutuelle.
  - Distinction entre masse $m$ (grandeur scalaire invariable) et poids $P$ (grandeur vectorielle dépendante du lieu et de l'altitude).
  - Expression de l'intensité de pesanteur $g$ à la surface et à une altitude $h$ d'un astre.

- **Cartographie des expériences / TP simulables** :

  #### TP 1.1 — Variation de la force gravitationnelle et du poids selon la distance et la masse
  - **Hypothèse / Problématique** : Comment la force d'attraction gravitationnelle entre deux corps évolue-t-elle lorsque l'on fait varier leurs masses et la distance qui sépare leurs centres ?
  - **Matériel virtuel à modéliser en 3D** : Deux sphères massiques (ex. Terre / Lune ou deux astres simplifiés) suspendues ou placées sur un axe gradué, vecteurs forces $\vec{F}_{A/B}$ et $\vec{F}_{B/A}$ dynamiques, règle d'échelle en mètres/kilomètres, afficheur numérique.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Masse $m_A$ ($\text{kg}$) : $1{,}0 \times 10^{22}$ à $6{,}0 \times 10^{24}\ \text{kg}$ (ou mode laboratoire : $1$ à $1000\ \text{kg}$)
    - Masse $m_B$ ($\text{kg}$) : $1{,}0 \times 10^{20}$ à $1{,}0 \times 10^{24}\ \text{kg}$ (ou mode satellite : $100$ à $5000\ \text{kg}$)
    - Distance centre à centre $d$ ($\text{m}$) : $6{,}38 \times 10^6$ à $4{,}0 \times 10^8\ \text{m}$ (ou altitude $h$ de $0$ à $36\,000\ \text{km}$)
  - **Grandeurs mesurables / observables (Outputs)** :
    - Valeur numérique de $F = F_{A/B} = F_{B/A}$ ($\text{N}$)
    - Intensité de pesanteur locale $g(h)$ ($\text{N}\cdot\text{kg}^{-1}$)
    - Courbe $F = f(d)$ et $F = f(1/d^2)$ (vérification de la proportionnalité inverse au carré de la distance)
    - Redimensionnement proportionnel des vecteurs forces opposés et de même droite d'action.
  - **Modèle mathématique & équations exactes** :
    - Loi de Newton : $\vec{F}_{A/B} = -\vec{F}_{B/A} = -G \dfrac{m_A m_B}{d^2}\,\vec{u}_{AB}$ avec $G = 6{,}67 \times 10^{-11}\ \text{N}\cdot\text{m}^2\cdot\text{kg}^{-2}$.
    - Poids d'un corps de masse $m$ à l'altitude $h$ au-dessus d'une planète de masse $M_T$ et de rayon $R_T$ :
      $$P = m\,g(h), \qquad g(h) = G \dfrac{M_T}{(R_T + h)^2} = g_0 \left(\dfrac{R_T}{R_T + h}\right)^2$$
    - *Hypothèses* : Corps à répartition sphérique de masse, absence de rotation propre de la planète (néglige l'effet centrifuge).
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Satellite géostationnaire** : Placer $m_B = 1000\ \text{kg}$ à $h = 35\,786\ \text{km}$ de la Terre ($R_T = 6380\ \text{km}$, $M_T = 5{,}98 \times 10^{24}\ \text{kg}$) et comparer $g(h)$ à $g_0 \approx 9{,}81\ \text{N}\cdot\text{kg}^{-1}$.
    2. **Terre–Lune** : Régler $m_A = M_T$, $m_B = 7{,}35 \times 10^{22}\ \text{kg}$, $d = 3{,}84 \times 10^8\ \text{m}$ et observer la symétrie des vecteurs $\vec{F}_{T/L}$ et $\vec{F}_{L/T}$.
    3. **Comparaison Terre / Lune** : Mesurer le poids d'un astronaute ($m = 80\ \text{kg}$) à la surface de la Terre puis à la surface de la Lune ($g_L \approx 1{,}62\ \text{N}\cdot\text{kg}^{-1}$).
  - **Mode de représentation recommandé** : `Hybride` (scène 3D astres + graphe 2D $F(d)$)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 2. Exemples d'actions mécaniques

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : Exemples d'actions mécaniques
  - **Titre officiel (AR)** : أمثلة لتأثيرات ميكانيكية
  - **ID unique** : `tc-phys-actions-mecaniques`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Classification des actions mécaniques : de contact (localisées ou réparties) et à distance.
  - Différenciation entre forces intérieures et forces extérieures selon le système étudié.
  - Modélisation d'une action mécanique par une force (point d'application, droite d'action, sens, intensité en $\text{N}$).
  - Notion de force pressante et de pression ($P = F/S$ en $\text{Pa}$).

- **Cartographie des expériences / TP simulables** :

  #### TP 2.1 — Pression d'un solide sur un support et force pressante d'un fluide
  - **Hypothèse / Problématique** : Pour une même force pressante $F$, comment varie la pression $P$ exercée sur une surface lorsque l'aire de contact $S$ change ?
  - **Matériel virtuel à modéliser en 3D** : Bloc parallélépipédique posable sur 3 faces différentes, lit de sable/mousse déformable (mesh à enfoncement variable), dynamomètre, piston avec manomètre relié à une enceinte de gaz/fluide.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Force pressante / masse du bloc $m$ ($\text{kg}$) : $0{,}5$ à $20\ \text{kg}$
    - Surface de contact $S$ ($\text{m}^2$) : $1{,}0 \times 10^{-3}$ à $5{,}0 \times 10^{-2}\ \text{m}^2$
    - Intensité de pesanteur $g$ ($\text{N}\cdot\text{kg}^{-1}$) : $1{,}62$ à $9{,}81\ \text{N}\cdot\text{kg}^{-1}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Force pressante $F = m\,g$ ($\text{N}$)
    - Pression $P$ ($\text{Pa}$ et conversion $\text{bar}$ / $\text{hPa}$)
    - Profondeur visuelle d'enfoncement dans le support déformable et affichage de la flèche de force normale $\vec{F}$.
  - **Modèle mathématique & équations exactes** :
    $$P = \dfrac{F}{S}$$
    - Avec $F$ en $\text{N}$, $S$ en $\text{m}^2$, $P$ en $\text{Pa}$ ($1\ \text{bar} = 10^5\ \text{Pa}$ ; $1\ \text{hPa} = 100\ \text{Pa}$).
    - *Hypothèse* : Force pressante uniformément répartie et perpendiculaire à la surface plane $S$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Effet de la surface** : Poser un bloc de $5\ \text{kg}$ successivement sur sa grande face ($0{,}04\ \text{m}^2$) puis sur sa petite face ($0{,}01\ \text{m}^2$) et vérifier que $P$ quadruple.
    2. **Pression atmosphérique** : Comparer la pression exercée par le bloc à $P_{\text{atm}} = 1{,}013 \times 10^5\ \text{Pa}$.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `verified`

---

### 3. Le mouvement

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : Le mouvement
  - **Titre officiel (AR)** : الحركة
  - **ID unique** : `tc-phys-mouvement`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Relativité du mouvement, choix d'un référentiel et d'un repère d'espace-temps.
  - Trajectoire d'un point mobile (rectiligne, circulaire, curviligne).
  - Vitesse moyenne $v_m$ et vecteur vitesse instantanée $\vec{v}_i$ (méthode d'encadrement).
  - Mouvement rectiligne uniforme (équation horaire $x(t) = v\,t + x_0$) et mouvement circulaire uniforme (vitesse angulaire $\omega$, période $T$, fréquence $f$).

- **Cartographie des expériences / TP simulables** :

  #### TP 3.1 — Chronophotographie d'un mobile autoporteur (MRU et mouvement rectiligne varié)
  - **Hypothèse / Problématique** : Comment déterminer la nature du mouvement et tracer les vecteurs vitesse instantanée à partir des positions successives enregistrées à intervalles de temps égaux $\tau$ ?
  - **Matériel virtuel à modéliser en 3D** : Table à coussin d'air horizontale (ou inclinée), mobile autoporteur (palet cylindrique), chronomètre numérique, traceur de points lumineux à pas de temps $\tau$, règles graduées en $\text{cm}/\text{m}$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Vitesse initiale $v_0$ ($\text{m}\cdot\text{s}^{-1}$) : $0$ à $5{,}0\ \text{m}\cdot\text{s}^{-1}$
    - Position initiale $x_0$ ($\text{m}$) : $0$ à $2{,}0\ \text{m}$
    - Angle d'inclinaison de la table $\alpha$ ($^\circ$) : $0^\circ$ (MRU) à $20^\circ$ (mouvement accéléré)
    - Intervalle entre deux flashes $\tau$ ($\text{s}$) : $0{,}02$ à $0{,}20\ \text{s}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Enregistrement chronophotographique $M_0, M_1, \dots, M_n$
    - Tableau des valeurs $t_i$, $x_i$, $v_i = \dfrac{M_{i-1}M_{i+1}}{2\tau}$
    - Courbe $x(t)$ (droite en MRU) et courbe $v(t)$
    - Tracé animé des vecteurs vitesses $\vec{v}_i$ tangents à la trajectoire.
  - **Modèle mathématique & équations exactes** :
    - Vitesse moyenne : $v_m = \dfrac{d}{\Delta t}$ ($\text{m}\cdot\text{s}^{-1}$).
    - Vitesse instantanée approchée : $v_i = \dfrac{M_{i-1}M_{i+1}}{2\tau}$.
    - MRU ($\alpha = 0$) : $x(t) = v\,t + x_0$.
    - Mouvement sur plan incliné sans frottement : $x(t) = \dfrac{1}{2}(g\sin\alpha)\,t^2 + v_0\,t + x_0$, $v(t) = (g\sin\alpha)\,t + v_0$.
    - *Hypothèses* : Frottements fluides et solides négligés sur coussin d'air.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **MRU horizontal** : $\alpha = 0^\circ$, $v_0 = 1{,}5\ \text{m}\cdot\text{s}^{-1}$, $\tau = 0{,}05\ \text{s}$ ; vérifier l'équidistance des points et la linéarité de $x(t)$.
    2. **Mouvement accéléré** : $\alpha = 10^\circ$, $v_0 = 0\ \text{m}\cdot\text{s}^{-1}$ ; observer l'espacement croissant des points et tracer $\vec{v}_2$ et $\vec{v}_4$.
  - **Mode de représentation recommandé** : `Hybride` (table 3D + graphe $x(t)$ et $v(t)$)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

  #### TP 3.2 — Étude du mouvement circulaire uniforme (MCU)
  - **Hypothèse / Problématique** : Quelle est la relation entre la vitesse linéaire $v$, la vitesse angulaire $\omega$, le rayon $R$ et la période $T$ d'un point en rotation uniforme ?
  - **Matériel virtuel à modéliser en 3D** : Disque tournant gradué en degrés/radians avec moteur virtuel, point lumineux $M$ déplaçable radialement, vecteur vitesse tangentiel $\vec{v}$ animé, chronomètre.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Rayon de la trajectoire $R$ ($\text{m}$) : $0{,}05$ à $1{,}0\ \text{m}$
    - Vitesse angulaire $\omega$ ($\text{rad}\cdot\text{s}^{-1}$) : $0{,}5$ à $10\ \text{rad}\cdot\text{s}^{-1}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Vitesse linéaire $v$ ($\text{m}\cdot\text{s}^{-1}$)
    - Période $T$ ($\text{s}$) et fréquence $f$ ($\text{Hz}$)
    - Angle balayé $\theta(t)$ ($\text{rad}$) et visualisation du vecteur vitesse $\vec{v}$ de norme constante mais de direction variable.
  - **Modèle mathématique & équations exactes** :
    $$\omega = \dfrac{\Delta\theta}{\Delta t}, \qquad v = R\,\omega, \qquad T = \dfrac{2\pi}{\omega} = \dfrac{2\pi R}{v}, \qquad f = \dfrac{1}{T}$$
    - Équation horaire angulaire : $\theta(t) = \omega\,t + \theta_0$ et curviligne : $s(t) = v\,t + s_0$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Influence du rayon** : Fixer $\omega = 2\ \text{rad}\cdot\text{s}^{-1}$ et doubler $R$ de $0{,}2\ \text{m}$ à $0{,}4\ \text{m}$ ; constater que $v$ double tandis que $T$ reste constant.
    2. **Points d'un disque** : Comparer deux points $A$ et $B$ à des rayons différents pour illustrer la même période $T$.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 4. Le principe d'inertie

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : Le principe d'inertie
  - **Titre officiel (AR)** : مبدأ القصور
  - **ID unique** : `tc-phys-principe-inertie`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Notion de centre d'inertie $G$ d'un solide (et relation barycentrique).
  - Énoncé du principe d'inertie (1re loi de Newton) dans un référentiel galiléen.
  - Équivalence entre $\sum \vec{F}_{\text{ext}} = \vec{0}$ et $\vec{v}_G = \overrightarrow{\text{cte}}$ (repos ou MRU).
  - Définition opérationnelle d'un référentiel galiléen.

- **Cartographie des expériences / TP simulables** :

  #### TP 4.1 — Vérification du principe d'inertie sur table à coussin d'air
  - **Hypothèse / Problématique** : Quel est le mouvement du centre d'inertie $G$ d'un solide pseudo-isolé ($\sum \vec{F}_{\text{ext}} = \vec{0}$), par opposition à un solide soumis à une résultante non nulle ?
  - **Matériel virtuel à modéliser en 3D** : Table à coussin d'air horizontale avec soufflerie activable (ON/OFF), mobile autoporteur asymétrique (tige + deux masses inégales pour distinguer un point périphérique $A$ du centre d'inertie $G$), vecteurs forces $\vec{P}$, $\vec{R}$ et $\vec{f}$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Soufflerie (toggle ON/OFF : frottements $f = 0$ ou $f > 0$)
    - Vitesse initiale de translation $v_0$ ($\text{m}\cdot\text{s}^{-1}$) : $0$ à $3{,}0\ \text{m}\cdot\text{s}^{-1}$
    - Vitesse de rotation propre $\omega_0$ ($\text{rad}\cdot\text{s}^{-1}$) : $0$ à $6{,}0\ \text{rad}\cdot\text{s}^{-1}$
    - Rapport de masses $m_1/m_2$ (déplace $G$)
  - **Grandeurs mesurables / observables (Outputs)** :
    - Trajectoire simultanée du centre d'inertie $G$ (rectiligne uniforme si soufflerie ON) et du point périphérique $A$ (cycloïdale / curviligne)
    - Vecteur somme des forces $\sum \vec{F}_{\text{ext}}$
    - Vecteur vitesse $\vec{v}_G(t)$.
  - **Modèle mathématique & équations exactes** :
    - Relation barycentrique : $\overrightarrow{OG} = \dfrac{m_1\overrightarrow{OA_1} + m_2\overrightarrow{OA_2}}{m_1 + m_2}$.
    - Principe d'inertie (soufflerie ON) : $\vec{P} + \vec{R} = \vec{0} \implies \vec{v}_G = \overrightarrow{\text{cte}}$.
    - Soufflerie OFF (frottement $\vec{f}$ opposé à $\vec{v}_G$) : mouvement rectiligne décéléré jusqu'à l'arrêt.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Mobile lancé en rotation + translation (soufflerie ON)** : Montrer que seul $G$ décrit une droite à vitesse constante alors que $A$ décrit une courbe complexe.
    2. **Couper la soufflerie** : Observer l'apparition de $\vec{f}$, la rupture de l'équilibre $\vec{P} + \vec{R} + \vec{f} \neq \vec{0}$ et l'arrêt du mobile.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 5. Équilibre d'un corps solide soumis à l'action de deux forces

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : Équilibre d'un corps solide soumis à l'action de deux forces (force d'un ressort et poussée d'Archimède)
  - **Titre officiel (AR)** : توازن جسم صلب خاضع لقوتين (قوة النابض ودافعة أرخميدس)
  - **ID unique** : `tc-phys-equilibre-deux-forces`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Conditions d'équilibre d'un solide soumis à deux forces ($\vec{F}_1 + \vec{F}_2 = \vec{0}$, même droite d'action, sens opposés, même intensité).
  - Tension d'un ressort hélicoïdal et loi de Hooke ($T = k\cdot\Delta l$).
  - Poussée d'Archimède ($\vec{F}_A$) : caractéristiques et expression $F_A = \rho_{\text{liq}}\,V_{\text{imm}}\,g$.

- **Cartographie des expériences / TP simulables** :

  #### TP 5.1 — Étalonnage d'un ressort (loi de Hooke)
  - **Hypothèse / Problématique** : La tension $T$ d'un ressort est-elle proportionnelle à son allongement $\Delta l = l - l_0$ ?
  - **Matériel virtuel à modéliser en 3D** : Potence, ressort hélicoïdal en hélice 3D déformable, règle verticale graduée en $\text{cm}$, jeu de masses marquées accrochables, affichage dynamique de $\vec{P}$ et $\vec{T}$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Constante de raideur $k$ ($\text{N}\cdot\text{m}^{-1}$) : $10$ à $200\ \text{N}\cdot\text{m}^{-1}$
    - Masse accrochée $m$ ($\text{kg}$) : $0$ à $2{,}0\ \text{kg}$
    - Longueur à vide $l_0$ ($\text{m}$) : $0{,}10$ à $0{,}30\ \text{m}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Longueur finale $l$ ($\text{m}$) et allongement $\Delta l = l - l_0$ ($\text{m}$)
    - Tension $T = m\,g$ ($\text{N}$)
    - Courbe $T = f(\Delta l)$ avec régression linéaire fournissant la pente $k$.
  - **Modèle mathématique & équations exactes** :
    - Condition d'équilibre : $\vec{P} + \vec{T} = \vec{0} \implies T = P = m\,g$.
    - Loi de Hooke : $T = k\cdot\Delta l = k\,(l - l_0)$ (en $\text{N}$, avec $k$ en $\text{N}\cdot\text{m}^{-1}$ et $\Delta l$ en $\text{m}$).
    - *Hypothèses* : Ressort à spires non jointives, masse négligée, domaine d'élasticité linéaire.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Détermination de $k$** : Suspendre 5 masses successives ($0{,}1$ à $0{,}5\ \text{kg}$) sur un ressort inconnu et déduire $k$ de la pente de $T(\Delta l)$.
    2. **Mesure d'une masse inconnue** : Lire $\Delta l$ sur la règle virtuelle et calculer $m = \dfrac{k\cdot\Delta l}{g}$.
  - **Mode de représentation recommandé** : `Hybride` (scène 3D ressort + graphe $T(\Delta l)$)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

  #### TP 5.2 — Poussée d'Archimède et flottabilité d'un solide
  - **Hypothèse / Problématique** : De quelles grandeurs dépend l'intensité de la poussée d'Archimède exercée par un liquide sur un solide immergé ?
  - **Matériel virtuel à modéliser en 3D** : Dynamomètre sur potence, solide cylindrique déplaçable verticalement, éprouvette graduée transparente remplie de liquide (niveau qui monte), vecteurs $\vec{P}$, $\vec{T}$ et $\vec{F}_A$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Masse volumique du liquide $\rho_{\text{liq}}$ ($\text{kg}\cdot\text{m}^{-3}$) : $700$ (alcool) à $1300\ \text{kg}\cdot\text{m}^{-3}$ (eau salée)
    - Volume du solide $V$ ($\text{m}^3$) : $1{,}0 \times 10^{-4}$ à $1{,}0 \times 10^{-3}\ \text{m}^3$ ($100$ à $1000\ \text{mL}$)
    - Masse volumique du solide $\rho_s$ ($\text{kg}\cdot\text{m}^{-3}$) : $400$ à $8000\ \text{kg}\cdot\text{m}^{-3}$
    - Fraction d'immersion (ou déplacement vertical du solide).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Poids réel $P$ ($\text{N}$), poids apparent $T = P'$ ($\text{N}$)
    - Poussée d'Archimède $F_A = P - P'$ ($\text{N}$)
    - Volume de liquide déplacé $V_{\text{imm}}$ ($\text{m}^3$ / $\text{mL}$).
  - **Modèle mathématique & équations exactes** :
    - Équilibre suspendu dans le liquide : $\vec{P} + \vec{T} + \vec{F}_A = \vec{0} \implies F_A = P - T$.
    - Expression : $F_A = \rho_{\text{liq}}\,V_{\text{imm}}\,g$.
    - Flottaison libre : si $\rho_s < \rho_{\text{liq}}$, le solide flotte avec $V_{\text{imm}}/V = \rho_s/\rho_{\text{liq}}$ (équilibre à 2 forces $\vec{P} + \vec{F}_A = \vec{0}$).
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Influence de $\rho_{\text{liq}}$** : Immerger totalement un cylindre d'aluminium ($\rho_s = 2700\ \text{kg}\cdot\text{m}^{-3}$) dans l'eau ($1000$), l'éthanol ($790$) puis l'eau salée ($1200\ \text{kg}\cdot\text{m}^{-3}$).
    2. **Flottabilité** : Libérer un bloc de bois ($\rho_s = 600\ \text{kg}\cdot\text{m}^{-3}$) dans l'eau et vérifier que $60\%$ de son volume est immergé.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 6. Équilibre d'un corps solide soumis à l'action de trois forces

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : Équilibre d'un corps solide soumis à l'action de trois forces
  - **Titre officiel (AR)** : توازن جسم صلب خاضع لثلاث قوى
  - **ID unique** : `tc-phys-equilibre-trois-forces`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Conditions d'équilibre d'un solide soumis à trois forces non parallèles : droites d'action coplanaires et concourantes, et $\vec{F}_1 + \vec{F}_2 + \vec{F}_3 = \vec{0}$ (polygone des forces fermé).
  - Résolution graphique (polygone des forces) et analytique (projection sur axes $Ox, Oy$).
  - Forces de frottement solide ($\vec{R} = \vec{R}_N + \vec{R}_T$) et angle de frottement $\varphi$.

- **Cartographie des expériences / TP simulables** :

  #### TP 6.1 — Équilibre sur plan incliné avec ou sans frottement
  - **Hypothèse / Problématique** : Comment déterminer la tension du ressort et la réaction du support (composantes normale $R_N$ et tangentielle $R_T$) d'un solide en équilibre sur un plan incliné ?
  - **Matériel virtuel à modéliser en 3D** : Plan incliné orientable, solide parallélépipédique, ressort fixé en haut du plan, rapporteur d'angle $\alpha$, vecteurs $\vec{P}$, $\vec{T}$, $\vec{R}$ (et décomposition $\vec{R}_N$, $\vec{R}_T$), polygone vectoriel 2D dynamique à côté.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Angle d'inclinaison $\alpha$ ($^\circ$) : $0^\circ$ à $60^\circ$
    - Masse du solide $m$ ($\text{kg}$) : $0{,}2$ à $5{,}0\ \text{kg}$
    - Coefficient de frottement statique $\mu_s = \tan\varphi$ : $0$ (lisse) à $0{,}8$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Intensités de $P$, $T$, $R_N$, $R_T$, $R$ ($\text{N}$)
    - Angle de frottement $\varphi$ ($^\circ$)
    - Vérification visuelle de la concourance des trois droites d'action et de la fermeture du triangle des forces.
  - **Modèle mathématique & équations exactes** :
    - Condition d'équilibre : $\vec{P} + \vec{R} + \vec{T} = \vec{0}$.
    - Sur axe $(Ox)$ parallèle au plan vers le haut : $T + R_T - P\sin\alpha = 0$.
    - Sur axe $(Oy)$ normal au plan : $R_N - P\cos\alpha = 0 \implies R_N = m\,g\cos\alpha$.
    - Sans frottement ($R_T = 0$) : $T = m\,g\sin\alpha$, $R = m\,g\cos\alpha$.
    - Avec frottement limite (sans ressort, $T = 0$) : glissement imminent si $\tan\alpha = \tan\varphi = \mu_s$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Plan lisse avec ressort** : $\alpha = 30^\circ$, $m = 1{,}0\ \text{kg}$, $\mu_s = 0$ ; vérifier $T = 4{,}9\ \text{N}$ et $R = 8{,}5\ \text{N}$.
    2. **Détermination de l'angle de frottement** : Retirer le ressort, augmenter progressivement $\alpha$ jusqu'à l'apparition du glissement et lire $\varphi$.
  - **Mode de représentation recommandé** : `Hybride` (scène 3D + triangle des forces 2D)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

  #### TP 6.2 — Table à forces (plaque légère soumise à trois dynamomètres)
  - **Hypothèse / Problématique** : Trois forces coplanaires non parallèles maintiennent-elles un solide léger en équilibre uniquement lorsque le polygone vectoriel se ferme et que les lignes d'action sont concourantes ?
  - **Matériel virtuel à modéliser en 3D** : Anneau/plaque triangulaire légère, 3 dynamomètres articulés sur rail circulaire gradué en degrés, vecteurs $\vec{F}_1, \vec{F}_2, \vec{F}_3$ avec prolongation en pointillés de leurs droites d'action.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Intensité $F_1$ ($\text{N}$) : $1$ à $10\ \text{N}$ ; Angle $\theta_1$ ($^\circ$) : $0^\circ$ à $360^\circ$
    - Intensité $F_2$ ($\text{N}$) : $1$ à $10\ \text{N}$ ; Angle $\theta_2$ ($^\circ$) : $0^\circ$ à $360^\circ$
    - Mode libre / auto-équilibrage calculant $\vec{F}_3$.
  - **Grandeurs mesurables / observables (Outputs)** :
    - Composantes $(F_{ix}, F_{iy})$ et résultante $\vec{R} = \sum \vec{F}_i$
    - Indicateur d'équilibre (vert si $\|\vec{R}\| \approx 0$) et polygone vectoriel.
  - **Modèle mathématique & équations exactes** :
    $$\sum_{i=1}^{3} F_{ix} = 0, \qquad \sum_{i=1}^{3} F_{iy} = 0 \iff \vec{F}_3 = -(\vec{F}_1 + \vec{F}_2)$$
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Équilibre symétrique** : $F_1 = F_2 = 5\ \text{N}$ à $\theta_1 = 0^\circ$, $\theta_2 = 120^\circ$ ; trouver $F_3 = 5\ \text{N}$ à $\theta_3 = 240^\circ$.
    2. **Équilibre quelconque** : $F_1 = 3\ \text{N}$ ($0^\circ$), $F_2 = 4\ \text{N}$ ($90^\circ$) ; vérifier $F_3 = 5\ \text{N}$ à $\theta_3 = 233{,}1^\circ$.
  - **Mode de représentation recommandé** : `Hybride`
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `verified`

---

### 7. Équilibre d'un corps solide susceptible de tourner autour d'un axe fixe

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Mécanique
  - **Titre officiel (FR)** : Équilibre d'un corps solide susceptible de tourner autour d'un axe fixe
  - **Titre officiel (AR)** : توازن جسم صلب قابل للدوران حول محور ثابت
  - **ID unique** : `tc-phys-equilibre-axe-fixe`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Moment d'une force par rapport à un axe fixe ($\mathcal{M}_\Delta(\vec{F}) = \pm F\cdot d$, unité $\text{N}\cdot\text{m}$).
  - Théorème des moments : $\sum \mathcal{M}_\Delta(\vec{F}_{\text{ext}}) = 0$ (condition nécessaire d'équilibre en rotation).
  - Conditions générales d'équilibre (translation + rotation : $\sum \vec{F}_{\text{ext}} = \vec{0}$ et $\sum \mathcal{M}_\Delta = 0$).
  - Moment d'un couple de forces ($\mathcal{M}_\Delta(\text{couple}) = F\cdot d$) et constante de torsion d'un fil ($\mathcal{M}_c = -C\,\theta$).

- **Cartographie des expériences / TP simulables** :

  #### TP 7.1 — Vérification du théorème des moments sur une barre homogène / levier
  - **Hypothèse / Problématique** : Comment un solide mobile autour d'un axe fixe $\Delta$ atteint-il l'équilibre de rotation sous l'action de plusieurs forces situées à différentes distances et inclinaisons ?
  - **Matériel virtuel à modéliser en 3D** : Barre rigide graduée pivotant autour d'un axe horizontal $\Delta$, masses suspendues déplaçables, dynamomètre inclinable à un angle $\alpha$, affichage des bras de levier $d_i$ en pointillés et des moments $\mathcal{M}_\Delta$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Position de la masse $m_1$ : $x_1 \in [-0{,}5, 0{,}5]\ \text{m}$ ; Masse $m_1 \in [0{,}1, 2{,}0]\ \text{kg}$
    - Position de la force $F_2$ : $x_2 \in [-0{,}5, 0{,}5]\ \text{m}$ ; Intensité $F_2 \in [0, 20]\ \text{N}$ ; Angle $\alpha \in [10^\circ, 170^\circ]$
    - Masse de la barre $m_b \in [0, 1{,}0]\ \text{kg}$ (axe en $G$ ou décentré).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Moments algébriques $\mathcal{M}_\Delta(\vec{P}_1)$, $\mathcal{M}_\Delta(\vec{F}_2)$, somme $\sum \mathcal{M}_\Delta$ ($\text{N}\cdot\text{m}$)
    - Angle de rotation $\theta$ de la barre (s'immobilise à l'horizontale si $\sum \mathcal{M}_\Delta = 0$)
    - Réaction de l'axe $\vec{R}_\Delta$.
  - **Modèle mathématique & équations exactes** :
    - Moment d'une force orthogonale à l'axe : $\mathcal{M}_\Delta(\vec{F}) = \pm F\cdot d = \pm F\cdot |x|\sin\alpha$.
    - Théorème des moments à l'équilibre : $\sum \mathcal{M}_\Delta(\vec{F}_{\text{ext}}) = 0$.
    - Équilibre en translation : $\vec{R}_\Delta + \sum \vec{F}_{\text{autres}} = \vec{0}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Principe du levier** : $m_1 = 1{,}0\ \text{kg}$ à $x_1 = -0{,}20\ \text{m}$ ; équilibrer avec une force verticale $F_2$ à $x_2 = +0{,}40\ \text{m}$ ($F_2 = 4{,}9\ \text{N}$).
    2. **Force inclinée** : Garder $x_2 = +0{,}40\ \text{m}$ mais incliner $\vec{F}_2$ à $\alpha = 30^\circ$ ; vérifier que $F_2$ doit doubler ($9{,}8\ \text{N}$).
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

  #### TP 7.2 — Détermination de la constante de torsion $C$ d'un fil de torsion
  - **Hypothèse / Problématique** : Le moment d'un couple de forces équilibrant une barre suspendue à un fil de torsion est-il proportionnel à l'angle de torsion $\theta$ ?
  - **Matériel virtuel à modéliser en 3D** : Fil de torsion vertical, barre graduée horizontale avec disque rapporteur angulaire, deux dynamomètres parallèles opposés formant un couple $(F, -F)$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Constante de torsion $C$ ($\text{N}\cdot\text{m}\cdot\text{rad}^{-1}$) : $0{,}01$ à $0{,}50$
    - Intensité des forces du couple $F$ ($\text{N}$) : $0$ à $5\ \text{N}$
    - Distance entre les deux forces $d$ ($\text{m}$) : $0{,}10$ à $0{,}60\ \text{m}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Angle de torsion $\theta$ ($\text{rad}$ et $^\circ$)
    - Moment du couple $\mathcal{M} = F\cdot d$ ($\text{N}\cdot\text{m}$)
    - Courbe $\mathcal{M} = f(\theta)$ linéaire de pente $C$.
  - **Modèle mathématique & équations exactes** :
    $$\mathcal{M}_{\text{couple}} + \mathcal{M}_c = 0 \implies F\cdot d = C\,\theta$$
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Mesure de $C$** : Appliquer $d = 0{,}40\ \text{m}$ et faire varier $F$ de $0{,}1$ à $1{,}0\ \text{N}$ ; lire la pente de $\mathcal{M}(\theta)$.
  - **Mode de représentation recommandé** : `Hybride`
  - **Niveau de priorité / faisabilité** : `P3`
  - **Statut de vérification** : `verified`

---

## Partie II — Physique — Semestre 2 (S2) : Électricité & Électronique (الكهرباء والإلكترونيك)

### 8. Le courant électrique continu

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité
  - **Titre officiel (FR)** : Le courant électrique continu
  - **Titre officiel (AR)** : التيار الكهربائي المستمر
  - **ID unique** : `tc-phys-courant-continu`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Nature du courant électrique (déplacement des électrons libres dans les métaux, des ions dans les électrolytes).
  - Sens conventionnel du courant (du pôle $+$ vers le pôle $-$ à l'extérieur du générateur).
  - Intensité du courant continu $I = Q/\Delta t = n\cdot e/\Delta t$ (en $\text{A}$).
  - Mesure à l'ampèremètre (en série, calcul d'incertitude relative $\Delta I/I$).
  - Loi des nœuds : $\sum I_{\text{entrants}} = \sum I_{\text{sortants}}$.

- **Cartographie des expériences / TP simulables** :

  #### TP 8.1 — Loi des nœuds et mesure à l'ampèremètre analogique/numérique
  - **Hypothèse / Problématique** : Comment l'intensité du courant se répartit-elle aux bornes d'un nœud dans un circuit en dérivation ?
  - **Matériel virtuel à modéliser en 3D** : Générateur continu réglable, interrupteur, 3 ampèremètres (mode analogique à aiguille avec sélecteur de calibre ou mode numérique), 3 résistances/lampes en dérivation, fils de connexion colorés, animation de porteurs de charge (électrons et flèche sens conventionnel).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Tension du générateur $U$ ($\text{V}$) : $0$ à $24\ \text{V}$
    - Résistance $R_1$ ($\Omega$) : $10$ à $1000\ \Omega$
    - Résistance $R_2$ ($\Omega$) : $10$ à $1000\ \Omega$
    - Calibre de l'ampèremètre analogique : $10\ \text{mA}$, $100\ \text{mA}$, $1\ \text{A}$, $5\ \text{A}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Intensité principale $I$ et intensités dérivées $I_1, I_2$ ($\text{A}$ / $\text{mA}$)
    - Déviation de l'aiguille $n$ sur $N$ divisions et incertitude absolue $\Delta I$
    - Quantité d'électricité $Q = I\cdot\Delta t$ ($\text{C}$) et nombre d'électrons $N_e = Q/e$
    - Vitesse visuelle du flux des électrons proportionnelle à $I$.
  - **Modèle mathématique & équations exactes** :
    - Intensité : $I = \dfrac{Q}{\Delta t} = \dfrac{N_e\cdot e}{\Delta t}$ avec $e = 1{,}6 \times 10^{-19}\ \text{C}$.
    - Lecture ampèremètre analogique : $I = \dfrac{C\cdot n}{N}$.
    - Loi des nœuds : $I = I_1 + I_2$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Choix du calibre** : Régler $U = 12\ \text{V}$, $R_1 = 100\ \Omega$, $R_2 = 200\ \Omega$ ; mesurer $I = 0{,}18\ \text{A}$ et montrer qu'un calibre $100\ \text{mA}$ déclenche un dépassement tandis que $1\ \text{A}$ est optimal.
    2. **Vérification de la loi des nœuds** : Vérifier $I_1 = 0{,}12\ \text{A}$, $I_2 = 0{,}06\ \text{A}$ et $I_1 + I_2 = I = 0{,}18\ \text{A}$.
  - **Mode de représentation recommandé** : `Hybride` (maquette 3D + schéma normalisé 2D)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 9. La tension électrique

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité
  - **Titre officiel (FR)** : La tension électrique
  - **Titre officiel (AR)** : التوتر الكهربائي
  - **ID unique** : `tc-phys-tension-electrique`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Notion de potentiel électrique $V_A$ et de différence de potentiel (tension) $U_{AB} = V_A - V_B$.
  - Tension en tant que grandeur algébrique ($U_{AB} = -U_{BA}$).
  - Mesure au voltmètre (en dérivation) et à l'oscilloscope (tensions continues et alternatives périodiques : $U_{\max}$, $U_{\text{eff}}$, $T$, $f$).
  - Loi d'additivité des tensions et loi des mailles ($\sum U_i = 0$).

- **Cartographie des expériences / TP simulables** :

  #### TP 9.1 — Loi des mailles et mesure à l'oscilloscope (tensions continue et sinusoïdale)
  - **Hypothèse / Problématique** : Comment vérifier la loi d'additivité des tensions dans une maille et déterminer les caractéristiques d'une tension alternative à l'oscilloscope ?
  - **Matériel virtuel à modéliser en 3D** : Circuit série (générateur + 2 ou 3 dipôles), voltmètre numérique, générateur basse fréquence (GBF), oscilloscope virtuel avec écran quadrillé ($8 \times 10$ divisions), boutons rotatifs $S_v$ ($\text{V}/\text{div}$) et $S_h$ ($\text{ms}/\text{div}$).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Mode générateur : continu (`DC`) ou sinusoïdal (`AC`)
    - Amplitude $U_{\max}$ ($\text{V}$) : $1$ à $20\ \text{V}$ (ou $U_{\text{DC}}$ de $0$ à $20\ \text{V}$)
    - Fréquence $f$ ($\text{Hz}$) : $10$ à $1000\ \text{Hz}$ (mode AC)
    - Sensibilité verticale $S_v$ ($\text{V}/\text{div}$) : $0{,}5, 1, 2, 5, 10$
    - Vitesse de balayage $S_h$ ($\text{ms}/\text{div}$) : $0{,}2, 0{,}5, 1, 2, 5, 10$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Tensions algébriques $U_{PN}, U_{PA}, U_{AB}, U_{BN}$ (vérification de la loi des mailles)
    - Oscillogramme $u(t)$ en temps réel
    - Valeur maximale $U_{\max} = S_v \cdot Y_{\max}$, valeur efficace $U_{\text{eff}} = U_{\max}/\sqrt{2}$, période $T = S_h \cdot X$, fréquence $f = 1/T$.
  - **Modèle mathématique & équations exactes** :
    - Loi des mailles : $U_{PN} = U_{PA} + U_{AB} + U_{BN}$ (soit $\sum_{\text{maille}} U_i = 0$).
    - Tension sinusoïdale : $u(t) = U_{\max}\sin(2\pi f t)$, avec $U_{\text{eff}} = \dfrac{U_{\max}}{\sqrt{2}}$ et $T = \dfrac{1}{f}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Loi des mailles en continu** : Régler $U_{PN} = 12\ \text{V}$ sur 3 résistances et vérifier $U_1 + U_2 + U_3 = 12\ \text{V}$ (et $U_{BA} = -U_{AB}$).
    2. **Oscilloscope AC** : Régler $U_{\max} = 6\ \text{V}$, $f = 50\ \text{Hz}$ ; ajuster $S_v = 2\ \text{V}/\text{div}$ et $S_h = 5\ \text{ms}/\text{div}$ pour lire $Y_{\max} = 3\ \text{div}$ et $X = 4\ \text{div}$.
  - **Mode de représentation recommandé** : `Hybride` (circuit + panneau oscilloscope 2D interactif)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 10. Association des conducteurs ohmiques

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité
  - **Titre officiel (FR)** : Association des conducteurs ohmiques
  - **Titre officiel (AR)** : تجميع الموصلات الأومية
  - **ID unique** : `tc-phys-association-conducteurs-ohmiques`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Loi d'Ohm pour un conducteur ohmique : $U = R\cdot I$ (en convention récepteur) et conductance $G = 1/R$ (en $\text{S}$).
  - Association en série ($R_{\text{eq}} = \sum R_i$) et en parallèle/dérivation ($1/R_{\text{eq}} = \sum 1/R_i$).
  - Montage diviseur de tension : $U_s = \dfrac{R_2}{R_1 + R_2}\,U_e$ (rhéostat / potentiomètre).

- **Cartographie des expériences / TP simulables** :

  #### TP 10.1 — Résistance équivalente (série / parallèle) et pont diviseur de tension
  - **Hypothèse / Problématique** : Quelle est la résistance équivalente d'une association série ou parallèle de deux conducteurs ohmiques, et comment un diviseur de tension permet-il d'obtenir une tension réglable ?
  - **Matériel virtuel à modéliser en 3D** : Plaque d'essai (breadboard), résistors à anneaux de couleur dynamiques (code couleurs mis à jour avec $R$), potentiomètre rotatif, ohmmètre, générateur continu, voltmètre et ampèremètre.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Type d'association : `Série` | `Parallèle` | `Diviseur de tension`
    - Résistance $R_1$ ($\Omega$) : $10$ à $10\,000\ \Omega$
    - Résistance $R_2$ ($\Omega$) : $10$ à $10\,000\ \Omega$
    - Tension d'entrée $U_e$ ($\text{V}$) : $0$ à $24\ \text{V}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Résistance équivalente $R_{\text{eq}}$ ($\Omega$) et conductance équivalente $G_{\text{eq}}$ ($\text{S}$)
    - Courant total $I$ et courants de branche $I_1, I_2$ ($\text{A}$)
    - Tension de sortie $U_s$ ($\text{V}$) aux bornes de $R_2$ (en mode diviseur)
    - Mise à jour automatique des anneaux de couleur sur les modèles 3D.
  - **Modèle mathématique & équations exactes** :
    - Série : $R_{\text{eq}} = R_1 + R_2$.
    - Parallèle : $\dfrac{1}{R_{\text{eq}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} \implies R_{\text{eq}} = \dfrac{R_1 R_2}{R_1 + R_2}$ (ou $G_{\text{eq}} = G_1 + G_2$).
    - Pont diviseur de tension (à vide) : $U_s = \dfrac{R_2}{R_1 + R_2}\,U_e$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Vérification série vs parallèle** : Prendre $R_1 = 100\ \Omega$, $R_2 = 100\ \Omega$ ; obtenir $R_{\text{eq}} = 200\ \Omega$ en série et $R_{\text{eq}} = 50\ \Omega$ en parallèle.
    2. **Diviseur de tension** : Régler $U_e = 12\ \text{V}$, $R_1 = 200\ \Omega$, $R_2 = 100\ \Omega$ et vérifier $U_s = 4{,}0\ \text{V}$.
  - **Mode de représentation recommandé** : `Hybride` (breadboard 3D + schéma normalisé)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 11. Caractéristiques de quelques dipôles passifs

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité
  - **Titre officiel (FR)** : Caractéristiques de quelques dipôles passifs
  - **Titre officiel (AR)** : مميزات بعض ثنائيات القطب غير النشيطة
  - **ID unique** : `tc-phys-dipoles-passifs`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Définition d'un dipôle passif (sa caractéristique passe par l'origine $O$).
  - Distinction entre dipôle linéaire et non linéaire, symétrique et asymétrique.
  - Étude expérimentale des caractéristiques $U = f(I)$ ou $I = f(U)$ : conducteur ohmique, lampe à incandescence, diode à jonction (tension de seuil $U_s \approx 0{,}6\ \text{V}$), diode Zener (tension Zener $U_Z$), thermistance (CTN), photorésistance (LDR).

- **Cartographie des expériences / TP simulables** :

  #### TP 11.1 — Tracé des caractéristiques $I = f(U)$ des dipôles passifs
  - **Hypothèse / Problématique** : Quelles différences existe-t-il entre les courbes caractéristiques $I = f(U)$ d'un conducteur ohmique, d'une lampe, d'une diode, d'une diode Zener et d'une LDR ?
  - **Matériel virtuel à modéliser en 3D** : Banc d'essai de caractérisation (générateur continu réglable inverseur de polarité, rhéostat en montage potentiométrique, ampèremètre, voltmètre, support à dipôles interchangeables : résistance, lampe, diode, diode Zener, LDR, CTN).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Dipôle choisi : `Résistance` | `Lampe` | `Diode Si` | `Diode Zener` | `LDR` | `CTN`
    - Tension appliquée $U$ ($\text{V}$) : $-10$ à $+10\ \text{V}$
    - Éclairement $E$ ($\text{lux}$) (si LDR) : $10$ à $1000\ \text{lux}$
    - Température $\theta$ ($^\circ\text{C}$) (si CTN) : $0$ à $100^\circ\text{C}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Couple de mesures $(U, I)$ en direct
    - Tracé point par point de la courbe caractéristique $I = f(U)$ et/ou $U = f(I)$
    - Luminosité visuelle de la lampe (proportionnelle à la puissance $P = U\cdot I$).
  - **Modèle mathématique & équations exactes** :
    - Conducteur ohmique : $I = \dfrac{U}{R}$ (linéaire, symétrique).
    - Diode idéale avec seuil : $I = 0$ si $U < U_s$ ($U_s \approx 0{,}6\ \text{V}$ pour Si) ; $I = \dfrac{U - U_s}{R_d}$ si $U \ge U_s$ (asymétrique, non linéaire).
    - Diode Zener (en polarisation inverse) : bloquée pour $-U_Z < U < U_s$ ; conductrice dès $U \le -U_Z$ (ex. $U_Z = 5{,}1\ \text{V}$).
    - Lampe : résistance $R(T)$ croissante avec l'échauffement du filament (modèle approché $U = a\,I + b\,I^n$ avec $n \approx 1{,}6$).
    - CTN / LDR : $R$ diminue quand $\theta$ (resp. l'éclairement $E$) augmente.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Symétrie et linéarité** : Comparer la caractéristique d'une résistance ($100\ \Omega$) à celle d'une lampe à incandescence sur $[-6\ \text{V}, +6\ \text{V}]$.
    2. **Diode et Zener** : Relever la tension de seuil $U_s = 0{,}6\ \text{V}$ en direct puis la tension de claquage réversible $U_Z = 5{,}1\ \text{V}$ en inverse.
  - **Mode de représentation recommandé** : `Hybride` (banc 3D + traceur de courbe $I(U)$ 2D)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 12. Caractéristique d'un dipôle actif

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité
  - **Titre officiel (FR)** : Caractéristique d'un dipôle actif (loi de Pouillet)
  - **Titre officiel (AR)** : مميزة ثنائي القطب النشيط (قانون بويي)
  - **ID unique** : `tc-phys-dipole-actif`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Loi d'Ohm pour un générateur linéaire : $U_{PN} = E - r\cdot I$ (force électromotrice $E$, résistance interne $r$, courant de court-circuit $I_{cc} = E/r$).
  - Loi d'Ohm pour un récepteur actif (électrolyseur, moteur) : $U_{AB} = E' + r'\cdot I$ (force contre-électromotrice $E'$, résistance interne $r'$).
  - Point de fonctionnement $M(I_F, U_F)$ d'un circuit (intersection des caractéristiques) et loi de Pouillet.

- **Cartographie des expériences / TP simulables** :

  #### TP 12.1 — Caractéristique d'une pile et point de fonctionnement (loi de Pouillet)
  - **Hypothèse / Problématique** : Comment déterminer expérimentalement la f.é.m. $E$ et la résistance interne $r$ d'une pile, puis prévoir le point de fonctionnement lorsqu'on la branche sur un dipôle passif ou un moteur ?
  - **Matériel virtuel à modéliser en 3D** : Pile plate $4{,}5\ \text{V}$ (ou $9\ \text{V}$), rhéostat curseur réglable, ampèremètre, voltmètre, charge interchangeable (résistance ou moteur/électrolyseur), interrupteur.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Force électromotrice $E$ ($\text{V}$) : $1{,}5$ à $12\ \text{V}$
    - Résistance interne du générateur $r$ ($\Omega$) : $0{,}5$ à $10\ \Omega$
    - Résistance de charge $R$ ($\Omega$) : $2$ à $100\ \Omega$ (ou f.c.é.m. $E'$ de $0$ à $6\ \text{V}$ et $r'$ de $1$ à $10\ \Omega$)
  - **Grandeurs mesurables / observables (Outputs)** :
    - Courbe $U_{PN} = f(I)$ décroissante (ordonnée à l'origine $E$, pente $-r$)
    - Superposition avec la caractéristique de la charge $U = f(I)$ et mise en évidence du point de fonctionnement $M(I_F, U_F)$
    - Courant de court-circuit théorique $I_{cc} = E/r$ ($\text{A}$) et puissance dissipée par effet Joule.
  - **Modèle mathématique & équations exactes** :
    - Générateur : $U_{PN} = E - r\cdot I$, $I_{cc} = \dfrac{E}{r}$.
    - Récepteur actif : $U_{AB} = E' + r'\cdot I$.
    - Loi de Pouillet (circuit série unique avec $E > E'$) :
      $$I_F = \dfrac{\sum E - \sum E'}{\sum R + \sum r + \sum r'}$$
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Caractérisation d'une pile** : $E = 4{,}5\ \text{V}$, $r = 1{,}5\ \Omega$ ; varier $R$ pour tracer 6 points $(I, U_{PN})$ et vérifier $I_{cc} = 3{,}0\ \text{A}$.
    2. **Point de fonctionnement avec un électrolyseur** : $E = 9\ \text{V}$, $r = 1\ \Omega$, $E' = 3\ \text{V}$, $r' = 2\ \Omega$, $R = 3\ \Omega$ ; vérifier $I_F = 1{,}0\ \text{A}$ et $U_F = 8{,}0\ \text{V}$.
  - **Mode de représentation recommandé** : `Hybride` (montage 3D + intersection graphique 2D)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 13. Le transistor

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité / Électronique (chaînes électroniques)
  - **Titre officiel (FR)** : Le transistor
  - **Titre officiel (AR)** : الترانزستور
  - **ID unique** : `tc-phys-transistor`
  - **Filières** : Commun TCS / TCT *(profondeur d'étude et place exacte variables selon filière/allègements — `to-verify`)*
  - **Statut de la fiche** : `to-verify`

- **Objectifs pédagogiques & concepts clés** :
  - Constitution et symbole du transistor bipolaire (NPN / PNP) : trois bornes Base ($B$), Collecteur ($C$), Émetteur ($E$).
  - Relation entre les courants : $I_E = I_B + I_C$ et amplification de courant $I_C = \beta\,I_B$ en régime linéaire.
  - Les trois régimes de fonctionnement : bloqué ($I_B = 0, I_C = 0$), amplificateur (linéaire, $I_C = \beta\,I_B$), saturé ($U_{CE} \approx 0, I_C = I_{C\text{sat}}$).
  - Rôle d'interrupteur commandé dans une chaîne électronique (ex. détection de lumière / obscurité avec LDR).

- **Cartographie des expériences / TP simulables** :

  #### TP 13.1 — Transistor NPN en amplification et en commutation (détecteur crépusculaire)
  - **Hypothèse / Problématique** : Comment un très faible courant de base $I_B$ permet-il de commander ou d'amplifier un courant collecteur $I_C$ beaucoup plus intense ?
  - **Matériel virtuel à modéliser en 3D** : Transistor NPN en boîtier TO-92, alimentation $V_{CC}$, potentiomètre de commande sur la base (ou capteur LDR), résistance de base $R_B$, résistance de charge $R_C$ / lampe témoin, 2 milliampèremètres ($I_B, I_C$), voltmètre ($U_{CE}$).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Gain en courant $\beta$ : $50$ à $300$
    - Tension de commande $U_{BB}$ ($\text{V}$) : $0$ à $5\ \text{V}$
    - Résistance de base $R_B$ ($\text{k}\Omega$) : $1$ à $100\ \text{k}\Omega$
    - Résistance de collecteur $R_C$ ($\Omega$) : $50$ à $1000\ \Omega$ (avec $V_{CC} = 9$ ou $12\ \text{V}$)
  - **Grandeurs mesurables / observables (Outputs)** :
    - Courants $I_B$ ($\mu\text{A}$ / $\text{mA}$), $I_C$ ($\text{mA}$), $I_E = I_B + I_C$
    - Tension $U_{BE}$ ($\text{V}$) et $U_{CE}$ ($\text{V}$)
    - État affiché : `BLOQUÉ` / `LINÉAIRE (AMPLIFICATEUR)` / `SATURÉ`
    - Allumage progressif ou franc de la lampe témoin.
  - **Modèle mathématique & équations exactes** :
    - Bloqué : si $U_{BB} < U_{BE,\text{seuil}}$ ($\approx 0{,}6\ \text{V}$) $\implies I_B = 0,\ I_C = 0,\ U_{CE} = V_{CC}$.
    - Linéaire : $I_B = \dfrac{U_{BB} - 0{,}6}{R_B}$, $I_C = \beta\,I_B$, $U_{CE} = V_{CC} - R_C\,I_C$ (tant que $U_{CE} > U_{CE\text{sat}} \approx 0{,}2\ \text{V}$).
    - Saturé : si $\beta\,I_B \ge I_{C\text{sat}} = \dfrac{V_{CC} - 0{,}2}{R_C}$ alors $I_C = I_{C\text{sat}}$ et $U_{CE} \approx 0{,}2\ \text{V}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Mesure du gain $\beta$** : Avec $V_{CC} = 12\ \text{V}$, $R_C = 100\ \Omega$, $\beta = 100$, augmenter $U_{BB}$ de $0{,}5\ \text{V}$ à $2{,}0\ \text{V}$ et tracer $I_C = f(I_B)$ pour identifier la pente $\beta$ et le plateau de saturation.
    2. **Commutation** : Passer de l'état bloqué ($U_{BB} = 0\ \text{V}$) à l'état saturé ($U_{BB} = 5\ \text{V}$) pour piloter la lampe.
  - **Mode de représentation recommandé** : `Hybride` (maquette + graphe $I_C(I_B)$)
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `to-verify`

---

### 14. L'amplificateur opérationnel

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Électricité / Électronique (chaînes électroniques)
  - **Titre officiel (FR)** : L'amplificateur opérationnel
  - **Titre officiel (AR)** : المضخم العملياتي
  - **ID unique** : `tc-phys-amplificateur-operationnel`
  - **Filières** : Commun TCS / TCT *(souvent renforcé en TCT et parfois allégé en TCS selon les orientations pédagogiques — `to-verify`)*
  - **Statut de la fiche** : `to-verify`

- **Objectifs pédagogiques & concepts clés** :
  - Symbole, bornes (entrée non inverseuse $E^+$, entrée inverseuse $E^-$, sortie $S$, alimentations symétriques $\pm V_{CC}$) et tension différentielle $\varepsilon = V^+ - V^-$.
  - Caractéristiques d'un AOP idéal ($i^+ = i^- = 0$ ; en régime linéaire $\varepsilon = 0 \implies V^+ = V^-$).
  - Régime saturé (comparateur : $U_s = \pm V_{\text{sat}}$) et régime linéaire (contre-réaction sur $E^-$ : suiveur, amplificateur inverseur, amplificateur non inverseur).

- **Cartographie des expériences / TP simulables** :

  #### TP 14.1 — Montages fondamentaux à AOP idéal (suiveur, inverseur, non inverseur, comparateur)
  - **Hypothèse / Problématique** : Comment la tension de sortie $U_s$ dépend-elle de la tension d'entrée $U_e$ selon le type de montage à AOP et quelles sont les limites imposées par la saturation ?
  - **Matériel virtuel à modéliser en 3D** : Circuit intégré DIP-8 (type LM741) sur platine, alimentations symétriques $\pm 15\ \text{V}$, résistances interchangeables $R_1, R_2$, générateur d'entrée $U_e$ (continu ou sinusoïdal), oscilloscope double trace ($U_e$ et $U_s$).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Montage : `Suiveur` | `Amplificateur inverseur` | `Amplificateur non inverseur` | `Comparateur`
    - Tension d'entrée $U_e$ ($\text{V}$) : $-15$ à $+15\ \text{V}$ (ou amplitude AC $0{,}5$ à $10\ \text{V}$)
    - Résistance $R_1$ ($\text{k}\Omega$) : $1$ à $50\ \text{k}\Omega$
    - Résistance $R_2$ ($\text{k}\Omega$) : $1$ à $100\ \text{k}\Omega$
    - Tension de saturation $V_{\text{sat}}$ ($\text{V}$) : $12$ à $15\ \text{V}$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Gain en tension $A_v = U_s / U_e$
    - Tension différentielle $\varepsilon = V^+ - V^-$ ($\text{V}$)
    - Courbe de transfert $U_s = f(U_e)$ montrant la zone linéaire et les paliers de saturation $\pm V_{\text{sat}}$
    - Double trace oscilloscopique $u_e(t)$ et $u_s(t)$ (écrêtage visible en cas de saturation).
  - **Modèle mathématique & équations exactes** :
    - Suiveur : $U_s = U_e$ ($A_v = 1$).
    - Amplificateur inverseur : $U_s = -\dfrac{R_2}{R_1}\,U_e$ (borné dans $[-V_{\text{sat}}, +V_{\text{sat}}]$).
    - Amplificateur non inverseur : $U_s = \left(1 + \dfrac{R_2}{R_1}\right)U_e$ (borné dans $[-V_{\text{sat}}, +V_{\text{sat}}]$).
    - Comparateur (référence $V_{\text{ref}}$ sur $E^-$) : $U_s = +V_{\text{sat}}$ si $U_e > V_{\text{ref}}$, $U_s = -V_{\text{sat}}$ si $U_e < V_{\text{ref}}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Amplificateur inverseur** : $R_1 = 1\ \text{k}\Omega$, $R_2 = 5\ \text{k}\Omega$, $V_{\text{sat}} = 15\ \text{V}$ ; injecter $U_e = 2\ \text{V}$ ($U_s = -10\ \text{V}$) puis $U_e = 4\ \text{V}$ (observer la saturation à $-15\ \text{V}$).
    2. **Opposition de phase en AC** : Injecter une sinusoïde $u_e(t)$ de $1\ \text{V}$ crête et visualiser le déphasage de $\pi$ sur l'oscilloscope.
  - **Mode de représentation recommandé** : `2D-schematique`
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `to-verify`

---

## Partie III — Chimie — Semestre 1 (S1) : La chimie autour de nous & Constitution de la matière

### 15. Les espèces chimiques

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : La chimie autour de nous
  - **Titre officiel (FR)** : Les espèces chimiques
  - **Titre officiel (AR)** : الأنواع الكيميائية
  - **ID unique** : `tc-chim-especes-chimiques`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Définition d'une espèce chimique (naturelle ou synthétique) vs corps pur vs mélange.
  - Tests chimiques d'identification simples : eau ($\text{CuSO}_4$ anhydre blanc $\to$ bleu), acides/bases (papier pH), dioxygène (bûchette incandescente), dioxyde de carbone (eau de chaux), sucres réducteurs (liqueur de Fehling), amidon (eau iodée).
  - Lecture des pictogrammes de sécurité en laboratoire.

- **Cartographie des expériences / TP simulables** :

  #### TP 15.1 — Tests d'identification des espèces chimiques dans un produit naturel
  - **Hypothèse / Problématique** : Quelles espèces chimiques peut-on mettre en évidence dans un fruit (ex. orange, pomme) ou une boisson gazeuse à l'aide de tests colorimétriques et de papier pH ?
  - **Matériel virtuel à modéliser en 3D** : Porte-tubes à essais, 5 tubes à essais transparents, flacons compte-gouttes (sulfate de cuivre anhydre, eau de chaux, liqueur de Fehling, eau iodée), rouleau de papier pH avec nuancier, bec Bunsen pour chauffage léger (Fehling).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Échantillon choisi : `Jus d'orange` | `Eau distillée` | `Eau gazeuse` | `Solution d'amidon` | `Solution de glucose`
    - Réactif sélectionné : `CuSO4 anhydre` | `Papier pH` | `Eau de chaux` | `Liqueur de Fehling` | `Eau iodée`
    - Chauffage (toggle ON/OFF pour liqueur de Fehling).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Changement de couleur caractéristique (blanc $\to$ bleu, bleu $\to$ rouge brique à chaud, trouble blanc, bleu-violet foncé)
    - Valeur approximative du pH sur l'échelle $1$–$14$
    - Conclusion binaire (espèce présente / absente).
  - **Modèle mathématique & équations exactes** :
    - Logique booléenne de réactivité spécifique : chaque échantillon possède un vecteur de présence $\{\text{eau}, \text{acide}, \text{CO}_2, \text{glucose}, \text{amidon}\}$ et un $\text{pH}$ nominal.
    - Précipitation de l'eau de chaux : $\text{Ca(OH)}_2 + \text{CO}_2 \to \text{CaCO}_3\downarrow + \text{H}_2\text{O}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Analyse du jus d'orange** : Tester successivement avec $\text{CuSO}_4$ (eau présente), papier pH ($\text{pH} \approx 3{,}5$, milieu acide) et liqueur de Fehling à chaud (précipité rouge brique $\to$ sucres réducteurs).
    2. **Eau distillée vs eau gazeuse** : Vérifier le trouble blanc à l'eau de chaux uniquement pour l'eau gazeuse.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `verified`

---

### 16. Extraction, séparation et identification des espèces chimiques

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : La chimie autour de nous
  - **Titre officiel (FR)** : Extraction, séparation et identification des espèces chimiques
  - **Titre officiel (AR)** : استخراج وفصل وتحديد الأنواع الكيميائية
  - **ID unique** : `tc-chim-extraction-separation-identification`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Techniques d'extraction : entraînement à la vapeur (hydrodistillation) et extraction liquide-liquide par solvant (ampoule à décanter).
  - Critères de choix du solvant extracteur (non miscible à l'eau, forte solubilité de l'espèce, densité connue).
  - Caractéristiques physiques (température de fusion/ébullition, masse volumique, indice de réfraction).
  - Chromatographie sur couche mince (CCM) : élution, révélation, calcul du rapport frontal $R_f = h/H$.

- **Cartographie des expériences / TP simulables** :

  #### TP 16.1 — Extraction liquide-liquide à l'ampoule à décanter
  - **Hypothèse / Problématique** : Quel solvant extracteur choisir et dans quelle phase (supérieure ou inférieure) se retrouve l'espèce chimique extraite après agitation et décantation ?
  - **Matériel virtuel à modéliser en 3D** : Potence, ampoule à décanter avec robinet et bouchon, bécher de récupération, erlenmeyer, animation d'agitation et séparation en deux phases colorées distinctes.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Solvant extracteur : `Cyclohexane` ($\rho = 0{,}78$, non miscible) | `Dichlorométhane` ($\rho = 1{,}33$, non miscible) | `Éthanol` ($\rho = 0{,}79$, miscible — erreur pédagogique)
    - Soluté aqueux : `Diiode` | `Huile essentielle (lavande)` | `Colorant bleu`
    - Agitation / Temps de décantation ($0$ à $30\ \text{s}$).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Position relative des phases organique et aqueuse selon $\rho_{\text{org}}$ vs $\rho_{\text{eau}}$
    - Rendement visuel de transfert (intensité colorimétrique de la phase organique)
    - Message d'erreur si solvant miscible à l'eau (éthanol).
  - **Modèle mathématique & équations exactes** :
    - Condition de décantation : deux phases si miscibilité = `false` ; phase inférieure = phase de plus grande masse volumique $\rho$.
    - Coefficient de partage simplifié $K_d = C_{\text{org}} / C_{\text{aq}} \gg 1$ pour une extraction efficace.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Diiode avec cyclohexane** : Observer la phase organique violette au-dessus de la phase aqueuse jaune pâle.
    2. **Choix d'un mauvais solvant (éthanol)** : Constater la formation d'une phase unique rendant la décantation impossible.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

  #### TP 16.2 — Chromatographie sur couche mince (CCM) et calcul du rapport frontal $R_f$
  - **Hypothèse / Problématique** : Un mélangeinconnu (ex. huile essentielle, colorant alimentaire) contient-il les espèces de référence $A$ et $B$ ?
  - **Matériel virtuel à modéliser en 3D** : Cuve chromatographique fermée avec couvercle, fond d'éluant, plaque CCM (silice) avec ligne de dépôt au crayon, pipette capillaire, taches colorées animées qui migrent vers le haut, règle graduée en $\text{cm}$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Échantillon inconnu $M$ : mélange de colorants ou d'espèces naturelles
    - Type d'éluant (modifie la polarité et donc les valeurs de $R_f$)
    - Progression de l'élution (distance parcourue par le front de l'éluant $H$ de $0$ à $8\ \text{cm}$).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Hauteur de chaque tache $h_i$ ($\text{cm}$) et hauteur du front de l'éluant $H$ ($\text{cm}$)
    - Rapport frontal $R_{f,i} = h_i / H$ (sans unité, $0 \le R_f \le 1$)
    - Identification des espèces présentes par alignement horizontal des taches.
  - **Modèle mathématique & équations exactes** :
    $$R_f = \dfrac{h}{H}$$
    - *Hypothèse* : Deux espèces ayant le même $R_f$ dans le même éluant et sur le même support sont identiques.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Colorant vert** : Montrer qu'il se sépare en une tache bleue ($R_f \approx 0{,}75$) et une tache jaune ($R_f \approx 0{,}35$).
    2. **Huile essentielle de lavande** : Comparer la tache de linalol et d'acétate de linalyle avec les témoins purs.
  - **Mode de représentation recommandé** : `Hybride` (animation cuve + vue plaque 2D mesurable)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 17. Synthèse d'espèces chimiques

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : La chimie autour de nous
  - **Titre officiel (FR)** : Synthèse d'espèces chimiques
  - **Titre officiel (AR)** : تصنيع الأنواع الكيميائية
  - **ID unique** : `tc-chim-synthese-especes-chimiques`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Intérêt de la synthèse chimique (reproduire une espèce naturelle identique ou créer une espèce artificielle).
  - Rôle du montage de chauffage à reflux (accélérer la réaction par chauffage sans perte de matière par vaporisation).
  - Étapes d'une synthèse : transformation (réaction), séparation/isolement (filtration sous vide, décantation), identification/contrôle de pureté (CCM, température de fusion).

- **Cartographie des expériences / TP simulables** :

  #### TP 17.1 — Montage de chauffage à reflux (synthèse d'un arôme / savon)
  - **Hypothèse / Problématique** : Quel est le rôle de chaque élément du montage de chauffage à reflux et pourquoi l'eau froide doit-elle entrer par le bas du réfrigérant à boules ?
  - **Matériel virtuel à modéliser en 3D** : Ballon à fond rond, chauffe-ballon électrique, pierre ponce (animation de bulles douces), réfrigérant à boules vertical, tuyaux d'arrivée/sortie d'eau, potence et pinces, animation vapeur qui monte puis gouttes qui retombent.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Température du chauffe-ballon ($20$ à $120^\circ\text{C}$)
    - Circulation d'eau froide (ON/OFF et sens : correct bas$\to$haut ou inversé haut$\to$bas)
    - Durée de chauffage ($0$ à $45\ \text{min}$ simulées)
    - Présence de pierre ponce (toggle ON/OFF).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Taux d'avancement / rendement estimé de la synthèse ($\%$)
    - Pertes par évaporation (alerte si eau coupée)
    - Régularité de l'ébullition (soubresauts si pas de pierre ponce).
  - **Modèle mathématique & équations exactes** :
    - Rendement : $\eta = \dfrac{m_{\text{exp}}}{m_{\text{th}}} = \dfrac{n_{\text{exp}}}{n_{\text{max}}}$.
    - Cinétique qualitative croissante avec la température (Loi d'Arrhenius simplifiée pour l'animation).
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Montage nominal** : Activer eau froide (bas$\to$haut), pierre ponce, chauffage à $85^\circ\text{C}$ ; observer le reflux stable et l'obtention du produit synthétisé.
    2. **Défaut de refroidissement** : Couper l'eau froide et observer l'échappement de vapeur et la chute du rendement.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `verified`

---

### 18. Le modèle de l'atome

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Constitution de la matière
  - **Titre officiel (FR)** : Le modèle de l'atome
  - **Titre officiel (AR)** : نموذج الذرة
  - **ID unique** : `tc-chim-modele-atome`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Structure lacunaire de l'atome (noyau positif très petit et nuage électronique).
  - Nucléons (protons $Z$, neutrons $N = A - Z$), symbole $^{A}_{Z}X$, isotopes, neutralité électrique de l'atome et formation des ions monoatomiques.
  - Masse approchée de l'atome ($m_{\text{atome}} \approx A\cdot m_p$) et charge du noyau ($Q_n = +Z\,e$).
  - Répartition électronique sur les couches $K, L, M$ (pour $Z \le 18$).

- **Cartographie des expériences / TP simulables** :

  #### TP 18.1 — Constructeur d'atomes, d'isotopes et d'ions (couches $K, L, M$)
  - **Hypothèse / Problématique** : Comment le nombre de protons $Z$, de neutrons $N$ et d'électrons détermine-t-il l'élément chimique, sa charge nette, sa masse et sa structure électronique ?
  - **Matériel virtuel à modéliser en 3D** : Noyau 3D dynamique (sphères rouges protons + grises neutrons), orbites concentriques $K$ (max 2), $L$ (max 8), $M$ (max 8) avec électrons animés, tableau de caractéristiques en temps réel.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Nombre de protons $Z$ : $1$ à $18$
    - Nombre de neutrons $N$ : $0$ à $22$
    - Nombre d'électrons $n_{e^-}$ : $0$ à $18$
  - **Grandeurs mesurables / observables (Outputs)** :
    - Notation symbolique $^{A}_{Z}X$ (ou ion $^{A}_{Z}X^{q+}$ / $^{A}_{Z}X^{q-}$)
    - Charge du noyau $+Z\,e$, charge des électrons $-n_{e^-}\,e$, charge totale en $\text{C}$
    - Masse approchée de l'atome $m \approx A\cdot m_p$ ($\text{kg}$)
    - Structure électronique (ex. $(K)^2(L)^8(M)^1$ pour $\text{Na}$).
  - **Modèle mathématique & équations exactes** :
    - $A = Z + N$, $e = 1{,}6 \times 10^{-19}\ \text{C}$, $m_p \approx m_n \approx 1{,}67 \times 10^{-27}\ \text{kg}$, $m_e = 9{,}11 \times 10^{-31}\ \text{kg}$.
    - $m_{\text{atome}} \approx A\cdot m_p$ (car $m_e \ll m_p$).
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Isotopes du carbone** : Construire $^{12}_{6}\text{C}$ et $^{14}_{6}\text{C}$ et constater que seul $N$ (donc $A$ et $m$) change.
    2. **Formation d'un ion stable** : Passer de l'atome $\text{Na}$ ($Z=11$, 11 $e^-$) à l'ion $\text{Na}^+$ (10 $e^-$) vérifiant la règle de l'octet $(K)^2(L)^8$.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 19. La géométrie de quelques molécules

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Constitution de la matière
  - **Titre officiel (FR)** : La géométrie de quelques molécules
  - **Titre officiel (AR)** : هندسة بعض الجزيئات
  - **ID unique** : `tc-chim-geometrie-molecules`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Règles du duet et de l'octet ; nombre de liaisons covalentes formées par $\text{H}, \text{C}, \text{N}, \text{O}, \text{Cl}$.
  - Représentation de Lewis (doublets liants et non liants) et isomérie plane (chaîne, position).
  - Géométrie spatiale des molécules (répulsion minimale des doublets — VSEPR / Gillespie) : tétraédrique ($\text{CH}_4$), pyramidale ($\text{NH}_3$), coudée ($\text{H}_2\text{O}$), plane ($\text{C}_2\text{H}_4$), linéaire ($\text{CO}_2, \text{C}_2\text{H}_2$).

- **Cartographie des expériences / TP simulables** :

  #### TP 19.1 — Visualiseur 3D de modèles moléculaires et représentation de Lewis
  - **Hypothèse / Problématique** : Comment la répulsion mutuelle des doublets liants et non liants autour d'un atome central impose-t-elle la forme géométrique 3D et les angles de liaison de la molécule ?
  - **Matériel virtuel à modéliser en 3D** : Modèles moléculaires boules-et-bâtons (rotables à la souris 360°) + nuages translucides pour les doublets non liants, code couleur CPK ($\text{C}$ noir, $\text{H}$ blanc, $\text{O}$ rouge, $\text{N}$ bleu, $\text{Cl}$ vert), rapporteur d'angle 3D entre liaisons.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Molécule sélectionnée : `CH4` | `NH3` | `H2O` | `CO2` | `C2H4` | `C2H2` | `HCl` | `O2` | `N2`
    - Affichage des doublets non liants (toggle ON/OFF)
    - Style de représentation : `Boules et bâtons` | `Compact (van der Waals)` | `Schéma de Lewis 2D`.
  - **Grandeurs mesurables / observables (Outputs)** :
    - Angle(s) de liaison exacts ($109{,}5^\circ$ pour $\text{CH}_4$, $107^\circ$ pour $\text{NH}_3$, $104{,}5^\circ$ pour $\text{H}_2\text{O}$, $180^\circ$ pour $\text{CO}_2$, $120^\circ$ pour $\text{C}_2\text{H}_4$)
    - Nombre de doublets liants / non liants autour de l'atome central
    - Nom officiel de la géométrie (linéaire, coudée, pyramidale, plane, tétraédrique).
  - **Modèle mathématique & équations exactes** :
    - Règle de Gillespie (VSEPR) : configuration $\text{AX}_m\text{E}_n$ où $m$ = nombre de voisins liés et $n$ = nombre de doublets non liants.
    - La répulsion suit l'ordre : $(\text{E}, \text{E}) > (\text{E}, \text{X}) > (\text{X}, \text{X})$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Comparaison $\text{CH}_4$, $\text{NH}_3$, $\text{H}_2\text{O}$** : Observer la diminution progressive de l'angle ($109{,}5^\circ \to 107^\circ \to 104{,}5^\circ$) à mesure que les doublets non liants augmentent ($0 \to 1 \to 2$).
    2. **Double et triple liaisons** : Comparer la géométrie plane de $\text{C}_2\text{H}_4$ ($120^\circ$) et linéaire de $\text{C}_2\text{H}_2$ ($180^\circ$).
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

### 20. La classification périodique des éléments chimiques

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S1`
  - **Unité / Domaine** : Constitution de la matière
  - **Titre officiel (FR)** : La classification périodique des éléments chimiques
  - **Titre officiel (AR)** : الترتيب الدوري للعناصر الكيميائية
  - **ID unique** : `tc-chim-classification-periodique`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - Principe de la classification simplifiée (périodes = nombre de couches électroniques ; groupes/colonnes = nombre d'électrons de valence).
  - Familles chimiques principales : alcalins (1re colonne), alcalino-terreux (2e colonne), halogènes (7e colonne / groupe 17), gaz rares/nobles (8e colonne / groupe 18).
  - Prédiction de la formule des ions monoatomiques et des molécules simples à partir de la position dans le tableau.

- **Cartographie des expériences / TP simulables** :

  #### TP 20.1 — Explorateur interactif du tableau périodique simplifié ($Z = 1$ à $18$)
  - **Hypothèse / Problématique** : Comment la position d'un élément (ligne/période, colonne/groupe) permet-elle de prédire sa structure électronique, sa famille chimique et l'ion monoatomique qu'il forme ?
  - **Matériel virtuel à modéliser en 3D** : Tableau périodique interactif 2D (3 premières lignes, 8 colonnes) couplé à un aperçu 3D miniature de l'atome sélectionné et d'un exemple de réaction de famille (ex. $\text{Na}$ dans l'eau).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Sélection d'un élément ($Z = 1$ à $18$)
    - Filtre de famille : `Alcalins` | `Alcalino-terreux` | `Halogènes` | `Gaz nobles` | `Tous`
  - **Grandeurs mesurables / observables (Outputs)** :
    - Numéro de ligne (période) et de colonne (groupe)
    - Formule électronique $(K)^a(L)^b(M)^c$ et nombre d'électrons externes
    - Ion stable attendu ($\text{Li}^+, \text{Na}^+, \text{Mg}^{2+}, \text{O}^{2-}, \text{F}^-, \text{Cl}^-$) et exemple de composé ionique formé.
  - **Modèle mathématique & équations exactes** :
    - Pour $1 \le Z \le 18$ : remplissage successif des couches $K$ ($2\ e^-$), $L$ ($8\ e^-$), $M$ ($8\ e^-$).
    - Période = indice de la dernière couche occupée ; Colonne (1 à 8) = nombre d'électrons sur la couche externe (exception $\text{He}$ en colonne 8 / gaz nobles).
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Famille des halogènes** : Sélectionner $\text{F}$ et $\text{Cl}$ et constater qu'ils possèdent tous deux 7 électrons externes et forment $\text{F}^-$ et $\text{Cl}^-$.
    2. **Formation du chlorure de sodium** : Associer $\text{Na}$ (colonne 1) et $\text{Cl}$ (colonne 7) pour justifier $\text{NaCl}$.
  - **Mode de représentation recommandé** : `2D-schematique`
  - **Niveau de priorité / faisabilité** : `P2`
  - **Statut de vérification** : `verified`

---

## Partie IV — Chimie — Semestre 2 (S2) : Transformations de la matière (تحولات المادة)

> **Note de calendrier scolaire** : Selon la progression adoptée dans certains établissements marocains (TCS/TCT), les chapitres *La mole* et *Concentration molaire* peuvent être abordés en fin de S1 ou en début de S2. Le découpage S2 ci-dessous respecte l'organisation standard du module *De l'échelle microscopique à l'échelle macroscopique & Transformations chimiques*.

### 21. La mole, unité de quantité de matière

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2` *(positionnement S1/S2 variable selon établissement — `to-verify`)*
  - **Unité / Domaine** : De l'échelle microscopique à l'échelle macroscopique
  - **Titre officiel (FR)** : La mole, unité de quantité de matière
  - **Titre officiel (AR)** : المول، وحدة كمية المادة
  - **ID unique** : `tc-chim-mole-quantite-matiere`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `to-verify`

- **Objectifs pédagogiques & concepts clés** :
  - Définition de la mole et constante d'Avogadro $N_A = 6{,}02 \times 10^{23}\ \text{mol}^{-1}$.
  - Masse molaire atomique et moléculaire $M$ ($\text{g}\cdot\text{mol}^{-1}$).
  - Calcul de la quantité de matière $n$ d'un solide ($n = m/M$), d'un liquide pur ($n = \rho V / M$) et d'un gaz ($n = V/V_m$, équation d'état des gaz parfaits $PV = nRT$).
  - Densité d'un liquide ($d = \rho/\rho_{\text{eau}}$) et d'un gaz par rapport à l'air ($d = M/29$).

- **Cartographie des expériences / TP simulables** :

  #### TP 21.1 — Mesure de quantités de matière (solide, liquide, gaz parfait)
  - **Hypothèse / Problématique** : Comment déterminer expérimentalement la quantité de matière $n$ (en $\text{mol}$) contenue dans un échantillon solide, liquide ou gazeux à partir de sa masse, de son volume, de sa pression et de sa température ?
  - **Matériel virtuel à modéliser en 3D** : Balance électronique de précision ($0{,}01\ \text{g}$), coupelle de pesée avec poudre/solide, éprouvette graduée, seringue graduée avec piston mobile reliée à un manomètre et un thermomètre (enceinte de gaz parfait avec particules animées).
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Mode / État physique : `Solide` | `Liquide pur` | `Gaz parfait`
    - Espèce chimique : `NaCl` ($58{,}5\ \text{g}\cdot\text{mol}^{-1}$), `CuSO4·5H2O` ($249{,}7$), `H2O` ($18{,}0$), `CO2` ($44{,}0$), `O2` ($32{,}0$)
    - Masse $m$ ($\text{g}$) : $0{,}1$ à $100\ \text{g}$ (solide) ou Volume $V$ ($\text{L}$) : $0{,}1$ à $5{,}0\ \text{L}$
    - Température $T$ ($\text{K}$ / $^\circ\text{C}$) : $273$ à $373\ \text{K}$ (gaz)
    - Pression $P$ ($\text{Pa}$ / $\text{bar}$) : $0{,}5 \times 10^5$ à $3{,}0 \times 10^5\ \text{Pa}$ (gaz).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Quantité de matière $n$ ($\text{mol}$)
    - Nombre d'entités $N = n\cdot N_A$
    - Volume molaire $V_m = \dfrac{R\,T}{P}$ ($\text{L}\cdot\text{mol}^{-1}$) et densité par rapport à l'air $d = M/29$ (gaz).
  - **Modèle mathématique & équations exactes** :
    - Général : $n = \dfrac{N}{N_A}$ avec $N_A = 6{,}02 \times 10^{23}\ \text{mol}^{-1}$.
    - Solide : $n = \dfrac{m}{M}$. Liquide pur : $n = \dfrac{\rho\cdot V}{M}$.
    - Gaz parfait : $P\cdot V = n\cdot R\cdot T$ avec $R = 8{,}314\ \text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, $P$ en $\text{Pa}$, $V$ en $\text{m}^3$, $T$ en $\text{K}$ ($V_m \approx 22{,}4\ \text{L}\cdot\text{mol}^{-1}$ aux CNTP, $24{,}0\ \text{L}\cdot\text{mol}^{-1}$ à $20^\circ\text{C}, 1\ \text{atm}$).
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Pesée d'une mole de sel** : Peser $58{,}5\ \text{g}$ de $\text{NaCl}$ et vérifier $n = 1{,}00\ \text{mol}$.
    2. **Vérification de $V_m$ aux CNTP** : Régler $T = 273{,}15\ \text{K}$ ($0^\circ\text{C}$) et $P = 1{,}013 \times 10^5\ \text{Pa}$ et vérifier que $1{,}00\ \text{mol}$ de gaz occupe $22{,}4\ \text{L}$.
  - **Mode de représentation recommandé** : `Hybride` (balance/seringue 3D + calculateur SI)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `to-verify`

---

### 22. La concentration molaire des espèces moléculaires en solution

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2` *(positionnement S1/S2 variable selon établissement — `to-verify`)*
  - **Unité / Domaine** : De l'échelle microscopique à l'échelle macroscopique
  - **Titre officiel (FR)** : La concentration molaire des espèces moléculaires en solution
  - **Titre officiel (AR)** : التركيز المولي للأنواع الجزيئية في محلول
  - **ID unique** : `tc-chim-concentration-molaire`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `to-verify`

- **Objectifs pédagogiques & concepts clés** :
  - Définition de la concentration molaire $C = n/V$ ($\text{mol}\cdot\text{L}^{-1}$) et de la concentration massique $C_m = m/V = C\cdot M$ ($\text{g}\cdot\text{L}^{-1}$).
  - Protocole expérimental de préparation d'une solution par **dissolution**.
  - Protocole expérimental de **dilution** et loi de conservation de la quantité de matière ($C_1 V_1 = C_2 V_2$, facteur de dilution $F = C_1/C_2 = V_2/V_1$).

- **Cartographie des expériences / TP simulables** :

  #### TP 22.1 — Préparation d'une solution aqueuse par dissolution et par dilution
  - **Hypothèse / Problématique** : Comment préparer avec précision une solution fille de concentration $C_2$ et de volume $V_2$ soit par dissolution d'un soluté solide, soit par dilution d'une solution mère de concentration $C_1$ ?
  - **Matériel virtuel à modéliser en 3D** : Balance électronique, spatule, entonnoir, fiole jaugée ($100$, $250$, $500$, $1000\ \text{mL}$) avec trait de jauge visible, pipette jaugée ($5$, $10$, $20\ \text{mL}$) avec propipette, pissette d'eau distillée, échelle colorimétrique dynamique selon $C$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Mode : `Dissolution` | `Dilution`
    - Soluté coloré : `CuSO4 (bleu)` | `KMnO4 (violet)` | `Saccharose (incolore)`
    - Volume final de la fiole jaugée $V_2$ ($\text{L}$) : $0{,}05, 0{,}10, 0{,}25, 0{,}50, 1{,}00\ \text{L}$
    - Masse pesée $m$ ($\text{g}$) : $0{,}1$ à $20\ \text{g}$ (dissolution)
    - Concentration mère $C_1$ ($\text{mol}\cdot\text{L}^{-1}$) : $0{,}05$ à $2{,}0\ \text{mol}\cdot\text{L}^{-1}$ ; Volume prélevé $V_1$ ($\text{mL}$) : $5, 10, 20, 25\ \text{mL}$ (dilution).
  - **Grandeurs mesurables / observables (Outputs)** :
    - Concentration molaire $C$ ($\text{mol}\cdot\text{L}^{-1}$) et concentration massique $C_m$ ($\text{g}\cdot\text{L}^{-1}$)
    - Facteur de dilution $F = V_2 / V_1$
    - Intensité de coloration de la solution (modèle visuel Beer-Lambert simplifié)
    - Vérification de la conservation $n_{\text{mère prélevée}} = n_{\text{fille}}$.
  - **Modèle mathématique & équations exactes** :
    - Dissolution : $C = \dfrac{n}{V} = \dfrac{m}{M\cdot V}$, $C_m = \dfrac{m}{V} = C\cdot M$.
    - Dilution : $C_1\cdot V_1 = C_2\cdot V_2 \implies F = \dfrac{C_1}{C_2} = \dfrac{V_2}{V_1}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Dissolution de $\text{CuSO}_4$ anhydre** ($M = 159{,}6\ \text{g}\cdot\text{mol}^{-1}$) : Peser $4{,}0\ \text{g}$ dans $V = 0{,}25\ \text{L}$ et vérifier $C = 0{,}10\ \text{mol}\cdot\text{L}^{-1}$.
    2. **Dilution d'un facteur 10** : Prélever $V_1 = 10\ \text{mL}$ d'une solution mère de $\text{KMnO}_4$ à $C_1 = 0{,}10\ \text{mol}\cdot\text{L}^{-1}$ dans une fiole de $100\ \text{mL}$ et observer l'éclaircissement correspondant à $C_2 = 0{,}010\ \text{mol}\cdot\text{L}^{-1}$.
  - **Mode de représentation recommandé** : `3D`
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `to-verify`

---

### 23. Modélisation d'une transformation chimique — Bilan de matière

- **Identification exacte** :
  - **Cycle** : Lycée (Enseignement secondaire qualifiant)
  - **Niveau** : Tronc Commun (TCS/TCT)
  - **Semestre** : `S2`
  - **Unité / Domaine** : Transformations de la matière
  - **Titre officiel (FR)** : Modélisation d'une transformation chimique — Bilan de matière
  - **Titre officiel (AR)** : نمذجة التحول الكيميائي — حصيلة المادة
  - **ID unique** : `tc-chim-transformation-bilan-matiere`
  - **Filières** : Commun TCS / TCT
  - **Statut de la fiche** : `verified`

- **Objectifs pédagogiques & concepts clés** :
  - État initial, état intermédiaire et état final d'un système chimique.
  - Écriture et ajustement d'une équation chimique (conservation des éléments et de la charge).
  - Notion d'avancement $x$ ($\text{mol}$), avancement maximal $x_{\max}$, réactif limitant et mélange stœchiométrique.
  - Construction et exploitation d'un tableau d'avancement (bilan de matière à l'état final).

- **Cartographie des expériences / TP simulables** :

  #### TP 23.1 — Tableau d'avancement interactif et détermination du réactif limitant
  - **Hypothèse / Problématique** : Selon les quantités initiales des réactifs introduits, lequel sera entièrement consommé (réactif limitant), quel sera l'avancement maximal $x_{\max}$ et quelle sera la composition finale du système ?
  - **Matériel virtuel à modéliser en 3D** : Erlenmeyer / réacteur transparent avec particules/espèces animées (disparition des réactifs, apparition des produits selon la stœchiométrie), ballon collecteur de gaz si dégagement (ex. $\text{H}_2$ ou $\text{CO}_2$), panneau interactif de tableau d'avancement synchronisé avec le slider $x$.
  - **Paramètres manipulables (Inputs / Sliders)** :
    - Réaction choisie :
      - `Synthèse de l'eau` : $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$
      - `Combustion du méthane` : $\text{CH}_4 + 2\text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}$
      - `Fer + Acide chlorhydrique` : $\text{Fe} + 2\text{H}^+ \to \text{Fe}^{2+} + \text{H}_2\uparrow$
    - Quantité initiale du réactif A : $n_0(A)$ ($\text{mol}$) : $0$ à $5{,}0\ \text{mol}$
    - Quantité initiale du réactif B : $n_0(B)$ ($\text{mol}$) : $0$ à $5{,}0\ \text{mol}$
    - Curseur d'avancement $x$ ($\text{mol}$) : $0$ à $x_{\max}$.
  - **Grandeurs mesurables / observables (Outputs)** :
    - Tableau d'avancement complété dynamiquement ($n(A), n(B), n(C), n(D)$ à $x = 0$, en cours et à $x_{\max}$)
    - Avancement maximal $x_{\max}$ ($\text{mol}$) et identification du réactif limitant (ou mention `Mélange stœchiométrique`)
    - Diagramme en barres (histogramme) de l'évolution des quantités de matière en fonction de $x$
    - Volume de gaz produit $V_{\text{gaz}} = n_{\text{gaz}}\cdot V_m$ ($\text{L}$).
  - **Modèle mathématique & équations exactes** :
    - Pour une réaction générale $aA + bB \to cC + dD$ :
      $$n_A(x) = n_0(A) - a\,x, \quad n_B(x) = n_0(B) - b\,x, \quad n_C(x) = n_0(C) + c\,x, \quad n_D(x) = n_0(D) + d\,x$$
      $$x_{\max} = \min\!\left(\dfrac{n_0(A)}{a},\ \dfrac{n_0(B)}{b}\right)$$
    - Conditions stœchiométriques : $\dfrac{n_0(A)}{a} = \dfrac{n_0(B)}{b}$.
  - **Scénarios d'expérimentation / Exemples concrets** :
    1. **Mélange non stœchiométrique ($\text{CH}_4 + 2\text{O}_2$)** : Introduire $n_0(\text{CH}_4) = 1{,}5\ \text{mol}$ et $n_0(\text{O}_2) = 2{,}0\ \text{mol}$ ; vérifier que $\text{O}_2$ est limitant ($x_{\max} = 1{,}0\ \text{mol}$) et qu'il reste $0{,}5\ \text{mol}$ de $\text{CH}_4$.
    2. **Proportions stœchiométriques** : Introduire $n_0(\text{H}_2) = 2{,}0\ \text{mol}$ et $n_0(\text{O}_2) = 1{,}0\ \text{mol}$ ; observer la disparition totale des deux réactifs et la formation de $2{,}0\ \text{mol}$ de $\text{H}_2\text{O}$.
  - **Mode de représentation recommandé** : `Hybride` (réacteur visuel 3D + tableau d'avancement & histogramme 2D)
  - **Niveau de priorité / faisabilité** : `P1`
  - **Statut de vérification** : `verified`

---

## Tableau récapitulatif compact

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `tc-phys-gravitation-universelle` | La gravitation universelle | S1 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-actions-mecaniques` | Exemples d'actions mécaniques | S1 | 1 | 0 / 1 / 0 | `verified` |
| `tc-phys-mouvement` | Le mouvement | S1 | 2 | 2 / 0 / 0 | `verified` |
| `tc-phys-principe-inertie` | Le principe d'inertie | S1 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-equilibre-deux-forces` | Équilibre d'un corps solide soumis à deux forces | S1 | 2 | 2 / 0 / 0 | `verified` |
| `tc-phys-equilibre-trois-forces` | Équilibre d'un corps solide soumis à trois forces | S1 | 2 | 1 / 1 / 0 | `verified` |
| `tc-phys-equilibre-axe-fixe` | Équilibre d'un solide autour d'un axe fixe | S1 | 2 | 1 / 0 / 1 | `verified` |
| `tc-phys-courant-continu` | Le courant électrique continu | S2 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-tension-electrique` | La tension électrique | S2 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-association-conducteurs-ohmiques` | Association des conducteurs ohmiques | S2 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-dipoles-passifs` | Caractéristiques de quelques dipôles passifs | S2 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-dipole-actif` | Caractéristique d'un dipôle actif | S2 | 1 | 1 / 0 / 0 | `verified` |
| `tc-phys-transistor` | Le transistor | S2 | 1 | 0 / 1 / 0 | `to-verify` |
| `tc-phys-amplificateur-operationnel` | L'amplificateur opérationnel | S2 | 1 | 0 / 1 / 0 | `to-verify` |
| `tc-chim-especes-chimiques` | Les espèces chimiques | S1 | 1 | 0 / 1 / 0 | `verified` |
| `tc-chim-extraction-separation-identification` | Extraction, séparation et identification | S1 | 2 | 2 / 0 / 0 | `verified` |
| `tc-chim-synthese-especes-chimiques` | Synthèse d'espèces chimiques | S1 | 1 | 0 / 1 / 0 | `verified` |
| `tc-chim-modele-atome` | Le modèle de l'atome | S1 | 1 | 1 / 0 / 0 | `verified` |
| `tc-chim-geometrie-molecules` | La géométrie de quelques molécules | S1 | 1 | 1 / 0 / 0 | `verified` |
| `tc-chim-classification-periodique` | La classification périodique des éléments | S1 | 1 | 0 / 1 / 0 | `verified` |
| `tc-chim-mole-quantite-matiere` | La mole, unité de quantité de matière | S2 | 1 | 1 / 0 / 0 | `to-verify` |
| `tc-chim-concentration-molaire` | La concentration molaire en solution | S2 | 1 | 1 / 0 / 0 | `to-verify` |
| `tc-chim-transformation-bilan-matiere` | Modélisation d'une transformation chimique — Bilan de matière | S2 | 1 | 1 / 0 / 0 | `verified` |

---

## Synthèse chiffrée & Points de vérification

- **Nombre total de leçons** : **23** (14 Physique + 9 Chimie)
- **Nombre total de TP simulables** : **28**
  - **Priorité P1** : **20 TP**
  - **Priorité P2** : **7 TP**
  - **Priorité P3** : **1 TP**
- **Statut de vérification des fiches (et des TP associés)** :
  - **`verified`** : **19 leçons** / **24 TP**
  - **`to-verify`** : **4 leçons** / **4 TP**
- **Principaux points à vérifier (`to-verify`)** :
  1. `tc-phys-transistor` et `tc-phys-amplificateur-operationnel` : degré d'approfondissement (commutation vs régime linéaire / montages inverseur, non-inverseur, suiveur) variable entre **TCS** et **TCT** et soumis aux allègements pédagogiques éventuels.
  2. `tc-chim-mole-quantite-matiere` et `tc-chim-concentration-molaire` : parfois placés en fin de **S1** plutôt qu'en début de **S2** selon la répartition semestrielle officielle retenue par l'établissement.
