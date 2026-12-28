# Rapport d'Audit Qualité & Conformité — Curriculum Marocain (`docs/curriculum/`)

**Rôle** : `spec-auditor` (Contrôle indépendant avant la phase de code Three.js / React)  
**Périmètre audité** : [00-index.md](00-index.md) + 12 fichiers de programme (`1ap.md`–`6ap.md`, `1ac.md`–`3ac.md`, `tc.md`, `1bac.md`, `2bac.md`)  
**Verdict global** : **CONFORME SOUS RÉSERVES MINEURES** (Base documentaire solide, prête pour l'architecture technique après correction des 4 exemples d'ID dans `00-index.md` et validation manuelle des 25 fiches `to-verify`).

---

## 1. Vérification des comptages réels vs `00-index.md`

Un script d'extraction automatique (PowerShell, lecture seule) a été exécuté sur les 12 fichiers du programme. **Tous les totaux numériques de `00-index.md` sont rigoureusement exacts.**

| Cycle | Fichier | Leçons (`id`) | TP | P1 | P2 | P3 | Statut niveau leçon (`verified` / `to-verify`) | Statut niveau TP (`verified` / `to-verify`) | Écart vs `00-index.md` |
|---|---|---:|---:|---:|---:|---:|---|---|---|
| Primaire | [1ap.md](primaire/1ap.md) | 4 | 4 | 3 | 1 | 0 | 0 / 4 | 0 / 4 | Aucun |
| Primaire | [2ap.md](primaire/2ap.md) | 6 | 6 | 5 | 1 | 0 | 5 / 1 | 5 / 1 | Aucun |
| Primaire | [3ap.md](primaire/3ap.md) | 6 | 7 | 6 | 1 | 0 | 5 / 1 | 6 / 1 | Aucun |
| Primaire | [4ap.md](primaire/4ap.md) | 6 | 6 | 6 | 0 | 0 | 6 / 0 | 6 / 0 | Aucun |
| Primaire | [5ap.md](primaire/5ap.md) | 6 | 6 | 6 | 0 | 0 | 6 / 0 | 6 / 0 | Aucun |
| Primaire | [6ap.md](primaire/6ap.md) | 6 | 6 | 6 | 0 | 0 | 6 / 0 | 6 / 0 | Aucun |
| Collège | [1ac.md](college/1ac.md) | 21 | 26 | 22 | 4 | 0 | *(champ au niveau TP)* | 24 / 2 | Aucun (19/2 par déduction 1 TP = 1 leçon) |
| Collège | [2ac.md](college/2ac.md) | 16 | 19 | 14 | 4 | 1 | *(champ au niveau TP)* | 18 / 1 | Aucun (15/1 par déduction) |
| Collège | [3ac.md](college/3ac.md) | 15 | 18 | 16 | 1 | 1 | *(champ au niveau TP)* | 17 / 1 | Aucun (14/1 par déduction) |
| Lycée | [tc.md](lycee/tc.md) | 23 | 28 | 20 | 7 | 1 | 19 / 4 | 24 / 4 | Aucun |
| Lycée | [1bac.md](lycee/1bac.md) | 27 | 31 | 22 | 7 | 2 | 23 / 4 | 27 / 4 | Aucun |
| Lycée | [2bac.md](lycee/2bac.md) | 29 | 36 | 23 | 12 | 1 | *(champ au niveau TP)* | 29 / 7 | Aucun (22/7 par déduction) |
| **TOTAL** | **12 fichiers** | **165** | **193** | **149** | **38** | **6** | **70 / 14** *(explicites)* | **168 / 25** | **0 écart numérique** |

**Répartition par discipline** (`165` leçons) :
- `ev` (Éveil Scientifique — Primaire) : **34** leçons (`20,6 %`)
- `phys` (Physique — Collège & Lycée) : **81** leçons (`49,1 %`)
- `chim` (Chimie — Collège & Lycée) : **50** leçons (`30,3 %`)

