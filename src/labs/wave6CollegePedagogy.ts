import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE6_COLLEGE_COURSE_SHEETS: Record<string, CourseSheet> = {
  'balance-mass-measurement': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Collège — S1)',
    objectives: [
      {
        fr: 'Comprendre que la masse caractérise la quantité de matière d’un corps et s’exprime en kilogrammes (kg) dans le SI.',
        ar: 'فهم أن الكتلة تميز كمية المادة التي يحتوي عليها الجسم ووحدتها العالمية هي الكيلوغرام (kg).',
      },
      {
        fr: 'Mesurer la masse d’un liquide par la méthode de la double pesée : m = m₂ − m₁.',
        ar: 'قياس كتلة سائل بطريقة الوزن المزدوج: m = m₂ − m₁.',
      },
      {
        fr: 'Utiliser correctement la touche TARE d’une balance électronique pour lire directement la masse du liquide.',
        ar: 'استعمال زر TARE في الميزان الإلكتروني بشكل صحيح لقراءة كتلة السائل مباشرة.',
      },
    ],
    summary: {
      fr: 'On ne peut pas poser un liquide directement sur le plateau d’une balance : il faut un récipient (bécher). Sans tare, on mesure d’abord la masse m₁ du bécher vide, puis la masse totale m₂ (bécher + liquide), et on calcule m = m₂ − m₁. Avec la touche TARE, la balance remet l’affichage à 0,0 g lorsque le bécher vide est posé, permettant une lecture directe de la masse nette.',
      ar: 'لا يمكن وضع سائل مباشرة على كفة الميزان بل نحتاج إلى إناء (كأس). بدون طار، نقيس كتلة الكأس الفارغ m₁ ثم الكتلة الإجمالية m₂ ونحسب m = m₂ − m₁. أما بزر TARE فيعود الميزان إلى 0,0 g بعد وضع الكأس الفارغ لنقرأ كتلة السائل مباشرة.',
    },
    keyPoints: [
      {
        fr: 'Formule de double pesée : m_liquide = m₂ − m₁.',
        ar: 'علاقة الوزن المزدوج: m_liquide = m₂ − m₁.',
      },
      {
        fr: 'Touche TARE : annule la masse du récipient vide et affiche 0,0 g avant de verser le liquide.',
        ar: 'زر TARE: يلغي كتلة الإناء الفارغ ويعرض 0,0 g قبل صب السائل.',
      },
      {
        fr: 'Conversions usuelles : 1 kg = 1000 g ; 1 g = 1000 mg ; 1 L d’eau pure a une masse de 1 kg (100 mL ↔ 100 g).',
        ar: 'التحويلات الاعتيادية: 1 kg = 1000 g و 1 g = 1000 mg، وكتلة 1 L من الماء الخالص هي 1 kg.',
      },
    ],
    observations: [
      {
        fr: 'En activant TARE, l’affichage diminue exactement de la valeur m₁ du bécher vide.',
        ar: 'عند تفعيل زر TARE، تنقص القيمة المعروضة بالضبط بمقدار كتلة الكأس الفارغ m₁.',
      },
      {
        fr: 'Sur le graphe m(V), la droite avec TARE passe par l’origine (0 ; 0) alors que m₂(V) est décalée verticalement de +m₁.',
        ar: 'على المبيان m(V)، يمر المستقيم مع TARE من الأصل (0 ; 0) بينما يكون m₂(V) مزاحاً نحو الأعلى بمقدار +m₁.',
      },
    ],
    interpretations: [
      {
        fr: 'La masse d’eau est proportionnelle à son volume (m = ρ · V avec ρ = 1,0 g/mL), indépendamment de la masse du récipient.',
        ar: 'كتلة الماء متناسبة طردياً مع حجمه (m = ρ · V حيث ρ = 1,0 g/mL) ولا تتعلق بكتلة الإناء.',
      },
      {
        fr: 'La touche TARE réalise automatiquement la soustraction électronique m₂ − m₁.',
        ar: 'يقوم زر TARE إلكترونياً بعملية الطرح m₂ − m₁ بشكل تلقائي.',
      },
    ],
    toTest: [
      {
        fr: 'Verse 120 mL d’eau avec un bécher de 80 g sans tare, puis active TARE pour comparer 200,0 g et 120,0 g.',
        ar: 'صب 120 mL من الماء في كأس كتلته 80 g بدون طار، ثم فعّل TARE وقارن بين 200,0 g و 120,0 g.',
      },
      {
        fr: 'Change la masse du bécher m₁ lorsque TARE est activée : vérifie que l’affichage reste égal à m_eau.',
        ar: 'غيّر كتلة الكأس m₁ أثناء تفعيل TARE وتحقق أن الشاشة تبقى ثابتة على m_eau.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un bécher vide a une masse m₁ = 65 g. Rempli d’eau, la balance indique m₂ = 215 g. Quelle est la masse de l’eau seule ?',
          ar: 'كتلة كأس فارغ هي m₁ = 65 g، وبعد ملئه بالماء يشير الميزان إلى m₂ = 215 g. ما كتلة الماء وحده؟',
        },
        options: [
          { fr: '280 g', ar: '280 g' },
          { fr: '150 g', ar: '150 g' },
          { fr: '65 g', ar: '65 g' },
          { fr: '215 g', ar: '215 g' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Par double pesée : m_eau = m₂ − m₁ = 215 − 65 = 150 g.',
          ar: 'حسب طريقة الوزن المزدوج: m_eau = m₂ − m₁ = 215 − 65 = 150 g.',
        },
      },
      {
        question: {
          fr: 'À quoi sert la touche TARE sur une balance électronique ?',
          ar: 'ما هو دور زر TARE على الميزان الإلكتروني؟',
        },
        options: [
          { fr: 'Changer l’unité de grammes en litres', ar: 'تحويل الوحدة من الغرام إلى اللتر' },
          { fr: 'Remettre l’affichage à zéro avec le récipient vide posé sur le plateau', ar: 'إرجاع الشاشة إلى الصفر مع وجود الإناء الفارغ فوق الكفة' },
          { fr: 'Doubler la précision de la balance', ar: 'مضاعفة دقة الميزان' },
          { fr: 'Mesurer la température du liquide', ar: 'قياس درجة حرارة السائل' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La touche TARE annule la masse du récipient vide afin de lire directement la masse nette du contenu versé.',
          ar: 'يلغي زر TARE كتلة الإناء الفارغ لتمكين القراءة المباشرة للكتلة الصافية للمحتوى.',
        },
      },
    ],
  },

  'voltage-voltmeter': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Collège — S2)',
    objectives: [
      {
        fr: 'Définir la tension électrique U et connaître son unité internationale : le Volt (V).',
        ar: 'تعريف التوتر الكهربائي U ومعرفة وحدته العالمية: الفولط (V).',
      },
      {
        fr: 'Savoir brancher un voltmètre en dérivation aux bornes d’un dipôle en respectant la polarité (V vers +, COM vers −).',
        ar: 'إتقان تركيب الفولطمتر على التوازي بين مربطي ثنائي القطب مع احترام القطبية (V نحو + و COM نحو −).',
      },
      {
        fr: 'Interpréter une tension nulle aux bornes d’une lampe lorsque l’interrupteur est ouvert et une valeur négative lors d’un branchement inversé.',
        ar: 'تفسير انعدام التوتر بين مربطي مصباح عند فتح القاطع وظهور إشارة سالبة عند عكس المربطين.',
      },
    ],
    summary: {
      fr: 'La tension électrique U existe entre deux points d’un circuit et se mesure en Volts (V) à l’aide d’un voltmètre branché en dérivation. En reliant la borne V du côté positif (+) de la pile et la borne COM du côté négatif (−), la lecture est positive. Dans un circuit simple fermé, U_lampe = U_pile ; si l’interrupteur est ouvert, U_lampe = 0 V.',
      ar: 'يُقاس التوتر الكهربائي U بالفولط (V) بواسطة الفولطمتر المركب دائماً على التوازي بين مربطي ثنائي القطب. عند ربط المربط V بجهة القطب الموجب (+) والمربط COM بجهة القطب السالب (−) تكون القراءة موجبة. في دارة بسيطة مغلقة يكون U_lampe = U_pile، وعند فتح القاطع يصبح U_lampe = 0 V.',
    },
    keyPoints: [
      {
        fr: 'Branchement obligatoire : le voltmètre se branche toujours en dérivation (parallèle).',
        ar: 'التركيب الإجباري: يُركّب الفولطمتر دائماً على التوازي.',
      },
      {
        fr: 'Polarité correcte : borne V reliée au côté (+) et borne COM reliée au côté (−) → affichage positif.',
        ar: 'القطبية الصحيحة: المربط V مع جهة (+) والمربط COM مع جهة (−) ← قراءة موجبة.',
      },
      {
        fr: 'Interrupteur ouvert : U_lampe = 0 V (mais U_pile ≠ 0 V et U_interrupteur = U_pile).',
        ar: 'قاطع مفتوح: U_lampe = 0 V (بينما يبقى توتر العمود غير منعدم).',
      },
    ],
    observations: [
      {
        fr: 'Quand l’interrupteur est fermé, l’éclat de la lampe croît avec la tension U_pile et le voltmètre affiche exactement U_pile.',
        ar: 'عند غلق القاطع تزداد إضاءة المصباح بارتفاع U_pile ويعرض الفولطمتر قيمة U_pile نفسها.',
      },
      {
        fr: 'En inversant les cordons V et COM, le signe « − » apparaît devant la valeur sur l’afficheur numérique.',
        ar: 'عند عكس السلكين V و COM تظهر الإشارة السالبة «−» أمام القيمة على الشاشة الرقمية.',
      },
    ],
    interpretations: [
      {
        fr: 'La tension représente la différence d’état électrique entre deux bornes : inverser les deux bornes change le signe de la différence (U_BA = −U_AB).',
        ar: 'يمثل التوتر فرق الحالة الكهربائية بين نقطتين، لذا فإن عكس المربطين يعكس إشارة القيمة المقاسة (U_BA = −U_AB).',
      },
      {
        fr: 'Si le circuit est ouvert, la lampe n’est plus alimentée et ses deux bornes sont au même potentiel : U_lampe = 0 V.',
        ar: 'عند فتح الدارة لا يتغذى المصباح ويصبح مربطاه بنفس الجهد الكهربائي، لذا U_lampe = 0 V.',
      },
    ],
    toTest: [
      {
        fr: 'Ouvre puis referme l’interrupteur pour observer le passage de 0,00 V à U_pile et l’allumage de la lampe.',
        ar: 'افتح القاطع ثم أغلقه لملاحظة انتقال التوتر من 0,00 V إلى U_pile وإضاءة المصباح.',
      },
      {
        fr: 'Inverse la polarité (COM → +) à 9 V et observe le signe négatif sur l’écran LCD 3D.',
        ar: 'اعكس القطبية (COM → +) عند 9 V ولاحظ ظهور الإشارة السالبة على شاشة الفولطمتر 3D.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment doit-on brancher un voltmètre pour mesurer la tension aux bornes d’une lampe ?',
          ar: 'كيف يجب تركيب الفولطمتر لقياس التوتر بين مربطي مصباح؟',
        },
        options: [
          { fr: 'En série avec la lampe', ar: 'على التوالي مع المصباح' },
          { fr: 'En dérivation aux bornes de la lampe', ar: 'على التوازي بين مربطي المصباح' },
          { fr: 'À la place de la pile', ar: 'مكان العمود الكهربائي' },
          { fr: 'Uniquement quand le circuit est ouvert', ar: 'فقط عندما تكون الدارة مفتوحة' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Un voltmètre mesure une différence de potentiel entre deux points : il se branche toujours en dérivation.',
          ar: 'يقيس الفولطمتر فرق الجهد بين نقطتين، لذلك يُركّب دائماً على التوازي.',
        },
      },
      {
        question: {
          fr: 'Un voltmètre numérique branché aux bornes d’une pile de 4,5 V affiche « −4,50 V ». Quelle en est la cause ?',
          ar: 'يعرض فولطمتر رقمي مركب بين مربطي عمود 4,5 V القيمة «−4,50 V». ما سبب ذلك؟',
        },
        options: [
          { fr: 'La pile est déchargée', ar: 'العمود فارغ تماماً' },
          { fr: 'Les bornes V et COM ont été inversées', ar: 'تم عكس المربطين V و COM' },
          { fr: 'L’interrupteur est ouvert', ar: 'قاطع التيار مفتوح' },
          { fr: 'La lampe est grillée', ar: 'المصباح متلف' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Un signe négatif sur un voltmètre numérique indique que la borne COM est reliée au côté (+) et la borne V au côté (−).',
          ar: 'تدل الإشارة السالبة على أن المربط COM موصول بالقطب (+) والمربط V بالقطب (−).',
        },
      },
    ],
  },

  'pinhole-camera-obscura': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (Collège — S2)',
    objectives: [
      {
        fr: 'Expliquer la formation de l’image dans une chambre noire grâce au principe de propagation rectiligne de la lumière.',
        ar: 'تفسير تكوّن الصورة في العلبة المظلمة اعتماداً على مبدأ الانتشار المستقيمي للضوء.',
      },
      {
        fr: 'Identifier les caractéristiques de l’image obtenue sur l’écran translucide : réelle et renversée.',
        ar: 'تحديد مميزات الصورة المتكونة على الشاشة نصف الشفافة: حقيقية ومقلوبة.',
      },
      {
        fr: 'Calculer la taille de l’image A’B’ à l’aide du théorème de Thalès : A’B’ = AB · (d’ / d).',
        ar: 'حساب طول الصورة A’B’ بتطبيق مبرهنة طاليس: A’B’ = AB · (d’ / d).',
      },
    ],
    summary: {
      fr: 'La chambre noire (sténopé) est une boîte opaque percée d’un petit trou O sur sa face avant et munie d’un écran translucide à une distance d’. Par propagation rectiligne, les rayons lumineux issus du sommet B et du pied A de l’objet se croisent en O : l’image A’B’ formée sur l’écran est toujours renversée et sa taille vaut A’B’ = AB · (d’ / d).',
      ar: 'العلبة المظلمة عبارة عن صندوق معتم به ثقب صغير O في وجهه الأمامي وشاشة نصف شفافة على مسافة d’. بفضل الانتشار المستقيمي للضوء، تتقاطع الأشعة الصادرة من A و B عند الثقب O فتتكوّن صورة مقلوبة A’B’ طولها A’B’ = AB · (d’ / d).',
    },
    keyPoints: [
      {
        fr: 'L’image donnée par une chambre noire est toujours renversée (haut ↔ bas et gauche ↔ droite).',
        ar: 'الصورة المحصل عليها بواسطة العلبة المظلمة تكون دائماً مقلوبة.',
      },
      {
        fr: 'Loi de Thalès : A’B’ / AB = d’ / d ⇒ A’B’ augmente quand on rapproche l’objet (d diminue) ou quand on allonge la boîte (d’ augmente).',
        ar: 'مبرهنة طاليس: A’B’ / AB = d’ / d ← يكبر طول الصورة كلما اقترب الشيء (نقصت d) أو زاد عمق العلبة d’.',
      },
      {
        fr: 'Si le trou O est agrandi, l’image devient plus lumineuse mais floue.',
        ar: 'إذا كبر قطر الثقب O تصبح الصورة أكثر إضاءة ولكن أقل وضوحاً (ضبابية).',
      },
    ],
    observations: [
      {
        fr: 'Les deux rayons extrêmes (issu de B en or et issu de A en cyan) se croisent exactement au sténopé O.',
        ar: 'يتقاطع الشعاعان الحديان (الذهبي من B والأزرق من A) بدقة عند الثقب O.',
      },
      {
        fr: 'Lorsque d = d’, la taille de l’image renversée est exactement égale à celle de l’objet (|γ| = 1).',
        ar: 'عندما تتساوى المسافتان d = d’ يكون طول الصورة المقلوبة مساوياً تماماً لطول الشيء (|γ| = 1).',
      },
    ],
    interpretations: [
      {
        fr: 'Le croisement rectiligne des rayons au niveau du sténopé prouve directement que la lumière se propage en ligne droite dans l’air homogène.',
        ar: 'تقاطع الأشعة المستقيمة عند الثقب دليل مباشر على أن الضوء ينتشر في خطوط مستقيمة داخل الهواء المتجانس.',
      },
      {
        fr: 'Les triangles OAB et OA’B’ sont semblables, ce qui explique la relation inversement proportionnelle |A’B’| ∝ 1/d.',
        ar: 'المثلثان OAB و OA’B’ متشابهان، وهو ما يفسر تناسب طول الصورة عكسياً مع المسافة d.',
      },
    ],
    toTest: [
      {
        fr: 'Divise la distance d par 2 (de 80 cm à 40 cm) : vérifie que la hauteur |A’B’| est multipliée par 2.',
        ar: 'قسّم المسافة d على 2 (من 80 cm إلى 40 cm) وتحقق أن طول الصورة |A’B’| يتضاعف مرتين.',
      },
      {
        fr: 'Double la profondeur d’ de la chambre noire (de 15 cm à 30 cm) et observe l’agrandissement sur l’écran.',
        ar: 'ضاعف عمق العلبة d’ (من 15 cm إلى 30 cm) ولاحظ كبر الصورة المقلوبة على الشاشة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un objet lumineux de hauteur AB = 12 cm est placé à d = 60 cm d’une chambre noire de profondeur d’ = 20 cm. Quelle est la taille de son image A’B’ ?',
          ar: 'يوضع شيء مضيء طوله AB = 12 cm على مسافة d = 60 cm من علبة مظلمة عمقها d’ = 20 cm. ما طول صورته A’B’؟',
        },
        options: [
          { fr: '36 cm', ar: '36 cm' },
          { fr: '4 cm', ar: '4 cm' },
          { fr: '6 cm', ar: '6 cm' },
          { fr: '12 cm', ar: '12 cm' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Par Thalès : A’B’ = AB × (d’ / d) = 12 × (20 / 60) = 4 cm.',
          ar: 'حسب مبرهنة طاليس: A’B’ = AB × (d’ / d) = 12 × (20 / 60) = 4 cm.',
        },
      },
      {
        question: {
          fr: 'Que devient la taille de l’image si l’on rapproche l’objet lumineux du sténopé ?',
          ar: 'كيف يتغير طول الصورة عند تقريب الشيء المضيء من ثقب العلبة المظلمة؟',
        },
        options: [
          { fr: 'Elle diminue', ar: 'ينقص طولها' },
          { fr: 'Elle reste constante', ar: 'يبقى ثابتاً' },
          { fr: 'Elle augmente', ar: 'يكبر طولها' },
          { fr: 'Elle devient droite', ar: 'تصبح معتدلة' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Comme A’B’ = AB · d’ / d, diminuer d fait augmenter la taille de l’image (qui reste renversée).',
          ar: 'بما أن A’B’ = AB · d’ / d، فإن نقصان d يؤدي إلى ازدياد طول الصورة (مع بقائها مقلوبة).',
        },
      },
    ],
  },

  'iron-rust-oxidation': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Collège — S1)',
    objectives: [
      {
        fr: 'Identifier expérimentalement les deux facteurs indispensables à la formation de la rouille : l’eau et le dioxygène (O₂).',
        ar: 'تحديد العاملين الأساسيين لتكوّن الصدأ تجريبياً: الماء وثنائي الأوكسجين (O₂).',
      },
      {
        fr: 'Écrire l’équation bilan de l’oxydation du fer à l’air humide : 4 Fe + 3 O₂ → 2 Fe₂O₃.',
        ar: 'كتابة المعادلة الحصيلة لتأكسد الحديد في الهواء الرطب: 4 Fe + 3 O₂ → 2 Fe₂O₃.',
      },
      {
        fr: 'Connaître le rôle accélérateur du sel (milieu marin) et les méthodes de protection du fer contre la corrosion.',
        ar: 'معرفة دور الملح في تسريع التآكل وطرق حماية الحديد من الصدأ (الطلاء، الغلفنة، الفولاذ المقاوم للصدأ).',
      },
    ],
    summary: {
      fr: 'La rouille est une couche poreuse rouge-brun constituée principalement d’oxyde de fer III (Fe₂O₃) qui se forme lentement lorsque le fer est exposé simultanément à l’eau et au dioxygène de l’air. Comme elle est poreuse, la corrosion progresse en profondeur jusqu’à détruire le métal. Le sel dissous accélère fortement ce phénomène.',
      ar: 'الصدأ طبقة مسامية بنية محمرة تتكون أساساً من أوكسيد الحديد الثالث (Fe₂O₃)، وتنتج ببطء عند تعرض الحديد للماء وثنائي الأوكسجين معاً. وبما أن الصدأ مسامي، يستمر التآكل في العمق. كما يسرّع الماء المالح هذه الظاهرة بشكل ملحوظ.',
    },
    keyPoints: [
      {
        fr: 'Équation bilan : 4 Fe + 3 O₂ → 2 Fe₂O₃ (oxydation lente du fer).',
        ar: 'المعادلة الكيميائية: 4 Fe + 3 O₂ → 2 Fe₂O₃ (تأكسد بطيء للحديد).',
      },
      {
        fr: 'Air sec (CaCl₂) ou eau bouillie + huile → 0 % de rouille : l’eau et O₂ sont tous deux indispensables.',
        ar: 'الهواء الجاف أو الماء المغلى + الزيت ← 0% صدأ: وجود الماء و O₂ معاً ضروري.',
      },
      {
        fr: 'Protection contre la rouille : isoler le fer de l’air et de l’eau par peinture, vernis, graisse, galvanisation (zinc) ou alliage inox.',
        ar: 'حماية الحديد من الصدأ: عزله عن الهواء والماء بواسطة الطلاء أو الدهن أو الغلفنة بالزنك أو استعمال الفولاذ المقاوم للصدأ.',
      },
    ],
    observations: [
      {
        fr: 'Dans les tubes 1 (air sec) et 2 (eau bouillie + huile), les clous restent brillants même après 30 jours.',
        ar: 'في الأنبوبين 1 (هواء جاف) و 2 (ماء مغلى + زيت) يبقى المسماران لامعين حتى بعد 30 يوماً.',
      },
      {
        fr: 'Dans le tube 4 (eau salée), la couche de rouille apparaît beaucoup plus vite et plus abondamment que dans le tube 3 (air humide).',
        ar: 'في الأنبوب 4 (ماء مالح) تظهر طبقة الصدأ بسرعة وكثافة أكبر بكثير مقارنة بالأنبوب 3 (هواء رطب).',
      },
    ],
    interpretations: [
      {
        fr: 'La couche d’huile sur l’eau bouillie empêche le dioxygène de l’air de se dissoudre dans l’eau, bloquant ainsi l’oxydation.',
        ar: 'تمنع طبقة الزيت فوق الماء المغلى ذوبان ثنائي الأوكسجين في الماء، فتوقف عملية التأكسد.',
      },
      {
        fr: 'Les ions chlorure et sodium de l’eau salée rendent l’eau plus conductrice et accélèrent la transformation du fer en Fe₂O₃.',
        ar: 'تجعل أيونات الملح الماء أكثر توصيلاً للكهرباء فتسرّع تحول الحديد إلى الصدأ Fe₂O₃.',
      },
    ],
    toTest: [
      {
        fr: 'Avance la durée à 20 jours et compare les 4 milieux un par un pour observer le taux de rouille.',
        ar: 'اضبط المدة على 20 يوماً وقارن الأوساط الأربعة واحداً تلو الآخر لملاحظة نسبة الصدأ.',
      },
      {
        fr: 'Compare sur le graphe la courbe « Eau salée » (rouge) et la courbe « Air humide » (ambre) à t = 10 jours.',
        ar: 'قارن على المبيان بين منحنى «الماء المالح» (أحمر) ومنحنى «الهواء الرطب» (برتقالي) عند t = 10 أيام.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est l’équation chimique équilibrée de l’oxydation du fer formant la rouille Fe₂O₃ ?',
          ar: 'ما هي المعادلة الكيميائية المتوازنة لتأكسد الحديد وتكوّن الصدأ Fe₂O₃؟',
        },
        options: [
          { fr: 'Fe + O₂ → Fe₂O₃', ar: 'Fe + O₂ → Fe₂O₃' },
          { fr: '4 Fe + 3 O₂ → 2 Fe₂O₃', ar: '4 Fe + 3 O₂ → 2 Fe₂O₃' },
          { fr: '2 Fe + O₂ → 2 FeO', ar: '2 Fe + O₂ → 2 FeO' },
          { fr: '3 Fe + 2 O₂ → Fe₃O₄', ar: '3 Fe + 2 O₂ → Fe₃O₄' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Il faut 4 atomes de Fe et 3 molécules de O₂ (soit 6 atomes O) pour former 2 motifs Fe₂O₃ : 4 Fe + 3 O₂ → 2 Fe₂O₃.',
          ar: 'لموازنة الذرات نحتاج 4 ذرات Fe و 3 جزيئات O₂ لتكوين 2Fe₂O₃: المعادلة هي 4 Fe + 3 O₂ → 2 Fe₂O₃.',
        },
      },
      {
        question: {
          fr: 'Pourquoi un clou plongé dans de l’eau bouillie recouverte d’huile ne rouille-t-il pas ?',
          ar: 'لماذا لا يصدأ مسمار مغمور في ماء مغلى مغطى بطبقة من الزيت؟',
        },
        options: [
          { fr: 'Parce que l’huile dissout la rouille', ar: 'لأن الزيت يذيب الصدأ' },
          { fr: 'Parce que l’eau bouillie est privée de dioxygène O₂ et l’huile empêche l’air d’entrer', ar: 'لأن الماء المغلى خالٍ من O₂ والزيت يمنع تسرب الهواء' },
          { fr: 'Parce qu’il n’y a pas d’eau dans le tube', ar: 'لأنه لا يوجد ماء في الأنبوب' },
          { fr: 'Parce que le fer ne réagit jamais dans l’eau', ar: 'لأن الحديد لا يتفاعل أبداً مع الماء' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’ébullition chasse le dioxygène dissous et la couche d’huile isole l’eau de l’air : sans O₂, pas de rouille.',
          ar: 'الغليان يطرد O₂ المذاب وطبقة الزيت تعزل الماء عن الهواء؛ وفي غياب O₂ لا يتكون الصدأ.',
        },
      },
    ],
  },

  'motion-relativity-frame': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Collège — S2)',
    objectives: [
      {
        fr: 'Comprendre que l’état de mouvement ou de repos d’un objet est relatif au référentiel choisi.',
        ar: 'فهم أن حالتي الحركة والسكون لجسم ما نسبيتان وترتبطان بالجسم المرجعي المختار.',
      },
      {
        fr: 'Décrire le mouvement d’un même passager dans le référentiel Quai et dans le référentiel Train.',
        ar: 'وصف حالة مسافر واحد في مرجع الرصيف وفي مرجع القطار.',
      },
      {
        fr: 'Appliquer la composition des vitesses en mouvement rectiligne : v_quai = v_train + v_marcheur.',
        ar: 'تطبيق تركيب السرعات في حركة مستقيمية: v_quai = v_train + v_marcheur.',
      },
    ],
    summary: {
      fr: 'Avant d’affirmer qu’un objet est en mouvement ou au repos, il faut toujours préciser le corps de référence appelé référentiel. Un passager assis dans un train roulant à 15 m/s est au repos par rapport au train (v = 0 m/s), mais simultanément en mouvement rectiligne uniforme à 15 m/s par rapport au quai de la gare.',
      ar: 'لوصف حركة أو سكون جسم، يجب دائماً تحديد الجسم المرجعي. فالمسافر الجالس داخل قطار يسير بسرعة 15 m/s يكون في حالة سكون بالنسبة للقطار (v = 0 m/s)، وفي الوقت نفسه في حالة حركة مستقيمية منتظمة بسرعة 15 m/s بالنسبة لرصيف المحطة.',
    },
    keyPoints: [
      {
        fr: 'Relativité du mouvement : un corps peut être à la fois au repos (par rapport au train) et en mouvement (par rapport au quai).',
        ar: 'نسبية الحركة: يمكن للجسم نفسه أن يكون ساكناً بالنسبة لمرجع ومتحركاً بالنسبة لمرجع آخر.',
      },
      {
        fr: 'Composition des vitesses (même sens) : v_passager/quai = v_train + v_marcheur.',
        ar: 'تركيب السرعات في نفس المنحى: v_passager/quai = v_train + v_marcheur.',
      },
      {
        fr: 'Conversion indispensable : 1 m/s = 3,6 km/h.',
        ar: 'التحويل الأساسي: 1 m/s = 3,6 km/h.',
      },
    ],
    observations: [
      {
        fr: 'En basculant du référentiel Quai au référentiel Train, le train devient immobile à l’écran tandis que le quai défile en arrière.',
        ar: 'عند الانتقال من مرجع الرصيف إلى مرجع القطار، يثبت القطار في المشهد بينما يتراجع الرصيف نحو الخلف.',
      },
      {
        fr: 'Sur le graphe x(t), la pente de la droite représente la vitesse : horizontale (pente 0) si le passager est au repos dans le train.',
        ar: 'على المبيان x(t)، يمثل ميل المستقيم السرعة: يكون المستقيم أفقياً (ميل 0) عندما يكون المسافر ساكناً بالنسبة للقطار.',
      },
    ],
    interpretations: [
      {
        fr: 'Un corps est au repos par rapport à un référentiel si sa position ne varie pas au cours du temps dans ce référentiel.',
        ar: 'يكون الجسم في حالة سكون بالنسبة لمرجع إذا لم يتغير موضعه مع مرور الزمن بالنسبة لهذا المرجع.',
      },
      {
        fr: 'Si le passager marche vers l’avant du train à 2 m/s, sa vitesse par rapport au quai s’additionne à celle du train.',
        ar: 'إذا مشى المسافر نحو مقدمة القطار بسرعة 2 m/s فإن سرعته بالنسبة للرصيف تضاف إلى سرعة القطار.',
      },
    ],
    toTest: [
      {
        fr: 'Laisse le marcheur à 0 m/s et le train à 20 m/s, puis alterne entre « Quai » et « Train » : observe l’état Repos / Mouvement.',
        ar: 'اترك سرعة المسافر 0 m/s وسرعة القطار 20 m/s ثم بدّل بين «الرصيف» و«القطار» ولاحظ تغير الحالة بين السكون والحركة.',
      },
      {
        fr: 'Fais marcher le passager à 2,5 m/s dans un train à 10 m/s et vérifie v_quai = 12,5 m/s (45 km/h).',
        ar: 'اجعل المسافر يمشي بسرعة 2,5 m/s داخل قطار سرعته 10 m/s وتحقق أن v_quai = 12,5 m/s (45 km/h).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un voyageur est assis dans un train Al Boraq qui roule à 25 m/s. Par rapport au train, ce voyageur est :',
          ar: 'يجلس مسافر داخل قطار البراق الذي يسير بسرعة 25 m/s. بالنسبة للقطار، هذا المسافر في حالة:',
        },
        options: [
          { fr: 'En mouvement accéléré', ar: 'حركة متسارعة' },
          { fr: 'Au repos', ar: 'سكون' },
          { fr: 'En mouvement à 25 m/s', ar: 'حركة بسرعة 25 m/s' },
          { fr: 'En rotation', ar: 'دوران' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Sa position par rapport aux sièges du train ne change pas : il est au repos dans le référentiel Train.',
          ar: 'لا يتغير موضعه بالنسبة لمقاعد القطار، إذن هو في حالة سكون في مرجع القطار.',
        },
      },
      {
        question: {
          fr: 'Dans un train roulant à 18 m/s, un contrôleur marche vers l’avant à 2 m/s. Quelle est sa vitesse par rapport au quai ?',
          ar: 'داخل قطار يسير بسرعة 18 m/s، يمشي مراقب نحو الأمام بسرعة 2 m/s. ما سرعته بالنسبة للرصيف؟',
        },
        options: [
          { fr: '16 m/s', ar: '16 m/s' },
          { fr: '2 m/s', ar: '2 m/s' },
          { fr: '20 m/s', ar: '20 m/s' },
          { fr: '36 m/s', ar: '36 m/s' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Le contrôleur avance dans le même sens que le train : v_quai = 18 + 2 = 20 m/s (72 km/h).',
          ar: 'يتحرك المراقب في نفس منحى القطار، إذن v_quai = 18 + 2 = 20 m/s (72 km/h).',
        },
      },
    ],
  },
};

