# Curriculum Officiel Marocain — 2ème Année Baccalauréat (Physique-Chimie / الفيزياء والكيمياء)

> **Cycle** : Lycée Qualifiant (التعليم الثانوي التأهيلي)
> **Niveau** : 2ème Année Baccalauréat (2ème Bac / الثانية بكالوريا)
> **Parcours** : Français (BIOF) / Arabe
> **Filières couvertes** : Sciences Physiques (**PC**), Sciences de la Vie et de la Terre (**SVT**), Sciences Mathématiques (**SM A & B**)
> **Matière** : Physique-Chimie (`الفيزياء والكيمياء`)
> **Convention d'identifiants** : `2bac-phys-<slug>` et `2bac-chim-<slug>`

---

## PARTIE I — PHYSIQUE (الفيزياء)

---

### Unité 1 : Les Ondes (`الموجات`)

#### 1. `2bac-phys-ondes-mecaniques-progressives`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 1 — Les ondes (`الموجات`)
  - **Titre officiel (FR)** : Les ondes mécaniques progressives
  - **Titre officiel (AR)** : الموجات الميكانيكية المتوالية
  - **ID unique** : `2bac-phys-ondes-mecaniques-progressives`
- **Objectifs pédagogiques & concepts clés** :
  - Définir une onde mécanique progressive et distinguer une onde **transversale** (corde, surface de l'eau) d'une onde **longitudinale** (ressort, son).
  - Connaître la propriété de transport d'énergie sans transport de matière.
  - Définir la **célérité** $v = \frac{d}{\Delta t}$ et le **retard temporel** $\tau = \frac{SM}{v}$.
  - Utiliser la relation d'élongation : $y_M(t) = y_S(t - \tau)$ (milieu non dispersif, non amorti).
  - Connaître les facteurs influençant la célérité (tension $T$ et masse linéique $\mu$ d'une corde : $v = \sqrt{T/\mu}$).

##### Cartographie des expériences / TP simulables

**TP 1.1 — Propagation d'un ébranlement le long d'une corde et mesure de la célérité**
- **Hypothèse / Problématique** : Comment la tension $T$ et la masse linéique $\mu$ d'une corde influencent-elles la célérité $v$ d'un ébranlement transversal ? Quel est le lien entre $y_M(t)$ et $y_S(t)$ ?
- **Matériel virtuel à modéliser en 3D** : Corde tendue horizontalement (maillage déformable 1D/cylindrique), poulie de renvoi, masses marquées, potence/support fixe, chronomètre numérique, deux capteurs optiques $M_1$ et $M_2$ avec marqueurs visuels, règle graduée le long de la corde.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension de la corde $T$ (`N`) : `1.0` à `50.0` (par défaut `10.0 N`)
  - Masse linéique $\mu$ (`kg·m⁻¹`) : `0.005` à `0.100` (par défaut `0.020 kg·m⁻¹`)
  - Amplitude de l'ébranlement $A$ (`m`) : `0.02` à `0.15` (par défaut `0.08 m`)
  - Largeur temporelle de l'impulsion $\Delta t_0$ (`s`) : `0.05` à `0.30` (par défaut `0.10 s`)
  - Position du capteur $x_M$ (`m`) : `0.5` à `4.5` (par défaut `2.0 m`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Célérité $v$ (`m·s⁻¹`)
  - Retard temporel $\tau = \frac{x_M}{v}$ (`s`)
  - Graphiques synchronisés $y_S(t)$ et $y_M(t)$ superposés (décalage de $\tau$)
  - Animation 3D de l'impulsion gaussienne + flèche de propagation et vecteur déplacement d'un point de la corde (perpendiculaire à la propagation).
- **Modèle mathématique & équations exactes (SI)** :
  - Équation de d'Alembert (1D, sans amortissement) : $\frac{\partial^2 y}{\partial x^2} - \frac{1}{v^2}\frac{\partial^2 y}{\partial t^2} = 0$
  - Célérité sur corde tendue : $v = \sqrt{\frac{T}{\mu}}$ (en $\text{m}\cdot\text{s}^{-1}$, avec $T$ en $\text{N}$ et $\mu$ en $\text{kg}\cdot\text{m}^{-1}$)
  - Solution progressive vers $+x$ : $y(x,t) = y_S\!\left(t - \frac{x}{v}\right)$ avec impulsion gaussienne $y_S(t) = A \exp\!\left(-\frac{(t - t_0)^2}{2\sigma^2}\right)$
  - Hypothèses : corde parfaitement souple, inextensible, homogène, sans amortissement ni réflexion à l'extrémité (extrémité absorbante virtuelle).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Doubler la tension $T$ (de $10\text{ N}$ à $20\text{ N}$) et vérifier que $v$ est multipliée par $\sqrt{2}$.
  2. Mesurer le retard $\tau$ entre $S$ et $M$ ($d = 2{,}0\text{ m}$) à partir du graphe $y(t)$ et retrouver $v = d/\tau$.
- **Mode de représentation recommandé** : `Hybride` (animation 3D de la corde + graphe 2D $y_S(t), y_M(t)$)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 1.2 — Onde sonore longitudinale et mesure du retard temporel**
- **Hypothèse / Problématique** : Quelle est la célérité du son dans différents milieux (air, eau, métal) et comment la déterminer par mesure du retard temporel entre deux microphones ?
- **Matériel virtuel à modéliser en 3D** : Haut-parleur (membrane animée), deux microphones $M_1$ et $M_2$ sur rail gradué, oscilloscope bicourbe virtuel (voies $Y_1, Y_2$), sélecteur de milieu (air, eau, acier).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Distance $d = M_1 M_2$ (`m`) : `0.10` à `2.00`
  - Milieu de propagation : Air ($340\text{ m}\cdot\text{s}^{-1}$), Eau ($1500\text{ m}\cdot\text{s}^{-1}$), Acier ($5000\text{ m}\cdot\text{s}^{-1}$)
  - Température de l'air $\theta$ (`°C`) : `0` à `40`
  - Sensibilité horizontale oscilloscope $S_h$ (`ms·div⁻¹`) : `0.2` à `5.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Retard $\tau$ mesuré sur l'oscilloscope (`ms`)
  - Célérité calculée $v = d/\tau$ (`m·s⁻¹`)
  - Visualisation 3D des zones de compression/dilatation des couches d'air.
- **Modèle mathématique & équations exactes (SI)** :
  - Relation retard-célérité : $\tau = \frac{d}{v}$
  - Célérité du son dans l'air (gaz parfait) : $v_{\text{air}}(T_K) = \sqrt{\frac{\gamma R T_K}{M}}$ ($\gamma \approx 1{,}4$, $R = 8{,}314\text{ J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, $M \approx 29\times 10^{-3}\text{ kg}\cdot\text{mol}^{-1}$, $T_K = \theta + 273{,}15\text{ K}$)
  - Hypothèses : propagation rectiligne uniforme, milieu homogène et isotrope, absence d'écho.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Relever $\tau$ pour $d = 0{,}68\text{ m}$ dans l'air à $20\text{ °C}$ et vérifier $v \approx 343\text{ m}\cdot\text{s}^{-1}$.
  2. Tracer $d = f(\tau)$ pour plusieurs positions de $M_2$ et extraire la pente $v$.
- **Mode de représentation recommandé** : `Hybride` (banc 3D + oscilloscope 2D)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 2. `2bac-phys-ondes-mecaniques-periodiques`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 1 — Les ondes (`الموجات`)
  - **Titre officiel (FR)** : Les ondes mécaniques progressives périodiques
  - **Titre officiel (AR)** : الموجات الميكانيكية المتوالية الدورية
  - **ID unique** : `2bac-phys-ondes-mecaniques-periodiques`
- **Objectifs pédagogiques & concepts clés** :
  - Définir la **double périodicité** : période temporelle $T$ (fréquence $N = 1/T$) et période spatiale (longueur d'onde $\lambda$).
  - Maîtriser la relation fondamentale $\lambda = v \cdot T = \frac{v}{N}$.
  - Comparer l'état vibratoire de deux points : en phase ($d = k\lambda$) ou en opposition de phase ($d = (2k+1)\lambda/2$).
  - Étudier le phénomène de **diffraction** d'une onde mécanique (condition $a \le \lambda$) et la **dispersion** d'un milieu (cas de l'eau).
  - Exploiter la stroboscopie (immobilité apparente si $N = k N_e$).

##### Cartographie des expériences / TP simulables

**TP 2.1 — Cuve à ondes : diffraction, longueur d'onde et dispersion**
- **Hypothèse / Problématique** : Quelles conditions géométriques permettent d'observer la diffraction d'une onde rectiligne à la surface de l'eau ? La célérité dépend-elle de la fréquence ?
- **Matériel virtuel à modéliser en 3D** : Cuve à ondes (bac vitré transparent avec eau animée par shader/heightfield), vibreur à lame rectiligne, obstacle à fente réglable de largeur $a$, lampe stroboscopique virtuelle (fréquence réglable $N_e$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Fréquence du vibreur $N$ (`Hz`) : `5.0` à `50.0`
  - Largeur de la fente $a$ (`m`) : `0.005` à `0.100`
  - Profondeur d'eau $h$ (`m`) : `0.005` à `0.050`
  - Fréquence du stroboscope $N_e$ (`Hz`) : `5.0` à `50.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Longueur d'onde $\lambda$ (`m`) et célérité $v = \lambda N$ (`m·s⁻¹`)
  - Rapport $a/\lambda$ et observation visuelle du front d'onde diffracté (circulaire si $a \le \lambda$, quasi rectiligne avec bords incurvés si $a \gg \lambda$)
  - Mouvement apparent (immobile, ralenti direct ou rétrograde) selon $N - k N_e$.
- **Modèle mathématique & équations exactes (SI)** :
  - $\lambda = v \cdot T = \frac{v}{N}$
  - Relation de dispersion (ondes de gravité en eau peu profonde avec effet capillaire simplifié) : $v(N) = \sqrt{\frac{g}{k}\tanh(kh) + \frac{\gamma_{\text{eau}} k}{\rho}}$ avec $k = \frac{2\pi}{\lambda}$
  - Condition de diffraction marquée : $a \le \lambda$ (conservation de $N$, $\lambda$ et $v$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Fixer $\lambda = 0{,}020\text{ m}$ et faire varier $a$ de $0{,}080\text{ m}$ à $0{,}010\text{ m}$ pour déclencher la diffraction circulaire.
  2. Régler $N = 20\text{ Hz}$ et faire varier $N_e$ autour de $20\text{ Hz}$ (ex : $19\text{ Hz}$ et $21\text{ Hz}$) pour illustrer le ralenti apparent.
- **Mode de représentation recommandé** : `3D` (vue dessus + perspective de la cuve à ondes)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 2.2 — Corde de Melde : double périodicité et état vibratoire de deux points**
- **Hypothèse / Problématique** : Comment relier graphiquement les courbes temporelle $y(t)$ et spatiale $y(x)$ et vérifier si deux points $M_1$ et $M_2$ vibrent en phase ou en opposition de phase ?
- **Matériel virtuel à modéliser en 3D** : Corde vibrante excitée sinusoïdalement par un vibreur, règle graduée, curseurs mobiles $M_1$ et $M_2$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Fréquence $N$ (`Hz`) : `10.0` à `100.0`
  - Célérité $v$ (`m·s⁻¹`) : `2.0` à `20.0`
  - Amplitude $Y_m$ (`m`) : `0.005` à `0.030`
  - Positions $x_1, x_2$ (`m`) : `0.0` à `2.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Longueur d'onde $\lambda$ (`m`), déphasage $\Delta \varphi = \frac{2\pi |x_2 - x_1|}{\lambda}$ (`rad`)
  - État : « En phase » / « En opposition de phase » / « Intermédiaire »
  - Double courbe synchronisée : $y(x, t_0)$ et $y_{M_1}(t), y_{M_2}(t)$.
- **Modèle mathématique & équations exactes (SI)** :
  - $y(x,t) = Y_m \sin\!\left(\frac{2\pi}{T} t - \frac{2\pi}{\lambda} x + \varphi_0\right)$
  - Retard $\tau = \frac{|x_2 - x_1|}{v}$ et déphasage $\Delta \varphi = \frac{2\pi d}{\lambda}$.
  - Hypothèse : propagation sans amortissement ni onde réfléchie.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Placer $M_2$ à $d = \lambda$ puis $d = \frac{3\lambda}{2}$ de $M_1$ et observer la concordance / opposition des sinusoïdes.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 3. `2bac-phys-propagation-onde-lumineuse`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 1 — Les ondes (`الموجات`)
  - **Titre officiel (FR)** : Propagation d'une onde lumineuse
  - **Titre officiel (AR)** : انتشار موجة ضوئية
  - **ID unique** : `2bac-phys-propagation-onde-lumineuse`
- **Objectifs pédagogiques & concepts clés** :
  - Interpréter la diffraction de la lumière comme preuve de son caractère ondulatoire.
  - Connaître et appliquer la relation d'écart angulaire $\theta = \frac{\lambda}{a}$ et $L = \frac{2\lambda D}{a}$.
  - Définir l'indice de réfraction $n = \frac{c}{v} = \frac{\lambda_0}{\lambda}$ et la conservation de la fréquence $\nu$.
  - Expliquer la **dispersion** de la lumière blanche par un prisme (relations de Descartes + loi de Cauchy).

##### Cartographie des expériences / TP simulables

**TP 3.1 — Diffraction d'un faisceau laser par une fente verticale**
- **Hypothèse / Problématique** : Quelle est la loi reliant la largeur de la tache centrale de diffraction $L$ à la longueur d'onde $\lambda$, la largeur de la fente $a$ et la distance fente-écran $D$ ?
- **Matériel virtuel à modéliser en 3D** : Banc optique, source laser monochromatique (faisceau rouge/vert/bleu), porte-fente avec diaphragme vertical réglable, écran blanc gradué en mm.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Longueur d'onde $\lambda$ (`nm`, converti en `m`) : `400` à `750` nm
  - Largeur de la fente $a$ (`μm`, converti en `m`) : `20` à `500` μm
  - Distance fente-écran $D$ (`m`) : `0.50` à `3.00` m
- **Grandeurs mesurables / observables (Outputs)** :
  - Écart angulaire $\theta$ (`rad` et `mrad`)
  - Largeur de la tache centrale $L$ (`m` et `cm`)
  - Profil d'intensité lumineuse $I(x) = I_0\,\text{sinc}^2\!\left(\frac{\pi a x}{\lambda D}\right)$ + figure de diffraction réaliste sur l'écran.
- **Modèle mathématique & équations exactes (SI)** :
  - $\theta = \frac{\lambda}{a}$ (en $\text{rad}$, approximation des petits angles $\tan\theta \approx \theta$)
  - $L = 2D\tan\theta \approx \frac{2\lambda D}{a}$ (en $\text{m}$)
  - Hypothèse : diffraction de Fraunhofer ($D \gg a$), incidence normale, lumière monochromatique.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tracer $\theta = f(1/a)$ pour un laser rouge ($\lambda = 632{,}8\text{ nm}$) et déterminer $\lambda$ par régression linéaire.
  2. Déterminer le diamètre d'un cheveu inconnu à partir de la mesure de $L$.
- **Mode de représentation recommandé** : `Hybride` (banc optique 3D + courbe $I(x)$ et graphe $\theta(1/a)$)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 3.2 — Dispersion de la lumière par un prisme en verre**
- **Hypothèse / Problématique** : Pourquoi un prisme décompose-t-il la lumière blanche en un spectre continu ? Comment varie l'angle de déviation $D$ selon la longueur d'onde $\lambda$ ?
- **Matériel virtuel à modéliser en 3D** : Source de lumière blanche ou laser monochromatique, prisme triangulaire en verre (angle au sommet $A$), écran d'observation, rapporteur d'angle virtuel.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Angle au sommet du prisme $A$ (`°`) : `30` à `70`
  - Angle d'incidence $i$ (`°`) : `20` à `80`
  - Mode lumineux : Monochromatique ($\lambda$ réglable `400–750 nm`) ou Lumière blanche
  - Constantes de Cauchy du verre ($a_{\text{Cauchy}}$, $b_{\text{Cauchy}}$) : préréglages Crown / Flint
- **Grandeurs mesurables / observables (Outputs)** :
  - Angles $r$, $r'$, $i'$ et déviation totale $D = i + i' - A$ (`°`)
  - Indice de réfraction $n(\lambda)$ et célérité $v = c/n$ (`m·s⁻¹`)
  - Spectre étalé sur l'écran (le violet est plus dévié que le rouge).
- **Modèle mathématique & équations exactes (SI)** :
  - Relations du prisme : $\sin i = n \sin r$, $\sin i' = n \sin r'$, $A = r + r'$, $D = i + i' - A$
  - Loi de Cauchy : $n(\lambda) = A_C + \frac{B_C}{\lambda^2}$ (ex. verre Flint : $A_C \approx 1{,}62$, $B_C \approx 1{,}0\times 10^{-14}\text{ m}^2$)
  - $n = \frac{c}{v} = \frac{\lambda_0}{\lambda}$ avec $c = 3{,}00\times 10^8\text{ m}\cdot\text{s}^{-1}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer la déviation $D$ d'un rayon rouge ($650\text{ nm}$) et d'un rayon violet ($420\text{ nm}$) pour $i = 45^\circ$ et $A = 60^\circ$.
  2. Vérifier l'existence d'un angle de déviation minimale $D_m$ lorsque $i = i'$.
- **Mode de représentation recommandé** : `Hybride` (scène 3D transparente avec rayons colorés + tableau des angles)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### Unité 2 : Les Transformations Nucléaires (`التحولات النووية`)

#### 4. `2bac-phys-decroissance-radioactive`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 2 — Les transformations nucléaires (`التحولات النووية`)
  - **Titre officiel (FR)** : Décroissance radioactive
  - **Titre officiel (AR)** : التناقص الإشعاعي
  - **ID unique** : `2bac-phys-decroissance-radioactive`
- **Objectifs pédagogiques & concepts clés** :
  - Lire le diagramme $(N, Z)$ de Segré (vallée de stabilité) et identifier les domaines $\alpha$, $\beta^-$, $\beta^+$.
  - Écrire les équations de désintégration en appliquant les lois de conservation de Soddy ($A$ et $Z$).
  - Maîtriser la loi de décroissance radioactive $N(t) = N_0 e^{-\lambda t}$ et l'activité $a(t) = a_0 e^{-\lambda t} = \lambda N(t)$.
  - Définir la constante de temps $\tau = 1/\lambda$ et la demi-vie $t_{1/2} = \frac{\ln 2}{\lambda}$.
  - Appliquer la datation au carbone 14 ($^{14}\text{C}$).

##### Cartographie des expériences / TP simulables

**TP 4.1 — Simulation stochastique de la décroissance radioactive et loi exponentielle**
- **Hypothèse / Problématique** : Comment un phénomène aléatoire au niveau microscopique engendre-t-il une loi exponentielle déterministe à l'échelle macroscopique ?
- **Matériel virtuel à modéliser en 3D** : Boîte de comptage 3D contenant une grille de noyaux (sphères colorées : bleues = non désintégrées, grises = désintégrées avec flash d'émission $\alpha/\beta$), compteur Geiger-Müller virtuel avec clic audio optionnel.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Isotope choisi : $^{14}\text{C}$ ($t_{1/2}=5730\text{ ans}$), $^{131}\text{I}$ ($8{,}02\text{ j}$), $^{210}\text{Po}$ ($138\text{ j}$), $^{60}\text{Co}$ ($5{,}27\text{ ans}$), ou $\lambda$ libre
  - Nombre initial de noyaux $N_0$ : `100` à `2000`
  - Vitesse de simulation (facteur d'accélération temporelle)
- **Grandeurs mesurables / observables (Outputs)** :
  - Nombre de noyaux restants $N(t)$, activité $a(t)$ (`Bq`)
  - Courbe $N(t)$ simulée superposée à la courbe théorique $N_0 e^{-\lambda t}$
  - Lecture graphique de $\tau$ (tangente à $t=0$) et $t_{1/2}$ (ordonnée $N_0/2$).
- **Modèle mathématique & équations exactes (SI)** :
  - Équation différentielle : $\frac{dN}{dt} = -\lambda N(t)$
  - Solution analytique : $N(t) = N_0 e^{-\lambda t}$ ; $a(t) = -\frac{dN}{dt} = \lambda N(t) = a_0 e^{-\lambda t}$ (`Bq` = $\text{s}^{-1}$)
  - Constantes caractéristiques : $\tau = \frac{1}{\lambda}$ (`s`), $t_{1/2} = \frac{\ln 2}{\lambda} = \tau \ln 2$ (`s`)
  - Probabilité de désintégration sur un pas $\Delta t$ : $p = 1 - e^{-\lambda \Delta t}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer le bruit statistique pour $N_0 = 100$ vs $N_0 = 2000$ noyaux.
  2. Datation d'un échantillon de bois ancien : mesurer $a/a_0 = 0{,}25$ et retrouver $t = 2 t_{1/2} \approx 11460\text{ ans}$.
- **Mode de représentation recommandé** : `Hybride` (grille 3D de noyaux + courbe $N(t)$ et $\ln(N/N_0)$)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 4.2 — Diagramme de Segré $(N, Z)$ et lois de Soddy**
- **Hypothèse / Problématique** : Quel type de radioactivité subit un noyau instable selon sa position par rapport à la vallée de stabilité ?
- **Matériel virtuel à modéliser en 3D** : Carte interactive 2D/3D $(N, Z)$ avec vallée de stabilité, visualisation de la désintégration du noyau parent vers le noyau fils avec particule émise ($\alpha$, $e^-$, $e^+$, $\gamma$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Sélection du noyau père ($Z, A$) dans une bibliothèque d'isotopes usuels ($^{238}\text{U}$, $^{226}\text{Ra}$, $^{14}\text{C}$, $^{13}\text{N}$, $^{60}\text{Co}$, etc.)
- **Grandeurs mesurables / observables (Outputs)** :
  - Équation nucléaire équilibrée
  - Vecteur de déplacement sur le diagramme $(N, Z)$ : $\alpha (-2,-2)$, $\beta^- (-1,+1)$, $\beta^+ (+1,-1)$.
- **Modèle mathématique & équations exactes (SI)** :
  - Lois de conservation de Soddy : $A_1 = A_2 + A_3$ et $Z_1 = Z_2 + Z_3$
  - $\alpha$ : $^A_Z X \to ^{A-4}_{Z-2} Y + ^4_2\text{He}$
  - $\beta^-$ : $^A_Z X \to ^A_{Z+1} Y + ^0_{-1}e + \bar{\nu}$
  - $\beta^+$ : $^A_Z X \to ^A_{Z-1} Y + ^0_{+1}e + \nu$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Identifier les premières désintégrations successives de la famille de l'uranium $^{238}\text{U}$.
- **Mode de représentation recommandé** : `2D-schematique`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

#### 5. `2bac-phys-noyaux-masse-energie`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 2 — Les transformations nucléaires (`التحولات النووية`)
  - **Titre officiel (FR)** : Noyaux, masse et énergie
  - **Titre officiel (AR)** : النوى والكتلة والطاقة
  - **ID unique** : `2bac-phys-noyaux-masse-energie`
- **Objectifs pédagogiques & concepts clés** :
  - Maîtriser les unités nucléaires : $1\text{ u} = 1{,}66054\times 10^{-27}\text{ kg} \leftrightarrow 931{,}5\text{ MeV}/c^2$, $1\text{ eV} = 1{,}6\times 10^{-19}\text{ J}$.
  - Calculer le défaut de masse $\Delta m$, l'énergie de liaison $E_\ell$ et l'énergie de liaison par nucléon $E_\ell/A$.
  - Exploiter la **courbe d'Aston** ($-E_\ell/A$ en fonction de $A$) pour expliquer la **fission** et la **fusion**.
  - Établir le bilan énergétique d'une réaction nucléaire : $\Delta E = (m_{\text{produits}} - m_{\text{réactifs}})c^2 = E_{\ell,\text{réactifs}} - E_{\ell,\text{produits}}$.

##### Cartographie des expériences / TP simulables

**TP 5.1 — Bilan de masse et énergie de liaison sur la courbe d'Aston**
- **Hypothèse / Problématique** : Pourquoi la fission de l'uranium 235 et la fusion de l'hydrogène (D + T) libèrent-elles d'importantes quantités d'énergie ?
- **Matériel virtuel à modéliser en 3D** : Balance de masse virtuelle de haute précision (en `u`), vue schématique 3D du noyau (protons rouges + neutrons gris) avec éclatement/fusion animés, courbe d'Aston interactive.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de réaction : Fission ($^{235}\text{U} + ^1n$), Fusion ($^2\text{H} + ^3\text{H}$), Désintégration $\alpha$ ($^{226}\text{Ra}$)
  - Nombre de réactions / masse de combustible $m_{\text{comb}}$ (`g` converti en `kg`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Défaut de masse $\Delta m$ (`u` et `kg`)
  - Énergie libérée $|E_{\text{lib}}|$ (`MeV` et `J`) par noyau et pour la masse $m_{\text{comb}}$
  - Diagramme énergétique des états (réactifs → nucléons séparés → produits)
  - Position des noyaux sur la courbe d'Aston.
- **Modèle mathématique & équations exactes (SI)** :
  - $\Delta m = [Z m_p + (A-Z) m_n] - m(^A_Z X)$
  - $E_\ell = \Delta m \cdot c^2$ (`J`, avec $c = 2{,}9979\times 10^8\text{ m}\cdot\text{s}^{-1}$) ; $E_\ell / A$ (`MeV/nucléon`)
  - Bilan : $\Delta E = \Delta m_{\text{réaction}} \cdot c^2 = \left(\sum m_{\text{prod}} - \sum m_{\text{réact}}\right)c^2 = \sum E_{\ell,\text{réact}} - \sum E_{\ell,\text{prod}}$
  - Énergie totale pour un échantillon : $E_{\text{tot}} = \frac{m_{\text{comb}}}{M} N_A \cdot |\Delta E|$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer l'énergie libérée par $1\text{ g}$ de combustible en fusion D-T vs fission $^{235}\text{U}$.
- **Mode de représentation recommandé** : `Hybride` (noyaux 3D + diagramme énergétique & courbe d'Aston 2D)
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### Unité 3 : Électricité (`الكهرباء`)

#### 6. `2bac-phys-dipole-rc`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 3 — Électricité (`الكهرباء`)
  - **Titre officiel (FR)** : Dipôle RC
  - **Titre officiel (AR)** : ثنائي القطب RC
  - **ID unique** : `2bac-phys-dipole-rc`
- **Objectifs pédagogiques & concepts clés** :
  - Connaître la relation $q = C u_C$ et $i = \frac{dq}{dt} = C \frac{du_C}{dt}$ (convention récepteur).
  - Établir l'équation différentielle de la charge et de la décharge d'un condensateur soumis à un échelon de tension $E$.
  - Déterminer la constante de temps $\tau = RC$ (analyse dimensionnelle + méthodes graphiques : tangente à $t=0$ et $0{,}63 E$ / $0{,}37 E$).
  - Calculer l'énergie électrique emmagasinée dans un condensateur : $E_e = \frac{1}{2} C u_C^2$.
  - Associations de condensateurs en série et en parallèle (approfondissement `SM` — `to-verify`).

##### Cartographie des expériences / TP simulables

**TP 6.1 — Réponse d'un dipôle RC à un échelon de tension (Charge et Décharge)**
- **Hypothèse / Problématique** : Comment évoluent la tension $u_C(t)$ et l'intensité $i(t)$ aux bornes d'un condensateur lors de la charge et de la décharge ? Quel rôle jouent $R$ et $C$ dans la durée du régime transitoire ?
- **Matériel virtuel à modéliser en 3D** : Générateur idéal de tension continue $E$, interrupteur à double position $K$ (position 1 = charge, position 2 = décharge), conducteur ohmique $R$, condensateur $C$ (avec plaques illustrant l'accumulation de charges $+q/-q$), oscilloscope/interface d'acquisition.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Force électromotrice $E$ (`V`) : `1.0` à `12.0` (défaut `6.0 V`)
  - Résistance $R$ (`Ω`) : `100` à `10000` (défaut `1000 Ω`)
  - Capacité $C$ (`F`, saisie en `μF`) : `10` à `1000` μF (défaut `100 μF`)
  - Position interrupteur $K$ : `Charge (1)` / `Décharge (2)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Courbes $u_C(t)$, $u_R(t)$, $i(t)$ et $E_e(t)$ en temps réel
  - Constante de temps $\tau = RC$ (`s` / `ms`), régime permanent atteint à $t \approx 5\tau$
  - Tangente à l'origine tracée sur demande et marqueur $0{,}63E$ (charge) / $0{,}37E$ (décharge).
- **Modèle mathématique & équations exactes (SI)** :
  - **Charge** ($u_C(0) = 0$) :
    - Éq. diff. : $RC\frac{du_C}{dt} + u_C = E$
    - Solutions : $u_C(t) = E\left(1 - e^{-t/\tau}\right)$ ; $i(t) = \frac{E}{R} e^{-t/\tau}$ ; $q(t) = CE\left(1 - e^{-t/\tau}\right)$
  - **Décharge** ($u_C(0) = E$) :
    - Éq. diff. : $RC\frac{du_C}{dt} + u_C = 0$
    - Solutions : $u_C(t) = E e^{-t/\tau}$ ; $i(t) = -\frac{E}{R} e^{-t/\tau}$
  - Constante caractéristique : $\tau = RC$ (`s`) ; énergie : $E_e(t) = \frac{1}{2} C u_C^2(t)$ (`J`).
  - Hypothèse : dipôles idéaux, fils de résistance négligeable.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Vérifier que pour $R = 1\text{ k}\Omega$ et $C = 100\text{ }\mu\text{F}$, $\tau = 0{,}10\text{ s}$ et $u_C(\tau) = 0{,}63 E$.
  2. Doubler $R$ et observer que le temps de charge double sans modifier l'énergie finale $E_e = \frac{1}{2}CE^2$.
- **Mode de représentation recommandé** : `Hybride` (maquette circuit 3D + oscilloscope 2D interactif)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 7. `2bac-phys-dipole-rl`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 3 — Électricité (`الكهرباء`)
  - **Titre officiel (FR)** : Dipôle RL
  - **Titre officiel (AR)** : ثنائي القطب RL
  - **ID unique** : `2bac-phys-dipole-rl`
- **Objectifs pédagogiques & concepts clés** :
  - Connaître la tension aux bornes d'une bobine : $u_L = r i + L\frac{di}{dt}$.
  - Établir l'équation différentielle lors de l'**établissement** et de la **rupture** du courant.
  - Déterminer la constante de temps $\tau = \frac{L}{R + r}$ et le courant permanent $I_p = \frac{E}{R + r}$.
  - Identifier $L$ et $r$ expérimentalement.
  - Calculer l'énergie magnétique emmagasinée : $E_m = \frac{1}{2} L i^2$.

##### Cartographie des expériences / TP simulables

**TP 7.1 — Établissement et rupture du courant dans un dipôle RL**
- **Hypothèse / Problématique** : Comment une bobine s'oppose-t-elle aux variations brusques de l'intensité du courant ? Comment déterminer son inductance $L$ et sa résistance interne $r$ ?
- **Matériel virtuel à modéliser en 3D** : Générateur $E$, interrupteur $K$, conducteur ohmique $R$, bobine $(L, r)$ (avec noyau de fer amovible faisant varier $L$), diode de roue libre (pour la rupture), oscilloscope/ampèremètre.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension $E$ (`V`) : `1.0` à `12.0`
  - Résistance additionnelle $R$ (`Ω`) : `10` à `500`
  - Inductance $L$ (`H`) : `0.05` à `2.00`
  - Résistance interne de la bobine $r$ (`Ω`) : `0` à `50`
  - Interrupteur : `Établissement (fermé)` / `Rupture (ouvert)`
- **Grandeurs mesurables / observables (Outputs)** :
  - Courbes $i(t)$, $u_R(t)$, $u_L(t)$ et $E_m(t)$
  - Intensité permanente $I_p = \frac{E}{R+r}$ (`A`), constante de temps $\tau = \frac{L}{R+r}$ (`s`)
  - Tension en régime permanent $u_{L,p} = r I_p$ permettant de déduire $r$.
- **Modèle mathématique & équations exactes (SI)** :
  - **Établissement** ($i(0) = 0$) :
    - Éq. diff. : $L\frac{di}{dt} + (R+r)i = E$
    - Solutions : $i(t) = I_p\left(1 - e^{-t/\tau}\right)$ ; $u_L(t) = E e^{-t/\tau} + r I_p\left(1 - e^{-t/\tau}\right)$
  - **Rupture** (avec diode de roue libre idéale, $i(0) = I_p$) :
    - Éq. diff. : $L\frac{di}{dt} + (R+r)i = 0$
    - Solution : $i(t) = I_p e^{-t/\tau}$
  - Constante de temps : $\tau = \frac{L}{R_{\text{tot}}}$ (`s`) ; énergie magnétique : $E_m = \frac{1}{2} L i^2$ (`J`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Mesurer $I_p$ et $\tau$ sur le graphe $u_R(t) = R i(t)$, puis en déduire $r = \frac{E}{I_p} - R$ et $L = \tau(R+r)$.
  2. Insérer le noyau de fer (doubler $L$) et observer l'allongement du régime transitoire.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 8. `2bac-phys-oscillations-libres-rlc`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 3 — Électricité (`الكهرباء`)
  - **Titre officiel (FR)** : Oscillations libres dans un circuit RLC série
  - **Titre officiel (AR)** : التذبذبات الحرة في دارة RLC متوالية
  - **ID unique** : `2bac-phys-oscillations-libres-rlc`
- **Objectifs pédagogiques & concepts clés** :
  - Distinguer les trois régimes : **périodique** ($R_T = 0$), **pseudo-périodique** (faible amortissement) et **apériodique** (fort amortissement).
  - Établir l'équation différentielle en $u_C(t)$ (ou $q(t)$).
  - Maîtriser la période propre $T_0 = 2\pi\sqrt{LC}$ (formule de Thomson) et l'approximation $T \approx T_0$.
  - Étudier les échanges d'énergie ($E_e$, $E_m$, $E_T = E_e + E_m$) et la dissipation par effet Joule ($\frac{dE_T}{dt} = -R_T i^2$).
  - Entretien des oscillations par un dipôle générateur $u_g = k i$ (avec $k = R_T$).

##### Cartographie des expériences / TP simulables

**TP 8.1 — Régimes d'oscillations libres et bilans énergétiques dans un circuit RLC série**
- **Hypothèse / Problématique** : Quelle est l'influence de la résistance totale $R_T$, de l'inductance $L$ et de la capacité $C$ sur le régime des oscillations libres et la conservation de l'énergie totale ?
- **Matériel virtuel à modéliser en 3D** : Condensateur préalablement chargé à $U_0$, bobine $(L, r)$, résistor variable $R$ (boîte à décades), interrupteur, circuit d'entretien optionnel ($u_g = R_0 i$), oscilloscope bicourbe.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Tension initiale $U_0$ (`V`) : `1.0` à `12.0`
  - Inductance $L$ (`H`) : `0.05` à `1.00`
  - Capacité $C$ (`μF` -> `F`) : `1.0` à `100.0` μF
  - Résistance totale $R_T = R + r$ (`Ω`) : `0` à `500`
  - Entretien actif (On/Off)
- **Grandeurs mesurables / observables (Outputs)** :
  - Régime identifié automatiquement (`Périodique`, `Pseudo-périodique`, `Critique`, `Apériodique`)
  - Période propre $T_0 = 2\pi\sqrt{LC}$ (`s`), pseudo-période $T$ (`s`), résistance critique $R_c = 2\sqrt{L/C}$ (`Ω`)
  - Courbes synchronisées : $u_C(t)$, $i(t)$, $E_e(t)$, $E_m(t)$, $E_T(t)$.
- **Modèle mathématique & équations exactes (SI)** :
  - Éq. diff. : $LC\frac{d^2 u_C}{dt^2} + R_T C\frac{du_C}{dt} + u_C = 0$
  - Posons $\omega_0 = \frac{1}{\sqrt{LC}}$ et $\lambda_{\text{am}} = \frac{R_T}{2L}$ :
    - Si $R_T = 0$ : $u_C(t) = U_0 \cos(\omega_0 t)$, $E_T = \frac{1}{2} C U_0^2 = \text{cte}$
    - Si $0 < R_T < 2\sqrt{L/C}$ : $u_C(t) = U_0 e^{-\lambda_{\text{am}} t}\left(\cos(\omega t) + \frac{\lambda_{\text{am}}}{\omega}\sin(\omega t)\right)$ avec $\omega = \sqrt{\omega_0^2 - \lambda_{\text{am}}^2}$ et $T = \frac{2\pi}{\omega}$
    - Si $R_T = 2\sqrt{L/C}$ (critique) : $u_C(t) = U_0 (1 + \omega_0 t) e^{-\omega_0 t}$
    - Si $R_T > 2\sqrt{L/C}$ (apériodique) : somme de deux exponentielles décroissantes.
  - Dérivée énergétique : $\frac{dE_T}{dt} = -R_T i^2 \le 0$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Passer de $R_T = 0\text{ }\Omega$ à $R_T = 20\text{ }\Omega$ puis $R_T = R_c = 2\sqrt{L/C}$ pour visualiser la transition des régimes.
  2. Activer le dipôle d'entretien réglé à $R_0 = R_T$ et vérifier le maintien sinusoïdal à $T_0$.
- **Mode de représentation recommandé** : `Hybride` (circuit 3D + oscilloscope et jauges d'énergie $E_e / E_m$ 2D)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 9. `2bac-phys-ondes-electromagnetiques`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2` *(placement S1/S2 variable selon les progressions académiques)*
  - **Filières** : `PC & SM` *(hors SVT)*
  - **Unité / Domaine** : Unité 3 — Électricité (`الكهرباء`)
  - **Titre officiel (FR)** : Ondes électromagnétiques — Transmission d'informations
  - **Titre officiel (AR)** : الموجات الكهرمغنطيسية — نقل المعلومات
  - **ID unique** : `2bac-phys-ondes-electromagnetiques`
- **Objectifs pédagogiques & concepts clés** :
  - Connaître la nature d'une onde électromagnétique (propagation à $c$ dans le vide, pas besoin de milieu matériel).
  - Comprendre le principe de transmission d'information (onde porteuse haute fréquence $F_p$, signal modulant basse fréquence $f_s$, antenne émettrice/réceptrice de longueur $L \approx \lambda/2$ ou $\lambda/4$).
  - Justifier la nécessité de la modulation (portée, dimension de l'antenne, non-brouillage).

##### Cartographie des expériences / TP simulables

**TP 9.1 — Émission/réception d'une onde EM et dimensionnement d'antenne**
- **Hypothèse / Problématique** : Pourquoi ne peut-on pas transmettre directement un signal sonore ($f \approx 1\text{ kHz}$) par voie hertzienne ? Quelle est la longueur optimale d'une antenne en fonction de la fréquence porteuse ?
- **Matériel virtuel à modéliser en 3D** : Antenne émettrice et réceptrice, représentation 3D des champs $\vec{E}$ et $\vec{B}$ orthogonaux se propageant vers $+x$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Fréquence du signal / de la porteuse $F$ (`Hz`) : `1000` (BF) à `10⁸` (HF)
- **Grandeurs mesurables / observables (Outputs)** :
  - Longueur d'onde $\lambda = c/F$ (`m`)
  - Longueur d'antenne demi-onde $\lambda/2$ et quart d'onde $\lambda/4$ (`m`)
  - Comparaison visuelle avec une taille humaine/voiture.
- **Modèle mathématique & équations exactes (SI)** :
  - $\lambda = \frac{c}{F}$ avec $c = 3{,}00\times 10^8\text{ m}\cdot\text{s}^{-1}$
  - $L_{\text{antenne}} = \frac{\lambda}{2}$ (ou $\frac{\lambda}{4}$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer $\lambda$ pour un signal audio ($f = 1\text{ kHz} \implies \lambda = 300\text{ km}$) vs FM ($F = 100\text{ MHz} \implies \lambda = 3\text{ m}$).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P3`
- **Statut de vérification** : `to-verify`

---

#### 10. `2bac-phys-modulation-amplitude`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2` *(placement fin S1 / début S2 selon les académies)*
  - **Filières** : `PC & SM` *(hors SVT)*
  - **Unité / Domaine** : Unité 3 — Électricité (`الكهرباء`)
  - **Titre officiel (FR)** : Modulation d'amplitude
  - **Titre officiel (AR)** : تضمين الوسع
  - **ID unique** : `2bac-phys-modulation-amplitude`
- **Objectifs pédagogiques & concepts clés** :
  - Exprimer la tension modulée $u_s(t) = A[1 + m \cos(2\pi f_s t)]\cos(2\pi F_p t)$.
  - Définir le **taux de modulation** $m = \frac{S_m}{U_0} = \frac{U_{\max} - U_{\min}}{U_{\max} + U_{\min}}$.
  - Connaître les conditions d'une bonne modulation : $m < 1$ (absence de surmodulation) et $F_p \gg f_s$ (souvent $F_p \ge 10 f_s$).
  - Comprendre les 3 étages de la **démodulation** (filtre passe-bande LC accordé $F_p = \frac{1}{2\pi\sqrt{LC}}$, détecteur d'enveloppe avec diode + RC tel que $T_p \ll \tau \ll T_s$, filtre passe-haut pour éliminer $U_0$).

##### Cartographie des expériences / TP simulables

**TP 10.1 — Modulation et démodulation d'amplitude (qualité de la modulation)**
- **Hypothèse / Problématique** : Quelles conditions sur le taux de modulation $m$ et la constante de temps $\tau = R_1 C_1$ du détecteur d'enveloppe garantissent une restitution fidèle du signal modulant ?
- **Matériel virtuel à modéliser en 3D** : Multiplieur AD633 schématique, GBF porteuse $p(t)$, GBF modulant $s(t) + U_0$, diode, filtre passe-bas $(R_1, C_1)$, condensateur de liaison $(R_2, C_2)$, oscilloscope bicourbe + mode XY (trapèze).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Fréquence porteuse $F_p$ (`kHz`) : `10` à `200`
  - Fréquence modulante $f_s$ (`Hz`) : `100` à `2000`
  - Amplitude modulante $S_m$ (`V`) : `0.0` à `5.0`
  - Tension de décalage $U_0$ (`V`) : `0.5` à `5.0`
  - Résistance $R_1$ (`kΩ`) : `1` à `100` et capacité $C_1$ (`nF`) : `1` à `100`
- **Grandeurs mesurables / observables (Outputs)** :
  - Taux de modulation $m = S_m / U_0$ et alerte « Surmodulation » si $m > 1$
  - Courbes temporelles : $u_s(t)$ (signal modulé), signal en sortie du détecteur d'enveloppe, signal final démodulé
  - Figure du trapèze en mode XY ($u_s$ en fonction de $s + U_0$) et spectre fréquentiel ($F_p - f_s$, $F_p$, $F_p + f_s$).
- **Modèle mathématique & équations exactes (SI)** :
  - $u_s(t) = k \cdot P_m (U_0 + S_m \cos(2\pi f_s t)) \cos(2\pi F_p t) = A\left[1 + m \cos(2\pi f_s t)\right]\cos(2\pi F_p t)$
  - $m = \frac{S_m}{U_0} = \frac{U_{\max} - U_{\min}}{U_{\max} + U_{\min}}$
  - Condition de bonne modulation : $0 < m < 1$ et $F_p \ge 10 f_s$
  - Condition de bonne démodulation : $T_p \ll R_1 C_1 \ll T_s$ (ou plus précisément $\frac{1}{F_p} \ll R_1 C_1 < \frac{1}{f_s}$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Augmenter $S_m$ au-dessus de $U_0$ ($m = 1{,}4$) et observer la surmodulation et la déformation du signal démodulé.
  2. Régler $R_1 C_1$ trop petit (ondulations HF visibles) puis trop grand (écrêtage / traînage de l'enveloppe).
- **Mode de représentation recommandé** : `2D-schematique` (schéma blocs interactif + oscilloscope XY/temporel)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

### Unité 4 : Mécanique (`الميكانيك`)

#### 11. `2bac-phys-lois-de-newton`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Les lois de Newton
  - **Titre officiel (AR)** : قوانين نيوتن
  - **ID unique** : `2bac-phys-lois-de-newton`
- **Objectifs pédagogiques & concepts clés** :
  - Maîtriser les vecteurs position $\vec{r}$, vitesse $\vec{v}$ et accélération $\vec{a}$ (et repère de Frenet : $a_T = \frac{dv}{dt}$, $a_N = \frac{v^2}{\rho}$).
  - Énoncer et appliquer les trois lois de Newton (principe d'inertie, $\sum \vec{F}_{\text{ext}} = m \vec{a}_G$, actions réciproques).
  - Étudier le mouvement rectiligne d'un solide sur un plan horizontal ou incliné (avec ou sans frottements).

##### Cartographie des expériences / TP simulables

**TP 11.1 — Mouvement d'un solide sur plan incliné avec ou sans frottements**
- **Hypothèse / Problématique** : Quelle est l'accélération $a_G$ d'un solide glissant sur un plan incliné d'angle $\alpha$ ? Comment déterminer le coefficient de frottement $k = \tan\varphi$ ?
- **Matériel virtuel à modéliser en 3D** : Plan incliné orientable (angle $\alpha$), bloc solide parallélépipédique, vecteurs forces 3D ($\vec{P}$, $\vec{R}_N$, $\vec{f}$, $\vec{F}$ de traction optionnelle), chronomètre et deux capteurs optiques.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Angle d'inclinaison $\alpha$ (`°`) : `0` à `60`
  - Masse du solide $m$ (`kg`) : `0.1` à `10.0`
  - Force de frottement $f$ (`N`) : `0.0` à `20.0` (ou mode coefficient $\mu_s/\mu_k$)
  - Vitesse initiale $v_0$ (`m·s⁻¹`) : `-5.0` à `5.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Accélération $a_x$ (`m·s⁻²`), réaction normale $R_N$ (`N`), angle de frottement $\varphi = \arctan(f/R_N)$ (`°`)
  - Équations horaires $x(t)$ et $v_x(t)$ tracées en temps réel.
- **Modèle mathématique & équations exactes (SI)** :
  - Deuxième loi de Newton (référentiel galiléen terrestre) : $\vec{P} + \vec{R}_N + \vec{f} = m \vec{a}_G$
  - Sur axe $(Ox)$ descendant : $a_x = g\sin\alpha - \frac{f}{m}$ (si mouvement descendant) ; sur $(Oy)$ : $R_N = m g \cos\alpha$
  - Cinématique (MRUA) : $v_x(t) = a_x t + v_0$ ; $x(t) = \frac{1}{2} a_x t^2 + v_0 t + x_0$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Sans frottement ($f=0$), vérifier que $a_x = g\sin\alpha$ est indépendante de la masse $m$.
  2. Déterminer la valeur de $f$ à partir de la pente de la courbe $v_x(t)$.
- **Mode de représentation recommandé** : `Hybride` (scène 3D avec vecteurs forces + graphes $x(t), v_x(t)$)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 12. `2bac-phys-chute-verticale`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Chute verticale d'un solide
  - **Titre officiel (AR)** : السقوط الرأسي لجسم صلب
  - **ID unique** : `2bac-phys-chute-verticale`
- **Objectifs pédagogiques & concepts clés** :
  - Étudier la **chute verticale avec frottement fluide** ($\vec{f} = -k v^n \vec{k}$, $n=1$ ou $2$) et la **poussée d'Archimède** $\vec{F}_A = -\rho_f V \vec{g}$.
  - Établir l'équation différentielle $\frac{dv}{dt} = A - B v^n$ et calculer $v_{\text{lim}}$ et $\tau$.
  - Appliquer la **méthode d'Euler** pour la résolution numérique pas à pas.
  - Étudier le cas particulier de la **chute libre** verticale ($a_z = g$).

##### Cartographie des expériences / TP simulables

**TP 12.1 — Chute d'une bille dans un fluide visqueux (et méthode d'Euler)**
- **Hypothèse / Problématique** : Pourquoi la vitesse d'une bille tombant dans un liquide atteint-elle une valeur limite $v_{\text{lim}}$ ? Comment la méthode d'Euler permet-elle d'approximer $v(t)$ ?
- **Matériel virtuel à modéliser en 3D** : Éprouvette graduée transparente remplie de fluide (huile, glycérine, eau, air), bille sphérique tombant verticalement, vecteurs $\vec{P}, \vec{F}_A, \vec{f}$ mis à jour en temps réel.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Masse de la bille $m$ (`kg`) : `0.005` à `0.500`
  - Rayon de la bille $r$ (`m`) : `0.005` à `0.050`
  - Masse volumique du fluide $\rho_f$ (`kg·m⁻³`) : `1.2` (air) à `1260` (glycérine)
  - Coefficient de frottement $k$ (SI) : `0.0` à `2.0`
  - Exposant $n$ : `1` (Stokes / laminaire) ou `2` (turbulent)
  - Pas d'Euler $\Delta t$ (`s`) : `0.01` à `0.20`
- **Grandeurs mesurables / observables (Outputs)** :
  - Courbes $v(t)$ analytique vs $v(t)$ par méthode d'Euler (et accélération $a(t)$)
  - Vitesse limite $v_{\text{lim}}$ (`m·s⁻¹`), constante de temps $\tau$ (`s`), accélération initiale $a_0 = A$ (`m·s⁻²`).
- **Modèle mathématique & équations exactes (SI)** :
  - $\frac{dv}{dt} + \frac{k}{m} v^n = g\left(1 - \frac{\rho_f V}{m}\right) = A$ avec $V = \frac{4}{3}\pi r^3$
  - Pour $n = 1$ : $v(t) = v_{\text{lim}}\left(1 - e^{-t/\tau}\right)$ avec $\tau = \frac{m}{k}$ et $v_{\text{lim}} = A\tau$
  - Pour $n = 2$ : $v_{\text{lim}} = \sqrt{\frac{A m}{k}}$
  - Euler : $a_i = A - B v_i^n$ ; $v_{i+1} = v_i + a_i \Delta t$ ; $z_{i+1} = z_i + v_i \Delta t$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer la chute libre ($k=0, \rho_f=0$) et la chute dans la glycérine ($n=1$).
  2. Diminuer le pas $\Delta t$ d'Euler de $0{,}2\text{ s}$ à $0{,}02\text{ s}$ et vérifier la convergence vers la solution exacte.
- **Mode de représentation recommandé** : `Hybride` (éprouvette 3D + graphe $v(t)$ analytique/Euler)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 13. `2bac-phys-mouvements-plans`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM` *(projectile : tous ; particule chargée dans $\vec{E}$ et $\vec{B}$ : principalement `PC & SM`, allégé/variable en `SVT` — `to-verify`)*
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Mouvements plans (projectile & particule chargée)
  - **Titre officiel (AR)** : الحركات المستوية (القذيفة ودقيقة مشحونة)
  - **ID unique** : `2bac-phys-mouvements-plans`
- **Objectifs pédagogiques & concepts clés** :
  - Établir les équations horaires et l'équation de la trajectoire parabolique d'un **projectile** dans le champ de pesanteur uniforme.
  - Calculer la **flèche** $y_S$ et la **portée** $x_P$.
  - Étudier la déflexion d'une **particule chargée** dans un champ électrique uniforme $\vec{E}$ (trajectoire parabolique) et dans un champ magnétique uniforme $\vec{B}$ (trajectoire circulaire uniforme, force de Lorentz $\vec{F} = q\vec{v}\wedge\vec{B}$).

##### Cartographie des expériences / TP simulables

**TP 13.1 — Tir balistique : trajectoire d'un projectile dans le champ de pesanteur**
- **Hypothèse / Problématique** : Pour quel angle de tir $\alpha$ la portée $x_P$ d'un projectile est-elle maximale ? Comment la hauteur initiale $h_0$ modifie-t-elle la trajectoire ?
- **Matériel virtuel à modéliser en 3D** : Lanceur/canon orientable, balle sphérique avec trace parabolique 3D, repère $(O, x, y)$, vecteurs $\vec{v}_0, \vec{v}(t), \vec{g}$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Vitesse initiale $v_0$ (`m·s⁻¹`) : `2.0` à `30.0`
  - Angle de tir $\alpha$ (`°`) : `0` à `90`
  - Hauteur initiale $h_0$ (`m`) : `0.0` à `10.0`
  - Pesanteur $g$ (`m·s⁻²`) : `1.62` (Lune), `9.81` (Terre), `24.8` (Jupiter)
- **Grandeurs mesurables / observables (Outputs)** :
  - Flèche $y_S$ (`m`), portée $x_P$ (`m`), durée de vol $t_P$ (`s`)
  - Vecteurs vitesse décomposés $v_x(t) = \text{cte}$ et $v_y(t)$.
- **Modèle mathématique & équations exactes (SI)** :
  - $x(t) = (v_0\cos\alpha) t$ ; $y(t) = -\frac{1}{2}gt^2 + (v_0\sin\alpha) t + h_0$
  - Trajectoire : $y(x) = -\frac{g}{2v_0^2\cos^2\alpha} x^2 + (\tan\alpha) x + h_0$
  - Flèche ($v_y=0$) : $y_S = h_0 + \frac{v_0^2\sin^2\alpha}{2g}$
  - Portée (pour $h_0=0$) : $x_P = \frac{v_0^2\sin(2\alpha)}{g}$ (max à $\alpha = 45^\circ$).
  - Hypothèse : frottements de l'air négligés, $\vec{g}$ uniforme.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Vérifier que $\alpha = 30^\circ$ et $\alpha = 60^\circ$ donnent la même portée pour $h_0 = 0$.
  2. Trouver l'angle permettant d'atteindre une cible donnée (ex. panier de basket / mur).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 13.2 — Particule chargée dans un champ magnétique uniforme $\vec{B}$ et électrique $\vec{E}$**
- **Hypothèse / Problématique** : Quelle est la nature du mouvement d'un ion ou d'un électron entrant perpendiculairement dans un champ uniforme $\vec{B}$ (ou $\vec{E}$) ?
- **Matériel virtuel à modéliser en 3D** : Canon à électrons/ions, plaques de condensateur (zone $\vec{E}$), bobines de Helmholtz stylisées (zone $\vec{B}$), écran fluorescent de détection, trace 3D de la particule.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Particule : électron ($e^-$), proton ($p^+$), ion $\text{He}^{2+}$
  - Vitesse initiale $v_0$ (`m·s⁻¹`) : `10⁵` à `10⁷`
  - Champ magnétique $B$ (`T`) : `0.001` à `0.100` (mode $\vec{B}$)
  - Tension accélératrice/déflectrice $U$ (`V`) : `50` à `5000` (mode $\vec{E}$)
- **Grandeurs mesurables / observables (Outputs)** :
  - Rayon de courbure $R = \frac{m v_0}{|q| B}$ (`m`) et période cyclotron $T = \frac{2\pi m}{|q| B}$ (`s`)
  - Déflexion électrique $Y_P$ sur l'écran et angle de déviation $\theta$.
- **Modèle mathématique & équations exactes (SI)** :
  - Dans $\vec{B} \perp \vec{v}_0$ : $\vec{F} = q\vec{v}\wedge\vec{B} \implies a_N = \frac{v_0^2}{R} = \frac{|q|v_0 B}{m} \implies R = \frac{m v_0}{|q| B}$ (MCU)
  - Dans $\vec{E} \perp \vec{v}_0$ (entre plaques de distance $d$, longueur $\ell$) : $y(x) = \frac{q E}{2 m v_0^2} x^2$ avec $E = U/d$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Doubler $B$ et vérifier que le rayon $R$ est divisé par 2.
  2. Séparer deux isotopes (ex. $^{20}\text{Ne}^+$ et $^{22}\text{Ne}^+$) dans un spectrographe de masse.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `to-verify`

---

#### 14. `2bac-phys-satellites-planetes`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC & SM` *(hors SVT)*
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Satellites artificiels et planètes
  - **Titre officiel (AR)** : الأقمار الاصطناعية والكواكب
  - **ID unique** : `2bac-phys-satellites-planetes`
- **Objectifs pédagogiques & concepts clés** :
  - Appliquer la loi de gravitation universelle et les **trois lois de Kepler**.
  - Démontrer que le mouvement circulaire d'un satellite est uniforme : $v = \sqrt{\frac{G M_T}{R_T + h}}$.
  - Vérifier la troisième loi de Kepler : $\frac{T^2}{r^3} = \frac{4\pi^2}{G M_T} = \text{cte}$.
  - Caractériser un **satellite géostationnaire** ($T = T_{\text{sid}} \approx 86164\text{ s}$, plan équatorial, $h \approx 35800\text{ km}$).

##### Cartographie des expériences / TP simulables

**TP 14.1 — Orbite d'un satellite terrestre et 3ème loi de Kepler**
- **Hypothèse / Problématique** : Comment l'altitude $h$ d'un satellite détermine-t-elle sa vitesse orbitale $v$ et sa période de révolution $T$ ? Quelle altitude rend un satellite géostationnaire ?
- **Matériel virtuel à modéliser en 3D** : Globe terrestre en rotation texturé, orbite circulaire/elliptique, modèle low-poly de satellite, vecteurs $\vec{F}, \vec{v}, \vec{a}_N$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Altitude $h$ (`km`, converti en `m`) : `200` à `45000` km (préréglages : ISS `400 km`, GPS `20200 km`, Géostationnaire `35786 km`)
  - Astre attracteur : Terre, Mars, Soleil (système solaire)
- **Grandeurs mesurables / observables (Outputs)** :
  - Rayon orbital $r = R_T + h$ (`m`), vitesse $v$ (`m·s⁻¹`), période $T$ (`s` / `h`)
  - Rapport $T^2 / r^3$ vérifié constant
  - Indicateur « Géostationnaire » (satellite fixe au-dessus d'un point de l'équateur).
- **Modèle mathématique & équations exactes (SI)** :
  - $G = 6{,}67\times 10^{-11}\text{ N}\cdot\text{m}^2\cdot\text{kg}^{-2}$, $M_T = 5{,}97\times 10^{24}\text{ kg}$, $R_T = 6{,}37\times 10^6\text{ m}$
  - $v = \sqrt{\frac{G M_T}{r}}$ ; $T = 2\pi\sqrt{\frac{r^3}{G M_T}}$ ; $\frac{T^2}{r^3} = \frac{4\pi^2}{G M_T}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Ajuster $h$ pour retrouver l'altitude géostationnaire ($h \approx 35800\text{ km}$).
  2. Tracer $T^2 = f(r^3)$ et en déduire la masse de la planète centrale.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 15. `2bac-phys-rotation-solide`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC & SM` *(hors SVT)*
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Mouvement de rotation d'un solide autour d'un axe fixe
  - **Titre officiel (AR)** : حركة دوران جسم صلب حول محور ثابت
  - **ID unique** : `2bac-phys-rotation-solide`
- **Objectifs pédagogiques & concepts clés** :
  - Utiliser l'abscisse angulaire $\theta(t)$, vitesse angulaire $\dot{\theta} = \omega$, accélération angulaire $\ddot{\theta} = \frac{d\omega}{dt}$.
  - Appliquer la **relation fondamentale de la dynamique en rotation (RFD)** : $\sum \mathcal{M}_\Delta(\vec{F}_{\text{ext}}) = J_\Delta \cdot \ddot{\theta}$.
  - Coupler un solide en translation et une poulie de moment d'inertie $J_\Delta$ ($s = r\theta$, $v = r\dot{\theta}$, $a = r\ddot{\theta}$).

##### Cartographie des expériences / TP simulables

**TP 15.1 — Poulie-masse : dynamique de rotation et moment d'inertie $J_\Delta$**
- **Hypothèse / Problématique** : Comment le moment d'inertie $J_\Delta$ d'une poulie modifie-t-il l'accélération d'un solide suspendu qui l'entraîne en rotation ?
- **Matériel virtuel à modéliser en 3D** : Poulie cylindrique/à gorge montée sur axe horizontal fixe $\Delta$, fil inextensible enroulé, masse marquée $m$, couple de frottement $\mathcal{M}_f$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Masse suspendue $m$ (`kg`) : `0.05` à `2.00`
  - Rayon de la poulie $r$ (`m`) : `0.02` à `0.20`
  - Moment d'inertie $J_\Delta$ (`kg·m²`) : `0.0005` à `0.0500`
  - Couple de frottement $\mathcal{M}_f$ (`N·m`) : `0.0` à `0.5`
- **Grandeurs mesurables / observables (Outputs)** :
  - Accélération angulaire $\ddot{\theta}$ (`rad·s⁻²`), accélération linéaire $a = r\ddot{\theta}$ (`m·s⁻²`), tension du fil $T$ (`N`)
  - Courbes $\theta(t)$ et $\dot{\theta}(t)$.
- **Modèle mathématique & équations exactes (SI)** :
  - Translation de $m$ : $mg - T = ma$
  - Rotation de la poulie : $Tr - \mathcal{M}_f = J_\Delta \ddot{\theta}$ avec $a = r\ddot{\theta}$
  - Résolution : $\ddot{\theta} = \frac{mgr - \mathcal{M}_f}{J_\Delta + mr^2}$ ; $T = m(g - r\ddot{\theta})$
  - Cinématique (MCUA) : $\dot{\theta}(t) = \ddot{\theta} t + \dot{\theta}_0$ ; $\theta(t) = \frac{1}{2}\ddot{\theta} t^2 + \dot{\theta}_0 t + \theta_0$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer le cas d'une poulie idéale ($J_\Delta = 0 \implies a = g$) et d'une poulie réelle ($a < g$).
  2. Déterminer $J_\Delta$ à partir de la pente de la droite $\ddot{\theta}(t)$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

#### 16. `2bac-phys-systemes-oscillants`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM` *(pendule élastique : tous ; pendule de torsion, pesant et simple : `PC & SM` — `to-verify` pour le niveau d'exigence en SVT)*
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Systèmes mécaniques oscillants
  - **Titre officiel (AR)** : المجموعات الميكانيكية المتذبذبة
  - **ID unique** : `2bac-phys-systemes-oscillants`
- **Objectifs pédagogiques & concepts clés** :
  - Établir l'équation différentielle du mouvement pour : le **pendule élastique** (horizontal/vertical/incliné), le **pendule de torsion**, le **pendule pesant** et le **pendule simple** (petites oscillations $\sin\theta \approx \theta$).
  - Maîtriser les expressions des périodes propres $T_0$.
  - Reconnaître la résonance mécanique et son amortissement.

##### Cartographie des expériences / TP simulables

**TP 16.1 — Pendule élastique horizontal : isochronisme et influence de $m$ et $k$**
- **Hypothèse / Problématique** : La période propre $T_0$ d'un système solide-ressort dépend-elle de l'amplitude $X_m$, de la masse $m$ ou de la raideur $k$ ?
- **Matériel virtuel à modéliser en 3D** : Banc à coussin d'air horizontal, ressort hélicoïdal déformable en 3D, chariot de masse $m$, chronomètre, amortisseur visqueux virtuel optionnel ($h$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Masse $m$ (`kg`) : `0.05` à `2.00`
  - Raideur $k$ (`N·m⁻¹`) : `5.0` à `100.0`
  - Amplitude initiale $X_m$ (`m`) : `0.02` à `0.20`
  - Coefficient de frottement visqueux $h$ (`N·s·m⁻¹`) : `0.0` à `2.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Période propre $T_0 = 2\pi\sqrt{m/k}$ (`s`)
  - Courbes $x(t)$, $v_x(t)$, $a_x(t)$ et portrait de phase $(x, v_x)$.
- **Modèle mathématique & équations exactes (SI)** :
  - Éq. diff. (sans frottement) : $\ddot{x} + \frac{k}{m} x = 0 \implies x(t) = X_m \cos\!\left(\frac{2\pi}{T_0} t + \varphi\right)$
  - Avec frottement fluide $-h\dot{x}$ : $m\ddot{x} + h\dot{x} + kx = 0$
  - Période propre : $T_0 = 2\pi\sqrt{\frac{m}{k}}$ (`s`).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Doubler $X_m$ et vérifier l'invariance de $T_0$ (isochronisme).
  2. Tracer $T_0^2 = f(m)$ et déterminer la raideur $k$ du ressort.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 16.2 — Pendule simple, pendule pesant et pendule de torsion**
- **Hypothèse / Problématique** : Quelles sont les périodes propres des pendules angulaires aux petites oscillations ? Quand l'approximation $\sin\theta \approx \theta$ cesse-t-elle d'être valable ?
- **Matériel virtuel à modéliser en 3D** : Sélecteur de pendule (simple, pesant, torsion), tige/fil/barre animée en 3D, rapporteur d'angle.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de pendule : `Simple` / `Pesant` / `Torsion`
  - Longueur $\ell$ (`m`) : `0.2` à `2.0` (simple), ou $J_\Delta$ / $d$ (pesant), ou $C$ / $J_\Delta$ (torsion)
  - Angle initial $\theta_m$ (`°`) : `5` à `90`
- **Grandeurs mesurables / observables (Outputs)** :
  - Période théorique aux petits angles $T_0$ vs période réelle numérique $T$ (`s`)
  - Écart relatif $\frac{T - T_0}{T_0}$ (%).
- **Modèle mathématique & équations exactes (SI)** :
  - Pendule simple : $\ddot{\theta} + \frac{g}{\ell}\sin\theta = 0$ ; petits angles : $T_0 = 2\pi\sqrt{\frac{\ell}{g}}$
  - Pendule pesant : $\ddot{\theta} + \frac{mgd}{J_\Delta}\sin\theta = 0$ ; petits angles : $T_0 = 2\pi\sqrt{\frac{J_\Delta}{mgd}}$
  - Pendule de torsion : $\ddot{\theta} + \frac{C}{J_\Delta}\theta = 0$ ; $T_0 = 2\pi\sqrt{\frac{J_\Delta}{C}}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer $T$ et $T_0$ pour $\theta_m = 10^\circ$ (accord $<0{,}2\%$) puis $\theta_m = 60^\circ$ (écart $\approx 7{,}3\%$).
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

#### 17. `2bac-phys-aspects-energetiques-oscillations`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM` *(élastique : tous ; torsion/pesant : `PC & SM`)*
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : Aspects énergétiques des oscillations mécaniques
  - **Titre officiel (AR)** : المظاهر الطاقية للتذبذبات الميكانيكية
  - **ID unique** : `2bac-phys-aspects-energetiques-oscillations`
- **Objectifs pédagogiques & concepts clés** :
  - Exprimer les énergies cinétique $E_c$, potentielle élastique $E_{pe}$, potentielle de torsion $E_{pt}$, potentielle de pesanteur $E_{pp}$ et mécanique $E_m$.
  - Montrer la conservation de $E_m$ en l'absence de frottement et son évolution $\Delta E_m = W(\vec{f})$ avec frottements.
  - Exploiter les diagrammes énergétiques $E(x)$ et $E(t)$ pour retrouver $T_0$, $X_m$, $k$, $v_{\max}$.

##### Cartographie des expériences / TP simulables

**TP 17.1 — Diagrammes énergétiques $E(x)$ et $E(t)$ d'un oscillateur mécanique**
- **Hypothèse / Problématique** : Comment se répartit l'énergie mécanique $E_m$ entre $E_c$ et $E_p$ au cours d'une période ? Quelle est la période des échanges énergétiques ?
- **Matériel virtuel à modéliser en 3D** : Pendule élastique couplé à trois barres/jauges dynamiques ($E_c$, $E_p$, $E_m$) et double graphique $E(x)$ (parabole) / $E(t)$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Masse $m$ (`kg`), raideur $k$ (`N·m⁻¹`), amplitude $X_m$ (`m`), frottement $h$ (`N·s·m⁻¹`)
- **Grandeurs mesurables / observables (Outputs)** :
  - $E_c(t)$, $E_p(t)$, $E_m(t)$ (`J`)
  - Période énergétique $T_e = T_0 / 2$ vérifiée graphiquement
  - Vitesse maximale $v_{\max} = X_m \sqrt{k/m}$ au passage par $x=0$.
- **Modèle mathématique & équations exactes (SI)** :
  - Élastique : $E_c = \frac{1}{2}m\dot{x}^2$, $E_{pe} = \frac{1}{2}kx^2$, $E_m = \frac{1}{2}k X_m^2$ (si $h=0$)
  - Torsion : $E_c = \frac{1}{2}J_\Delta\dot{\theta}^2$, $E_{pt} = \frac{1}{2}C\theta^2$, $E_m = \frac{1}{2}C\theta_m^2$
  - Pesant : $E_{pp} = mgd(1 - \cos\theta) \approx \frac{1}{2}mgd\theta^2$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Sans frottement, repérer les positions où $E_c = E_p = E_m/2$ ($x = \pm X_m/\sqrt{2}$).
  2. Activer un frottement fluide $h > 0$ et mesurer la perte $\Delta E_m$ entre deux maxima consécutifs.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `to-verify`

---

#### 18. `2bac-phys-atome-mecanique-newton`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC & SM` *(hors SVT)*
  - **Unité / Domaine** : Unité 4 — Mécanique (`الميكانيك`)
  - **Titre officiel (FR)** : L'atome et la mécanique de Newton
  - **Titre officiel (AR)** : الذرة وميكانيك نيوتن
  - **ID unique** : `2bac-phys-atome-mecanique-newton`
- **Objectifs pédagogiques & concepts clés** :
  - Identifier les limites de la mécanique classique à l'échelle atomique.
  - Connaître la quantification des niveaux d'énergie de l'atome (postulats de Bohr : $E_n = -\frac{13{,}6}{n^2}\text{ eV}$ pour l'hydrogène).
  - Relier transition électronique et émission/absorption d'un photon : $|E_p - E_n| = h\nu = \frac{hc}{\lambda}$.

##### Cartographie des expériences / TP simulables

**TP 18.1 — Niveaux d'énergie de l'atome d'hydrogène et spectre de raies**
- **Hypothèse / Problématique** : Comment les transitions quantifiées entre niveaux d'énergie expliquent-elles le spectre de raies discret de l'atome d'hydrogène (séries de Lyman, Balmer, Paschen) ?
- **Matériel virtuel à modéliser en 3D** : Modèle atomique de Bohr (orbites circulaires concentriques + électron sautant d'une orbite $n_i$ à $n_f$), émission/absorption d'un photon ondulatoire coloré, diagramme énergétique à droite et bande spectrale en bas.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Niveau initial $n_i$ (`1` à `6`)
  - Niveau final $n_f$ (`1` à `6`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Type de transition (`Émission` si $n_i > n_f$, `Absorption` si $n_i < n_f$)
  - Énergie du photon $\Delta E$ (`eV` et `J`), fréquence $\nu$ (`Hz`), longueur d'onde $\lambda$ (`nm`) et domaine (UV, Visible, IR)
  - Série identifiée (`Lyman`, `Balmer`, `Paschen`).
- **Modèle mathématique & équations exactes (SI)** :
  - $E_n = -\frac{E_0}{n^2}$ avec $E_0 = 13{,}6\text{ eV} = 2{,}176\times 10^{-18}\text{ J}$
  - $|E_{n_f} - E_{n_i}| = h\nu = \frac{hc}{\lambda}$ avec $h = 6{,}626\times 10^{-34}\text{ J}\cdot\text{s}$ et $c = 3{,}00\times 10^8\text{ m}\cdot\text{s}^{-1}$
  - Relation de Ritz : $\frac{1}{\lambda} = R_H \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$ avec $R_H = 1{,}097\times 10^7\text{ m}^{-1}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Déclencher les 4 transitions de Balmer ($n_i = 3,4,5,6 \to n_f = 2$) et retrouver les raies visibles ($656, 486, 434, 410\text{ nm}$).
- **Mode de représentation recommandé** : `Hybride` (atome de Bohr 3D + diagramme de niveaux et spectre 2D)
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `to-verify`

---

## PARTIE II — CHIMIE (الكيمياء)

---

### Unité 1 : Transformations rapides et lentes (`التحولات السريعة والبطيئة`)

#### 19. `2bac-chim-transformations-rapides-lentes`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 1 — Transformations rapides et lentes (`التحولات السريعة والبطيئة`)
  - **Titre officiel (FR)** : Transformations rapides et transformations lentes
  - **Titre officiel (AR)** : التحولات السريعة والتحولات البطيئة
  - **ID unique** : `2bac-chim-transformations-rapides-lentes`
- **Objectifs pédagogiques & concepts clés** :
  - Écrire des réactions d'oxydoréduction à partir des couples $\text{Ox}/\text{Red}$.
  - Distinguer expérimentalement une transformation **rapide** (instantanée à l'œil nu) d'une transformation **lente** (observable sur plusieurs secondes/minutes).
  - Identifier les **facteurs cinétiques** : température $T$ et concentration initiale des réactifs $[R]_0$ (et catalyseur).

##### Cartographie des expériences / TP simulables

**TP 19.1 — Influence des facteurs cinétiques sur la réaction iodure / peroxodisulfate**
- **Hypothèse / Problématique** : Comment la température du milieu réactionnel et la concentration initiale des réactifs modifient-elles la durée d'une transformation chimique lente ($\text{S}_2\text{O}_8^{2-} + 2\text{I}^- \to 2\text{SO}_4^{2-} + \text{I}_2$) ?
- **Matériel virtuel à modéliser en 3D** : Trois béchers côte à côte (témoin, chauffé, concentré), agitateur magnétique, thermomètre numérique, chronomètre, changement progressif de couleur (incolore → jaune pâle → brun foncé dû à $\text{I}_2$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Température $\theta$ (`°C`) : `5` à `60`
  - Concentration initiale $[\text{I}^-]_0$ (`mol·L⁻¹`) : `0.05` à `0.50`
  - Concentration initiale $[\text{S}_2\text{O}_8^{2-}]_0$ (`mol·L⁻¹`) : `0.01` à `0.10`
- **Grandeurs mesurables / observables (Outputs)** :
  - Concentration $[\text{I}_2](t)$ (`mol·L⁻¹`) et intensité de coloration du bécher
  - Temps d'apparition d'une teinte de référence / temps de demi-réaction $t_{1/2}$ (`s`).
- **Modèle mathématique & équations exactes (SI)** :
  - Équation : $\text{S}_2\text{O}_8^{2-}(aq) + 2\text{I}^-(aq) \to 2\text{SO}_4^{2-}(aq) + \text{I}_2(aq)$
  - Loi cinétique simplifiée : $v = k(T)\,[\text{S}_2\text{O}_8^{2-}][\text{I}^-]$ avec loi d'Arrhenius $k(T) = A \exp\!\left(-\frac{E_a}{RT}\right)$
  - Remarque unités : concentrations en $\text{mol}\cdot\text{m}^{-3}$ en SI (affichées en $\text{mol}\cdot\text{L}^{-1}$ par usage laboratoire).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer la coloration après $60\text{ s}$ à $10\text{ °C}$, $25\text{ °C}$ et $45\text{ °C}$.
  2. Diluer le bécher par 2 (ajout d'eau glacée = trempe cinétique) et observer le quasi-arrêt de l'évolution.
- **Mode de représentation recommandé** : `Hybride` (béchers colorés 3D + courbe $[\text{I}_2](t)$)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 20. `2bac-chim-suivi-temporel-vitesse`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 1 — Transformations rapides et lentes (`التحولات السريعة والبطيئة`)
  - **Titre officiel (FR)** : Suivi temporel d'une transformation chimique — Vitesse de réaction
  - **Titre officiel (AR)** : التتبع الزمني لتحول كيميائي — سرعة التفاعل
  - **ID unique** : `2bac-chim-suivi-temporel-vitesse`
- **Objectifs pédagogiques & concepts clés** :
  - Maîtriser les méthodes de suivi temporel : **conductimétrie**, **pressiométrie** (gaz), **spectrophotométrie**, **titrage**.
  - Définir la **vitesse volumique de réaction** : $v(t) = \frac{1}{V_s}\frac{dx}{dt}$.
  - Définir et déterminer graphiquement le **temps de demi-réaction** $t_{1/2}$ ($x(t_{1/2}) = \frac{x_{\max}}{2}$).

##### Cartographie des expériences / TP simulables

**TP 20.1 — Suivi pressiométrique d'une réaction dégageant un gaz ($\text{Zn} + 2\text{H}_3\text{O}^+$ ou $\text{CaCO}_3 + 2\text{H}_3\text{O}^+$)**
- **Hypothèse / Problématique** : Comment déterminer l'avancement $x(t)$, la vitesse volumique $v(t)$ et le temps de demi-réaction $t_{1/2}$ à partir de la mesure de pression $P(t)$ d'un gaz produit ?
- **Matériel virtuel à modéliser en 3D** : Ballon hermétique relié par tuyau à un capteur de pression / manomètre numérique, solution acide, solide introduit (bulles animées de $\text{H}_2$ ou $\text{CO}_2$).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume de solution acide $V_s$ (`mL`) : `50` à `200`
  - Concentration initiale $[\text{H}_3\text{O}^+]_0$ (`mol·L⁻¹`) : `0.1` à `1.0`
  - Masse de réactif solide $m_0$ (`g`) : `0.2` à `2.0`
  - Température $T$ (`°C`) : `15` à `50`
- **Grandeurs mesurables / observables (Outputs)** :
  - Courbe de pression $P(t)$ (`Pa` / `hPa`) et courbe d'avancement $x(t)$ (`mol` / `mmol`)
  - Vitesse volumique instantanée $v(t) = \frac{1}{V_s}\frac{dx}{dt}$ (`mol·m⁻³·s⁻¹`) via tangente déplaçable sur $x(t)$
  - Temps de demi-réaction $t_{1/2}$ (`s`) marqué automatiquement.
- **Modèle mathématique & équations exactes (SI)** :
  - Équation gaz parfait : $\Delta P(t) \cdot V_g = n_{\text{gaz}}(t) R T = x(t) R T \implies x(t) = \frac{(P(t) - P_0) V_g}{R T}$
  - $v(t) = \frac{1}{V_s}\frac{dx}{dt} = \frac{V_g}{V_s R T}\frac{dP}{dt}$
  - Modèle cinétique d'évolution : $x(t) = x_{\max}(1 - e^{-t/\tau})$ avec $t_{1/2} = \tau\ln 2$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Calculer $v(t)$ à $t=0$ et à $t=t_{1/2}$ et expliquer pourquoi la vitesse diminue au cours du temps.
  2. Identifier le réactif limitant et vérifier la valeur de $x_{\max}$ et $P_{\max}$.
- **Mode de représentation recommandé** : `Hybride` (montage 3D + courbes $P(t), x(t), v(t)$ avec tangente interactive)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

**TP 20.2 — Suivi conductimétrique de l'hydrolyse du 2-chloro-2-méthylpropane**
- **Hypothèse / Problématique** : Pourquoi la conductivité $\sigma(t)$ d'une solution permet-elle de suivre en continu l'avancement d'une réaction produisant des ions ($\text{H}_3\text{O}^+$ et $\text{Cl}^-$) ?
- **Matériel virtuel à modéliser en 3D** : Bécher sur agitateur magnétique, cellule conductimétrique immergée reliée à un conductimètre numérique.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Volume de la solution $V_s$ (`mL`) : `50` à `200`
  - Température $\theta$ (`°C`) : `15` à `45`
  - Quantité initiale de RCl $n_0$ (`mmol`) : `1.0` à `10.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Conductivité $\sigma(t)$ (`S·m⁻¹` / `mS·cm⁻¹`)
  - Avancement relatif $x(t)/x_{\max} = \sigma(t)/\sigma_f$
  - Vitesse volumique $v(t)$ et $t_{1/2}$.
- **Modèle mathématique & équations exactes (SI)** :
  - $\text{RCl} + 2\text{H}_2\text{O} \to \text{ROH} + \text{H}_3\text{O}^+ + \text{Cl}^-$
  - Loi de Kohlrausch : $\sigma(t) = (\lambda_{\text{H}_3\text{O}^+} + \lambda_{\text{Cl}^-})\frac{x(t)}{V_s}$
  - Relation : $\frac{x(t)}{x_{\max}} = \frac{\sigma(t)}{\sigma_f}$ (si transformation totale).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Tracer $\sigma(t)$ à $20\text{ °C}$ et $35\text{ °C}$ et comparer les valeurs de $t_{1/2}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### Unité 2 : Transformations non totales (`التحولات غير الكلية`)

#### 21. `2bac-chim-transformations-deux-sens`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 2 — Transformations non totales (`التحولات غير الكلية`)
  - **Titre officiel (FR)** : Transformations chimiques s'effectuant dans les deux sens
  - **Titre officiel (AR)** : التحولات الكيميائية التي تحدث في المنحيين
  - **ID unique** : `2bac-chim-transformations-deux-sens`
- **Objectifs pédagogiques & concepts clés** :
  - Définir le **pH** d'une solution aqueuse diluée : $\text{pH} = -\log[\text{H}_3\text{O}^+]$ (et $[\text{H}_3\text{O}^+] = 10^{-\text{pH}}$).
  - Comparer $x_f$ et $x_{\max}$ et calculer le **taux d'avancement final** $\tau = \frac{x_f}{x_{\max}}$.
  - Distinguer transformation **totale** ($\tau = 1$, ex. HCl) et **limitée / non totale** ($\tau < 1$, ex. acide éthanoïque $\text{CH}_3\text{COOH}$).

##### Cartographie des expériences / TP simulables

**TP 21.1 — Mesure du pH et taux d'avancement final d'un acide fort vs acide faible**
- **Hypothèse / Problématique** : Une solution d'acide chlorhydrique et une solution d'acide éthanoïque de même concentration $C$ ont-elles le même pH ? Que révèle le calcul du taux d'avancement final $\tau$ ?
- **Matériel virtuel à modéliser en 3D** : Bécher, électrode de verre combinée, pH-mètre numérique, fiole de solution (sélecteur d'acide).
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type d'acide : `HCl` (fort), `CH3COOH` (faible, $pK_a=4{,}8$), `HCOOH` ($3{,}8$), `NH4+` ($9{,}2$)
  - Concentration initiale $C$ (`mol·L⁻¹`) : `10⁻⁴` à `10⁻¹` (échelle log)
  - Volume $V$ (`mL`) : `50` à `500`
- **Grandeurs mesurables / observables (Outputs)** :
  - pH mesuré, $[\text{H}_3\text{O}^+]_f$ (`mol·L⁻¹`)
  - $x_f$, $x_{\max}$ et taux d'avancement final $\tau = x_f / x_{\max}$ (%)
  - Animation microscopique schématique (proportion d'espèces dissociées $\text{A}^-$ vs non dissociées $\text{AH}$).
- **Modèle mathématique & équations exactes (SI)** :
  - Acide fort : $[\text{H}_3\text{O}^+] = C \implies \text{pH} = -\log C$, $\tau = 1$
  - Acide faible ($\text{AH} + \text{H}_2\text{O} \rightleftharpoons \text{A}^- + \text{H}_3\text{O}^+$) : $K_a = \frac{h^2}{C - h}$ avec $h = [\text{H}_3\text{O}^+]_f = 10^{-\text{pH}}$
  - Taux d'avancement final : $\tau = \frac{h}{C}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer HCl et $\text{CH}_3\text{COOH}$ à $C = 10^{-2}\text{ mol}\cdot\text{L}^{-1}$ ($\text{pH} = 2{,}0$ vs $3{,}4$, $\tau = 100\%$ vs $4\%$).
  2. Diluer $\text{CH}_3\text{COOH}$ d'un facteur 10 et vérifier que $\tau$ augmente.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 22. `2bac-chim-etat-equilibre-systeme`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 2 — Transformations non totales (`التحولات غير الكلية`)
  - **Titre officiel (FR)** : État d'équilibre d'un système chimique
  - **Titre officiel (AR)** : حالة توازن مجموعة كيميائية
  - **ID unique** : `2bac-chim-etat-equilibre-systeme`
- **Objectifs pédagogiques & concepts clés** :
  - Exprimer le **quotient de réaction** $Q_r$ (solides et solvant $\text{H}_2\text{O}$ exclus).
  - Définir la **constante d'équilibre** $K(T) = Q_{r,\text{éq}}$ et montrer qu'elle ne dépend que de la température.
  - Exprimer $K$ en fonction du taux d'avancement final $\tau$ et de la concentration $C$ : $K = \frac{\tau^2 C}{1 - \tau}$.

##### Cartographie des expériences / TP simulables

**TP 22.1 — Influence de la concentration $C$ sur $\tau$ et invariance de $Q_{r,\text{éq}} = K$**
- **Hypothèse / Problématique** : La constante $Q_{r,\text{éq}}$ dépend-elle de la concentration initiale $C$ d'un acide faible ? Comment varie $\tau$ lors d'une dilution ?
- **Matériel virtuel à modéliser en 3D** : Série de 4 béchers à dilutions successives ($C_0, C_0/5, C_0/10, C_0/50$), conductimètre ou pH-mètre, tableau de valeurs en direct.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Concentration initiale $C$ (`mol·L⁻¹`) : `10⁻⁴` à `10⁻¹`
  - Acide faible sélectionné ($K_a$ / $pK_a$)
- **Grandeurs mesurables / observables (Outputs)** :
  - $\sigma_{\text{éq}}$ (`mS·m⁻¹`) ou $\text{pH}$, $\tau$ (%) et $Q_{r,\text{éq}}$
  - Graphiques $\tau(C)$ (décroissant) et $Q_{r,\text{éq}}(C)$ (droite horizontale $= K$).
- **Modèle mathématique & équations exactes (SI)** :
  - $Q_{r,\text{éq}} = \frac{[\text{A}^-]_{\text{éq}}[\text{H}_3\text{O}^+]_{\text{éq}}}{[\text{AH}]_{\text{éq}} \cdot c^\circ} = \frac{\tau^2 (C/c^\circ)}{1 - \tau} = K(T)$ (avec $c^\circ = 1\text{ mol}\cdot\text{L}^{-1}$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Réaliser 4 mesures à différentes concentrations de $\text{CH}_3\text{COOH}$ et vérifier $K \approx 1{,}6\times 10^{-5}$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

#### 23. `2bac-chim-reactions-acido-basiques`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 2 — Transformations non totales (`التحولات غير الكلية`)
  - **Titre officiel (FR)** : Transformations liées aux réactions acido-basiques
  - **Titre officiel (AR)** : التحولات المقرونة بالتفاعلات حمض-قاعدة
  - **ID unique** : `2bac-chim-reactions-acido-basiques`
- **Objectifs pédagogiques & concepts clés** :
  - Connaître le **produit ionique de l'eau** $K_e = [\text{H}_3\text{O}^+][\text{HO}^-] = 10^{-14}$ à $25\text{ °C}$ ($pK_e = 14$).
  - Définir la constante d'acidité $K_a$ et $pK_a = -\log K_a$ d'un couple $\text{AH}/\text{A}^-$.
  - Maîtriser la relation $\text{pH} = pK_a + \log\frac{[\text{A}^-]}{[\text{AH}]}$ et les **diagrammes de prédominance / de distribution**.
  - Calculer la constante d'équilibre d'une réaction acido-basique : $K = 10^{pK_{a2} - pK_{a1}}$.

##### Cartographie des expériences / TP simulables

**TP 23.1 — Diagramme de distribution et zones de prédominance d'un couple $\text{AH}/\text{A}^-$**
- **Hypothèse / Problématique** : Comment évoluent les pourcentages respectifs de la forme acide $\text{AH}$ et de la forme basique $\text{A}^-$ (et la couleur d'un indicateur coloré) en fonction du pH ?
- **Matériel virtuel à modéliser en 3D** : Bécher avec solution colorée d'indicateur coloré (BBT, phénolphtaléine, hélianthine), burettes d'acide/base, pH-mètre, courbes de distribution interactives.
- **Paramètres manipulables (Inputs / Sliders)** :
  - pH du milieu : `0.0` à `14.0`
  - Couple acide/base ou indicateur coloré ($pK_a$ de `1.0` à `13.0`)
- **Grandeurs mesurables / observables (Outputs)** :
  - Pourcentages $\%[\text{AH}]$ et $\%[\text{A}^-]$
  - Couleur réelle de la solution (mélange progressif des teintes acide/basique autour de $pK_a \pm 1$)
  - Repère de l'intersection à $\text{pH} = pK_a$ ($50\% / 50\%$).
- **Modèle mathématique & équations exactes (SI)** :
  - $\text{pH} = pK_a + \log\frac{[\text{A}^-]}{[\text{AH}]}$
  - $\%[\text{AH}] = \frac{100}{1 + 10^{\text{pH} - pK_a}}$ ; $\%[\text{A}^-] = \frac{100}{1 + 10^{pK_a - \text{pH}}}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Faire varier le pH de 2 à 12 pour le BBT ($pK_a \approx 7{,}0$) et observer la zone de virage jaune → vert → bleu.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

#### 24. `2bac-chim-dosages-acido-basiques`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S1`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 2 — Transformations non totales (`التحولات غير الكلية`)
  - **Titre officiel (FR)** : Dosages acido-basiques
  - **Titre officiel (AR)** : المعايرات الحمضية-القاعدية
  - **ID unique** : `2bac-chim-dosages-acido-basiques`
- **Objectifs pédagogiques & concepts clés** :
  - Connaître les caractéristiques d'une réaction de dosage (rapide, totale, unique/sélective).
  - Réaliser un **dosage pH-métrique** et déterminer le **point d'équivalence** $E(V_{bE}, \text{pH}_E)$ (méthode des tangentes parallèles et courbe dérivée $\frac{d\text{pH}}{dV_b}$).
  - Utiliser la relation à l'équivalence $C_a V_a = C_b V_{bE}$.
  - Retrouver graphiquement le $pK_a$ à la **demi-équivalence** ($V_b = V_{bE}/2 \implies \text{pH} = pK_a$).
  - Choisir un indicateur coloré approprié (sa zone de virage doit contenir $\text{pH}_E$).

##### Cartographie des expériences / TP simulables

**TP 24.1 — Titrage pH-métrique et colorimétrique d'un acide faible par une base forte**
- **Hypothèse / Problématique** : Comment déterminer avec précision la concentration inconnue $C_a$ et le $pK_a$ d'un acide faible (ex. vinaigre) par titrage pH-métrique avec la soude $\text{Na}^+ + \text{HO}^-$ ?
- **Matériel virtuel à modéliser en 3D** : Potence avec burette graduée (robinet ouvrable + gouttes animées), bécher sur agitateur magnétique (barreau aimanté en rotation), sonde pH-métrique et afficheur numérique, flacon compte-gouttes d'indicateur coloré.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type de dosage : Acide fort / Base forte, Acide faible / Base forte, Base faible / Acide fort
  - Concentration titrante $C_b$ (`mol·L⁻¹`) : `0.01` à `0.50`
  - Volume titré $V_a$ (`mL`) : `10.0` à `50.0`
  - Concentration inconnue $C_a$ (`mol·L⁻¹`) (ou mode inconnu / exercice)
  - Volume versé $V_b$ (`mL`) : `0.0` à `30.0` (bouton goutte à goutte + ajout continu)
  - Indicateur coloré choisi : `Aucun`, `Hélianthine`, `BBT`, `Phénolphtaléine`
- **Grandeurs mesurables / observables (Outputs)** :
  - Courbe $\text{pH}(V_b)$ et courbe dérivée $\frac{d\text{pH}}{dV_b}$ superposables
  - Point d'équivalence $E(V_{bE}, \text{pH}_E)$ et point de demi-équivalence $E_{1/2}(V_{bE}/2, pK_a)$
  - Construction graphique des deux tangentes parallèles activable.
- **Modèle mathématique & équations exactes (SI)** :
  - Conservation des charges + produit ionique $K_e$ + constante d'acidité $K_a$ (résolution exacte de l'équation implicite en $h = [\text{H}_3\text{O}^+]$) :
    - Pour acide faible ($\text{AH}$) dosé par base forte ($\text{HO}^-$) :
      $V_b = V_a \frac{\frac{C_a K_a}{h + K_a} - h + \frac{K_e}{h}}{C_b + h - \frac{K_e}{h}}$
  - À l'équivalence : $C_a V_a = C_b V_{bE}$ ; à la demi-équivalence ($V_b = V_{bE}/2$) : $\text{pH} \approx pK_a$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Doser $20{,}0\text{ mL}$ de $\text{CH}_3\text{COOH}$ ($pK_a=4{,}8$) par $\text{NaOH}$ ($0{,}10\text{ mol}\cdot\text{L}^{-1}$) et choisir entre hélianthine et phénolphtaléine.
  2. Comparer $\text{pH}_E = 7{,}0$ (acide fort/base forte) vs $\text{pH}_E \approx 8{,}7 > 7$ (acide faible/base forte).
- **Mode de représentation recommandé** : `Hybride` (banc de titrage 3D + courbe pH & dérivée 2D)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

### Unité 3 : Sens d'évolution d'un système chimique (`منحى تطور مجموعة كيميائية`)

#### 25. `2bac-chim-evolution-spontanee`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 3 — Sens d'évolution d'un système chimique (`منحى تطور مجموعة كيميائية`)
  - **Titre officiel (FR)** : Évolution spontanée d'un système chimique
  - **Titre officiel (AR)** : التطور التلقائي لمجموعة كيميائية
  - **ID unique** : `2bac-chim-evolution-spontanee`
- **Objectifs pédagogiques & concepts clés** :
  - Énoncer et appliquer le **critère d'évolution spontanée** en comparant $Q_{r,i}$ et $K$ :
    - $Q_{r,i} < K$ : évolution spontanée dans le sens direct ($1$).
    - $Q_{r,i} = K$ : système à l'équilibre.
    - $Q_{r,i} > K$ : évolution spontanée dans le sens inverse ($2$).

##### Cartographie des expériences / TP simulables

**TP 25.1 — Prévision du sens d'évolution spontanée ($\text{Cu}^{2+}/\text{Cu}$ et $\text{Zn}^{2+}/\text{Zn}$ ou mélange acido-basique)**
- **Hypothèse / Problématique** : En connaissant les concentrations initiales d'un mélange, peut-on prédire dans quel sens la réaction va évoluer spontanément ?
- **Matériel virtuel à modéliser en 3D** : Bécher avec mélange de solutions et lames métalliques (dépôt de cuivre/dissolution de zinc selon le sens), indicateur visuel de $Q_{r,i}$ vs $K$ sur une échelle logarithmique.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Concentrations initiales $[\text{Zn}^{2+}]_i$ et $[\text{Cu}^{2+}]_i$ (`mol·L⁻¹`) : `10⁻⁵` à `1.0`
  - Système chimique sélectionnable : Redox $\text{Zn}/\text{Cu}$ ou Acido-basique $\text{CH}_3\text{COOH}/\text{HCOO}^-$
- **Grandeurs mesurables / observables (Outputs)** :
  - Quotient initial $Q_{r,i}$, constante $K$, sens d'évolution prédit et animé (`Direct` / `Inverse` / `Équilibre`).
- **Modèle mathématique & équations exactes (SI)** :
  - $\text{Zn}(s) + \text{Cu}^{2+}(aq) \rightleftharpoons \text{Zn}^{2+}(aq) + \text{Cu}(s)$ ($K \approx 10^{37}$ à $25\text{ °C}$)
  - $Q_{r,i} = \frac{[\text{Zn}^{2+}]_i}{[\text{Cu}^{2+}]_i}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Modifier les concentrations initiales d'un mélange acide éthanoïque / méthanoate ($K = 10^{pK_{a1}-pK_{a2}} = 0{,}1$) pour basculer de $Q_{r,i} < K$ à $Q_{r,i} > K$.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

#### 26. `2bac-chim-piles-production-energie`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 3 — Sens d'évolution d'un système chimique (`منحى تطور مجموعة كيميائية`)
  - **Titre officiel (FR)** : Transformations spontanées dans les piles et production d'énergie
  - **Titre officiel (AR)** : التحولات التلقائية في الأعمدة وتحصيل الطاقة
  - **ID unique** : `2bac-chim-piles-production-energie`
- **Objectifs pédagogiques & concepts clés** :
  - Schématiser une pile électrochimique (anode = oxydation = pôle `-`, cathode = réduction = pôle `+`, pont salin assurant l'électroneutralité).
  - Relier le sens des électrons, du courant $I$, et la migration des ions dans le pont salin.
  - Calculer la quantité d'électricité $Q = I \Delta t = n(e^-) F$ (avec $F = 96500\text{ C}\cdot\text{mol}^{-1}$), la capacité maximale $Q_{\max}$ et la variation de masse des électrodes $\Delta m$.

##### Cartographie des expériences / TP simulables

**TP 26.1 — Fonctionnement et bilan quantitatif de la pile Daniell ($\text{Zn}/\text{Zn}^{2+} \parallel \text{Cu}^{2+}/\text{Cu}$)**
- **Hypothèse / Problématique** : Comment une réaction redox spontanée produit-elle un courant électrique ? Quelle est l'évolution de la masse des électrodes et de la couleur des solutions au cours du temps ?
- **Matériel virtuel à modéliser en 3D** : Deux demi-piles (béchers avec électrodes de Zn et Cu), pont salin en U (ions $\text{K}^+$ et $\text{Cl}^-$ animés), ampèremètre, voltmètre, résistor de charge, fil conducteur avec électrons animés.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Courant débité $I$ (`mA` -> `A`) : `10` à `500` mA
  - Volume des solutions $V_1 = V_2$ (`mL`) : `50` à `200`
  - Concentrations initiales $[\text{Zn}^{2+}]_0$, $[\text{Cu}^{2+}]_0$ (`mol·L⁻¹`) : `0.05` à `1.00`
  - Masses initiales des électrodes $m_{\text{Zn},0}$, $m_{\text{Cu},0}$ (`g`) : `1.0` à `10.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Quantité d'électricité $Q = I t$ (`C`), avancement $x(t) = \frac{I t}{2 F}$ (`mol`)
  - Variations de masse $\Delta m_{\text{Zn}} < 0$ (corrosion visible) et $\Delta m_{\text{Cu}} > 0$ (dépôt cuivré visible)
  - Décoloration progressive de la solution bleue $\text{Cu}^{2+}$ et durée de vie maximale $\Delta t_{\max} = \frac{2 F x_{\max}}{I}$.
- **Modèle mathématique & équations exactes (SI)** :
  - Anode (`-`) : $\text{Zn} \to \text{Zn}^{2+} + 2e^-$ ; Cathode (`+`) : $\text{Cu}^{2+} + 2e^- \to \text{Cu}$
  - $Q = I \cdot \Delta t = n(e^-) \cdot F$ avec $F = 96485 \approx 96500\text{ C}\cdot\text{mol}^{-1}$
  - $\Delta m_{\text{Zn}} = -x M_{\text{Zn}}$ ; $\Delta m_{\text{Cu}} = +x M_{\text{Cu}}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Faire fonctionner la pile à $I = 100\text{ mA}$ pendant $30\text{ min}$ et vérifier la masse de cuivre déposée.
  2. Identifier le réactif limitant (lame de Zn vs ions $\text{Cu}^{2+}$) et déterminer la durée de vie de la pile.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 27. `2bac-chim-electrolyse`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC & SM` *(hors SVT)*
  - **Unité / Domaine** : Unité 3 — Sens d'évolution d'un système chimique (`منحى تطور مجموعة كيميائية`)
  - **Titre officiel (FR)** : Transformations forcées (Électrolyse)
  - **Titre officiel (AR)** : التحولات القسرية (التحليل الكهربائي)
  - **ID unique** : `2bac-chim-electrolyse`
- **Objectifs pédagogiques & concepts clés** :
  - Distinguer une transformation **forcée** (imposée par un générateur extérieur, évolution dans le sens inverse du sens spontané) d'une transformation spontanée.
  - Identifier anode (reliée au pôle `+`, oxydation) et cathode (reliée au pôle `-`, réduction).
  - Réaliser le bilan quantitatif : $n(e^-) = \frac{I \Delta t}{F}$, volume de gaz $V_g = n_g V_m$, dépôt métallique $\Delta m$.

##### Cartographie des expériences / TP simulables

**TP 27.1 — Électrolyse d'une solution de bromure de cuivre (II) ou chlorure de sodium**
- **Hypothèse / Problématique** : Quelles réactions se produisent aux électrodes lorsqu'on impose un courant électrique dans une solution ionique ? Quelle masse de métal ou quel volume de gaz obtient-on après une durée $\Delta t$ ?
- **Matériel virtuel à modéliser en 3D** : Cuve à électrolyse transparente (tube en U), deux électrodes en graphite, générateur de courant continu $G$ (`+` / `-`), ampèremètre, tubes à essais inversés gradués pour recueillir les gaz.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Électrolyte : $\text{CuBr}_2(aq)$, $\text{NaCl}(aq)$, $\text{CuSO}_4(aq)$
  - Intensité du courant imposé $I$ (`A`) : `0.1` à `2.0`
  - Durée de l'électrolyse $\Delta t$ (`s` / `min`) : `60` à `3600` s
- **Grandeurs mesurables / observables (Outputs)** :
  - Dégagement gazeux animé (ex. $\text{Cl}_2$ / $\text{H}_2$) et volume mesuré $V_g$ (`L` / `mL`)
  - Dépôt métallique visuel sur la cathode (ex. Cu) et masse déposée $m_{\text{Cu}}$ (`g`).
- **Modèle mathématique & équations exactes (SI)** :
  - $Q = I \Delta t = n(e^-) F$
  - Cas $\text{CuBr}_2$ : Cathode (`-`) $\text{Cu}^{2+} + 2e^- \to \text{Cu}$ ($m = \frac{I\Delta t}{2F} M_{\text{Cu}}$) ; Anode (`+`) $2\text{Br}^- \to \text{Br}_2 + 2e^-$
  - Cas $\text{NaCl}$ : Anode $2\text{Cl}^- \to \text{Cl}_2 + 2e^-$ ; Cathode $2\text{H}_2\text{O} + 2e^- \to \text{H}_2 + 2\text{HO}^-$ ; $V_{\text{gaz}} = \frac{I\Delta t}{2F} V_m$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Réaliser un cuivrage électrolytique à $I = 0{,}5\text{ A}$ pendant $20\text{ min}$ et calculer $m_{\text{Cu}}$.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `verified`

---

### Unité 4 : Contrôle de l'évolution des systèmes chimiques (`كيفية التحكم في تطور المجموعات الكيميائية`)

#### 28. `2bac-chim-esterification-hydrolyse`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC, SVT & SM`
  - **Unité / Domaine** : Unité 4 — Contrôle de l'évolution des systèmes chimiques (`كيفية التحكم في تطور المجموعات الكيميائية`)
  - **Titre officiel (FR)** : Réactions d'estérification et d'hydrolyse
  - **Titre officiel (AR)** : تفاعلات الأسترة والحلمأة
  - **ID unique** : `2bac-chim-esterification-hydrolyse`
- **Objectifs pédagogiques & concepts clés** :
  - Nommer les acides carboxyliques, alcools, esters et anhydrides d'acide.
  - Connaître les caractéristiques de l'estérification et de l'hydrolyse : **lentes, limitées et athermiques**.
  - Constantes d'équilibre usuelles pour mélange équimolaire : $K = 4$ (alcool primaire, rendement $r = 67\%$), $K \approx 2{,}25$ (alcool secondaire, $r = 60\%$), alcool tertiaire ($r \approx 5\%$).
  - Calculer le **rendement** $r = \frac{n_{\text{exp}}}{n_{\text{th}}}$.

##### Cartographie des expériences / TP simulables

**TP 28.1 — Estérification à reflux : cinétique et rendement à l'équilibre**
- **Hypothèse / Problématique** : Quelles sont les influences de la température, du catalyseur ($\text{H}_2\text{SO}_4$) et de la classe de l'alcool sur la vitesse d'estérification et sur le rendement final $r$ ?
- **Matériel virtuel à modéliser en 3D** : Montage de chauffage à reflux (ballon, chauffe-ballon, réfrigérant à boules vertical avec circulation d'eau), courbes d'évolution de $n_{\text{ester}}(t)$ et $n_{\text{acide}}(t)$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Classe de l'alcool : `Primaire` ($K=4$), `Secondaire` ($K=2{,}25$), `Tertiaire` ($K\approx 0{,}003$)
  - Quantités initiales $n_{\text{acide},0}$ (`mol`) et $n_{\text{alcool},0}$ (`mol`) : `0.1` à `2.0`
  - Température $\theta$ (`°C`) : `20` à `100`
  - Catalyseur $\text{H}_2\text{SO}_4$ : `Absent` / `Présent`
- **Grandeurs mesurables / observables (Outputs)** :
  - Rendement $r = x_{\text{éq}} / x_{\max}$ (%), constante $K$ vérifiée
  - Temps pour atteindre l'équilibre (fortement réduit par $\theta$ et catalyseur, sans changer $r$).
- **Modèle mathématique & équations exactes (SI)** :
  - $\text{RCOOH} + \text{R'OH} \rightleftharpoons \text{RCOOR'} + \text{H}_2\text{O}$
  - À l'équilibre : $K = \frac{x_{\text{éq}}^2}{(n_{1} - x_{\text{éq}})(n_{2} - x_{\text{éq}})}$ (résolution de l'équation du second degré en $x_{\text{éq}}$)
  - Rendement : $r = \frac{x_{\text{éq}}}{\min(n_1, n_2)}$.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Mélange équimolaire ($1\text{ mol} + 1\text{ mol}$) avec alcool primaire : vérifier $r = 67\%$, puis ajouter un excès d'alcool ($3\text{ mol}$) et observer la hausse du rendement ($r \approx 90\%$).
  2. Comparer les courbes avec et sans catalyseur ($\text{H}_2\text{SO}_4$) : même palier final, vitesse accrue.
- **Mode de représentation recommandé** : `Hybride` (montage à reflux 3D + courbe $n_{\text{ester}}(t)$)
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `verified`

---

#### 29. `2bac-chim-controle-evolution-systemes`
- **Identification exacte** :
  - **Cycle** : Lycée Qualifiant
  - **Niveau** : 2ème Bac
  - **Semestre** : `S2`
  - **Filières** : `PC & SM` *(hors SVT ; détails d'allègement sur la saponification/anhydrides variables selon filière — `to-verify`)*
  - **Unité / Domaine** : Unité 4 — Contrôle de l'évolution des systèmes chimiques (`كيفية التحكم في تطور المجموعات الكيميائية`)
  - **Titre officiel (FR)** : Contrôle de l'évolution des systèmes chimiques
  - **Titre officiel (AR)** : التحكم في تطور المجموعات الكيميائية
  - **ID unique** : `2bac-chim-controle-evolution-systemes`
- **Objectifs pédagogiques & concepts clés** :
  - Améliorer le rendement d'une synthèse d'ester en remplaçant l'acide carboxylique par un **anhydride d'acide** (réaction **rapide et totale**, $r \to 100\%$).
  - Étudier l'**hydrolyse basique d'un ester (saponification)** : réaction **lente et totale** (fabrication du savon).
  - Exploiter le montage de chauffage à reflux et l'extraction/relargage.

##### Cartographie des expériences / TP simulables

**TP 29.1 — Synthèse d'un ester par anhydride d'acide vs acide carboxylique (et saponification)**
- **Hypothèse / Problématique** : Pourquoi l'utilisation d'un anhydride d'acide permet-elle de contourner la limitation de l'estérification classique ? Comment la saponification permet-elle d'hydrolyser totalement un ester ?
- **Matériel virtuel à modéliser en 3D** : Comparateur visuel à deux ballons à reflux (voie A : acide + alcool ; voie B : anhydride + alcool), indicateur de rendement final et courbe $x(t)$.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Voie de synthèse : `Acide + Alcool` (lente, limitée) vs `Anhydride + Alcool` (rapide, totale) vs `Saponification (Ester + HO⁻)` (lente, totale)
  - Quantités initiales $n_1, n_2$ (`mol`) : `0.1` à `1.0`
- **Grandeurs mesurables / observables (Outputs)** :
  - Comparaison directe des courbes $r(t)$ et du rendement final ($67\%$ vs $100\%$).
- **Modèle mathématique & équations exactes (SI)** :
  - Anhydride : $(\text{RCO})_2\text{O} + \text{R'OH} \to \text{RCOOR'} + \text{RCOOH}$ (totale, $r_{\text{th}} = 100\%$)
  - Saponification : $\text{RCOOR'} + \text{HO}^- \to \text{RCOO}^- + \text{R'OH}$ (totale, $r_{\text{th}} = 100\%$).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Comparer le rendement obtenu pour la synthèse de l'aspirine (anhydride éthanoïque + acide salicylique) par rapport à l'estérification directe.
- **Mode de représentation recommandé** : `Hybride`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `to-verify`

---

## Tableau récapitulatif compact

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---|---|---|---|
| `2bac-phys-ondes-mecaniques-progressives` | Les ondes mécaniques progressives | S1 | 2 | 2 P1 | `verified` |
| `2bac-phys-ondes-mecaniques-periodiques` | Les ondes mécaniques progressives périodiques | S1 | 2 | 2 P1 | `verified` |
| `2bac-phys-propagation-onde-lumineuse` | Propagation d'une onde lumineuse | S1 | 2 | 2 P1 | `verified` |
| `2bac-phys-decroissance-radioactive` | Décroissance radioactive | S1 | 2 | 1 P1, 1 P2 | `verified` |
| `2bac-phys-noyaux-masse-energie` | Noyaux, masse et énergie | S1 | 1 | 1 P2 | `verified` |
| `2bac-phys-dipole-rc` | Dipôle RC | S1 | 1 | 1 P1 | `verified` |
| `2bac-phys-dipole-rl` | Dipôle RL | S1 | 1 | 1 P1 | `verified` |
| `2bac-phys-oscillations-libres-rlc` | Oscillations libres dans un circuit RLC série | S1 | 1 | 1 P1 | `verified` |
| `2bac-phys-ondes-electromagnetiques` | Ondes électromagnétiques — Transmission d'informations | S2 | 1 | 1 P3 | `to-verify` |
| `2bac-phys-modulation-amplitude` | Modulation d'amplitude | S2 | 1 | 1 P1 | `to-verify` |
| `2bac-phys-lois-de-newton` | Les lois de Newton | S2 | 1 | 1 P1 | `verified` |
| `2bac-phys-chute-verticale` | Chute verticale d'un solide | S2 | 1 | 1 P1 | `verified` |
| `2bac-phys-mouvements-plans` | Mouvements plans (projectile & particule chargée) | S2 | 2 | 1 P1, 1 P2 | `to-verify` |
| `2bac-phys-satellites-planetes` | Satellites artificiels et planètes | S2 | 1 | 1 P1 | `verified` |
| `2bac-phys-rotation-solide` | Mouvement de rotation d'un solide autour d'un axe fixe | S2 | 1 | 1 P2 | `verified` |
| `2bac-phys-systemes-oscillants` | Systèmes mécaniques oscillants | S2 | 2 | 2 P1 | `to-verify` |
| `2bac-phys-aspects-energetiques-oscillations` | Aspects énergétiques des oscillations mécaniques | S2 | 1 | 1 P2 | `to-verify` |
| `2bac-phys-atome-mecanique-newton` | L'atome et la mécanique de Newton | S2 | 1 | 1 P2 | `to-verify` |
| `2bac-chim-transformations-rapides-lentes` | Transformations rapides et transformations lentes | S1 | 1 | 1 P1 | `verified` |
| `2bac-chim-suivi-temporel-vitesse` | Suivi temporel — Vitesse de réaction | S1 | 2 | 1 P1, 1 P2 | `verified` |
| `2bac-chim-transformations-deux-sens` | Transformations s'effectuant dans les deux sens | S1 | 1 | 1 P1 | `verified` |
| `2bac-chim-etat-equilibre-systeme` | État d'équilibre d'un système chimique | S1 | 1 | 1 P2 | `verified` |
| `2bac-chim-reactions-acido-basiques` | Transformations liées aux réactions acido-basiques | S1 | 1 | 1 P2 | `verified` |
| `2bac-chim-dosages-acido-basiques` | Dosages acido-basiques | S1 | 1 | 1 P1 | `verified` |
| `2bac-chim-evolution-spontanee` | Évolution spontanée d'un système chimique | S2 | 1 | 1 P2 | `verified` |
| `2bac-chim-piles-production-energie` | Piles et production d'énergie | S2 | 1 | 1 P1 | `verified` |
| `2bac-chim-electrolyse` | Transformations forcées (Électrolyse) | S2 | 1 | 1 P2 | `verified` |
| `2bac-chim-esterification-hydrolyse` | Réactions d'estérification et d'hydrolyse | S2 | 1 | 1 P1 | `verified` |
| `2bac-chim-controle-evolution-systemes` | Contrôle de l'évolution des systèmes chimiques | S2 | 1 | 1 P2 | `to-verify` |

---

## Bilan chiffré

- **Nombre total de leçons** : **29** (18 Physique + 11 Chimie)
- **Nombre total de TP simulables** : **36**
- **Répartition par priorité des TP** :
  - **P1** : **23** TP
  - **P2** : **12** TP
  - **P3** : **1** TP
- **Répartition par statut des leçons** :
  - **`verified`** : **22** leçons
  - **`to-verify`** : **7** leçons (parties variables entre PC, SVT et SM, ou placement S1/S2)
- **Principaux points à vérifier (`to-verify`)** :
  1. `2bac-phys-ondes-electromagnetiques` & `2bac-phys-modulation-amplitude` : hors SVT (`PC & SM`) ; découpage S1/S2 variable selon les progressions académiques.
  2. `2bac-phys-mouvements-plans` : le mouvement d'une particule chargée dans $\vec{E}$ et $\vec{B}$ est exigible en `PC & SM`, allégé/variable en `SVT`.
  3. `2bac-phys-systemes-oscillants` & `2bac-phys-aspects-energetiques-oscillations` : pendule élastique commun aux 3 filières ; pendules pesant, de torsion et simple réservés à `PC & SM`.
  4. `2bac-phys-atome-mecanique-newton` : hors SVT (`PC & SM` uniquement, parfois abordé en fin d'année).
  5. `2bac-chim-controle-evolution-systemes` : hors SVT (`PC & SM`) ; vérifier les détails d'exigences entre PC et SM (anhydride d'acide / saponification).
