import { CourseSheet, RealWorldApp } from '../types/lab';
import {
  computeAirComposition,
  computeChemicalReactionIntro,
  computeConvergingLens2AC,
  computeLightSourcesReceptors,
  computeNaturalSynthetic,
} from './wave9B_Labs';

// ============================================================================
// WAVE 9B — FICHES DE COURS OFFICIELLES 2AC (COLLÈGE — S1 & S2)
// ============================================================================

export const WAVE9_B_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. AIR-COMPOSITION-VOLUME (2AC — S1)
  // ==========================================================================
  'air-composition-volume': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Déterminer la composition volumique de l’air : 78 % de diazote (N₂), 21 % de dioxygène (O₂) et 1 % d’autres gaz (Ar, CO₂, vapeur d’eau).',
        ar: 'تحديد التركيب الحجمي للهواء: 78% ثنائي الأزوت (N₂)، 21% ثنائي الأكسجين (O₂)، و1% غازات أخرى (أرغون، CO₂، بخار الماء).',
      },
      {
        fr: 'Interpréter l’expérience de la bougie sous éprouvette retournée sur eau colorée : la montée d’eau d’environ 1/5 prouve la proportion de dioxygène.',
        ar: 'تفسير تجربة الشمعة تحت مخبار منكّس فوق ماء ملوّن: صعود الماء بحوالي الخمس (1/5) يثبت نسبة ثنائي الأكسجين.',
      },
      {
        fr: 'Connaître et calculer la masse d’un volume d’air à partir de la masse de 1 L d’air (≈ 1,29 g/L dans les conditions normales).',
        ar: 'معرفة وحساب كتلة حجم من الهواء انطلاقاً من كتلة لتر واحد من الهواء (حوالي 1,29 g/L في الشروط العادية).',
      },
    ],
    summary: {
      fr: 'L’air est un mélange gazeux homogène indispensable à la vie et aux combustions. En volume, il est constitué d’environ 78 % de diazote (N₂ ≈ 4/5), 21 % de dioxygène (O₂ ≈ 1/5) et 1 % d’autres gaz (argon, CO₂, vapeur d’eau). Lorsqu’on retourne une éprouvette graduée sur une bougie flottante allumée, la flamme consomme le dioxygène puis s’éteint : l’eau colorée monte d’environ 1/5 du volume de l’éprouvette. Enfin, l’air possède une masse : 1 L d’air pèse environ 1,29 g.',
      ar: 'الهواء خليط غازي متجانس ضروري للحياة والاحتراقات. يتكوّن حجمياً من حوالي 78% من ثنائي الأزوت (N₂ ≈ 4/5)، و21% من ثنائي الأكسجين (O₂ ≈ 1/5)، و1% من غازات أخرى. عند تنكيس مخبار مدرّج فوق شمعة مشتعلة تطفو على ماء ملوّن، تستهلك الشمعة ثنائي الأكسجين ثم تنطفئ فيصعد الماء بحوالي 1/5 حجم المخبار. كما أن للهواء كتلة تقدر بحوالي 1,29 g لكل لتر واحد.',
    },
    keyPoints: [
      {
        fr: 'Composition approchée (programme 2AC) : V(O₂) ≈ 1/5 V(air) et V(N₂) ≈ 4/5 V(air).',
        ar: 'التركيب التقريبي (برنامج 2AC): V(O₂) ≈ 1/5 V(air) و V(N₂) ≈ 4/5 V(air).',
      },
      {
        fr: 'Le dioxygène (21 %) est le gaz comburant qui entretient la combustion ; le diazote (78 %) n’entretient pas la combustion.',
        ar: 'ثنائي الأكسجين (21%) هو الغاز المحرق الضروري للاحتراق، بينما ثنائي الأزوت (78%) لا يساعد على الاحتراق.',
      },
      {
        fr: 'Masse d’un volume d’air : m = ρ × V avec ρ ≈ 1,29 g/L (1 L d’air pèse environ 1,29 g).',
        ar: 'كتلة حجم من الهواء: m = ρ × V حيث ρ ≈ 1,29 g/L (كتلة 1 L من الهواء حوالي 1,29 g).',
      },
      {
        fr: 'L’air est compressible et expansible, et il exerce une pression atmosphérique.',
        ar: 'الهواء قابل للانضغاط والتوسع ويمارس ضغطاً جوياً.',
      },
    ],
    observations: [
      {
        fr: 'À t = 0 s, la bougie brille vivement et le niveau d’eau dans l’éprouvette est identique à celui de la cuve.',
        ar: 'عند t = 0 s تشتعل الشمعة بقوة ويكون مستوى الماء داخل المخبار مماثلاً لمستواه في الحوض.',
      },
      {
        fr: 'Au fil des secondes, la flamme faiblit puis s’éteint pendant que l’eau colorée monte exactement jusqu’à 21 % (≈ 1/5) du volume.',
        ar: 'مع مرور الثواني يضعف اللهب ثم ينطفئ، بينما يصعد الماء الملوّن تدريجياً حتى 21% (حوالي 1/5) من الحجم.',
      },
      {
        fr: 'Pour V = 1000 mL (1 L), la balance indique une masse d’air de 1,29 g.',
        ar: 'بالنسبة لحجم V = 1000 mL (1 L)، يشير الميزان إلى كتلة هواء قدرها 1,29 g.',
      },
    ],
    interpretations: [
      {
        fr: 'La combustion consomme les molécules rouges de O₂ ; la pression diminue à l’intérieur de l’éprouvette et la pression atmosphérique pousse l’eau colorée vers le haut pour remplacer le volume de O₂ disparu.',
        ar: 'يستهلك الاحتراق جزيئات O₂ الحمراء، فينخفض الضغط داخل المخبار ويدفع الضغط الجوي الماء الملوّن إلى الأعلى لتعويض حجم O₂ المستهلك.',
      },
      {
        fr: 'La bougie s’éteint alors qu’il reste encore 4/5 de gaz dans l’éprouvette : ce gaz restant est majoritairement du diazote N₂ qui ne permet pas la combustion.',
        ar: 'تنطفئ الشمعة رغم بقاء 4/5 من الغاز داخل المخبار، لأن الغاز المتبقي هو أساساً ثنائي الأزوت N₂ الذي لا يساعد على الاحتراق.',
      },
    ],
    toTest: [
      {
        fr: 'Régler V = 500 mL et %O₂ = 21 %, puis faire glisser le temps t de 0 à 28 s pour mesurer la hauteur finale (105 mL).',
        ar: 'اضبط V = 500 mL و %O₂ = 21% ثم حرّك الزمن t من 0 إلى 28 s لقياس الارتفاع النهائي للماء (105 mL).',
      },
      {
        fr: 'Passer à %O₂ = 35 % et constater que l’eau monte beaucoup plus haut et que la bougie brûle plus intensément.',
        ar: 'غيّر نسبة الأكسجين إلى 35% ولاحظ أن الماء يصعد أعلى بكثير وأن الشمعة تشتعل بحدة أكبر.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans l’air normal, quelle est approximativement la fraction occupée par le dioxygène (O₂) ?',
          ar: 'في الهواء العادي، ما هي النسبة التقريبية التي يشغلها ثنائي الأكسجين (O₂)؟',
        },
        options: [
          { fr: 'Environ 1/5 (21 %)', ar: 'حوالي الخمس 1/5 (21%)' },
          { fr: 'Environ 4/5 (78 %)', ar: 'حوالي أربعة أخماس 4/5 (78%)' },
          { fr: 'Exactement 1/2 (50 %)', ar: 'النصف بالضبط 1/2 (50%)' },
          { fr: 'Moins de 1 %', ar: 'أقل من 1%' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’air contient environ 21 % (≈ 1/5) de dioxygène O₂ et 78 % (≈ 4/5) de diazote N₂.',
          ar: 'يحتوي الهواء على حوالي 21% (≈ 1/5) من ثنائي الأكسجين O₂ و78% (≈ 4/5) من ثنائي الأزوت N₂.',
        },
      },
      {
        question: {
          fr: 'Sachant que 1 L d’air pèse environ 1,29 g, quelle est la masse de 500 mL (0,5 L) d’air ?',
          ar: 'علماً أن كتلة 1 L من الهواء هي حوالي 1,29 g، ما هي كتلة 500 mL (0,5 L) من الهواء؟',
        },
        options: [
          { fr: 'Environ 0,65 g', ar: 'حوالي 0,65 g' },
          { fr: 'Environ 2,58 g', ar: 'حوالي 2,58 g' },
          { fr: '0 g car l’air n’a pas de masse', ar: '0 g لأن الهواء ليس له كتلة' },
          { fr: 'Environ 12,9 g', ar: 'حوالي 12,9 g' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'm = ρ × V = 1,29 g/L × 0,5 L = 0,645 g ≈ 0,65 g.',
          ar: 'm = ρ × V = 1,29 g/L × 0,5 L = 0,645 g ≈ 0,65 g.',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. CHEMICAL-REACTION-INTRO (2AC — S1)
  // ==========================================================================
  'chemical-reaction-intro': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Distinguer une transformation physique (changement d’état, dissolution) d’une réaction chimique (apparition de nouvelles substances).',
        ar: 'التمييز بين التحول الفيزيائي (تغير الحالة، الذوبان) والتفاعل الكيميائي (ظهور مواد كيميائية جديدة).',
      },
      {
        fr: 'Identifier les indices d’une réaction chimique : changement de propriétés (aimantation Fe vs FeS), effervescence et trouble de l’eau de chaux (CO₂).',
        ar: 'التعرف على مؤشرات التفاعل الكيميائي: تغير الخواص (المغناطيسية بين Fe و FeS)، الفوران وتعكر ماء الجير (CO₂).',
      },
      {
        fr: 'Vérifier sur la balance que la masse totale se conserve durant la transformation (loi de Lavoisier).',
        ar: 'التحقق بواسطة الميزان من انحفاظ الكتلة الكلية أثناء التحول (قانون لافوازييه).',
      },
    ],
    summary: {
      fr: 'Au cours d’une transformation physique (comme la fusion de la glace), l’état physique change mais les molécules (H₂O) restent identiques : aucune nouvelle substance n’est créée. Au contraire, lors d’une réaction chimique, les corps de départ appelés réactifs disparaissent pour former de nouveaux corps appelés produits (ex. Fer + Soufre → Sulfure de fer FeS non magnétique ; Bicarbonate + Vinaigre → CO₂ qui trouble l’eau de chaux). Dans tous les cas, en système fermé, la masse totale reste constante.',
      ar: 'أثناء التحول الفيزيائي (كانصهار الجليد) تتغير الحالة الفيزيائية لكن الجزيئات (H₂O) تبقى نفسها دون ظهور مادة جديدة. أما في التفاعل الكيميائي فتختفي الأجسام البدئية المسماة متفاعلات وتظهر أجسام جديدة تسمى نواتج (مثل حديد + كبريت ← كبريتور الحديد FeS غير المغناطيسي؛ بيكربونات + خل ← غاز CO₂ الذي يعكّر ماء الجير). وفي جميع الحالات تبقى الكتلة الكلية محفوظة في نظام مغلق.',
    },
    keyPoints: [
      {
        fr: 'Réaction chimique : Réactifs → Produits (disparition de réactifs + apparition de nouvelles espèces chimiques).',
        ar: 'التفاعل الكيميائي: متفاعلات ← نواتج (اختفاء متفاعلات وظهور أنواع كيميائية جديدة).',
      },
      {
        fr: 'Le fer (Fe) est attiré par l’aimant, mais le sulfure de fer (FeS) formé après chauffage avec le soufre ne l’est plus.',
        ar: 'ينجذب الحديد (Fe) للمغناطيس، لكن كبريتور الحديد (FeS) المتكون بعد التسخين مع الكبريت لا ينجذب إليه.',
      },
      {
        fr: 'Le dioxyde de carbone (CO₂) est identifié par l’eau de chaux limpide qui se trouble en blanc laiteux.',
        ar: 'يتم الكشف عن ثنائي أكسيد الكربون (CO₂) بواسطة ماء الجير الصافي الذي يتعكّر ويصبح أبيض حليبياً.',
      },
      {
        fr: 'Conservation de la masse : la somme des masses des réactifs et produits reste strictement constante sur la balance.',
        ar: 'انحفاظ الكتلة: يبقى مجموع كتل المتفاعلات والنواتج ثابتاً تماماً على الميزان.',
      },
    ],
    observations: [
      {
        fr: 'Avant chauffage (0 %), l’aimant attire la limaille de fer grise ; après chauffage à 100 %, le solide noir FeS reste insensible à l’aimant.',
        ar: 'قبل التسخين (0%) يجذب المغناطيس برادة الحديد الرمادية؛ وبعد التسخين إلى 100% لا ينجذب الجسم الأسود FeS نحو المغناطيس.',
      },
      {
        fr: 'Avec bicarbonate + vinaigre, des bulles de CO₂ montent dans le tube à dégagement et troublent l’eau de chaux.',
        ar: 'عند خلط البيكربونات والخل تتصاعد فقاعات CO₂ عبر أنبوب التصريف فتعكّر ماء الجير.',
      },
      {
        fr: 'Dans le cas de la glace, les glaçons deviennent de l’eau liquide mais aucune bulle, couleur ni nouvelle espèce n’apparaît.',
        ar: 'في حالة الجليد تتحول المكعبات إلى ماء سائل دون تصاعد غاز أو تغير نوع المادة.',
      },
    ],
    interpretations: [
      {
        fr: 'La perte de magnétisme prouve que le fer n’existe plus sous forme libre : il s’est combiné chimiquement au soufre pour créer FeS.',
        ar: 'يثبت فقدان المغناطيسية أن الحديد لم يعد حراً بل اتحد كيميائياً مع الكبريت لتكوين مادة جديدة هي FeS.',
      },
      {
        fr: 'Le trouble de l’eau de chaux révèle la formation d’une nouvelle espèce gazeuse (CO₂) absente des réactifs liquides/solides de départ.',
        ar: 'يدل تعكّر ماء الجير على تكوّن نوع غازي جديد (CO₂) لم يكن موجوداً ضمن المتفاعلات البدئية.',
      },
    ],
    toTest: [
      {
        fr: 'Tester Fer + Soufre à 0 % puis à 100 % et observer le comportement de la limaille sous l’aimant.',
        ar: 'جرّب خليط الحديد والكبريت عند 0% ثم عند 100% ولاحظ سلوك البرادة تحت المغناطيس.',
      },
      {
        fr: 'Comparer la courbe des masses de Bicarbonate + Vinaigre avec celle de la Fusion de la glace.',
        ar: 'قارن منحنى الكتل لتفاعل البيكربونات والخل مع منحنى انصهار الجليد.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pourquoi le chauffage du mélange Fer + Soufre est-il une réaction chimique ?',
          ar: 'لماذا يُعدّ تسخين خليط الحديد والكبريت تفاعلاً كيميائياً؟',
        },
        options: [
          { fr: 'Parce qu’une nouvelle substance (FeS non magnétique) se forme à partir des réactifs', ar: 'لأن مادة جديدة (FeS غير مغناطيسية) تتكوّن انطلاقاً من المتفاعلات' },
          { fr: 'Parce que la masse totale disparaît complètement', ar: 'لأن الكتلة الكلية تختفي تماماً' },
          { fr: 'Parce que le fer fond simplement en fer liquide', ar: 'لأن الحديد ينصهر فقط إلى حديد سائل' },
          { fr: 'Parce qu’aucun changement de propriété n’est observé', ar: 'لأنه لا يلاحظ أي تغير في الخواص' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le fer et le soufre disparaissent pour donner du sulfure de fer (FeS) qui possède de nouvelles propriétés (non attiré par l’aimant).',
          ar: 'يختفي الحديد والكبريت ليعطيا كبريتور الحديد (FeS) ذي خواص جديدة (لا ينجذب للمغناطيس).',
        },
      },
      {
        question: {
          fr: 'Parmi ces transformations, laquelle est une transformation PHYSIQUE et non une réaction chimique ?',
          ar: 'من بين التحولات التالية، أيّها تحول فيزيائي وليس تفاعلاً كيميائياً؟',
        },
        options: [
          { fr: 'La fusion de la glace en eau liquide', ar: 'انصهار الجليد إلى ماء سائل' },
          { fr: 'La réaction entre le bicarbonate de soude et le vinaigre', ar: 'التفاعل بين بيكربونات الصوديوم والخل' },
          { fr: 'La formation du sulfure de fer (FeS)', ar: 'تكوّن كبريتور الحديد (FeS)' },
          { fr: 'La combustion du bois', ar: 'احتراق الخشب' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Lors de la fusion de la glace, la nature chimique de la matière reste H₂O : seul l’état physique change.',
          ar: 'أثناء انصهار الجليد تبقى الطبيعة الكيميائية للمادة هي نفسها (H₂O) ويتغير فقط شكلها الفيزيائي.',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. NATURAL-SYNTHETIC-MATERIALS (2AC — S1)
  // ==========================================================================
  'natural-synthetic-materials': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Distinguer une substance naturelle (extraite de la nature) d’une substance synthétique (fabriquée au laboratoire ou dans l’industrie).',
        ar: 'التمييز بين المادة الطبيعية (المستخلصة من الطبيعة) والمادة الصناعية (المصنّعة في المختبر أو المصنع).',
      },
      {
        fr: 'Comprendre le principe de la distillation fractionnée du pétrole brut selon la température d’ébullition de chaque coupe.',
        ar: 'فهم مبدأ التقطير المجزأ للنفط الخام حسب درجة غليان كل مشتق نفطي.',
      },
      {
        fr: 'Savoir qu’une molécule synthétique (ex. vanilline C₈H₈O₃) peut être rigoureusement identique à la molécule naturelle correspondante.',
        ar: 'إدراك أن جزيئة صناعية (مثل الفانيلين C₈H₈O₃) يمكن أن تكون مطابقة تماماً للجزيئة الطبيعية المماثلة.',
      },
    ],
    summary: {
      fr: 'Les substances naturelles proviennent directement de la nature (bois, coton, eau, pétrole brut, vanille). Les substances synthétiques sont élaborées par l’Homme grâce à des réactions chimiques (plastiques PE/PVC, nylon, médicaments, arômes synthétiques). Le pétrole brut naturel est séparé dans une tour de distillation fractionnée en plusieurs coupes selon leur température d’ébullition : gaz (< 40 °C), essence (40–180 °C), kérosène (180–250 °C), gasoil (250–350 °C) et bitume (> 350 °C).',
      ar: 'تستخلص المواد الطبيعية مباشرة من الطبيعة (الخشب، القطن، الماء، النفط الخام، الفانيليا)، بينما تُصنَّع المواد الصناعية بواسطة الإنسان عبر تفاعلات كيميائية (البلاستيك PE/PVC، النايلون، الأدوية، النكهات الصناعية). يُفصل النفط الخام الطبيعي داخل برج التقطير المجزأ إلى مشتقات حسب درجة غليانها: غازات (< 40 °C)، بنزين (40–180 °C)، كيروسين (180–250 °C)، غازوال (250–350 °C)، وزفت (> 350 °C).',
    },
    keyPoints: [
      {
        fr: 'Substance naturelle = présente dans la nature ; substance synthétique = fabriquée par transformation chimique.',
        ar: 'مادة طبيعية = موجودة في الطبيعة؛ مادة صناعية = مصنّعة عبر تحول كيميائي.',
      },
      {
        fr: 'Dans la colonne de distillation, les produits les plus légers (basse T d’ébullition) montent au sommet ; les plus lourds restent en bas.',
        ar: 'في برج التقطير تصعد المشتقات الأخف (ذات درجة الغليان المنخفضة) إلى الأعلى وتبقى المشتقات الأثقل في الأسفل.',
      },
      {
        fr: 'La vanilline naturelle et la vanilline synthétique possèdent exactement la même molécule (C₈H₈O₃) et les mêmes propriétés.',
        ar: 'يمتلك الفانيلين الطبيعي والفانيلين الصناعي نفس الجزيئة تماماً (C₈H₈O₃) ونفس الخواص.',
      },
      {
        fr: 'La pétrochimie transforme certaines coupes du pétrole (naphta/essence) en polymères synthétiques comme le polyéthylène (PE) et le nylon.',
        ar: 'تحوّل الصناعة البتروكيميائية بعض مشتقات النفط إلى بوليميرات صناعية مثل البولي إيثيلين (PE) والنايلون.',
      },
    ],
    observations: [
      {
        fr: 'À T = 110 °C, les vapeurs se condensent dans le plateau supérieur pour remplir le flacon d’Essence (jaune doré).',
        ar: 'عند T = 110 °C تتكاثف الأبخرة في الطابق العلوي لتملأ قارورة البنزين (الأصفر الذهبي).',
      },
      {
        fr: 'En chauffant à T = 300 °C, on extrait du Gasoil (orange) ; au-delà de 350 °C, seul le Bitume lourd reste en bas de colonne.',
        ar: 'عند التسخين إلى T = 300 °C نستخلص الغازوال (البرتقالي)، وفوق 350 °C يبقى الزفت الثقيل في أسفل البرج.',
      },
      {
        fr: 'En mode « Arôme Naturel vs Synthétique », les deux modèles 3D de la vanilline affichent la même structure atomique.',
        ar: 'في وضع «نكهة طبيعية مقابل صناعية» يظهر النموذجان ثلاثيا الأبعاد للفانيلين بنفس البنية الذرية تماماً.',
      },
    ],
    interpretations: [
      {
        fr: 'Chaque hydrocarbure du pétrole brut possède une température d’ébullition propre, ce qui permet une séparation physique précise par paliers thermiques.',
        ar: 'يمتلك كل هيدروكربون في النفط الخام درجة غليان خاصة به، مما يسمح بفصل فيزيائي دقيق عبر طوابق حرارية متدرجة.',
      },
      {
        fr: 'L’industrie synthétise des molécules identiques aux molécules naturelles pour répondre à la forte demande à coût réduit, mais il faut gérer les déchets plastiques.',
        ar: 'تُصنّع الصناعة جزيئات مطابقة للطبيعة لتلبية الطلب المتزايد بتكلفة أقل، مع ضرورة تدبير النفايات البلاستيكية.',
      },
    ],
    toTest: [
      {
        fr: 'Balayer la température du four de 30 °C à 380 °C et repérer les 5 coupes successives recueillies dans les flacons.',
        ar: 'غيّر درجة حرارة الفرن من 30 °C إلى 380 °C وتعرّف على المشتقات الخمسة المتتالية في القوارير.',
      },
      {
        fr: 'Basculer l’échantillon sur « Arôme Naturel vs Synthétique » puis sur « Polymère Plastique ».',
        ar: 'بدّل العينة إلى «نكهة طبيعية مقابل صناعية» ثم إلى «بوليمير بلاستيكي».',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle coupe pétrolière recueille-t-on dans une colonne de distillation entre 180 °C et 250 °C ?',
          ar: 'أي مشتق نفطي نحصل عليه في برج التقطير بين 180 °C و 250 °C؟',
        },
        options: [
          { fr: 'Le kérosène', ar: 'الكيروسين' },
          { fr: 'Le bitume', ar: 'الزفت' },
          { fr: 'Les gaz butane et propane', ar: 'غازا البوتان والبروبان' },
          { fr: 'L’eau distillée', ar: 'الماء المقطر' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La coupe kérosène (carburant d’aviation) distille entre 180 °C et 250 °C.',
          ar: 'يتم تقطير مشتق الكيروسين (وقود الطائرات) بين 180 °C و 250 °C.',
        },
      },
      {
        question: {
          fr: 'Quelle affirmation est vraie concernant la vanilline synthétique et la vanilline naturelle ?',
          ar: 'ما هي العبارة الصحيحة بخصوص الفانيلين الصناعي والفانيلين الطبيعي؟',
        },
        options: [
          { fr: 'Elles sont constituées exactement de la même molécule chimique (C₈H₈O₃)', ar: 'يتكوّنان تماماً من نفس الجزيئة الكيميائية (C₈H₈O₃)' },
          { fr: 'La vanilline synthétique ne contient aucun atome de carbone', ar: 'لا يحتوي الفانيلين الصناعي على أي ذرة كربون' },
          { fr: 'Une substance synthétique est toujours plus lourde que le plomb', ar: 'المادة الصناعية دائماً أثقل من الرصاص' },
          { fr: 'Le pétrole brut est une substance purement synthétique', ar: 'النفط الخام مادة صناعية بالكامل' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Une espèce chimique synthétique reproduisant une espèce naturelle possède exactement la même formule et la même structure moléculaire.',
          ar: 'النوع الكيميائي الصناعي المطابق لنوع طبيعي له تماماً نفس الصيغة والبنية الجزيئية.',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. LIGHT-SOURCES-RECEPTORS (2AC — S2)
  // ==========================================================================
  'light-sources-receptors': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Distinguer une source primaire de lumière (Soleil, lampe, flamme) d’une source secondaire ou objet diffusant (Lune, écran blanc, livre).',
        ar: 'التمييز بين المنبع الضوئي الأولي (الشمس، المصباح، اللهب) والمنبع الثانوي أو الجسم المشتت (القمر، الشاشة البيضاء، الكتاب).',
      },
      {
        fr: 'Identifier les différents types de récepteurs de lumière : biologique (œil), photoélectrique (LDR) et photovoltaïque (panneau solaire).',
        ar: 'التعرف على أنواع مستقبلات الضوء: البيولوجي (العين)، والكهروضوئي (LDR)، والخلية الشمسية (اللوح الشمسي).',
      },
      {
        fr: 'Appliquer et vérifier la loi en inverse du carré de la distance : E = I₀ / d² (en lux).',
        ar: 'تطبيق والتحقق من قانون عكس مربع المسافة: E = I₀ / d² (باللوكس).',
      },
    ],
    summary: {
      fr: 'Un objet lumineux qui produit sa propre lumière est une source primaire (Soleil, lampe allumée, LED). Un objet qui renvoie dans toutes les directions la lumière qu’il reçoit est une source secondaire ou objet diffusant (Lune, mur blanc). Pour détecter la lumière, il faut un récepteur : l’œil humain (dont la pupille se contracte en forte lumière), une photorésistance LDR (dont la résistance diminue quand l’éclairement augmente) ou un panneau solaire (qui délivre une tension électrique). L’éclairement diminue très vite avec la distance : E = I₀ / d².',
      ar: 'الجسم الذي يُنتج ضوءه الخاص يسمى منبعاً أولياً (الشمس، المصباح المشتعل)، أما الجسم الذي يعكس ويشتت الضوء الذي يستقبله فيسمى منبعاً ثانوياً (القمر، الشاشة البيضاء). ولاستقبال الضوء نحتاج إلى مستقبل: العين البشرية (التي يتقلص بؤبؤها تحت الإضاءة القوية)، أو المقاومة الضوئية LDR (التي تنخفض مقاومتها مع ازدياد الإضاءة)، أو اللوح الشمسي (الذي ينتج توتراً كهربائياً). وتتناقص الاستضاءة بسرعة مع المسافة وفق العلاقة E = I₀ / d².',
    },
    keyPoints: [
      {
        fr: 'Source primaire : produit sa propre lumière (Soleil, lampe, flamme). Source secondaire : diffuse la lumière reçue (Lune, écran).',
        ar: 'منبع أولي: ينتج ضوءه بنفسه (الشمس، المصباح). منبع ثانوي: يشتت الضوء الذي يتلقاه (القمر، الشاشة).',
      },
      {
        fr: 'Éclairement lumineux : E = I₀ / d² (en lux). Si la distance d est doublée, E est divisé par 4.',
        ar: 'الاستضاءة الضوئية: E = I₀ / d² (باللوكس). إذا تضاعفت المسافة d تنقسم الاستضاءة على 4.',
      },
      {
        fr: 'Photorésistance (LDR) : plus elle est éclairée, plus sa résistance R (en Ω) diminue.',
        ar: 'المقاومة الضوئية (LDR): كلما زادت الاستضاءة انخفضت مقاومتها الكهربائية R.',
      },
      {
        fr: 'Panneau solaire : convertit l’énergie lumineuse en énergie électrique (U augmente avec E) ; Œil : la pupille se rétrécit quand E augmente.',
        ar: 'اللوح الشمسي: يحوّل الطاقة الضوئية إلى طاقة كهربائية (يرتفع التوتر U مع E)؛ والعين يتقلص بؤبؤها عند ارتفاع الاستضاءة.',
      },
    ],
    observations: [
      {
        fr: 'En rapprochant le récepteur de 3,0 m à 1,0 m, l’éclairement est multiplié par 9 !',
        ar: 'عند تقريب المستقبل من 3,0 m إلى 1,0 m تتضاعف الاستضاءة 9 مرات!',
      },
      {
        fr: 'Avec la LDR, l’ohmmètre affiche une chute nette de la résistance lorsque la lampe est proche ; avec l’œil, la pupille noire se rétracte.',
        ar: 'مع المقاومة الضوئية LDR يسجل الأوممتر انخفاضاً واضحاً للمقاومة عند الاقتراب، ومع العين يتقلص قطر البؤبؤ الأسود.',
      },
      {
        fr: 'En activant l’écran diffusant (source secondaire), le faisceau se réfléchit sur l’écran et l’éclairement reçu diminue de plus de moitié.',
        ar: 'عند تفعيل الشاشة المشتتة (منبع ثانوي) ينعكس الضوء نحو المستقبل وتنخفض الاستضاءة بأكثر من النصف.',
      },
    ],
    interpretations: [
      {
        fr: 'La lumière issue d’une source ponctuelle se répartit sur une sphère de surface 4πd², ce qui explique la décroissance en 1/d².',
        ar: 'ينتشر الضوء المنبعث من منبع نقطي على مساحة كرة 4πd²، وهذا يفسر التناقص وفق 1/d².',
      },
      {
        fr: 'Un objet diffusant (comme la Lune ou un écran blanc) ne brille que s’il est éclairé par une source primaire.',
        ar: 'لا يضيء الجسم المشتت (مثل القمر أو الشاشة البيضاء) إلا إذا كان مضاءً بواسطة منبع ضوئي أولي.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer E à d = 1,0 m puis à d = 2,0 m pour I₀ = 100 cd : vérifier que E passe de 100 lux à 25 lux (÷ 4).',
        ar: 'قارن E عند d = 1,0 m ثم d = 2,0 m من أجل I₀ = 100 cd وتحقّق من انتقال E من 100 lux إلى 25 lux (÷ 4).',
      },
      {
        fr: 'Tester les 3 récepteurs (LDR, Panneau Solaire, Œil) en faisant varier la distance de 4,0 m à 0,5 m.',
        ar: 'اختبر المستقبلات الثلاثة (LDR، اللوح الشمسي، العين) أثناء تغيير المسافة من 4,0 m إلى 0,5 m.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Parmi les objets suivants, lequel est une source SECONDAIRE de lumière (objet diffusant) ?',
          ar: 'من بين الأجسام التالية، أيّها يُعدّ منبعاً ثانوياً للضوء (جسماً مشتتاً)؟',
        },
        options: [
          { fr: 'La Lune', ar: 'القمر' },
          { fr: 'Le Soleil', ar: 'الشمس' },
          { fr: 'La flamme d’une bougie', ar: 'لهب شمعة' },
          { fr: 'Une lampe LED allumée', ar: 'مصباح LED مشتعل' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La Lune ne produit pas sa propre lumière : elle renvoie vers la Terre la lumière reçue du Soleil.',
          ar: 'لا ينتج القمر ضوءه الخاص بل يعكس نحو الأرض الضوء الذي يستقبله من الشمس.',
        },
      },
      {
        question: {
          fr: 'Une lampe d’intensité I₀ = 100 cd éclaire un capteur à d = 2,0 m. Quel est l’éclairement E = I₀ / d² ?',
          ar: 'يضيء مصباح شدته I₀ = 100 cd مستقبلاً على مسافة d = 2,0 m. ما قيمة الاستضاءة E = I₀ / d²؟',
        },
        options: [
          { fr: '25 lux', ar: '25 lux' },
          { fr: '50 lux', ar: '50 lux' },
          { fr: '200 lux', ar: '200 lux' },
          { fr: '400 lux', ar: '400 lux' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'E = I₀ / d² = 100 / (2,0)² = 100 / 4 = 25 lux.',
          ar: 'E = I₀ / d² = 100 / (2,0)² = 100 / 4 = 25 lux.',
        },
      },
    ],
  },

  // ==========================================================================
  // 5. CONVERGING-LENS-IMAGE-2AC (2AC — S2)
  // ==========================================================================
  'converging-lens-image-2ac': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Construire géométriquement l’image A\'B\' d’un objet AB donnée par une lentille mince convergente grâce aux 3 rayons particuliers.',
        ar: 'الإنشاء الهندسي للصورة A\'B\' لشيء AB بواسطة عدسة رقيقة مجمعة باستعمال الأشعة الخاصة الثلاثة.',
      },
      {
        fr: 'Déterminer les caractéristiques de l’image (réelle/virtuelle, renversée/droite, réduite/égale/agrandie) selon la position OA par rapport à f\' et 2f\'.',
        ar: 'تحديد مميزات الصورة (حقيقية/وهمية، مقلوبة/معتدلة، مصغّرة/متساوية/مكبّرة) حسب موضع الشيء OA مقارنة بـ f\' و 2f\'.',
      },
      {
        fr: 'Comprendre le principe de la loupe lorsque l’objet est placé entre le foyer objet F et la lentille (OA < f\').',
        ar: 'فهم مبدأ اشتغال المكبّرة عندما يُوضع الشيء بين البؤرة الشيء F والعدسة (OA < f\').',
      },
    ],
    summary: {
      fr: 'Pour construire l’image B\' du sommet B d’un objet AB par une lentille convergente de centre O et de foyers F et F\', on trace les 3 rayons particuliers : (1) le rayon parallèle à l’axe optique émerge en passant par F\' ; (2) le rayon passant par le centre optique O n’est pas dévié ; (3) le rayon passant par le foyer objet F émerge parallèlement à l’axe. Selon la distance OA, l’image est réelle et renversée (réduite si OA > 2f\', même taille si OA = 2f\', agrandie si f\' < OA < 2f\'), rejetée à l’infini si OA = f\', ou virtuelle, droite et agrandie si OA < f\' (principe de la loupe).',
      ar: 'لإنشاء صورة B\' لرأس الشيء AB بواسطة عدسة مجمعة مركزها O وبؤرتاها F و F\'، نرسم الأشعة الخاصة الثلاثة: (1) الشعاع الموازي للمحور البصري ينبثق ماراً من F\'؛ (2) الشعاع المار من المركز البصري O يجتاز العدسة دون انحراف؛ (3) الشعاع المار من F ينبثق موازياً للمحور البصري. وحسب المسافة OA تكون الصورة حقيقية ومقلوبة (مصغّرة إذا كان OA > 2f\'، بنفس الطول عند OA = 2f\'، ومكبّرة عندما f\' < OA < 2f\')، أو في اللانهاية عند OA = f\'، أو وهمية معتدلة ومكبّرة عند OA < f\' (المكبّرة).',
    },
    keyPoints: [
      {
        fr: 'Rayon 1 (vert) : parallèle à l’axe optique → passe par le foyer image F\'.',
        ar: 'الشعاع 1 (أخضر): موازٍ للمحور البصري ← يجتاز العدسة ماراً من البؤرة الصورة F\'.',
      },
      {
        fr: 'Rayon 2 (doré) : passe par le centre optique O → ne subit aucune déviation.',
        ar: 'الشعاع 2 (ذهبي): يمر من المركز البصري O ← لا ينحرف.',
      },
      {
        fr: 'Rayon 3 (cyan) : passe par le foyer objet F → ressort parallèle à l’axe optique.',
        ar: 'الشعاع 3 (سماوي): يمر من البؤرة الشيء F ← ينبثق موازياً للمحور البصري.',
      },
      {
        fr: 'Si OA < f\' (loupe), les rayons émergents divergent et leurs prolongements en pointillés se coupent du côté de l’objet pour former une image virtuelle, droite et agrandie.',
        ar: 'عندما OA < f\' (المكبّرة) تتباعد الأشعة المنبثقة وتتقاطع امتداداتها المتقطعة في جهة الشيء لتكوّن صورة وهمية معتدلة ومكبّرة.',
      },
    ],
    observations: [
      {
        fr: 'Pour f\' = 10 cm et OA = 20 cm (= 2f\'), les 3 rayons colorés se croisent exactement à OA\' = 20 cm : l’image F sur l’écran est renversée et de même taille (4,0 cm).',
        ar: 'عند f\' = 10 cm و OA = 20 cm (= 2f\') تتقاطع الأشعة الثلاثة بالضبط عند OA\' = 20 cm، فتظهر الصورة F مقلوبة وبنفس طول الشيء (4,0 cm).',
      },
      {
        fr: 'En rapprochant l’objet à OA = 15 cm (entre f\' et 2f\'), l’écran recule à 30 cm et l’image réelle devient 2 fois plus grande.',
        ar: 'عند تقريب الشيء إلى OA = 15 cm (بين f\' و 2f\') تتراجع الشاشة إلى 30 cm وتصبح الصورة الحقيقية مكبّرة مرتين.',
      },
      {
        fr: 'Sous f\' (ex. OA = 6 cm), aucun écran ne capte l’image : des prolongements pointillés dessinent l’image virtuelle droite agrandie derrière l’objet.',
        ar: 'عند OA < f\' (مثلاً 6 cm) لا يمكن استقبال الصورة على شاشة، بل ترسم الامتدادات المتقطعة صورة وهمية معتدلة ومكبّرة خلف الشيء.',
      },
    ],
    interpretations: [
      {
        fr: 'Les 3 rayons issus de B convergent tous au même point B\' (stigmatisme dans les conditions de Gauss) : deux rayons suffisent, le troisième sert de vérification.',
        ar: 'تتجمع الأشعة الثلاثة المنبعثة من B في نفس النقطة B\' (شروط غوص)، ويكفي شعاعان للإنشاء بينما يستعمل الثالث للتحقق.',
      },
      {
        fr: 'Plus la distance focale f\' est courte, plus la vergence C = 1/f\' est élevée et plus la lentille fait converger fortement les rayons.',
        ar: 'كلما كانت المسافة البؤرية f\' أصغر كانت قوة العدسة C = 1/f\' أكبر وكانت العدسة أكثر تجميعاً للأشعة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler f\' = 10 cm et tester successivement OA = 30 cm, 20 cm, 15 cm et 6 cm pour observer les 4 cas officiels 2AC.',
        ar: 'اضبط f\' = 10 cm وجرّب تباعاً OA = 30 cm و 20 cm و 15 cm و 6 cm لملاحظة الحالات الأربع المقررة.',
      },
      {
        fr: 'Réduire la focale f\' de 15 cm à 6 cm pour observer l’augmentation de la vergence C et de l’épaisseur de la lentille.',
        ar: 'خفّض المسافة البؤرية f\' من 15 cm إلى 6 cm ولاحظ ارتفاع قوة العدسة C وسمكها.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment ressort un rayon lumineux qui arrive parallèlement à l’axe optique sur une lentille mince convergente ?',
          ar: 'كيف ينبثق شعاع ضوئي وارد موازٍ للمحور البصري بعد اجتيازه لعدسة رقيقة مجمعة؟',
        },
        options: [
          { fr: 'Il passe par le foyer image F\'', ar: 'يمر من البؤرة الصورة F\'' },
          { fr: 'Il passe par le centre optique O', ar: 'يمر من المركز البصري O' },
          { fr: 'Il continue tout droit sans dévier', ar: 'يواصل مساره مستقيماً دون انحراف' },
          { fr: 'Il revient sur lui-même vers l’objet', ar: 'يرتد نحو الشيء' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Tout rayon incident parallèle à l’axe optique principal d’une lentille convergente émerge en passant par le foyer image F\'.',
          ar: 'كل شعاع وارد موازٍ للمحور البصري الرئيسي لعدسة مجمعة ينبثق ماراً من البؤرة الصورة F\'.',
        },
      },
      {
        question: {
          fr: 'Pour utiliser une lentille convergente de focale f\' = 10 cm comme LOUPE, où faut-il placer l’objet ?',
          ar: 'لاستعمال عدسة مجمعة مسافتها البؤرية f\' = 10 cm كمكبّرة، أين يجب وضع الشيء؟',
        },
        options: [
          { fr: 'À une distance OA < 10 cm (entre F et O)', ar: 'على مسافة OA < 10 cm (بين F و O)' },
          { fr: 'Exactement à OA = 20 cm (en 2F)', ar: 'بالضبط عند OA = 20 cm (في 2F)' },
          { fr: 'Très loin à OA > 30 cm', ar: 'بعيداً جداً عند OA > 30 cm' },
          { fr: 'Derrière la lentille du côté de F\'', ar: 'خلف العدسة في جهة F\'' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Une lentille convergente fonctionne comme une loupe lorsque l’objet est placé à OA < f\', donnant une image virtuelle, droite et agrandie.',
          ar: 'تشتغل العدسة المجمعة كمكبّرة عندما يُوضع الشيء على مسافة OA < f\' فتعطي صورة وهمية معتدلة ومكبّرة.',
        },
      },
    ],
  },
};

// ============================================================================
// WAVE 9B — APPLICATIONS RÉELLES & DÉFIS INTERACTIFS (5 DÉFIS SOLVABLES)
// ============================================================================

export const WAVE9_B_REAL_WORLD: Record<string, RealWorldApp> = {
  // 1. AIR-COMPOSITION-VOLUME
  'air-composition-volume': {
    title: {
      fr: 'Vérifier la masse de 1 L d’air et la règle du 1/5 de O₂ (Plongée & Altitude)',
      ar: 'التحقق من كتلة 1 L من الهواء وقاعدة الخمس 1/5 لثنائي الأكسجين (الغوص والعلو)',
    },
    context: {
      fr: 'Pour préparer une bouteille d’air de plongée, l’éprouvette ne contient actuellement que 400 mL et la bougie vient tout juste d’être recouverte (t = 0 s) !',
      ar: 'لتحضير قنينة هواء للغوص، لا يحتوي المخبار حالياً سوى على 400 mL وبدأت التجربة للتو عند t = 0 s!',
    },
    challenge: {
      fr: 'Règle le volume d’air à 1000 mL (1 L) avec de l’air atmosphérique normal (21 % O₂) et laisse la combustion s’achever (t ≥ 22 s) pour mesurer m = 1,29 g et 210 mL d’eau montée !',
      ar: 'اضبط حجم الهواء على 1000 mL (لتر واحد) بهواء عادي (21% O₂) واترك الاحتراق يكتمل (t ≥ 22 s) لقياس m = 1,29 g وصعود 210 mL من الماء!',
    },
    presetParams: { airVol: 400, o2Pct: 21, burnTime: 0 },
    checkGoal: (params) => {
      const r = computeAirComposition(params.airVol ?? 400, params.o2Pct ?? 21, params.burnTime ?? 0);
      const okVol = r.airVol >= 950;
      const okO2 = r.o2Pct >= 20 && r.o2Pct <= 22;
      const okTime = r.burnTime >= 22;
      if (okVol && okO2 && okTime) {
        return {
          passed: true,
          message: {
            fr: `Mesure validée ! 1 L d’air normal pèse ${r.massAirG.toFixed(2)} g et l’eau est montée de ${r.vWaterRiseMl.toFixed(0)} mL (≈ 1/5 de O₂ consommé) !`,
            ar: `قياس ناجح! تزن كمية 1 L من الهواء العادي ${r.massAirG.toFixed(2)} g وصعد الماء بمقدار ${r.vWaterRiseMl.toFixed(0)} mL (≈ 1/5 من O₂ المستهلك)!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : V = ${r.airVol} mL, %O₂ = ${r.o2Pct} %, t = ${r.burnTime} s. Passe à V = 1000 mL (21 % O₂) et avance le temps t ≥ 22 s jusqu’à l’extinction !`,
          ar: `الحالي: V = ${r.airVol} mL، %O₂ = ${r.o2Pct}%، t = ${r.burnTime} s. اضبط V = 1000 mL (21% O₂) وقدّم الزمن إلى t ≥ 22 s حتى تنطفئ الشمعة!`,
        },
      };
    },
  },

  // 2. CHEMICAL-REACTION-INTRO
  'chemical-reaction-intro': {
    title: {
      fr: 'Prouver une réaction chimique par le test à l’eau de chaux (CO₂)',
      ar: 'إثبات حدوث تفاعل كيميائي بواسطة اختبار ماء الجير (CO₂)',
    },
    context: {
      fr: 'Pour l’instant, le banc montre la fusion de la glace (transformation physique sans nouvelle substance). Un boulanger veut démontrer la réaction chimique qui fait lever la pâte grâce au CO₂ !',
      ar: 'يعرض المختبر حالياً انصهار الجليد (تحول فيزيائي بلا مادة جديدة). نريد إثبات التفاعل الكيميائي الذي ينتج غاز CO₂ ويعكّر ماء الجير!',
    },
    challenge: {
      fr: 'Sélectionne « Bicarbonate + Vinaigre → CO₂ » et pousse l’avancement à p ≥ 80 % (avec m ≥ 8 g) pour troubler nettement l’eau de chaux tout en vérifiant la conservation de la masse !',
      ar: 'اختر «بيكربونات + خل ← CO₂» وارفع التقدّم إلى p ≥ 80% (مع m ≥ 8 g) لتعكير ماء الجير بوضوح مع التحقق من انحفاظ الكتلة!',
    },
    presetParams: { reactionType: 2, progress: 0, mass: 10 },
    checkGoal: (params) => {
      const r = computeChemicalReactionIntro(
        params.reactionType ?? 2,
        params.progress ?? 0,
        params.mass ?? 10
      );
      if (r.reactionType === 1 && r.progress >= 80 && r.mass >= 8) {
        return {
          passed: true,
          message: {
            fr: `Réaction chimique prouvée ! ${r.co2VolumeMl.toFixed(0)} mL de CO₂ ont troublé l’eau de chaux (${r.limewaterCloudinessPct} %) et la masse reste conservée à ${r.totalMassG.toFixed(1)} g !`,
            ar: `تم إثبات التفاعل الكيميائي! تصاعد ${r.co2VolumeMl.toFixed(0)} mL من CO₂ وعكّر ماء الجير (${r.limewaterCloudinessPct}%) مع بقاء الكتلة محفوظة عند ${r.totalMassG.toFixed(1)} g!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr:
            r.reactionType !== 1
              ? 'Sélectionne l’expérience « Bicarbonate + Vinaigre → CO₂ » puis avance p ≥ 80 % !'
              : `Avancement actuel p = ${r.progress} % (m = ${r.mass} g). Monte p ≥ 80 % avec m ≥ 8 g pour troubler fortement l’eau de chaux !`,
          ar:
            r.reactionType !== 1
              ? 'اختر تجربة «بيكربونات + خل ← CO₂» ثم ارفع التقدّم إلى p ≥ 80%!'
              : `التقدّم الحالي p = ${r.progress}% (m = ${r.mass} g). ارفع p ≥ 80% مع m ≥ 8 g لتعكير ماء الجير بوضوح!`,
        },
      };
    },
  },

  // 3. NATURAL-SYNTHETIC-MATERIALS
  'natural-synthetic-materials': {
    title: {
      fr: 'Piloter la raffinerie de Mohammedia : extraire du Kérosène d’aviation',
      ar: 'قيادة مصفاة المحمدية: استخلاص الكيروسين المخصص للطائرات',
    },
    context: {
      fr: 'Le four de la colonne est actuellement réglé trop bas (30 °C) avec un faible débit (20 L/min) : seuls des gaz légers sortent au sommet.',
      ar: 'درجة حرارة الفرن حالياً منخفضة جداً (30 °C) بصبيب ضعيف (20 L/min)، فلا تخرج إلا الغازات الخفيفة في الأعلى.',
    },
    challenge: {
      fr: 'En mode « Pétrole / Distillation fractionnée », règle la température entre 180 °C et 250 °C et augmente le débit à Q ≥ 60 L/min pour produire efficacement du Kérosène !',
      ar: 'في وضع «النفط / التقطير المجزأ»، اضبط الحرارة بين 180 °C و 250 °C وارفع الصبيب إلى Q ≥ 60 L/min لإنتاج الكيروسين بكفاءة!',
    },
    presetParams: { furnaceTemp: 30, feedRate: 20, sample: 0 },
    checkGoal: (params) => {
      const r = computeNaturalSynthetic(
        params.furnaceTemp ?? 30,
        params.feedRate ?? 20,
        params.sample ?? 0
      );
      if (r.sample === 0 && r.fraction.index === 2 && r.feedRate >= 60) {
        return {
          passed: true,
          message: {
            fr: `Extraction réussie ! À ${r.furnaceTemp} °C et ${r.feedRate} L/min, la colonne produit ${r.collectedLmin.toFixed(1)} L/min de Kérosène (180–250 °C) !`,
            ar: `استخلاص ناجح! عند ${r.furnaceTemp} °C وبصبيب ${r.feedRate} L/min ينتج البرج ${r.collectedLmin.toFixed(1)} L/min من الكيروسين (180–250 °C)!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Coupe actuelle : ${r.fraction.nameFr} (T = ${r.furnaceTemp} °C, Q = ${r.feedRate} L/min). Règle T dans [180 ; 250] °C et Q ≥ 60 L/min en mode Distillation !`,
          ar: `المشتق الحالي: ${r.fraction.nameAr} (T = ${r.furnaceTemp} °C، Q = ${r.feedRate} L/min). اضبط T بين 180 و 250 °C و Q ≥ 60 L/min في وضع التقطير!`,
        },
      };
    },
  },

  // 4. LIGHT-SOURCES-RECEPTORS
  'light-sources-receptors': {
    title: {
      fr: 'Alimenter un capteur solaire (Station Noor Ouarzazate) à E ≥ 150 lux',
      ar: 'تغذية خلية شمسية (محطة نور ورزازات) باستضاءة E ≥ 150 lux',
    },
    context: {
      fr: 'Le banc utilise actuellement une LDR placée loin (3,5 m) avec un éclairage direct insuffisant (13 lux) : le panneau solaire n’est pas encore installé !',
      ar: 'تستعمل المنصة حالياً مقاومة LDR على مسافة بعيدة (3,5 m) باستضاءة ضعيفة (13 lux)، ولم يتم تركيب اللوح الشمسي بعد!',
    },
    challenge: {
      fr: 'Installe le « Panneau Solaire » face à la « Source primaire directe » et rapproche-le (ou augmente I₀) pour atteindre un éclairement E ≥ 150 lux !',
      ar: 'ركّب «اللوح الشمسي» أمام «المنبع الأولي المباشر» وقرّبه (أو ارفع I₀) لبلوغ استضاءة E ≥ 150 lux!',
    },
    presetParams: { intensity: 160, distance: 3.5, receptor: 0, useSecondary: 0 },
    checkGoal: (params) => {
      const r = computeLightSourcesReceptors(
        params.intensity ?? 160,
        params.distance ?? 3.5,
        params.receptor ?? 0,
        params.useSecondary ?? 0
      );
      if (r.receptor === 1 && r.useSecondary === 0 && r.illuminanceLux >= 150) {
        return {
          passed: true,
          message: {
            fr: `Station alimentée ! À d = ${r.distance.toFixed(1)} m, le panneau solaire reçoit ${r.illuminanceLux.toFixed(0)} lux et génère U = ${r.solarVoltageV.toFixed(2)} V !`,
            ar: `تمت التغذية بنجاح! على مسافة d = ${r.distance.toFixed(1)} m يستقبل اللوح الشمسي ${r.illuminanceLux.toFixed(0)} lux ويولّد توتراً U = ${r.solarVoltageV.toFixed(2)} V!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : E = ${r.illuminanceLux.toFixed(1)} lux (${r.receptor === 1 ? 'Panneau Solaire' : 'Autre récepteur'}). Choisis le Panneau Solaire en source primaire directe et approche d ≤ 1,0 m pour dépasser 150 lux !`,
          ar: `الحالي: E = ${r.illuminanceLux.toFixed(1)} lux. اختر اللوح الشمسي مع منبع أولي مباشر وقرّب المسافة (d ≤ 1,0 m) لتتجاوز الاستضاءة 150 lux!`,
        },
      };
    },
  },

  // 5. CONVERGING-LENS-IMAGE-2AC
  'converging-lens-image-2ac': {
    title: {
      fr: 'Transformer la lentille en LOUPE pour lire un texte miniature (γ ≥ +2,0)',
      ar: 'تحويل العدسة المجمعة إلى مكبّرة لقراءة نص صغير (تكبير γ ≥ +2,0)',
    },
    context: {
      fr: 'L’objet est actuellement placé à OA = 30 cm (> 2f\' = 20 cm) : la lentille forme une petite image réelle et renversée sur l’écran, impossible à lire comme une loupe !',
      ar: 'يُوضع الشيء حالياً على مسافة OA = 30 cm (> 2f\' = 20 cm)، فتكوّن العدسة صورة حقيقية مقلوبة ومصغّرة على الشاشة لا تصلح كمكبّرة!',
    },
    challenge: {
      fr: 'Rapproche l’objet entre le foyer F et la lentille (OA < f\') pour obtenir une image VIRTUELLE, DROITE et AGRANDIE d’au moins ×2 (γ ≥ +2,0) !',
      ar: 'قرّب الشيء بين البؤرة F والعدسة (OA < f\') للحصول على صورة وهمية معتدلة ومكبّرة مرتين على الأقل (γ ≥ +2,0)!',
    },
    presetParams: { fPrime: 10, dObj: 30, hObj: 4 },
    checkGoal: (params) => {
      const r = computeConvergingLens2AC(
        params.fPrime ?? 10,
        params.dObj ?? 30,
        params.hObj ?? 4
      );
      if (r.isVirtual && r.gamma >= 2.0) {
        return {
          passed: true,
          message: {
            fr: `Effet loupe obtenu ! À OA = ${r.dObj} cm (< f' = ${r.fPrime} cm), l’image est virtuelle, droite et agrandie ×${r.gamma.toFixed(2)} (hauteur ${Math.abs(r.hImgCm).toFixed(1)} cm) !`,
            ar: `تم تحقيق مبدأ المكبّرة! عند OA = ${r.dObj} cm (< f' = ${r.fPrime} cm) تتكوّن صورة وهمية معتدلة ومكبّرة ×${r.gamma.toFixed(2)} (طولها ${Math.abs(r.hImgCm).toFixed(1)} cm)!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : OA = ${r.dObj} cm, f' = ${r.fPrime} cm (${r.natureFr}). Rapproche l’objet sous f' (ex. OA = ${Math.max(5, Math.round(r.fPrime * 0.6))} cm) pour un grandissement γ ≥ +2,0 !`,
          ar: `الحالي: OA = ${r.dObj} cm و f' = ${r.fPrime} cm (${r.natureAr}). قرّب الشيء إلى مسافة أصغر من f' (مثلاً OA = ${Math.max(5, Math.round(r.fPrime * 0.6))} cm) لتحقيق تكبير γ ≥ +2,0!`,
        },
      };
    },
  },
};