export const WAVE6_COLLEGE_REAL_WORLD: Record<string, RealWorldApp> = {
  'balance-mass-measurement': {
    title: {
      fr: 'Préparation d’une solution au laboratoire de pharmacie',
      ar: 'تحضير محلول بدقة في مختبر الصيدلة',
    },
    context: {
      fr: 'Un préparateur doit peser exactement 150 g d’eau pure dans un bécher de 75 g en utilisant la lecture directe (touche TARE) pour éviter toute erreur de calcul.',
      ar: 'يحتاج تقني مختبر إلى وزن 150 g بالضبط من الماء الخالص داخل كأس كتلته 75 g باستعمال زر TARE للقراءة المباشرة دون خطأ حسابي.',
    },
    challenge: {
      fr: 'Active la touche TARE et verse le volume d’eau nécessaire pour que la balance affiche directement 150,0 g (± 5 g).',
      ar: 'فعّل زر TARE وصب حجم الماء اللازم لكي يعرض الميزان مباشرة 150,0 g (± 5 g).',
    },
    presetParams: { tareOn: 0, liquidVol: 40, beakerMass: 75 },
    checkGoal: (params) => {
      const tareOn = Math.round(params.tareOn ?? 0) === 1;
      const V = params.liquidVol ?? 40;
      const volOk = V >= 145 && V <= 155;
      const passed = tareOn && volOk;
      if (!tareOn) {
        return {
          passed: false,
          message: {
            fr: 'Active d’abord la touche TARE pour annuler la masse du bécher vide !',
            ar: 'فعّل أولاً زر TARE لإلغاء كتلة الكأس الفارغ!',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Pesée directe réussie ! Avec TARE active, la balance affiche ${V.toFixed(1)} g d’eau pure.`,
              ar: `وزن مباشر ناجح! مع تفعيل TARE يعرض الميزان ${V.toFixed(1)} g من الماء الخالص.`,
            }
          : {
              fr: `TARE activée ! Ajuste maintenant le volume d’eau vers 150 mL (actuellement ${V} mL).`,
              ar: `تم تفعيل TARE! اضبط الآن حجم الماء نحو 150 mL (حالياً ${V} mL).`,
            },
      };
    },
  },

  'voltage-voltmeter': {
    title: {
      fr: 'Contrôle d’un phare de vélo alimenté sous 6 V',
      ar: 'فحص مصباح دراجة يتغذى بتوتر 6 V',
    },
    context: {
      fr: 'Un technicien teste une lampe de 6 V : l’interrupteur est resté ouvert et les cordons du voltmètre ont été branchés à l’envers (COM sur +).',
      ar: 'يختبر تقني مصباحاً بتوتر اسمي 6 V، لكن القاطع ما زال مفتوحاً وأسلاك الفولطمتر مركبة بشكل معكوس (COM على +).',
    },
    challenge: {
      fr: 'Ferme l’interrupteur, corrige la polarité (V → +) et règle la tension de la pile à 6,0 V (± 0,5 V) pour lire +6,00 V.',
      ar: 'أغلق القاطع، صحّح القطبية (V → +) واضبط توتر العمود على 6,0 V (± 0,5 V) لقراءة +6,00 V.',
    },
    presetParams: { batteryV: 3.0, switchClosed: 0, polarity: 1 },
    checkGoal: (params) => {
      const U = params.batteryV ?? 3.0;
      const closed = Math.round(params.switchClosed ?? 0) === 1;
      const normalPol = Math.round(params.polarity ?? 1) === 0;
      const voltageOk = Math.abs(U - 6.0) <= 0.5;
      if (!closed) {
        return {
          passed: false,
          message: {
            fr: 'Le circuit est ouvert (0,00 V) : ferme d’abord l’interrupteur K.',
            ar: 'الدارة مفتوحة (0,00 V): أغلق قاطع التيار K أولاً.',
          },
        };
      }
      if (!normalPol) {
        return {
          passed: false,
          message: {
            fr: 'La lecture est négative ! Remets la polarité sur « Normal (V → +) ».',
            ar: 'القراءة سالبة! أعد القطبية إلى الوضع «عادي (V → +)».',
          },
        };
      }
      return {
        passed: voltageOk,
        message: voltageOk
          ? {
              fr: `Contrôle validé ! Le voltmètre en dérivation affiche +${U.toFixed(2)} V aux bornes de la lampe.`,
              ar: `فحص ناجح! يعرض الفولطمتر المركب على التوازي +${U.toFixed(2)} V بين مربطي المصباح.`,
            }
          : {
              fr: `Ajuste la tension de la pile à 6,0 V (actuellement ${U.toFixed(1)} V).`,
              ar: `اضبط توتر العمود على 6,0 V (حالياً ${U.toFixed(1)} V).`,
            },
      };
    },
  },

  'pinhole-camera-obscura': {
    title: {
      fr: 'Observation sécurisée d’une source lumineuse par sténopé',
      ar: 'مراقبة منبع ضوئي بأمان عبر علبة مظلمة',
    },
    context: {
      fr: 'En atelier d’astronomie, on construit une chambre noire pour projeter sur l’écran translucide une image renversée d’une taille précise de 8,0 cm.',
      ar: 'في ورشة فلكية، نضبط علبة مظلمة لإسقاط صورة مقلوبة واضحة على الشاشة بطول محدد يساوي 8,0 cm.',
    },
    challenge: {
      fr: 'Règle la distance objet–sténopé d et la profondeur d’ de la boîte pour obtenir une image de taille |A’B’| = 8,0 cm (± 0,5 cm).',
      ar: 'اضبط المسافة d وعمق العلبة d’ للحصول على صورة مقلوبة طولها |A’B’| = 8,0 cm (± 0,5 cm).',
    },
    presetParams: { objDist: 80, boxDepth: 15, objHeight: 10 },
    checkGoal: (params) => {
      const d = params.objDist ?? 80;
      const dPrime = params.boxDepth ?? 15;
      const AB = params.objHeight ?? 10;
      const imgH = AB * (dPrime / d);
      const passed = Math.abs(imgH - 8.0) <= 0.5;
      return {
        passed,
        message: passed
          ? {
              fr: `Cadrage parfait ! |A'B'| = ${imgH.toFixed(2)} cm (Thalès vérifié).`,
              ar: `ضبط مثالي! طول الصورة |A'B'| = ${imgH.toFixed(2)} cm (مبرهنة طاليس محققة).`,
            }
          : {
              fr: `Taille actuelle |A'B'| = ${imgH.toFixed(2)} cm : vise 8,0 cm en rapprochant l’objet ou en allongeant la boîte.`,
              ar: `الطول الحالي |A'B'| = ${imgH.toFixed(2)} cm: استهدف 8,0 cm بتقريب الشيء أو زيادة عمق العلبة.`,
            },
      };
    },
  },

  'iron-rust-oxidation': {
    title: {
      fr: 'Protection d’une coque métallique contre la corrosion',
      ar: 'حماية هيكل حديدي من التآكل والصدأ',
    },
    context: {
      fr: 'Un clou en fer plongé 20 jours dans l’eau salée est presque entièrement détruit par la rouille. Il faut prouver qu’en supprimant l’un des deux facteurs (eau ou O₂), la corrosion tombe à 0 %.',
      ar: 'مسمار حديدي مغمور لمدة 20 يوماً في الماء المالح يتآكل بالكامل تقريباً. المطلوب إثبات أن إزالة أحد العاملين (الماء أو O₂) توقف الصدأ تماماً (0%).',
    },
    challenge: {
      fr: 'Choisis un milieu protecteur (Air sec ou Eau bouillie + huile) tout en gardant une durée d’exposition d’au moins 15 jours pour vérifier 0,0 % de rouille.',
      ar: 'اختر وسطاً واقياً (هواء جاف أو ماء مغلى + زيت) مع الإبقاء على مدة 15 يوماً على الأقل للتحقق من 0,0% صدأ.',
    },
    presetParams: { environment: 3, days: 20 },
    checkGoal: (params) => {
      const envIdx = Math.round(params.environment ?? 3);
      const days = params.days ?? 20;
      const safeEnv = envIdx === 0 || envIdx === 1;
      const daysOk = days >= 15;
      const passed = safeEnv && daysOk;
      if (!safeEnv) {
        return {
          passed: false,
          message: {
            fr: 'Eau et O₂ sont encore présents ensemble : choisis « Air sec » ou « Eau bouillie + huile » !',
            ar: 'ما زال الماء و O₂ موجودين معاً: اختر «هواء جاف» أو «ماء مغلى + زيت»!',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Protection prouvée ! Après ${days} jours sans eau ou sans O₂, le taux de rouille reste à 0,0 %.`,
              ar: `تم إثبات الحماية! بعد ${days} يوماً دون ماء أو دون O₂ تبقى نسبة الصدأ 0,0%.`,
            }
          : {
              fr: `Bon milieu protecteur ! Maintiens la durée à au moins 15 jours (actuellement ${days} j).`,
              ar: `وسط واقٍ صحيح! ارفع المدة إلى 15 يوماً على الأقل (حالياً ${days} يوماً).`,
            },
      };
    },
  },

  'motion-relativity-frame': {
    title: {
      fr: 'Voyage à bord du train Al Boraq : repos ou mouvement ?',
      ar: 'رحلة على متن قطار البراق: سكون أم حركة؟',
    },
    context: {
      fr: 'Depuis le quai de la gare de Tanger, un passager assis dans le train lancé à 20 m/s paraît en mouvement rapide. Change de référentiel pour montrer qu’il est au repos !',
      ar: 'من رصيف محطة طنجة يبدو المسافر الجالس داخل قطار يسير بسرعة 20 m/s في حركة سريعة. غيّر المرجع لإثبات أنه في حالة سكون!',
    },
    challenge: {
      fr: 'En gardant le train en mouvement (v_train ≥ 10 m/s), sélectionne le référentiel et la vitesse du marcheur pour que le passager soit au repos (v_P = 0,0 m/s).',
      ar: 'مع إبقاء القطار متحركاً (v_train ≥ 10 m/s)، اختر المرجع وسرعة المسافر لكي يصبح في حالة سكون (v_P = 0,0 m/s).',
    },
    presetParams: { trainSpeed: 20, frame: 0, walkerSpeed: 0 },
    checkGoal: (params) => {
      const vTrain = params.trainSpeed ?? 20;
      const frameIdx = Math.round(params.frame ?? 0);
      const vWalker = params.walkerSpeed ?? 0;
      if (vTrain < 10) {
        return {
          passed: false,
          message: {
            fr: 'Garde le train en mouvement (v_train ≥ 10 m/s) pour illustrer la relativité !',
            ar: 'حافظ على حركة القطار (v_train ≥ 10 m/s) لإبراز نسبية الحركة!',
          },
        };
      }
      if (frameIdx !== 1) {
        return {
          passed: false,
          message: {
            fr: 'Dans le référentiel Quai, le passager avance avec le train. Passe au « Référentiel Train » !',
            ar: 'في مرجع الرصيف يتحرك المسافر مع القطار. انتقل إلى «مرجع القطار»!',
          },
        };
      }
      const passed = vWalker === 0;
      return {
        passed,
        message: passed
          ? {
              fr: `Relativité démontrée ! Le train file à ${vTrain} m/s mais le passager assis est au repos (0,0 m/s) par rapport au train.`,
              ar: `تم إثبات النسبية! يسير القطار بسرعة ${vTrain} m/s لكن المسافر الجالس في حالة سكون (0,0 m/s) بالنسبة للقطار.`,
            }
          : {
              fr: 'Remets la vitesse du marcheur à 0 m/s pour que le passager soit immobile dans le train.',
              ar: 'أعد سرعة المسافر إلى 0 m/s ليكون ساكناً داخل القطار.',
            },
      };
    },
  },
};
