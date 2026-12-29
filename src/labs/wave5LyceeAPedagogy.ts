import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE5_LYCEE_A_COURSE_SHEETS: Record<string, CourseSheet> = {
  // =========================================================================
  // 1. THREE FORCES EQUILIBRIUM (TC)
  // =========================================================================
  'three-forces-equilibrium': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Énoncer et vérifier expérimentalement les deux conditions d’équilibre d’un solide soumis à trois forces non parallèles.',
        ar: 'صياغة والتحقق تجريبياً من شرطي توازن جسم صلب خاضع لثلاث قوى غير متوازية.',
      },
      {
        fr: 'Construire le polygone des forces (méthode géométrique) et vérifier sa fermeture : F⃗₁ + F⃗₂ + F⃗₃ = 0⃗.',
        ar: 'إنشاء مضلع القوى (الطريقة الهندسية) والتحقق من انغلاقه: F⃗₁ + F⃗₂ + F⃗₃ = 0⃗.',
      },
      {
        fr: 'Utiliser la méthode analytique (projection sur deux axes orthogonaux Ox et Oy) pour calculer l’intensité et la direction d’une force inconnue.',
        ar: 'استعمال الطريقة التحليلية (الإسقاط على محورين متعامدين Ox و Oy) لحساب شدة واتجاه قوة مجهولة.',
      },
    ],
    summary: {
      fr: 'Lorsqu’un solide de masse négligeable est en équilibre sous l’action de trois forces coplanaires non parallèles F⃗₁, F⃗₂ et F⃗₃, leurs droites d’action sont concourantes en un même point et leur somme vectorielle est nulle : F⃗₁ + F⃗₂ + F⃗₃ = 0⃗. Ainsi, la troisième force F⃗₃ est directement opposée à la résultante F⃗₁ + F⃗₂ et son intensité vaut F₃ = √(F₁² + F₂² + 2·F₁·F₂·cos α).',
      ar: 'عندما يكون جسم صلب ذو كتلة مهملة في توازن تحت تأثير ثلاث قوى مستوية وغير متوازية F⃗₁ و F⃗₂ و F⃗₃، تكون خطوط تأثيرها متلاقية في نفس النقطة ومجموعها المتجهي منعدماً: F⃗₁ + F⃗₂ + F⃗₃ = 0⃗. ومن ثم تكون القوة الثالثة F⃗₃ معاكسة لمحصلة القوتين F⃗₁ + F⃗₂ وشدتها F₃ = √(F₁² + F₂² + 2·F₁·F₂·cos α).',
    },
    keyPoints: [
      {
        fr: 'Condition 1 (géométrique) : les trois droites d’action sont coplanaires et concourantes.',
        ar: 'الشرط الأول (هندسي): خطوط تأثير القوى الثلاث مستوية ومتلاقية في نقطة واحدة.',
      },
      {
        fr: 'Condition 2 (vectorielle) : F⃗₁ + F⃗₂ + F⃗₃ = 0⃗ (le polygone des forces est un triangle fermé).',
        ar: 'الشرط الثاني (متجهي): F⃗₁ + F⃗₂ + F⃗₃ = 0⃗ (مضلع القوى مثلث مغلق).',
      },
      {
        fr: 'Cas particuliers : pour α = 90°, F₃ = √(F₁² + F₂²) ; pour F₁ = F₂ et α = 120°, F₃ = F₁ = F₂.',
        ar: 'حالات خاصة: عند α = 90° تكون F₃ = √(F₁² + F₂²)، وعند F₁ = F₂ و α = 120° تكون F₃ = F₁ = F₂.',
      },
    ],
    observations: [
      {
        fr: 'Les trois dynamomètres tirent sur l’anneau central le long de droites qui se coupent toutes au centre de l’anneau.',
        ar: 'تجر الدينامومترات الثلاثة الحلقة المركزية وفق خطوط تأثير تتلاقى كلها في مركز الحلقة.',
      },
      {
        fr: 'Lorsque l’angle α entre F⃗₁ et F⃗₂ augmente de 30° à 150°, l’intensité F₃ nécessaire à l’équilibre diminue continûment.',
        ar: 'عندما تزداد الزاوية α بين F⃗₁ و F⃗₂ من 30° إلى 150°، تتناقص شدة القوة الموازنة F₃ باستمرار.',
      },
    ],
    interpretations: [
      {
        fr: 'Plus l’angle α est grand, plus les composantes de F⃗₁ et F⃗₂ se compensent partiellement, ce qui réduit leur résultante ‖F⃗₁ + F⃗₂‖ = F₃.',
        ar: 'كلما كبرت الزاوية α، تعاكست مركبتا F⃗₁ و F⃗₂ بشكل أكبر مما يقلص شدة المحصلة ‖F⃗₁ + F⃗₂‖ = F₃.',
      },
      {
        fr: 'Si les trois droites d’action n’étaient pas concourantes, le solide subirait un couple de rotation et ne resterait pas en équilibre.',
        ar: 'لو لم تكن خطوط التأثير متلاقية، لخضع الجسم لعزم دوران ولما بقي في حالة توازن.',
      },
    ],
    toTest: [
      {
        fr: 'Règle F₁ = 6 N, F₂ = 8 N et α = 90° : vérifie que F₃ = 10 N (triangle rectangle 6–8–10).',
        ar: 'اضبط F₁ = 6 N و F₂ = 8 N و α = 90° وتحقق من أن F₃ = 10 N (مثلث قائم الزاوية 6-8-10).',
      },
      {
        fr: 'Règle F₁ = F₂ = 5 N et α = 120° : observe la symétrie parfaite à 120° entre les trois forces.',
        ar: 'اضبط F₁ = F₂ = 5 N و α = 120° ولاحظ التماثل التام بزاوية 120° بين القوى الثلاث.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Deux forces perpendiculaires (α = 90°) d’intensités F₁ = 3 N et F₂ = 4 N agissent sur un anneau. Quelle intensité F₃ assure l’équilibre ?',
          ar: 'تطبق قوتان متعامدتان (α = 90°) شدتهما F₁ = 3 N و F₂ = 4 N على حلقة. ما شدة القوة F₃ اللازمة للتوازن؟',
        },
        options: [
          { fr: '1 N', ar: '1 N' },
          { fr: '5 N', ar: '5 N' },
          { fr: '7 N', ar: '7 N' },
          { fr: '12 N', ar: '12 N' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Pour α = 90°, cos(90°) = 0 donc F₃ = √(3² + 4²) = √25 = 5 N.',
          ar: 'عند α = 90° يكون cos(90°) = 0 ومنه F₃ = √(3² + 4²) = √25 = 5 N.',
        },
      },
      {
        question: {
          fr: 'Un solide soumis à trois forces coplanaires non parallèles est en équilibre si :',
          ar: 'يكون جسم صلب خاضع لثلاث قوى مستوية وغير متوازية في توازن إذا:',
        },
        options: [
          { fr: 'F₁ + F₂ + F₃ = 0 (somme des normes nulle)', ar: 'F₁ + F₂ + F₃ = 0 (مجموع الشدات منعدم)' },
          { fr: 'Les trois forces ont forcément la même intensité', ar: 'كانت للقوى الثلاث نفس الشدة بالضرورة' },
          { fr: 'Les droites d’action sont concourantes et F⃗₁ + F⃗₂ + F⃗₃ = 0⃗', ar: 'كانت خطوط التأثير متلاقية و F⃗₁ + F⃗₂ + F⃗₃ = 0⃗' },
          { fr: 'Les angles entre les forces valent toujours 90°', ar: 'كانت الزوايا بين القوى تساوي دائماً 90°' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L’équilibre statique requiert la concourance des trois droites d’action (moment résultant nul) et la nullité de la somme vectorielle.',
          ar: 'يتطلب التوازن السكوني تلاقي خطوط التأثير الثلاثة وانعدام المجموع المتجهي للقوى.',
        },
      },
    ],
  },

  // =========================================================================
  // 2. ACTIVE DIPOLE & POUILLET'S LAW (TC)
  // =========================================================================
  'active-dipole-pouillet': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Tracer et exploiter la caractéristique tension–courant U(I) d’un générateur linéaire pour déterminer sa f.é.m. E et sa résistance interne r.',
        ar: 'خط واستثمار مميزة التوتر-التيار U(I) لمولد خطي لتحديد قوته الكهرمحركة E ومقاومته الداخلية r.',
      },
      {
        fr: 'Déterminer graphiquement et analytiquement le point de fonctionnement P(I, U) d’un circuit générateur–conducteur ohmique.',
        ar: 'تحديد نقطة الاشتغال P(I, U) مبيانياً وحسابياً لدارة تتكون من مولد وموصل أومي.',
      },
      {
        fr: 'Appliquer la loi de Pouillet I = E / (R + r) et évaluer le rendement électrique η = U / E.',
        ar: 'تطبيق قانون بويي I = E / (R + r) وحساب المردود الكهربائي η = U / E.',
      },
    ],
    summary: {
      fr: 'Un générateur réel est caractérisé par sa force électromotrice E (tension à vide, lorsque I = 0) et sa résistance interne r : la loi d’Ohm à ses bornes s’écrit U = E − r·I. Associé en série avec un résistor de résistance R, le circuit est parcouru par le courant de Pouillet I = E / (R + r) et le point de fonctionnement P(I, U) est l’intersection des droites U = E − r·I et U = R·I.',
      ar: 'يتميز المولد الحقيقي بقوته الكهرمحركة E (التوتر في الدارة المفتوحة عند I = 0) وبمقاومته الداخلية r وفق قانون أوم: U = E − r·I. عند ربطه على التوالي مع موصل أومي مقاومته R، يمر في الدارة تيار بويي I = E / (R + r) وتمثل نقطة الاشتغال P(I, U) تقاطع المستقيمين U = E − r·I و U = R·I.',
    },
    keyPoints: [
      {
        fr: 'Loi d’Ohm pour un générateur : U = E − r·I ; la pente de U(I) vaut −r et l’ordonnée à l’origine vaut E.',
        ar: 'قانون أوم لمولد: U = E − r·I؛ ميل المستقيم U(I) يساوي −r والأرتوب عند الأصل يساوي E.',
      },
      {
        fr: 'Loi de Pouillet : I = E / (R + r) ; courant de court-circuit (R = 0) : I_cc = E / r.',
        ar: 'قانون بويي: I = E / (R + r)؛ تيار الدارة القصيرة (R = 0): I_cc = E / r.',
      },
      {
        fr: 'Rendement : η = U / E = R / (R + r) ; puissance utile P_u = U·I maximale lorsque R = r (η = 50 %).',
        ar: 'المردود: η = U / E = R / (R + r)؛ القدرة النافعة P_u = U·I تكون قصوى عندما R = r (η = 50%).',
      },
    ],
    observations: [
      {
        fr: 'Lorsque la résistance de charge R diminue, le courant I augmente et la tension U aux bornes du générateur chute à cause du terme −r·I.',
        ar: 'عندما تنقص مقاومة الموصل الأومي R، ترتفع شدة التيار I وينخفض التوتر U بين مربطي المولد بسبب الحد −r·I.',
      },
      {
        fr: 'Sur le graphe, le point d’intersection P se déplace le long de la droite décroissante du générateur quand on fait varier le rhéostat R.',
        ar: 'على المبيان، تنتقل نقطة التقاطع P على طول المستقيم التناقصي للمولد عند تغيير قيمة المعدلة R.',
      },
    ],
    interpretations: [
      {
        fr: 'Une partie de la puissance fournie par le générateur (r·I²) est dissipée par effet Joule dans sa propre résistance interne r.',
        ar: 'يضيع جزء من القدرة الكهربائية (r·I²) بمفعول جول داخل المقاومة الداخلية r للمولد.',
      },
      {
        fr: 'Pour obtenir un rendement proche de 100 %, il faut choisir R >> r afin de minimiser la chute de tension interne r·I.',
        ar: 'للحصول على مردود قريب من 100% يجب اختيار R >> r لتقليص هبوط التوتر الداخلي r·I.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe E = 12 V et r = 4 Ω, puis balaie R de 2 à 20 Ω : vérifie que la puissance utile P_u passe par un maximum à R = 4 Ω.',
        ar: 'ثبّت E = 12 V و r = 4 Ω ثم غيّر R من 2 إلى 20 Ω وتحقق من أن القدرة النافعة P_u تبلغ قيمتها القصوى عند R = 4 Ω.',
      },
      {
        fr: 'Observe comment l’augmentation de r abaisse la pente de la caractéristique générateur et réduit I_cc.',
        ar: 'لاحظ كيف يؤدي رفع r إلى زيادة انحدار مميزة المولد وتقليص تيار الدارة القصيرة I_cc.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un générateur (E = 12 V, r = 2 Ω) alimente un conducteur ohmique R = 10 Ω. Quelle est l’intensité I du courant ?',
          ar: 'يغذي مولد (E = 12 V و r = 2 Ω) موصلاً أومياً مقاومته R = 10 Ω. ما شدة التيار I المار في الدارة؟',
        },
        options: [
          { fr: '0,8 A', ar: '0,8 A' },
          { fr: '1,0 A', ar: '1,0 A' },
          { fr: '1,2 A', ar: '1,2 A' },
          { fr: '6,0 A', ar: '6,0 A' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Par la loi de Pouillet : I = E / (R + r) = 12 / (10 + 2) = 1,0 A (et U = R·I = 10 V).',
          ar: 'حسب قانون بويي: I = E / (R + r) = 12 / (10 + 2) = 1,0 A (ويكون التوتر U = 10 V).',
        },
      },
      {
        question: {
          fr: 'Dans le même circuit (E = 12 V, r = 2 Ω, R = 10 Ω), que vaut la tension U aux bornes du générateur ?',
          ar: 'في نفس الدارة (E = 12 V و r = 2 Ω و R = 10 Ω)، كم يساوي التوتر U بين مربطي المولد؟',
        },
        options: [
          { fr: '12 V', ar: '12 V' },
          { fr: '10 V', ar: '10 V' },
          { fr: '8 V', ar: '8 V' },
          { fr: '2 V', ar: '2 V' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'U = E − r·I = 12 − 2 × 1,0 = 10 V (ce qui coïncide bien avec R·I = 10 × 1,0 = 10 V).',
          ar: 'U = E − r·I = 12 − 2 × 1,0 = 10 V، وهي نفسها قيمة R·I = 10 V.',
        },
      },
    ],
  },

  // =========================================================================
  // 3. VSEPR MOLECULAR GEOMETRY (TC)
  // =========================================================================
  'vsepr-molecular-geometry': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Établir la représentation de Lewis de molécules usuelles (H₂O, CH₄, NH₃, CO₂) en distinguant doublets liants et non liants.',
        ar: 'إنشاء تمثيل لويس لجزيئات اعتيادية (H₂O، CH₄، NH₃، CO₂) مع التمييز بين الأزواج الرابطة وغير الرابطة.',
      },
      {
        fr: 'Prévoir la géométrie spatiale d’une molécule simple à l’aide de la méthode de répulsion des paires électroniques (VSEPR).',
        ar: 'توقع الهندسة الفضائية لجزيئة بسيطة اعتماداً على نموذج تنافر الأزواج الإلكترونية (VSEPR).',
      },
      {
        fr: 'Expliquer l’évolution des angles de liaison (109,5° → 107° → 104,5° et 180°) et relier géométrie et polarité.',
        ar: 'تفسير تغير زوايا الروابط (109,5° ← 107° ← 104,5° و 180°) وربط الهندسة بقطبية الجزيئة.',
      },
    ],
    summary: {
      fr: 'Selon le modèle VSEPR (répulsion des paires électroniques de la couche de valence), les doublets liants et non liants autour de l’atome central s’orientent de manière à être le plus éloignés possible les uns des autres. Ainsi, 4 doublets donnent une géométrie tétraédrique (CH₄, 109,5°), pyramidale avec 1 doublet non liant (NH₃, 107°) ou coudée avec 2 doublets non liants (H₂O, 104,5°), tandis que 2 directions de liaison sans doublet non liant donnent une molécule linéaire (CO₂, 180°).',
      ar: 'وفق نموذج VSEPR، تتوزع الأزواج الإلكترونية الرابطة وغير الرابطة حول الذرة المركزية بحيث تتباعد إلى أقصى حد ممكن. وهكذا تعطي 4 أزواج هندسة رباعية الأوجه (CH₄، 109,5°)، أو هرمية بوجود زوج غير رابط (NH₃، 107°)، أو منحنية بوجود زوجين غير رابطين (H₂O، 104,5°)، بينما يعطي اتجاهان للروابط دون أزواج غير رابطة هندسة خطية (CO₂، 180°).',
    },
    keyPoints: [
      {
        fr: 'CH₄ (AX₄) : 4 liaisons simples, 0 doublet non liant ⇒ tétraédrique (109,5°), apolaire.',
        ar: 'CH₄ (AX₄): 4 روابط بسيطة، 0 زوج غير رابط ⇒ رباعي الأوجه (109,5°)، غير قطبي.',
      },
      {
        fr: 'NH₃ (AX₃E₁) : 3 liaisons + 1 doublet non liant ⇒ pyramidale (107°), polaire.',
        ar: 'NH₃ (AX₃E₁): 3 روابط + زوج غير رابط ⇒ هرمية (107°)، قطبية.',
      },
      {
        fr: 'H₂O (AX₂E₂) : 2 liaisons + 2 doublets non liants ⇒ coudée (104,5°), polaire ; CO₂ (AX₂) : linéaire (180°), apolaire.',
        ar: 'H₂O (AX₂E₂): رابطتان + زوجان غير رابطين ⇒ منحنية (104,5°)، قطبية؛ و CO₂ (AX₂): خطية (180°)، غير قطبية.',
      },
    ],
    observations: [
      {
        fr: 'En affichant les lobes translucides des doublets non liants, on voit clairement qu’ils occupent les sommets vacants du tétraèdre dans NH₃ et H₂O.',
        ar: 'عند إظهار فصوص الأزواج غير الرابطة، نلاحظ بوضوح أنها تشغل الرؤوس المتبقية من رباعي الأوجه في NH₃ و H₂O.',
      },
      {
        fr: 'Dans CO₂, les deux liaisons doubles C=O s’alignent parfaitement à 180° car le carbone central ne porte aucun doublet non liant.',
        ar: 'في جزيئة CO₂ تصطف الرابطتان الثنائيتان C=O بشكل مستقيمي بزاوية 180° لعدم وجود أزواج غير رابطة حول الكربون.',
      },
    ],
    interpretations: [
      {
        fr: 'Un doublet non liant est plus volumineux et plus répulsif qu’un doublet liant : il comprime l’angle entre les liaisons (109,5° → 107° → 104,5°).',
        ar: 'يشغل الزوج غير الرابط حيزاً أكبر ويسبب تنافراً أشد من الزوج الرابط، مما يضغط الزاوية بين الروابط من 109,5° إلى 107° ثم 104,5°.',
      },
      {
        fr: 'La symétrie de CH₄ et CO₂ compense les moments dipolaires de liaison (molécules apolaires), contrairement à H₂O et NH₃.',
        ar: 'يعوض التماثل الهندسي في CH₄ و CO₂ قطبية الروابط فتكون الجزيئة غير قطبية، عكس H₂O و NH₃.',
      },
    ],
    toTest: [
      {
        fr: 'Passe de CH₄ → NH₃ → H₂O avec les doublets non liants visibles et compare l’angle sur le graphique.',
        ar: 'انتقل من CH₄ ← NH₃ ← H₂O مع إظهار الأزواج غير الرابطة وقارن الزوايا على المبيان.',
      },
      {
        fr: 'Compare H₂O et CO₂ : deux molécules triatomiques mais l’une est coudée (104,5°) et l’autre linéaire (180°).',
        ar: 'قارن بين H₂O و CO₂: كلتاهما ثلاثيتا الذرات لكن الأولى منحنية (104,5°) والثانية خطية (180°).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pourquoi la molécule d’eau H₂O est-elle coudée (104,5°) et non linéaire comme CO₂ (180°) ?',
          ar: 'لماذا تكون جزيئة الماء H₂O منحنية (104,5°) وليست خطية مثل CO₂ (180°)؟',
        },
        options: [
          { fr: 'Parce que l’hydrogène est plus lourd que l’oxygène', ar: 'لأن الهيدروجين أثقل من الأكسجين' },
          { fr: 'À cause des 2 doublets non liants portés par l’atome d’oxygène central', ar: 'بسبب الزوجين غير الرابطين حول ذرة الأكسجين المركزية' },
          { fr: 'Parce que H₂O possède des liaisons doubles', ar: 'لأن جزيئة الماء تحتوي على روابط ثنائية' },
          { fr: 'À cause de la gravité terrestre', ar: 'بسبب الجاذبية الأرضية' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’oxygène central de H₂O possède 2 doublets liants et 2 doublets non liants (type AX₂E₂), ce qui repousse les deux liaisons O–H en géométrie coudée à 104,5°.',
          ar: 'تحمل ذرة الأكسجين في H₂O زوجين رابطين وزوجين غير رابطين (AX₂E₂)، مما يدفع الرابطتين O–H نحو هندسة منحنية بزاوية 104,5°.',
        },
      },
      {
        question: {
          fr: 'Quelle est la géométrie spatiale et l’angle de liaison exact de la molécule de méthane CH₄ ?',
          ar: 'ما الهندسة الفضائية وزاوية الرابطة الدقيقة لجزيئة الميثان CH₄؟',
        },
        options: [
          { fr: 'Plane carrée, 90°', ar: 'مستوية مربعة، 90°' },
          { fr: 'Pyramidale, 107°', ar: 'هرمية، 107°' },
          { fr: 'Tétraédrique, 109,5°', ar: 'رباعي الأوجه، 109,5°' },
          { fr: 'Linéaire, 180°', ar: 'خطية، 180°' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'CH₄ est de type AX₄ (4 doublets liants identiques, 0 doublet non liant) : les 4 atomes H occupent les sommets d’un tétraèdre régulier (angle 109,5°).',
          ar: 'جزيئة CH₄ من نوع AX₄ (4 أزواج رابطة متماثلة و 0 زوج غير رابط)، فتتخذ هندسة رباعي أوجه منتظم بزاوية 109,5°.',
        },
      },
    ],
  },

  // =========================================================================
  // 4. CONDUCTIMETRY OF IONIC SOLUTIONS (1BAC)
  // =========================================================================
  'conductimetry-solution': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Définir la conductance G (en S) et la conductivité σ (en S·m⁻¹) d’une solution électrolytique et les relier par la constante de cellule k = S/L.',
        ar: 'تعريف المواصلة G (بالسيمنس S) والموصلية σ (بـ S·m⁻¹) لمحلول إلكتروليتي وربطهما بثابتة الخلية k = S/L.',
      },
      {
        fr: 'Appliquer la loi additive de Kohlrausch σ = Σ λᵢ·[Xᵢ] en veillant à convertir les concentrations en mol·m⁻³.',
        ar: 'تطبيق قانون كولراوش σ = Σ λᵢ·[Xᵢ] مع الحرص على تحويل التراكيز إلى mol·m⁻³.',
      },
      {
        fr: 'Comparer la mobilité conductrice des ions H₃O⁺ et HO⁻ à celle des ions Na⁺ et Cl⁻ et exploiter une droite d’étalonnage G(C).',
        ar: 'مقارنة الموصلية المولية الأيونية لـ H₃O⁺ و HO⁻ مع Na⁺ و Cl⁻ واستثمار منحنى المعايرة G(C).',
      },
    ],
    summary: {
      fr: 'Une solution ionique conduit le courant électrique grâce à la migration des cations et des anions. La conductance mesurée par une cellule constituée de deux plaques parallèles de surface S séparées par L vaut G = σ·(S/L). En solution diluée, la conductivité obéit à la loi de Kohlrausch : σ = Σ λᵢ·[Xᵢ] avec [Xᵢ] en mol·m⁻³ (= mmol·L⁻¹). Les ions H₃O⁺ et HO⁻ possèdent des conductivités molaires ioniques exceptionnellement élevées.',
      ar: 'يوصل المحلول الأيوني التيار الكهربائي بفضل انتقال الكاتيونات والأنيونات. تساوي المواصلة المقاسة بخلية من صفيحتين متوازيتين مساحتهما S والمسافة بينهما L العلاقة G = σ·(S/L). في المحاليل المخففة تخضع الموصلية لقانون كولراوش σ = Σ λᵢ·[Xᵢ] مع [Xᵢ] بـ mol·m⁻³ (= mmol·L⁻¹). ويتميز الأيونان H₃O⁺ و HO⁻ بموصلية مولية أيونية مرتفعة جداً.',
    },
    keyPoints: [
      {
        fr: 'Relation géométrique : G = σ · (S / L) = k · σ, avec G en S, σ en S·m⁻¹ et S/L en m.',
        ar: 'العلاقة الهندسية: G = σ · (S / L) = k · σ حيث G بـ S و σ بـ S·m⁻¹ و S/L بـ m.',
      },
      {
        fr: 'Conversion clé : 1 mmol/L = 1 mol/m³ ⇒ σ (mS/m) = (λ_+ + λ_−) · C (mmol/L).',
        ar: 'تحويل أساسي: 1 mmol/L = 1 mol/m³ ومنه σ (mS/m) = (λ_+ + λ_−) · C (mmol/L).',
      },
      {
        fr: 'À 25 °C : λ(H₃O⁺) = 35,0 > λ(HO⁻) = 19,9 > λ(Cl⁻) = 7,63 > λ(Na⁺) = 5,01 mS·m²/mol.',
        ar: 'عند 25 °C: λ(H₃O⁺) = 35,0 > λ(HO⁻) = 19,9 > λ(Cl⁻) = 7,63 > λ(Na⁺) = 5,01 mS·m²/mol.',
      },
    ],
    observations: [
      {
        fr: 'La courbe G(C) est une droite passant par l’origine, dont la pente dépend à la fois de la nature des ions et de la constante de cellule S/L.',
        ar: 'المنحنى G(C) عبارة عن مستقيم يمر من أصل المعلم، ويتعلق ميله بطبيعة الأيونات وبثابتة الخلية S/L.',
      },
      {
        fr: 'À concentration identique, la solution d’acide chlorhydrique HCl affiche une conductance plus de trois fois supérieure à celle de NaCl.',
        ar: 'عند نفس التركيز، يعطي محلول حمض الكلوريدريك HCl مواصلة تفوق مواصلة NaCl بأكثر من ثلاث مرات.',
      },
    ],
    interpretations: [
      {
        fr: 'La linéarité de G(C) permet de doser une concentration inconnue par simple mesure de conductance (dosage par étalonnage).',
        ar: 'تسمح خطية G(C) بتحديد تركيز مجهول انطلاقاً من قياس بسيط للمواصلة (المعايرة بالمنحنى المرجعي).',
      },
      {
        fr: 'La mobilité exceptionnelle de H₃O⁺ et HO⁻ dans l’eau s’explique par le mécanisme de saut de proton le long des liaisons hydrogène (mécanisme de Grotthuss).',
        ar: 'تُفسَّر الحركية العالية لأيوني H₃O⁺ و HO⁻ في الماء بآلية انتقال البروتونات عبر الروابط الهيدروجينية.',
      },
    ],
    toTest: [
      {
        fr: 'Compare G à C = 10 mmol/L et k = 1,0 cm pour NaCl, NaOH et HCl.',
        ar: 'قارن قيمة G عند C = 10 mmol/L و k = 1,0 cm بالنسبة لـ NaCl و NaOH و HCl.',
      },
      {
        fr: 'Double la constante de cellule k de 1,0 à 2,0 cm : vérifie que G double alors que σ reste inchangée !',
        ar: 'ضاعف ثابتة الخلية k من 1,0 إلى 2,0 cm وتحقق من أن G تتضاعف بينما تبقى σ ثابتة!',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la conductivité σ d’une solution de NaCl à C = 10 mmol/L (λ(Na⁺) = 5,01 et λ(Cl⁻) = 7,63 mS·m²/mol) ?',
          ar: 'ما موصلية σ لمحلول NaCl تركيزه C = 10 mmol/L علماً أن λ(Na⁺) = 5,01 و λ(Cl⁻) = 7,63 mS·m²/mol؟',
        },
        options: [
          { fr: '12,64 mS/m', ar: '12,64 mS/m' },
          { fr: '126,4 mS/m', ar: '126,4 mS/m' },
          { fr: '1,264 mS/m', ar: '1,264 mS/m' },
          { fr: '426,3 mS/m', ar: '426,3 mS/m' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme 10 mmol/L = 10 mol/m³, σ = (5,01 + 7,63) × 10 = 126,4 mS/m.',
          ar: 'بما أن 10 mmol/L = 10 mol/m³، فإن σ = (5,01 + 7,63) × 10 = 126,4 mS/m.',
        },
      },
      {
        question: {
          fr: 'Si l’on double la surface immergée S des plaques d’une cellule conductimétrique sans changer la solution :',
          ar: 'إذا ضاعفنا المساحة المغمورة S لصفيحتي خلية قياس المواصلة دون تغيير المحلول:',
        },
        options: [
          { fr: 'σ double et G reste constante', ar: 'تتضاعف σ وتبقى G ثابتة' },
          { fr: 'G double et σ reste constante', ar: 'تتضاعف G وتبقى σ ثابتة' },
          { fr: 'G et σ sont divisées par 2', ar: 'تنقسم G و σ على 2' },
          { fr: 'G et σ restent toutes deux inchangées', ar: 'تبقى G و σ ثابتتين معاً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La conductivité σ est une grandeur intrinsèque à la solution, tandis que G = σ·(S/L) est proportionnelle à S.',
          ar: 'الموصلية σ مقدار خاص بالمحلول فقط، بينما المواصلة G = σ·(S/L) تتناسب اطراداً مع المساحة S.',
        },
      },
    ],
  },

  // =========================================================================
  // 5. REDOX REACTIONS (1BAC)
  // =========================================================================
  'redox-reactions': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Identifier l’oxydant, le réducteur et les couples Ox/Red mis en jeu dans une réaction d’oxydo-réduction.',
        ar: 'تحديد المؤكسد والمختزل والمزدوجتين Ox/Red المتدخلتين في تفاعل أكسدة-اختزال.',
      },
      {
        fr: 'Écrire les demi-équations électroniques puis l’équation bilan équilibrée (conservation des éléments et des charges).',
        ar: 'كتابة نصفي المعادلتين الإلكترونيتين ثم المعادلة الحصيلة المتوازنة (انحفاظ العناصر والشحنة).',
      },
      {
        fr: 'Suivre l’avancement x(t), la masse de métal déposé et l’évolution des quantités de matière d’ions au cours du temps.',
        ar: 'تتبع التقدم x(t) وكتلة الفلز المتوضع وتطور كميات مادة الأيونات بدلالة الزمن.',
      },
    ],
    summary: {
      fr: 'Un oxydant est une espèce capable de capter un ou plusieurs électrons (réduction) et un réducteur est une espèce capable de céder un ou plusieurs électrons (oxydation). Dans la réaction Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), les ions Cu²⁺ bleus sont réduits en cuivre métallique rougeâtre tandis que le zinc s’oxyde en Zn²⁺ incolore. Dans Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s), l’argent se dépose en cristaux brillants et la solution bleuit.',
      ar: 'المؤكسد نوع كيميائي قادر على اكتساب إلكترون أو أكثر (اختزال)، والمختزل نوع قادر على فقدان إلكترون أو أكثر (أكسدة). في التفاعل Zn(s) + Cu²⁺ → Zn²⁺ + Cu(s) تختزل أيونات Cu²⁺ الزرقاء إلى فلز النحاس الأحمر بينما يتأكسد الزنك إلى Zn²⁺ عديم اللون. وفي التفاعل Cu(s) + 2 Ag⁺ → Cu²⁺ + 2 Ag(s) تتوضع الفضة اللامعة ويزرق المحلول.',
    },
    keyPoints: [
      {
        fr: 'Oxydation = perte d’électrons (Red → Ox + n e⁻) ; Réduction = gain d’électrons (Ox + n e⁻ → Red).',
        ar: 'الأكسدة = فقدان إلكترونات (Red → Ox + n e⁻)؛ الاختزال = اكتساب إلكترونات (Ox + n e⁻ → Red).',
      },
      {
        fr: 'Pour Zn + Cu²⁺ : n(Cu²⁺) = n₀ − x, n(Zn²⁺) = x, m(Cu) = x · M(Cu).',
        ar: 'بالنسبة لـ Zn + Cu²⁺: n(Cu²⁺) = n₀ − x و n(Zn²⁺) = x و m(Cu) = x · M(Cu).',
      },
      {
        fr: 'Pour Cu + 2 Ag⁺ : 2 ions Ag⁺ sont consommés pour 1 ion Cu²⁺ formé (n(Ag⁺) = n₀ − 2x, m(Ag) = 2x · M(Ag)).',
        ar: 'بالنسبة لـ Cu + 2 Ag⁺: يستهلك أيونان من Ag⁺ لتكوين أيون واحد من Cu²⁺ (n(Ag⁺) = n₀ − 2x و m(Ag) = 2x · M(Ag)).',
      },
    ],
    observations: [
      {
        fr: 'Pour Zn + Cu²⁺, la teinte bleue caractéristique des ions Cu²⁺ s’éclaircit progressivement tandis qu’un dépôt cuivré recouvre la lame de zinc.',
        ar: 'في تفاعل Zn + Cu²⁺، يخفت اللون الأزرق المميز لأيونات Cu²⁺ تدريجياً بينما يغطي توضع نحاسي أحمر صفيحة الزنك.',
      },
      {
        fr: 'Pour Cu + Ag⁺, la solution initialement incolore devient bleue (formation de Cu²⁺) et un dépôt argenté brillant apparaît sur le cuivre.',
        ar: 'في تفاعل Cu + Ag⁺، يصبح المحلول عديم اللون أزرق اللون (تكون Cu²⁺) ويظهر توضع فضي لامع على النحاس.',
      },
    ],
    interpretations: [
      {
        fr: 'La décoloration (ou l’apparition du bleu) est directement liée à la variation de la concentration des ions Cu²⁺(aq) hydratés.',
        ar: 'يرتبط زوال اللون الأزرق (أو ظهوره) مباشرة بتغير تركيز أيونات النحاس الثاني Cu²⁺(aq) في المحلول.',
      },
      {
        fr: 'La stœchiométrie 2:1 dans Cu + 2 Ag⁺ impose que x_max = n₀(Ag⁺) / 2, donc n(Cu²⁺) final vaut la moitié de n₀(Ag⁺).',
        ar: 'تفرض المعاملات التناسبية 2:1 في Cu + 2 Ag⁺ أن x_max = n₀(Ag⁺) / 2، أي أن n(Cu²⁺) النهائية تساوي نصف n₀(Ag⁺).',
      },
    ],
    toTest: [
      {
        fr: 'Fais avancer le temps t de 0 à 30 min pour Zn + Cu²⁺ et observe le croisement des courbes n(Cu²⁺) et n(Zn²⁺).',
        ar: 'حرّك الزمن t من 0 إلى 30 min بالنسبة لـ Zn + Cu²⁺ ولاحظ تقاطع المنحنيين n(Cu²⁺) و n(Zn²⁺).',
      },
      {
        fr: 'Passe au couple Cu + Ag⁺ : vérifie que n(Cu²⁺) formé tend vers n₀(Ag⁺)/2 et que le dépôt d’argent est plus massif.',
        ar: 'انتقل إلى المزدوجة Cu + Ag⁺ وتحقق من أن n(Cu²⁺) المتكونة تؤول إلى n₀(Ag⁺)/2.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans la réaction Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), quelle espèce joue le rôle d’oxydant ?',
          ar: 'في التفاعل Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)، أي نوع كيميائي يلعب دور المؤكسد؟',
        },
        options: [
          { fr: 'Zn(s)', ar: 'Zn(s)' },
          { fr: 'Cu²⁺(aq)', ar: 'Cu²⁺(aq)' },
          { fr: 'Zn²⁺(aq)', ar: 'Zn²⁺(aq)' },
          { fr: 'Cu(s)', ar: 'Cu(s)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’ion Cu²⁺(aq) capte 2 électrons pour se réduire en Cu(s) : c’est donc l’oxydant.',
          ar: 'يكتسب الأيون Cu²⁺(aq) إلكترونين ليختزل إلى Cu(s)، فهو إذن المؤكسد.',
        },
      },
      {
        question: {
          fr: 'Dans Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s), si 20 mmol d’ions Ag⁺ réagissent totalement, quelle quantité de Cu²⁺ se forme ?',
          ar: 'في التفاعل Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)، إذا تفاعلت 20 mmol من Ag⁺ كلياً، فما كمية Cu²⁺ المتكونة؟',
        },
        options: [
          { fr: '40 mmol', ar: '40 mmol' },
          { fr: '20 mmol', ar: '20 mmol' },
          { fr: '10 mmol', ar: '10 mmol' },
          { fr: '5 mmol', ar: '5 mmol' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D’après les coefficients stœchiométriques, n(Cu²⁺) = n(Ag⁺) / 2 = 20 / 2 = 10 mmol.',
          ar: 'حسب المعاملات التناسبية للمعادلة: n(Cu²⁺) = n(Ag⁺) / 2 = 20 / 2 = 10 mmol.',
        },
      },
    ],
  },
};

