import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE7_A_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. WATER-CYCLE-ENVIRONMENT (1AC — S1)
  // ============================================================================
  'water-cycle-environment': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Connaître les étapes du cycle naturel de l’eau : évaporation, condensation, précipitations et ruissellement.',
        ar: 'التعرف على مراحل الدورة الطبيعية للماء: التبخر، التكاثف، التساقطات والجريان السطحي.',
      },
      {
        fr: 'Relier l’intensité du rayonnement solaire au débit d’évaporation des océans et à la formation des nuages.',
        ar: 'ربط شدة الإشعاع الشمسي بمعدل تبخر المحيطات وتكوّن السحب.',
      },
      {
        fr: 'Expliquer l’apparition de la pluie (liquide) ou de la neige (solide) selon la température en altitude.',
        ar: 'تفسير تساقط المطر (سائل) أو الثلج (صلب) حسب درجة الحرارة في العلو.',
      },
    ],
    summary: {
      fr: 'L’eau sur Terre se renouvelle en permanence grâce à un cycle fermé mû par l’énergie solaire. Sous l’effet du Soleil, l’eau liquide des mers et océans s’évapore en vapeur d’eau invisible. En s’élevant, cette vapeur rencontre de l’air plus froid et se condense en fines gouttelettes ou cristaux formant les nuages. Lorsque les gouttes deviennent trop lourdes, elles retombent en pluie (si T_alt > 0 °C) ou en neige (si T_alt ≤ 0 °C), puis retournent à l’océan par ruissellement et infiltration.',
      ar: 'يتجدد الماء على سطح الأرض باستمرار بفضل دورة طبيعية مغلقة تحركها الطاقة الشمسية. تحت تأثير الشمس يتبخر ماء البحار والمحيطات متحولاً إلى بخار ماء يصعد نحو الأعلى، فيبرد ويتكاثف مكوناً السحب. وعندما تثقل قطرات السحب تسقط على شكل مطر (إذا كانت T_alt > 0 °C) أو ثلج (إذا كانت T_alt ≤ 0 °C)، ثم يعود الماء إلى البحر عبر الأنهار والمياه الجوفية.',
    },
    keyPoints: [
      {
        fr: 'Le Soleil est le moteur du cycle de l’eau : plus la puissance solaire augmente, plus l’évaporation E (mm/j) est rapide.',
        ar: 'الشمس هي محرك دورة الماء: كلما زادت القدرة الشمسية ازداد معدل التبخر E (mm/j).',
      },
      {
        fr: 'La condensation transforme la vapeur d’eau gazeuse en gouttelettes liquides ou cristaux formant les nuages.',
        ar: 'يحوّل التكاثف بخار الماء الغازي إلى قطيرات سائلة أو بلورات تكوّن السحب.',
      },
      {
        fr: 'Si la température en altitude est négative ou nulle (T_alt ≤ 0 °C), les précipitations tombent sous forme de neige (état solide).',
        ar: 'إذا كانت درجة الحرارة في العلو سالبة أو منعدمة (T_alt ≤ 0 °C) تسقط التساقطات على شكل ثلج (حالة صلبة).',
      },
      {
        fr: 'Le cycle de l’eau fait intervenir les trois états physiques de l’eau : liquide, gazeux et solide.',
        ar: 'تتدخل في دورة الماء الحالات الفيزيائية الثلاث: السائلة، والغازية، والصلبة.',
      },
    ],
    observations: [
      {
        fr: 'Quand on augmente la puissance solaire de 200 à 1000 W/m², le panache de vapeur montant de l’océan s’intensifie et les nuages grossissent.',
        ar: 'عند رفع القدرة الشمسية من 200 إلى 1000 W/m² يشتد تصاعد البخار من المحيط وتتضخم السحب.',
      },
      {
        fr: 'Dès que la température en altitude passe sous 0 °C, la pluie bleue se transforme en flocons de neige qui blanchissent le sommet de la montagne.',
        ar: 'فور نزول حرارة العلو تحت 0 °C تتحول الأمطار إلى ندف ثلجية تكسو قمة الجبل باللون الأبيض.',
      },
    ],
    interpretations: [
      {
        fr: 'L’évaporation absorbe l’énergie thermique du Soleil, tandis que le refroidissement en altitude libère cette énergie lors de la condensation.',
        ar: 'يمتص التبخر الطاقة الحرارية للشمس، بينما يؤدي التبريد في العلو إلى تكاثف البخار وتشكل السحب.',
      },
      {
        fr: 'Au Maroc, les neiges d’hiver du Haut Atlas constituent un réservoir naturel d’eau douce qui alimente les oueds et barrages au printemps.',
        ar: 'في المغرب تشكل ثلوج الأطلس الكبير الشتوية خزاناً طبيعياً للماء العذب يغذي الوديان والسدود في فصل الربيع.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer la puissance solaire à 800 W/m² et abaisser la température en altitude à −6 °C pour déclencher une chute de neige sur la montagne.',
        ar: 'اضبط القدرة الشمسية على 800 W/m² واخفض حرارة العلو إلى −6 °C لملاحظة تساقط الثلوج على الجبل.',
      },
      {
        fr: 'Augmenter la température à +10 °C : observer le passage immédiat de la neige à la pluie.',
        ar: 'ارفع الحرارة إلى +10 °C ولاحظ التحول الفوري من الثلج إلى المطر.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle source d’énergie naturelle provoque l’évaporation de l’eau des océans ?',
          ar: 'ما مصدر الطاقة الطبيعي الذي يسبب تبخر مياه المحيطات؟',
        },
        options: [
          { fr: 'L’énergie du Soleil', ar: 'طاقة الشمس' },
          { fr: 'La gravité lunaire', ar: 'جاذبية القمر' },
          { fr: 'Le magnétisme terrestre', ar: 'مغناطيسية الأرض' },
          { fr: 'Le sel marin dissous', ar: 'الملح المذاب في البحر' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le rayonnement solaire réchauffe la surface des océans et fournit l’énergie nécessaire à l’évaporation.',
          ar: 'يسخّن الإشعاع الشمسي سطح المحيطات ويوفر الطاقة اللازمة لتبخر الماء.',
        },
      },
      {
        question: {
          fr: 'À quelle condition de température en altitude les précipitations tombent-elles sous forme de neige ?',
          ar: 'تحت أي شرط حراري في العلو تسقط التساقطات على شكل ثلج؟',
        },
        options: [
          { fr: 'Lorsque T_alt ≤ 0 °C', ar: 'عندما تكون T_alt ≤ 0 °C' },
          { fr: 'Lorsque T_alt ≥ 25 °C', ar: 'عندما تكون T_alt ≥ 25 °C' },
          { fr: 'Uniquement à 100 °C', ar: 'فقط عند 100 °C' },
          { fr: 'La température n’a aucune influence', ar: 'ليس للحرارة أي تأثير' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Sous 0 °C, l’eau se solidifie en cristaux de glace qui tombent en flocons de neige.',
          ar: 'عند 0 °C أو أقل يتجمد الماء على شكل بلورات جليدية تسقط كثلوج.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. PURE-SUBSTANCE-BOILING (1AC — S1)
  // ============================================================================
  'pure-substance-boiling': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Distinguer expérimentalement un corps pur d’un mélange à partir de sa courbe d’ébullition T(t).',
        ar: 'التمييز تجريبياً بين الجسم الخالص والخليط انطلاقاً من منحنى الغليان T(t).',
      },
      {
        fr: 'Reconnaître le palier de température constant (100,0 °C) comme caractéristique de l’eau pure sous pression normale.',
        ar: 'التعرف على عتبة ثبات درجة الحرارة (100,0 °C) كمميزة للماء الخالص تحت الضغط الجوي العادي.',
      },
      {
        fr: 'Interpréter l’absence de palier lors de l’ébullition d’un mélange homogène (eau salée).',
        ar: 'تفسير غياب عتبة الثبات أثناء غليان خليط متجانس (الماء المالح).',
      },
    ],
    summary: {
      fr: 'Lorsqu’on chauffe de l’eau distillée pure sous pression atmosphérique normale, sa température augmente jusqu’à 100,0 °C puis reste rigoureusement constante pendant toute la durée de l’ébullition : c’est le palier de changement d’état caractéristique d’un corps pur. En revanche, l’eau salée (mélange) commence à bouillir au-delà de 100 °C (vers 101,5 °C) et sa température continue de grimper jusqu’à 106 °C au fur et à mesure que l’eau s’évapore.',
      ar: 'عند تسخين الماء المقطر الخالص تحت الضغط الجوي العادي ترتفع حرارته حتى 100,0 °C ثم تبقى ثابتة تماماً طيلة مدة الغليان: وتُسمى هذه المرحلة عتبة تغير الحالة المميزة للجسم الخالص. أما الماء المالح (خليط) فيبدأ بالغليان فوق 100 °C (حوالي 101,5 °C) وتستمر حرارته في الصعود نحو 106 °C كلما تبخر جزء من الماء.',
    },
    keyPoints: [
      {
        fr: 'Un corps pur (eau distillée) est constitué d’une seule espèce chimique et possède des constantes physiques fixes (T_éb = 100,0 °C).',
        ar: 'يتكون الجسم الخالص (الماء المقطر) من نوع كيميائي واحد وله ثوابت فيزيائية مضبوطة (T_éb = 100,0 °C).',
      },
      {
        fr: 'Le changement d’état d’un corps pur s’effectue toujours à température constante (palier horizontal sur T(t)).',
        ar: 'يتم تغير الحالة الفيزيائية للجسم الخالص دائماً عند درجة حرارة ثابتة (عتبة أفقية على المبيان).',
      },
      {
        fr: 'Un mélange (eau salée) ne présente pas de palier : sa température d’ébullition augmente continuellement.',
        ar: 'لا يُظهر الخليط (الماء المالح) عتبة ثبات؛ بل تواصل درجة حرارة غليانه الارتفاع باستمرار.',
      },
      {
        fr: 'Le critère du palier de température permet d’identifier la pureté d’un liquide au laboratoire.',
        ar: 'يُعد وجود عتبة ثبات درجة الحرارة معياراً تجريبياً للتحقق من نقاوة سائل في المختبر.',
      },
    ],
    observations: [
      {
        fr: 'Entre t = 5 min et t = 12 min, le mercure du thermomètre reste immobile à 100,0 °C dans l’eau pure en pleine ébullition.',
        ar: 'بين t = 5 min و t = 12 min يبقى زئبق المحرار ثابتاً عند 100,0 °C في الماء الخالص رغم شدة الغليان.',
      },
      {
        fr: 'Dans l’eau salée, le graphique montre une pente croissante de 101,5 °C à 106,0 °C au-dessus de la ligne bleue des 100 °C.',
        ar: 'في الماء المالح يُظهر المبيان منحنى صاعداً من 101,5 °C إلى 106,0 °C فوق خط 100 °C.',
      },
    ],
    interpretations: [
      {
        fr: 'Pour l’eau pure, toute la chaleur fournie à 100 °C sert uniquement à vaporiser le liquide sans élever la température.',
        ar: 'بالنسبة للماء الخالص، تُستعمل كل الحرارة المزوَّدة عند 100 °C لتحويل السائل إلى بخار دون رفع الحرارة.',
      },
      {
        fr: 'Dans l’eau salée, l’eau s’évapore alors que le sel reste dans le bécher : la solution devient plus concentrée et bout à une température toujours plus haute.',
        ar: 'في الماء المالح يتبخر الماء ويبقى الملح في الكأس، فيزداد تركيز المحلول وترتفع درجة غليانه تدريجياً.',
      },
    ],
    toTest: [
      {
        fr: 'Choisir « Eau pure distillée » et faire glisser t de 5 à 12 min : vérifier que T reste bloquée à 100,0 °C.',
        ar: 'اختر «ماء خالص مقطر» وحرّك الزمن t من 5 إلى 12 min وتأكد أن T تبقى ثابتة عند 100,0 °C.',
      },
      {
        fr: 'Basculer vers « Eau salée » à t = 12 min et relever l’écart ΔT = +6,0 °C par rapport à l’eau pure.',
        ar: 'انتقل إلى «ماء مالح» عند t = 12 min ولاحظ الفارق ΔT = +6,0 °C مقارنة بالماء الخالص.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment reconnaît-on un corps pur sur la courbe d’ébullition T(t) ?',
          ar: 'كيف نميّز الجسم الخالص انطلاقاً من منحنى الغليان T(t)؟',
        },
        options: [
          { fr: 'Par un palier horizontal à température constante', ar: 'بوجود عتبة أفقية عند درجة حرارة ثابتة' },
          { fr: 'Par une chute brutale de température', ar: 'بانخفاض مفاجئ في درجة الحرارة' },
          { fr: 'Par une montée continue sans palier', ar: 'بارتفاع مستمر دون أي عتبة' },
          { fr: 'Par l’absence totale de bulles', ar: 'بغياب الفقاعات تماماً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Un corps pur change d’état à température constante, ce qui se traduit par un palier horizontal (100,0 °C pour l’eau pure).',
          ar: 'يتغير حال الجسم الخالص عند درجة حرارة ثابتة، وهو ما يظهر على شكل عتبة أفقية (100,0 °C للماء الخالص).',
        },
      },
      {
        question: {
          fr: 'Que fait la température de l’eau salée pendant son ébullition ?',
          ar: 'كيف تتغير درجة حرارة الماء المالح أثناء غليانه؟',
        },
        options: [
          { fr: 'Elle dépasse 100 °C et continue d’augmenter', ar: 'تتجاوز 100 °C وتستمر في الارتفاع' },
          { fr: 'Elle reste bloquée exactement à 100,0 °C', ar: 'تبقى ثابتة تماماً عند 100,0 °C' },
          { fr: 'Elle redescend vers 80 °C', ar: 'تنخفض نحو 80 °C' },
          { fr: 'Elle reste à 0 °C', ar: 'تبقى عند 0 °C' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’eau salée est un mélange : sa température d’ébullition commence au-dessus de 100 °C et continue de croître.',
          ar: 'الماء المالح خليط؛ لذا تبدأ درجة غليانه فوق 100 °C وتواصل الارتفاع.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. SHORT-CIRCUIT-SAFETY (1AC — S2)
  // ============================================================================
  'short-circuit-safety': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Identifier un court-circuit et expliquer l’augmentation brutale de l’intensité du courant.',
        ar: 'التعرف على الدارة القصيرة وتفسير الارتفاع المفاجئ لشدة التيار الكهربائي.',
      },
      {
        fr: 'Reconnaître les dangers d’un court-circuit : échauffement excessif des conducteurs, destruction du générateur et risque d’incendie.',
        ar: 'التعرف على أخطار الدارة القصيرة: سخونة الأسلاك المفرطة، إتلاف المولد وخطر اندلاع حريق.',
      },
      {
        fr: 'Comprendre le rôle protecteur du fusible (coupe-circuit) branché en série dans une installation.',
        ar: 'فهم الدور الوقائي للصهيرة المركبة على التوالي في الدارة الكهربائية.',
      },
    ],
    summary: {
      fr: 'Un court-circuit se produit lorsque les deux bornes d’un dipôle ou d’un générateur sont reliées directement par un fil conducteur de très faible résistance. Le courant emprunte presque totalement ce chemin court et son intensité devient très élevée, ce qui peut faire rougir les fils et déclencher un incendie. Pour protéger le circuit, on insère un fusible en série : son fin fil métallique fond dès que l’intensité dépasse son calibre (ici 2,5 A), ouvrant immédiatement le circuit.',
      ar: 'تحدث الدارة القصيرة عند ربط مربطي ثنائي قطب أو مولد مباشرة بسلك موصل مقاومته ضعيفة جداً، فيمر تيار ذو شدة مرتفعة للغاية قد تسخن الأسلاك وتسبب حريقاً. ولحماية الدارة نركب صهيرة على التوالي؛ إذ ينصهر سلكها الدقيق فور تجاوز شدة التيار لعيارها (2,5 A هنا)، فتُفتح الدارة وينقطع التيار فوراً.',
    },
    keyPoints: [
      {
        fr: 'En court-circuit, la lampe shuntée s’éteint car le courant passe par le fil de cuivre de résistance quasi nulle.',
        ar: 'في الدارة القصيرة ينطفئ المصباح لأن التيار يختار المرور عبر سلك النحاس ذي المقاومة الضعيفة جداً.',
      },
      {
        fr: 'Sans protection, la surintensité (I > 5 A) provoque un fort échauffement par effet Joule et un risque d’incendie.',
        ar: 'بدون وقاية تسبب الشدة المفرطة (I > 5 A) سخونة خطيرة للأسلاك واحتمال اندلاع حريق.',
      },
      {
        fr: 'Le fusible se branche toujours en série dans la branche principale et protège contre les surintensités.',
        ar: 'تُركَّب الصهيرة دائماً على التوالي في الفرع الرئيسي للوقاية من فرط الشدة.',
      },
      {
        fr: 'Un fusible fondu ouvre le circuit (I = 0 A) et doit être remplacé après avoir supprimé la cause du court-circuit.',
        ar: 'تفتح الصهيرة المنصهرة الدارة (I = 0 A) ويجب استبدالها بعد إزالة سبب الدارة القصيرة.',
      },
    ],
    observations: [
      {
        fr: 'En mode « Court-circuit sans fusible », la lampe s’éteint, l’ampèremètre grimpe au-dessus de 7 A et le fil de cuivre rougit avec des étincelles.',
        ar: 'في وضعية «دارة قصيرة بدون صهيرة» ينطفئ المصباح وترتفع قراءة الأمبيرمتر فوق 7 A ويحمر السلك مع شرر.',
      },
      {
        fr: 'En mode « Protégé par fusible », le pic de courant fait fondre le filament dans le tube en verre : l’intensité retombe instantanément à 0,00 A.',
        ar: 'في وضعية «محمية بصهيرة» ينصهر السلك داخل أنبوب الصهيرة الزجاجي فتعود الشدة فوراً إلى 0,00 A.',
      },
    ],
    interpretations: [
      {
        fr: 'Comme I = U / R_tot, réduire brutalement la résistance du circuit de 12,6 Ω à 0,8 Ω multiplie l’intensité par plus de 15.',
        ar: 'بما أن I = U / R_tot، فإن انخفاض المقاومة فجأة من 12,6 Ω إلى 0,8 Ω يضاعف الشدة أكثر من 15 مرة.',
      },
      {
        fr: 'Le fusible joue le rôle de « maillon faible contrôlé » : il fond avant que les câbles ne prennent feu.',
        ar: 'تلعب الصهيرة دور الحلقة الأضعف المراقَبة؛ فهي تنصهر قبل أن تشتعل الأسلاك.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer I en circuit normal (6 V → 0,48 A) puis en court-circuit sans fusible (6 V → 7,50 A).',
        ar: 'قارن الشدة I في الدارة العادية (6 V → 0,48 A) ثم في الدارة القصيرة بدون صهيرة (6 V → 7,50 A).',
      },
      {
        fr: 'Activer « Court-circuit protégé par fusible » et observer la coupure sur la courbe I(t).',
        ar: 'اختر «دارة قصيرة محمية بصهيرة» ولاحظ انقطاع التيار على منحنى I(t).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quel est le rôle principal d’un fusible dans un circuit électrique ?',
          ar: 'ما الدور الرئيسي للصهيرة في الدارة الكهربائية؟',
        },
        options: [
          { fr: 'Fondre et ouvrir le circuit en cas de surintensité', ar: 'الانصهار وفتح الدارة عند ارتفاع شدة التيار' },
          { fr: 'Augmenter la tension du générateur', ar: 'رفع توتر المولد الكهربائي' },
          { fr: 'Faire briller la lampe plus fort', ar: 'جعل المصباح يضيء بقوة أكبر' },
          { fr: 'Mesurer la résistance du fil', ar: 'قياس مقاومة السلك' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le fusible protège le circuit et le générateur en fondant dès que le courant dépasse son calibre nominal.',
          ar: 'تحمي الصهيرة الدارة والمولد بانصهار سلكها فور تجاوز التيار لعيارها.',
        },
      },
      {
        question: {
          fr: 'Que devient l’intensité du courant lors d’un court-circuit non protégé ?',
          ar: 'كيف تصبح شدة التيار عند حدوث دارة قصيرة بدون حماية؟',
        },
        options: [
          { fr: 'Elle augmente très fortement (risque d’incendie)', ar: 'ترتفع بشكل كبير جداً (خطر حريق)' },
          { fr: 'Elle devient exactement nulle', ar: 'تصبح منعدمة تماماً' },
          { fr: 'Elle reste identique au circuit normal', ar: 'تبقى مطابقة للدارة العادية' },
          { fr: 'Elle diminue de moitié', ar: 'تنقص إلى النصف' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La résistance chute presque à zéro, donc l’intensité augmente brutalement et fait chauffer les fils.',
          ar: 'تنخفض المقاومة كثيراً فترتفع شدة التيار فجأة مما يسخن الأسلاك بشدة.',
        },
      },
    ],
  },

  // ============================================================================
  // 4. SOUND-DECIBEL-NOISE (2AP — S2)
  // ============================================================================
  'sound-decibel-noise': {
    officialFile: 'docs/curriculum/primaire/2ap.md',
    stream: '2AP (Commun)',
    objectives: [
      {
        fr: 'Distinguer un son faible (bibliothèque), modéré (classe) et très fort ou gênant (marteau-piqueur).',
        ar: 'التمييز بين الصوت الخافت (المكتبة) والمعتدل (القسم) والقوي المزعج (المطرقة الثاقبة).',
      },
      {
        fr: 'Comprendre que l’intensité sonore diminue lorsqu’on s’éloigne de la source.',
        ar: 'فهم أن شدة الصوت تنقص كلما ابتعدنا عن المصدر الصوتي.',
      },
      {
        fr: 'Reconnaître le seuil de danger auditif (85 dB) et adopter les bons réflexes pour protéger ses oreilles.',
        ar: 'التعرف على عتبة الخطر السمعي (85 dB) وتبني السلوكيات الصحيحة لحماية الأذنين.',
      },
    ],
    summary: {
      fr: 'L’intensité d’un son se mesure en décibels (dB) à l’aide d’un sonomètre. Un son doux dans une bibliothèque reste autour de 35 dB, tandis qu’un marteau-piqueur atteint 105 dB à 1 m. Plus on s’éloigne de la source sonore, plus le niveau diminue selon L(d) = L₀ − 20 log₁₀(d). À partir de 85 dB, le bruit devient dangereux pour l’oreille : il faut s’éloigner ou porter une protection auditive.',
      ar: 'تُقاس شدة الصوت بوحدة الديسيبل (dB) بواسطة مقياس الصوت. فالصوت في المكتبة يكون خافتاً نحو 35 dB، بينما تصل المطرقة الثاقبة إلى 105 dB على بعد 1 m. وكلما ابتعدنا عن المصدر نقص مستوى الصوت وفق العلاقة L(d) = L₀ − 20 log₁₀(d). وابتداءً من 85 dB يصبح الضجيج خطيراً على الأذن، لذا يجب الابتعاد أو وضع واقيات الأذنين.',
    },
    keyPoints: [
      {
        fr: 'Le niveau sonore s’exprime en décibels (dB) et se mesure avec un sonomètre.',
        ar: 'يُعبَّر عن مستوى شدة الصوت بالديسيبل (dB) ويُقاس بمقياس الصوت.',
      },
      {
        fr: 'Quand la distance double (ex. de 1 m à 2 m), le niveau sonore diminue d’environ 6 dB.',
        ar: 'عندما تتضاعف المسافة (مثلاً من 1 m إلى 2 m) ينخفض مستوى الصوت بنحو 6 dB.',
      },
      {
        fr: 'En dessous de 50 dB le son est calme ; entre 70 et 84 dB il est fatigant ; à partir de 85 dB il y a danger auditif.',
        ar: 'تحت 50 dB يكون الصوت هادئاً؛ وبين 70 و84 dB يكون متعباً؛ ومن 85 dB فما فوق يشكل خطراً على السمع.',
      },
      {
        fr: 'S’éloigner de la source ou porter un casque antibruit protège durablement nos oreilles.',
        ar: 'الابتعاد عن مصدر الضجيج أو استعمال واقيات الأذنين يحمي حاسة السمع.',
      },
    ],
    observations: [
      {
        fr: 'Sur le banc gradué 3D, en reculant le sonomètre de 1 m à 10 m devant le marteau-piqueur, l’écran passe du rouge (105 dB) au vert/orange sûr (85 dB).',
        ar: 'على المسار المدرّج ثلاثي الأبعاد، عند إبعاد مقياس الصوت من 1 m إلى 10 m أمام المطرقة الثاقبة ينتقل المؤشر من الأحمر (105 dB) إلى المنطقة الآمنة (85 dB).',
      },
      {
        fr: 'Les anneaux sonores s’élargissent et s’atténuent à mesure qu’ils s’éloignent de la source.',
        ar: 'تتسع الحلقات الصوتية وتخفت كلما ابتعدت عن المصدر.',
      },
    ],
    interpretations: [
      {
        fr: 'L’énergie sonore se répartit sur une surface de plus en plus grande avec la distance, donc chaque mètre carré reçoit moins d’énergie.',
        ar: 'تتوزع الطاقة الصوتية على مساحة أكبر كلما ازدادت المسافة، فيصل إلى الأذن صوت أضعف.',
      },
      {
        fr: 'Une exposition prolongée à un bruit supérieur à 85 dB peut endommager de façon irréversible les cellules sensibles de l’oreille interne.',
        ar: 'قد يؤدي التعرض المطوّل لضجيج يفوق 85 dB إلى إتلاف الخلايا الحساسة في الأذن الداخلية.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionner « Marteau-piqueur (105 dB) » à d = 1 m puis reculer jusqu’à d = 12 m pour observer la baisse de 21,6 dB.',
        ar: 'اختر «مطرقة ثاقبة (105 dB)» عند d = 1 m ثم تراجع إلى d = 12 m ولاحظ انخفاض الشدة بـ 21,6 dB.',
      },
      {
        fr: 'Comparer la bibliothèque (35 dB) et le trafic urbain (78 dB) à la même distance d = 4 m.',
        ar: 'قارن بين المكتبة (35 dB) وحركة المرور (78 dB) على نفس المسافة d = 4 m.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'À partir de quel niveau sonore (en dB) le bruit devient-il dangereux pour l’oreille ?',
          ar: 'ابتداءً من أي مستوى صوتي (بـ dB) يصبح الضجيج خطيراً على الأذن؟',
        },
        options: [
          { fr: '85 dB', ar: '85 dB' },
          { fr: '25 dB', ar: '25 dB' },
          { fr: '45 dB', ar: '45 dB' },
          { fr: '60 dB', ar: '60 dB' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le seuil de danger auditif est fixé à 85 dB : au-delà, il faut s’éloigner ou se protéger les oreilles.',
          ar: 'تُحدَّد عتبة الخطر السمعي في 85 dB؛ وفوقها يجب الابتعاد أو حماية الأذنين.',
        },
      },
      {
        question: {
          fr: 'Que se passe-t-il pour l’intensité d’un son quand on s’éloigne de sa source ?',
          ar: 'ماذا يحدث لشدة الصوت عندما نبتعد عن مصدره؟',
        },
        options: [
          { fr: 'Elle diminue progressivement', ar: 'تنقص تدريجياً' },
          { fr: 'Elle augmente fortement', ar: 'تزداد بشدة' },
          { fr: 'Elle reste toujours identique', ar: 'تبقى دائماً ثابتة' },
          { fr: 'Elle double à chaque mètre', ar: 'تتضاعف عند كل متر' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Plus la distance d augmente, plus l’onde sonore s’atténue et le niveau en dB diminue.',
          ar: 'كلما زادت المسافة d ضعفت الموجة الصوتية وانخفض مستواها بالديسيبل.',
        },
      },
    ],
  },
};

export const WAVE7_A_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. WATER-CYCLE-ENVIRONMENT — Enneiger les sommets de l'Atlas
  // ============================================================================
  'water-cycle-environment': {
    title: {
      fr: 'Alimenter les sommets du Haut Atlas en neige abondante',
      ar: 'تغذية قمم الأطلس الكبير بتساقطات ثلجية وفيرة',
    },
    context: {
      fr: 'Par faible ensoleillement (300 W/m²) et air doux en altitude (+12 °C), l’évaporation est faible (3,3 mm/j) et il ne tombe qu’une fine pluie.',
      ar: 'مع إشعاع شمسي ضعيف (300 W/m²) وحرارة مرتفعة في العلو (+12 °C)، يكون التبخر ضعيفاً (3,3 mm/j) ولا تسقط إلا أمطار خفيفة.',
    },
    challenge: {
      fr: 'Règle la puissance solaire pour obtenir une forte évaporation (E ≥ 8,0 mm/j) ET abaisse la température en altitude à T_alt ≤ 0 °C pour déclencher la neige !',
      ar: 'ارفع القدرة الشمسية لبلوغ تبخر قوي (E ≥ 8,0 mm/j) واخفض حرارة العلو إلى T_alt ≤ 0 °C لإنتاج تساقطات ثلجية!',
    },
    presetParams: { solarPower: 300, altitudeTemp: 12 },
    checkGoal: (params) => {
      const solarPower = Math.max(200, Math.min(1000, params.solarPower ?? 300));
      const altitudeTemp = Math.max(-15, Math.min(15, params.altitudeTemp ?? 12));
      const evap = 0.011 * solarPower;
      if (evap >= 8.0 && altitudeTemp <= 0) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Évaporation E = ${evap.toFixed(1)} mm/j (≥ 8,0) et T_alt = ${altitudeTemp.toFixed(0)} °C : la neige recouvre les sommets de l’Atlas !`,
            ar: `رائع! التبخر E = ${evap.toFixed(1)} mm/j (≥ 8,0) والحرارة ${altitudeTemp.toFixed(0)} °C: الثلوج تغطي قمم الأطلس!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : E = ${evap.toFixed(1)} mm/j (objectif ≥ 8,0 mm/j) et T_alt = ${altitudeTemp.toFixed(0)} °C (objectif ≤ 0 °C pour la neige).`,
          ar: `الحالي: E = ${evap.toFixed(1)} mm/j (الهدف ≥ 8,0 mm/j) وحرارة العلو ${altitudeTemp.toFixed(0)} °C (الهدف ≤ 0 °C لتساقط الثلج).`,
        },
      };
    },
  },

  // ============================================================================
  // 2. PURE-SUBSTANCE-BOILING — Contrôle qualité d'une eau distillée
  // ============================================================================
  'pure-substance-boiling': {
    title: {
      fr: 'Prouver la pureté d’un échantillon d’eau par son palier à 100,0 °C',
      ar: 'إثبات نقاوة عينة ماء عبر عتبة الغليان عند 100,0 °C',
    },
    context: {
      fr: 'Tu chauffes actuellement de l’eau salée depuis seulement 2 minutes (52,6 °C) : impossible encore de valider le critère du corps pur.',
      ar: 'تسخن حالياً ماءً مالحاً منذ دقيقتين فقط (52,6 °C)، ولا يمكن بعد التحقق من معيار الجسم الخالص.',
    },
    challenge: {
      fr: 'Sélectionne l’eau pure distillée et chauffe jusqu’à t ≥ 8,0 min pour démontrer le palier horizontal exactement à 100,0 °C.',
      ar: 'اختر الماء الخالص المقطر وسخّنه حتى t ≥ 8,0 min لإثبات ثبات درجة الحرارة عند 100,0 °C.',
    },
    presetParams: { sampleType: 1, heatTime: 2 },
    checkGoal: (params) => {
      const sampleIdx = Math.round(params.sampleType ?? 1) === 1 ? 1 : 0;
      const t = Math.max(0, Math.min(12, params.heatTime ?? 2));
      if (sampleIdx === 0 && t >= 8.0) {
        return {
          passed: true,
          message: {
            fr: `Validation réussie ! À t = ${t.toFixed(1)} min, l’eau pure distillée reste exactement à 100,0 °C (palier de corps pur confirmé).`,
            ar: `تحقق ناجح! عند t = ${t.toFixed(1)} min يبقى الماء المقطر ثابتاً تماماً عند 100,0 °C (تأكيد الجسم الخالص).`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Échantillon : ${sampleIdx === 0 ? 'Eau pure' : 'Eau salée'}, t = ${t.toFixed(1)} min. Sélectionne l’eau pure distillée et pousse t ≥ 8,0 min !`,
          ar: `العينة: ${sampleIdx === 0 ? 'ماء خالص' : 'ماء مالح'}، الزمن t = ${t.toFixed(1)} min. اختر الماء الخالص وارفع الزمن إلى t ≥ 8,0 min!`,
        },
      };
    },
  },

  // ============================================================================
  // 3. SHORT-CIRCUIT-SAFETY — Stopper un risque d'incendie par fusible
  // ============================================================================
  'short-circuit-safety': {
    title: {
      fr: 'Sécuriser un circuit en court-circuit grâce au fusible',
      ar: 'تأمين دارة في حالة دارة قصيرة باستعمال الصهيرة',
    },
    context: {
      fr: 'Alerte ! Un fil de court-circuit relie les bornes sous 9 V sans aucune protection : le courant atteint 11,25 A et le fil risque de prendre feu !',
      ar: 'تنبيه! سلك دارة قصيرة يربط المربطين تحت 9 V دون حماية: تبلغ الشدة 11,25 A والسلك مهدد بالاشتعال!',
    },
    challenge: {
      fr: 'Active le mode « Court-circuit protégé par fusible » (sous U ≥ 6 V) pour que le fusible fonde et coupe le courant à 0,00 A !',
      ar: 'فعّل وضعية «دارة قصيرة محمية بصهيرة» (تحت U ≥ 6 V) لتنصهر الصهيرة وتقطع التيار إلى 0,00 A!',
    },
    presetParams: { circuitState: 1, voltage: 9 },
    checkGoal: (params) => {
      const state = Math.round(params.circuitState ?? 1);
      const u = Math.max(4.5, Math.min(12, params.voltage ?? 9));
      if (state === 2 && u >= 6) {
        return {
          passed: true,
          message: {
            fr: `Incendie évité ! Sous ${u.toFixed(1)} V, le fusible 2,5 A a fondu instantanément et ramené le courant à 0,00 A.`,
            ar: `تم تفادي الحريق! تحت ${u.toFixed(1)} V انصهرت الصهيرة 2,5 A فوراً وأعادت التيار إلى 0,00 A.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr:
            state === 1
              ? 'Danger toujours actif ! Insère la protection par fusible (option 3) pour couper la surintensité.'
              : 'Choisis « Court-circuit protégé par fusible » avec U ≥ 6 V pour observer la coupure automatique !',
          ar:
            state === 1
              ? 'الخطر لا يزال قائماً! فعّل الحماية بالصهيرة (الخيار الثالث) لقطع فرط الشدة.'
              : 'اختر «دارة قصيرة محمية بصهيرة» مع U ≥ 6 V لملاحظة القطع الآلي للتيار!',
        },
      };
    },
  },

  // ============================================================================
  // 4. SOUND-DECIBEL-NOISE — S'éloigner d'un chantier bruyant
  // ============================================================================
  'sound-decibel-noise': {
    title: {
      fr: 'Protéger ses oreilles face à un marteau-piqueur (≤ 85 dB)',
      ar: 'حماية الأذنين أمام مطرقة ثاقبة (≤ 85 dB)',
    },
    context: {
      fr: 'À 1,5 m d’un marteau-piqueur (105 dB), le sonomètre affiche 101,5 dB : c’est bien au-dessus du seuil de danger auditif de 85 dB !',
      ar: 'على بعد 1,5 m من مطرقة ثاقبة (105 dB)، يشير مقياس الصوت إلى 101,5 dB وهو مستوى يفوق بكثير عتبة الخطر 85 dB!',
    },
    challenge: {
      fr: 'Garde la source « Marteau-piqueur (105 dB) » et augmente la distance d pour ramener le niveau sonore à L ≤ 85,0 dB.',
      ar: 'أبقِ مصدر «المطرقة الثاقبة (105 dB)» وزِد المسافة d لينخفض مستوى الصوت إلى L ≤ 85,0 dB.',
    },
    presetParams: { source: 3, distance: 1.5 },
    checkGoal: (params) => {
      const source = Math.round(params.source ?? 3);
      const d = Math.max(1, Math.min(20, params.distance ?? 1.5));
      const l0 = [35, 55, 78, 105][Math.max(0, Math.min(3, source))];
      const level = Math.max(20, l0 - 20 * Math.log10(d));
      if (source === 3 && level <= 85.05) {
        return {
          passed: true,
          message: {
            fr: `Oreilles protégées ! À d = ${d.toFixed(1)} m du marteau-piqueur, le niveau tombe à ${level.toFixed(1)} dB (≤ 85 dB).`,
            ar: `الأذنان في أمان! على بعد ${d.toFixed(1)} m من المطرقة الثاقبة انخفض الصوت إلى ${level.toFixed(1)} dB (≤ 85 dB).`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr:
            source !== 3
              ? 'Garde la source « Marteau-piqueur (105 dB) » et éloigne-toi jusqu’à passer sous 85 dB !'
              : `Niveau actuel : ${level.toFixed(1)} dB (> 85 dB). Recule encore le sonomètre (indice : d ≥ 10 m) !`,
          ar:
            source !== 3
              ? 'أبقِ مصدر «المطرقة الثاقبة (105 dB)» وابتعد حتى ينخفض المستوى تحت 85 dB!'
              : `المستوى الحالي: ${level.toFixed(1)} dB (> 85 dB). أبعِد مقياس الصوت أكثر (تلميح: d ≥ 10 m)!`,
        },
      };
    },
  },
};
