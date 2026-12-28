# Programme Marocain — Éveil Scientifique (`النشاط العلمي`) — 1ère Année Primaire (1AP)

> **Note de périmètre (Laboratoire Virtuel Physique-Chimie)** : Ce document couvre exclusivement les leçons du curriculum révisé 2021 (**المنهاج المنقح - 2021**) relevant de la **matière**, la **physique**, la **mécanique simple**, la **chaleur**, la **lumière** et le **son** (domaines *Sciences Physiques* et *Technologie* simples). Les unités purement **SVT** (corps humain et sens, alimentation, santé, animaux, plantes, environnement, eau dans la nature en tant que ressource vivante) sont **exclues** des fiches TP 3D afin de garder le catalogue centré sur la Physique-Chimie. Références nationales consultées : *Al Asasi* (`الأساسي في النشاط العلمي`), *Al Jadid* (`الجديد في النشاط العلمي`), *Al Wadih* (`الواضح في النشاط العلمي`).

---

## Leçon 1 : Pousser et tirer des objets

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 1ère année primaire (`1AP` / 1AEP)
- **Semestre** : `S2` (Unité 6 : *La force et le mouvement* — `to-verify` selon l'édition du manuel)
- **Unité / Domaine** : Mécanique simple — Forces et mouvement (`القوى والحركة / حركة الأجسام`)
- **Titre officiel (FR)** : Pousser et tirer des objets
- **Titre officiel (AR)** : دفع وجذب الأشياء
- **ID unique** : `1ap-ev-pousser-tirer`
- **Statut de vérification** : `to-verify` (intitulé exact variant légèrement selon le manuel : « كيف أحرك الأشياء؟ » / « أدفع الأشياء وأجذبها »)

### 2. Objectifs pédagogiques & concepts clés
- Distinguer une action de **pousser** (*دفع*) d'une action de **tirer** (*جذب*).
- Comprendre qu'une force musculaire peut mettre un objet immobile en mouvement ou modifier sa position.
- Identifier la direction du déplacement (éloigner de soi / rapprocher de soi).

### 3. Cartographie des expériences / TP simulables

#### TP 1.1 : Action de poussée et de traction sur un chariot
- **Nom exact du TP / de la manipulation** : Effet d'une poussée ou d'une traction sur un petit chariot jouet
- **Hypothèse / Problématique** : Comment déplacer un objet posé sur une table : le rapprocher ou l'éloigner ?
- **Matériel virtuel à modéliser en 3D** : Table plate épurée (low-poly), petit chariot à 4 roues, cordelette fixée à l'avant, bloc-butée optionnel, flèche vectorielle colorée simplifiée (rouge = poussée, bleue = traction), règle graduée au bord de la table.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Type d'action (`action`) : sélecteur `Pousser` / `Tirer`
  - Intensité qualitative de l'effort (`F`) : curseur `1 N` à `10 N` (affiché en niveaux : faible / moyen / fort + valeur SI)
  - Rugosité de la surface (`mu`) : `0.1` (lisse) à `0.5` (rugueuse)
- **Grandeurs mesurables / observables (Outputs)** :
  - Direction du mouvement (gauche/droite, vers l'opérateur ou à l'opposé).
  - Distance parcourue `d` (en `m`, plage `0` à `1.5 m`).
  - Animation visuelle du chariot qui accélère puis ralentit jusqu'à l'arrêt.
- **Modèle mathématique & équations exactes** :
  - 2e loi de Newton simplifiée (1D, sans résistance de l'air) : `a = (F - mu * m * g) / m` si `F > mu * m * g`, sinon `a = 0`.
  - Constantes fixées : `m = 0.5 kg`, `g = 9.81 m/s^2`.
  - Temps d'application de la poussée/traction fixé à `t_app = 0.5 s`, puis décélération par frottement `a_f = -mu * g`.
  - Remarque didactique : au niveau 1AP, seule l'observation qualitative (sens, déplacement court/long) est affichée par défaut à l'élève.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Pousser le chariot doucement (`F = 3 N`) sur table lisse (`mu = 0.1`) et observer son éloignement.
  2. Tirer le chariot plus fort (`F = 7 N`) et comparer la distance parcourue à l'essai précédent.
  3. Répéter sur une surface rugueuse (`mu = 0.4`) pour constater qu'il faut un effort plus grand pour déplacer le même chariot.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

## Leçon 2 : Chute des objets et force vers le bas

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 1ère année primaire (`1AP` / 1AEP)
- **Semestre** : `S2` (Unité 6 : *La force et le mouvement*)
- **Unité / Domaine** : Mécanique simple — Mouvement et pesanteur (`حركة الأجسام / سقوط الأجسام`)
- **Titre officiel (FR)** : Chute des objets vers le sol (soulever et lâcher)
- **Titre officiel (AR)** : رفع الأجسام وسقوطها نحو الأرض
- **ID unique** : `1ap-ev-chute-objets`
- **Statut de vérification** : `to-verify` (souvent intégré dans le thème « كيف أتحرك / حركة الأجسام » en 1AP)

### 2. Objectifs pédagogiques & concepts clés
- Observer que tout objet lâché sans soutien tombe verticalement vers le bas (vers le sol).
- Distinguer **monter** (nécessite une force vers le haut, ex. lever avec la main) et **descendre / tomber** (chute spontanée).
- Comparer la vitesse de chute qualitative d'objets usuels (bille lourde vs feuille froissée vs plume).

### 3. Cartographie des expériences / TP simulables

#### TP 2.1 : Comparer la chute libre de différents objets
- **Nom exact du TP / de la manipulation** : Lâcher d'objets depuis une même hauteur
- **Hypothèse / Problématique** : Que se passe-t-il quand on lâche différents objets en hauteur ? Arrivent-ils tous en même temps au sol ?
- **Matériel virtuel à modéliser en 3D** : Potence graduée en bois (hauteur `0` à `2.0 m`), pince de lâcher double, balle en caoutchouc, cube en bois, plume/feuille plate, tapis d'amortissement au sol, chronomètre simplifié.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Objet A et Objet B : choix parmi `{bille acier, balle caoutchouc, cube bois, feuille plate}`
  - Hauteur de lâcher `h` : `0.5 m` à `2.0 m` (pas `0.25 m`)
  - Présence d'air : `Avec air` (défaut) / `Sans air` (mode découverte optionnel)
- **Grandeurs mesurables / observables (Outputs)** :
  - Trajectoire verticale vers le sol.
  - Temps de chute `t` (en `s`) pour chaque objet.
  - Indication visuelle du premier objet arrivé au sol.
- **Modèle mathématique & équations exactes** :
  - Sans frottement d'air : `y(t) = h - (1/2) * g * t^2`, `t_chute = sqrt(2 * h / g)` avec `g = 9.81 m/s^2`.
  - Avec air (traînée simplifiée pour la feuille/plume) : coefficient de freinage effectif modélisé par intégration numérique `a = -g + (k / m) * v^2` (`k/m` faible pour balle/bille, élevé pour feuille plate).
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Lâcher une balle en caoutchouc et un cube en bois de `h = 1.5 m` : arrivée quasi simultanée.
  2. Lâcher une bille en acier et une feuille plate de `h = 1.5 m` avec air : la bille arrive nettement avant la feuille.
  3. Doubler la hauteur (`1.0 m` → `2.0 m`) et observer que la chute dure plus longtemps.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

## Leçon 3 : Chaud et froid (température ressentie)

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 1ère année primaire (`1AP` / 1AEP)
- **Semestre** : `S1` (Unité 1 : *Les sens*, lien sensoriel physique)
- **Unité / Domaine** : Chaleur et température — approche sensorielle (`الحرارة: ساخن وبارد`)
- **Titre officiel (FR)** : Distinguer le chaud et le froid
- **Titre officiel (AR)** : التمييز بين الساخن والبارد
- **ID unique** : `1ap-ev-chaud-froid`
- **Statut de vérification** : `to-verify` (approche sensorielle rattachée au toucher dans les manuels 1AP)

### 2. Objectifs pédagogiques & concepts clés
- Classer des objets ou de l'eau selon leur caractère **froid**, **tiède** ou **chaud**.
- Comprendre que le toucher permet une première estimation, mais qu'il peut être trompeur.
- Sensibiliser à la sécurité (ne pas toucher un objet très chaud).

### 3. Cartographie des expériences / TP simulables

#### TP 3.1 : Classement de trois bacs d'eau (froide, tiède, chaude)
- **Nom exact du TP / de la manipulation** : Comparer la température de trois récipients d'eau
- **Hypothèse / Problématique** : Notre sensation de chaud ou de froid est-elle toujours fiable ?
- **Matériel virtuel à modéliser en 3D** : Trois béchers transparents alignés sur une paillasse, eau colorée selon un code thermique discret (bleu = froid, jaune pâle = tiède, rouge = chaud), thermomètre mural simple (sans lecture complexe obligatoire), main 3D stylisée (icône d'immersion), picto de danger chaleur.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Température du bac gauche `T_1` : `5 °C` à `60 °C`
  - Température du bac central `T_2` : `15 °C` à `40 °C`
  - Température du bac droit `T_3` : `5 °C` à `60 °C`
  - Sélecteur de main à immerger (pour visualiser l'illusion thermique)
- **Grandeurs mesurables / observables (Outputs)** :
  - Sensation affichée (`Très froid`, `Froid`, `Tiède`, `Chaud`, `Attention brûlant !`).
  - Température réelle en `°C` (conversion SI `T_K = T_C + 273.15` interne).
  - Vapeur stylisée au-dessus de l'eau au-delà de `50 °C`.
- **Modèle mathématique & équations exactes** :
  - Écart perçu simplifié : `Delta_T = T_bac - T_adaptation` (où `T_adaptation` tend vers la température du bac précédent).
  - Seuil d'alerte sécurité : `T >= 50 °C`.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Classer trois bacs `10 °C`, `25 °C` et `45 °C` du plus froid au plus chaud.
  2. Tester l'illusion : plonger virtuellement la main dans l'eau froide (`10 °C`) puis dans l'eau tiède (`25 °C`) : elle paraît « chaude ».
  3. Identifier les situations dangereuses (`T = 55 °C` → alerte sécurité).
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P2`
- **Statut de vérification** : `to-verify`

---

## Leçon 4 : Propriétés sensorielles simples de l'eau (liquide) et des solides

### 1. Identification exacte
- **Cycle** : Primaire (السلك الابتدائي)
- **Niveau** : 1ère année primaire (`1AP` / 1AEP)
- **Semestre** : `S2` (Unité 4 : *L'eau et la nature* — approche matière uniquement)
- **Unité / Domaine** : Matière et propriétés simples (`المادة وخصائصها البسيطة`)
- **Titre officiel (FR)** : Propriétés simples de l'eau et des objets solides
- **Titre officiel (AR)** : خاصيات بسيطة للماء والأجسام الصلبة
- **ID unique** : `1ap-ev-proprietes-eau-solides`
- **Statut de vérification** : `to-verify` (l'unité 4 est centrée sur l'eau et la nature ; le volet physique solide/liquide est abordé de façon préparatoire)

### 2. Objectifs pédagogiques & concepts clés
- Reconnaître que l'eau coule et prend la forme du récipient qui la contient.
- Distinguer un objet **solide** (forme propre, on peut le saisir) d'un **liquide** (coule entre les doigts).
- Observer la surface horizontale de l'eau au repos (notion intuitive).

### 3. Cartographie des expériences / TP simulables

#### TP 4.1 : Verser de l'eau dans des récipients de formes différentes
- **Nom exact du TP / de la manipulation** : Transvasement d'eau et d'un solide entre plusieurs récipients
- **Hypothèse / Problématique** : L'eau garde-t-elle la même forme quand on la verse dans un autre verre ? Et une bille ?
- **Matériel virtuel à modéliser en 3D** : Pichet d'eau gradué, 3 récipients transparents (cylindre étroit, bol large, flacon conique), une bille/cube solide, plateau de laboratoire.
- **Paramètres manipulables (Inputs / Sliders)** :
  - Contenu à verser : `Eau (liquide)` / `Cube bois (solide)`
  - Récipient cible : `Cylindre` / `Bol large` / `Flacon conique`
  - Volume d'eau `V` : `0.05 L` à `0.30 L` (`5e-5` à `3e-4 m^3`)
  - Inclinaison du récipient : `-20°` à `+20°`
- **Grandeurs mesurables / observables (Outputs)** :
  - Forme adoptée par l'eau (épouse le fond) vs forme invariante du solide.
  - Hauteur du liquide `h_liq` (en `cm`) selon la forme du récipient.
  - Surface libre qui reste horizontale lors de l'inclinaison.
- **Modèle mathématique & équations exactes** :
  - Conservation du volume : `V = constante`.
  - Pour le cylindre de rayon `r` : `h_liq = V / (pi * r^2)`.
  - Pour le solide : dimensions constantes quel que soit le récipient.
- **Scénarios d'expérimentation / Exemples concrets** :
  1. Verser `0.2 L` d'eau du cylindre dans le bol large : la hauteur baisse mais le volume reste identique.
  2. Déposer le cube dans les trois récipients : sa forme ne change jamais.
  3. Incliner doucement le verre d'eau de `15°` et observer que la surface libre demeure horizontale.
- **Mode de représentation recommandé** : `3D`
- **Niveau de priorité / faisabilité** : `P1`
- **Statut de vérification** : `to-verify`

---

## Tableau récapitulatif — 1AP

| ID | Titre FR | Semestre | Nb TP | Priorités (P1/P2/P3) | Statut |
|---|---|---:|---:|---|---|
| `1ap-ev-pousser-tirer` | Pousser et tirer des objets | S2 | 1 | P1: 1, P2: 0, P3: 0 | `to-verify` |
| `1ap-ev-chute-objets` | Chute des objets vers le sol (soulever et lâcher) | S2 | 1 | P1: 1, P2: 0, P3: 0 | `to-verify` |
| `1ap-ev-chaud-froid` | Distinguer le chaud et le froid | S1 | 1 | P1: 0, P2: 1, P3: 0 | `to-verify` |
| `1ap-ev-proprietes-eau-solides` | Propriétés simples de l'eau et des objets solides | S2 | 1 | P1: 1, P2: 0, P3: 0 | `to-verify` |
