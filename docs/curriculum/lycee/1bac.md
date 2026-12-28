# Curriculum Marocain — 1ère Année Baccalauréat (Physique-Chimie / الفيزياء والكيمياء)

> **Cycle** : Lycée (Enseignement Secondaire Qualifiant — التعليم الثانوي التأهيلي)
> **Niveau** : 1ère année Baccalauréat (`1BAC`)
> **Filières couvertes** : Sciences Expérimentales (`Sc. Ex`) & Sciences Mathématiques (`SM`) — Parcours FR / AR BIOF
> **Source & rigueur** : Orientations pédagogiques officielles marocaines (MENPS). Les subtilités de découpage `S1` / `S2`, d'approfondissement ou de présence optionnelle entre `Sc. Ex` et `SM` sont explicitement signalées par le statut `to-verify`.
> **Convention d'identifiants** : `1bac-phys-<slug>` et `1bac-chim-<slug>` (minuscules ASCII, séparateurs `-`).
> **Légende des priorités** :
> - `P1` : Indispensable / forte valeur ajoutée visuelle et interactive / fréquent aux examens.
> - `P2` : Important / faisabilité intermédiaire ou modèle mathématique modéré.
> - `P3` : Complémentaire / faible interactivité ou redondant avec un TP `P1`/`P2`.

---

## PARTIE I — PHYSIQUE (الفيزياء)

### Unité 1 : Mécanique (الميكانيك)

---

#### 1. `1bac-phys-rotation-axe-fixe` — Mouvement de rotation d'un corps solide autour d'un axe fixe

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Physique — Mécanique
   - **Titre officiel FR** : Mouvement de rotation d'un corps solide indéformable autour d'un axe fixe
   - **Titre officiel AR** : حركة دوران جسم صلب غير قابل للتشويه حول محور ثابت
   - **ID** : `1bac-phys-rotation-axe-fixe`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Repérer un point d'un solide en rotation par son abscisse curviligne $s(t)$ et son abscisse angulaire $\theta(t)$.
   - Définir et relier la vitesse angulaire moyenne $\omega_m$, la vitesse angulaire instantanée $\omega(t)$ et la vitesse linéaire $v(t) = r\,\omega(t)$.
   - Étudier le mouvement de rotation uniforme : période $T$, fréquence $f$, équations horaires $\theta(t) = \omega t + \theta_0$ et $s(t) = v t + s_0$.

3. **Cartographie des expériences / TP simulables**

   - **TP 1.1 — Étude chronophotographique d'un disque en rotation uniforme**
     - **Hypothèse / Problématique** : Tous les points d'un solide en rotation autour d'un axe fixe ont-ils la même vitesse angulaire et la même vitesse linéaire ?
     - **Matériel virtuel à modéliser en 3D** : Banc de rotation horizontal low-poly, disque gradué en degrés/radians avec 3 marqueurs colorés à des rayons $r_1, r_2, r_3$, moteur pas-à-pas réglable, capteur optique de passage, chronomètre virtuel et règle graduée radiale.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Vitesse angulaire $\omega$ : $\text{rad}\cdot\text{s}^{-1}$, $[0{,}5\ ;\ 20{,}0]$
       - Rayon du marqueur $r$ : $\text{m}$, $[0{,}02\ ;\ 0{,}20]$
       - Abscisse angulaire initiale $\theta_0$ : $\text{rad}$, $[0\ ;\ 2\pi]$
       - Pas d'échantillonnage chronophotographique $\tau$ : $\text{s}$, $[0{,}05\ ;\ 0{,}50]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Abscisses angulaire $\theta(t)$ ($\text{rad}$) et curviligne $s(t)$ ($\text{m}$), vitesse linéaire $v$ ($\text{m}\cdot\text{s}^{-1}$), période $T$ ($\text{s}$), fréquence $f$ ($\text{Hz}$).
       - Courbes temps réel : $\theta = f(t)$, $s = f(t)$, $v = f(r)$.
       - Phénomène visuel : traces fantômes équidistantes à chaque intervalle $\tau$, vecteurs vitesse tangents $\vec{v}_i$ dont la longueur augmente proportionnellement à $r_i$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $s(t) = r\,\theta(t)$ ; $v(t) = r\,\omega(t)$
       - $\theta(t) = \omega\,t + \theta_0$ ; $s(t) = v\,t + s_0$
       - $T = \dfrac{2\pi}{\omega}$ ; $f = \dfrac{1}{T} = \dfrac{\omega}{2\pi}$
       - Hypothèses : solide indéformable, axe $\Delta$ fixe, frottements négligés, rotation uniforme ($\omega = \text{cte}$).
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Comparer deux points à $r_1 = 0{,}05\ \text{m}$ et $r_2 = 0{,}15\ \text{m}$* pour $\omega = 4\ \text{rad}\cdot\text{s}^{-1}$ : vérifier que $\omega_1 = \omega_2$ mais $v_2 = 3 v_1$.
       2. *Déterminer $\omega$ par régression linéaire* sur la courbe $\theta(t)$ puis calculer $T$ et $f$.
       3. *Modélisation d'un plateau de tourne-disque* ($33{,}3\ \text{tr/min} \approx 3{,}49\ \text{rad}\cdot\text{s}^{-1}$).
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 2. `1bac-phys-travail-puissance-force` — Travail et puissance d'une force

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Physique — Mécanique
   - **Titre officiel FR** : Travail et puissance d'une force
   - **Titre officiel AR** : شغل وقدرة قوة
   - **ID** : `1bac-phys-travail-puissance-force`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Calculer le travail d'une force constante en translation rectiligne ou curviligne : $W_{AB}(\vec{F}) = \vec{F}\cdot\overrightarrow{AB} = F\cdot AB\cdot\cos\alpha$.
   - Distinguer travail moteur ($W > 0$), résistant ($W < 0$) et nul ($W = 0$).
   - Calculer le travail du poids $W_{AB}(\vec{P}) = m g (z_A - z_B)$ et le travail d'un couple de moment constant $W(\mathcal{M}_\Delta) = \mathcal{M}_\Delta \cdot \Delta\theta$.
   - Déterminer la puissance moyenne $P_m = \dfrac{W}{\Delta t}$ et instantanée $P = \vec{F}\cdot\vec{v}$ ou $P = \mathcal{M}_\Delta \cdot \omega$.

3. **Cartographie des expériences / TP simulables**

   - **TP 2.1 — Traction d'un chariot sur un plan incliné : travail moteur, résistant et puissance**
     - **Hypothèse / Problématique** : Comment l'angle d'inclinaison du câble et la pente du plan influencent-ils le travail et la puissance de chaque force ?
     - **Matériel virtuel à modéliser en 3D** : Plan incliné orientable, chariot low-poly de masse $m$, dynamomètre virtuel relié à un câble orientable d'angle $\alpha$, poulie simple (optionnelle), rapporteur d'angle et chronomètre.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Masse du chariot $m$ : $\text{kg}$, $[0{,}2\ ;\ 10{,}0]$
       - Force de traction $F$ : $\text{N}$, $[0\ ;\ 100]$
       - Angle du câble / trajectoire $\alpha$ : $\text{deg}$, $[0\ ;\ 180]$
       - Angle d'inclinaison du plan $\beta$ : $\text{deg}$, $[0\ ;\ 60]$
       - Déplacement $AB$ : $\text{m}$, $[0{,}5\ ;\ 5{,}0]$
       - Intensité de pesanteur $g$ : $\text{N}\cdot\text{kg}^{-1}$, $[1{,}6\ ;\ 25{,}0]$ (défaut $9{,}81$)
     - **Grandeurs mesurables / observables (Outputs)** :
       - $W_{AB}(\vec{F})$, $W_{AB}(\vec{P})$, $W_{AB}(\vec{R}_N)$ en $\text{J}$, travail total, puissance moyenne $P_m$ ($\text{W}$) et instantanée $P$ ($\text{W}$).
       - Code couleur dynamique : flèches vertes (moteur), rouges (résistant), grises (nul).
       - Diagramme en barres des travaux algébriques.
     - **Modèle mathématique & équations exactes (SI)** :
       - $W_{AB}(\vec{F}) = F \cdot AB \cdot \cos\alpha$
       - $W_{AB}(\vec{P}) = mg(z_A - z_B) = -mg\cdot AB\cdot\sin\beta$ (en montée)
       - $W_{AB}(\vec{R}_N) = 0$ (si sans frottement)
       - $P_m = \dfrac{W}{\Delta t}$ ; $P = F\,v\cos\alpha$
       - Hypothèses : solide modélisé par un point matériel, forces constantes sur le trajet.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Balayer $\alpha$ de $0^\circ$ à $180^\circ$* sur plan horizontal pour visualiser le passage moteur $\to$ nul ($\alpha = 90^\circ$) $\to$ résistant.
       2. *Comparer montée sur plan incliné ($\beta = 30^\circ$) vs levage vertical* : vérifier que $W(\vec{P})$ ne dépend que de la dénivellation $\Delta z$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

   - **TP 2.2 — Travail d'un couple de forces sur un treuil / volant en rotation**
     - **Hypothèse / Problématique** : Quel est le lien entre le moment d'un couple, le nombre de tours effectués et la puissance mécanique développée ?
     - **Matériel virtuel à modéliser en 3D** : Treuil/tambour cylindrique low-poly sur support fixe, manivelle de bras de levier $d$, vecteur force tangentiel $\vec{F}$, dynamomètre, compteur de tours.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Moment du couple $\mathcal{M}_\Delta$ : $\text{N}\cdot\text{m}$, $[0{,}5\ ;\ 50]$
       - Vitesse angulaire $\omega$ : $\text{rad}\cdot\text{s}^{-1}$, $[0{,}5\ ;\ 30]$
       - Nombre de tours $N$ : sans unité, $[1\ ;\ 50]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Angle $\Delta\theta = 2\pi N$ ($\text{rad}$), travail $W$ ($\text{J}$), puissance $P$ ($\text{W}$).
     - **Modèle mathématique & équations exactes (SI)** :
       - $\mathcal{M}_\Delta(\vec{F}) = F\cdot d$ ; $W = \mathcal{M}_\Delta \cdot \Delta\theta = 2\pi N\,\mathcal{M}_\Delta$ ; $P = \mathcal{M}_\Delta \cdot \omega$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Levage d'une charge par treuil* : relier le travail du couple moteur au travail résistant du poids.
       2. *Influence du bras de levier $d$* à couple constant : diminution de $F$ quand $d$ augmente.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `verified`

---

#### 3. `1bac-phys-travail-energie-cinetique` — Travail et énergie cinétique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Physique — Mécanique
   - **Titre officiel FR** : Travail et énergie cinétique
   - **Titre officiel AR** : الشغل والطاقة الحركية
   - **ID** : `1bac-phys-travail-energie-cinetique`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Maîtriser l'expression de l'énergie cinétique en translation ($E_c = \frac{1}{2}mv^2$) et en rotation autour d'un axe fixe ($E_c = \frac{1}{2}J_\Delta \omega^2$).
   - Énoncer et appliquer le théorème de l'énergie cinétique (TEC) entre deux positions $A$ et $B$ : $\Delta E_c = E_c(B) - E_c(A) = \sum W_{AB}(\vec{F}_{\text{ext}})$.
   - Exploiter le TEC pour déterminer une vitesse, une distance de freinage ou l'intensité d'une force de frottement $f$.

