import { CourseSheet, RealWorldApp } from '../types/lab';
import { computeAtmosphereTempC } from './wave7B_Labs';

export const WAVE7_B_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. ATMOSPHERE LAYERS 3D (2AC — S1)
  // ==========================================================================
  'atmosphere-layers-3d': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (Collège — S1)',
    objectives: [
      {
        fr: 'Identifier dans l’ordre les 4 couches principales de l’atmosphère terrestre : troposphère, stratosphère, mésosphère et thermosphère.',
        ar: 'التعرف بالترتيب على الطبقات الأربع الرئيسية للغلاف الجوي: التروبوسفير، الستراتوسفير، الميزوسفير والتيرموسفير.',
      },
      {
        fr: 'Expliquer le rôle vital de la couche d’ozone (O₃) située dans la stratosphère (absorption des rayons UV).',
        ar: 'تفسير الدور الحيوي لطبقة الأوزون (O₃) الموجودة في الستراتوسفير في امتصاص الأشعة فوق البنفسجية.',
      },
      {
        fr: 'Décrire l’évolution de la température T(z) et la diminution continue de la pression atmosphérique P(z) avec l’altitude.',
        ar: 'وصف تغير درجة الحرارة T(z) وتناقص الضغط الجوي P(z) باستمرار مع الارتفاع.',
      },
    ],
    summary: {
      fr: 'L’atmosphère est l’enveloppe gazeuse qui entoure la Terre. Elle se divise selon l’évolution thermique en quatre couches : la troposphère (0–15 km, phénomènes météorologiques, T diminue), la stratosphère (15–50 km, présence de la couche d’ozone O₃, T augmente), la mésosphère (50–85 km, la plus froide, T diminue) et la thermosphère (> 85 km, air très raréfié, T augmente). La pression atmosphérique diminue toujours avec l’altitude selon P(z) = 1013 · e^(−z/8,5) hPa.',
      ar: 'الغلاف الجوي هو الغلاف الغازي المحيط بالأرض، وينقسم حسب تغير درجة الحرارة إلى أربع طبقات: التروبوسفير (0–15 km، الظواهر الجوية وتنخفض فيها الحرارة)، الستراتوسفير (15–50 km، تحتوي على طبقة الأوزون O₃ وترتفع فيها الحرارة)، الميزوسفير (50–85 km، أبرد طبقة وتنخفض فيها الحرارة) والتيرموسفير (> 85 km، هواء متخلخل جداً وترتفع فيها الحرارة). يتناقص الضغط الجوي دائماً مع الارتفاع.',
    },
    keyPoints: [
      {
        fr: 'Troposphère (0–15 km) : contient environ 80 % de la masse d’air et la quasi-totalité des nuages et précipitations.',
        ar: 'التروبوسفير (0–15 km): تضم نحو 80% من كتلة الهواء وأغلب السحب والأمطار.',
      },
      {
        fr: 'Stratosphère (15–50 km) : abrite la couche d’ozone O₃ (≈ 20–35 km) qui filtre les rayons ultraviolets nocifs.',
        ar: 'الستراتوسفير (15–50 km): تضم طبقة الأوزون O₃ التي تحمي الأرض من الأشعة فوق البنفسجية الضارة.',
      },
      {
        fr: 'Pression atmosphérique : P(z) = 1013 · e^(−z/8,5) hPa diminue continûment du sol vers l’espace.',
        ar: 'الضغط الجوي: يتناقص باستمرار كلما ارتفعنا نحو الأعلى وفق P(z) = 1013 · e^(−z/8,5) hPa.',
      },
    ],
    observations: [
      {
        fr: 'Sur la courbe T(z), la température alterne deux baisses (troposphère, mésosphère) et deux hausses (stratosphère, thermosphère).',
        ar: 'على منحنى T(z)، تتناوب درجة الحرارة بين انخفاضين (التروبوسفير والميزوسفير) وارتفاعين (الستراتوسفير والتيرموسفير).',
      },
      {
        fr: 'Dès 15 km d’altitude, la pression a déjà chuté de plus de 80 % par rapport au niveau de la mer (1013 hPa).',
        ar: 'عند ارتفاع 15 km فقط، يكون الضغط الجوي قد انخفض بأكثر من 80% مقارنة بمستوى سطح البحر (1013 hPa).',
      },
    ],
    interpretations: [
      {
        fr: 'Le réchauffement de la stratosphère est dû à l’absorption du rayonnement ultraviolet solaire par les molécules d’ozone O₃.',
        ar: 'يرجع ارتفاع درجة الحرارة في الستراتوسفير إلى امتصاص جزيئات الأوزون O₃ للأشعة فوق البنفسجية الشمسية.',
      },
      {
        fr: 'Plus on monte en altitude, moins il y a d’air au-dessus du capteur, ce qui explique la décroissance rapide de P(z).',
        ar: 'كلما ارتفعنا تقل كمية الهواء فوقنا، مما يفسر التناقص السريع للضغط الجوي P(z).',
      },
    ],
    toTest: [
      {
        fr: 'Fais monter le ballon-sonde de 0 km à 30 km et observe le passage du refroidissement (troposphère) au réchauffement dans la couche d’ozone.',
        ar: 'ارفع المسبار الجوي من 0 km إلى 30 km ولاحظ الانتقال من انخفاض الحرارة (التروبوسفير) إلى ارتفاعها داخل طبقة الأوزون.',
      },
      {
        fr: 'Explore z = 85 km pour repérer le minimum absolu de température (−86 °C) au sommet de la mésosphère.',
        ar: 'انتقل إلى z = 85 km لرصد أدنى درجة حرارة (−86 °C) عند قمة طبقة الميزوسفير.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans quelle couche de l’atmosphère se situe la couche d’ozone (O₃) qui absorbe les rayons UV ?',
          ar: 'في أي طبقة من الغلاف الجوي توجد طبقة الأوزون (O₃) التي تمتص الأشعة فوق البنفسجية؟',
        },
        options: [
          { fr: 'La troposphère', ar: 'التروبوسفير' },
          { fr: 'La stratosphère', ar: 'الستراتوسفير' },
          { fr: 'La mésosphère', ar: 'الميزوسفير' },
          { fr: 'La thermosphère', ar: 'التيرموسفير' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La couche d’ozone O₃ se concentre dans la stratosphère (entre 15 km et 50 km, maximum vers 25–30 km).',
          ar: 'تتركز طبقة الأوزون O₃ داخل طبقة الستراتوسفير (بين 15 و 50 km).',
        },
      },
      {
        question: {
          fr: 'Comment évolue la pression atmosphérique lorsqu’un ballon-sonde s’élève en altitude ?',
          ar: 'كيف يتغير الضغط الجوي عندما يصعد مسبار جوي إلى الأعلى؟',
        },
        options: [
          { fr: 'Elle augmente régulièrement', ar: 'يرتفع بانتظام' },
          { fr: 'Elle reste constante égale à 1013 hPa', ar: 'يبقى ثابتاً يساوي 1013 hPa' },
          { fr: 'Elle diminue continûment avec l’altitude', ar: 'يتناقص باستمرار مع الارتفاع' },
          { fr: 'Elle diminue puis augmente dans la stratosphère', ar: 'ينخفض ثم يرتفع في الستراتوسفير' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La pression atmosphérique décroît toujours avec l’altitude car la colonne d’air située au-dessus diminue (P(z) = 1013 · e^(−z/8,5) hPa).',
          ar: 'يتناقص الضغط الجوي دائماً مع الارتفاع لأن كتلة عمود الهواء فوقنا تنقص باستمرار.',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. MATERIALS IDENTIFICATION LAB (3AC — S1)
  // ==========================================================================
  'materials-identification-lab': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Collège — S1 · Examen Régional)',
    objectives: [
      {
        fr: 'Classer les matériaux usuels en trois grandes familles : métaux, plastiques (matières organiques) et verres.',
        ar: 'تصنيف المواد الاعتيادية إلى ثلاث عائلات كبرى: الفلزات، البلاستيك (المواد العضوية) والزجاج.',
      },
      {
        fr: 'Identifier les métaux (Fe, Cu, Al) grâce à leur couleur, leur aimantation, leur conductivité électrique et leur masse volumique.',
        ar: 'التمييز بين الفلزات (Fe، Cu، Al) بواسطة اللون، الانجذاب للمغناطيس، التوصيل الكهربائي والكتلة الحجمية.',
      },
      {
        fr: 'Distinguer les plastiques usuels (PE et PVC) par le test de flottaison dans l’eau douce et le test de la flamme verte.',
        ar: 'التمييز بين البلاستيك (PE و PVC) عبر رائز الطفو في الماء العذب ورائز اللهب الأخضر.',
      },
    ],
    summary: {
      fr: 'Les matériaux se répartissent en trois familles principales : les métaux (conducteurs d’électricité et de chaleur), les plastiques (isolants, légers, combustibles) et les verres (isolants, transparents, incombustibles). Parmi les métaux, le cuivre est rouge-brique, le fer est attiré par l’aimant, et l’aluminium est gris et léger (2,7 g/cm³). Parmi les plastiques, le PE flotte sur l’eau douce (ρ = 0,94 g/cm³) tandis que le PVC coule (ρ = 1,38 g/cm³) et colore la flamme en vert.',
      ar: 'تُصنَّف المواد إلى ثلاث مجموعات رئيسية: الفلزات (موصلة للكهرباء والحرارة)، البلاستيك (عازل وخفيف وقابل للاحتراق) والزجاج (عازل وشفاف وغير قابل للاحتراق). بين الفلزات: النحاس أحمر آجوري، الحديد ينجذب للمغناطيس، والألومنيوم خفيف (2,7 g/cm³). وبين البلاستيك: PE يطفو على الماء العذب (0,94 g/cm³) بينما PVC يغوص ويلوّن اللهب بالأخضر.',
    },
    keyPoints: [
      {
        fr: 'Métaux (Fe, Cu, Al) : tous conducteurs électriques ; seul le Fer (Fe) est attiré par un aimant.',
        ar: 'الفلزات (Fe، Cu، Al): كلها موصلة للكهرباء، والحديد وحده ينجذب إلى المغناطيس.',
      },
      {
        fr: 'Flottaison dans l’eau douce (ρ_eau = 1,0 g/cm³) : seul le Polyéthylène (PE, ρ = 0,94 g/cm³) flotte.',
        ar: 'الطفو في الماء العذب (1,0 g/cm³): متعدد الإيثيلين (PE، كتلته الحجمية 0,94 g/cm³) هو الوحيد الذي يطفو.',
      },
      {
        fr: 'Test de Beilstein à la flamme : le PVC donne une flamme VERTE caractéristique due à la présence de chlore (Cl).',
        ar: 'رائز اللهب: يعطي PVC لهباً أخضر مميزاً لاحتوائه على ذرات الكلور (Cl).',
      },
    ],
    observations: [
      {
        fr: 'Dans le test Aimant & Conductivité, la lampe s’allume pour Fe, Cu et Al, mais seul l’échantillon de fer se colle à l’aimant.',
        ar: 'في رائز المغناطيس والتوصيل، يضيء المصباح مع Fe و Cu و Al، لكن عينة الحديد وحدها تنجذب نحو المغناطيس.',
      },
      {
        fr: 'Dans le bécher d’eau douce, la pastille de PE reste à la surface alors que le PVC et les métaux coulent immédiatement au fond.',
        ar: 'في كأس الماء العذب، تبقى قطعة PE طافية على السطح بينما تغوص قطعة PVC والفلزات إلى القعر.',
      },
    ],
    interpretations: [
      {
        fr: 'Un corps flotte sur un liquide si sa masse volumique est inférieure à celle du liquide : ρ_PE = 0,94 < 1,00 g/cm³.',
        ar: 'يطفو الجسم فوق السائل إذا كانت كتلته الحجمية أصغر من الكتلة الحجمية للسائل: ρ_PE = 0,94 < 1,00 g/cm³.',
      },
      {
        fr: 'La coloration verte de la flamme du PVC provient de la formation de chlorure de cuivre volatil au contact du fil de cuivre chauffé.',
        ar: 'ينتج اللون الأخضر للهب PVC عن تفاعل الكلور الموجود فيه مع النحاس الساخن.',
      },
    ],
    toTest: [
      {
        fr: 'Compare le Fer (Fe) et l’Aluminium (Al) avec le test Aimant & Conductivité puis observe leurs masses volumiques sur le graphe.',
        ar: 'قارن بين الحديد (Fe) والألومنيوم (Al) في رائز المغناطيس والتوصيل ثم قارن كتلتيهما الحجميتين في المبيان.',
      },
      {
        fr: 'Teste le PVC puis le PE au test de flottaison et au test à la flamme pour observer la flamme verte.',
        ar: 'اختبر PVC ثم PE في رائز الطفو ورائز اللهب لملاحظة اللهب الأخضر المميز.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quel test permet d’identifier de manière caractéristique le plastique PVC ?',
          ar: 'ما هو الرائز الذي يمكّن من التعرف المميز على بلاستيك PVC؟',
        },
        options: [
          { fr: 'Il est attiré par un aimant', ar: 'ينجذب إلى المغناطيس' },
          { fr: 'Il flotte dans l’eau douce', ar: 'يطفو فوق الماء العذب' },
          { fr: 'Il colore la flamme en vert (test à la flamme)', ar: 'يلوّن اللهب باللون الأخضر (رائز اللهب)' },
          { fr: 'Il conduit le courant électrique', ar: 'يوصل التيار الكهربائي' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Le PVC (polychlorure de vinyle) contient du chlore : chauffé sur un fil de cuivre, il colore la flamme en vert.',
          ar: 'يحتوي PVC على الكلور، لذلك يعطي لهباً أخضر مميزاً عند اختباره باللهب.',
        },
      },
      {
        question: {
          fr: 'Parmi ces matériaux, lequel est à la fois non magnétique, gris argenté, conducteur électrique et léger (ρ = 2,7 g/cm³) ?',
          ar: 'أي من هذه المواد غير مغناطيسي، رمادي فضي، موصل للكهرباء وخفيف (ρ = 2,7 g/cm³)؟',
        },
        options: [
          { fr: 'Le Fer (Fe)', ar: 'الحديد (Fe)' },
          { fr: 'Le Cuivre (Cu)', ar: 'النحاس (Cu)' },
          { fr: 'L’Aluminium (Al)', ar: 'الألومنيوم (Al)' },
          { fr: 'Le Verre', ar: 'الزجاج' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L’aluminium (Al) est un métal conducteur gris non magnétique dont la faible masse volumique (2,7 g/cm³) le distingue du fer (7,9) et du cuivre (8,9).',
          ar: 'الألومنيوم فلز موصل غير مغناطيسي يتميز بكتلته الحجمية الصغيرة (2,7 g/cm³) مقارنة بالحديد والنحاس.',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. MECHANICAL FORCE VECTOR (3AC — S2)
  // ==========================================================================
  'mechanical-force-vector': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Collège — S2 · Examen Régional)',
    objectives: [
      {
        fr: 'Connaître les 4 caractéristiques d’une force : point d’application, droite d’action, sens et intensité.',
        ar: 'معرفة المميزات الأربع للقوة: نقطة التأثير، خط التأثير، المنحى والشدة.',
      },
      {
        fr: 'Mesurer l’intensité F d’une force en Newton (N) à l’aide d’un dynamomètre à ressort.',
        ar: 'قياس شدة القوة F بالنيوتن (N) باستعمال الدينامومتر.',
      },
      {
        fr: 'Représenter une force par un vecteur F⃗ dont la longueur respecte rigoureusement l’échelle choisie (L = F / E).',
        ar: 'تمثيل القوة بمتجهة F⃗ طولها متناسب بدقة مع السلم المختار (L = F / E).',
      },
    ],
    summary: {
      fr: 'Une action mécanique est modélisée par une force notée F⃗. Elle possède 4 caractéristiques : son point d’application A, sa droite d’action (direction inclinée d’un angle θ), son sens (indiqué par la pointe de la flèche) et son intensité F mesurée en Newton (N) au dynamomètre. Pour tracer le vecteur F⃗ sur un schéma, on choisit une échelle E (ex. 1 cm ↔ 2 N) et on calcule sa longueur L = F / E.',
      ar: 'يُنمذَج التأثير الميكانيكي بقوة يُرمز لها بالمتجهة F⃗، وتتميز بأربع مميزات: نقطة التأثير A، خط التأثير (المستقيم المائل بزاوية θ)، المنحى (تحدده رأس السهم) والشدة F التي تُقاس بالنيوتن (N) بواسطة الدينامومتر. لتمثيل المتجهة نختار سلماً مناسباً E ونحسب طول السهم L = F / E.',
    },
    keyPoints: [
      {
        fr: '4 caractéristiques : Point d’application, Droite d’action, Sens, Intensité F (en N).',
        ar: 'المميزات الأربع: نقطة التأثير، خط التأثير، المنحى، والشدة F (بوحدة النيوتن N).',
      },
      {
        fr: 'Longueur du vecteur : L = F / Échelle (ex. pour F = 6 N et 1 cm ↔ 2 N, on trace L = 3,0 cm).',
        ar: 'طول المتجهة: L = F / السلم (مثلاً لقوة 6 N بسلم 1 cm ↔ 2 N نرسم سهماً طوله 3,0 cm).',
      },
      {
        fr: 'Projection : Fx = F · cos(θ) et Fy = F · sin(θ), avec F = √(Fx² + Fy²).',
        ar: 'الإسقاط: Fx = F · cos(θ) و Fy = F · sin(θ).',
      },
    ],
    observations: [
      {
        fr: 'Lorsque l’on change l’échelle de 1 cm = 1 N à 1 cm = 2 N, l’allongement du dynamomètre reste identique mais la flèche représentée devient deux fois plus courte.',
        ar: 'عند تغيير السلم من 1 cm = 1 N إلى 1 cm = 2 N، تبقى إطالة نابض الدينامومتر نفسها لكن طول السهم الممثل ينقص إلى النصف.',
      },
      {
        fr: 'En inclinant le dynamomètre d’un angle θ, le vecteur F⃗ garde la même longueur mais sa composante verticale Fy augmente tandis que Fx diminue.',
        ar: 'عند إمالة الدينامومتر بزاوية θ، يحافظ السهم على طوله بينما ترتفع المركبة الرأسية Fy وتنخفض المركبة الأفقية Fx.',
      },
    ],
    interpretations: [
      {
        fr: 'L’échelle est une convention de dessin : elle modifie uniquement la longueur L sur le schéma, jamais la valeur physique réelle de la force F.',
        ar: 'السلم مجرد اصطلاح للرسم يغير طول السهم L على الورقة فقط دون أن يغير الشدة الفيزيائية الحقيقية للقوة F.',
      },
      {
        fr: 'L’allongement du ressort Δℓ est proportionnel à F (loi de Hooke F = k · Δℓ), ce qui permet une graduation régulière en Newtons.',
        ar: 'إطالة النابض Δℓ متناسبة مع الشدة F، مما يسمح بتدريج الدينامومتر بانتظام بالنيوتن.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe F = 8 N puis alterne entre 1 cm ↔ 1 N (L = 8 cm) et 1 cm ↔ 2 N (L = 4 cm).',
        ar: 'ثبّت F = 8 N ثم بدّل بين السلمين 1 cm ↔ 1 N (طول 8 cm) و 1 cm ↔ 2 N (طول 4 cm).',
      },
      {
        fr: 'Règle θ = 45° pour vérifier que les composantes Fx et Fy deviennent égales.',
        ar: 'اضبط الزاوية θ = 45° وتحقق من تساوي المركبتين Fx و Fy.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Avec une échelle de 1 cm ↔ 2 N, quelle est la longueur du vecteur représentant une force d’intensité F = 7 N ?',
          ar: 'باستعمال السلم 1 cm ↔ 2 N، ما هو طول السهم الممثل لقوة شدتها F = 7 N؟',
        },
        options: [
          { fr: '14 cm', ar: '14 cm' },
          { fr: '7,0 cm', ar: '7,0 cm' },
          { fr: '3,5 cm', ar: '3,5 cm' },
          { fr: '2,0 cm', ar: '2,0 cm' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L = F / E = 7 N / (2 N/cm) = 3,5 cm.',
          ar: 'نحسب الطول: L = F / E = 7 / 2 = 3,5 cm.',
        },
      },
      {
        question: {
          fr: 'Quel instrument mesure l’intensité d’une force et quelle est son unité internationale ?',
          ar: 'ما الجهاز الذي يقيس شدة القوة وما هي وحدتها العالمية؟',
        },
        options: [
          { fr: 'La balance, en kilogramme (kg)', ar: 'الميزان، بوحدة الكيلوغرام (kg)' },
          { fr: 'Le dynamomètre, en Newton (N)', ar: 'الدينامومتر، بوحدة النيوتن (N)' },
          { fr: 'Le voltmètre, en Volt (V)', ar: 'الفولطمتر، بوحدة الفولط (V)' },
          { fr: 'Le baromètre, en Pascal (Pa)', ar: 'البارومتر، بوحدة الباسكال (Pa)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’intensité d’une force se mesure au dynamomètre et s’exprime en Newton (N).',
          ar: 'تُقاس شدة القوة بالدينامومتر وتُعبَّر عنها بالنيوتن (N).',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. VOLTAGE ADDITIVITY IN SERIES VS PARALLEL (1AC — S2)
  // ==========================================================================
  'voltage-additivity-series': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Collège — S2)',
    objectives: [
      {
        fr: 'Vérifier expérimentalement la loi d’additivité des tensions dans un circuit en série : U_G = U₁ + U₂.',
        ar: 'التحقق تجريبياً من قانون إضافية التوترات في دارة على التوالي: U_G = U₁ + U₂.',
      },
      {
        fr: 'Vérifier expérimentalement la loi d’unicité des tensions dans un circuit en dérivation : U_G = U₁ = U₂.',
        ar: 'التحقق تجريبياً من قانون تساوي التوترات في دارة على التوازي: U_G = U₁ = U₂.',
      },
      {
        fr: 'Interpréter l’éclat de deux lampes selon la tension disponible à leurs bornes.',
        ar: 'تفسير شدة إضاءة مصباحين حسب التوتر المطبق بين مربطي كل منهما.',
      },
    ],
    summary: {
      fr: 'Dans un circuit en série (une seule boucle), la tension aux bornes du générateur est égale à la somme des tensions aux bornes des récepteurs : U_G = U₁ + U₂ (loi d’additivité des tensions). Dans un circuit en dérivation (plusieurs boucles), la tension est identique aux bornes de toutes les branches : U_G = U₁ = U₂ (loi d’unicité des tensions).',
      ar: 'في دارة كهربائية مركبة على التوالي (حلقة واحدة)، يساوي التوتر بين مربطي المولد مجموع التوترات بين مربطي المستقبلات: U_G = U₁ + U₂ (قانون إضافية التوترات). أما في التركيب على التوازي، فيكون التوتر متساوياً بين مربطي جميع الفروع: U_G = U₁ = U₂ (قانون تساوي التوترات).',
    },
    keyPoints: [
      {
        fr: 'Montage en série : U_G = U₁ + U₂ (si les lampes sont identiques, U₁ = U₂ = U_G / 2).',
        ar: 'التركيب على التوالي: U_G = U₁ + U₂ (وإذا كان المصباحان متماثلين فإن U₁ = U₂ = U_G / 2).',
      },
      {
        fr: 'Montage en dérivation : U_G = U₁ = U₂ (indépendant des résistances des lampes).',
        ar: 'التركيب على التوازي: U_G = U₁ = U₂ (مهما اختلفت مقاومة المصباحين).',
      },
      {
        fr: 'Les voltmètres V_G, V₁ et V₂ sont toujours branchés en dérivation aux bornes de chaque dipôle.',
        ar: 'تُركَّب أجهزة الفولطمتر V_G و V₁ و V₂ دائماً على التوازي بين مربطي كل ثنائي قطب.',
      },
    ],
    observations: [
      {
        fr: 'En série, lorsqu’on modifie la part de résistance de L₁, U₁ et U₂ varient en sens inverses mais leur somme reste strictement égale à U_G.',
        ar: 'في التوالي، عند تغيير نسبة مقاومة L₁ يتغير U₁ و U₂ في اتجاهين متعاكسين بينما يبقى مجموعهما مساوياً تماماً لـ U_G.',
      },
      {
        fr: 'En basculant vers la dérivation, les trois voltmètres affichent instantanément la même valeur U_G et les deux lampes brillent plus fort.',
        ar: 'عند الانتقال إلى التركيب على التوازي، تعرض أجهزة الفولطمتر الثلاثة القيمة نفسها U_G ويضيء المصباحان بقوة أكبر.',
      },
    ],
    interpretations: [
      {
        fr: 'En série, les deux lampes se partagent l’énergie électrique fournie par le générateur : la lampe de plus grande résistance reçoit une tension plus élevée.',
        ar: 'في التوالي يتقاسم المصباحان توتر المولد، فيحصل المصباح ذو المقاومة الأكبر على التوتر الأكبر.',
      },
      {
        fr: 'En dérivation, chaque lampe est reliée directement aux deux bornes du générateur, c’est pourquoi les installations domestiques utilisent le montage en dérivation.',
        ar: 'في التوازي يرتبط كل مصباح مباشرة بمربطي المولد، ولهذا تُركَّب الأجهزة المنزلية دائماً على التوازي.',
      },
    ],
    toTest: [
      {
        fr: 'En série avec U_G = 9 V, fais varier le curseur r₁ de 20 % à 80 % et vérifie que U₁ + U₂ vaut toujours 9,00 V.',
        ar: 'في التوالي مع U_G = 9 V، غيّر النسبة r₁ من 20% إلى 80% وتحقق أن U₁ + U₂ يساوي دائماً 9,00 V.',
      },
      {
        fr: 'Passe en « Montage en dérivation » et constate que changer r₁ ne modifie ni U₁ ni U₂.',
        ar: 'انتقل إلى «تركيب على التوازي» ولاحظ أن تغيير r₁ لا يغير قيمتي U₁ و U₂.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Deux lampes L₁ et L₂ sont montées en série avec une pile de U_G = 12 V. Le voltmètre aux bornes de L₁ indique U₁ = 4,5 V. Que vaut U₂ ?',
          ar: 'رُكِّب مصباحان L₁ و L₂ على التوالي مع مولد توتره U_G = 12 V. إذا أشار الفولطمتر إلى U₁ = 4,5 V، فما قيمة U₂؟',
        },
        options: [
          { fr: '12,0 V', ar: '12,0 V' },
          { fr: '4,5 V', ar: '4,5 V' },
          { fr: '7,5 V', ar: '7,5 V' },
          { fr: '16,5 V', ar: '16,5 V' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Par la loi d’additivité des tensions en série : U₂ = U_G − U₁ = 12,0 − 4,5 = 7,5 V.',
          ar: 'حسب قانون إضافية التوترات في التوالي: U₂ = U_G − U₁ = 12,0 − 4,5 = 7,5 V.',
        },
      },
      {
        question: {
          fr: 'Dans un montage en dérivation alimenté sous U_G = 6 V, quelles sont les tensions U₁ et U₂ aux bornes de deux lampes différentes ?',
          ar: 'في تركيب على التوازي مغذى بتوتر U_G = 6 V، ما هما التوتران U₁ و U₂ بين مربطي مصباحين مختلفين؟',
        },
        options: [
          { fr: 'U₁ = 3 V et U₂ = 3 V', ar: 'U₁ = 3 V و U₂ = 3 V' },
          { fr: 'U₁ = 6 V et U₂ = 6 V', ar: 'U₁ = 6 V و U₂ = 6 V' },
          { fr: 'U₁ = 2 V et U₂ = 4 V', ar: 'U₁ = 2 V و U₂ = 4 V' },
          { fr: 'U₁ = 0 V et U₂ = 6 V', ar: 'U₁ = 0 V و U₂ = 6 V' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En dérivation, la tension est la même aux bornes de toutes les branches : U₁ = U₂ = U_G = 6 V.',
          ar: 'في التركيب على التوازي يتساوى التوتر بين مربطي جميع الفروع: U₁ = U₂ = U_G = 6 V.',
        },
      },
    ],
  },
};

// ============================================================================
// REAL-WORLD CHALLENGES (ALL START WITH passed: false AND ARE SOLVABLE!)
// ============================================================================

export const WAVE7_B_REAL_WORLD: Record<string, RealWorldApp> = {
  'atmosphere-layers-3d': {
    title: {
      fr: 'Mission ballon-sonde DGM : sonder la couche d’ozone O₃',
      ar: 'مهمة المسبار الجوي: رصد طبقة الأوزون O₃ في الستراتوسفير',
    },
    context: {
      fr: 'La Direction Générale de la Météorologie lance un ballon-sonde depuis Casablanca. À 5 km d’altitude, il est encore dans la troposphère froide et turbulente. Il doit atteindre le cœur de la couche d’ozone dans la stratosphère.',
      ar: 'أطلقت المديرية العامة للأرصاد الجوية مسباراً جوياً من الدار البيضاء. عند ارتفاع 5 km ما زال في التروبوسفير، والمطلوب إيصاله إلى قلب طبقة الأوزون داخل الستراتوسفير.',
    },
    challenge: {
      fr: 'Fais monter le ballon-sonde dans la zone maximale d’ozone de la stratosphère, entre 25 km et 35 km d’altitude.',
      ar: 'ارفع المسبار الجوي إلى منطقة التركيز الأقصى للأوزون في الستراتوسفير بين 25 km و 35 km.',
    },
    presetParams: { altitudeKm: 5 },
    checkGoal: (params) => {
      const z = params.altitudeKm ?? 5;
      const tempC = computeAtmosphereTempC(z);
      const passed = z >= 25 && z <= 35;
      if (z < 15) {
        return {
          passed: false,
          message: {
            fr: `Altitude z = ${z} km (Troposphère) : continue de monter au-delà de 15 km pour atteindre la couche d’ozone (25–35 km).`,
            ar: `الارتفاع z = ${z} km (التروبوسفير): واصل الصعود فوق 15 km للوصول إلى طبقة الأوزون (25–35 km).`,
          },
        };
      }
      if (z > 35) {
        return {
          passed: false,
          message: {
            fr: `Altitude trop élevée (z = ${z} km) : redescends entre 25 km et 35 km au cœur de la couche d’ozone.`,
            ar: `الارتفاع كبير جداً (z = ${z} km): انزل إلى المجال 25–35 km في قلب طبقة الأوزون.`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Mission réussie ! Ballon dans la couche d’ozone (z = ${z} km, T = ${tempC.toFixed(1)} °C, réchauffement UV détecté).`,
              ar: `نجحت المهمة! المسبار في قلب طبقة الأوزون (z = ${z} km، الحرارة ${tempC.toFixed(1)} °C).`,
            }
          : {
              fr: `Tu es en stratosphère (z = ${z} km) : monte encore jusqu’à 25–35 km pour le pic d’ozone O₃.`,
              ar: `أنت في الستراتوسفير (z = ${z} km): اصعد أكثر إلى 25–35 km لبلوغ ذروة الأوزون O₃.`,
            },
      };
    },
  },

  'materials-identification-lab': {
    title: {
      fr: 'Centre de tri écologique : détecter le PVC par la flamme verte',
      ar: 'مركز فرز وإعادة التدوير: الكشف عن بلاستيك PVC باللهب الأخضر',
    },
    context: {
      fr: 'Dans une usine de recyclage au Maroc, le PVC doit impérativement être séparé des autres plastiques car sa combustion libère du gaz toxique HCl. Tu commences sur du PE dans l’eau douce.',
      ar: 'في وحدة لإعادة التدوير بالمغرب، يجب فصل بلاستيك PVC عن باقي البلاستيك لأن احتراقه يطلق غاز HCl السام. نبدأ حالياً بعينة PE في الماء العذب.',
    },
    challenge: {
      fr: 'Sélectionne le matériau « PVC (Plastique) » puis active le « Test à la flamme » pour observer la coloration verte caractéristique du chlore.',
      ar: 'اختر المادة «PVC (بلاستيك)» ثم فعّل «رائز اللهب» لملاحظة اللهب الأخضر المميز لوجود الكلور.',
    },
    presetParams: { material: 4, testMode: 1 },
    checkGoal: (params) => {
      const mat = Math.round(params.material ?? 4);
      const mode = Math.round(params.testMode ?? 1);
      const passed = mat === 3 && mode === 2;
      if (mat !== 3) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionne d’abord le matériau « PVC (Plastique) » puis lance le test à la flamme.',
            ar: 'اختر أولاً المادة «PVC (بلاستيك)» ثم شغّل رائز اللهب.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: 'PVC identifié ! La flamme verte (test de Beilstein) confirme la présence de chlore Cl dans le PVC.',
              ar: 'تم التعرف على PVC! اللهب الأخضر يؤكد وجود عنصر الكلور Cl في بلاستيك PVC.',
            }
          : {
              fr: 'Bon matériau (PVC) ! Passe maintenant au « Test à la flamme » pour révéler la flamme verte.',
              ar: 'المادة صحيحة (PVC)! انتقل الآن إلى «رائز اللهب» لإظهار اللهب الأخضر.',
            },
      };
    },
  },

  'mechanical-force-vector': {
    title: {
      fr: 'Défi Examen Régional 3AC : tracer un vecteur F⃗ de 3,0 cm',
      ar: 'تحدي الامتحان الجهوي 3AC: تمثيل متجهة قوة طولها 3,0 cm',
    },
    context: {
      fr: 'Un sujet d’examen demande de modéliser une force horizontale (θ = 0°) d’intensité F = 6,0 N exercée sur un chariot, par une flèche de longueur exacte L = 3,0 cm.',
      ar: 'يطلب تمرين امتحان جهوي تمثيل قوة أفقية (θ = 0°) شدتها F = 6,0 N مطبقة على عربة، بسهم طوله بالضبط L = 3,0 cm.',
    },
    challenge: {
      fr: 'Règle F = 6,0 N, l’angle θ = 0° (force horizontale) et sélectionne l’échelle adaptée (1 cm ↔ 2 N) afin d’obtenir L = 3,00 cm.',
      ar: 'اضبط الشدة F = 6,0 N والزاوية θ = 0° (قوة أفقية) واختر السلم المناسب (1 cm ↔ 2 N) للحصول على طول L = 3,00 cm.',
    },
    presetParams: { forceN: 4, angleDeg: 30, scaleCm: 0 },
    checkGoal: (params) => {
      const F = params.forceN ?? 4;
      const angle = params.angleDeg ?? 30;
      const scaleIdx = Math.round(params.scaleCm ?? 0);
      const scaleVal = scaleIdx === 1 ? 2 : 1;
      const len = F / scaleVal;
      const passed = Math.abs(F - 6) < 0.05 && Math.abs(angle) < 0.5 && scaleIdx === 1;
      if (Math.abs(F - 6) >= 0.05) {
        return {
          passed: false,
          message: {
            fr: `Intensité actuelle F = ${F.toFixed(1)} N : règle F exactement à 6,0 N.`,
            ar: `الشدة الحالية F = ${F.toFixed(1)} N: اضبط F بالضبط على 6,0 N.`,
          },
        };
      }
      if (Math.abs(angle) >= 0.5) {
        return {
          passed: false,
          message: {
            fr: `Angle actuel θ = ${angle}° : ramène θ à 0° pour une force horizontale.`,
            ar: `الزاوية الحالية θ = ${angle}°: أعد الزاوية إلى 0° لتكون القوة أفقية.`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Parfait ! F = 6,0 N horizontale à l’échelle 1 cm ↔ 2 N donne L = ${len.toFixed(2)} cm.`,
              ar: `ممتاز! قوة أفقية 6,0 N بسلم 1 cm ↔ 2 N تعطي متجهة طولها L = ${len.toFixed(2)} cm.`,
            }
          : {
              fr: `À l’échelle 1 cm ↔ 1 N, la flèche mesure ${len.toFixed(1)} cm : passe à l’échelle « 1 cm ↔ 2 N » pour obtenir 3,0 cm !`,
              ar: `بسلم 1 cm ↔ 1 N يبلغ طول السهم ${len.toFixed(1)} cm: غيّر السلم إلى «1 cm ↔ 2 N» للحصول على 3,0 cm!`,
            },
      };
    },
  },

  'voltage-additivity-series': {
    title: {
      fr: 'Partage de tension pour deux lampes 3 V et 9 V en série',
      ar: 'توزيع التوتر على مصباحين 3 V و 9 V مركبين على التوالي',
    },
    context: {
      fr: 'Tu disposes d’une lampe L₁ (3 V) et d’une lampe L₂ (9 V). Le banc est actuellement en dérivation sous 6 V. Configure un circuit en série sous 12 V afin que chaque lampe reçoive sa tension nominale exacte.',
      ar: 'لديك مصباح L₁ (3 V) ومصباح L₂ (9 V)، والتركيب حالياً على التوازي تحت 6 V. اضبط تركيباً على التوالي تحت 12 V ليحصل كل مصباح على توتره الاسمي بالضبط.',
    },
    challenge: {
      fr: 'Passe en « Montage en série », règle U_G = 12,0 V et ajuste la part de résistance r₁ = 25 % pour obtenir U₁ = 3,00 V et U₂ = 9,00 V.',
      ar: 'اختر «تركيب على التوالي»، اضبط U_G = 12,0 V ثم اضبط نسبة المقاومة r₁ = 25% للحصول على U₁ = 3,00 V و U₂ = 9,00 V.',
    },
    presetParams: { circuitType: 1, uGen: 6, rRatio: 50 },
    checkGoal: (params) => {
      const isParallel = Math.round(params.circuitType ?? 1) === 1;
      const uG = params.uGen ?? 6;
      const r1 = params.rRatio ?? 50;
      if (isParallel) {
        return {
          passed: false,
          message: {
            fr: 'Le montage est en dérivation (U₁ = U₂ = U_G). Passe d’abord en « Montage en série » !',
            ar: 'التركيب حالياً على التوازي (U₁ = U₂ = U_G). انتقل أولاً إلى «تركيب على التوالي»!',
          },
        };
      }
      if (Math.abs(uG - 12) >= 0.1) {
        return {
          passed: false,
          message: {
            fr: `En série, il faut U_G = 3 + 9 = 12,0 V (actuellement ${uG.toFixed(1)} V).`,
            ar: `في التوالي نحتاج U_G = 3 + 9 = 12,0 V (حالياً ${uG.toFixed(1)} V).`,
          },
        };
      }
      const u1 = uG * (r1 / 100);
      const u2 = uG - u1;
      const passed = Math.abs(r1 - 25) < 0.5;
      return {
        passed,
        message: passed
          ? {
              fr: `Loi d’additivité maîtrisée ! U₁ = ${u1.toFixed(2)} V et U₂ = ${u2.toFixed(2)} V ⇒ U₁ + U₂ = 12,00 V = U_G.`,
              ar: `أحسنت! U₁ = ${u1.toFixed(2)} V و U₂ = ${u2.toFixed(2)} V ومجموعهما يساوي 12,00 V = U_G.`,
            }
          : {
              fr: `Actuellement U₁ = ${u1.toFixed(1)} V et U₂ = ${u2.toFixed(1)} V : règle r₁ à 25 % pour obtenir 3,0 V et 9,0 V.`,
              ar: `حالياً U₁ = ${u1.toFixed(1)} V و U₂ = ${u2.toFixed(1)} V: اضبط r₁ على 25% للحصول على 3,0 V و 9,0 V.`,
            },
      };
    },
  },
};