export const WAVE5_LYCEE_A_REAL_WORLD: Record<string, RealWorldApp> = {
  'three-forces-equilibrium': {
    title: {
      fr: 'Haubanage d’un mât : équilibrage à angle droit',
      ar: 'تثبيت سارية بالكابلات: التوازن بزاوية قائمة',
    },
    context: {
      fr: 'Un anneau d’ancrage subit deux tractions de câbles F₁ = 6 N et F₂ = 8 N. L’ingénieur doit orienter les deux câbles de sorte que le câble principal de retenue F₃ supporte exactement 10,0 N.',
      ar: 'تخضع حلقة تثبيت لقوتي شد كابلين F₁ = 6 N و F₂ = 8 N. يجب ضبط الزاوية α بينهما بحيث يتحمل كابل التثبيت الرئيسي F₃ شدة تساوي بالضبط 10,0 N.',
    },
    challenge: {
      fr: 'Avec F₁ = 6 N et F₂ = 8 N, ajuste l’angle α pour obtenir une force équilibrante F₃ ∈ [9,8 ; 10,2] N.',
      ar: 'مع F₁ = 6 N و F₂ = 8 N، اضبط الزاوية α للحصول على قوة موازنة F₃ ∈ [9,8 ; 10,2] N.',
    },
    presetParams: { f1: 6, f2: 8, angle12: 140 },
    checkGoal: (params) => {
      const f1 = params.f1 ?? 6;
      const f2 = params.f2 ?? 8;
      const a = params.angle12 ?? 140;
      const rad = (a * Math.PI) / 180;
      const f3 = Math.sqrt(Math.max(0, f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(rad)));
      const forcesOk = Math.abs(f1 - 6) < 0.1 && Math.abs(f2 - 8) < 0.1;
      const passed = forcesOk && f3 >= 9.8 && f3 <= 10.2;
      if (!forcesOk) {
        return {
          passed: false,
          message: {
            fr: 'Conserve F₁ = 6,0 N et F₂ = 8,0 N puis ajuste uniquement l’angle α.',
            ar: 'حافظ على F₁ = 6,0 N و F₂ = 8,0 N ثم غيّر الزاوية α فقط.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Équilibre validé ! À α = ${a}°, F₃ = ${f3.toFixed(2)} N (triangle pythagoricien 6–8–10).`,
              ar: `تم تحقيق التوازن بنجاح! عند α = ${a}° تساوي F₃ = ${f3.toFixed(2)} N.`,
            }
          : {
              fr: `Actuellement F₃ = ${f3.toFixed(2)} N (cible : 9,8 à 10,2 N). Rapproche α de 90° !`,
              ar: `حالياً F₃ = ${f3.toFixed(2)} N (الهدف: بين 9,8 و 10,2 N). قرّب α من 90°!`,
            },
      };
    },
  },

  'active-dipole-pouillet': {
    title: {
      fr: 'Adaptation d’impédance : transfert de puissance maximale',
      ar: 'ملاءمة المقاومة: نقل القدرة القصوى',
    },
    context: {
      fr: 'Pour extraire la puissance électrique maximale d’un générateur de laboratoire (E = 12 V, r = 4 Ω), la résistance de charge R doit être exactement adaptée à sa résistance interne.',
      ar: 'لاستخراج أقصى قدرة كهربائية نافعة من مولد مخبري (E = 12 V و r = 4 Ω)، يجب ملاءمة مقاومة الحمولة R مع مقاومته الداخلية.',
    },
    challenge: {
      fr: 'En gardant E = 12 V et r = 4 Ω, règle le rhéostat R pour atteindre la puissance utile maximale P_u ≥ 8,9 W (rendement 50 %).',
      ar: 'مع الحفاظ على E = 12 V و r = 4 Ω، اضبط المعدلة R لبلوغ القدرة النافعة القصوى P_u ≥ 8,9 W (مردود 50%).',
    },
    presetParams: { emf: 12, rInt: 4, rLoad: 20 },
    checkGoal: (params) => {
      const E = params.emf ?? 12;
      const r = params.rInt ?? 4;
      const R = params.rLoad ?? 20;
      const I = E / (R + r);
      const U = R * I;
      const Pu = U * I;
      const genOk = Math.abs(E - 12) < 0.1 && Math.abs(r - 4) < 0.1;
      const passed = genOk && Pu >= 8.9 && Math.abs(R - 4) <= 0.5;
      if (!genOk) {
        return {
          passed: false,
          message: {
            fr: 'Conserve le générateur imposé : E = 12 V et r = 4 Ω.',
            ar: 'حافظ على مميزات المولد المفروضة: E = 12 V و r = 4 Ω.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Adaptation réussie ! Pour R = r = ${R} Ω, P_u = ${Pu.toFixed(2)} W est maximale (η = 50 %).`,
              ar: `تمت الملاءمة بنجاح! عند R = r = ${R} Ω تبلغ القدرة النافعة حدها الأقصى P_u = ${Pu.toFixed(2)} W.`,
            }
          : {
              fr: `Actuellement R = ${R} Ω ⇒ P_u = ${Pu.toFixed(2)} W (cible ≥ 8,9 W). Règle R égal à r !`,
              ar: `حالياً R = ${R} Ω أي P_u = ${Pu.toFixed(2)} W (الهدف ≥ 8,9 W). اضبط R لتساوي r!`,
            },
      };
    },
  },

  'vsepr-molecular-geometry': {
    title: {
      fr: 'Identifier la molécule polaire coudée à 2 doublets non liants',
      ar: 'التعرف على الجزيئة القطبية المنحنية ذات الزوجين غير الرابطين',
    },
    context: {
      fr: 'Les propriétés exceptionnelles de l’eau liquide (solvant polaire, liaisons hydrogène) proviennent directement de sa géométrie coudée AX₂E₂ imposée par ses deux doublets non liants.',
      ar: 'تعود الخواص الاستثنائية للماء السائل (مذيب قطبي، روابط هيدروجينية) مباشرة إلى هندسته المنحنية AX₂E₂ الناتجة عن زوجيه غير الرابطين.',
    },
    challenge: {
      fr: 'Sélectionne la molécule coudée d’angle 104,5° et rends visibles ses doublets non liants en 3D.',
      ar: 'اختر الجزيئة المنحنية ذات الزاوية 104,5° وأظهر أزواجها غير الرابطة في المشهد 3D.',
    },
    presetParams: { molecule: 3, showLonePairs: 0 },
    checkGoal: (params) => {
      const mol = Math.round(params.molecule ?? 3);
      const showLP = Math.round(params.showLonePairs ?? 0);
      if (mol !== 0) {
        return {
          passed: false,
          message: {
            fr: 'Ce n’est pas encore la molécule coudée à 104,5° : sélectionne H₂O (AX₂E₂).',
            ar: 'ليست هذه الجزيئة المنحنية بزاوية 104,5°: اختر جزيئة الماء H₂O (AX₂E₂).',
          },
        };
      }
      if (showLP !== 1) {
        return {
          passed: false,
          message: {
            fr: 'Bonne molécule (H₂O) ! Active maintenant l’affichage des doublets non liants (Visibles).',
            ar: 'أحسنت في اختيار H₂O! قم الآن بتفعيل إظهار الأزواج غير الرابطة (مرئية).',
          },
        };
      }
      return {
        passed: true,
        message: {
          fr: 'Bravo ! H₂O (AX₂E₂, 104,5°) et ses 2 lobes de doublets non liants sont bien identifiés.',
          ar: 'ممتاز! تم التعرف بنجاح على H₂O (AX₂E₂، 104,5°) وعلى زوجيها غير الرابطين.',
        },
      };
    },
  },

  'conductimetry-solution': {
    title: {
      fr: 'Contrôle conductimétrique d’une solution saline',
      ar: 'مراقبة ملوحة محلول ملحي بقياس المواصلة',
    },
    context: {
      fr: 'Un laboratoire d’analyse contrôle la concentration d’une solution de chlorure de sodium (NaCl) par conductimétrie avec une cellule étalonnée k = S/L = 1,0 cm.',
      ar: 'يراقب مختبر للتحاليل تركيز محلول كلورور الصوديوم (NaCl) بواسطة قياس المواصلة بخلية معايرة k = S/L = 1,0 cm.',
    },
    challenge: {
      fr: 'Avec NaCl et k = 1,0 cm, ajuste la concentration C pour mesurer une conductance cible G ∈ [1,80 ; 2,00] mS.',
      ar: 'مع محلول NaCl و k = 1,0 cm، اضبط التركيز C للحصول على مواصلة مستهدفة G ∈ [1,80 ; 2,00] mS.',
    },
    presetParams: { conc: 5, electrolyte: 0, cellK: 1.0 },
    checkGoal: (params) => {
      const C = params.conc ?? 5;
      const el = Math.round(params.electrolyte ?? 0);
      const k = params.cellK ?? 1.0;
      const lam = el === 1 ? 42.63 : el === 2 ? 24.91 : 12.64;
      const G = lam * C * k * 0.01;
      const setupOk = el === 0 && Math.abs(k - 1.0) < 0.05;
      const passed = setupOk && G >= 1.8 && G <= 2.0;
      if (!setupOk) {
        return {
          passed: false,
          message: {
            fr: 'Conserve l’électrolyte NaCl et la cellule k = 1,0 cm, puis règle C.',
            ar: 'حافظ على محلول NaCl وعلى ثابتة الخلية k = 1,0 cm ثم اضبط التركيز C.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Étalonnage réussi ! À C = ${C} mmol/L, G = ${G.toFixed(3)} mS (dans la plage 1,80–2,00 mS).`,
              ar: `تمت المعايرة بنجاح! عند C = ${C} mmol/L تساوي G = ${G.toFixed(3)} mS ضمن المجال المطلوب.`,
            }
          : {
              fr: `Actuellement G = ${G.toFixed(3)} mS (cible : 1,80–2,00 mS). Augmente C autour de 15 mmol/L.`,
              ar: `حالياً G = ${G.toFixed(3)} mS (الهدف: 1,80–2,00 mS). ارفع التركيز C نحو 15 mmol/L.`,
            },
      };
    },
  },

  'redox-reactions': {
    title: {
      fr: 'Récupération du cuivre par cémentation au zinc',
      ar: 'استرجاع النحاس الفلزي بتفاعل الأكسدة والاختزال مع الزنك',
    },
    context: {
      fr: 'Dans le traitement d’effluents riches en ions Cu²⁺ (C₀ = 0,30 mol/L, V = 100 mL), on plonge une lame de zinc afin de précipiter le cuivre métallique.',
      ar: 'في معالجة المحاليل الغنية بأيونات Cu²⁺ (C₀ = 0,30 mol/L و V = 100 mL)، نغمر صفيحة من الزنك لترسيب النحاس الفلزي.',
    },
    challenge: {
      fr: 'Pour le système Zn + Cu²⁺ avec C₀ = 0,30 mol/L, fais progresser le temps t jusqu’à déposer au moins 1,50 g de cuivre métallique.',
      ar: 'بالنسبة للمجموعة Zn + Cu²⁺ عند C₀ = 0,30 mol/L، ارفع مدة التفاعل t حتى تترسب كتلة لا تقل عن 1,50 g من النحاس.',
    },
    presetParams: { couple: 0, conc0: 0.3, timeMin: 2 },
    checkGoal: (params) => {
      const cIdx = Math.round(params.couple ?? 0);
      const C0 = params.conc0 ?? 0.3;
      const tMin = params.timeMin ?? 2;
      const n0 = C0 * 0.1;
      const xMax = cIdx === 0 ? n0 : n0 / 2;
      const x = xMax * (1 - Math.exp(-tMin / 8.0));
      const mCu = cIdx === 0 ? x * 63.5 : 2 * x * 107.9;
      const setupOk = cIdx === 0 && Math.abs(C0 - 0.3) < 0.01;
      const passed = setupOk && mCu >= 1.5;
      if (!setupOk) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionne le couple Zn + Cu²⁺ avec C₀ = 0,30 mol/L.',
            ar: 'اختر المجموعة Zn + Cu²⁺ مع تركيز بدئي C₀ = 0,30 mol/L.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Récupération réussie ! Après t = ${tMin} min, m(Cu) = ${mCu.toFixed(2)} g déposés sur la lame.`,
              ar: `تم الاسترجاع بنجاح! بعد t = ${tMin} min ترسبت كتلة m(Cu) = ${mCu.toFixed(2)} g على الصفيحة.`,
            }
          : {
              fr: `Actuellement m(Cu) = ${mCu.toFixed(2)} g (cible ≥ 1,50 g). Laisse la réaction se poursuivre (augmente t).`,
              ar: `حالياً m(Cu) = ${mCu.toFixed(2)} g (الهدف ≥ 1,50 g). زد من مدة التفاعل t.`,
            },
      };
    },
  },
};