3. **Cartographie des expériences / TP simulables**

   - **TP 3.1 — Vérification du théorème de l'énergie cinétique sur un plan incliné avec frottements**
     - **Hypothèse / Problématique** : La variation d'énergie cinétique d'un solide entre deux positions est-elle rigoureusement égale à la somme des travaux des forces extérieures ?
     - **Matériel virtuel à modéliser en 3D** : Rail incliné gradué avec surface interchangeable (glace/bois/caoutchouc), mobile low-poly, deux barrières optiques chronométriques en $A$ et $B$, afficheur numérique $v_A$, $v_B$, $E_c$.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Masse $m$ : $\text{kg}$, $[0{,}1\ ;\ 5{,}0]$
       - Angle du plan $\alpha$ : $\text{deg}$, $[0\ ;\ 45]$
       - Force de frottement cinétique $f$ : $\text{N}$, $[0\ ;\ 20]$
       - Distance $AB$ : $\text{m}$, $[0{,}5\ ;\ 4{,}0]$
       - Vitesse initiale $v_A$ : $\text{m}\cdot\text{s}^{-1}$, $[0\ ;\ 10]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - $E_c(A)$, $E_c(B)$, $\Delta E_c$ ($\text{J}$), $W_{AB}(\vec{P})$, $W_{AB}(\vec{f})$, $\sum W$ ($\text{J}$), vitesse $v_B$ ($\text{m}\cdot\text{s}^{-1}$), distance d'arrêt $d_{\text{arrêt}}$ ($\text{m}$).
       - Courbe $E_c = f(x)$ et tableau comparatif $\Delta E_c$ vs $\sum W$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $E_c = \dfrac{1}{2}mv^2$
       - $\dfrac{1}{2}mv_B^2 - \dfrac{1}{2}mv_A^2 = mg\cdot AB\sin\alpha - f\cdot AB$ (en descente)
       - Hypothèses : force de frottement constante et opposée à $\vec{v}$, solide en translation.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Glissière sans frottement ($f = 0$)* : vérifier $v_B = \sqrt{v_A^2 + 2g\cdot AB\sin\alpha}$.
       2. *Freinage horizontal ($\alpha = 0$)* : mesurer la distance d'arrêt quand on double $v_A$ (elle est multipliée par $4$).
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

   - **TP 3.2 — Énergie cinétique de rotation (disque/volant d'inertie entraîné par une masse)**
     - **Hypothèse / Problématique** : Comment le moment d'inertie $J_\Delta$ d'un solide modifie-t-il sa vitesse angulaire acquise pour un même travail moteur ?
     - **Matériel virtuel à modéliser en 3D** : Disque/cylindre de moment d'inertie réglable autour d'un axe vertical fixe, fil inextensible enroulé, poulie de renvoi, masse tombante $m$, règle verticale, tachymètre optique.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Moment d'inertie $J_\Delta$ : $\text{kg}\cdot\text{m}^2$, $[0{,}01\ ;\ 0{,}50]$
       - Rayon du tambour $r$ : $\text{m}$, $[0{,}02\ ;\ 0{,}15]$
       - Masse suspendue $m$ : $\text{kg}$, $[0{,}1\ ;\ 2{,}0]$
       - Hauteur de chute $h$ : $\text{m}$, $[0{,}2\ ;\ 2{,}0]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Vitesse angulaire $\omega$ ($\text{rad}\cdot\text{s}^{-1}$), $E_{c,\text{rot}}$ ($\text{J}$), $E_{c,\text{trans}}$ ($\text{J}$), comparaison avec $mgh$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $E_{c,\text{rot}} = \dfrac{1}{2}J_\Delta \omega^2$ ; $v = r\omega$
       - TEC système {disque + masse} sans frottement : $\dfrac{1}{2}(J_\Delta + mr^2)\omega^2 = mgh \implies \omega = \sqrt{\dfrac{2mgh}{J_\Delta + mr^2}}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Disque plein vs anneau creux de même masse $M$ et rayon $R$* ($J_{\text{disque}} = \frac{1}{2}MR^2$ vs $J_{\text{anneau}} = MR^2$) : observer la rotation plus rapide du disque plein.
       2. *Déterminer $J_\Delta$ expérimentalement* à partir de la courbe $\omega^2 = f(h)$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `verified`

---

#### 4. `1bac-phys-travail-energie-potentielle-pesanteur` — Travail et énergie potentielle de pesanteur – Énergie mécanique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Physique — Mécanique
   - **Titre officiel FR** : Travail et énergie potentielle de pesanteur – Énergie mécanique
   - **Titre officiel AR** : الشغل وطاقة الوضع الثقالية – الطاقة الميكانيكية
   - **ID** : `1bac-phys-travail-energie-potentielle-pesanteur`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Définir l'énergie potentielle de pesanteur $E_{pp} = mgz + C$ en fonction du choix de l'état de référence ($z_0$).
   - Relier variation d'énergie potentielle et travail du poids : $\Delta E_{pp} = -W_{AB}(\vec{P})$.
   - Définir l'énergie mécanique $E_m = E_c + E_{pp}$.
   - Analyser la conservation de $E_m$ (sans frottements) et sa non-conservation ($\Delta E_m = W(\vec{f})$).

3. **Cartographie des expériences / TP simulables**

   - **TP 4.1 — Piste de glissière / montagnes russes (conservation et dissipation de l'énergie mécanique)**
     - **Hypothèse / Problématique** : Comment s'échangent $E_c$ et $E_{pp}$ le long d'une trajectoire curviligne, et quel est l'effet des frottements sur $E_m$ ?
     - **Matériel virtuel à modéliser en 3D** : Piste incurvée en forme de U ou toboggan avec looping optionnel, bille/skateur low-poly, axe vertical $Oz$ gradué avec niveau de référence $E_{pp}=0$ déplaçable, jauges dynamiques d'énergie ($E_c$, $E_{pp}$, $E_m$, $Q_{\text{dissipée}}$).
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Masse $m$ : $\text{kg}$, $[0{,}5\ ;\ 10{,}0]$
       - Altitude de départ $z_A$ : $\text{m}$, $[0{,}5\ ;\ 10{,}0]$
       - Vitesse initiale $v_A$ : $\text{m}\cdot\text{s}^{-1}$, $[0\ ;\ 10]$
       - Niveau de référence $z_{\text{ref}}$ : $\text{m}$, $[0\ ;\ 5{,}0]$
       - Coefficient / force de frottement $f$ : $\text{N}$, $[0\ ;\ 15]$
       - Pesanteur $g$ : $\text{N}\cdot\text{kg}^{-1}$, $[1{,}6\ ;\ 25{,}0]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - $E_c(t)$, $E_{pp}(t)$, $E_m(t)$, énergie dissipée $Q = |W(\vec{f})|$ en $\text{J}$, vitesse instantanée $v(t)$ ($\text{m}\cdot\text{s}^{-1}$).
       - Courbes superposées $E_c(t)$, $E_{pp}(t)$, $E_m(t)$ et histogrammes temps réel.
     - **Modèle mathématique & équations exactes (SI)** :
       - $E_{pp} = mg(z - z_{\text{ref}})$ ; $E_c = \dfrac{1}{2}mv^2$ ; $E_m = E_c + E_{pp}$
       - Sans frottement : $E_m = \text{cte}$
       - Avec frottement : $\Delta E_m = W_{AB}(\vec{f}) = -f\cdot d_{AB} < 0$.
       - Hypothèses : solide ponctuel en contact permanent avec la piste.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Changement d'état de référence $z_{\text{ref}}$* : vérifier que $E_{pp}$ change mais $\Delta E_{pp}$ et la dynamique restent inchangées.
       2. *Détermination de la hauteur maximale de remontée* avec et sans frottement.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

   - **TP 4.2 — Pendule simple : échanges périodiques $E_c \leftrightarrow E_{pp}$**
     - **Hypothèse / Problématique** : La période et la conservation de l'énergie mécanique d'un pendule dépendent-elles de la masse ou de l'angle initial ?
     - **Matériel virtuel à modéliser en 3D** : Potence low-poly, fil inextensible de longueur $L$, bille sphérique de masse $m$, rapporteur d'angle $\theta$, afficheur de courbes énergétiques.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Longueur du fil $L$ : $\text{m}$, $[0{,}2\ ;\ 2{,}5]$
       - Masse $m$ : $\text{kg}$, $[0{,}05\ ;\ 2{,}0]$
       - Angle initial $\theta_0$ : $\text{deg}$, $[5\ ;\ 90]$
       - Amortissement fluide (frottement) : sans unité, $[0\ ;\ 0{,}2]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Angle $\theta(t)$ ($\text{rad}$), $E_c(t)$, $E_{pp}(t)$, $E_m(t)$ ($\text{J}$), vitesse maximale au passage à la verticale $v_{\max}$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $z = L(1 - \cos\theta)$ ; $E_{pp} = mgL(1 - \cos\theta)$
       - $E_c = \dfrac{1}{2}mL^2\dot{\theta}^2$ ; $v_{\max} = \sqrt{2gL(1 - \cos\theta_0)}$.
       - Hypothèse : fil inextensible et de masse négligeable.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Calculer $v_{\max}$ au point bas* pour $\theta_0 = 60^\circ$ et vérifier $E_c(\theta=0) = E_{pp}(\theta_0)$.
       2. *Observer l'amortissement progressif* de $E_m$ en activant le frottement de l'air.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 5. `1bac-phys-energie-interne-transfert-thermique` — Travail et énergie interne – Énergie thermique et transfert thermique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM` (profondeur et place `S1`/`S2` variables selon la programmation annuelle)
   - **Semestre** : `S1`
   - **Unité / Domaine** : Physique — Énergie & Thermique
   - **Titre officiel FR** : Travail et énergie interne – Énergie thermique et transfert thermique
   - **Titre officiel AR** : الشغل والطاقة الداخلية – الطاقة الحرارية والانتقال الحراري
   - **ID** : `1bac-phys-energie-interne-transfert-thermique`
   - **Statut** : `to-verify` *(intitulé exact et maintien/volume horaire distinct entre Sc. Ex et SM selon les notes ministérielles)*

2. **Objectifs pédagogiques & concepts clés**
   - Relier la variation d'énergie interne $\Delta U$ d'un système au travail $W$ et à la chaleur $Q$ échangés : $\Delta U = W + Q$.
   - Calculer la quantité de chaleur sans changement d'état ($Q = m c \Delta T$) et avec changement d'état ($Q = m L$).
   - Appliquer le principe de conservation de l'énergie dans une enceinte adiabatique (calorimètre) : $\sum Q_i = 0$.

3. **Cartographie des expériences / TP simulables**

   - **TP 5.1 — Calorimétrie : température d'équilibre thermique d'un mélange**
     - **Hypothèse / Problématique** : Quelle est la température finale d'équilibre lorsqu'on mélange deux corps à des températures initiales différentes dans une enceinte adiabatique ?
     - **Matériel virtuel à modéliser en 3D** : Calorimètre low-poly isolé (double paroi + couvercle), thermomètre numérique, agitateur, bécher d'eau chaude/froide ou bloc métallique (Cu, Al, Fe), balance.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Masse d'eau $m_1$ : $\text{kg}$, $[0{,}05\ ;\ 1{,}0]$
       - Température initiale eau $T_1$ : $^\circ\text{C}$, $[5\ ;\ 90]$
       - Matériau du solide (Cu : $385$, Al : $897$, Fe : $450$, Eau : $4185\ \text{J}\cdot\text{kg}^{-1}\cdot\text{K}^{-1}$)
       - Masse du corps ajouté $m_2$ : $\text{kg}$, $[0{,}05\ ;\ 1{,}0]$
       - Température initiale $T_2$ : $^\circ\text{C}$, $[5\ ;\ 200]$
       - Capacité thermique du calorimètre $C_{\text{cal}}$ : $\text{J}\cdot\text{K}^{-1}$, $[0\ ;\ 200]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Température d'équilibre $T_{\text{eq}}$ ($^\circ\text{C}$ / $\text{K}$), chaleurs échangées $Q_1, Q_2, Q_{\text{cal}}$ ($\text{J}$).
       - Courbes $T_1(t)$ et $T_2(t)$ convergeant vers $T_{\text{eq}}$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $Q = m\,c\,(T_f - T_i)$ ; $Q_{\text{cal}} = C_{\text{cal}}\,(T_f - T_i)$
       - $\sum Q_i = 0 \implies T_{\text{eq}} = \dfrac{(m_1 c_1 + C_{\text{cal}})T_1 + m_2 c_2 T_2}{m_1 c_1 + C_{\text{cal}} + m_2 c_2}$.
       - Hypothèses : enceinte parfaitement adiabatique, aucun changement d'état.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Identification d'un métal inconnu* par mesure de $T_{\text{eq}}$ et calcul de $c_2$.
       2. *Fusion d'un glaçon* dans de l'eau tiède : intégration de $Q_{\text{fusion}} = m L_f$ avec $L_f = 3{,}34\times 10^5\ \text{J}\cdot\text{kg}^{-1}$.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `to-verify`

---

### Unité 2 : Électrostatique, Électricité & Magnétisme (الكهرساكن، الكهرباء والمغناطيسية)

---

#### 6. `1bac-phys-champ-electrostatique` — Champ électrostatique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `SM uniquement`
   - **Semestre** : `S1` (parfois début `S2` selon la progression académique)
   - **Unité / Domaine** : Physique — Électrostatique
   - **Titre officiel FR** : Champ électrostatique
   - **Titre officiel AR** : المجال الكهرساكن
   - **ID** : `1bac-phys-champ-electrostatique`
   - **Statut** : `to-verify` *(positionnement exact S1 vs S2 en SM selon répartition annuelle)*

2. **Objectifs pédagogiques & concepts clés**
   - Définir le vecteur champ électrostatique $\vec{E} = \dfrac{\vec{F}}{q}$ et son unité SI ($\text{N}\cdot\text{C}^{-1}$ ou $\text{V}\cdot\text{m}^{-1}$).
   - Connaître la loi de Coulomb et le champ créé par une charge ponctuelle : $E = k\dfrac{|q|}{r^2}$.
   - Représenter les lignes de champ et le principe de superposition $\vec{E} = \sum \vec{E}_i$.
   - Décrire le champ électrostatique uniforme entre deux armatures planes parallèles ($E = \dfrac{U}{d}$).

3. **Cartographie des expériences / TP simulables**

   - **TP 6.1 — Cartographie du champ électrostatique créé par une ou plusieurs charges ponctuelles**
     - **Hypothèse / Problématique** : Quelle est la topographie des lignes de champ créées par un système de charges ponctuelles et comment s'applique le principe de superposition ?
     - **Matériel virtuel à modéliser en 3D** : Espace quadrillé 3D/2D avec charges ponctuelles déplaçables ($q_1, q_2$), sonde de champ électrique (flèche vectorielle $\vec{E}$), générateur de lignes de champ.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Charge $q_1$ : $\text{nC}$, $[-100\ ;\ +100]$
       - Charge $q_2$ : $\text{nC}$, $[-100\ ;\ +100]$
       - Distance $d$ entre charges : $\text{m}$, $[0{,}1\ ;\ 2{,}0]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Norme $E$ ($\text{V}\cdot\text{m}^{-1}$), composantes $(E_x, E_y)$, force $\vec{F} = q_{\text{test}}\vec{E}$ ($\text{N}$).
       - Visualisation des lignes de champ (sortantes de $+$, entrantes vers $-$) et du point de champ nul (si charges de même signe).
     - **Modèle mathématique & équations exactes (SI)** :
       - $\vec{E}_i = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q_i}{r_i^2}\vec{u}_i$ avec $k = \dfrac{1}{4\pi\varepsilon_0} \approx 8{,}99\times 10^9\ \text{N}\cdot\text{m}^2\cdot\text{C}^{-2}$
       - $\vec{E}(M) = \sum_i \vec{E}_i(M)$ ; $\vec{F} = q\vec{E}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Dipôle électrostatique ($+q, -q$)* : visualiser la symétrie des lignes de champ.
       2. *Deux charges identiques ($+q, +q$)* : localiser le point médiateur où $\vec{E} = \vec{0}$.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `to-verify`

---

#### 7. `1bac-phys-energie-potentielle-electrostatique` — Énergie potentielle d'une charge dans un champ électrostatique uniforme

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `SM uniquement`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Électrostatique
   - **Titre officiel FR** : Énergie potentielle d'une charge électrique dans un champ électrostatique uniforme
   - **Titre officiel AR** : طاقة الوضع الكهرساكنة لشحنة كهربائية في مجال كهرساكن منتظم
   - **ID** : `1bac-phys-energie-potentielle-electrostatique`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Exprimer le travail de la force électrostatique dans un champ uniforme : $W_{AB}(\vec{F}_e) = q\,\vec{E}\cdot\overrightarrow{AB} = q(V_A - V_B)$.
   - Définir le potentiel électrostatique $V$, la tension $U_{AB} = V_A - V_B = E\cdot d$, et les surfaces équipotentielles.
   - Définir l'énergie potentielle électrostatique $E_{pe} = qV + C$ et appliquer la conservation de l'énergie totale $E = E_c + E_{pe}$.

3. **Cartographie des expériences / TP simulables**

   - **TP 7.1 — Mouvement et accélération d'une particule chargée entre deux armatures planes (canon à électrons)**
     - **Hypothèse / Problématique** : Quelle vitesse finale acquiert une particule chargée accélérée par une tension $U$ entre deux plaques parallèles ?
     - **Matériel virtuel à modéliser en 3D** : Enceinte sous vide low-poly avec deux armatures métalliques parallèles ($P_1, P_2$) distantes de $d$, alimentation HT réglable $U$, source d'électrons/protons, lignes de champ $\vec{E}$ et plans équipotentiels.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Tension $U$ : $\text{V}$, $[0\ ;\ 5000]$
       - Distance entre plaques $d$ : $\text{m}$, $[0{,}01\ ;\ 0{,}20]$
       - Particule : électron ($q = -e$, $m_e$), proton ($q = +e$, $m_p$), ion $\text{He}^{2+}$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Champ $E = U/d$ ($\text{V}\cdot\text{m}^{-1}$), énergie cinétique acquise en $\text{J}$ et en $\text{eV}$, vitesse finale $v_f$ ($\text{m}\cdot\text{s}^{-1}$).
       - Courbes $E_c(x)$, $E_{pe}(x)$ et $E_{\text{tot}}(x)$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $E = \dfrac{U}{d}$ ; $W_{AB}(\vec{F}_e) = q(V_A - V_B) = |q|\,U$
       - Conservation : $\dfrac{1}{2}mv_B^2 - \dfrac{1}{2}mv_A^2 = |q|\,U$ ; $1\ \text{eV} = 1{,}60\times 10^{-19}\ \text{J}$.
       - Hypothèses : vide parfait, poids de la particule négligé devant la force électrostatique, mécanique non relativiste ($v \ll c$).
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Accélération d'un électron sous $U = 1000\ \text{V}$* : vérifier $E_c = 1000\ \text{eV}$ et $v \approx 1{,}87\times 10^7\ \text{m}\cdot\text{s}^{-1}$.
       2. *Inversion de polarité* : freinage puis rebroussement de la particule.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 8. `1bac-phys-transfert-energie-circuit` — Transfert d'énergie dans un circuit électrique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Électricité
   - **Titre officiel FR** : Transfert d'énergie dans un circuit électrique
   - **Titre officiel AR** : انتقال الطاقة في دارة كهربائية
   - **ID** : `1bac-phys-transfert-energie-circuit`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Calculer la puissance $P = U\cdot I$ et l'énergie électrique $W = U\cdot I\cdot\Delta t$ transférées par un dipôle.
   - Appliquer la loi de Joule ($P_J = R I^2$) aux conducteurs ohmiques.
   - Modéliser un générateur ($U_{PN} = E - rI$, rendement $\rho_g = 1 - \frac{rI}{E}$) et un récepteur actif ($U_{AB} = E' + r'I$, rendement $\rho_r = \frac{E'}{E' + r'I}$).

3. **Cartographie des expériences / TP simulables**

   - **TP 8.1 — Bilan énergétique et rendement d'un circuit (Générateur + Moteur / Électrolyseur + Résistance)**
     - **Hypothèse / Problématique** : Comment se répartit la puissance électrique engendrée par un générateur entre puissance utile et pertes par effet Joule ?
     - **Matériel virtuel à modéliser en 3D** : Circuit série low-poly sur paillasse : générateur $(E, r)$, moteur/électrolyseur $(E', r')$, rhéostat/résistance $R$, ampèremètre, voltmètre, fils de connexion.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - f.é.m. $E$ : $\text{V}$, $[1\ ;\ 24]$
       - Résistance interne $r$ : $\Omega$, $[0\ ;\ 10]$
       - f.c.é.m. $E'$ : $\text{V}$, $[0\ ;\ 18]$
       - Résistance interne récepteur $r'$ : $\Omega$, $[0\ ;\ 10]$
       - Résistance série $R$ : $\Omega$, $[0\ ;\ 50]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Intensité $I$ ($\text{A}$), tensions $U_{PN}, U_{AB}, U_R$ ($\text{V}$), puissances $P_g, P_u, P_J$ ($\text{W}$), rendements $\rho_g, \rho_r, \rho_{\text{global}}$.
       - Diagramme de Sankey simplifié des flux d'énergie.
     - **Modèle mathématique & équations exactes (SI)** :
       - Loi de Pouillet : $I = \dfrac{E - E'}{r + r' + R}$ (si $E > E'$, sinon $I = 0$)
       - $P_{\text{eng}} = E\,I = P_u + P_{J,\text{tot}} = E'I + (r + r' + R)I^2$
       - $\rho_{\text{global}} = \dfrac{E'}{E}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Moteur bloqué ($E' = 0$)* : observer la forte hausse de $I$ et l'échauffement par effet Joule.
       2. *Optimisation du rendement* en faisant varier $R$.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 9. `1bac-phys-comportement-global-circuit` — Comportement global d'un circuit électrique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Électricité
   - **Titre officiel FR** : Comportement global d'un circuit électrique
   - **Titre officiel AR** : التصرف العام لدارة كهربائية
   - **ID** : `1bac-phys-comportement-global-circuit`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Analyser un circuit série contenant générateur, récepteur actif et conducteurs ohmiques par la loi de Pouillet.
   - Déterminer le point de fonctionnement par intersection des caractéristiques $U = f(I)$.
   - Étudier le bilan global de puissance et les conditions de transfert maximal de puissance ($R = r$).

3. **Cartographie des expériences / TP simulables**

   - **TP 9.1 — Point de fonctionnement et transfert maximal de puissance**
     - **Hypothèse / Problématique** : Pour quelle valeur de la résistance de charge $R$ la puissance transférée par un générateur réel est-elle maximale ?
     - **Matériel virtuel à modéliser en 3D** : Générateur $(E, r)$, résistance variable $R$ (boîte à décades), ampèremètre, voltmètre et module traceur de courbe $U(I)$ et $P(R)$.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - $E$ : $\text{V}$, $[3\ ;\ 24]$
       - $r$ : $\Omega$, $[1\ ;\ 20]$
       - $R$ : $\Omega$, $[0\ ;\ 100]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - $I$ ($\text{A}$), $U$ ($\text{V}$), $P_{\text{charge}} = UI = RI^2$ ($\text{W}$), rendement $\rho = \dfrac{R}{R+r}$.
       - Intersection graphique $U_g(I) \cap U_R(I)$ et courbe en cloche $P_{\text{charge}}(R)$ présentant un maximum en $R = r$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $I = \dfrac{E}{R+r}$ ; $P_{\text{charge}} = \dfrac{E^2 R}{(R+r)^2}$ ; $P_{\max} = \dfrac{E^2}{4r}$ atteinte pour $R = r$ (rendement $\rho = 50\%$).
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Relever la courbe $P(R)$* pour $E = 12\ \text{V}, r = 4\ \Omega$ et repérer le maximum à $R = 4\ \Omega$ ($P_{\max} = 9\ \text{W}$).
       2. *Comparer le point de fonctionnement* entre une charge ohmique $R$ et un électrolyseur $(E', r')$.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 10. `1bac-phys-champ-magnetique` — Le champ magnétique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Magnétisme
   - **Titre officiel FR** : Le champ magnétique
   - **Titre officiel AR** : المجال المغناطيسي
   - **ID** : `1bac-phys-champ-magnetique`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Mettre en évidence un champ magnétique par une aiguille aimantée et tracer les spectres magnétiques (aimant droit, aimant en U).
   - Connaître les caractéristiques du vecteur champ magnétique $\vec{B}$ (direction, sens S $\to$ N, norme en Tesla $\text{T}$).
   - Appliquer le principe de superposition vectorielle $\vec{B} = \vec{B}_1 + \vec{B}_2$ (notamment avec le champ magnétique terrestre).

3. **Cartographie des expériences / TP simulables**

   - **TP 10.1 — Spectre magnétique et superposition de deux champs magnétiques**
     - **Hypothèse / Problématique** : Comment s'oriente une aiguille aimantée soumise simultanément à deux aimants ou à un aimant et au champ magnétique terrestre ?
     - **Matériel virtuel à modéliser en 3D** : Table de laboratoire avec aimants droit et en U déplaçables/rotatifs, nuage de limaille de fer virtuelle, boussole/aiguille aimantée pivotante, teslamètre virtuel.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Intensité du champ magnétique de l'aimant $B_1$ : $\text{mT}$, $[0\ ;\ 50]$
       - Angle d'orientation de l'aimant $\alpha$ : $\text{deg}$, $[0\ ;\ 360]$
       - Champ terrestre horizontal $B_h$ : $\mu\text{T}$, $[0\ ;\ 100]$ (défaut $20\ \mu\text{T}$)
     - **Grandeurs mesurables / observables (Outputs)** :
       - Vecteurs $\vec{B}_1, \vec{B}_h, \vec{B}_{\text{tot}}$, angle de déviation $\theta$ de la boussole, spectre de lignes de champ.
     - **Modèle mathématique & équations exactes (SI)** :
       - $\vec{B} = \vec{B}_1 + \vec{B}_2$ ; si $\vec{B}_1 \perp \vec{B}_h$ : $\tan\theta = \dfrac{B_1}{B_h}$ et $B = \sqrt{B_1^2 + B_h^2}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Spectre d'un aimant droit vs aimant en U* : identifier la zone de champ uniforme entre les branches du U.
       2. *Superposition orthogonale* : retrouver la norme d'un champ inconnu à partir de l'angle de déviation de la boussole.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 11. `1bac-phys-champ-magnetique-courant` — Champ magnétique créé par un courant électrique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Magnétisme
   - **Titre officiel FR** : Champ magnétique créé par un courant électrique
   - **Titre officiel AR** : المجال المغناطيسي المحدث من طرف تيار كهربائي
   - **ID** : `1bac-phys-champ-magnetique-courant`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Déterminer le sens de $\vec{B}$ par la règle de la main droite / du bonhomme d'Ampère / du tire-bouchon.
   - Connaître et appliquer les expressions de $B$ pour :
     - fil rectiligne infini : $B = \dfrac{\mu_0 I}{2\pi d}$
     - bobine plate : $B = \dfrac{\mu_0 N I}{2R}$
     - solénoïde long : $B = \mu_0 \dfrac{N}{L} I = \mu_0 n I$.

3. **Cartographie des expériences / TP simulables**

   - **TP 11.1 — Exploration du champ magnétique créé par un solénoïde, une bobine plate et un fil rectiligne**
     - **Hypothèse / Problématique** : De quels paramètres géométriques et électriques dépend l'intensité du champ magnétique créé par un courant ?
     - **Matériel virtuel à modéliser en 3D** : Sélecteur de géométrie (fil rectiligne vertical, bobine plate, solénoïde long), alimentation stabilisée réglable en courant $I$ et polarité, sonde de teslamètre mobile le long de l'axe, lignes de champ 3D.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Intensité du courant $I$ : $\text{A}$, $[-10\ ;\ +10]$
       - Distance $d$ (fil) ou rayon $R$ (bobine) : $\text{m}$, $[0{,}01\ ;\ 0{,}25]$
       - Nombre de spires $N$ : sans unité, $[10\ ;\ 1000]$
       - Longueur du solénoïde $L$ : $\text{m}$, $[0{,}10\ ;\ 1{,}00]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Champ $B$ ($\text{mT}$), profil spatial $B(x)$ à l'intérieur et à l'extérieur du solénoïde, inversion visuelle du sens de $\vec{B}$ quand $I < 0$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m}\cdot\text{A}^{-1}$
       - Fil infini : $B = \dfrac{\mu_0 I}{2\pi d}$ ; Bobine plate : $B = \dfrac{\mu_0 N I}{2R}$ ; Solénoïde long ($L \gg R$) : $B = \mu_0 \dfrac{N}{L} I$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Vérifier la proportionnalité $B \propto I$* à l'intérieur du solénoïde.
       2. *Déplacer la sonde le long de l'axe d'un solénoïde* : observer le plateau uniforme central et la chute aux extrémités.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 12. `1bac-phys-forces-electromagnetiques-laplace` — Les forces électromagnétiques – Loi de Laplace

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Électromagnétisme
   - **Titre officiel FR** : Les forces électromagnétiques – Loi de Laplace
   - **Titre officiel AR** : القوى الكهرمغناطيسية – قانون لابلاص
   - **ID** : `1bac-phys-forces-electromagnetiques-laplace`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Énoncer la loi de Laplace : $\vec{F} = I\,\vec{\ell} \wedge \vec{B}$, norme $F = B\,I\,\ell\sin\alpha$.
   - Déterminer le sens de la force électromagnétique par la règle de la main droite.
   - Comprendre le principe des applications : rails de Laplace, roue de Barlow, haut-parleur, moteur électrique.

3. **Cartographie des expériences / TP simulables**

   - **TP 12.1 — Rails de Laplace**
     - **Hypothèse / Problématique** : Quels facteurs contrôlent la direction, le sens et l'intensité de la force subie par une tige conductrice parcourue par un courant dans un champ magnétique ?
     - **Matériel virtuel à modéliser en 3D** : Deux rails parallèles en laiton, tige conductrice cylindrique roulante de longueur $\ell$, aimant en U produisant un champ $\vec{B}$ orientable, générateur à courant réglable et inversible, vecteurs 3D ($\vec{I}, \vec{B}, \vec{F}$).
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Intensité du courant $I$ : $\text{A}$, $[-10\ ;\ +10]$
       - Champ magnétique $B$ : $\text{T}$, $[-0{,}5\ ;\ +0{,}5]$
       - Longueur immergée $\ell$ : $\text{m}$, $[0{,}02\ ;\ 0{,}20]$
       - Angle $\alpha = (\vec{\ell}, \vec{B})$ : $\text{deg}$, $[0\ ;\ 180]$
       - Masse de la tige $m$ : $\text{kg}$, $[0{,}01\ ;\ 0{,}20]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Force de Laplace $F$ ($\text{N}$), accélération $a = F/m$ ($\text{m}\cdot\text{s}^{-2}$), position $x(t)$ et vitesse $v(t)$ de la tige.
       - Trièdre direct dynamique $(\vec{\ell}, \vec{B}, \vec{F})$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $\vec{F} = I\,\vec{\ell} \wedge \vec{B}$ ; $F = |I|\,|B|\,\ell\,\sin\alpha$.
       - Hypothèses : champ uniforme sur la portion $\ell$, frottements de roulement négligés.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Inverser le sens du courant $I$* (ou retourner l'aimant) : observer l'inversion de sens du mouvement.
       2. *Rendre $\vec{\ell} \parallel \vec{B}$ ($\alpha = 0^\circ$)* : constater $F = 0$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

   - **TP 12.2 — Tige suspendue en équilibre (balance magnétique / Cotton)**
     - **Hypothèse / Problématique** : Comment mesurer un champ magnétique $B$ inconnu à partir de l'angle d'inclinaison d'une tige suspendue ?
     - **Matériel virtuel à modéliser en 3D** : Tige conductrice suspendue par deux fils fins entre les pôles d'un aimant en U, rapporteur d'angle $\theta$, source de courant.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - $I$ : $\text{A}$, $[0\ ;\ 8]$ ; $B$ : $\text{T}$, $[0\ ;\ 0{,}2]$ ; $m$ : $\text{kg}$, $[0{,}01\ ;\ 0{,}10]$ ; $\ell$ : $\text{m}$, $[0{,}02\ ;\ 0{,}15]$.
     - **Grandeurs mesurables / observables (Outputs)** :
       - Angle d'équilibre $\theta$ ($\text{deg}$), force de Laplace $F$ ($\text{N}$), poids $P$ ($\text{N}$).
     - **Modèle mathématique & équations exactes (SI)** :
       - Équilibre : $\tan\theta = \dfrac{F}{P} = \dfrac{B I \ell}{m g}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Tracer $\tan\theta = f(I)$* pour déterminer expérimentalement $B$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `verified`

---

### Unité 3 : Optique géométrique (البصريات الهندسية)

---

#### 13. `1bac-phys-visibilite-objet` — Visibilité d'un objet

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Optique géométrique
   - **Titre officiel FR** : Visibilité d'un objet
   - **Titre officiel AR** : قابلية رؤية شيء
   - **ID** : `1bac-phys-visibilite-objet`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Énoncer les conditions de visibilité d'un objet (diffusion/émission de lumière + propagation rectiligne jusqu'à l'œil sans obstacle opaque).
   - Définir le champ visuel à travers un diaphragme/fenêtre.

3. **Cartographie des expériences / TP simulables**

   - **TP 13.1 — Condition de visibilité et zone d'ombre / champ visuel**
     - **Hypothèse / Problématique** : Quelles régions de l'espace sont visibles par un observateur à travers une ouverture donnée ?
     - **Matériel virtuel à modéliser en 3D** : Observateur (œil symbolisé), écran opaque avec ouverture rectangulaire/circulaire réglable, objets ponctuels/étendus à déplacer, faisceaux lumineux droits.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Position de l'œil $x_O, y_O$ : $\text{m}$, $[0{,}2\ ;\ 2{,}0]$
       - Largeur de l'ouverture $a$ : $\text{m}$, $[0{,}05\ ;\ 0{,}80]$
       - Distance de l'objet à l'écran : $\text{m}$, $[0{,}2\ ;\ 3{,}0]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Cône de visibilité surligné, indication booléenne `Visible / Masqué` pour chaque objet.
     - **Modèle mathématique & équations exactes (SI)** :
       - Propagation rectiligne + théorème de Thalès pour les limites du champ visuel.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Rapprocher l'œil de la fenêtre* pour observer l'élargissement du champ visuel.
     - **Mode de représentation recommandé** : `2D-schematique`
     - **Niveau de priorité / faisabilité** : `P3`
     - **Statut de vérification** : `verified`

---

#### 14. `1bac-phys-miroir-plan` — Images formées par un miroir plan

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Optique géométrique
   - **Titre officiel FR** : Images formées par un miroir plan
   - **Titre officiel AR** : الصور المحصل عليها بواسطة مرآة مستوية
   - **ID** : `1bac-phys-miroir-plan`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Appliquer les lois de Descartes de la réflexion ($i_1 = i_2$).
   - Construire l'image virtuelle $A'B'$ symétrique de l'objet $AB$ par rapport au plan du miroir.
   - Déterminer le champ de vision d'un miroir plan.

3. **Cartographie des expériences / TP simulables**

   - **TP 14.1 — Lois de la réflexion et construction de l'image par un miroir plan**
     - **Hypothèse / Problématique** : Où se forme l'image d'un objet dans un miroir plan et quelle partie de l'espace l'observateur peut-il y voir ?
     - **Matériel virtuel à modéliser en 3D** : Miroir plan vertical gradué, source laser orientable, rapporteur virtuel centré sur le point d'incidence, objet flèche $AB$, œil mobile et rayons incidents/réfléchis/prolongements en pointillés.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Angle d'incidence $i$ : $\text{deg}$, $[0\ ;\ 85]$
       - Position de l'objet $d$ : $\text{m}$, $[0{,}2\ ;\ 3{,}0]$
       - Largeur du miroir $L$ : $\text{m}$, $[0{,}2\ ;\ 2{,}0]$
       - Angle de rotation du miroir $\alpha$ : $\text{deg}$, $[-45\ ;\ +45]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Angle de réflexion $i'$ ($\text{deg}$), angle de rotation du rayon réfléchi $2\alpha$, distance image-miroir $d' = d$, zone de champ du miroir.
     - **Modèle mathématique & équations exactes (SI)** :
       - $i' = i$ ; $\overline{HA'} = -\overline{HA}$ ; rotation du miroir de $\alpha \implies$ rotation du rayon réfléchi de $2\alpha$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Faire tourner le miroir de $15^\circ$* et vérifier que le rayon réfléchi tourne de $30^\circ$.
       2. *Déterminer la hauteur minimale d'un miroir* pour se voir en entier (moitié de la taille).
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 15. `1bac-phys-lentille-mince-convergente` — Images formées par une lentille mince convergente

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Optique géométrique
   - **Titre officiel FR** : Images formées par une lentille mince convergente
   - **Titre officiel AR** : الصور المحصل عليها بواسطة عدسة رقيقة مجمعة
   - **ID** : `1bac-phys-lentille-mince-convergente`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Tracer les 3 rayons particuliers d'une lentille mince convergente (centre optique $O$, parallèle à l'axe passant par $F'$, passant par $F$ ressortant parallèle).
   - Appliquer la relation de conjugaison de Descartes $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'} = C$.
   - Appliquer la relation de grandissement $\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$ et caractériser l'image (réelle/virtuelle, droite/renversée, agrandie/réduite).

3. **Cartographie des expériences / TP simulables**

   - **TP 15.1 — Banc d'optique : relation de conjugaison et grandissement d'une lentille mince convergente**
     - **Hypothèse / Problématique** : Comment évoluent la position, la nature et la taille de l'image lorsque l'objet s'approche du foyer objet $F$ puis le dépasse ?
     - **Matériel virtuel à modéliser en 3D** : Banc optique gradué, objet lumineux $AB$ (flèche/F éclairé), lentille convergente interchangeable sur cavalier, écran dépoli coulissant, 3 rayons remarquables colorés + prolongements virtuels.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Distance focale $f'$ : $\text{m}$, $[0{,}05\ ;\ 0{,}50]$ (ou vergence $C \in [2\ ;\ 20]\ \delta$)
       - Position algébrique de l'objet $\overline{OA}$ : $\text{m}$, $[-1{,}50\ ;\ -0{,}02]$
       - Taille de l'objet $\overline{AB}$ : $\text{m}$, $[0{,}01\ ;\ 0{,}15]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - $\overline{OA'}$ ($\text{m}$), $\overline{A'B'}$ ($\text{m}$), grandissement $\gamma$, nature (`Réelle` / `Virtuelle`), sens (`Droite` / `Renversée`).
       - Flou dynamique sur l'écran tant que la position de l'écran $\ne \overline{OA'}$.
       - Droite $\dfrac{1}{\overline{OA'}} = f\left(\dfrac{1}{\overline{OA}}\right)$ permettant de retrouver $C = 1/f'$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'} = C$ ($\text{dioptrie }\delta = \text{m}^{-1}$)
       - $\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$.
       - Hypothèses : conditions de Gauss (rayons paraxiaux, faibles inclinaisons).
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Objet à $2f'$* : observer l'image réelle, renversée et de même grandeur ($\gamma = -1$).
       2. *Objet entre $F$ et $O$* : image virtuelle, droite et agrandie (fonctionnement de la loupe).
       3. *Détermination graphique de $f'$* par régression affine de $1/\overline{OA'}$ en fonction de $1/\overline{OA}$.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 16. `1bac-phys-instruments-optique` — Quelques instruments d'optique (la loupe, le microscope)

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `SM & Sc. Ex` *(étendue exacte des instruments traités variable selon filière)*
   - **Semestre** : `S2`
   - **Unité / Domaine** : Physique — Optique géométrique
   - **Titre officiel FR** : Quelques instruments d'optique (la loupe, le microscope)
   - **Titre officiel AR** : بعض الأجهزة البصرية (المكبرة، المجهر)
   - **ID** : `1bac-phys-instruments-optique`
   - **Statut** : `to-verify` *(la loupe est commune ; le microscope complet et l'œil sont approfondis selon les orientations SM/Sc. Ex)*

2. **Objectifs pédagogiques & concepts clés**
   - Comprendre le principe optique de la loupe (grossissement commercial $G_c = \dfrac{C}{4} = \dfrac{0{,}25}{f'}$ et puissance intrinsèque $P_i = C = \dfrac{1}{f'}$).
   - Comprendre le principe d'association objectif + oculaire d'un microscope ($G = |\gamma_1|\cdot G_2$).

3. **Cartographie des expériences / TP simulables**

   - **TP 16.1 — Loupe et grossissement angulaire**
     - **Hypothèse / Problématique** : Quel grossissement obtient-on lorsqu'un objet est placé au foyer objet d'une loupe ?
     - **Matériel virtuel à modéliser en 3D** : Loupe (lentille convergente de courte focale $f' \le 10\ \text{cm}$), objet minuscule $AB$, œil virtuel, tracé de l'image rejetée à l'infini et angle apparent $\theta'$.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Distance focale $f'$ : $\text{m}$, $[0{,}02\ ;\ 0{,}15]$
       - Distance objet-loupe $|\overline{OA}|$ : $\text{m}$, $[0{,}01\ ;\ 0{,}15]$
       - Taille de l'objet $AB$ : $\text{m}$, $[0{,}001\ ;\ 0{,}010]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Angle apparent $\theta'$ ($\text{rad}$), angle à l'œil nu à $d_m = 0{,}25\ \text{m}$ ($\theta$), puissance $P = \theta'/AB$ ($\text{rad}\cdot\text{m}^{-1}$), grossissement $G = \theta'/\theta$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $P_i = \dfrac{1}{f'} = C$ ; $G_c = \dfrac{d_m}{f'} = \dfrac{0{,}25}{f'}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Observer la différence entre puissance $P$ et grossissement commercial $G_c$* pour une loupe de $f' = 5\ \text{cm}$ ($P_i = 20\ \delta$, $G_c = 5$).
     - **Mode de représentation recommandé** : `2D-schematique`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `to-verify`

---
## PARTIE II — CHIMIE (الكيمياء)

### Unité 1 : La mesure en chimie & Transformations en solution aqueuse (`S1`)

---

#### 17. `1bac-chim-importance-mesure` — Importance de la mesure en chimie & Grandeurs physiques liées à la quantité de matière

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — La mesure en chimie
   - **Titre officiel FR** : Importance de la mesure en chimie – Grandeurs physiques liées à la quantité de matière
   - **Titre officiel AR** : أهمية القياس في الكيمياء – المقادير الفيزيائية المرتبطة بكمية المادة
   - **ID** : `1bac-chim-importance-mesure`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Relier la quantité de matière $n$ ($\text{mol}$) à la masse $m$ ($n = m/M$), au volume d'un gaz ($n = V/V_m$) et aux grandeurs d'état d'un gaz parfait ($PV = nRT$).
   - Exploiter la masse volumique $\rho$, la densité $d$ et la concentration molaire $C = n/V$.

3. **Cartographie des expériences / TP simulables**

   - **TP 17.1 — Vérification de la loi des gaz parfaits et détermination de $V_m$**
     - **Hypothèse / Problématique** : Comment la pression, le volume et la température gouvernent-ils la quantité de matière d'un gaz ?
     - **Matériel virtuel à modéliser en 3D** : Piston/seringue graduée étanche reliée à un manomètre numérique et un thermomètre, bain thermostaté, particules gazeuses animées (modèle cinétique low-poly).
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Quantité de matière $n$ : $\text{mol}$, $[0{,}01\ ;\ 0{,}50]$
       - Température $T$ : $\text{K}$, $[250\ ;\ 450]$
       - Volume $V$ : $\text{L}$, $[0{,}5\ ;\ 10{,}0]$ (converti en $\text{m}^3$ en SI)
     - **Grandeurs mesurables / observables (Outputs)** :
       - Pression $P$ ($\text{Pa}$ et $\text{hPa}$), volume molaire $V_m = V/n$ ($\text{L}\cdot\text{mol}^{-1}$), produit $PV/(nT)$ comparé à $R$.
       - Courbe isotherme $P = f(V)$ (loi de Boyle-Mariotte) et $P = f(1/V)$ (droite).
     - **Modèle mathématique & équations exactes (SI)** :
       - $P\cdot V = n\cdot R\cdot T$ avec $R = 8{,}314\ \text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, $P$ en $\text{Pa}$, $V$ en $\text{m}^3$, $T$ en $\text{K}$.
       - $V_m = \dfrac{RT}{P}$ ; $n = \dfrac{m}{M} = \dfrac{\rho V}{M}$.
       - Hypothèse : gaz parfait (interactions moléculaires et volume propre négligés).
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Conditions normales ($0^\circ\text{C}$, $1013{,}25\ \text{hPa}$)* : vérifier $V_m \approx 22{,}4\ \text{L}\cdot\text{mol}^{-1}$.
       2. *Compression isotherme à $298\ \text{K}$* : vérifier $P_1 V_1 = P_2 V_2$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 18. `1bac-chim-concentration-electrolytes` — La concentration et les solutions électrolytiques

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — Solutions aqueuses
   - **Titre officiel FR** : La concentration et les solutions électrolytiques
   - **Titre officiel AR** : التركيز والمحاليل الإلكتروليتية
   - **ID** : `1bac-chim-concentration-electrolytes`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Écrire l'équation de dissolution d'un solide ionique dans l'eau (solvatation / hydratation).
   - Distinguer la concentration en soluté apporté $C$ et les concentrations molaires effectives des ions $[X^{z+}]$ et $[Y^{z'-}]$.
   - Vérifier l'électroneutralité d'une solution et maîtriser la dilution ($C_1 V_1 = C_2 V_2$).

3. **Cartographie des expériences / TP simulables**

   - **TP 18.1 — Dissolution d'un solide ionique et dilution d'une solution électrolytique**
     - **Hypothèse / Problématique** : Quelles sont les concentrations effectives des ions en solution lors de la dissolution d'un sel et après dilution ?
     - **Matériel virtuel à modéliser en 3D** : Balance électronique, coupelle de pesée avec solide ionique ($\text{NaCl}$, $\text{CuSO}_4$, $\text{FeCl}_3$, $\text{Al}_2(\text{SO}_4)_3$), fiole jaugée graduée ($100\ \text{mL}$, $250\ \text{mL}$, $500\ \text{mL}$), pissette d'eau distillée, pipette jaugée, zoom microscopique sur les ions hydratés.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Sel choisi : $\text{NaCl}$, $\text{CuSO}_4$, $\text{CaCl}_2$, $\text{FeCl}_3$
       - Masse de solide $m$ : $\text{g}$, $[0{,}1\ ;\ 20{,}0]$
       - Volume de la fiole $V$ : $\text{L}$, $[0{,}05\ ;\ 1{,}00]$
       - Facteur de dilution $F$ : sans unité, $[1\ ;\ 20]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - $C = \dfrac{m}{M V}$ ($\text{mol}\cdot\text{L}^{-1}$ et $\text{mol}\cdot\text{m}^{-3}$), concentrations effectives des cations et anions, intensité de coloration de la solution ($\text{Cu}^{2+}$ bleu, $\text{Fe}^{3+}$ rouille).
     - **Modèle mathématique & équations exactes (SI)** :
       - Pour $A_a B_b(s) \xrightarrow{\text{H}_2\text{O}} a A^{z+}(aq) + b B^{z'-}(aq)$ : $[A^{z+}] = a\,C$ et $[B^{z'-}] = b\,C$.
       - Électroneutralité : $\sum |z_i| [X_i] = \sum |z'_j| [Y_j]$ ; Dilution : $C_i V_i = C_f V_f$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Dissoudre $\text{CaCl}_2$* : vérifier que $[\text{Cl}^-] = 2[\text{Ca}^{2+}] = 2C$.
       2. *Préparer une dilution au dixième* d'une solution de $\text{CuSO}_4$ et observer l'éclaircissement visuel.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 19. `1bac-chim-suivi-transformation-chimique` — Suivi d'une transformation chimique – Bilan de matière

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — La mesure en chimie
   - **Titre officiel FR** : Suivi de l'évolution d'une transformation chimique – Bilan de matière
   - **Titre officiel AR** : تتبع تحول كيميائي – حصيلة المادة
   - **ID** : `1bac-chim-suivi-transformation-chimique`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Établir le tableau d'avancement d'une réaction chimique à l'aide de l'avancement $x$ ($\text{mol}$).
   - Déterminer le réactif limitant et l'avancement maximal $x_{\max}$.
   - Suivre l'évolution d'une réaction par mesure de volume de gaz dégagé ou de pression ($\Delta P = \dfrac{\Delta n_{\text{gaz}} RT}{V}$).

3. **Cartographie des expériences / TP simulables**

   - **TP 19.1 — Suivi manométrique de la réaction $\text{Mg}(s) + 2\text{H}^+(aq) \to \text{Mg}^{2+}(aq) + \text{H}_2(g)$**
     - **Hypothèse / Problématique** : Comment déterminer l'avancement maximal $x_{\max}$ et le réactif limitant en mesurant la pression du dihydrogène dégagé ?
     - **Matériel virtuel à modéliser en 3D** : Ballon/erlenmeyer fermé relié à un manomètre numérique, ruban de magnésium de masse réglable, burette/éprouvette d'acide chlorhydrique, effervescence de bulles $\text{H}_2$, tableau d'avancement dynamique synchronisé.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Masse de magnésium $m(\text{Mg})$ : $\text{g}$, $[0{,}02\ ;\ 0{,}50]$
       - Concentration d'acide $[\text{H}^+]$ : $\text{mol}\cdot\text{L}^{-1}$, $[0{,}1\ ;\ 2{,}0]$
       - Volume d'acide $V_a$ : $\text{mL}$, $[10\ ;\ 100]$
       - Température $T$ : $\text{K}$, $[280\ ;\ 330]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Pression $P(t)$ ($\text{Pa}$ / $\text{hPa}$), volume $V(\text{H}_2)$ ($\text{mL}$), avancement $x(t)$ ($\text{mol}$), $x_{\max}$ et identification du réactif limitant.
       - Courbes $n_i = f(x)$ pour tous les réactifs et produits.
     - **Modèle mathématique & équations exactes (SI)** :
       - $x_{\max} = \min\left(\dfrac{n_0(\text{Mg})}{1},\ \dfrac{n_0(\text{H}^+)}{2}\right)$
       - $n(\text{H}_2) = x = \dfrac{(P - P_0)\,V_{\text{gaz}}}{R\,T}$.
       - Hypothèses : gaz parfait, volume gazeux constant, transformation totale.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Acide en excès* : vérifier que tout le magnésium disparaît.
       2. *Magnésium en excès* : observer le résidu solide restant au fond du ballon à la fin du dégagement.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 20. `1bac-chim-conductance-conductivite` — Conductance et conductivité

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — La mesure en chimie
   - **Titre officiel FR** : Détermination des quantités de matière en solution par une mesure physique : Conductance et conductivité
   - **Titre officiel AR** : تحديد كمية المادة في محلول بواسطة قياس فيزيائي : المواصلة والموصلية
   - **ID** : `1bac-chim-conductance-conductivite`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Définir la conductance $G = \dfrac{I}{U} = \dfrac{1}{R}$ ($\text{S}$, siemens) et sa relation géométrique $G = \sigma \dfrac{S}{L}$.
   - Définir la conductivité $\sigma$ ($\text{S}\cdot\text{m}^{-1}$) et appliquer la loi de Kohlrausch : $\sigma = \sum \lambda_i [X_i]$ (avec $[X_i]$ impérativement en $\text{mol}\cdot\text{m}^{-3}$).
   - Exploiter une courbe d'étalonnage $G = f(C)$ ou $\sigma = f(C)$ pour déterminer une concentration inconnue.

3. **Cartographie des expériences / TP simulables**

   - **TP 20.1 — Mesure de conductance et courbe d'étalonnage conductimétrique**
     - **Hypothèse / Problématique** : Comment la géométrie de la cellule et la concentration ionique influencent-elles la conductance et la conductivité d'une solution aqueuse ?
     - **Matériel virtuel à modéliser en 3D** : Bécher sur agitateur magnétique, cellule conductimétrique (deux plaques métalliques de surface $S$ et écartement $L$ réglables), GBF (tension sinusoïdale basse fréquence), ampèremètre, voltmètre, conductimètre numérique.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Électrolyte : $\text{NaCl}$, $\text{KCl}$, $\text{HCl}$, $\text{NaOH}$
       - Concentration $C$ : $\text{mmol}\cdot\text{L}^{-1}$ ($\equiv \text{mol}\cdot\text{m}^{-3}$), $[0{,}5\ ;\ 20{,}0]$
       - Surface des plaques $S$ : $\text{cm}^2$, $[0{,}5\ ;\ 4{,}0]$
       - Distance entre plaques $L$ : $\text{cm}$, $[0{,}5\ ;\ 3{,}0]$
       - Tension efficace $U$ : $\text{V}$, $[0{,}5\ ;\ 5{,}0]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Courant $I$ ($\text{mA}$), conductance $G$ ($\text{mS}$), constante de cellule $k = S/L$ ($\text{m}$), conductivité $\sigma$ ($\text{mS}\cdot\text{m}^{-1}$ / $\text{S}\cdot\text{m}^{-1}$).
       - Courbe d'étalonnage $\sigma = f(C)$ et lecture inverse d'une concentration inconnue.
     - **Modèle mathématique & équations exactes (SI)** :
       - $G = \dfrac{I}{U} = \sigma \dfrac{S}{L}$ ; $\sigma = \sum_i \lambda_i\,[X_i]$ avec $\lambda_i$ en $\text{S}\cdot\text{m}^2\cdot\text{mol}^{-1}$ et $[X_i]$ en $\text{mol}\cdot\text{m}^{-3}$.
       - Hypothèse : solutions diluées ($C \le 10^{-2}\ \text{mol}\cdot\text{L}^{-1}$), température constante ($25^\circ\text{C}$), courant alternatif pour éviter l'électrolyse.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Comparer $\text{HCl}$ et $\text{NaCl}$ à même concentration* : observer la très forte conductivité due à $\lambda_{\text{H}_3\text{O}^+} = 35{,}0\ \text{mS}\cdot\text{m}^2\cdot\text{mol}^{-1}$.
       2. *Déterminer la concentration d'un sérum physiologique dilué* par lecture sur la droite $\sigma = f(C)$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 21. `1bac-chim-reactions-acido-basiques` — Les réactions acido-basiques

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — Réactions en solution aqueuse
   - **Titre officiel FR** : Les réactions acido-basiques
   - **Titre officiel AR** : التفاعلات حمض - قاعدة
   - **ID** : `1bac-chim-reactions-acido-basiques`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Définir un acide et une base selon Brönsted (donneur / accepteur de proton $\text{H}^+$).
   - Identifier les couples acide/base (y compris ampholytes comme $\text{H}_2\text{O}$ et $\text{HCO}_3^-$).
   - Écrire les demi-équations et l'équation bilan de transfert de proton entre deux couples.

3. **Cartographie des expériences / TP simulables**

   - **TP 21.1 — Simulateur de réactions acide-base et d'indicateurs colorés**
     - **Hypothèse / Problématique** : Comment évoluent les espèces présentes et la teinte d'un indicateur coloré lorsqu'on mélange une solution acide et une solution basique ?
     - **Matériel virtuel à modéliser en 3D** : Bécher sur agitateur, flacons réactifs ($\text{HCl}$, $\text{CH}_3\text{COOH}$, $\text{NaOH}$, $\text{NH}_3$, $\text{NaHCO}_3$), pipette compte-gouttes d'indicateur (BBT, phénolphtaléine, hélianthine), pH-mètre numérique.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Couple acide/base choisi
       - Volumes ajoutés $V_A, V_B$ : $\text{mL}$, $[0\ ;\ 100]$
       - Indicateur coloré sélectionné
     - **Grandeurs mesurables / observables (Outputs)** :
       - Équation bilan équilibrée, changement de couleur de la solution, pH estimé et espèces majoritaires.
     - **Modèle mathématique & équations exactes (SI)** :
       - Demi-équations : $A_1 \rightleftharpoons B_1 + \text{H}^+$ et $B_2 + \text{H}^+ \rightleftharpoons A_2$.
       - Bilan : $A_1 + B_2 \longrightarrow B_1 + A_2$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Action de $\text{HCl}$ sur $\text{NaHCO}_3$* : mise en évidence du caractère basique de $\text{HCO}_3^-$ et dégagement de $\text{CO}_2$.
       2. *Virage du BBT* (jaune $\to$ vert $\to$ bleu).
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `verified`

---

#### 22. `1bac-chim-reactions-oxydoreduction` — Les réactions d'oxydo-réduction

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — Réactions en solution aqueuse
   - **Titre officiel FR** : Les réactions d'oxydo-réduction
   - **Titre officiel AR** : تفاعلات الأكسدة والاختزال
   - **ID** : `1bac-chim-reactions-oxydoreduction`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Définir oxydant (capteur de $e^-$), réducteur (donneur de $e^-$), oxydation et réduction.
   - Équilibrer une demi-équation électronique en milieu acide ($\text{H}_2\text{O}$, $\text{H}^+$, $e^-$) et l'équation bilan redox.

3. **Cartographie des expériences / TP simulables**

   - **TP 22.1 — Réaction métal / ion métallique ($\text{Fe} / \text{Cu}^{2+}$, $\text{Cu} / \text{Ag}^+$, $\text{Zn} / \text{Cu}^{2+}$)**
     - **Hypothèse / Problématique** : Quelles transformations microscopiques et macroscopiques accompagnent un transfert spontané d'électrons entre un métal et un ion métallique ?
     - **Matériel virtuel à modéliser en 3D** : Tube à essai / bécher contenant la solution ionique colorée, lame ou tournure métallique immergée, vue zoomée du transfert d'électrons $e^-$ à la surface du métal, dépôt métallique progressif.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Couple métallique (ex. $\text{Fe} + \text{CuSO}_4$, $\text{Cu} + \text{AgNO}_3$, $\text{Zn} + \text{CuSO}_4$)
       - Concentration initiale de l'ion oxydant $C$ : $\text{mol}\cdot\text{L}^{-1}$, $[0{,}05\ ;\ 1{,}0]$
       - Masse initiale du métal $m$ : $\text{g}$, $[0{,}1\ ;\ 5{,}0]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Masse de dépôt formé, masse restante, changement de teinte (ex. bleu $\text{Cu}^{2+} \to$ vert pâle $\text{Fe}^{2+}$), équation bilan équilibrée.
     - **Modèle mathématique & équations exactes (SI)** :
       - $\text{Cu}^{2+} + 2e^- \to \text{Cu}$ ; $\text{Fe} \to \text{Fe}^{2+} + 2e^-$ ; Bilan : $\text{Cu}^{2+} + \text{Fe} \to \text{Cu} + \text{Fe}^{2+}$.
       - Conservation de la matière et de la charge.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Clou en fer dans $\text{CuSO}_4$* : disparition du bleu et apparition d'un dépôt rougeâtre de cuivre.
       2. *Fil de cuivre dans $\text{AgNO}_3$* : formation de cristaux d'argent et virage progressif au bleu.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 23. `1bac-chim-dosages-directs` — Les dosages directs (acido-basiques et d'oxydo-réduction)

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S1`
   - **Unité / Domaine** : Chimie — Réactions en solution aqueuse
   - **Titre officiel FR** : Les dosages directs
   - **Titre officiel AR** : المعايرات المباشرة
   - **ID** : `1bac-chim-dosages-directs`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Connaître le dispositif expérimental d'un dosage direct et les conditions requises (réaction rapide, totale et unique).
   - Déterminer le point d'équivalence (par changement de couleur / indicateur coloré ou conductimétrie) et appliquer la relation d'équivalence.

3. **Cartographie des expériences / TP simulables**

   - **TP 23.1 — Banc de titrage direct (acido-basique & redox $\text{MnO}_4^-/\text{Fe}^{2+}$)**
     - **Hypothèse / Problématique** : Comment déterminer précisément la concentration inconnue $C_A$ d'une solution grâce au volume équivalent $V_E$ d'une solution titrante ?
     - **Matériel virtuel à modéliser en 3D** : Potence, burette graduée ($25\ \text{mL}$) avec robinet ouvrable/réglable (goutte-à-goutte), bécher sur agitateur magnétique avec barreau aimanté tournant, sonde conductimétrique/pH-mètre optionnelle.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Type de dosage : Acide fort / Base forte ($\text{HCl}/\text{NaOH}$), ou Redox ($\text{Fe}^{2+}/\text{MnO}_4^-$)
       - Concentration titrante $C_B$ : $\text{mol}\cdot\text{L}^{-1}$, $[0{,}01\ ;\ 0{,}50]$
       - Volume à titrer $V_A$ : $\text{mL}$, $[10\ ;\ 50]$
       - Volume versé $V_B$ (ou débit robinet) : $\text{mL}$, $[0\ ;\ 25]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Volume versé $V_B$ ($\text{mL}$), conductivité $\sigma(V_B)$ (courbe en V avec minimum à $V_E$), coloration dynamique (persistance du rose violet pour $\text{MnO}_4^-$ juste après $V_E$), concentration calculée $C_A$.
     - **Modèle mathématique & équations exactes (SI)** :
       - Acido-basique ($1:1$) : $C_A V_A = C_B V_E$
       - Redox ($\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \to \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}$) : $\dfrac{C(\text{Fe}^{2+})\,V_A}{5} = C(\text{MnO}_4^-)\,V_E$.
       - Hypothèses : réaction totale, rapide et unique.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Dosage de $\text{Fe}^{2+}$ par $\text{KMnO}_4$* : repérer la goutte persistante rose-violette marquant $V_E$.
       2. *Dosage conductimétrique de $\text{HCl}$ par $\text{NaOH}$* : observer la cassure nette de pente à $V_E$ due au remplacement de $\text{H}_3\text{O}^+$ par $\text{Na}^+$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

### Unité 2 : Chimie organique (`S2`)

---

#### 24. `1bac-chim-expansion-chimie-organique` — Expansion de la chimie organique

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Chimie — Chimie organique
   - **Titre officiel FR** : Expansion de la chimie organique
   - **Titre officiel AR** : توسع الكيمياء العضوية
   - **ID** : `1bac-chim-expansion-chimie-organique`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Définir la chimie organique (chimie des composés du carbone) et ses sources naturelles/synthétiques (pétrole, biomasse, synthèse).
   - Comprendre la tétravalence du carbone et la diversité des liaisons (simples, doubles, triples).

3. **Cartographie des expériences / TP simulables**

   - **TP 24.1 — Constructeur 3D de liaisons du carbone (tétravalence & géométrie)**
     - **Hypothèse / Problématique** : Quelles géométries 3D adoptent les atomes de carbone selon qu'ils forment des liaisons simples, doubles ou triples ?
     - **Matériel virtuel à modéliser en 3D** : Boîte de modèles moléculaires low-poly (boules C noires, H blanches, O rouges, N bleues, liaisons simples/doubles/triples).
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Type d'hydrocarbure ($\text{CH}_4$, $\text{C}_2\text{H}_6$, $\text{C}_2\text{H}_4$, $\text{C}_2\text{H}_2$)
       - Angle de caméra / rotation libre 3D
     - **Grandeurs mesurables / observables (Outputs)** :
       - Géométrie (`Tétraédrique`, `Trigonale plane`, `Linéaire`), angles de liaison ($109{,}5^\circ$, $120^\circ$, $180^\circ$).
     - **Modèle mathématique & équations exactes (SI)** :
       - Règle de valence : $\text{C}=4$, $\text{N}=3$, $\text{O}=2$, $\text{H}=1$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Comparer éthane, éthène et éthyne* en termes d'angle de liaison et de libre rotation autour de $\text{C}-\text{C}$ vs blocage de $\text{C}=\text{C}$.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P2`
     - **Statut de vérification** : `verified`

---

#### 25. `1bac-chim-molecules-squelettes-carbones` — Les molécules organiques et les squelettes carbonés

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Chimie — Chimie organique
   - **Titre officiel FR** : Les molécules organiques et les squelettes carbonés
   - **Titre officiel AR** : الجزيئات العضوية والهياكل الكربونية
   - **ID** : `1bac-chim-molecules-squelettes-carbones`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Passer entre formule brute, développée, semi-développée et topologique.
   - Nommer les alcanes (linéaires, ramifiés, cycliques) et les alcènes selon les règles IUPAC.
   - Identifier les isomères de constitution (chaîne, position) et les stéréoisomères $Z/E$ des alcènes.

3. **Cartographie des expériences / TP simulables**

   - **TP 25.1 — Éditeur 3D de squelettes carbonés, nomenclature IUPAC et isomérie Z/E**
     - **Hypothèse / Problématique** : Combien d'isomères différents correspondent à une même formule brute et comment les nommer rigoureusement ?
     - **Matériel virtuel à modéliser en 3D** : Atelier moléculaire interactif 3D avec ajout d'atomes de carbone/substituants méthyle/éthyle, surlignage automatique de la chaîne carbonée la plus longue et numérotation.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Nombre d'atomes de carbone $n$ : $[1\ ;\ 8]$
       - Type de chaîne : linéaire, ramifiée, cyclique, insaturée ($\text{C}=\text{C}$)
       - Position de la ramification / double liaison
     - **Grandeurs mesurables / observables (Outputs)** :
       - Formule brute ($\text{C}_n\text{H}_{2n+2}$ ou $\text{C}_n\text{H}_{2n}$), écriture topologique 2D synchronisée, nom IUPAC exact, température d'ébullition indicative, badge isomère `Z` ou `E`.
     - **Modèle mathématique & équations exactes (SI)** :
       - Alcanes acycliques : $\text{C}_n\text{H}_{2n+2}$ ; Alcènes / Cyclanes : $\text{C}_n\text{H}_{2n}$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Construire les 3 isomères de $\text{C}_5\text{H}_{12}$* (pentane, 2-méthylbutane, 2,2-diméthylpropane) et observer la baisse de $T_{\text{éb}}$ avec la ramification.
       2. *Différencier $(Z)$-but-2-ène et $(E)$-but-2-ène* en vue 3D.
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `verified`

---

#### 26. `1bac-chim-modification-squelette-carbone` — Modification du squelette carboné

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Chimie — Chimie organique
   - **Titre officiel FR** : Modification du squelette carboné
   - **Titre officiel AR** : تغيير الهيكل الكربوني
   - **ID** : `1bac-chim-modification-squelette-carbone`
   - **Statut** : `verified`

2. **Objectifs pédagogiques & concepts clés**
   - Distinguer les procédés industriels de modification de chaîne : allongement (polymérisation), raccourcissement (craquage), ramification (isomérisation), cyclisation / déshydrocyclisation (reformage).
   - Écrire l'équation de polyaddition d'un alcène (ex. polyéthylène PE, PVC).

3. **Cartographie des expériences / TP simulables**

   - **TP 26.1 — Animation de polyaddition et de craquage / reformage**
     - **Hypothèse / Problématique** : Comment des monomères insaturés s'assemblent-ils pour former de longues chaînes macromoléculaires ?
     - **Matériel virtuel à modéliser en 3D** : Cuve de réaction virtuelle contenant des monomères ($\text{C}_2\text{H}_4$, chlorure de vinyle $\text{CH}_2=\text{CHCl}$), catalyseur, curseur de degré de polymérisation $n$.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Monomère choisi (éthylène, propène, chlorure de vinyle, styrène)
       - Indice de polymérisation $n$ : $[2\ ;\ 20]$ (représentation visuelle)
     - **Grandeurs mesurables / observables (Outputs)** :
       - Ouverture animée de la double liaison $\text{C}=\text{C}$ et soudure en chaîne $-\text{CH}_2-\text{CHR}-$, masse molaire moyenne du polymère $M_p = n\cdot M_{\text{monomère}}$.
     - **Modèle mathématique & équations exactes (SI)** :
       - $n\,\text{CH}_2=\text{CH}_2 \longrightarrow -(\text{CH}_2-\text{CH}_2)-_n$ ; $M_p = n\cdot M_m$.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Synthèse du polyéthylène (PE)* et du *polychlorure de vinyle (PVC)* : relier le motif répétitif au monomère.
     - **Mode de représentation recommandé** : `Hybride`
     - **Niveau de priorité / faisabilité** : `P3`
     - **Statut de vérification** : `verified`

---

#### 27. `1bac-chim-groupes-caracteristiques-reactivite` — Les groupes caractéristiques en chimie organique – Réactivité des alcools

1. **Identification exacte**
   - **Cycle** : Lycée (`1BAC`)
   - **Filières** : `Sc. Ex & SM`
   - **Semestre** : `S2`
   - **Unité / Domaine** : Chimie — Chimie organique
   - **Titre officiel FR** : Les groupes caractéristiques en chimie organique – Réactivité des alcools
   - **Titre officiel AR** : المجموعات المميزة في الكيمياء العضوية – تفاعلية الكحولات
   - **ID** : `1bac-chim-groupes-caracteristiques-reactivite`
   - **Statut** : `to-verify` *(le découpage exact en 1 ou 2 chapitres : groupes caractéristiques + réactivité des alcools varie légèrement selon les manuels et filières)*

2. **Objectifs pédagogiques & concepts clés**
   - Identifier et nommer les grandes familles fonctionnelles : alcools ($-\text{OH}$, classes I/II/III), dérivés halogénés ($-\text{X}$), aldéhydes ($-\text{CHO}$), cétones ($>\text{C}=\text{O}$), acides carboxyliques ($-\text{COOH}$), amines ($-\text{NH}_2$), esters ($-\text{COO}-$).
   - Réaliser les tests caractéristiques d'identification (2,4-DNPH, liqueur de Fehling, réactif de Tollens).
   - Maîtriser les principales réactions des alcools : déshydratation, substitution nucléophile, oxydation ménagée.

3. **Cartographie des expériences / TP simulables**

   - **TP 27.1 — Tests caractéristiques d'identification des groupes carbonylés (aldéhydes / cétones)**
     - **Hypothèse / Problématique** : Comment distinguer expérimentalement un aldéhyde d'une cétone et identifier un groupe carbonyle ?
     - **Matériel virtuel à modéliser en 3D** : Portoir de 4 tubes à essai (éthanal, propanone, éthanol, inconnu), flacons compte-gouttes (2,4-DNPH, liqueur de Fehling, réactif de Tollens), bain-marie chauffant.
     - **Paramètres manipulables (Inputs / Sliders)** :
       - Échantillon choisi : alcool, aldéhyde, cétone ou inconnu
       - Réactif ajouté : 2,4-DNPH / Fehling / Tollens
       - Température du bain-marie $T$ : $^\circ\text{C}$, $[20\ ;\ 80]$
     - **Grandeurs mesurables / observables (Outputs)** :
       - Précipité jaune-orangé (2,4-DNPH positif pour aldéhyde et cétone), précipité rouge brique de $\text{Cu}_2\text{O}$ (Fehling positif à chaud pour aldéhyde uniquement), miroir d'argent (Tollens positif pour aldéhyde).
     - **Modèle mathématique & équations exactes (SI)** :
       - Oxydation ménagée alcool I $\to$ aldéhyde $\to$ acide carboxylique ; alcool II $\to$ cétone ; alcool III : pas d'oxydation ménagée.
     - **Scénarios d'expérimentation / Exemples concrets** :
       1. *Identification d'un flacon mystère* par cascade de tests (2,4-DNPH puis Fehling).
       2. *Comparer l'oxydation ménagée* d'un alcool primaire (butan-1-ol) et secondaire (butan-2-ol).
     - **Mode de représentation recommandé** : `3D`
     - **Niveau de priorité / faisabilité** : `P1`
     - **Statut de vérification** : `to-verify`

---

## Tableau récapitulatif compact

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `1bac-phys-rotation-axe-fixe` | Mouvement de rotation d'un corps solide autour d'un axe fixe | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-travail-puissance-force` | Travail et puissance d'une force | S1 | 2 | 1 / 1 / 0 | `verified` |
| `1bac-phys-travail-energie-cinetique` | Travail et énergie cinétique | S1 | 2 | 1 / 1 / 0 | `verified` |
| `1bac-phys-travail-energie-potentielle-pesanteur` | Travail et énergie potentielle de pesanteur – Énergie mécanique | S1 | 2 | 2 / 0 / 0 | `verified` |
| `1bac-phys-energie-interne-transfert-thermique` | Travail et énergie interne – Énergie thermique et transfert thermique | S1 | 1 | 0 / 1 / 0 | `to-verify` |
| `1bac-phys-champ-electrostatique` | Champ électrostatique *(SM)* | S1 | 1 | 1 / 0 / 0 | `to-verify` |
| `1bac-phys-energie-potentielle-electrostatique` | Énergie potentielle d'une charge électrique dans un champ électrostatique uniforme *(SM)* | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-transfert-energie-circuit` | Transfert d'énergie dans un circuit électrique | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-comportement-global-circuit` | Comportement global d'un circuit électrique | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-champ-magnetique` | Le champ magnétique | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-champ-magnetique-courant` | Champ magnétique créé par un courant électrique | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-forces-electromagnetiques-laplace` | Les forces électromagnétiques – Loi de Laplace | S2 | 2 | 1 / 1 / 0 | `verified` |
| `1bac-phys-visibilite-objet` | Visibilité d'un objet | S2 | 1 | 0 / 0 / 1 | `verified` |
| `1bac-phys-miroir-plan` | Images formées par un miroir plan | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-lentille-mince-convergente` | Images formées par une lentille mince convergente | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-phys-instruments-optique` | Quelques instruments d'optique (la loupe, le microscope) | S2 | 1 | 0 / 1 / 0 | `to-verify` |
| `1bac-chim-importance-mesure` | Importance de la mesure en chimie – Grandeurs physiques | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-concentration-electrolytes` | La concentration et les solutions électrolytiques | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-suivi-transformation-chimique` | Suivi d'une transformation chimique – Bilan de matière | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-conductance-conductivite` | Conductance et conductivité | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-reactions-acido-basiques` | Les réactions acido-basiques | S1 | 1 | 0 / 1 / 0 | `verified` |
| `1bac-chim-reactions-oxydoreduction` | Les réactions d'oxydo-réduction | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-dosages-directs` | Les dosages directs | S1 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-expansion-chimie-organique` | Expansion de la chimie organique | S2 | 1 | 0 / 1 / 0 | `verified` |
| `1bac-chim-molecules-squelettes-carbones` | Les molécules organiques et les squelettes carbonés | S2 | 1 | 1 / 0 / 0 | `verified` |
| `1bac-chim-modification-squelette-carbone` | Modification du squelette carboné | S2 | 1 | 0 / 0 / 1 | `verified` |
| `1bac-chim-groupes-caracteristiques-reactivite` | Les groupes caractéristiques – Réactivité des alcools | S2 | 1 | 1 / 0 / 0 | `to-verify` |
| **TOTAL** | **27 leçons (16 Physique + 11 Chimie)** | **S1: 13 / S2: 14** | **31 TP** | **22 / 7 / 2** | **23 verified / 4 to-verify** |