> **Observation structurelle mineure (schéma)** : Dans `1ac.md`, `2ac.md`, `3ac.md` et `2bac.md`, le champ `Statut de vérification` est renseigné uniquement au niveau de chaque TP (et non dans l'en-tête de la leçon). Lors de la future conversion en JSON/TypeScript, il conviendra d'uniformiser la présence d'un champ `status` à la fois au niveau leçon et au niveau TP. Chaque statut `to-verify` correspond toutefois de manière bijective (1-pour-1) à une leçon distincte (`25` leçons `to-verify`).

---

## 2. Unicité des identifiants (`id`) & respect de la convention

- **Unicité stricte** : **165 / 165** identifiants uniques, **0 doublon**.
- **Format `<niveau>-<discipline>-<slug>`** : **165 / 165** conformes (minuscules, ASCII, tirets `-`, préfixe exact correspondant au fichier, discipline parmi `ev|phys|chim`).

### Anomalie détectée dans `00-index.md` (à corriger)
À la section 3 de [00-index.md](00-index.md) (ligne `Exemples`), **4 des 5 identifiants cités en exemple ne correspondent pas aux slugs réels** des fichiers du curriculum :

| Exemple écrit dans `00-index.md` | Statut | ID réel dans les fichiers |
|---|---|---|
| `3ap-ev-circuit-electrique` | Inexistant | Le circuit simple est en 4AP : `4ap-ev-circuit-electrique-simple` |
| `3ac-phys-ohm` | Inexistant | `3ac-phys-loi-ohm` |
| `tc-chim-mole-quantite-matiere` | Conforme | `tc-chim-mole-quantite-matiere` |
| `1bac-phys-travail-puissance` | Inexistant | `1bac-phys-travail-puissance-force` |
| `2bac-phys-dip-rc` | Inexistant | `2bac-phys-dipole-rc` |

---

## 3. Doublons accidentels vs progression spiralaire légitime

**Aucun doublon accidentel détecté** au sein d'un même niveau ou d'un même cycle. Les recoupements thématiques relevés entre niveaux correspondent tous à la **progression spiralaire officielle** du programme marocain (approfondissement conceptuel et mathématique croissant) :

| Thématique | Progression spiralaire vérifiée |
|---|---|
| **Air & gaz** | `3ap-ev-proprietes-matiere-air` (seringue) → `6ap-ev-air-composition` (masse, N₂/O₂) → `2ac-chim-air-autour-nous` & `2ac-chim-proprietes-air` (atmosphère, pression) |
| **Combustions & transformations** | `6ap-ev-combustions` → `2ac-chim-combustions` & `2ac-chim-notion-reaction-chimique` → `3ac-chim-reactions-materiaux-air` |
| **États, mélanges & séparation** | `1ap-ev-proprietes-eau-solides` → `2ap-ev-etats-matiere` → `4ap-ev-changements-etat` → `5ap-ev-melanges-types` / `dissolution-facteurs` / `separation-melanges` → `1ac-phys-etats-physiques` / `changements-etat` / `1ac-chim-melanges` / `separation-melanges` |
| **Circuit électrique & loi d'Ohm** | `4ap-ev-circuit-electrique-simple` → `1ac-phys-circuit-electrique-simple` / `tension-electrique` / `resistance-electrique` → `3ac-phys-loi-ohm` / `puissance-electrique` / `energie-electrique` → `tc-phys-association-conducteurs-ohmiques` / `dipoles-passifs` / `dipole-actif` → `1bac-phys-transfert-energie-circuit` / `comportement-global-circuit` → `2bac-phys-dipole-rc` / `dipole-rl` / `oscillations-libres-rlc` |
| **Lumière & lentilles** | `3ap-ev-lumiere-ombres` → `4ap-ev-lumiere-couleurs` → `2ac-phys-propagation-lumiere` / `dispersion-lumiere` / `lentilles-minces` / `image-lentille-convergente` → `1bac-phys-visibilite-objet` / `miroir-plan` / `lentille-mince-convergente` / `instruments-optique` → `2bac-phys-propagation-onde-lumineuse` |
| **Forces, mouvement & mécanique** | `1ap-ev-pousser-tirer` / `chute-objets` → `2ap-ev-effet-force` / `mouvement-vertical` → `3ap-ev-types-forces` → `4ap-ev-forces-machines-simples` → `6ap-ev-leviers-loi-types` → `3ac-phys-mouvement-repos` / `vitesse-moyenne` / `actions-mecaniques-forces` / `equilibre-corps-deux-forces` / `poids-et-masse` → `tc-phys-gravitation-universelle` / `principe-inertie` / `equilibre-trois-forces` / `equilibre-axe-fixe` → `1bac-phys-rotation-axe-fixe` / `travail-puissance-force` / `travail-energie-cinetique` / `travail-energie-potentielle-pesanteur` → `2bac-phys-lois-de-newton` / `chute-verticale` / `mouvements-plans` / `satellites-planetes` / `rotation-solide` / `systemes-oscillants` |
| **Acides/bases & dosages** | `3ac-chim-solutions-acides-basiques` → `1bac-chim-reactions-acido-basiques` / `dosages-directs` → `2bac-chim-reactions-acido-basiques` / `dosages-acido-basiques` |
| **Magnétisme** | `3ap-ev-proprietes-aimant` → `5ap-ev-champ-magnetique-boussole` / `alternateur-production-electricite` → `1bac-phys-champ-magnetique` / `champ-magnetique-courant` / `forces-electromagnetiques-laplace` |

---

## 4. Cohérence des formules, équations et unités SI

Les vérifications par échantillonnage ciblé sur les constantes physiques fondamentales et les équations clés (Primaire, Collège, TC, 1BAC, 2BAC) confirment une **très bonne rigueur scientifique** :

- **Constantes cohérentes** :
  - $g = 9{,}81\ \text{m}\cdot\text{s}^{-2}$ (Terre), $1{,}62$ (Lune), $24{,}8$ (Jupiter)
  - $P_0 = 101\,325\ \text{Pa}$, $R = 8{,}314\ \text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, $T_K = T_C + 273{,}15$
  - $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m}\cdot\text{A}^{-1}$, $k = \frac{1}{4\pi\varepsilon_0}$
  - $1\ \text{u} = 1{,}66054 \times 10^{-27}\ \text{kg} \leftrightarrow 931{,}5\ \text{MeV}/c^2$, $1\ \text{eV} = 1{,}6 \times 10^{-19}\ \text{J}$
