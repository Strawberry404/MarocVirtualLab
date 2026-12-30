import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE6_PRIMAIRE_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. WATER-SOLID-PROPERTIES (1AP)
  // ============================================================================
  'water-solid-properties': {
    officialFile: 'docs/curriculum/primaire/1ap.md',
    stream: '1AP (Commun)',
    objectives: [
      {
        fr: 'Reconnaître qu’un liquide (l’eau) coule et prend la forme du récipient qui le contient.',
        ar: 'التعرف على أن السائل (الماء) يجري ويأخذ شكل الإناء الذي يوضع فيه.',
      },
      {
        fr: 'Observer que la surface libre de l’eau au repos est toujours plane et horizontale (0°), même lorsqu’on incline le récipient.',
        ar: 'ملاحظة أن السطح الحر للماء الساكن يكون دائماً مستوياً وأفقياً (0°) حتى عند إمالة الإناء.',
      },
      {
        fr: 'Distinguer un liquide d’un solide qui conserve sa forme propre et s’incline avec son support.',
        ar: 'التمييز بين السائل والجسم الصلب الذي يحتفظ بشكله الخاص ويميل مع الحامل.',
      },
    ],
    summary: {
      fr: 'L’eau est un liquide : elle n’a pas de forme propre et épouse la forme du bécher, du flacon conique ou de la cuvette dans laquelle on la verse. Lorsqu’elle est au repos, sa surface libre reste toujours horizontale (0°), même si l’on penche le récipient. À l’inverse, un cube en bois est un solide : on peut le saisir entre les doigts, sa forme ne change pas et il penche du même angle que le plateau.',
      ar: 'الماء جسم سائل ليس له شكل خاص، إذ يأخذ شكل الكأس أو الحوجلة أو الحوض الذي يُسكب فيه. وعندما يكون ساكناً يبقى سطحه الحر دائماً أفقياً (0°) حتى لو أملنا الإناء. أما المكعب الخشبي فهو جسم صلب يمكن مسكه بالأصابع، يحتفظ بشكله الخاص ويميل بنفس زاوية ميلان الحامل.',
    },
    keyPoints: [
      {
        fr: 'Un solide (cube en bois) possède une forme propre qui ne dépend pas du récipient.',
        ar: 'للجسم الصلب (مكعب خشبي) شكل خاص لا يتغير بتغير الإناء.',
      },
      {
        fr: 'Un liquide (eau) prend la forme du récipient qui le contient.',
        ar: 'يأخذ السائل (الماء) شكل الإناء الذي يحتويه.',
      },
      {
        fr: 'Au repos, la surface libre de l’eau est toujours plane et horizontale (θ_eau = 0°).',
        ar: 'عند السكون يكون السطح الحر للماء دائماً مستوياً وأفقياً (θ_eau = 0°).',
      },
      {
        fr: 'Transvaser 200 mL d’eau d’un bécher vers une cuvette large change la hauteur mais conserve le volume.',
        ar: 'نقل 200 mL من الماء من كأس إلى حوض واسع يغيّر الارتفاع لكنه يحفظ الحجم.',
      },
    ],
    observations: [
      {
        fr: 'En inclinant le plateau de −30° à +30°, le récipient et le cube en bois basculent, mais la ligne bleue de la surface d’eau reste parfaitement horizontale.',
        ar: 'عند إمالة اللوح من −30° إلى +30° يميل الإناء والمكعب الخشبي، بينما يبقى سطح الماء أفقياً تماماً.',
      },
      {
        fr: 'Sur le graphique, la courbe de l’eau est une droite horizontale à 0° tandis que celle du cube solide suit la diagonale θ_sol = θ.',
        ar: 'على المبيان، يكون منحنى سطح الماء مستقيماً أفقياً عند 0° بينما يتبع منحنى المكعب الصلب المستقيم θ_sol = θ.',
      },
    ],
    interpretations: [
      {
        fr: 'Les particules d’un liquide glissent librement les unes sur les autres sous l’effet de la gravité, ce qui maintient la surface horizontale.',
        ar: 'تنزلق جزيئات السائل بحرية تحت تأثير الجاذبية، مما يجعل السطح الحر أفقياً دائماً.',
      },
      {
        fr: 'Dans un solide, les constituants sont liés rigidement : l’objet ne coule pas et garde sa forme propre.',
        ar: 'في الجسم الصلب تكون مكوناته متماسكة، لذلك لا يجري ويحافظ على شكله الخاص.',
      },
    ],
    toTest: [
      {
        fr: 'Incliner le bécher à +25° puis −25° et vérifier que θ_eau reste égal à 0,0°.',
        ar: 'أمل الكأس بزاوية +25° ثم −25° وتأكد أن θ_eau تبقى مساوية لـ 0,0°.',
      },
      {
        fr: 'Passer du flacon conique à la cuvette large pour observer le changement de hauteur d’eau.',
        ar: 'انتقل من الحوجلة المخروطية إلى الحوض الواسع ولاحظ تغير ارتفاع الماء.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Lorsqu’on incline un verre d’eau calme de 20°, que devient sa surface libre ?',
          ar: 'عندما نميل كأس ماء ساكن بزاوية 20°، كيف يصبح سطحه الحر؟',
        },
        options: [
          { fr: 'Elle reste horizontale (0°)', ar: 'يبقى أفقياً (0°)' },
          { fr: 'Elle s’incline aussi de 20°', ar: 'يميل هو أيضاً بزاوية 20°' },
          { fr: 'Elle devient verticale (90°)', ar: 'يصبح عمودياً (90°)' },
          { fr: 'Elle s’incline de 40°', ar: 'يميل بزاوية 40°' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La surface libre d’un liquide au repos est toujours plane et horizontale, quelle que soit l’inclinaison du récipient.',
          ar: 'السطح الحر لأي سائل ساكن يكون دائماً مستوياً وأفقياً مهما كانت زاوية ميلان الإناء.',
        },
      },
      {
        question: {
          fr: 'Quelle propriété distingue un cube en bois (solide) de l’eau (liquide) ?',
          ar: 'ما الخاصية التي تميز المكعب الخشبي (صلب) عن الماء (سائل)؟',
        },
        options: [
          { fr: 'Le cube en bois a une forme propre', ar: 'للمكعب الخشبي شكل خاص به' },
          { fr: 'Le cube en bois prend la forme du récipient', ar: 'يأخذ المكعب الخشبي شكل الإناء' },
          { fr: 'L’eau a une forme propre invariable', ar: 'للماء شكل خاص لا يتغير' },
          { fr: 'L’eau ne coule pas', ar: 'الماء لا يجري' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Un solide conserve sa forme propre dans n’importe quel récipient, contrairement à un liquide qui épouse la forme du contenant.',
          ar: 'يحتفظ الجسم الصلب بشكله الخاص في أي إناء، بخلاف السائل الذي يأخذ شكل الإناء.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. SOUND-PROPAGATION-MEDIA (2AP)
  // ============================================================================
  'sound-propagation-media': {
    officialFile: 'docs/curriculum/primaire/2ap.md',
    stream: '2AP (Commun)',
    objectives: [
      {
        fr: 'Comprendre que le son nécessite un milieu matériel (gaz, liquide ou solide) pour se propager.',
        ar: 'فهم أن الصوت يحتاج إلى وسط مادي (غاز أو سائل أو صلب) لكي ينتشر.',
      },
      {
        fr: 'Constater que le son ne se propage pas dans le vide.',
        ar: 'استنتاج أن الصوت لا ينتشر في الفراغ.',
      },
      {
        fr: 'Comparer la vitesse de propagation du son dans l’air (340 m/s), l’eau (1500 m/s) et l’acier (5000 m/s).',
        ar: 'مقارنة سرعة انتشار الصوت في الهواء (340 m/s) والماء (1500 m/s) والفولاذ (5000 m/s).',
      },
    ],
    summary: {
      fr: 'Un son est produit par une vibration qui se transmet de proche en proche dans la matière. Sans matière — dans le vide — aucune onde sonore ne peut voyager : c’est le silence complet. Dans la matière, la vitesse dépend du milieu : environ 340 m/s dans l’air, 1500 m/s dans l’eau et jusqu’à 5000 m/s dans l’acier.',
      ar: 'ينتج الصوت عن اهتزاز ينتقل تدريجياً عبر المادة. وفي غياب المادة (في الفراغ) لا يمكن للصوت أن ينتشر فيسود الصمت التام. وتختلف سرعة الصوت حسب الوسط: نحو 340 m/s في الهواء، و1500 m/s في الماء، وتصل إلى 5000 m/s في الفولاذ.',
    },
    keyPoints: [
      {
        fr: 'Dans le vide (v = 0 m/s), le son ne se propage pas.',
        ar: 'في الفراغ (v = 0 m/s) لا ينتشر الصوت.',
      },
      {
        fr: 'Le son se propage plus vite dans l’eau (1500 m/s) que dans l’air (340 m/s).',
        ar: 'ينتشر الصوت في الماء (1500 m/s) أسرع منه في الهواء (340 m/s).',
      },
      {
        fr: 'Les solides rigides comme l’acier (5000 m/s) transmettent le son très rapidement.',
        ar: 'تنقل الأجسام الصلبة كالفولاذ (5000 m/s) الصوت بسرعة كبيرة جداً.',
      },
      {
        fr: 'Le temps de trajet vaut t = d / v : plus v est grand, plus t est court.',
        ar: 'مدة الانتشار تساوي t = d / v: كلما كبرت السرعة v قصرت المدة t.',
      },
    ],
    observations: [
      {
        fr: 'Sous la cloche à vide, le marteau de la sonnette frappe la cloche mais aucune onde n’atteint le récepteur.',
        ar: 'تحت ناقوس الفراغ، تضرب مطرقة الجرس لكن لا تصل أي موجة صوتية إلى المستقبل.',
      },
      {
        fr: 'Dans l’acier, les impulsions lumineuses atteignent le capteur presque instantanément par rapport à l’air.',
        ar: 'في الفولاذ تصل النبضات الصوتية إلى المستقبل بسرعة فائقة مقارنة بالهواء.',
      },
    ],
    interpretations: [
      {
        fr: 'Plus les particules d’un milieu sont proches et fortement liées (solide > liquide > gaz), plus la vibration se transmet vite.',
        ar: 'كلما كانت جزيئات الوسط متقاربة ومتماسكة أكثر (صلب > سائل > غاز)، انتقل الاهتزاز بسرعة أكبر.',
      },
      {
        fr: 'Dans l’espace (vide), les astronautes doivent utiliser la radio car le son ne peut pas s’y propager.',
        ar: 'في الفضاء (الفراغ)، يستعمل رواد الفضاء موجات الراديو لأن الصوت لا ينتشر في الفراغ.',
      },
    ],
    toTest: [
      {
        fr: 'Choisir le milieu « Vide » : observer que la vitesse vaut 0 m/s et le statut affiche « Silence ».',
        ar: 'اختر وسط «الفراغ» ولاحظ أن السرعة تساوي 0 m/s والحالة «صمت».',
      },
      {
        fr: 'Fixer d = 680 m et comparer le temps t dans l’air (2,00 s), l’eau (0,45 s) et l’acier (0,14 s).',
        ar: 'اضبط المسافة على 680 m وقارن المدة t في الهواء (2,00 s) والماء (0,45 s) والفولاذ (0,14 s).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans quel milieu le son ne peut-il PAS se propager ?',
          ar: 'في أي وسط لا يمكن للصوت أن ينتشر؟',
        },
        options: [
          { fr: 'Le vide', ar: 'الفراغ' },
          { fr: 'L’air', ar: 'الهواء' },
          { fr: 'L’eau', ar: 'الماء' },
          { fr: 'L’acier', ar: 'الفولاذ' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le son est une vibration mécanique qui a besoin d’un milieu matériel ; il ne traverse pas le vide.',
          ar: 'الصوت اهتزاز ميكانيكي يحتاج إلى وسط مادي، لذا لا ينتشر في الفراغ.',
        },
      },
      {
        question: {
          fr: 'Classe ces milieux du plus lent au plus rapide pour la propagation du son :',
          ar: 'رتّب هذه الأوساط من الأبطأ إلى الأسرع في نقل الصوت:',
        },
        options: [
          { fr: 'Air (340 m/s) < Eau (1500 m/s) < Acier (5000 m/s)', ar: 'الهواء (340) < الماء (1500) < الفولاذ (5000)' },
          { fr: 'Acier < Eau < Air', ar: 'الفولاذ < الماء < الهواء' },
          { fr: 'Eau < Air < Acier', ar: 'الماء < الهواء < الفولاذ' },
          { fr: 'Air = Eau = Acier', ar: 'الهواء = الماء = الفولاذ' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le son voyage plus vite dans les liquides que dans les gaz, et encore plus vite dans les solides comme l’acier.',
          ar: 'ينتشر الصوت في السوائل أسرع منه في الغازات، وفي الأجسام الصلبة كالفولاذ بسرعة أكبر بكثير.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. VERTICAL-UP-DOWN-MOTION (2AP)
  // ============================================================================
  'vertical-up-down-motion': {
    officialFile: 'docs/curriculum/primaire/2ap.md',
    stream: '2AP (Commun)',
    objectives: [
      {
        fr: 'Décrire les deux phases d’un lancer vertical : montée ralentie puis chute accélérée.',
        ar: 'وصف مرحلتي الرمي العمودي: صعود متباطئ ثم سقوط متسارع.',
      },
      {
        fr: 'Identifier l’instant du sommet où la vitesse s’annule (v = 0) et la hauteur atteint h_max.',
        ar: 'تحديد لحظة الوصول إلى القمة حيث تنعدم السرعة (v = 0) ويبلغ الارتفاع قيمته القصوى h_max.',
      },
      {
        fr: 'Vérifier la symétrie temporelle entre la montée et la descente (t_total = 2 · t_m).',
        ar: 'التحقق من تماثل مدة الصعود ومدة السقوط (t_total = 2 · t_m).',
      },
    ],
    summary: {
      fr: 'Lorsqu’on lance une balle verticalement vers le haut avec une vitesse v₀, la pesanteur terrestre la freine continuellement : elle ralentit jusqu’à s’arrêter un bref instant au sommet h_max = v₀²/(2g). Elle retombe ensuite en accélérant vers le sol et met exactement le même temps pour descendre que pour monter (t_m = v₀/g).',
      ar: 'عند رمي كرة عمودياً نحو الأعلى بسرعة بدئية v₀، تبطئها الجاذبية الأرضية تدريجياً حتى تتوقف لحظةً في القمة عند الارتفاع h_max = v₀²/(2g). بعد ذلك تسقط نحو الأرض بسرعة متزايدة وتستغرق في السقوط نفس مدة الصعود (t_m = v₀/g).',
    },
    keyPoints: [
      {
        fr: 'Pendant la montée, la balle ralentit ; au sommet, sa vitesse est nulle (v = 0 m/s).',
        ar: 'أثناء الصعود تتناقص سرعة الكرة، وعند القمة تنعدم سرعتها (v = 0 m/s).',
      },
      {
        fr: 'Pendant la descente, la balle accélère vers le sol sous l’action de la pesanteur.',
        ar: 'أثناء السقوط تتزايد سرعة الكرة نحو الأرض بفعل الجاذبية.',
      },
      {
        fr: 'La hauteur maximale augmente comme le carré de v₀ : h_max = v₀² / (2g).',
        ar: 'يتناسب الارتفاع الأقصى مع مربع السرعة البدئية: h_max = v₀² / (2g).',
      },
      {
        fr: 'Sans frottement de l’air, la masse de la balle ne modifie pas la hauteur maximale atteinte.',
        ar: 'بإهمال مقاومة الهواء، لا تؤثر كتلة الكرة في الارتفاع الأقصى الذي تبلغه.',
      },
    ],
    observations: [
      {
        fr: 'Les points stroboscopiques 3D sont espacés près du sol (vitesse élevée) et très rapprochés près du sommet (vitesse faible).',
        ar: 'النقط المتتالية للكرة تكون متباعدة قرب الأرض (سرعة كبيرة) ومتقاربة جداً قرب القمة (سرعة ضعيفة).',
      },
      {
        fr: 'La courbe h(t) est une parabole symétrique dont le sommet se trouve à t = t_m.',
        ar: 'منحنى الارتفاع h(t) عبارة عن قطع مكافئ متماثل قمته عند اللحظة t = t_m.',
      },
    ],
    interpretations: [
      {
        fr: 'La Terre attire en permanence la balle vers le bas, ce qui freine la montée et accélère la chute.',
        ar: 'تجذب الأرض الكرة باستمرار نحو الأسفل، مما يبطئ صعودها ويسرّع سقوطها.',
      },
      {
        fr: 'Doubler la vitesse initiale v₀ (de 5 à 10 m/s) multiplie la hauteur maximale par 4 (de 1,27 m à 5,10 m).',
        ar: 'مضاعفة السرعة البدئية مرتين (من 5 إلى 10 m/s) تضاعف الارتفاع الأقصى 4 مرات (من 1,27 m إلى 5,10 m).',
      },
    ],
    toTest: [
      {
        fr: 'Comparer v₀ = 5 m/s et v₀ = 10 m/s : observer que h_max est multiplié par 4.',
        ar: 'قارن بين v₀ = 5 m/s وv₀ = 10 m/s ولاحظ أن الارتفاع الأقصى يتضاعف 4 مرات.',
      },
      {
        fr: 'Changer la masse de 0,2 kg à 2,0 kg à v₀ fixe et vérifier que h_max et t_m ne changent pas.',
        ar: 'غيّر الكتلة من 0,2 kg إلى 2,0 kg مع تثبيت v₀ وتأكد أن h_max وt_m لا يتغيران.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Que vaut la vitesse de la balle à l’instant précis où elle atteint son sommet ?',
          ar: 'كم تساوي سرعة الكرة في اللحظة الدقيقة التي تبلغ فيها أعلى نقطة (القمة)؟',
        },
        options: [
          { fr: '0 m/s (elle s’arrête un instant avant de redescendre)', ar: '0 m/s (تتوقف لحظة قبل أن تسقط)' },
          { fr: 'Elle est maximale', ar: 'تكون قصوى' },
          { fr: 'Elle vaut deux fois v₀', ar: 'تساوي ضعف v₀' },
          { fr: 'Elle ne change jamais', ar: 'لا تتغير أبداً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Au point le plus haut de la trajectoire, la montée s’achève et la vitesse passe par 0 m/s avant que la chute ne commence.',
          ar: 'عند أعلى نقطة في المسار تنتهي مرحلة الصعود وتنعدم السرعة (0 m/s) قبل بداية السقوط.',
        },
      },
      {
        question: {
          fr: 'Si une balle met 1,0 s pour monter jusqu’au sommet, combien de temps dure tout son vol (montée + descente) ?',
          ar: 'إذا استغرقت كرة 1,0 s للصعود إلى القمة، فكم تدوم حركتها الكلية (صعود + سقوط)؟',
        },
        options: [
          { fr: '2,0 s (la montée et la descente ont la même durée)', ar: '2,0 s (مدة الصعود تساوي مدة السقوط)' },
          { fr: '1,0 s', ar: '1,0 s' },
          { fr: '0,5 s', ar: '0,5 s' },
          { fr: '4,0 s', ar: '4,0 s' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Par symétrie du mouvement vertical sans frottement, le temps de descente est égal au temps de montée : t_total = 2 × 1,0 = 2,0 s.',
          ar: 'بسبب تماثل الحركة العمودية بدون احتكاك، تساوي مدة السقوط مدة الصعود: 2 × 1,0 = 2,0 s.',
        },
      },
    ],
  },

  // ============================================================================
  // 4. WIND-WATER-TURBINE (3AP)
  // ============================================================================
  'wind-water-turbine': {
    officialFile: 'docs/curriculum/primaire/3ap.md',
    stream: '3AP (Commun)',
    objectives: [
      {
        fr: 'Comprendre que le vent et l’eau en mouvement exercent une force capable de faire tourner une turbine.',
        ar: 'فهم أن الرياح والماء الجاري يمارسان قوة قادرة على تدوير عنفة.',
      },
      {
        fr: 'Relier la vitesse du fluide à la vitesse de rotation et à la puissance électrique produite (P ∝ v³).',
        ar: 'ربط سرعة المائع بسرعة دوران العنفة والقدرة الكهربائية المنتجة (P ∝ v³).',
      },
      {
        fr: 'Découvrir les applications renouvelables au Maroc (parcs éoliens de Tarfaya/Tanger et barrages hydroélectriques).',
        ar: 'التعرف على تطبيقات الطاقات المتجددة بالمغرب (حقول الرياح بطرفاية وطنجة والسدود الكهرومائية).',
      },
    ],
    summary: {
      fr: 'L’air en mouvement (vent) et l’eau qui s’écoule possèdent une énergie mécanique qu’on peut capter grâce aux pales d’une éolienne ou aux aubes d’une roue hydraulique. Couplée à une génératrice, la turbine allume une lampe : la puissance croît très vite avec la vitesse du fluide (P ∝ v³), et l’eau fournit plus de puissance que le vent à vitesse égale.',
      ar: 'يمتلك الهواء المتحرك (الرياح) والماء الجاري طاقة ميكانيكية يمكن استغلالها بواسطة شفرات العنفة الريحية أو ألواح الناعورة المائية. وعند ربطها بمولد كهربائي تضيء المصباح؛ وتزداد القدرة بسرعة كبيرة مع سرعة المائع (P ∝ v³)، كما ينتج الماء قدرة أكبر من الرياح عند نفس السرعة.',
    },
    keyPoints: [
      {
        fr: 'Le vent et l’eau en mouvement exercent une force motrice sur les pales.',
        ar: 'تمارس الرياح والماء الجاري قوة محركة على الشفرات.',
      },
      {
        fr: 'La puissance mécanique varie comme le cube de la vitesse : P ∝ v³.',
        ar: 'تتناسب القدرة الميكانيكية مع مكعب السرعة: P ∝ v³.',
      },
      {
        fr: 'À même vitesse, l’eau (plus dense que l’air) délivre davantage de puissance.',
        ar: 'عند نفس السرعة يعطي الماء (الأكثر كثافة من الهواء) قدرة أكبر.',
      },
      {
        fr: 'Éoliennes et barrages produisent une électricité propre et renouvelable.',
        ar: 'تنتج العنفات الريحية والسدود كهرباء نظيفة ومتجددة.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque la vitesse passe de 4 à 12 m/s, les pales tournent trois fois plus vite et la lampe passe d’une faible lueur à un plein éclat.',
        ar: 'عندما ترتفع السرعة من 4 إلى 12 m/s تدور الشفرات بسرعة مضاعفة 3 مرات وتنتقل إضاءة المصباح من خافتة إلى ساطعة.',
      },
      {
        fr: 'La courbe P(v) monte doucement au début puis s’envole très vite au-delà de 8 m/s.',
        ar: 'يرتفع المنحنى P(v) ببطء في البداية ثم يصعد بسرعة كبيرة فوق 8 m/s.',
      },
    ],
    interpretations: [
      {
        fr: 'Doubler la vitesse du vent ou de l’eau multiplie la puissance disponible par 2³ = 8.',
        ar: 'مضاعفة سرعة الرياح أو الماء مرتين تضاعف القدرة المتاحة 8 مرات (2³ = 8).',
      },
      {
        fr: 'C’est pourquoi on installe les éoliennes sur les côtes ventées et les turbines hydrauliques au pied des barrages.',
        ar: 'لهذا السبب تُثبَّت العنفات الريحية في المناطق العاصفة والعنفات المائية أسفل السدود.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer la puissance du vent et de l’eau à v = 8 m/s : noter le rapport de 3 entre les deux.',
        ar: 'قارن قدرة الرياح والماء عند v = 8 m/s ولاحظ أن قدرة الماء أكبر بـ 3 مرات.',
      },
      {
        fr: 'Augmenter la vitesse du vent de 5 à 10 m/s et vérifier que P est multipliée par 8.',
        ar: 'ارفع سرعة الرياح من 5 إلى 10 m/s وتحقق أن القدرة P تتضاعف 8 مرات.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Si l’on double la vitesse du vent soufflant sur une éolienne, par combien est multipliée la puissance mécanique ?',
          ar: 'إذا تضاعفت سرعة الرياح مرتين على عنفة ريحية، بكم مرة تتضاعف القدرة الميكانيكية؟',
        },
        options: [
          { fr: 'Par 8 (car P ∝ v³ et 2³ = 8)', ar: 'بـ 8 مرات (لأن P ∝ v³ و 2³ = 8)' },
          { fr: 'Par 2', ar: 'بمرتين' },
          { fr: 'Par 4', ar: 'بـ 4 مرات' },
          { fr: 'Elle ne change pas', ar: 'لا تتغير' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La puissance d’un fluide en mouvement est proportionnelle au cube de sa vitesse : 2³ = 8.',
          ar: 'تتناسب قدرة المائع المتحرك مع مكعب سرعته: 2³ = 8.',
        },
      },
      {
        question: {
          fr: 'À vitesse égale (8 m/s), pourquoi la roue à eau produit-elle plus de puissance que l’éolienne de même taille ?',
          ar: 'عند نفس السرعة (8 m/s)، لماذا تنتج الناعورة المائية قدرة أكبر من العنفة الريحية؟',
        },
        options: [
          { fr: 'Parce que l’eau est beaucoup plus dense que l’air', ar: 'لأن الماء أكثر كثافة بكثير من الهواء' },
          { fr: 'Parce que l’eau est plus légère que l’air', ar: 'لأن الماء أخف من الهواء' },
          { fr: 'Parce que le vent ne peut pas faire tourner de pales', ar: 'لأن الرياح لا تستطيع تدوير الشفرات' },
          { fr: 'Parce que la lampe n’utilise que de l’eau', ar: 'لأن المصباح يعمل بالماء فقط' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’eau ayant une masse volumique bien plus élevée que l’air, un même jet d’eau transporte davantage d’énergie mécanique.',
          ar: 'لأن الكتلة الحجمية للماء أكبر بكثير من الهواء، فإن نفس التيار المائي يحمل طاقة ميكانيكية أكبر.',
        },
      },
    ],
  },

  // ============================================================================
  // 5. AIR-MATTER-PROPERTIES (3AP)
  // ============================================================================
  'air-matter-properties': {
    officialFile: 'docs/curriculum/primaire/3ap.md',
    stream: '3AP (Commun)',
    objectives: [
      {
        fr: 'Montrer à l’aide d’une seringue bouchée que l’air est compressible et expansible.',
        ar: 'إثبات أن الهواء قابل للانضغاط والتوسع باستعمال محقن مسدود.',
      },
      {
        fr: 'Relier la diminution du volume d’air à l’augmentation de sa pression (P = P₀·V₀/V).',
        ar: 'ربط نقصان حجم الهواء المحبوس بارتفاع ضغطه (P = P₀·V₀/V).',
      },
      {
        fr: 'Vérifier par la pesée d’un ballon que l’air possède une masse (≈ 1,3 g/L).',
        ar: 'التحقق بوزن كرة منفوخة أن للهواء كتلة (نحو 1,3 g/L).',
      },
    ],
    summary: {
      fr: 'Même s’il est invisible, l’air est bien une matière gazeuse. Lorsqu’on bouche une seringue et qu’on pousse le piston, le volume diminue et la pression augmente : l’air est compressible. Lorsqu’on tire le piston, le volume augmente et la pression baisse : l’air est expansible. Enfin, en gonflant un ballon posé sur une balance, on constate que sa masse augmente d’environ 1,3 g par litre d’air ajouté.',
      ar: 'رغم أن الهواء غير مرئي فإنه مادة غازية حقيقية. عند سد فوهة محقن ودفع المكبس ينقص الحجم ويرتفع الضغط: فالهواء قابل للانضغاط. وعند سحب المكبس يزداد الحجم وينخفض الضغط: فالهواء قابل للتوسع. وأخيراً، عند نفخ كرة فوق ميزان نلاحظ زيادة كتلتها بحوالي 1,3 g لكل لتر من الهواء المضاف.',
    },
    keyPoints: [
      {
        fr: 'L’air est compressible : pousser le piston réduit V et augmente P.',
        ar: 'الهواء قابل للانضغاط: دفع المكبس يقلّص الحجم V ويرفع الضغط P.',
      },
      {
        fr: 'L’air est expansible : tirer le piston agrandit V et diminue P.',
        ar: 'الهواء قابل للتوسع: سحب المكبس يزيد الحجم V ويخفض الضغط P.',
      },
      {
        fr: 'La pression est inversement proportionnelle au volume : P · V = constante.',
        ar: 'يتناسب الضغط عكسياً مع الحجم: P · V = ثابتة.',
      },
      {
        fr: 'L’air a une masse : 1 litre d’air pèse environ 1,3 g.',
        ar: 'للهواء كتلة: 1 لتر من الهواء كتلته نحو 1,3 g.',
      },
    ],
    observations: [
      {
        fr: 'Quand V passe de 40 mL à 20 mL, les molécules d’air dans la seringue se rapprochent et l’aiguille du manomètre double (2,03 bar).',
        ar: 'عندما ينخفض الحجم من 40 mL إلى 20 mL تتقارب جزيئات الهواء في المحقن ويتضاعف مؤشر المانومتر (2,03 bar).',
      },
      {
        fr: 'Sur la balance numérique, le ballon gonflé avec 3 L d’air affiche +3,90 g de plus que le ballon dégonflé.',
        ar: 'على الميزان الرقمي، تسجل الكرة المنفوخة بـ 3 L من الهواء زيادة قدرها 3,90 g مقارنة بالكرة الفارغة.',
      },
    ],
    interpretations: [
      {
        fr: 'En comprimant l’air, le même nombre de particules frappe plus souvent les parois : la pression monte.',
        ar: 'عند ضغط الهواء يصطدم نفس عدد الجزيئات بالجدران بشكل أكثر تكراراً، فيرتفع الضغط.',
      },
      {
        fr: 'L’augmentation de masse sur la balance prouve que l’air est constitué de matière pesante.',
        ar: 'تثبت زيادة الكتلة على الميزان أن الهواء يتكون من مادة لها كتلة.',
      },
    ],
    toTest: [
      {
        fr: 'Réduire le volume de la seringue à 10 mL et observer que la pression dépasse 4 bar.',
        ar: 'قلّص حجم المحقن إلى 10 mL ولاحظ أن الضغط يتجاوز 4 bar.',
      },
      {
        fr: 'Gonfler le ballon de 0 L à 5 L et vérifier que la masse d’air atteint 6,50 g.',
        ar: 'انفخ الكرة من 0 L إلى 5 L وتأكد أن كتلة الهواء تصل إلى 6,50 g.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On pousse le piston d’une seringue bouchée de 40 mL jusqu’à 20 mL. Que fait la pression de l’air ?',
          ar: 'ندفع مكبس محقن مسدود من 40 mL إلى 20 mL. ماذا يحدث لضغط الهواء بداخله؟',
        },
        options: [
          { fr: 'Elle double (elle passe d’environ 1 bar à 2 bar)', ar: 'يتضاعف مرتين (من نحو 1 bar إلى 2 bar)' },
          { fr: 'Elle est divisée par deux', ar: 'ينخفض إلى النصف' },
          { fr: 'Elle reste constante', ar: 'يبقى ثابتاً' },
          { fr: 'Elle devient nulle', ar: 'ينعدم' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'À température constante, P = P₀·V₀/V : quand le volume est divisé par 2, la pression est multipliée par 2.',
          ar: 'عند درجة حرارة ثابتة، P = P₀·V₀/V: عندما ينقص الحجم إلى النصف يتضاعف الضغط مرتين.',
        },
      },
      {
        question: {
          fr: 'Quelle est la masse de 2 litres d’air (sachant que 1 L d’air pèse 1,3 g) ?',
          ar: 'ما هي كتلة 2 لتر من الهواء (علماً أن كتلة 1 L من الهواء هي 1,3 g)؟',
        },
        options: [
          { fr: '2,6 g', ar: '2,6 g' },
          { fr: '0 g (l’air n’a pas de masse)', ar: '0 g (ليس للهواء كتلة)' },
          { fr: '1,3 g', ar: '1,3 g' },
          { fr: '26 g', ar: '26 g' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'm_air = 1,3 g/L × 2 L = 2,6 g. L’air est invisible mais possède bien une masse.',
          ar: 'm_air = 1,3 g/L × 2 L = 2,6 g. الهواء غير مرئي لكن له كتلة حقيقية.',
        },
      },
    ],
  },
};

export const WAVE6_PRIMAIRE_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. WATER-SOLID-PROPERTIES — Niveau à eau de chantier
  // ============================================================================
  'water-solid-properties': {
    title: {
      fr: 'Prouver l’horizontalité de l’eau dans une cuvette inclinée',
      ar: 'إثبات أفقية سطح الماء في حوض مائل',
    },
    context: {
      fr: 'Un maçon utilise le principe de l’eau horizontale pour vérifier ses murs. Tu pars avec un bécher posé à plat (0°).',
      ar: 'يستعمل البنّاء خاصية أفقية سطح الماء لضبط استقامة الجدران. تبدأ الآن بكأس موضوع بشكل أفقي (0°).',
    },
    challenge: {
      fr: 'Choisis la cuvette large et incline le support d’au moins 20° (|θ| ≥ 20°) pour prouver que la surface d’eau reste à 0° pendant que le cube en bois bascule !',
      ar: 'اختر الحوض الواسع وأمل الحامل بزاوية 20° على الأقل (|θ| ≥ 20°) لتثبت أن سطح الماء يبقى أفقياً (0°) بينما يميل المكعب الخشبي!',
    },
    presetParams: { tiltAngle: 0, vessel: 0 },
    checkGoal: (params) => {
      const tilt = Math.abs(params.tiltAngle ?? 0);
      const vessel = Math.round(params.vessel ?? 0);
      if (vessel === 2 && tilt >= 20) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Même dans la cuvette large inclinée de ${tilt.toFixed(0)}°, la surface de l’eau reste à 0,0° alors que le cube solide penche de ${tilt.toFixed(0)}° !`,
            ar: `أحسنت! حتى في الحوض الواسع المائل بـ ${tilt.toFixed(0)}°، بقي سطح الماء أفقياً (0,0°) بينما مال المكعب الصلب بـ ${tilt.toFixed(0)}°!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Sélectionne la cuvette large (${vessel === 2 ? '✓' : 'non choisie'}) et incline le support d’au moins 20° (actuellement ${tilt.toFixed(0)}°).`,
          ar: `اختر الحوض الواسع (${vessel === 2 ? '✓' : 'غير مختار'}) وأمل الحامل بـ 20° على الأقل (حالياً ${tilt.toFixed(0)}°).`,
        },
      };
    },
  },

  // ============================================================================
  // 2. SOUND-PROPAGATION-MEDIA — Alerte sonar rapide sur 500 m
  // ============================================================================
  'sound-propagation-media': {
    title: {
      fr: 'Transmettre un signal sonore sur 500 m en moins de 0,5 s',
      ar: 'إرسال إشارة صوتية لمسافة 500 m في أقل من 0,5 s',
    },
    context: {
      fr: 'La cloche est actuellement placée dans le vide : aucun son ne passe ! Il faut avertir un poste situé à 500 m en moins d’une demi-seconde.',
      ar: 'الجرس موضوع حالياً في الفراغ فلا يصل أي صوت! نريد إرسال إشارة تنبيه على مسافة 500 m في أقل من نصف ثانية.',
    },
    challenge: {
      fr: 'Choisis un milieu matériel adéquat (eau ou acier) à une distance d’au moins 500 m pour que le son arrive en t ≤ 0,50 s.',
      ar: 'اختر وسطاً مادياً مناسباً (الماء أو الفولاذ) على مسافة 500 m على الأقل ليصل الصوت في زمن t ≤ 0,50 s.',
    },
    presetParams: { medium: 0, distance: 500 },
    checkGoal: (params) => {
      const medIdx = Math.max(0, Math.min(3, Math.round(params.medium ?? 0)));
      const d = Math.max(10, Math.min(1000, params.distance ?? 500));
      const speeds = [0, 340, 1500, 5000];
      const v = speeds[medIdx];
      if (v === 0) {
        return {
          passed: false,
          message: {
            fr: 'Aucun son ne se propage dans le vide ! Choisis un milieu matériel plus rapide que l’air.',
            ar: 'لا ينتشر الصوت في الفراغ! اختر وسطاً مادياً أسرع من الهواء.',
          },
        };
      }
      const t = d / v;
      if (d >= 500 && t <= 0.5) {
        return {
          passed: true,
          message: {
            fr: `Mission réussie ! Le signal parcourt ${d.toFixed(0)} m en seulement ${t.toFixed(2)} s (≤ 0,50 s) à ${v} m/s.`,
            ar: `ممتاز! قطعت الإشارة الصوتية مسافة ${d.toFixed(0)} m في ${t.toFixed(2)} s فقط (≤ 0,50 s) بسرعة ${v} m/s.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Temps actuel : ${t.toFixed(2)} s pour ${d.toFixed(0)} m. Garde d ≥ 500 m et passe à l’eau ou à l’acier pour descendre sous 0,50 s !`,
          ar: `المدة الحالية: ${t.toFixed(2)} s لمسافة ${d.toFixed(0)} m. أبقِ المسافة ≥ 500 m واختر الماء أو الفولاذ للنزول تحت 0,50 s!`,
        },
      };
    },
  },

  // ============================================================================
  // 3. VERTICAL-UP-DOWN-MOTION — Atteindre le panier à 5 m de hauteur
  // ============================================================================
  'vertical-up-down-motion': {
    title: {
      fr: 'Lancer la balle jusqu’à une hauteur d’au moins 5,0 m',
      ar: 'رمي الكرة لتبلغ ارتفاعاً لا يقل عن 5,0 m',
    },
    context: {
      fr: 'Avec une vitesse initiale trop faible (v₀ = 4 m/s), la balle ne monte qu’à 0,82 m et retombe vite.',
      ar: 'بسرعة بدئية ضعيفة (v₀ = 4 m/s) لا تصعد الكرة سوى 0,82 m ثم تسقط بسرعة.',
    },
    challenge: {
      fr: 'Augmente la vitesse initiale v₀ pour que la balle atteigne une hauteur maximale h_max ≥ 5,0 m.',
      ar: 'ارفع السرعة البدئية v₀ لتصل الكرة إلى ارتفاع أقصى h_max ≥ 5,0 m.',
    },
    presetParams: { v0: 4, mass: 0.5 },
    checkGoal: (params) => {
      const v0 = Math.max(2, Math.min(15, params.v0 ?? 4));
      const hMax = (v0 * v0) / (2 * 9.81);
      if (hMax >= 5.0) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Avec v₀ = ${v0.toFixed(1)} m/s, la balle atteint h_max = ${hMax.toFixed(2)} m (≥ 5,0 m) en ${(v0 / 9.81).toFixed(2)} s.`,
            ar: `رائع! بالسرعة v₀ = ${v0.toFixed(1)} m/s بلغت الكرة ارتفاعاً أقصى ${hMax.toFixed(2)} m (≥ 5,0 m) خلال ${(v0 / 9.81).toFixed(2)} s.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Hauteur actuelle : ${hMax.toFixed(2)} m (< 5,0 m). Augmente encore la vitesse initiale v₀ (indice : v₀ ≥ 10 m/s).`,
          ar: `الارتفاع الحالي: ${hMax.toFixed(2)} m (< 5,0 m). ارفع السرعة البدئية v₀ أكثر (تلميح: v₀ ≥ 10 m/s).`,
        },
      };
    },
  },

  // ============================================================================
  // 4. WIND-WATER-TURBINE — Éclairer la classe grâce aux énergies renouvelables
  // ============================================================================
  'wind-water-turbine': {
    title: {
      fr: 'Éclairer la lampe du village à au moins 75 %',
      ar: 'إضاءة مصباح القرية بنسبة 75% على الأقل',
    },
    context: {
      fr: 'Par vent faible (3 m/s), l’éolienne tourne au ralenti et la lampe reste presque éteinte.',
      ar: 'عند هبوب رياح ضعيفة (3 m/s) تدور العنفة ببطء شديد ويبقى المصباح شبه منطفئ.',
    },
    challenge: {
      fr: 'Augmente la vitesse du vent ou bascule sur la roue à eau pour obtenir une luminosité d’au moins 75 % (P ≥ 60 W).',
      ar: 'ارفع سرعة الرياح أو انتقل إلى الناعورة المائية لتحقيق إضاءة لا تقل عن 75% (P ≥ 60 W).',
    },
    presetParams: { source: 0, flowSpeed: 3 },
    checkGoal: (params) => {
      const source = Math.round(params.source ?? 0) === 1 ? 1 : 0;
      const v = Math.max(1, Math.min(15, params.flowSpeed ?? 3));
      const k = source === 1 ? 0.12 : 0.04;
      const powerW = k * v * v * v;
      const brightness = Math.min(100, (powerW / 80) * 100);
      if (brightness >= 75) {
        return {
          passed: true,
          message: {
            fr: `Superbe ! La turbine (${source === 1 ? 'eau' : 'vent'}) délivre ${powerW.toFixed(1)} W et éclaire la lampe à ${brightness.toFixed(0)} % !`,
            ar: `ممتاز! تنتج العنفة (${source === 1 ? 'الماء' : 'الرياح'}) قدرة ${powerW.toFixed(1)} W وتضيء المصباح بنسبة ${brightness.toFixed(0)}% !`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Luminosité actuelle : ${brightness.toFixed(0)} % (< 75 %). Augmente la vitesse du fluide ou essaie la roue à eau !`,
          ar: `شدة الإضاءة الحالية: ${brightness.toFixed(0)}% (< 75%). ارفع سرعة المائع أو جرّب الناعورة المائية!`,
        },
      };
    },
  },

  // ============================================================================
  // 5. AIR-MATTER-PROPERTIES — Comprimer l'air et prouver sa masse
  // ============================================================================
  'air-matter-properties': {
    title: {
      fr: 'Doubler la pression dans la seringue et peser au moins 3,9 g d’air',
      ar: 'مضاعفة الضغط داخل المحقن وقياس 3,9 g من الهواء على الأقل',
    },
    context: {
      fr: 'La seringue est au repos (40 mL, 1,01 bar) et le ballon est dégonflé (0 L, 0 g d’air).',
      ar: 'المحقن في حالة راحة (40 mL، 1,01 bar) والكرة فارغة تماماً (0 L، 0 g من الهواء).',
    },
    challenge: {
      fr: 'Comprime l’air de la seringue pour atteindre P ≥ 2,0 bar (V ≤ 20 mL) ET gonfle le ballon avec au moins 3,0 L d’air (m_air ≥ 3,9 g).',
      ar: 'اضغط الهواء في المحقن ليبلغ الضغط P ≥ 2,0 bar (V ≤ 20 mL) وانفخ الكرة بـ 3,0 L من الهواء على الأقل (m_air ≥ 3,9 g).',
    },
    presetParams: { pistonVol: 40, ballonAir: 0 },
    checkGoal: (params) => {
      const vol = Math.max(10, Math.min(60, params.pistonVol ?? 40));
      const ballon = Math.max(0, Math.min(5, params.ballonAir ?? 0));
      const pressure = (1.013 * 40) / vol;
      const mass = 1.3 * ballon;
      if (pressure >= 2.0 && mass >= 3.9) {
        return {
          passed: true,
          message: {
            fr: `Double preuve réussie ! P = ${pressure.toFixed(2)} bar (air comprimé) et m_air = ${mass.toFixed(2)} g sur la balance !`,
            ar: `إثبات مزدوج ناجح! الضغط P = ${pressure.toFixed(2)} bar (هواء مضغوط) وكتلة الهواء ${mass.toFixed(2)} g على الميزان!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : P = ${pressure.toFixed(2)} bar (objectif ≥ 2,0 bar) et m_air = ${mass.toFixed(2)} g (objectif ≥ 3,9 g). Pousse le piston et gonfle le ballon !`,
          ar: `الحالي: P = ${pressure.toFixed(2)} bar (الهدف ≥ 2,0 bar) وكتلة الهواء ${mass.toFixed(2)} g (الهدف ≥ 3,9 g). ادفع المكبس وانفخ الكرة!`,
        },
      };
    },
  },
};
