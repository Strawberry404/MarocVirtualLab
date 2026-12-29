import { CourseSheet, RealWorldApp } from '../types/lab';

export const COMPLETE_A_COURSE_SHEETS: Record<string, CourseSheet> = {
  // =========================================================================
  // 1. MAGNET-PROPERTIES
  // =========================================================================
  'magnet-properties': {
    officialFile: 'docs/curriculum/primaire/3ap.md',
    stream: '3AP / 5AP (Éveil scientifique)',
    objectives: [
      {
        fr: 'Identifier les deux pôles d’un aimant droit : le pôle Nord (N, rouge) et le pôle Sud (S, bleu).',
        ar: 'تحديد قطبي المغناطيس المستقيم: القطب الشمالي (N، أحمر) والقطب الجنوبي (S، أزرق).',
      },
      {
        fr: 'Vérifier la loi d’interaction magnétique : deux pôles différents (N–S) s’attirent et deux pôles identiques (N–N ou S–S) se repoussent.',
        ar: 'التحقق من قانون التجاذب والتنافر المغناطيسي: القطبان المختلفان يتجاذبان والمتشابهان يتنافران.',
      },
      {
        fr: 'Comprendre que l’intensité de la force magnétique diminue rapidement avec la distance (F ∝ 1/d²) et observer l’orientation d’une boussole.',
        ar: 'فهم أن شدة القوة المغناطيسية تتناقص بسرعة مع المسافة (F ∝ 1/d²) وملاحظة توجيه إبرة البوصلة.',
      },
    ],
    summary: {
      fr: 'Un aimant possède toujours deux pôles inséparables : un pôle Nord (N) et un pôle Sud (S). Il agit à distance sur les matériaux ferromagnétiques (fer, acier, nickel) et sur un autre aimant. Deux pôles contraires s’attirent tandis que deux pôles de même nom se repoussent, avec une intensité qui croît très vite lorsqu’on les rapproche.',
      ar: 'يملك كل مغناطيس قطبين لا ينفصلان: قطب شمالي (N) وقطب جنوبي (S). يؤثر المغناطيس عن بُعد على المواد الحديدية وعلى مغناطيس آخر: يتجاذب القطبان المختلفان ويتنافر المتشابهان بقوة تزداد كلما اقتربا.',
    },
    keyPoints: [
      {
        fr: 'Pôles opposés (N–S) ⇒ Attraction magnétique.',
        ar: 'أقطاب مختلفة (N–S) ⇐ تجاذب مغناطيسي.',
      },
      {
        fr: 'Pôles identiques (N–N ou S–S) ⇒ Répulsion magnétique.',
        ar: 'أقطاب متشابهة (N–N أو S–S) ⇐ تنافر مغناطيسي.',
      },
      {
        fr: 'Force à distance : F(d) = k / d² décroît rapidement quand la distance d augmente.',
        ar: 'قوة عن بُعد: F(d) = k / d² تتناقص بسرعة كلما ازدادت المسافة d.',
      },
      {
        fr: 'La boussole contient une aiguille aimantée libre de tourner qui s’aligne sur le champ magnétique local (ou terrestre).',
        ar: 'تحتوي البوصلة على إبرة ممغنطة حرة الدوران تصطف وفق المجال المغناطيسي المحلي أو الأرضي.',
      },
    ],
    observations: [
      {
        fr: 'En mode N–S, les flèches vertes pointent l’une vers l’autre et les lignes de champ relient directement le pôle Nord au pôle Sud.',
        ar: 'في وضعية N–S، تشير الأسهم الخضراء نحو بعضها وتصل خطوط المجال مباشرة بين القطب الشمالي والجنوبي.',
      },
      {
        fr: 'En mode N–N, les flèches rouges s’écartent et l’aiguille de la boussole dévie nettement sous l’effet du champ répulsif.',
        ar: 'في وضعية N–N، تتباعد الأسهم الحمراء وتنحرف إبرة البوصلة بوضوح تحت تأثير المجال التنافري.',
      },
    ],
    interpretations: [
      {
        fr: 'Si on divise la distance d par 2 (par exemple de 10 cm à 5 cm), la force magnétique est multipliée par 4.',
        ar: 'إذا قسّمنا المسافة d على 2 (مثلاً من 10 cm إلى 5 cm)، تتضاعف القوة المغناطيسية 4 مرات.',
      },
      {
        fr: 'La Terre se comporte comme un gigantesque aimant : c’est pourquoi la boussole indique le Nord géographique.',
        ar: 'تتصرف الأرض كمغناطيس عملاق، ولذلك تشير إبرة البوصلة نحو الشمال الجغرافي.',
      },
    ],
    toTest: [
      {
        fr: 'Passer de N–S à N–N à d = 5 cm et observer l’inversion des vecteurs force et de l’aiguille de la boussole.',
        ar: 'التبديل بين N–S و N–N عند d = 5 cm وملاحظة انقلاب متجهات القوة وإبرة البوصلة.',
      },
      {
        fr: 'Comparer la force à d = 4 cm et à d = 8 cm pour vérifier la loi en 1/d².',
        ar: 'مقارنة القوة عند d = 4 cm وعند d = 8 cm للتحقق من قانون 1/d².',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Que se passe-t-il lorsqu’on rapproche le pôle Nord d’un aimant du pôle Nord d’un autre aimant ?',
          ar: 'ماذا يحدث عندما نقرّب القطب الشمالي لمغناطيس من القطب الشمالي لمغناطيس آخر؟',
        },
        options: [
          { fr: 'Ils s’attirent fortement', ar: 'يتجاذبان بقوة' },
          { fr: 'Ils se repoussent', ar: 'يتنافران' },
          { fr: 'Il ne se passe rien', ar: 'لا يحدث شيء' },
          { fr: 'Ils perdent leur aimantation', ar: 'يفقدان مغناطيسيتهما' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Deux pôles magnétiques de même nom (N–N ou S–S) se repoussent toujours.',
          ar: 'القطبان المغناطيسيان المتشابهان (N–N أو S–S) يتنافران دائماً.',
        },
      },
      {
        question: {
          fr: 'Si la distance d entre deux aimants est divisée par 2, comment varie la force magnétique F ∝ 1/d² ?',
          ar: 'إذا قُسّمت المسافة d بين مغناطيسين على 2، كيف تتغير القوة المغناطيسية F ∝ 1/d²؟',
        },
        options: [
          { fr: 'Elle est divisée par 2', ar: 'تُقسم على 2' },
          { fr: 'Elle reste constante', ar: 'تبقى ثابتة' },
          { fr: 'Elle est multipliée par 2', ar: 'تتضاعف مرتين' },
          { fr: 'Elle est multipliée par 4', ar: 'تتضاعف 4 مرات' },
        ],
        correctIndex: 3,
        explanation: {
          fr: 'Comme F est inversement proportionnelle à d², diviser d par 2 multiplie F par 2² = 4.',
          ar: 'بما أن F تتناسب عكسياً مع d²، فإن قسمة d على 2 تضاعف القوة 2² = 4 مرات.',
        },
      },
    ],
  },

  // =========================================================================
  // 2. THERMOMETER-HEAT
  // =========================================================================
  'thermometer-heat': {
    officialFile: 'docs/curriculum/primaire/3ap.md',
    stream: '3AP (Éveil scientifique)',
    objectives: [
      {
        fr: 'Lire une température en degrés Celsius (°C) sur un thermomètre à liquide.',
        ar: 'قراءة درجة الحرارة بالدرجة السلسيوسية (°C) على محرار ذي سائل.',
      },
      {
        fr: 'Comprendre le sens du transfert thermique : toujours du corps le plus chaud vers le corps le plus froid.',
        ar: 'فهم منحى انتقال الحرارة: دائماً من الجسم الأكثر سخونة نحو الجسم الأكثر برودة.',
      },
      {
        fr: 'Calculer la température d’équilibre Tf d’un mélange d’eau chaude et d’eau froide.',
        ar: 'حساب درجة حرارة التوازن Tf لخليط من الماء الساخن والماء البارد.',
      },
    ],
    summary: {
      fr: 'La température d’un corps se mesure à l’aide d’un thermomètre gradué en °C. Lorsque l’on mélange une masse m₁ d’eau chaude (T₁) avec une masse m₂ d’eau froide (T₂), l’eau chaude cède de la chaleur à l’eau froide jusqu’à l’équilibre thermique Tf = (m₁·T₁ + m₂·T₂) / (m₁ + m₂).',
      ar: 'تُقاس درجة حرارة جسم بواسطة المحرار المدرج بـ °C. عند مزج كتلة m₁ من الماء الساخن (T₁) مع كتلة m₂ من الماء البارد (T₂)، يفقد الماء الساخن حرارة لصالح الماء البارد حتى التوازن الحراري Tf = (m₁·T₁ + m₂·T₂) / (m₁ + m₂).',
    },
    keyPoints: [
      {
        fr: 'Unité usuelle de température : le degré Celsius (°C).',
        ar: 'الوحدة الاعتيادية لدرجة الحرارة: الدرجة السلسيوسية (°C).',
      },
      {
        fr: 'Sens spontané de la chaleur : du corps chaud (T₁) vers le corps froid (T₂).',
        ar: 'المنحى التلقائي للحرارة: من الجسم الساخن (T₁) إلى الجسم البارد (T₂).',
      },
      {
        fr: 'Équilibre thermique : Tf = (m₁·T₁ + m₂·T₂) / (m₁ + m₂), toujours comprise entre T₂ et T₁.',
        ar: 'التوازن الحراري: Tf = (m₁·T₁ + m₂·T₂) / (m₁ + m₂)، وتكون دائماً محصورة بين T₂ و T₁.',
      },
      {
        fr: 'Si m₁ = m₂, alors Tf est simplement la moyenne arithmétique (T₁ + T₂) / 2.',
        ar: 'إذا كان m₁ = m₂، فإن Tf تساوي ببساطة المعدل الحسابي (T₁ + T₂) / 2.',
      },
    ],
    observations: [
      {
        fr: 'La colonne rouge du thermomètre monte ou descend immédiatement selon la température finale Tf du bécher central.',
        ar: 'يرتفع العمود الأحمر للمحرار أو ينخفض فوراً حسب درجة الحرارة النهائية Tf في الكأس الوسطى.',
      },
      {
        fr: 'Augmenter la masse d’eau froide m₂ fait baisser Tf et refroidit la teinte du mélange.',
        ar: 'تؤدي زيادة كتلة الماء البارد m₂ إلى خفض Tf وتغيير لون الخليط نحو الأزرق.',
      },
    ],
    interpretations: [
      {
        fr: 'L’énergie thermique perdue par l’eau chaude égale exactement l’énergie thermique gagnée par l’eau froide (conservation de l’énergie).',
        ar: 'الطاقة الحرارية المفقودة من الماء الساخن تساوي تماماً الطاقة الحرارية المكتسبة من الماء البارد (انحفاظ الطاقة).',
      },
      {
        fr: 'Un thermomètre indique sa propre température une fois qu’il est en équilibre thermique avec le liquide.',
        ar: 'يشير المحرار إلى درجة حرارته الخاصة بمجرد بلوغه التوازن الحراري مع السائل.',
      },
    ],
    toTest: [
      {
        fr: 'Vérifier qu’avec m₁ = m₂ = 200 g, T₁ = 80 °C et T₂ = 20 °C, le thermomètre affiche exactement 50,0 °C.',
        ar: 'التحقق من أنه عند m₁ = m₂ = 200 g و T₁ = 80 °C و T₂ = 20 °C يشير المحرار بالضبط إلى 50,0 °C.',
      },
      {
        fr: 'Ajuster m₁ et m₂ pour obtenir un bain tiède autour de 38 °C.',
        ar: 'ضبط m₁ و m₂ للحصول على ماء دافئ في حدود 38 °C.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On mélange 200 g d’eau à 70 °C avec 200 g d’eau à 30 °C. Quelle est la température finale Tf ?',
          ar: 'نمزج 200 g من الماء عند 70 °C مع 200 g من الماء عند 30 °C. ما درجة الحرارة النهائية Tf؟',
        },
        options: [
          { fr: '40 °C', ar: '40 °C' },
          { fr: '50 °C', ar: '50 °C' },
          { fr: '60 °C', ar: '60 °C' },
          { fr: '100 °C', ar: '100 °C' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Les deux masses étant égales, Tf = (70 + 30) / 2 = 50 °C.',
          ar: 'بما أن الكتلتين متساويتان، فإن Tf = (70 + 30) / 2 = 50 °C.',
        },
      },
      {
        question: {
          fr: 'Dans quel sens se fait naturellement le transfert de chaleur lors d’un mélange ?',
          ar: 'في أي منحى تنتقل الحرارة تلقائياً أثناء المزج؟',
        },
        options: [
          { fr: 'Du corps froid vers le corps chaud', ar: 'من الجسم البارد إلى الجسم الساخن' },
          { fr: 'Du corps chaud vers le corps froid', ar: 'من الجسم الساخن إلى الجسم البارد' },
          { fr: 'Dans aucun sens', ar: 'لا تنتقل الحرارة' },
          { fr: 'Uniquement vers l’extérieur', ar: 'نحو الخارج فقط' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La chaleur passe toujours spontanément du corps le plus chaud vers le corps le plus froid.',
          ar: 'تنتقل الحرارة دائماً تلقائياً من الجسم الأكثر سخونة إلى الجسم الأكثر برودة.',
        },
      },
    ],
  },

  // =========================================================================
  // 3. MATTER-MIXTURES
  // =========================================================================
  'matter-mixtures': {
    officialFile: 'docs/curriculum/primaire/5ap.md',
    stream: '4AP / 5AP (Éveil scientifique)',
    objectives: [
      {
        fr: 'Distinguer expérimentalement un mélange homogène d’un mélange hétérogène à l’œil nu.',
        ar: 'التمييز تجريبياً بين الخليط المتجانس والخليط غير المتجانس بالعين المجردة.',
      },
      {
        fr: 'Reconnaître des liquides miscibles (eau + sirop) et non miscibles (eau + huile).',
        ar: 'التعرف على السوائل القابلة للامتزاج (ماء + شراب) وغير القابلة للامتزاج (ماء + زيت).',
      },
      {
        fr: 'Observer le rôle de l’agitation et du repos (décantation) sur un mélange hétérogène.',
        ar: 'ملاحظة دور التحريك والسكون (التصفيق) على خليط غير متجانس.',
      },
    ],
    summary: {
      fr: 'Un mélange est formé d’au moins deux substances. Il est dit homogène lorsqu’on ne peut pas distinguer ses constituants à l’œil nu (eau salée, eau + sirop). Il est dit hétérogène lorsque l’on distingue au moins deux constituants ou deux phases au repos (eau + huile, eau + sable).',
      ar: 'يتكون الخليط من مادتين على الأقل. يكون متجانساً إذا لم نتمكن من تمييز مكوناته بالعين المجردة (ماء مالح، ماء + شراب)، ويكون غير متجانس إذا أمكن تمييز طورين على الأقل عند السكون (ماء + زيت، ماء + رمل).',
    },
    keyPoints: [
      {
        fr: 'Mélange homogène : une seule phase uniforme (ex. eau + sel dissous, eau + sirop).',
        ar: 'خليط متجانس: طور واحد منتظم (مثل الماء والملح المذاب أو الماء والشراب).',
      },
      {
        fr: 'Mélange hétérogène : plusieurs phases visibles au repos (ex. eau + huile, eau + sable).',
        ar: 'خليط غير متجانس: عدة أطوار مرئية عند السكون (مثل الماء والزيت أو الماء والرمل).',
      },
      {
        fr: 'L’huile est moins dense que l’eau et non miscible : elle surnage toujours au repos.',
        ar: 'الزيت أقل كثافة من الماء وغير قابل للامتزاج معه، لذا يطفو دائماً فوقه عند السكون.',
      },
      {
        fr: 'Le sable est insoluble et plus dense que l’eau : il se dépose au fond du bécher.',
        ar: 'الرمل غير قابل للذوبان وأكثر كثافة من الماء، لذا يترسب في قعر الكأس.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque l’agitateur est arrêté (0 %), l’huile forme une couche jaune nette au-dessus de l’eau bleue.',
        ar: 'عند إيقاف المحرك (0 %)، يشكل الزيت طبقة صفراء واضحة فوق الماء الأزرق.',
      },
      {
        fr: 'Pour eau + sable, l’agitation met les grains en suspension trouble, puis le repos les fait sédimenter au fond.',
        ar: 'في خليط الماء والرمل، يجعل التحريك الحبيبات عالقة وعكرة، ثم تترسب في القعر عند السكون.',
      },
    ],
    interpretations: [
      {
        fr: 'L’agitation accélère la dissolution du sel (mélange homogène), mais ne rend pas l’huile miscible à l’eau.',
        ar: 'يسرّع التحريك ذوبان الملح (خليط متجانس)، لكنه لا يجعل الزيت قابلاً للامتزاج مع الماء.',
      },
      {
        fr: 'Un mélange hétérogène laissé au repos subit une décantation naturelle due à la différence de densité.',
        ar: 'يخضع الخليط غير المتجانس عند السكون لتصفيق طبيعي ناتج عن اختلاف الكثافة.',
      },
    ],
    toTest: [
      {
        fr: 'Choisir Eau + Huile et faire passer l’agitation de 80 % à 0 % pour observer la séparation en 2 couches.',
        ar: 'اختيار ماء + زيت وخفض التحريك من 80 % إلى 0 % لملاحظة انفصال الطبقتين.',
      },
      {
        fr: 'Comparer Eau + Sel et Eau + Sable au repos (0 %) pour contraster dissolution et sédimentation.',
        ar: 'مقارنة ماء + ملح وماء + رمل عند السكون (0 %) للتمييز بين الذوبان والترسب.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Parmi ces mélanges au repos, lequel est un mélange hétérogène ?',
          ar: 'من بين هذه الخلائط في حالة سكون، أيها خليط غير متجانس؟',
        },
        options: [
          { fr: 'Eau + Sel totalement dissous', ar: 'ماء + ملح مذاب كلياً' },
          { fr: 'Eau + Sirop de grenadine', ar: 'ماء + شراب الرمان' },
          { fr: 'Eau + Huile de table', ar: 'ماء + زيت المائدة' },
          { fr: 'Eau minérale limpide', ar: 'ماء معدني صافٍ' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L’eau et l’huile ne sont pas miscibles : au repos, on distingue nettement deux phases superposées.',
          ar: 'الماء والزيت غير قابلين للامتزاج، فنلاحظ عند السكون طورين متراكبين بوضوح.',
        },
      },
      {
        question: {
          fr: 'Pourquoi l’huile se place-t-elle au-dessus de l’eau au repos ?',
          ar: 'لماذا يطفو الزيت فوق الماء عند السكون؟',
        },
        options: [
          { fr: 'Parce que l’huile est moins dense que l’eau et non miscible', ar: 'لأن الزيت أقل كثافة من الماء وغير قابل للامتزاج معه' },
          { fr: 'Parce que l’huile est plus lourde que l’eau', ar: 'لأن الزيت أثقل من الماء' },
          { fr: 'Parce que l’huile se dissout dans l’eau', ar: 'لأن الزيت يذوب في الماء' },
          { fr: 'Parce que l’eau s’évapore immédiatement', ar: 'لأن الماء يتبخر فوراً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La masse volumique de l’huile (~0,91 g/cm³) est inférieure à celle de l’eau (1,00 g/cm³).',
          ar: 'الكتلة الحجمية للزيت (~0,91 g/cm³) أصغر من الكتلة الحجمية للماء (1,00 g/cm³).',
        },
      },
    ],
  },

  // =========================================================================
  // 4. MIXTURE-SEPARATION
  // =========================================================================
  'mixture-separation': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '5AP / 1AC (BIOF)',
    objectives: [
      {
        fr: 'Choisir la technique de séparation adaptée à un mélange : décantation, filtration ou distillation.',
        ar: 'اختيار تقنية الفصل المناسبة لخليط معين: التصفيق أو الترشيح أو التقطير.',
      },
      {
        fr: 'Identifier le matériel de filtration (entonnoir, papier filtre, erlenmeyer) et distinguer résidu et filtrat.',
        ar: 'التعرف على أدوات الترشيح (قمع، ورق ترشيح، حوجلة) والتمييز بين الحثالة والرشاحة.',
      },
      {
        fr: 'Comprendre que la distillation (vaporisation + condensation) permet d’obtenir un corps pur (eau distillée).',
        ar: 'فهم أن التقطير (تبخر + تكاثف) يمكّن من الحصول على جسم خالص (ماء مقطر).',
      },
    ],
    summary: {
      fr: 'Pour séparer les constituants d’un mélange hétérogène solide–liquide (eau boueuse), on laisse d’abord décanter les grosses particules puis on réalise une filtration sur papier filtre : le solide retenu est le résidu et le liquide clair recueilli est le filtrat. Pour obtenir de l’eau pure à partir d’un mélange homogène (eau salée), on utilise la distillation.',
      ar: 'لفصل مكونات خليط غير متجانس (ماء عكر)، نترك الدقائق الكبيرة تترسب بالتصفيق ثم ننجز الترشيح عبر ورق الترشيح فيحجز الحثالة الصلبة وتمر الرشاحة الصافية. وللحصول على ماء خالص من خليط متجانس (ماء مالح)، نستعمل التقطير.',
    },
    keyPoints: [
      {
        fr: 'Décantation : séparation lente par gravité des particules lourdes ou de deux liquides non miscibles.',
        ar: 'التصفيق: فصل بطيء بالجاذبية للدقائق الثقيلة أو لسائلين غير قابلين للامتزاج.',
      },
      {
        fr: 'Filtration : retient les solides en suspension sur le papier filtre ; le filtrat est limpide mais reste un mélange homogène.',
        ar: 'الترشيح: يحجز الأجسام الصلبة العالقة على ورق الترشيح، وتكون الرشاحة صافية لكنها تبقى خليطاً متجانساً.',
      },
      {
        fr: 'Distillation : chauffage jusqu’à ébullition puis condensation dans le réfrigérant pour obtenir un distillat pur.',
        ar: 'التقطير: تسخين حتى الغليان ثم تكاثف في المبرد للحصول على قطارة خالصة.',
      },
    ],
    observations: [
      {
        fr: 'En filtration, des gouttes limpides tombent de l’entonnoir dans l’erlenmeyer pendant que la boue s’accumule sur le filtre.',
        ar: 'أثناء الترشيح، تسقط قطرات صافية من القمع نحو الحوجلة بينما يتجمع الطين فوق ورق الترشيح.',
      },
      {
        fr: 'En distillation, l’ébullition produit de la vapeur qui se recondense en eau pure dans le tube réfrigérant.',
        ar: 'أثناء التقطير، ينتج الغليان بخاراً يتكاثف مجدداً إلى ماء خالص داخل الأنبوب المبرد.',
      },
    ],
    interpretations: [
      {
        fr: 'Les pores microscopiques du papier filtre bloquent les grains solides mais laissent passer l’eau et les sels dissous.',
        ar: 'تحجز المسام المجهرية لورق الترشيح الحبيبات الصلبة وتسمح بمرور الماء والأملاح المذابة.',
      },
      {
        fr: 'Seule la distillation sépare l’eau des sels minéraux dissous car leurs températures d’ébullition sont très différentes.',
        ar: 'التقطير وحده يفصل الماء عن الأملاح المعدنية المذابة لاختلاف درجات غليانها.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionner Filtration et pousser l’avancement jusqu’à 100 % pour recueillir 200 mL de filtrat limpide.',
        ar: 'اختيار الترشيح ورفع التقدم إلى 100 % للحصول على 200 mL من الرشاحة الصافية.',
      },
      {
        fr: 'Comparer la pureté finale obtenue entre Décantation, Filtration et Distillation.',
        ar: 'مقارنة نسبة النقاوة النهائية بين التصفيق والترشيح والتقطير.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment appelle-t-on le liquide limpide recueilli dans l’erlenmeyer après une filtration ?',
          ar: 'ماذا نسمي السائل الصافي المحصل عليه في الحوجلة بعد عملية الترشيح؟',
        },
        options: [
          { fr: 'Le résidu', ar: 'الحثالة' },
          { fr: 'Le filtrat', ar: 'الرشاحة' },
          { fr: 'Le distillat', ar: 'القطارة' },
          { fr: 'Le précipité', ar: 'الراسب' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le liquide clair qui traverse le papier filtre s’appelle le filtrat ; le solide retenu est le résidu.',
          ar: 'يسمى السائل الصافي الذي يمر عبر ورق الترشيح بالرشاحة، أما الصلب المحجوز فيسمى الحثالة.',
        },
      },
      {
        question: {
          fr: 'Quelle technique permet d’obtenir de l’eau pure à partir d’eau salée (mélange homogène) ?',
          ar: 'ما التقنية التي تمكّن من الحصول على ماء خالص انطلاقاً من ماء مالح (خليط متجانس)؟',
        },
        options: [
          { fr: 'La décantation seule', ar: 'التصفيق فقط' },
          { fr: 'La filtration sur papier filtre', ar: 'الترشيح عبر ورق الترشيح' },
          { fr: 'La distillation', ar: 'التقطير' },
          { fr: 'L’agitation mécanique', ar: 'التحريك الميكانيكي' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Le sel dissous traverse le papier filtre : il faut vaporiser puis condenser l’eau par distillation.',
          ar: 'يمر الملح المذاب عبر ورق الترشيح، لذلك يجب تبخير الماء ثم تكثيفه بالتقطير.',
        },
      },
    ],
  },

  // =========================================================================
  // 5. AIR-PRESSURE
  // =========================================================================
  'air-pressure': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '6AP / 1AC (BIOF)',
    objectives: [
      {
        fr: 'Connaître la composition volumique approximative de l’air : 78 % de diazote (N₂) et 21 % de dioxygène (O₂).',
        ar: 'معرفة التركيب الحجمي التقريبي للهواء: 78 % ثنائي الآزوت (N₂) و 21 % ثنائي الأكسجين (O₂).',
      },
      {
        fr: 'Mettre en évidence la compressibilité et l’expansibilité d’un gaz à l’aide d’une seringue et d’un manomètre.',
        ar: 'إبراز خاصيتي انضغاط وتوسع الغازات باستعمال محقنة ومانومتر.',
      },
      {
        fr: 'Appliquer la loi de Boyle-Mariotte à température constante : P · V = P₀ · V₀ = constante.',
        ar: 'تطبيق قانون بويل-ماريوط عند درجة حرارة ثابتة: P · V = P₀ · V₀ = ثابتة.',
      },
    ],
    summary: {
      fr: 'L’air est un mélange homogène gazeux composé d’environ 78 % de diazote (N₂), 21 % de dioxygène (O₂) et 1 % d’autres gaz. Comme tous les gaz, il est compressible et expansible. À température constante, la pression P et le volume V d’un gaz emprisonné vérifient la loi de Boyle-Mariotte : P · V = constante.',
      ar: 'الهواء خليط غازي متجانس يتكون من نحو 78 % ثنائي الآزوت (N₂) و 21 % ثنائي الأكسجين (O₂) و 1 % غازات أخرى. وهو قابل للانضغاط والتوسع، ويحقق عند درجة حرارة ثابتة قانون بويل-ماريوط: P · V = ثابتة.',
    },
    keyPoints: [
      {
        fr: 'Unité SI de pression : le Pascal (Pa) ; on utilise souvent l’hectopascal (1 hPa = 100 Pa) et le bar (1 bar = 1000 hPa).',
        ar: 'الوحدة العالمية للضغط هي الباسكال (Pa)، ونستعمل كثيراً الهكتوباسكال (hPa) والبار (1 bar = 1000 hPa).',
      },
      {
        fr: 'Pression atmosphérique normale au niveau de la mer : P₀ ≈ 1013 hPa.',
        ar: 'الضغط الجوي العادي عند مستوى سطح البحر: P₀ ≈ 1013 hPa.',
      },
      {
        fr: 'Loi de Boyle-Mariotte : P · V = P₀ · V₀ ⇒ si V diminue de moitié, P double.',
        ar: 'قانون بويل-ماريوط: P · V = P₀ · V₀ ⇐ إذا تقلص الحجم إلى النصف تضاعف الضغط.',
      },
      {
        fr: 'Interprétation microscopique : la pression résulte des chocs incessants des molécules (N₂, O₂) contre les parois.',
        ar: 'التفسير المجهري: ينتج الضغط عن التصادمات المستمرة لجزيئات الهواء (N₂ و O₂) مع الجدران.',
      },
    ],
    observations: [
      {
        fr: 'En poussant le piston (V passe de 60 mL à 30 mL), les molécules N₂ et O₂ se resserrent et le manomètre grimpe à 2026 hPa.',
        ar: 'عند دفع المكبس (من 60 mL إلى 30 mL)، تتقارب جزيئات N₂ و O₂ ويرتفع المانومتر إلى 2026 hPa.',
      },
      {
        fr: 'Sur le graphe P(V), le point de fonctionnement décrit une hyperbole décroissante.',
        ar: 'على المنحنى P(V)، ترسم نقطة التشغيل هذلولاً تناقصياً.',
      },
    ],
    interpretations: [
      {
        fr: 'Le nombre de molécules emprisonnées reste constant : réduire l’espace disponible augmente directement la fréquence des chocs par unité de surface.',
        ar: 'يبقى عدد الجزيئات المحبوسة ثابتاً، لذا فإن تقليص الفضاء المتاح يرفع مباشرة وتيرة التصادمات على الجدران.',
      },
    ],
    toTest: [
      {
        fr: 'Vérifier que le produit P · V reste égal à 60,78 kPa·mL pour V = 30 mL, 60 mL et 100 mL.',
        ar: 'التحقق من بقاء الجداء P · V مساوياً لـ 60,78 kPa·mL عند 30 mL و 60 mL و 100 mL.',
      },
      {
        fr: 'Ajuster V pour atteindre une pression voisine de 2000 hPa (~2 bar).',
        ar: 'ضبط الحجم V لبلوغ ضغط قريب من 2000 hPa (~2 bar).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un volume V₀ = 60 mL d’air à 1013 hPa est comprimé à température constante jusqu’à V = 30 mL. Quelle est la nouvelle pression P ?',
          ar: 'نضغط حجماً V₀ = 60 mL من الهواء عند 1013 hPa بثبات درجة الحرارة حتى يصبح V = 30 mL. ما الضغط الجديد P؟',
        },
        options: [
          { fr: '506,5 hPa', ar: '506,5 hPa' },
          { fr: '1013 hPa', ar: '1013 hPa' },
          { fr: '2026 hPa', ar: '2026 hPa' },
          { fr: '3039 hPa', ar: '3039 hPa' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D’après P · V = P₀ · V₀ : P = (1013 × 60) / 30 = 2026 hPa.',
          ar: 'حسب قانون بويل-ماريوط: P = (1013 × 60) / 30 = 2026 hPa.',
        },
      },
      {
        question: {
          fr: 'Quels sont les deux principaux gaz constituant l’air atmosphérique ?',
          ar: 'ما هما الغازان الرئيسيان المكونان للهواء الجوي؟',
        },
        options: [
          { fr: '78 % dioxygène (O₂) et 21 % diazote (N₂)', ar: '78 % ثنائي الأكسجين و 21 % ثنائي الآزوت' },
          { fr: '78 % diazote (N₂) et 21 % dioxygène (O₂)', ar: '78 % ثنائي الآزوت و 21 % ثنائي الأكسجين' },
          { fr: '50 % dioxyde de carbone et 50 % eau', ar: '50 % ثنائي أكسيد الكربون و 50 % ماء' },
          { fr: '99 % hydrogène et 1 % hélium', ar: '99 % هيدروجين و 1 % هيليوم' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’air contient environ 78 % de diazote (N₂), 21 % de dioxygène (O₂) et 1 % d’autres gaz (argon, CO₂…).',
          ar: 'يتكون الهواء من حوالي 78 % ثنائي الآزوت (N₂) و 21 % ثنائي الأكسجين (O₂) و 1 % غازات أخرى.',
        },
      },
    ],
  },

  // =========================================================================
  // 6. ATOMS-MOLECULES
  // =========================================================================
  'atoms-molecules': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: '2AC / 3AC / TC (TCS, TCT)',
    objectives: [
      {
        fr: 'Décrire la constitution d’un atome : noyau central (protons + neutrons) et nuage électronique.',
        ar: 'وصف بنية الذرة: نواة مركزية (بروتونات + نيوترونات) وسحابة إلكترونية.',
      },
      {
        fr: 'Établir la structure électronique en couches (K), (L), (M) pour les éléments de Z = 1 à Z = 18.',
        ar: 'كتابة البنية الإلكترونية وفق الطبقات (K) و (L) و (M) للعناصر من Z = 1 إلى Z = 18.',
      },
      {
        fr: 'Relier la neutralité électrique de l’atome à Q_noyau = +Z·e et Q_électrons = −Z·e.',
        ar: 'ربط التعادل الكهربائي للذرة بالعلاقتين Q_noyau = +Z·e و Q_électrons = −Z·e.',
      },
    ],
    summary: {
      fr: 'Un atome est constitué d’un noyau central chargé positivement (+Z·e), regroupant Z protons et N = A − Z neutrons, autour duquel gravitent Z électrons de charge totale −Z·e. Les électrons se répartissent sur des couches électroniques successives : K (2 e⁻ max), L (8 e⁻ max) puis M (8 e⁻ max pour Z ≤ 18).',
      ar: 'تتكون الذرة من نواة مركزية موجبة الشحنة (+Z·e) تضم Z بروتون و N = A − Z نيوترون، وتدور حولها Z إلكترون شحنتها الإجمالية −Z·e. تتوزع الإلكترونات على طبقات متتالية: K (حد أقصى 2) و L (حد أقصى 8) ثم M.',
    },
    keyPoints: [
      {
        fr: 'Numéro atomique Z = nombre de protons = nombre d’électrons d’un atome neutre.',
        ar: 'العدد الذري Z = عدد البروتونات = عدد الإلكترونات في الذرة المتعادلة.',
      },
      {
        fr: 'Nombre de masse A = Z + N (nombre total de nucléons dans le noyau).',
        ar: 'عدد الكتلة A = Z + N (العدد الإجمالي للنويات داخل النواة).',
      },
      {
        fr: 'Règles de remplissage : (K)² puis (L)⁸ puis (M)⁸ (ex. Carbone Z = 6 : (K)² (L)⁴ ; Oxygène Z = 8 : (K)² (L)⁶).',
        ar: 'قواعد الملء: (K)² ثم (L)⁸ ثم (M)⁸ (مثل الكربون Z = 6: (K)² (L)⁴ والأكسجين Z = 8: (K)² (L)⁶).',
      },
      {
        fr: 'La couche externe (électrons de valence) gouverne les propriétés chimiques et la formation des liaisons.',
        ar: 'تتحكم الطبقة الخارجية (إلكترونات التكافؤ) في الخصائص الكيميائية وتكوين الروابط.',
      },
    ],
    observations: [
      {
        fr: 'En augmentant Z de 1 à 18, les orbites K, L puis M apparaissent successivement dès que la couche précédente est saturée.',
        ar: 'عند رفع Z من 1 إلى 18، تظهر المدارات K ثم L ثم M فور تشبع الطبقة السابقة.',
      },
      {
        fr: 'Le graphe du nombre d’électrons externes montre une périodicité nette (retour à 1 pour Li Z = 3 et Na Z = 11).',
        ar: 'يُظهر منحنى إلكترونات الطبقة الخارجية دورية واضحة (العودة إلى 1 عند الليثيوم Z = 3 والصوديوم Z = 11).',
      },
    ],
    interpretations: [
      {
        fr: 'Les gaz nobles (He : K², Ne : K²L⁸, Ar : K²L⁸M⁸) ont leur couche externe saturée, ce qui explique leur grande stabilité chimique.',
        ar: 'تتميز الغازات النادرة (He و Ne و Ar) بطبقة خارجية مشبعة مما يفسر استقرارها الكيميائي الكبير.',
      },
    ],
    toTest: [
      {
        fr: 'Observer Z = 6 (Carbone) puis Z = 8 (Oxygène) et vérifier leurs couches externes L⁴ et L⁶.',
        ar: 'ملاحظة Z = 6 (الكربون) ثم Z = 8 (الأكسجين) والتحقق من طبقتيهما الخارجيتين L⁴ و L⁶.',
      },
      {
        fr: 'Tester Z = 10 (Néon) et Z = 18 (Argon) pour observer des couches externes saturées à 8 électrons.',
        ar: 'تجربة Z = 10 (النيون) و Z = 18 (الأرغون) لملاحظة طبقات خارجية مشبعة بـ 8 إلكترونات.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la structure électronique de l’atome d’oxygène (Z = 8) ?',
          ar: 'ما البنية الإلكترونية لذرة الأكسجين (Z = 8)؟',
        },
        options: [
          { fr: '(K)² (L)⁴', ar: '(K)² (L)⁴' },
          { fr: '(K)² (L)⁶', ar: '(K)² (L)⁶' },
          { fr: '(K)² (L)⁸', ar: '(K)² (L)⁸' },
          { fr: '(K)⁴ (L)⁴', ar: '(K)⁴ (L)⁴' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La couche K accueille au maximum 2 électrons ; il reste 8 − 2 = 6 électrons sur la couche L, soit (K)² (L)⁶.',
          ar: 'تتسع الطبقة K لإلكترونين على الأكثر، ويبقى 8 − 2 = 6 إلكترونات على الطبقة L أي (K)² (L)⁶.',
        },
      },
      {
        question: {
          fr: 'Un atome de sodium possède Z = 11 protons et A = 23 nucléons. Combien contient-il de neutrons ?',
          ar: 'تملك ذرة الصوديوم Z = 11 بروتوناً و A = 23 نوية. كم عدد النيوترونات في نواتها؟',
        },
        options: [
          { fr: '11 neutrons', ar: '11 نيوتروناً' },
          { fr: '12 neutrons', ar: '12 نيوتروناً' },
          { fr: '23 neutrons', ar: '23 نيوتروناً' },
          { fr: '34 neutrons', ar: '34 نيوتروناً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le nombre de neutrons vaut N = A − Z = 23 − 11 = 12 neutrons.',
          ar: 'عدد النيوترونات هو N = A − Z = 23 − 11 = 12 نيوتروناً.',
        },
      },
    ],
  },

  // =========================================================================
  // 7. ION-TESTS
  // =========================================================================
  'ion-tests': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (BIOF)',
    objectives: [
      {
        fr: 'Reconnaître les ions métalliques Cu²⁺, Fe²⁺, Fe³⁺ et Zn²⁺ par l’ajout d’une solution d’hydroxyde de sodium (soude NaOH).',
        ar: 'الكشف عن الأيونات الفلزية Cu²⁺ و Fe²⁺ و Fe³⁺ و Zn²⁺ بإضافة محلول هيدروكسيد الصوديوم (الصودا NaOH).',
      },
      {
        fr: 'Reconnaître les ions chlorure Cl⁻ par l’ajout d’une solution de nitrate d’argent (AgNO₃).',
        ar: 'الكشف عن أيونات الكلورور Cl⁻ بإضافة محلول نترات الفضة (AgNO₃).',
      },
      {
        fr: 'Écrire l’équation de précipitation correspondant à chaque test positif.',
        ar: 'كتابة معادلة الترسيب الموافقة لكل رائز إيجابي.',
      },
    ],
    summary: {
      fr: 'Les tests d’identification des ions en solution aqueuse reposent sur la formation d’un précipité solide de couleur caractéristique. La soude (NaOH, source d’ions OH⁻) identifie Cu²⁺ (bleu), Fe²⁺ (vert), Fe³⁺ (rouille) et Zn²⁺ (blanc). Le nitrate d’argent (AgNO₃, source d’ions Ag⁺) identifie Cl⁻ par un précipité blanc d’AgCl qui noircit à la lumière.',
      ar: 'تعتمد روائز الكشف عن الأيونات في محلول مائي على تكون راسب صلب ذي لون مميز. يكشف محلول الصودا (NaOH) عن Cu²⁺ (أزرق) و Fe²⁺ (أخضر) و Fe³⁺ (صدئي) و Zn²⁺ (أبيض)، بينما يكشف محلول نترات الفضة (AgNO₃) عن Cl⁻ بتكون راسب أبيض من AgCl يسودّ بالضوء.',
    },
    keyPoints: [
      {
        fr: 'Cu²⁺ + 2 OH⁻ → Cu(OH)₂ ↓ : précipité bleu.',
        ar: 'Cu²⁺ + 2 OH⁻ → Cu(OH)₂ ↓ : راسب أزرق.',
      },
      {
        fr: 'Fe²⁺ + 2 OH⁻ → Fe(OH)₂ ↓ (vert)  |  Fe³⁺ + 3 OH⁻ → Fe(OH)₃ ↓ (rouille).',
        ar: 'Fe²⁺ + 2 OH⁻ → Fe(OH)₂ ↓ (أخضر)  |  Fe³⁺ + 3 OH⁻ → Fe(OH)₃ ↓ (صدئي).',
      },
      {
        fr: 'Zn²⁺ + 2 OH⁻ → Zn(OH)₂ ↓ : précipité blanc gélatineux.',
        ar: 'Zn²⁺ + 2 OH⁻ → Zn(OH)₂ ↓ : راسب أبيض هلامي.',
      },
      {
        fr: 'Ag⁺ + Cl⁻ → AgCl ↓ : précipité blanc qui noircit à la lumière.',
        ar: 'Ag⁺ + Cl⁻ → AgCl ↓ : راسب أبيض يسودّ عند تعرضه للضوء.',
      },
    ],
    observations: [
      {
        fr: 'Dès que la pipette verse le bon réactif dans le tube sélectionné, un précipité coloré se forme et décante au fond.',
        ar: 'فور سكب الكاشف المناسب بالماصة في الأنبوب المختار، يتكون راسب ملون ويترسب في القعر.',
      },
      {
        fr: 'Si l’on verse de la soude sur Cl⁻ (ou AgNO₃ sur Cu²⁺), aucun précipité caractéristique n’apparaît.',
        ar: 'إذا سكبنا الصودا على Cl⁻ (أو AgNO₃ على Cu²⁺)، لا يظهر أي راسب مميز.',
      },
    ],
    interpretations: [
      {
        fr: 'Les hydroxydes métalliques et le chlorure d’argent sont très peu solubles dans l’eau : ils précipitent dès que les ions réactifs se rencontrent.',
        ar: 'هيدروكسيدات الفلزات وكلورور الفضة ضعيفة الذوبان جداً في الماء، لذا تترسب فور التقاء الأيونات المتفاعلة.',
      },
    ],
    toTest: [
      {
        fr: 'Tester les 4 cations métalliques avec la soude (NaOH) et noter la couleur de chaque précipité.',
        ar: 'اختبار الكاتيونات الفلزية الأربعة بمحلول الصودا (NaOH) وتدوين لون كل راسب.',
      },
      {
        fr: 'Sélectionner l’ion Cl⁻ et ajouter du nitrate d’argent (AgNO₃) pour observer le précipité blanc d’AgCl.',
        ar: 'اختيار الأيون Cl⁻ وإضافة نترات الفضة (AgNO₃) لملاحظة الراسب الأبيض AgCl.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la couleur du précipité formé lorsqu’on ajoute de la soude (NaOH) dans une solution contenant des ions Fe³⁺ ?',
          ar: 'ما لون الراسب المتكون عند إضافة محلول الصودا (NaOH) إلى محلول يحتوي على أيونات Fe³⁺؟',
        },
        options: [
          { fr: 'Bleu', ar: 'أزرق' },
          { fr: 'Vert', ar: 'أخضر' },
          { fr: 'Rouille (orangé-brun)', ar: 'صدئي (برتقالي-بني)' },
          { fr: 'Blanc', ar: 'أبيض' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Les ions fer III (Fe³⁺) réagissent avec OH⁻ pour former un précipité couleur rouille d’hydroxyde de fer III : Fe(OH)₃.',
          ar: 'تتفاعل أيونات الحديد III (Fe³⁺) مع OH⁻ لتكوين راسب صدئي اللون من هيدروكسيد الحديد III : Fe(OH)₃.',
        },
      },
      {
        question: {
          fr: 'Quel réactif permet de détecter la présence d’ions chlorure Cl⁻ dans une eau ?',
          ar: 'ما الكاشف الذي يمكّن من الكشف عن وجود أيونات الكلورور Cl⁻ في الماء؟',
        },
        options: [
          { fr: 'L’eau distillée', ar: 'الماء المقطر' },
          { fr: 'La soude (NaOH)', ar: 'محلول الصودا (NaOH)' },
          { fr: 'Le nitrate d’argent (AgNO₃)', ar: 'محلول نترات الفضة (AgNO₃)' },
          { fr: 'L’acide chlorhydrique (HCl)', ar: 'حمض الكلوريدريك (HCl)' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Les ions Ag⁺ du nitrate d’argent réagissent avec Cl⁻ pour donner un précipité blanc d’AgCl.',
          ar: 'تتفاعل أيونات Ag⁺ في نترات الفضة مع Cl⁻ لتعطي راسباً أبيض من كلورور الفضة AgCl.',
        },
      },
    ],
  },
};

export const COMPLETE_A_REAL_WORLD: Record<string, RealWorldApp> = {
  // 1. MAGNET-PROPERTIES
  'magnet-properties': {
    title: {
      fr: 'Orientation d’un randonneur dans le Haut Atlas avec une boussole',
      ar: 'توجيه متجول في الأطلس الكبير باستعمال البوصلة',
    },
    context: {
      fr: 'Un randonneur près du Toubkal utilise sa boussole pour s’orienter, puis vérifie l’attraction magnétique forte entre deux aimants de son kit de secours (pôles opposés N–S rapprochés).',
      ar: 'يستعمل متجول قرب قمة توبقال بوصلته لتحديد الاتجاه، ثم يتحقق من قوة التجاذب المغناطيسي القوي بين مغناطيسي عدة النجاة (قطبان مختلفان N–S متقاربان).',
    },
    challenge: {
      fr: 'Placez les deux aimants en attraction (pôles opposés N–S) et rapprochez-les à une distance d ≤ 5 cm pour obtenir une interaction magnétique forte et aligner la boussole.',
      ar: 'ضع المغناطيسين في وضعية تجاذب (أقطاب مختلفة N–S) وقرّبهما إلى مسافة d ≤ 5 cm للحصول على قوة مغناطيسية قوية ومحاذاة البوصلة.',
    },
    presetParams: { dist: 16, orientation: 1 },
    checkGoal: (params) => {
      const dist = params.dist ?? 16;
      const orientation = Math.round(params.orientation ?? 1);
      const passed = orientation === 0 && dist <= 5;
      return {
        passed,
        message: passed
          ? {
              fr: `Bravo ! En attraction N–S à d = ${dist} cm, la force atteint ${(120 / (dist * dist)).toFixed(2)} N et la boussole s’aligne parfaitement.`,
              ar: `أحسنت! في وضعية التجاذب N–S عند d = ${dist} cm، تبلغ القوة ${(120 / (dist * dist)).toFixed(2)} N وتصطف البوصلة بدقة.`,
            }
          : {
              fr: `Réglez l’orientation sur Pôles opposés N–S (Attraction) et réduisez la distance à d ≤ 5 cm (actuellement d = ${dist} cm).`,
              ar: `اضبط الأقطاب على وضعية التجاذب N–S وقلّص المسافة إلى d ≤ 5 cm (حالياً d = ${dist} cm).`,
            },
      };
    },
  },

  // 2. THERMOMETER-HEAT
  'thermometer-heat': {
    title: {
      fr: 'Préparer un bain tiède confortable à domicile',
      ar: 'تحضير حمام دافئ مريح في المنزل',
    },
    context: {
      fr: 'Pour préparer un bain tiède sans risque de brûlure, on mélange de l’eau chaude du chauffe-eau avec de l’eau froide du robinet afin d’obtenir une température agréable entre 36 °C et 40 °C.',
      ar: 'لتحضير حمام دافئ دون خطر الحرق، نمزج الماء الساخن القادم من السخان بالماء البارد للحصول على درجة حرارة مريحة بين 36 °C و 40 °C.',
    },
    challenge: {
      fr: 'Ajustez les masses m₁, m₂ et/ou les températures T₁, T₂ pour que la température d’équilibre Tf du bain soit comprise entre 36 °C et 40 °C.',
      ar: 'اضبط الكتلتين m₁ و m₂ أو درجتي الحرارة T₁ و T₂ حتى تصبح درجة حرارة التوازن Tf محصورة بين 36 °C و 40 °C.',
    },
    presetParams: { T1: 80, T2: 20, m1: 300, m2: 100 },
    checkGoal: (params) => {
      const T1 = params.T1 ?? 80;
      const T2 = params.T2 ?? 20;
      const m1 = Math.max(1, params.m1 ?? 300);
      const m2 = Math.max(1, params.m2 ?? 100);
      const Tf = (m1 * T1 + m2 * T2) / (m1 + m2);
      const passed = Tf >= 36 && Tf <= 40;
      return {
        passed,
        message: passed
          ? {
              fr: `Parfait ! Le bain est à la température idéale Tf = ${Tf.toFixed(1)} °C (dans [36 ; 40] °C).`,
              ar: `ممتاز! درجة حرارة الحمام مثالية: Tf = ${Tf.toFixed(1)} °C (داخل المجال [36 ; 40] °C).`,
            }
          : {
              fr: `Actuellement Tf = ${Tf.toFixed(1)} °C (${Tf > 40 ? 'trop chaud' : 'trop froid'}). Visez entre 36 °C et 40 °C.`,
              ar: `حالياً Tf = ${Tf.toFixed(1)} °C (${Tf > 40 ? 'ساخن جداً' : 'بارد جداً'}). استهدف المجال بين 36 °C و 40 °C.`,
            },
      };
    },
  },

  // 3. MATTER-MIXTURES
  'matter-mixtures': {
    title: {
      fr: 'Reconnaître un mélange hétérogène décantable en cuisine',
      ar: 'تحديد خليط غير متجانس قابل للتصفيق في المطبخ',
    },
    context: {
      fr: 'Lors de la préparation d’une vinaigrette ou du lavage d’eau sableuse, seuls les mélanges hétérogènes laissés au repos se séparent naturellement en deux phases distinctes.',
      ar: 'عند تحضير صلصة بالزيت والماء أو ترك ماء رملي في حالة سكون، وحدها الخلائط غير المتجانسة تنفصل طبيعياً إلى طورين متمايزين.',
    },
    challenge: {
      fr: 'Sélectionnez un mélange hétérogène (Eau + Huile ou Eau + Sable) et arrêtez complètement l’agitateur (0 %) pour observer la décantation nette en deux phases.',
      ar: 'اختر خليطاً غير متجانس (ماء + زيت أو ماء + رمل) وأوقف المحرك تماماً (0 %) لملاحظة التصفيق الواضح إلى طورين.',
    },
    presetParams: { mix: 0, stir: 80 },
    checkGoal: (params) => {
      const mix = Math.round(params.mix ?? 0);
      const stir = Math.round(params.stir ?? 80);
      const passed = mix >= 2 && stir === 0;
      return {
        passed,
        message: passed
          ? {
              fr: 'Bravo ! Le mélange hétérogène au repos (0 %) est parfaitement décanté en deux phases visibles.',
              ar: 'أحسنت! الخليط غير المتجانس عند السكون (0 %) مصفّق بوضوح إلى طورين مرئيين.',
            }
          : {
              fr: 'Choisissez un mélange hétérogène (Eau + Huile ou Eau + Sable) et ramenez l’agitation à 0 %.',
              ar: 'اختر خليطاً غير متجانس (ماء + زيت أو ماء + رمل) واضبط سرعة التحريك على 0 %.',
            },
      };
    },
  },

  // 4. MIXTURE-SEPARATION
  'mixture-separation': {
    title: {
      fr: 'Clarifier une eau boueuse d’oued par filtration complète',
      ar: 'تصفية مياه وادٍ عكرة بواسطة الترشيح الكامل',
    },
    context: {
      fr: 'Après de fortes pluies, l’eau d’un oued est chargée de boue en suspension. Dans une station de traitement, la filtration sur milieu poreux permet d’obtenir rapidement une eau limpide.',
      ar: 'بعد أمطار غزيرة، تصبح مياه الوادي محملة بالطين العالق. في محطة المعالجة، يمكّن الترشيح عبر وسط مسامي من الحصول بسرعة على ماء صافٍ.',
    },
    challenge: {
      fr: 'Choisissez la technique de Filtration et menez l’opération jusqu’à un avancement d’au moins 90 % pour recueillir un filtrat limpide.',
      ar: 'اختر تقنية الترشيح وواصل العملية حتى يبلغ التقدم 90 % على الأقل للحصول على رشاحة صافية.',
    },
    presetParams: { method: 0, progress: 20 },
    checkGoal: (params) => {
      const method = Math.round(params.method ?? 0);
      const progress = params.progress ?? 20;
      const passed = method === 1 && progress >= 90;
      return {
        passed,
        message: passed
          ? {
              fr: `Excellent ! Filtration achevée à ${progress} % : l’eau boueuse est transformée en filtrat limpide.`,
              ar: `ممتاز! اكتمل الترشيح بنسبة ${progress} % وتحولت المياه العكرة إلى رشاحة صافية.`,
            }
          : {
              fr: 'Sélectionnez la Filtration et augmentez l’avancement à au moins 90 %.',
              ar: 'اختر تقنية الترشيح وارفع تقدم العملية إلى 90 % على الأقل.',
            },
      };
    },
  },

  // 5. AIR-PRESSURE
  'air-pressure': {
    title: {
      fr: 'Gonfler un pneu de vélo à la pression recommandée (~2 bar)',
      ar: 'نفخ إطار دراجة هوائية إلى الضغط الموصى به (~2 bar)',
    },
    context: {
      fr: 'Avec une pompe à vélo (qui fonctionne comme une seringue), on comprime l’air ambiant pour atteindre environ 2000 hPa (2,0 bar), pression idéale pour un pneu de VTT.',
      ar: 'بواسطة مضخة دراجة (تعمل مثل المحقنة)، نضغط الهواء الجوي لبلوغ نحو 2000 hPa (2,0 bar)، وهو الضغط المثالي لإطار الدراجة.',
    },
    challenge: {
      fr: 'Comprimez l’air dans la seringue en réduisant le volume V afin d’obtenir une pression P comprise entre 1950 hPa et 2150 hPa.',
      ar: 'اضغط الهواء داخل المحقنة بتقليص الحجم V حتى يبلغ الضغط P قيمة محصورة بين 1950 hPa و 2150 hPa.',
    },
    presetParams: { V: 60 },
    checkGoal: (params) => {
      const V = Math.max(20, params.V ?? 60);
      const P = (1013 * 60) / V;
      const passed = P >= 1950 && P <= 2150;
      return {
        passed,
        message: passed
          ? {
              fr: `Bravo ! À V = ${V} mL, la pression vaut P = ${P.toFixed(0)} hPa (${(P / 1000).toFixed(2)} bar) : le pneu est parfaitement gonflé !`,
              ar: `أحسنت! عند V = ${V} mL يبلغ الضغط P = ${P.toFixed(0)} hPa (${(P / 1000).toFixed(2)} bar)، فالإطار منفوخ بشكل مثالي!`,
            }
          : {
              fr: `Pression actuelle P = ${P.toFixed(0)} hPa (objectif : entre 1950 et 2150 hPa, soit V ≈ 30 mL).`,
              ar: `الضغط الحالي P = ${P.toFixed(0)} hPa (الهدف: بين 1950 و 2150 hPa أي V ≈ 30 mL).`,
            },
      };
    },
  },

  // 6. ATOMS-MOLECULES
  'atoms-molecules': {
    title: {
      fr: 'Identifier l’atome d’Oxygène (indispensable à l’eau et à la respiration)',
      ar: 'تحديد ذرة الأكسجين (الضرورية للماء والتنفس)',
    },
    context: {
      fr: 'L’oxygène constitue 21 % de l’air que nous respirons et entre dans la formule de la molécule d’eau (H₂O). Sa couche externe compte 6 électrons (L⁶).',
      ar: 'يشكل الأكسجين 21 % من الهواء الذي نتنفسه ويدخل في صيغة جزيئة الماء (H₂O)، وتضم طبقته الخارجية 6 إلكترونات (L⁶).',
    },
    challenge: {
      fr: 'Configurez le numéro atomique Z pour construire l’atome d’Oxygène (Z = 8, structure électronique (K)² (L)⁶).',
      ar: 'اضبط العدد الذري Z لبناء ذرة الأكسجين (Z = 8، البنية الإلكترونية (K)² (L)⁶).',
    },
    presetParams: { Z: 6 },
    checkGoal: (params) => {
      const z = Math.round(params.Z ?? 6);
      const passed = z === 8;
      return {
        passed,
        message: passed
          ? {
              fr: 'Bravo ! Vous avez configuré l’atome d’Oxygène O (Z = 8) de structure électronique (K)² (L)⁶.',
              ar: 'أحسنت! لقد بنيت ذرة الأكسجين O (Z = 8) ذات البنية الإلكترونية (K)² (L)⁶.',
            }
          : {
              fr: `Actuellement Z = ${z}. Ajustez le numéro atomique jusqu’à Z = 8 pour obtenir l’Oxygène (O).`,
              ar: `حالياً Z = ${z}. اضبط العدد الذري على Z = 8 للحصول على ذرة الأكسجين (O).`,
            },
      };
    },
  },

  // 7. ION-TESTS
  'ion-tests': {
    title: {
      fr: 'Contrôle qualité : détecter les ions chlorure Cl⁻ dans une eau de puits',
      ar: 'مراقبة الجودة: الكشف عن أيونات الكلورور Cl⁻ في ماء بئر',
    },
    context: {
      fr: 'Un laboratoire d’analyse contrôle la salinité d’une eau de puits en recherchant la présence d’ions chlorure (Cl⁻) à l’aide du réactif spécifique adapté.',
      ar: 'يراقب مختبر للتحاليل ملوحة ماء بئر عبر البحث عن وجود أيونات الكلورور (Cl⁻) باستعمال الكاشف النوعي المناسب.',
    },
    challenge: {
      fr: 'Sélectionnez l’échantillon contenant les ions chlorure Cl⁻ puis ajoutez le réactif détecteur approprié (Nitrate d’argent AgNO₃) pour faire apparaître le précipité blanc d’AgCl.',
      ar: 'اختر العينة التي تحتوي على أيونات الكلورور Cl⁻ ثم أضف الكاشف المناسب (نترات الفضة AgNO₃) لإظهار الراسب الأبيض AgCl.',
    },
    presetParams: { ion: 0, reagent: 0 },
    checkGoal: (params) => {
      const ion = Math.round(params.ion ?? 0);
      const reagent = Math.round(params.reagent ?? 0);
      const passed = ion === 4 && reagent === 2;
      return {
        passed,
        message: passed
          ? {
              fr: 'Test validé ! Ag⁺ + Cl⁻ → AgCl ↓ : le précipité blanc confirme la présence d’ions chlorure Cl⁻ dans l’eau de puits.',
              ar: 'نجح الرائز! Ag⁺ + Cl⁻ → AgCl ↓: يؤكد الراسب الأبيض وجود أيونات الكلورور Cl⁻ في ماء البئر.',
            }
          : {
              fr: 'Sélectionnez l’ion Cl⁻ dans le tube puis versez le Nitrate d’argent (AgNO₃).',
              ar: 'اختر الأيون Cl⁻ في الأنبوب ثم أضف محلول نترات الفضة (AgNO₃).',
            },
      };
    },
  },
};