- **Formules majeures validées** :
  - **Ondes & Nucléaire (2BAC)** : $v = d/\tau$, $y_M(t) = y_S(t - \tau)$, $\Delta\varphi = \frac{2\pi d}{\lambda}$, $\tau = 1/\lambda$, $t_{1/2} = \frac{\ln 2}{\lambda} = \tau \ln 2$.
  - **Électricité (1BAC / 2BAC)** : $U_{PN} = E - rI$, $U_{AB} = E' + r'I$, $q = Cu_C$, $i = C\frac{du_C}{dt}$, $\tau = RC$, $E_e = \frac{1}{2}Cu_C^2$.
  - **Optique (1BAC)** : Relation de conjugaison $\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'} = C$ (en $\delta = \text{m}^{-1}$), grandissement $\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$, grossissement microscope $G = |\gamma_1|\cdot G_2$.
  - **Magnétisme (1BAC)** : $\vec{F} = I\,\vec{\ell} \wedge \vec{B}$, $B = \frac{\mu_0 I}{2\pi d}$ (fil), $\frac{\mu_0 NI}{2R}$ (bobine plate), $\mu_0 n I$ (solénoïde).
  - **Chimie (1BAC)** : $G = \frac{I}{U} = \sigma \frac{S}{L}$, loi de Kohlrausch $\sigma = \sum \lambda_i [X_i]$ avec mention explicite de l'unité SI obligatoire $[X_i]$ en $\text{mol}\cdot\text{m}^{-3}$.
- **Recommandation pour le moteur physique** : Normaliser les séparateurs décimaux (le Markdown utilise `.` dans le Primaire et `{,}` en LaTeX dans Collège/Lycée — acceptable en doc, mais à parser proprement dans le moteur TS). Vérifier lors du codage la cohérence des signes en optique algébrique ($\overline{OA} < 0$ pour un objet réel).

---

## 5. Couverture officielle du programme marocain

