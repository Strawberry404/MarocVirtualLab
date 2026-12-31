import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE8_C_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. OBJECT-FALL-DISCOVERY (1AP — S2)
  // ============================================================================
  'object-fall-discovery': {
    officialFile: 'docs/curriculum/primaire/1ap.md',
    stream: '1AP (Éveil Scientifique)',
    objectives: [
      {
        fr: 'Observer que tout objet lâché sans soutien tombe toujours verticalement vers le bas (vers le sol).',
        ar: 'ملاحظة أن كل جسم يُحرَّر دون سند يسقط دائماً عمودياً نحو الأسفل (نحو الأرض).',
      },
      {
        fr: 'Distinguer le maintien en hauteur (action de la main) et la chute spontanée dès le lâcher.',
        ar: 'التمييز بين إمساك الجسم في العلو (تأثير اليد) وسقوطه التلقائي فور تحريره.',
      },
      {
        fr: 'Comparer la chute d’objets usuels dans l’air : une pomme ou une balle en bois tombent plus vite qu’une plume légère.',
        ar: 'مقارنة سقوط أجسام مألوفة في الهواء: تسقط التفاحة أو الكرة الخشبية أسرع من الريشة الخفيفة.',
      },
    ],
    summary: {
      fr: 'Lorsqu’on soulève un objet (pomme, balle en bois ou plume), la main exerce une force vers le haut qui le maintient immobile. Dès qu’on lâche l’objet, il tombe spontanément suivant une ligne verticale vers le bas, attiré par la Terre. Plus la hauteur de lâcher est grande, plus la chute dure longtemps et plus l’objet arrive vite au sol. Dans l’air, la plume très légère est fortement freinée et descend doucement en flottant.',
      ar: 'عندما نرفع جسماً (تفاحة أو كرة خشبية أو ريشة) تمسكه اليد وتمنعه من السقوط. وفور تحريره يسقط الجسم تلقائياً وفق خط عمودي نحو الأسفل بسبب جذب الأرض. وكلما زاد ارتفاع السقوط زادت مدة السقوط وسرعة الوصول إلى الأرض. وفي الهواء تتأثر الريشة الخفيفة جداً بكبح الهواء فتهبط ببطء.',
    },
    keyPoints: [
      {
        fr: 'Sans soutien, tous les objets tombent verticalement vers le bas (vers le sol) : c’est l’attraction de la Terre.',
        ar: 'بدون سند تسقط جميع الأجسام عمودياً نحو الأسفل (نحو الأرض) بفعل جاذبية الأرض.',
      },
      {
        fr: 'Pour empêcher un objet de tomber ou pour le faire monter, il faut exercer un effort vers le haut (ex. la main).',
        ar: 'لمنع جسم من السقوط أو لرفعه نحو الأعلى يجب بذل جهد نحو الأعلى (مثل اليد).',
      },
      {
        fr: 'Plus la hauteur de départ h est élevée, plus le temps de chute et la vitesse d’arrivée au sol augmentent.',
        ar: 'كلما كان ارتفاع الانطلاق h أكبر ازدادت مدة السقوط وسرعة ارتطام الجسم بالأرض.',
      },
      {
        fr: 'Dans l’air, la pomme et la balle en bois tombent presque ensemble, tandis que la plume est ralentie par l’air.',
        ar: 'في الهواء تسقط التفاحة والكرة الخشبية معاً تقريباً، بينما يُبطئ الهواء سقوط الريشة.',
      },
    ],
    observations: [
      {
        fr: 'En mode « Tenue en main », l’objet reste fixe à la hauteur choisie et sa vitesse est nulle (0,00 m/s).',
        ar: 'في وضعية «ممسوكة باليد» يبقى الجسم ثابتاً في الارتفاع المختار وتكون سرعته منعدمة (0,00 m/s).',
      },
      {
        fr: 'Dès qu’on passe sur « Lâchée », la pomme descend droit le long de la verticale graduée et atteint le tapis en 0,64 s depuis 2,0 m.',
        ar: 'فور اختيار «محرّرة» تهبط التفاحة مباشرة وفق العمودي المدرج وتصل إلى البساط في 0,64 s من علو 2,0 m.',
      },
      {
        fr: 'À hauteur égale (2,0 m), la plume met plus du double de temps (1,40 s) en ondulant doucement dans l’air.',
        ar: 'من نفس الارتفاع (2,0 m) تستغرق الريشة أكثر من ضعف المدة (1,40 s) وهي تتهادى بلطف في الهواء.',
      },
    ],
    interpretations: [
      {
        fr: 'La Terre exerce sur chaque objet une attraction dirigée verticalement vers le bas : c’est pourquoi les objets ne montent jamais seuls.',
        ar: 'تُمارس الأرض على كل جسم قوة جذب موجهة عمودياً نحو الأسفل، ولذلك لا تصعد الأجسام تلقائياً أبداً.',
      },
      {
        fr: 'La grande surface légère de la plume s’appuie sur l’air comme un petit parachute, ce qui limite sa vitesse maximale.',
        ar: 'تستند المساحة الواسعة والخفيفة للريشة على الهواء كمظلة صغيرة، مما يحد من سرعتها القصوى.',
      },
    ],
    toTest: [
      {
        fr: 'Lâcher la pomme de 1,0 m puis de 3,0 m : observer que la vitesse d’impact augmente nettement.',
        ar: 'حرّر التفاحة من علو 1,0 m ثم من 3,0 m ولاحظ الارتفاع الواضح لسرعة الوصول إلى الأرض.',
      },
      {
        fr: 'Comparer à h = 2,0 m la courbe h(t) de la pomme rouge avec celle de la plume légère.',
        ar: 'قارن عند h = 2,0 m بين منحنى h(t) للتفاحة الحمراء ومنحنى الريشة الخفيفة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans quelle direction tombe un objet que l’on lâche dans les airs sans le pousser ?',
          ar: 'في أي منحى يسقط جسم نحرّره في الهواء دون دفعه؟',
        },
        options: [
          { fr: 'Verticalement vers le bas, vers le sol', ar: 'عمودياً نحو الأسفل، نحو الأرض' },
          { fr: 'Verticalement vers le haut, vers le ciel', ar: 'عمودياً نحو الأعلى، نحو السماء' },
          { fr: 'Horizontalement sur le côté', ar: 'أفقياً نحو الجانب' },
          { fr: 'Il reste suspendu immobile en l’air', ar: 'يبقى معلقاً ساكناً في الهواء' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Tout objet lâché sans soutien est attiré par la Terre et tombe verticalement vers le bas.',
          ar: 'كل جسم محرَّر دون سند تجذبه الأرض فيسقط عمودياً نحو الأسفل.',
        },
      },
      {
        question: {
          fr: 'Depuis une même hauteur de 2,0 m dans l’air, pourquoi la plume arrive-t-elle après la pomme rouge ?',
          ar: 'من نفس الارتفاع 2,0 m في الهواء، لماذا تصل الريشة بعد التفاحة الحمراء؟',
        },
        options: [
          { fr: 'Parce que l’air freine fortement la plume légère', ar: 'لأن الهواء يكبح الريشة الخفيفة بقوة' },
          { fr: 'Parce que la Terre n’attire pas les plumes', ar: 'لأن الأرض لا تجذب الريش' },
          { fr: 'Parce que la plume monte d’abord avant de tomber', ar: 'لأن الريشة تصعد أولاً قبل أن تسقط' },
          { fr: 'Parce que la pomme est rouge', ar: 'لأن لون التفاحة أحمر' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La résistance de l’air freine beaucoup plus la plume légère et étalée que la pomme compacte.',
          ar: 'تؤثر مقاومة الهواء بقوة أكبر على الريشة الخفيفة المنبسطة مقارنة بالتفاحة المتراصة.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. PARTICLE-MODEL-STATES (1AC — S1)
  // ============================================================================
  'particle-model-states': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Représenter les états solide, liquide et gazeux à l’aide du modèle particulaire (sphères identiques et indéformables).',
        ar: 'تمثيل الحالات الصلبة والسائلة والغازية باستعمال النموذج الدقائقي (كرات متماثلة غير قابلة للتشويه).',
      },
      {
        fr: 'Interpréter la forme propre des solides, la fluidité des liquides et l’expansibilité des gaz par l’ordre et l’agitation des particules.',
        ar: 'تفسير الشكل الخاص للصلب وجريان السائل وتوسع الغاز انطلاقاً من انتظام واضطراب الدقائق.',
      },
      {
        fr: 'Expliquer pourquoi seul l’état gazeux est compressible (présence de vide entre les particules) alors que solides et liquides sont incompressibles.',
        ar: 'تفسير قابلية انضغاط الغازات (وجود فراغ بين الدقائق) وعدم قابلية انضغاط الأجسام الصلبة والسائلة.',
      },
    ],
    summary: {
      fr: 'Le modèle particulaire décrit la matière comme constituée d’un très grand nombre de particules minuscules, identiques et indéformables, dont le nombre N reste constant lors d’une transformation physique. Dans un solide, les particules sont compactes, ordonnées et vibrent sur place (forme et volume propres). Dans un liquide, elles restent compactes mais sont désordonnées et glissent les unes sur les autres. Dans un gaz, elles sont très espacées et agitées : on peut donc réduire le volume au piston (compressibilité) en rapprochant les particules, ce qui augmente la pression.',
      ar: 'يصف النموذج الدقائقي المادة بأنها مكوَّنة من عدد كبير جداً من الدقائق المجهرية المتماثلة وغير القابلة للتشويه، ويبقى عددها N ثابتاً. في الحالة الصلبة تكون الدقائق متراصة ومنتظمة وتهتز في مواضعها. في الحالة السائلة تكون متراصة ولكن غير منتظمة وتنزلق فوق بعضها. أما في الحالة الغازية فتكون متباعدة جداً ومضطربة، مما يسمح بضغط الغاز وتقليص حجمه بالمكبس مع ارتفاع الضغط.',
    },
    keyPoints: [
      {
        fr: 'État solide : particules compactes, liées et ordonnées → forme propre, volume propre, incompressible.',
        ar: 'الحالة الصلبة: دقائق متراصة ومرتبطة ومنتظمة ← شكل خاص وحجم خاص وغير قابل للانضغاط.',
      },
      {
        fr: 'État liquide : particules compactes mais désordonnées et mobiles → coule, pas de forme propre, incompressible.',
        ar: 'الحالة السائلة: دقائق متراصة وغير منتظمة وتنزلق ← سائل جارٍ بدون شكل خاص وغير قابل للانضغاط.',
      },
      {
        fr: 'État gazeux : particules très dispersées, libres et très agitées → compressible et expansible.',
        ar: 'الحالة الغازية: دقائق متباعدة وحرة ومضطربة جداً ← قابل للانضغاط والتوسع.',
      },
      {
        fr: 'Lors d’une compression de gaz, le nombre de particules N ne change pas : seul l’espacement moyen diminue et les chocs sur les parois augmentent.',
        ar: 'أثناء انضغاط الغاز لا يتغير عدد الدقائق N، بل يتقلص التباعد بينها وتزداد تصادماتها مع الجدران.',
      },
    ],
    observations: [
      {
        fr: 'En poussant le curseur de compression sur le solide ou le liquide, le piston reste bloqué car il n’existe presque aucun vide entre les particules.',
        ar: 'عند محاولة ضغط الصلب أو السائل يتوقف المكبس لأن الدقائق متلامسة تقريباً ولا يوجد فراغ بينها.',
      },
      {
        fr: 'En mode gaz, le piston descend librement jusqu’à −60 % : les 27 particules s’entrechoquent plus vite contre les parois et la pression atteint 2,50 bar.',
        ar: 'في حالة الغاز ينزل المكبس بحرية حتى −60%، فتتصادم الدقائق الـ 27 بوتيرة أسرع مع الجدران ويبلغ الضغط 2,50 bar.',
      },
    ],
    interpretations: [
      {
        fr: 'La compressibilité d’un gaz prouve l’existence d’espaces vides importants entre ses particules.',
        ar: 'تثبت قابلية انضغاط الغاز وجود فراغات كبيرة بين دقائقه.',
      },
      {
        fr: 'Plus le volume offert au gaz est réduit, plus la fréquence des chocs sur la paroi augmente, donc plus la pression P s’élève.',
        ar: 'كلما تقلّص الحجم المتاح للغاز ازداد تردد تصادمات الدقائق مع الجدران فارتفع الضغط P.',
      },
    ],
    toTest: [
      {
        fr: 'Essayer de comprimer le liquide à 40 % et constater que le piston reste bloqué (incompressible).',
        ar: 'جرّب ضغط السائل بنسبة 40% ولاحظ بقاء المكبس متوقفاً (غير قابل للانضغاط).',
      },
      {
        fr: 'Passer au gaz et comprimer à 50 % : vérifier que la pression double exactement à 2,00 bar.',
        ar: 'انتقل إلى الغاز واضغطه بنسبة 50% وتحقق من تضاعف الضغط بالضبط إلى 2,00 bar.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment sont disposées les particules dans un liquide selon le modèle particulaire ?',
          ar: 'كيف تكون الدقائق مرتبة في الجسم السائل حسب النموذج الدقائقي؟',
        },
        options: [
          { fr: 'Compactes (proches) mais désordonnées et capables de glisser', ar: 'متراصة (متقاربة) ولكن غير منتظمة وتنزلق فوق بعضها' },
          { fr: 'Compactes, fixes et parfaitement ordonnées', ar: 'متراصة وثابتة ومنتظمة تماماً' },
          { fr: 'Très dispersées avec beaucoup de vide entre elles', ar: 'متباعدة جداً وبينها فراغات كبيرة' },
          { fr: 'Totalement immobiles sans aucune agitation', ar: 'ساكنة كلياً دون أي حركة' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Dans un liquide, les particules restent proches (d’où l’incompressibilité) mais désordonnées et glissantes (d’où la fluidité).',
          ar: 'في السائل تبقى الدقائق متقاربة (غير قابل للانضغاط) لكنها غير منتظمة وتنزلق فوق بعضها (سائل جارٍ).',
        },
      },
      {
        question: {
          fr: 'Que devient le nombre de particules N d’un gaz enfermé lorsqu’on le comprime de moitié dans une seringue bouchée ?',
          ar: 'كيف يتغير عدد دقائق N لغاز محجوز داخل محقنة مغلقة عند ضغطه إلى النصف؟',
        },
        options: [
          { fr: 'Il reste strictement constant (conservation de la matière)', ar: 'يبقى ثابتاً تماماً (انحفاظ المادة)' },
          { fr: 'Il diminue de moitié', ar: 'ينخفض إلى النصف' },
          { fr: 'Il double', ar: 'يتضاعف' },
          { fr: 'Les particules disparaissent dans le vide', ar: 'تختفي الدقائق في الفراغ' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Aucune particule ne sort ni n’entre : seul l’espace entre les particules diminue et la pression augmente.',
          ar: 'لا تدخل ولا تخرج أي دقيقة: فقط تتقارب الدقائق فيما بينها ويرتفع الضغط.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. CHEMICAL-DANGERS-RECYCLING (3AC — S1)
  // ============================================================================
  'chemical-dangers-recycling': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Identifier les gaz toxiques libérés par la combustion sauvage des matières plastiques : HCl (PVC), HCN (Nylon) et CO (Polystyrène).',
        ar: 'التعرف على الغازات السامة المنبعثة عن الحرق العشوائي للبلاستيك: HCl (PVC)، وHCN (النايلون)، وCO (البوليستيرين).',
      },
      {
        fr: 'Évaluer les dangers sanitaires et environnementaux liés aux déchets non dégradables et à leur incinération.',
        ar: 'تقييم الأخطار الصحية والبيئية المرتبطة بالنفايات غير القابلة للتحلل وحرقها العشوائي.',
      },
      {
        fr: 'Justifier l’intérêt du tri sélectif et du recyclage (plastiques, verre, aluminium) pour protéger la santé et l’atmosphère.',
        ar: 'تبرير أهمية الفرز الانتقائي وإعادة التدوير (البلاستيك، الزجاج، الألمنيوم) لحماية الصحة والغلاف الجوي.',
      },
    ],
    summary: {
      fr: 'Les matériaux organiques synthétiques (plastiques) facilitent notre quotidien mais mettent des siècles à se dégrader dans la nature. Leur incinération sauvage est extrêmement dangereuse : la combustion du PVC (qui contient du chlore Cl) dégage du chlorure d’hydrogène HCl (gaz acide corrosif), celle du Nylon (contenant de l’azote N) libère du cyanure d’hydrogène HCN (gaz mortel), et la combustion incomplète du polystyrène PS produit du monoxyde de carbone CO (gaz inodore et asphyxiant). Le tri sélectif et le recyclage (notamment du verre et de l’aluminium recyclables à l’infini) éliminent ces émissions toxiques.',
      ar: 'تُسهّل المواد العضوية المصنّعة (البلاستيك) حياتنا اليومية لكنها تستغرق قروناً لتتحلل في الطبيعة. ويُعد حرقها العشوائي بالغ الخطورة: فاحتراق PVC (الغني بالكلور Cl) ينتج غاز كلورور الهيدروجين HCl الحمضي الآكل، واحتراق النايلون (المحتوي على الآزوت N) يُطلق غاز سيانور الهيدروجين HCN القاتل، بينما يُنتج الاحتراق غير الكامل للبوليستيرين PS غاز أحادي أكسيد الكربون CO الخانق. أما الفرز وإعادة التدوير فيمنعان هذه الغازات السامة ويحافظان على الموارد.',
    },
    keyPoints: [
      {
        fr: 'Combustion du PVC → dégagement de chlorure d’hydrogène HCl (gaz toxique, acide et corrosif pour les voies respiratoires).',
        ar: 'احتراق PVC ← انبعاث غاز كلورور الهيدروجين HCl (غاز سام وحمضي يخرّب الجهاز التنفسي).',
      },
      {
        fr: 'Combustion du Nylon (polyamide) → dégagement de cyanure d’hydrogène HCN (gaz extrêmement mortel).',
        ar: 'احتراق النايلون (بولي أميد) ← انبعاث غاز سيانور الهيدروجين HCN (غاز قاتل شديد السمية).',
      },
      {
        fr: 'Combustion incomplète du Polystyrène (PS) → monoxyde de carbone CO (gaz incolore, inodore et asphyxiant).',
        ar: 'الاحتراق غير الكامل للبوليستيرين PS ← أحادي أكسيد الكربون CO (غاز عديم اللون والرائحة وخانق).',
      },
      {
        fr: 'Le tri sélectif et le recyclage (verre, aluminium, plastiques triés) suppriment les gaz toxiques et économisent l’énergie et les matières premières.',
        ar: 'يزيل الفرز والتدوير (الزجاج، الألمنيوم، البلاستيك) الغازات السامة ويوفر الطاقة والمواد الأولية.',
      },
    ],
    observations: [
      {
        fr: 'En mode « Incinération sauvage », un panache de fumée toxique s’élève au-dessus du foyer et le capteur d’air passe en alerte rouge (84 % à 98 % de danger pour les plastiques).',
        ar: 'في وضعية «الحرق العشوائي» يتصاعد عمود دخان سام فوق النار وينتقل جهاز مراقبة الهواء إلى الإنذار الأحمر (84% إلى 98% خطر للبلاستيك).',
      },
      {
        fr: 'En basculant vers « Tri & Recyclage », le feu s’éteint, les déchets rejoignent les bacs colorés, les émissions toxiques tombent à 0 et la végétation reprend sa vigueur.',
        ar: 'عند التحول إلى «فرز وتدوير» تنطفئ النار وتُفرز النفايات في الحاويات الملونة فتنعدم الغازات السامة (0) وتنتعش الطبيعة.',
      },
    ],
    interpretations: [
      {
        fr: 'La nature du gaz toxique dépend directement des atomes présents dans le polymère : Cl dans le PVC → HCl ; N dans le Nylon → HCN.',
        ar: 'تعتمد طبيعة الغاز السام مباشرة على الذرات المكوّنة للبوليمير: ذرة Cl في PVC تُنتج HCl، وذرة N في النايلون تُنتج HCN.',
      },
      {
        fr: 'Le graphique compare l’indice de pollution : la courbe verte du recyclage reste systématiquement très en dessous de la courbe rouge d’incinération.',
        ar: 'يُظهر المبيان أن منحنى التدوير الأخضر يظل دائماً أدنى بكثير من منحنى الحرق العشوائي الأحمر.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer les gaz dégagés lors de l’incinération du PVC, du Nylon et du Polystyrène PS.',
        ar: 'قارن الغازات المنبعثة أثناء حرق كل من PVC والنايلون والبوليستيرين PS.',
      },
      {
        fr: 'Activer « Tri & Recyclage » sur le Verre / Aluminium pour atteindre un score écologique de 98/100.',
        ar: 'فعّل «فرز وتدوير» على الزجاج والألمنيوم لتحقيق نقطة إيكولوجية تبلغ 98/100.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quel gaz toxique et corrosif est spécifiquement libéré lors de la combustion du plastique PVC ?',
          ar: 'ما الغاز السام والحمضي الذي ينبعث تحديداً عند احتراق بلاستيك PVC؟',
        },
        options: [
          { fr: 'Le chlorure d’hydrogène (HCl)', ar: 'كلورور الهيدروجين (HCl)' },
          { fr: 'Le dioxygène pur (O₂)', ar: 'ثنائي الأوكسجين الخالص (O₂)' },
          { fr: 'Le diazote (N₂)', ar: 'ثنائي الآزوت (N₂)' },
          { fr: 'La vapeur d’eau uniquement', ar: 'بخار الماء فقط' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le PVC (polychlorure de vinyle) contient des atomes de chlore (Cl) qui forment du chlorure d’hydrogène (HCl) en brûlant.',
          ar: 'يحتوي PVC على ذرات الكلور (Cl) التي تتفاعل عند الاحتراق لتنتج غاز كلورور الهيدروجين (HCl).',
        },
      },
      {
        question: {
          fr: 'Quel gaz hautement mortel provient de la combustion du Nylon (polyamide) ?',
          ar: 'ما الغاز القاتل الشديد السمية الناتج عن احتراق النايلون (بولي أميد)؟',
        },
        options: [
          { fr: 'Le cyanure d’hydrogène (HCN)', ar: 'سيانور الهيدروجين (HCN)' },
          { fr: 'L’hélium (He)', ar: 'الهيليوم (He)' },
          { fr: 'Le dihydrogène (H₂)', ar: 'ثنائي الهيدروجين (H₂)' },
          { fr: 'Le dioxyde de soufre uniquement', ar: 'ثنائي أكسيد الكبريت فقط' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'En raison des atomes d’azote présents dans le Nylon, sa combustion libère du cyanure d’hydrogène (HCN), poison violent.',
          ar: 'بسبب وجود ذرات الآزوت في النايلون ينتج عن احتراقه غاز سيانور الهيدروجين (HCN) السام جداً.',
        },
      },
    ],
  },

  // ============================================================================
  // 4. ELECTRIC-ENERGY-BILLING (3AC — S2)
  // ============================================================================
  'electric-energy-billing': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Connaître et appliquer la relation E = P · t (en Joules, en Wh et en kWh) avec 1 Wh = 3600 J et 1 kWh = 1000 Wh.',
        ar: 'معرفة وتطبيق العلاقة E = P · t (بالجول وWh وkWh) مع 1 Wh = 3600 J و 1 kWh = 1000 Wh.',
      },
      {
        fr: 'Exploiter le compteur électrique à disque grâce à la relation E = n · C (où C est la constante du compteur en Wh/tr).',
        ar: 'استغلال العداد الكهربائي ذي القرص عبر العلاقة E = n · C (حيث C ثابتة العداد بـ Wh/tr).',
      },
      {
        fr: 'Calculer la consommation domestique en kWh et estimer le coût d’une facture d’électricité.',
        ar: 'حساب الاستهلاك المنزلي بـ kWh وتقدير تكلفة فاتورة الكهرباء.',
      },
    ],
    summary: {
      fr: 'L’énergie électrique E consommée par un appareil de puissance P pendant une durée t est donnée par E = P · t. Dans le Système International, E s’exprime en Joules (J) lorsque P est en Watts (W) et t en secondes (s). Pour les factures domestiques, on utilise le wattheure (1 Wh = 3600 J) et le kilowattheure (1 kWh = 1000 Wh = 3,6 × 10⁶ J). Dans une maison, le compteur électrique enregistre cette énergie grâce à un disque tournant caractérisé par sa constante C (en Wh/tr) : E = n · C.',
      ar: 'تُعطى الطاقة الكهربائية E المستهلكة من طرف جهاز قدرته P خلال مدة اشتغال t بالعلاقة E = P · t. في النظام العالمي تُقاس E بالجول (J) عندما تكون P بالواط (W) وt بالثانية (s). أما في الفواتير المنزلية فتُستعمل وحدة الواط-ساعة (1 Wh = 3600 J) والكيلواط-ساعة (1 kWh = 1000 Wh). ويقيس العداد الكهربائي هذه الطاقة بعدد دورات القرص n وفق العلاقة E = n · C حيث C ثابتة العداد.',
    },
    keyPoints: [
      {
        fr: 'Relation fondamentale : E = P · t (avec J = W · s et Wh = W · h).',
        ar: 'العلاقة الأساسية: E = P · t (مع J = W · s و Wh = W · h).',
      },
      {
        fr: 'Conversions clés : 1 Wh = 3600 J et 1 kWh = 1000 Wh = 3,6 MJ.',
        ar: 'تحويلات أساسية: 1 Wh = 3600 J و 1 kWh = 1000 Wh = 3,6 MJ.',
      },
      {
        fr: 'Compteur à disque : E (Wh) = n × C, donc le nombre de tours vaut n = E / C.',
        ar: 'العداد ذو القرص: E (Wh) = n × C، ومنه عدد الدورات n = E / C.',
      },
      {
        fr: 'Plus la puissance P branchée est élevée, plus le disque du compteur tourne vite et plus la facture grimpe.',
        ar: 'كلما كانت القدرة P المشغّلة أكبر دار قرص العداد بسرعة أكبر وارتفعت قيمة الفاتورة.',
      },
    ],
    observations: [
      {
        fr: 'Lorsqu’on augmente la puissance P de 150 W à 2500 W, le repère rouge du disque métallique du compteur accélère spectaculairement et les résistances chauffantes rougissent.',
        ar: 'عند رفع القدرة P من 150 W إلى 2500 W تتسارع العلامة الحمراء على قرص العداد بوضوح وتتوهج المقاومات الحرارية.',
      },
      {
        fr: 'En passant la constante du compteur de C = 2 Wh/tr à C = 4 Wh/tr pour la même énergie E, le nombre de tours n est divisé par 2.',
        ar: 'عند تغيير ثابتة العداد من C = 2 Wh/tr إلى C = 4 Wh/tr لنفس الطاقة E، ينقسم عدد الدورات n على 2.',
      },
    ],
    interpretations: [
      {
        fr: 'Les deux droites E(t) et n(t) passent par l’origine : à puissance constante, l’énergie et le nombre de tours sont strictement proportionnels au temps.',
        ar: 'يمر المستقيمان E(t) و n(t) من الأصل: عند قدرة ثابتة تتناسب الطاقة وعدد الدورات طردياً مع الزمن.',
      },
      {
        fr: 'Réduire la durée d’utilisation d’un appareil de forte puissance (fer, chauffe-eau) permet d’économiser directement des kWh sur la facture.',
        ar: 'يساعد تقليص مدة تشغيل الأجهزة ذات القدرة الكبيرة (المكواة، السخان) على توفير مباشر لـ kWh في الفاتورة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler P = 2000 W et t = 30 min avec C = 2 Wh/tr : vérifier que E = 1000 Wh = 1,00 kWh et n = 500 tours.',
        ar: 'اضبط P = 2000 W و t = 30 min مع C = 2 Wh/tr وتحقق من أن E = 1000 Wh = 1,00 kWh و n = 500 دورة.',
      },
      {
        fr: 'Passer à C = 4 Wh/tr sans changer P ni t : vérifier que E reste 1000 Wh mais que n passe à 250 tours.',
        ar: 'غيّر C إلى 4 Wh/tr دون تغيير P ولا t، وتحقق من بقاء E = 1000 Wh بينما يصبح n = 250 دورة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle énergie électrique consomme un appareil de puissance P = 1000 W fonctionnant pendant t = 30 min ?',
          ar: 'ما الطاقة الكهربائية التي يستهلكها جهاز قدرته P = 1000 W عند اشتغاله لمدة t = 30 min؟',
        },
        options: [
          { fr: '500 Wh (soit 0,5 kWh = 1,8 MJ)', ar: '500 Wh (أي 0,5 kWh = 1,8 MJ)' },
          { fr: '30 000 Wh (30 kWh)', ar: '30 000 Wh (30 kWh)' },
          { fr: '2000 Wh (2 kWh)', ar: '2000 Wh (2 kWh)' },
          { fr: '33,3 Wh', ar: '33,3 Wh' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Comme 30 min = 0,5 h, on a E = P × t = 1000 W × 0,5 h = 500 Wh = 0,5 kWh = 1 800 000 J.',
          ar: 'بما أن 30 min = 0,5 h فإن E = P × t = 1000 W × 0,5 h = 500 Wh = 0,5 kWh = 1 800 000 J.',
        },
      },
      {
        question: {
          fr: 'Un compteur de constante C = 4 Wh/tr effectue n = 250 tours. Quelle énergie électrique a été mesurée ?',
          ar: 'أنجز قرص عداد ثابتته C = 4 Wh/tr ما مجموعه n = 250 دورة. ما الطاقة الكهربائية المقاسة؟',
        },
        options: [
          { fr: '1000 Wh (1 kWh)', ar: '1000 Wh (1 kWh)' },
          { fr: '62,5 Wh', ar: '62,5 Wh' },
          { fr: '254 Wh', ar: '254 Wh' },
          { fr: '4000 Wh (4 kWh)', ar: '4000 Wh (4 kWh)' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après la formule du compteur : E = n × C = 250 tr × 4 Wh/tr = 1000 Wh = 1 kWh.',
          ar: 'حسب علاقة العداد: E = n × C = 250 tr × 4 Wh/tr = 1000 Wh = 1 kWh.',
        },
      },
    ],
  },
};

export const WAVE8_C_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. OBJECT-FALL-DISCOVERY — Lâcher une pomme depuis le haut d'un arbre
  // ============================================================================
  'object-fall-discovery': {
    title: {
      fr: 'Observer la chute verticale rapide d’une pomme depuis un pommier',
      ar: 'ملاحظة السقوط العمودي السريع لتفاحة من أعلى الشجرة',
    },
    context: {
      fr: 'Tu tiens actuellement une plume légère en main à seulement 1,0 m du sol : elle ne tombe pas encore !',
      ar: 'تمسك حالياً بيدك ريشة خفيفة على علو 1,0 m فقط: إنها لم تسقط بعد!',
    },
    challenge: {
      fr: 'Choisis la « Pomme rouge », place-la à une hauteur h ≥ 2,5 m puis sélectionne « Lâchée » pour observer sa chute rapide vers le bas.',
      ar: 'اختر «تفاحة حمراء»، ارفعها إلى ارتفاع h ≥ 2,5 m ثم اختر «محرّرة» لملاحظة سقوطها السريع نحو الأسفل.',
    },
    presetParams: { objectType: 2, heightM: 1.0, released: 0 },
    checkGoal: (params) => {
      const obj = Math.round(params.objectType ?? 2);
      const h = Math.max(0.5, Math.min(3.0, params.heightM ?? 1.0));
      const rel = Math.round(params.released ?? 0) === 1;
      if (obj === 0 && h >= 2.5 && rel) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! La pomme rouge lâchée de ${h.toFixed(2)} m tombe verticalement vers le bas et atteint le sol très rapidement !`,
            ar: `أحسنت! سقطت التفاحة الحمراء المحرّرة من علو ${h.toFixed(2)} m عمودياً نحو الأسفل بسرعة كبيرة!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : ${obj === 0 ? 'Pomme rouge' : obj === 1 ? 'Balle en bois' : 'Plume'}, h = ${h.toFixed(2)} m, ${rel ? 'Lâchée' : 'Tenue en main'}. Sélectionne la Pomme rouge à h ≥ 2,5 m et lâche-la !`,
          ar: `الحالي: ${obj === 0 ? 'تفاحة حمراء' : obj === 1 ? 'كرة خشبية' : 'ريشة'}، h = ${h.toFixed(2)} m، ${rel ? 'محرّرة' : 'ممسوكة'}. اختر التفاحة الحمراء عند h ≥ 2,5 m وحرّرها!`,
        },
      };
    },
  },

  // ============================================================================
  // 2. PARTICLE-MODEL-STATES — Prouver la compressibilité d'un gaz au piston
  // ============================================================================
  'particle-model-states': {
    title: {
      fr: 'Démontrer la compressibilité d’un gaz dans une pompe à vélo',
      ar: 'إثبات قابلية انضغاط الغاز داخل مضخة هواء',
    },
    context: {
      fr: 'L’enceinte contient actuellement un solide compact et ordonné (compression 0 %) : impossible de le comprimer !',
      ar: 'تحتوي الأسطوانة حالياً على جسم صلب متراص ومنتظم (انضغاط 0%): لا يمكن ضغطه أبداً!',
    },
    challenge: {
      fr: 'Passe à l’état « Gaz dispersé & agité » et pousse le piston jusqu’à une compression c ≥ 40 % pour doubler presque la pression.',
      ar: 'انتقل إلى حالة «غاز متباعد ومضطرب» وادفع المكبس إلى نسبة انضغاط c ≥ 40% لملاحظة تقارب الدقائق وارتفاع الضغط.',
    },
    presetParams: { state: 0, compression: 0 },
    checkGoal: (params) => {
      const st = Math.round(params.state ?? 0);
      const c = Math.max(0, Math.min(60, params.compression ?? 0));
      if (st === 2 && c >= 40) {
        const pBar = 1.0 / (1 - c / 100);
        return {
          passed: true,
          message: {
            fr: `Défi réussi ! Le gaz a été comprimé de ${c.toFixed(0)} % : les 27 particules se sont rapprochées et la pression atteint ${pBar.toFixed(2)} bar !`,
            ar: `نجاح! تم ضغط الغاز بنسبة ${c.toFixed(0)}%: تقاربت الدقائق الـ 27 وبلغ الضغط ${pBar.toFixed(2)} bar!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr:
            st !== 2
              ? 'Cet état est incompressible ! Sélectionne « Gaz dispersé & agité » puis pousse la compression à c ≥ 40 %.'
              : `Gaz sélectionné, mais compression actuelle c = ${c.toFixed(0)} % (< 40 %). Pousse encore le piston !`,
          ar:
            st !== 2
              ? 'هذه الحالة غير قابلة للانضغاط! اختر «غاز متباعد ومضطرب» ثم ارفع الانضغاط إلى c ≥ 40%.'
              : `تم اختيار الغاز، لكن الانضغاط الحالي c = ${c.toFixed(0)}% (< 40%). ادفع المكبس أكثر!`,
        },
      };
    },
  },

  // ============================================================================
  // 3. CHEMICAL-DANGERS-RECYCLING — Stopper l'émission de gaz toxique HCl
  // ============================================================================
  'chemical-dangers-recycling': {
    title: {
      fr: 'Protéger un quartier en stoppant l’incinération toxique du PVC',
      ar: 'حماية حي سكني بوقف الحرق السام لبلاستيك PVC',
    },
    context: {
      fr: 'Alerte pollution ! Des déchets en PVC brûlent à l’air libre : du gaz chlorhydrique HCl s’échappe et l’indice de danger atteint 94 % !',
      ar: 'تنبيه تلوث! تحترق نفايات PVC في الهواء الطلق مطلقة غاز HCl السام بمؤشر خطر يبلغ 94%!',
    },
    challenge: {
      fr: 'Remplace l’incinération sauvage par le « Tri & Recyclage » pour faire tomber les gaz toxiques à 0 et obtenir un score écologique ≥ 85/100 !',
      ar: 'استبدل الحرق العشوائي بـ «فرز وتدوير» لخفض الغازات السامة إلى 0 وتحقيق نقطة إيكولوجية ≥ 85/100!',
    },
    presetParams: { wasteType: 0, action: 0 },
    checkGoal: (params) => {
      const wasteIdx = Math.max(0, Math.min(3, Math.round(params.wasteType ?? 0)));
      const action = Math.round(params.action ?? 0);
      const recycleEco = [92, 90, 88, 98][wasteIdx];
      if (action === 1 && recycleEco >= 85) {
        return {
          passed: true,
          message: {
            fr: `Air purifié ! Grâce au tri & recyclage, 0 gaz toxique n’est émis et le score écologique grimpe à ${recycleEco}/100 !`,
            ar: `تمت تنقية الهواء! بفضل الفرز والتدوير انعدمت الغازات السامة (0) وارتفعت النقطة الإيكولوجية إلى ${recycleEco}/100!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: 'Les fumées toxiques polluent encore l’air ! Bascule le mode de traitement sur « Tri & Recyclage ».',
          ar: 'ما زال الدخان السام يلوث الهواء! حوّل طريقة المعالجة إلى «فرز وتدوير».',
        },
      };
    },
  },

  // ============================================================================
  // 4. ELECTRIC-ENERGY-BILLING — Calibrer une consommation exacte de 1,00 kWh
  // ============================================================================
  'electric-energy-billing': {
    title: {
      fr: 'Mesurer exactement 1,00 kWh (1000 Wh) au compteur électrique',
      ar: 'قياس استهلاك دقيق قدره 1,00 kWh (1000 Wh) على العداد الكهربائي',
    },
    context: {
      fr: 'Ton appareil réglé à 500 W pendant 15 min ne consomme que 125 Wh (0,125 kWh). Le technicien veut tester le compteur pour exactement 1,00 kWh !',
      ar: 'يستهلك جهازك المضبوط على 500 W لمدة 15 min طاقة قدرها 125 Wh فقط. يريد التقني اختبار العداد عند 1,00 kWh بالضبط!',
    },
    challenge: {
      fr: 'Ajuste la puissance P et la durée t pour que l’énergie consommée atteigne E = 1000 Wh = 1,00 kWh (tolérance 950 à 1050 Wh, ex. 2000 W × 30 min ou 1000 W × 60 min).',
      ar: 'اضبط القدرة P والمدة t حتى تبلغ الطاقة المستهلكة E = 1000 Wh = 1,00 kWh (بين 950 و 1050 Wh، مثلاً 2000 W × 30 min أو 1000 W × 60 min).',
    },
    presetParams: { powerW: 500, durationMin: 15, meterC: 0 },
    checkGoal: (params) => {
      const p = Math.max(100, Math.min(2500, params.powerW ?? 500));
      const tMin = Math.max(5, Math.min(120, params.durationMin ?? 15));
      const cVal = Math.round(params.meterC ?? 0) === 1 ? 4 : 2;
      const eWh = (p * tMin) / 60;
      const turns = eWh / cVal;
      if (eWh >= 950 && eWh <= 1050) {
        return {
          passed: true,
          message: {
            fr: `Test validé ! Avec ${p.toFixed(0)} W pendant ${tMin.toFixed(0)} min, E = ${eWh.toFixed(0)} Wh (${(eWh / 1000).toFixed(2)} kWh) et le compteur a effectué ${turns.toFixed(0)} tours !`,
            ar: `اختبار ناجح! بقدرة ${p.toFixed(0)} W خلال ${tMin.toFixed(0)} min تبلغ الطاقة E = ${eWh.toFixed(0)} Wh (${(eWh / 1000).toFixed(2)} kWh) وينجز العداد ${turns.toFixed(0)} دورة!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Énergie actuelle : E = ${eWh.toFixed(0)} Wh (objectif : 950–1050 Wh = 1,00 kWh). Essaie par exemple P = 1000 W pendant 60 min ou P = 2000 W pendant 30 min !`,
          ar: `الطاقة الحالية: E = ${eWh.toFixed(0)} Wh (الهدف: 950–1050 Wh = 1,00 kWh). جرّب مثلاً P = 1000 W لمدة 60 min أو P = 2000 W لمدة 30 min!`,
        },
      };
    },
  },
};