- **Primaire (1AP–6AP)** : Périmètre **Éveil Scientifique — Physique/Matière/Énergie/Électricité/Optique/Mécanique** très bien couvert (34 leçons), avec exclusion assumée et documentée des unités purement SVT.
- **Collège (1AC–3AC)** : Couverture complète des deux semestres (Matière / Eau / Air / Combustions / Ions / Matériaux / Électricité / Lumière & Lentilles / Mécanique / Loi d'Ohm / Puissance & Énergie).
- **Lycée — Tronc Commun (TC)** : 23 leçons couvrant Gravitation, Actions mécaniques, Mouvement, Inertie, Équilibres, Électricité/Électronique, Espèces chimiques, Atome/Molécules, Mole, Concentration, Bilan de matière.
- **Lycée — 1BAC (Sc. Ex / SM)** : 27 leçons couvrant Mécanique énergétique, Thermique, Électrostatique (SM), Énergie circuit, Magnétisme & Laplace, Optique géométrique, Mesures/Conductimétrie, Acide-base, Redox, Dosages, Chimie organique.
- **Lycée — 2BAC (PC / SVT / SM)** : 29 leçons couvrant Ondes, Nucléaire, Dipôles RC/RL/RLC, EM & Modulation, Lois de Newton / Chute / Mouvements plans / Satellites / Rotation / Oscillations / Atome, Cinétique, Équilibres, Acide-base & Dosages, Piles, Électrolyse, Estérification/Hydrolyse/Contrôle.

**Point d'attention couverture** : Le découpage précis entre filières (`PC` vs `SVT` vs `SM` en 2BAC, `Sc. Ex` vs `SM` en 1BAC, `TCS` vs `TCT` en TC) est correctement marqué `to-verify` plutôt qu'affirmé à tort.

---

## 6. Liste exhaustive et consolidée des 25 points `to-verify`

Tous les points incertains à confirmer manuellement (par rapport aux notes ministérielles et manuels en vigueur) sont regroupés ci-dessous :

| # | Niveau | ID | Motif `to-verify` à confirmer manuellement |
|---:|---|---|---|
| 1 | 1AP | `1ap-ev-pousser-tirer` | Intitulé exact selon l'édition du manuel (« كيف أحرك الأشياء؟ » / « أدفع الأشياء وأجذبها ») et placement S2 (Unité 6). |
| 2 | 1AP | `1ap-ev-chute-objets` | Rattachement exact au thème « كيف أتحرك / حركة الأجسام » en 1AP. |
| 3 | 1AP | `1ap-ev-chaud-froid` | Approche sensorielle souvent rattachée au sens du toucher selon les manuels 1AP. |
| 4 | 1AP | `1ap-ev-proprietes-eau-solides` | Portée physique solide/liquide (approche préparatoire dans l'unité 4 sur l'eau). |
| 5 | 2AP | `2ap-ev-etats-matiere` | Présence de la dissolution sucre/sel et fusion de la glace selon l'édition du manuel (Unité 6). |
| 6 | 3AP | `3ap-ev-proprietes-matiere-air` | Intitulés exacts variant légèrement selon le manuel (solides, liquides, air). |
| 7 | 1AC | `1ac-phys-modele-particulaire` | Présenté comme leçon autonome ou intégré dans les changements d'état selon le manuel. |
| 8 | 1AC | `1ac-chim-corps-pur` | Souvent traité en fin de leçon « séparation » ou « changements d'état » selon le manuel. |
| 9 | 2AC | `2ac-chim-substances-naturelles-synthetiques` | Leçon parfois allégée ou traitée en activité documentaire. |
| 10 | 3AC | `3ac-chim-dangers-materiaux` | Souvent traité en fin de S1 comme leçon courte ou activité de synthèse. |
| 11 | TC | `tc-phys-transistor` | Profondeur d'étude et place exacte variables entre TCS et TCT. |
| 12 | TC | `tc-phys-amplificateur-operationnel` | Souvent renforcé en TCT et parfois allégé en TCS selon les orientations pédagogiques. |
| 13 | TC | `tc-chim-mole-quantite-matiere` | Positionnement S1/S2 variable selon l'établissement. |
| 14 | TC | `tc-chim-concentration-molaire` | Positionnement S1/S2 variable selon l'établissement. |
| 15 | 1BAC | `1bac-phys-energie-interne-transfert-thermique` | Intitulé exact et maintien/volume horaire distinct entre `Sc. Ex` et `SM`. |
| 16 | 1BAC | `1bac-phys-champ-electrostatique` | Positionnement exact S1 vs S2 en filière `SM`. |
| 17 | 1BAC | `1bac-phys-instruments-optique` | La loupe est commune ; microscope complet et œil approfondis selon `SM`/`Sc. Ex`. |
| 18 | 1BAC | `1bac-chim-groupes-caracteristiques-reactivite` | Découpage en 1 ou 2 chapitres (groupes caractéristiques + réactivité des alcools) variable selon les manuels. |
| 19 | 2BAC | `2bac-phys-ondes-electromagnetiques` | Placement S1/S2 et exigences variables selon `PC` / `SVT` / `SM`. |
| 20 | 2BAC | `2bac-phys-modulation-amplitude` | Portée exacte et allègements éventuels selon la filière. |
| 21 | 2BAC | `2bac-phys-mouvements-plans` | Projectile : commun ; particule chargée dans $\vec{E}$ et $\vec{B}$ : `PC & SM`, variable/allégé en `SVT`. |
| 22 | 2BAC | `2bac-phys-systemes-oscillants` | Pendule élastique : commun ; pendules de torsion/pesant/simple : `PC & SM` (niveau d'exigence `SVT` à confirmer). |
| 23 | 2BAC | `2bac-phys-aspects-energetiques-oscillations` | Niveau d'exigence selon filière `PC` / `SVT` / `SM`. |
| 24 | 2BAC | `2bac-phys-atome-mecanique-newton` | Niveau d'exigence selon filière `PC` / `SVT` / `SM`. |
| 25 | 2BAC | `2bac-chim-controle-evolution-systemes` | `PC & SM` (hors `SVT`) ; allègements sur anhydrides/saponification à confirmer. |

*Note complémentaire relevée dans [2bac.md](lycee/2bac.md)* : L'approfondissement `SM` sur les **associations de condensateurs** (`2bac-phys-dipole-rc`, L343) et le placement S1/S2 de `tc-chim-classification-periodique` (L1037) portent également une mention `to-verify` inline.

---

## 7. Planification recommandée par lots de développement (`Batch 1` → `Batch 5`)

Pour maximiser la réutilisabilité des **bancs virtuels 3D** (composants React/Three.js partagés) et livrer rapidement des TP `P1` à fort impact pédagogique :

### `Batch 1` — Socle moteur + **Banc Électrique 3D** (Priorité P1 maximale)
- **Composants 3D réutilisables** : Générateur continu/GBF, interrupteur, lampe, résistor (code couleur), fil/nœud de connexion snap-to-pin, ampèremètre/voltmètre/multimètre, oscilloscope virtuel 2D/3D (overlay `Recharts`/Canvas), condensateur `C`, bobine `L`.
- **TP `P1` ciblés** :
  - Primaire : `4ap-ev-circuit-electrique-simple`
  - Collège : `1ac-phys-circuit-electrique-simple`, `1ac-phys-conducteurs-isolants`, `1ac-phys-types-montages`, `1ac-phys-courant-electrique-continu`, `1ac-phys-tension-electrique`, `1ac-phys-resistance-electrique`, `1ac-phys-loi-noeuds`, `1ac-phys-loi-additivite-tensions`, `3ac-phys-loi-ohm`, `3ac-phys-puissance-electrique`
  - Lycée : `tc-phys-association-conducteurs-ohmiques`, `tc-phys-dipoles-passifs`, `tc-phys-dipole-actif`, `2bac-phys-dipole-rc`, `2bac-phys-dipole-rl`, `2bac-phys-oscillations-libres-rlc`.

### `Batch 2` — **Banc Optique 3D** (Ray-casting géométrique déterministe)
- **Composants 3D réutilisables** : Rail gradué, source lumineuse/laser/objet lumineux `AB`, lentille mince convergente (focale $f'$ réglable), écran translucide avec flou dynamique hors foyer, miroir plan, prisme, tracé 3D des rayons incidents/émergents.
- **TP `P1` ciblés** :
  - Primaire : `3ap-ev-lumiere-ombres`, `4ap-ev-lumiere-couleurs`
  - Collège : `2ac-phys-propagation-lumiere`, `2ac-phys-dispersion-lumiere`, `2ac-phys-lentilles-minces`, `2ac-phys-image-lentille-convergente`
  - Lycée : `1bac-phys-visibilite-objet`, `1bac-phys-miroir-plan`, `1bac-phys-lentille-mince-convergente`, `2bac-phys-propagation-onde-lumineuse` (extension diffraction fente).

### `Batch 3` — **Banc Mécanique 3D** (Intégrateur RK4 / Euler déterministe)
- **Composants 3D réutilisables** : Plan incliné/rail gradué, chariot/mobile autoporteur, ressort hélicoïdal, dynamomètre, masse suspendue/poulie, balance de Roberval/électronique, chronophotographie temps réel, vecteurs forces 3D ($\vec{P}, \vec{R}, \vec{T}, \vec{f}$).
- **TP `P1` ciblés** :
  - Primaire : `1ap-ev-pousser-tirer`, `1ap-ev-chute-objets`, `2ap-ev-effet-force`, `6ap-ev-leviers-loi-types`
  - Collège : `3ac-phys-mouvement-repos`, `3ac-phys-vitesse-moyenne`, `3ac-phys-actions-mecaniques-forces`, `3ac-phys-equilibre-corps-deux-forces`, `3ac-phys-poids-et-masse`
  - Lycée : `tc-phys-gravitation-universelle`, `tc-phys-principe-inertie`, `tc-phys-equilibre-deux-forces`, `tc-phys-equilibre-trois-forces`, `1bac-phys-travail-puissance-force`, `1bac-phys-travail-energie-cinetique`, `1bac-phys-travail-energie-potentielle-pesanteur`, `2bac-phys-lois-de-newton`, `2bac-phys-chute-verticale`, `2bac-phys-mouvements-plans`, `2bac-phys-systemes-oscillants`.

### `Batch 4` — **Banc Verrerie & Chimie 3D** (Solutions, couleurs dynamiques, courbes)
- **Composants 3D réutilisables** : Bécher, erlenmeyer, fiole jaugée, éprouvette graduée, burette graduée (robinet animé), agitateur magnétique, pH-mètre/conductimètre, balance `0,1 g`, seringue (gaz), thermomètre, flacons réactifs, courbe interactive $pH = f(V_b)$ / $G = f(C)$ / $x(t)$.
- **TP `P1` ciblés** :
  - Primaire : `5ap-ev-melanges-types`, `5ap-ev-dissolution-facteurs`, `5ap-ev-separation-melanges`, `6ap-ev-air-composition`, `6ap-ev-combustions`
  - Collège : `1ac-chim-eau-environnement`, `1ac-phys-volume`, `1ac-phys-masse`, `1ac-phys-masse-volumique`, `1ac-phys-pression`, `1ac-chim-melanges`, `1ac-chim-dissolution`, `1ac-chim-separation-melanges`, `2ac-chim-combustions`, `3ac-chim-solutions-acides-basiques`, `3ac-chim-tests-reconnaissance-ions`
  - Lycée : `tc-chim-mole-quantite-matiere`, `tc-chim-concentration-molaire`, `1bac-chim-conductance-conductivite`, `1bac-chim-dosages-directs`, `2bac-chim-suivi-temporel-vitesse`, `2bac-chim-dosages-acido-basiques`, `2bac-chim-piles-production-energie`, `2bac-chim-electrolyse`.

### `Batch 5` — Modules spécialisés (`P1` restants, puis `P2` / `P3`)
- **Ondes, Acoustique & Nucléaire (2BAC)** : Corde vibrante, cuve à ondes, simulation de décroissance radioactive stochastique.
- **Électromagnétisme (1BAC / Primaire)** : Aimants droit/en U, boussole, spectre limaille de fer, force de Laplace (`rail de Laplace`).
- **Électronique & Modulation (`P2` / `P1` après validation `to-verify`)** : Transistor, AO, modulation/démodulation AM.
- **Compléments `P2`/`P3`** : Synthèses documentaires, risques domestiques/chimiques, instruments optiques avancés.
