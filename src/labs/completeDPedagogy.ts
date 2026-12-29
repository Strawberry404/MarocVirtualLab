import { CourseSheet, RealWorldApp } from '../types/lab';

const G_ACCEL = 9.81;

export const COMPLETE_D_COURSE_SHEETS: Record<string, CourseSheet> = {
  'forces-machines': {
    officialFile: 'docs/curriculum/primaire/4ap.md',
    stream: '3AP / 4AP (Commun)',
    objectives: [
      {
        fr: 'Identifier une force de traction et distinguer le poids P = m·g d’une charge de la force motrice F exercée sur la corde.',
        ar: 'التعرف على قوة الجر والتمييز بين وزن الحمولة P = m·g والقوة المحركة F المطبقة على الحبل.',
      },
      {
        fr: 'Comparer le rôle d’une poulie fixe (changement de sens de l’effort) et d’un palan à 2 ou 4 brins (réduction de l’effort).',
        ar: 'مقارنة دور البكرة الثابتة (تغيير منحى الجر) ودور الملفاف ذي حبلين أو 4 حبال (تخفيف الجهد).',
      },
      {
        fr: 'Calculer l’effort nécessaire F = P / N et comprendre le compromis entre force réduite et longueur de corde tirée.',
        ar: 'حساب القوة اللازمة F = P / N وفهم العلاقة بين تخفيف القوة وزيادة طول الحبل المسحوب.',
      },
    ],
    summary: {
      fr: 'Les machines simples comme la poulie et le palan facilitent le soulèvement des charges lourdes. Une poulie fixe (1 brin) ne diminue pas la force (F = P), mais permet de tirer vers le bas. En associant des poulies mobiles (palan à N brins porteurs), la charge se répartit entre les brins : la force motrice est divisée par N (F = P / N), mais il faut tirer N fois plus de corde.',
      ar: 'تسهل الآلات البسيطة مثل البكرة والملفاف رفع الأجسام الثقيلة. البكرة الثابتة (حبل واحد) لا تنقص من شدة القوة (F = P) لكنها تسمح بالجر نحو الأسفل. أما الملفاف ذو N حبلاً حاملاً فيقسم الوزن على عدد الحبال فتصبح القوة اللازمة F = P / N، مقابل سحب طول أكبر من الحبل يساوي N ضعف الارتفاع.',
    },
    keyPoints: [
      {
        fr: 'Poids d’une charge : P = m × g avec g ≈ 9,81 N/kg.',
        ar: 'وزن الحمولة: P = m × g حيث g ≈ 9,81 N/kg.',
      },
      {
        fr: 'Avantage mécanique d’un palan à N brins : F = P / N.',
        ar: 'الفائدة الميكانيكية لملفاف بـ N حبال: F = P / N.',
      },
      {
        fr: 'Ce qu’on gagne en force, on le compense en longueur de corde tirée : L = N × h.',
        ar: 'ما نربحه في تخفيف القوة نعوضه في طول الحبل المسحوب: L = N × h.',
      },
    ],
    observations: [
      {
        fr: 'Avec la poulie fixe, le vecteur force motrice F a exactement la même norme que le poids P.',
        ar: 'في حالة البكرة الثابتة، لمتجهة القوة المحركة F نفس شدة الوزن P.',
      },
      {
        fr: 'En passant au palan 4 brins, la force F chute au quart du poids P, rendant la caisse de 16 kg facile à lever.',
        ar: 'عند الانتقال إلى ملفاف بـ 4 حبال، تنخفض القوة F إلى ربع الوزن P مما يسهل رفع حمولة 16 kg.',
      },
    ],
    interpretations: [
      {
        fr: 'Chaque brin vertical qui soutient le moufle inférieur porte une tension T = P / N, d’où l’effort réduit F = T.',
        ar: 'كل حبل رأسي يحمل البكرة السفلية يتحمل توتراً يساوي T = P / N، ومنه تكون قوة الجر F = T.',
      },
      {
        fr: 'La conservation de l’énergie mécanique explique pourquoi F · L = P · h reste constant pour une machine idéale.',
        ar: 'انحفاظ الطاقة الميكانيكية يفسر بقاء الجداء F · L = P · h ثابتاً بالنسبة لآلة مثالية.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe m = 16 kg et compare F pour N = 1, N = 2 puis N = 4 brins.',
        ar: 'ثبّت m = 16 kg وقارن القوة F عند N = 1 ثم N = 2 ثم N = 4 حبال.',
      },
      {
        fr: 'Observe sur le graphe la pente de F(m) lorsqu’on multiplie le nombre de brins.',
        ar: 'لاحظ على المبيان ميل المستقيم F(m) عند مضاعفة عدد الحبال.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour soulever une caisse de poids P = 160 N avec un palan à 4 brins sans frottement, quelle force F faut-il exercer ?',
          ar: 'لرفع صندوق وزنه P = 160 N باستعمال ملفاف مثالي بـ 4 حبال، ما شدة القوة F اللازمة؟',
        },
        options: [
          { fr: '160 N', ar: '160 N' },
          { fr: '80 N', ar: '80 N' },
          { fr: '40 N', ar: '40 N' },
          { fr: '640 N', ar: '640 N' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Un palan à 4 brins divise l’effort par 4 : F = P / 4 = 160 / 4 = 40 N.',
          ar: 'الملفاف ذو 4 حبال يقسم الجهد على 4: F = P / 4 = 160 / 4 = 40 N.',
        },
      },
      {
        question: {
          fr: 'Quel est le rôle principal d’une poulie fixe simple (1 brin) ?',
          ar: 'ما الدور الرئيسي لبكرة ثابتة بسيطة (حبل واحد)؟',
        },
        options: [
          { fr: 'Diviser le poids par 2', ar: 'قسمة الوزن على 2' },
          { fr: 'Changer le sens de la force de traction', ar: 'تغيير منحى قوة الجر فقط' },
          { fr: 'Annuler la gravité', ar: 'إلغاء الجاذبية' },
          { fr: 'Multiplier la masse de la charge', ar: 'مضاعفة كتلة الحمولة' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Une poulie fixe conserve F = P mais permet de tirer confortablement vers le bas.',
          ar: 'البكرة الثابتة تحافظ على F = P ولكنها تسمح بالجر المريح نحو الأسفل.',
        },
      },
    ],
  },

  'average-speed': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Commun)',
    objectives: [
      {
        fr: 'Convertir une vitesse entre km/h et m/s (v_m/s = v_km/h / 3,6).',
        ar: 'تحويل السرعة بين وحدتي km/h و m/s باستعمال العلاقة v_m/s = v_km/h / 3,6.',
      },
      {
        fr: 'Calculer la distance de réaction d_R = v·t_R, la distance de freinage d_F et la distance d’arrêt d_A = d_R + d_F.',
        ar: 'حساب مسافة رد الفعل d_R = v·t_R ومسافة الفرملة d_F ومسافة التوقف الكلية d_A = d_R + d_F.',
      },
      {
        fr: 'Évaluer l’impact de la vitesse, de la fatigue (t_R) et de la pluie (chaussée mouillée) sur la sécurité routière.',
        ar: 'تقييم تأثير السرعة والتعب (t_R) والمطر (الطريق المبلل) على السلامة الطرقية.',
      },
    ],
    summary: {
      fr: 'Lorsqu’un conducteur aperçoit un obstacle, son véhicule parcourt d’abord la distance de réaction d_R = v·t_R à vitesse constante, puis la distance de freinage d_F = v²/(2μg) pendant le ralentissement. La distance d’arrêt d_A = d_R + d_F augmente très vite avec la vitesse (en v²) et s’allonge fortement sur route mouillée car l’adhérence μ diminue de moitié.',
      ar: 'عندما يرى السائق خطراً مفاجئاً، تقطع السيارة أولاً مسافة رد الفعل d_R = v·t_R بسرعة ثابتة، ثم مسافة الفرملة d_F = v²/(2μg) أثناء الكبح. تزداد مسافة التوقف d_A = d_R + d_F بسرعة كبيرة مع السرعة (بدلالة v²) وتطول كثيراً على الطريق المبلل بسبب نقصان معامل الالتحام μ.',
    },
    keyPoints: [
      {
        fr: 'Conversion indispensable : 1 m/s = 3,6 km/h  ⇒  v(m/s) = v(km/h) / 3,6.',
        ar: 'التحويل الأساسي: 1 m/s = 3,6 km/h  ⇐  v(m/s) = v(km/h) / 3,6.',
      },
      {
        fr: 'Distance de réaction d_R = v·t_R : dépend de la vigilance du conducteur (fatigue, téléphone).',
        ar: 'مسافة رد الفعل d_R = v·t_R: تتعلق بحالة السائق (التعب، الهاتف، التركيز).',
      },
      {
        fr: 'Distance de freinage d_F = v²/(2μg) : quadruplée quand la vitesse double, et plus que doublée sous la pluie.',
        ar: 'مسافة الفرملة d_F = v²/(2μg): تتضاعف 4 مرات عند مضاعفة السرعة، وأكثر من الضعف عند المطر.',
      },
    ],
    observations: [
      {
        fr: 'À 90 km/h sur route mouillée (t_R = 1 s), la voiture percute l’obstacle à 50 m car d_A ≈ 116 m.',
        ar: 'عند سرعة 90 km/h على طريق مبلل (t_R = 1 s)، تصطدم السيارة بالحاجز لأن d_A ≈ 116 m.',
      },
      {
        fr: 'En réduisant la vitesse à 50 km/h sous la pluie, la voiture s’arrête en sécurité à environ 42 m.',
        ar: 'عند تخفيض السرعة إلى 50 km/h تحت المطر، تتوقف السيارة بأمان عند حوالي 42 m.',
      },
    ],
    interpretations: [
      {
        fr: 'La courbe parabolique d_A(v) explique pourquoi un excès de vitesse même modéré augmente dramatiquement le risque de collision.',
        ar: 'يفسر المنحنى الشلجمي d_A(v) سبب تضاعف خطر الاصطدام بشكل كبير عند أدنى تجاوز للسرعة.',
      },
      {
        fr: 'L’eau sur le bitume réduit le coefficient d’adhérence μ de 0,75 à 0,35, allongeant d_F d’un facteur supérieur à 2.',
        ar: 'يخفض الماء معامل الالتحام μ من 0,75 إلى 0,35 مما يضاعف مسافة الفرملة أكثر من مرتين.',
      },
    ],
    toTest: [
      {
        fr: 'Compare d_A à 60 km/h et à 120 km/h sur route sèche : vérifie que d_F est multipliée par 4.',
        ar: 'قارن d_A عند 60 km/h و 120 km/h على طريق جاف وتحقق أن d_F تتضاعف 4 مرات.',
      },
      {
        fr: 'Passe t_R de 1,0 s à 2,0 s (conducteur distrait) et observe l’allongement de la zone jaune d_R.',
        ar: 'غيّر t_R من 1,0 s إلى 2,0 s (سائق متعب) ولاحظ امتداد المنطقة الصفراء d_R.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Si un conducteur double sa vitesse (de 40 km/h à 80 km/h) sur une même route, comment varie sa distance de freinage d_F ?',
          ar: 'إذا ضاعف سائق سرعته (من 40 km/h إلى 80 km/h) على نفس الطريق، كيف تتغير مسافة الفرملة d_F؟',
        },
        options: [
          { fr: 'Elle reste constante', ar: 'تبقى ثابتة' },
          { fr: 'Elle est multipliée par 2', ar: 'تتضاعف مرتين (×2)' },
          { fr: 'Elle est multipliée par 4', ar: 'تتضاعف 4 مرات (×4)' },
          { fr: 'Elle est divisée par 2', ar: 'تنقسم على 2' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Puisque d_F = v²/(2μg) est proportionnelle à v², doubler v multiplie d_F par 2² = 4.',
          ar: 'بما أن d_F = v²/(2μg) تتناسب مع مربع السرعة v²، فإن مضاعفة v تضرب d_F في 2² = 4.',
        },
      },
      {
        question: {
          fr: 'Quelle est la vitesse en m/s d’une voiture roulant à 72 km/h ?',
          ar: 'ما هي السرعة بوحدة m/s لسيارة تسير بسرعة 72 km/h؟',
        },
        options: [
          { fr: '10 m/s', ar: '10 m/s' },
          { fr: '20 m/s', ar: '20 m/s' },
          { fr: '25 m/s', ar: '25 m/s' },
          { fr: '36 m/s', ar: '36 m/s' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'On divise par 3,6 : v = 72 / 3,6 = 20 m/s.',
          ar: 'نقسم على 3,6: v = 72 / 3,6 = 20 m/s.',
        },
      },
    ],
  },

  'inertia-principle': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Énoncer et vérifier expérimentalement le principe d’inertie sur une table à coussin d’air.',
        ar: 'صياغة مبدأ القصور والتحقق منه تجريبياً على منضدة ذات وسادة هوائية.',
      },
      {
        fr: 'Exploiter une chronophotographie pour reconnaître un mouvement rectiligne uniforme (MRU) ou décéléré (MRUD).',
        ar: 'استثمار التسجيل المتتالي (الكرونوفوتوغرافيا) للتمييز بين حركة مستقيمية منتظمة ومتباطئة.',
      },
      {
        fr: 'Relier la compensation des forces (P + R = 0) à la constance du vecteur vitesse du centre d’inertie G.',
        ar: 'ربط توازن القوى (P + R = 0) بثبات متجهة سرعة مركز القصور G.',
      },
    ],
    summary: {
      fr: 'Sur une table horizontale à coussin d’air active, les frottements sont quasi nuls : le poids P et la réaction normale R du coussin d’air se compensent (ΣF = 0). Le palet est pseudo-isolé et son centre d’inertie G décrit un mouvement rectiligne uniforme (espacements chronophotographiques constants). Dès que la soufflerie est coupée, la force de frottement f brise l’équilibre et ralentit le palet.',
      ar: 'على منضدة أفقية ذات وسادة هوائية نشطة، تنعدم الاحتكاكات تقريباً فيتعادل الوزن P وتأثير المنضدة R (ΣF = 0). يكون الحامل الذاتي شبه معزول وينجز مركز قصوره G حركة مستقيمية منتظمة (مسافات متساوية بين المواضع المتتالية). وعند إيقاف المضخة، يظهر الاحتكاك f فيتباطأ الجسم حتى التوقف.',
    },
    keyPoints: [
      {
        fr: 'Principe d’inertie (1ère loi de Newton) : dans un référentiel galiléen, ΣF_ext = 0 ⇔ v_G = vecteur constant.',
        ar: 'مبدأ القصور (القانون الأول لنيوتن): في معلم غاليلي، ΣF_ext = 0 ⇔ v_G = متجهة ثابتة.',
      },
      {
        fr: 'En MRU : la vitesse v(t) = v₀ est constante et les positions successives sont alignées et équidistantes (Δx = v₀·τ).',
        ar: 'في الحركة المستقيمية المنتظمة: السرعة v(t) = v₀ ثابتة والمواضع المتتالية مستقيمية ومتساوية البعد.',
      },
      {
        fr: 'En présence de frottements : a = −1,5 m/s², la courbe v(t) est une droite décroissante et les points se resserrent.',
        ar: 'بوجود الاحتكاك: التسارع a = −1,5 m/s²، ومنحنى v(t) مستقيم تناقصي وتتقلص المسافة بين النقط.',
      },
    ],
    observations: [
      {
        fr: 'Soufflerie active : les sphères lumineuses chronophotographiques restent régulièrement espacées sur toute la table.',
        ar: 'عند تشغيل الوسادة الهوائية: تبقى النقط المضيئة متباعدة بانتظام على طول المنضدة.',
      },
      {
        fr: 'Soufflerie coupée : les intervalles diminuent progressivement et la flèche vitesse raccourcit jusqu’à s’annuler.',
        ar: 'عند إيقاف الوسادة الهوائية: تتقارب النقط تدريجياً ويقصر سهم متجهة السرعة حتى ينعدم.',
      },
    ],
    interpretations: [
      {
        fr: 'Il n’est pas nécessaire d’exercer une force motrice pour entretenir un mouvement uniforme en l’absence de frottement.',
        ar: 'لا نحتاج إلى قوة محركة للحفاظ على حركة مستقيمية منتظمة عند غياب الاحتكاك.',
      },
      {
        fr: 'La diminution de vitesse provient uniquement de la force de frottement solide opposée au mouvement.',
        ar: 'تباطؤ السرعة ناتج حصرياً عن قوة الاحتكاك المعاكسة لمنحى الحركة.',
      },
    ],
    toTest: [
      {
        fr: 'Lance le palet à v₀ = 4 m/s sans coussin d’air, puis active le coussin d’air et compare v(t).',
        ar: 'أطلق الحامل الذاتي بـ v₀ = 4 m/s بدون وسادة هوائية ثم شغّل الوسادة وقارن المنحنى v(t).',
      },
      {
        fr: 'Augmente v₀ jusqu’à 6 m/s en mode MRU et vérifie que le pas Δx = v₀·τ grandit proportionnellement.',
        ar: 'ارفع v₀ إلى 6 m/s في وضع الحركة المنتظمة وتحقق أن الخطوة Δx = v₀·τ تكبر اطراداً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Sur une chronophotographie prise à intervalles égaux τ, comment reconnaît-on un solide pseudo-isolé en mouvement ?',
          ar: 'على تسجيل متتالٍ بمدد زمنية متساوية τ، كيف نتعرف على جسم شبه معزول في حركة؟',
        },
        options: [
          { fr: 'Les points sont alignés et régulièrement espacés', ar: 'النقط مستقيمية ومتساوية التباعد' },
          { fr: 'Les points se rapprochent de plus en plus', ar: 'النقط تتقارب أكثر فأكثر' },
          { fr: 'La trajectoire est un cercle', ar: 'المسار دائري' },
          { fr: 'Les points s’éloignent de plus en plus', ar: 'النقط تتباعد أكثر فأكثر' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après le principe d’inertie, un solide pseudo-isolé en mouvement a un MRU : trajectoire droite et espacements Δx constants.',
          ar: 'حسب مبدأ القصور، للجسم شبه المعزول المتحرك حركة مستقيمية منتظمة: نقط مستقيمية ومسافات متساوية.',
        },
      },
      {
        question: {
          fr: 'Si v₀ = 3 m/s et a = −1,5 m/s² (sans coussin d’air), au bout de combien de temps le palet s’arrête-t-il ?',
          ar: 'إذا كانت v₀ = 3 m/s و a = −1,5 m/s² (بدون وسادة هوائية)، بعد كم من الوقت يتوقف الحامل الذاتي؟',
        },
        options: [
          { fr: '1,0 s', ar: '1,0 s' },
          { fr: '2,0 s', ar: '2,0 s' },
          { fr: '3,0 s', ar: '3,0 s' },
          { fr: '4,5 s', ar: '4,5 s' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'v(t) = v₀ − 1,5·t = 0 donne t = 3 / 1,5 = 2,0 s.',
          ar: 'v(t) = v₀ − 1,5·t = 0 تعطي t = 3 / 1,5 = 2,0 s.',
        },
      },
    ],
  },

  'torque-equilibrium': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Calculer le moment algébrique d’une force par rapport à un axe fixe : M_Δ(F) = ±F·d.',
        ar: 'حساب العزم الجبري لقوة بالنسبة لمحور ثابت: M_Δ(F) = ±F·d.',
      },
      {
        fr: 'Appliquer le théorème des moments (ΣM_Δ = 0) pour déterminer la condition d’équilibre d’un solide en rotation.',
        ar: 'تطبيق مبرهنة العزوم (ΣM_Δ = 0) لتحديد شرط توازن جسم صلب قابل للدوران حول محور ثابت.',
      },
      {
        fr: 'Équilibrer un système soumis à deux forces de normes différentes en ajustant leurs bras de levier r₁ et r₂.',
        ar: 'تحقيق توازن جسم خاضع لقوتين مختلفتين عبر ضبط ذراعي القوة r₁ و r₂.',
      },
    ],
    summary: {
      fr: 'L’efficacité d’une force pour faire tourner un solide autour d’un axe fixe Δ dépend de son intensité F et de son bras de levier r : c’est le moment M_Δ(F) = ±F·r (en N·m). Le théorème des moments stipule qu’à l’équilibre, la somme algébrique des moments est nulle : M₁ + M₂ = F₁·r₁ − F₂·r₂ = 0.',
      ar: 'تتعلق فعالية قوة في تدوير جسم صلب حول محور ثابت Δ بشدتها F وذراعها r، ويُعبر عنها بالعزم M_Δ(F) = ±F·r (بوحدة N·m). تنص مبرهنة العزوم على أنه عند التوازن يكون المجموع الجبري للعزوم منعدماً: M₁ + M₂ = F₁·r₁ − F₂·r₂ = 0.',
    },
    keyPoints: [
      {
        fr: 'Sens conventionnel : M₁ = +F₁·r₁ (anti-horaire) et M₂ = −F₂·r₂ (horaire).',
        ar: 'المنحى الاصطلاحي: M₁ = +F₁·r₁ (عكس عقارب الساعة) و M₂ = −F₂·r₂ (منحى عقارب الساعة).',
      },
      {
        fr: 'Théorème des moments : à l’équilibre, F₁·r₁ = F₂·r₂ (une petite force loin de l’axe équilibre une grande force proche).',
        ar: 'مبرهنة العزوم: عند التوازن F₁·r₁ = F₂·r₂ (قوة صغيرة بذراع كبير توازن قوة كبيرة بذراع صغير).',
      },
      {
        fr: 'Si ΣM > 0, le disque tourne dans le sens (+) ; si ΣM < 0, il tourne dans le sens (−).',
        ar: 'إذا كان ΣM > 0 يدور القرص في المنحى (+)، وإذا كان ΣM < 0 يدور في المنحى (−).',
      },
    ],
    observations: [
      {
        fr: 'Lorsque |ΣM| ≤ 0,15 N·m, le disque s’immobilise et son anneau périphérique s’illumine en vert.',
        ar: 'عندما يكون |ΣM| ≤ 0,15 N·m، يسكن القرص ويضيء محيطه باللون الأخضر.',
      },
      {
        fr: 'Plus l’écart |ΣM| est grand, plus la rotation du disque vers le côté dominant est rapide.',
        ar: 'كلما كبرت القيمة المطلقة |ΣM|، زادت سرعة دوران القرص نحو الجهة الغالبة.',
      },
    ],
    interpretations: [
      {
        fr: 'Le produit F·r mesure l’effet rotatif : c’est le principe de la balance romaine, de la clé anglaise et de la grue à contrepoids.',
        ar: 'يقيس الجداء F·r مفعول الدوران، وهو مبدأ عمل الميزان الروماني والرافعة ذات الثقل الموازن.',
      },
      {
        fr: 'Le graphe ΣM(r₂) coupe l’axe horizontal à la valeur exacte r₂,éq = F₁·r₁ / F₂.',
        ar: 'يقطع المستقيم ΣM(r₂) المحور الأفقي عند القيمة المضبوطة r₂,éq = F₁·r₁ / F₂.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe F₁ = 12 N et r₁ = 0,25 m (M₁ = 3,0 N·m), puis trouve deux couples (F₂, r₂) différents qui assurent l’équilibre.',
        ar: 'ثبّت F₁ = 12 N و r₁ = 0,25 m (M₁ = 3,0 N·m)، ثم ابحث عن زوجين مختلفين (F₂, r₂) يحققان التوازن.',
      },
      {
        fr: 'Vérifie sur le graphe le point d’intersection avec la droite verte ΣM = 0.',
        ar: 'تحقق على المبيان من نقطة التقاطع مع المستقيم الأخضر ΣM = 0.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une force F₁ = 12 N agit à r₁ = 0,25 m (sens +). Quelle force F₂ appliquée à r₂ = 0,50 m (sens −) assure l’équilibre ?',
          ar: 'تطبق قوة F₁ = 12 N على بُعد r₁ = 0,25 m (المنحى +). ما شدة القوة F₂ عند r₂ = 0,50 m (المنحى −) لتحقيق التوازن؟',
        },
        options: [
          { fr: '24 N', ar: '24 N' },
          { fr: '12 N', ar: '12 N' },
          { fr: '6 N', ar: '6 N' },
          { fr: '3 N', ar: '3 N' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'À l’équilibre, F₂ = (F₁·r₁)/r₂ = (12 × 0,25) / 0,50 = 3,0 / 0,50 = 6 N.',
          ar: 'عند التوازن: F₂ = (F₁·r₁)/r₂ = (12 × 0,25) / 0,50 = 6 N.',
        },
      },
      {
        question: {
          fr: 'Quelle est l’unité du moment d’une force dans le Système International (SI) ?',
          ar: 'ما هي وحدة عزم القوة في النظام العالمي للوحدات (SI)؟',
        },
        options: [
          { fr: 'N/m', ar: 'N/m' },
          { fr: 'N·m', ar: 'N·m' },
          { fr: 'kg·m/s', ar: 'kg·m/s' },
          { fr: 'J/s', ar: 'J/s' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le moment M = F · d s’exprime en newton-mètre (N·m).',
          ar: 'العزم M = F · d يُعبر عنه بوحدة النيوتن في المتر (N·m).',
        },
      },
    ],
  },

  'fixed-axis-rotation': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Définir la vitesse angulaire ω (rad/s), la période T (s), la fréquence f (Hz) et la vitesse de rotation N (tr/min).',
        ar: 'تعريف السرعة الزاوية ω (rad/s) والدور T (s) والتردد f (Hz) وعدد الدورات في الدقيقة N (tr/min).',
      },
      {
        fr: 'Établir et utiliser la relation v = R·ω reliant la vitesse linéaire d’un point M à sa distance R à l’axe Δ.',
        ar: 'إثبات واستعمال العلاقة v = R·ω التي تربط السرعة الخطية لنقطة M ببعدها R عن المحور Δ.',
      },
      {
        fr: 'Visualiser le vecteur vitesse tangente v perpendiculaire au rayon OM en tout instant.',
        ar: 'معاينة متجهة السرعة المماسية v العمودية دائماً على الشعاع OM في كل لحظة.',
      },
    ],
    summary: {
      fr: 'Lorsqu’un solide tourne uniformément autour d’un axe fixe Δ à la vitesse angulaire ω (en rad/s), chacun de ses points décrit un cercle centré sur l’axe avec la même période T = 2π/ω et la même fréquence f = ω/(2π). En revanche, la vitesse linéaire v = R·ω varie proportionnellement au rayon R et reste toujours tangente à la trajectoire circulaire.',
      ar: 'عندما يدور جسم صلب بانتظام حول محور ثابت Δ بسرعة زاوية ω (بوحدة rad/s)، تنجز كل نقطة منه مساراً دائرياً بنفس الدور T = 2π/ω ونفس التردد f = ω/(2π). غير أن سرعتها الخطية v = R·ω تتناسب اطراداً مع الشعاع R وتكون دائماً مماسة للمسار الدائري.',
    },
    keyPoints: [
      {
        fr: 'v = R · ω : à ω fixé, un point deux fois plus loin de l’axe va deux fois plus vite.',
        ar: 'v = R · ω : عند ثبات ω، نقطة أبعد بمرتين عن المحور تتحرك بسرعة خطية أكبر بمرتين.',
      },
      {
        fr: 'T = 2π / ω  et  f = 1 / T = ω / (2π)  (en Hz = tr/s).',
        ar: 'T = 2π / ω  و  f = 1 / T = ω / (2π)  (بوحدة Hz).',
      },
      {
        fr: 'Conversion en tours par minute : N = 60 · f = 30·ω / π.',
        ar: 'التحويل إلى دورة في الدقيقة: N = 60 · f = 30·ω / π.',
      },
    ],
    observations: [
      {
        fr: 'La flèche vecteur vitesse v reste constamment tangente au cercle de rayon R et s’allonge dès qu’on augmente R ou ω.',
        ar: 'يبقى سهم متجهة السرعة v مماساً دائماً للدائرة ذات الشعاع R ويزداد طوله عند رفع R أو ω.',
      },
      {
        fr: 'Le graphe v(R) est une droite passant par l’origine dont le coefficient directeur est exactement ω.',
        ar: 'المنحنى v(R) دالة خطية تمر من الأصل ومعاملها الموجه يساوي بالضبط ω.',
      },
    ],
    interpretations: [
      {
        fr: 'Sur une éolienne ou une turbine, les extrémités des pales atteignent des vitesses linéaires très élevées même pour un régime N modéré.',
        ar: 'في العنفات الريحية، تبلغ أطراف الشفرات سرعات خطية عالية جداً رغم تردد دوران N متوسط.',
      },
      {
        fr: 'Bien que la norme v soit constante, la direction du vecteur vitesse change sans cesse : le mouvement est accéléré (accélération centripète).',
        ar: 'رغم ثبات منظم السرعة v، فإن اتجاهها يتغير باستمرار مما يدل على وجود تسارع مركزي.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe R = 0,50 m et ajuste ω jusqu’à obtenir v = 3,00 m/s.',
        ar: 'ثبّت R = 0,50 m واضبط ω حتى تحصل على v = 3,00 m/s.',
      },
      {
        fr: 'Garde ω = 6 rad/s et fais varier R de 0,10 m à 0,60 m pour observer la proportionnalité v ∝ R.',
        ar: 'احتفظ بـ ω = 6 rad/s وغيّر R من 0,10 m إلى 0,60 m لملاحظة التناسبية v ∝ R.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un point M situé à R = 0,50 m de l’axe tourne à ω = 6 rad/s. Quelle est sa vitesse linéaire v ?',
          ar: 'نقطة M تبعد بـ R = 0,50 m عن محور الدوران وتدور بسرعة زاوية ω = 6 rad/s. ما هي سرعتها الخطية v؟',
        },
        options: [
          { fr: '1,2 m/s', ar: '1,2 m/s' },
          { fr: '3,0 m/s', ar: '3,0 m/s' },
          { fr: '6,0 m/s', ar: '6,0 m/s' },
          { fr: '12,0 m/s', ar: '12,0 m/s' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'D’après v = R · ω = 0,50 × 6 = 3,0 m/s.',
          ar: 'حسب العلاقة v = R · ω = 0,50 × 6 = 3,0 m/s.',
        },
      },
      {
        question: {
          fr: 'Si un disque tourne à la fréquence f = 2 Hz, quelle est sa vitesse de rotation N en tours/min ?',
          ar: 'إذا دار قرص بتردد f = 2 Hz، ما هو عدد دوراته في الدقيقة N؟',
        },
        options: [
          { fr: '30 tr/min', ar: '30 tr/min' },
          { fr: '60 tr/min', ar: '60 tr/min' },
          { fr: '120 tr/min', ar: '120 tr/min' },
          { fr: '240 tr/min', ar: '240 tr/min' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'N = 60 × f = 60 × 2 = 120 tours par minute.',
          ar: 'N = 60 × f = 60 × 2 = 120 دورة في الدقيقة.',
        },
      },
    ],
  },

  'mechanical-energy': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Exprimer l’énergie potentielle de pesanteur Epp = m·g·z, l’énergie cinétique Ec = ½m·v² et l’énergie mécanique Em = Ec + Epp.',
        ar: 'التعبير عن طاقة الوضع الثقالية Epp = m·g·z والطاقة الحركية Ec = ½m·v² والطاقة الميكانيكية Em = Ec + Epp.',
      },
      {
        fr: 'Vérifier la conservation de l’énergie mécanique en l’absence de frottement et calculer v_max = √(2·g·h₀).',
        ar: 'التحقق من انحفاظ الطاقة الميكانيكية في غياب الاحتكاك وحساب السرعة القصوى v_max = √(2·g·h₀).',
      },
      {
        fr: 'Interpréter la décroissance de Em en présence de frottements comme une dissipation d’énergie thermique.',
        ar: 'تفسير تناقص Em بوجود الاحتكاك كتبدد للطاقة الميكانيكية على شكل حرارة.',
      },
    ],
    summary: {
      fr: 'Sur une piste parabolique en U sans frottement, une bille lâchée sans vitesse initiale d’une hauteur h₀ convertit intégralement son énergie potentielle Epp0 = m·g·h₀ en énergie cinétique au fond de la piste (z = 0), où sa vitesse vaut v_max = √(2·g·h₀), indépendamment de sa masse. En présence de frottements, le travail résistant diminue Em à chaque aller-retour et l’oscillation s’amortit.',
      ar: 'على مسار شلجمي بدون احتكاك، تحول كرية محررة بدون سرعة بدئية من ارتفاع h₀ كامل طاقة وضعها Epp0 = m·g·h₀ إلى طاقة حركية في أخفض نقطة (z = 0)، حيث تبلغ سرعتها v_max = √(2·g·h₀) بشكل مستقل عن الكتلة. وبوجود الاحتكاك، يبدد شغل قوى الاحتكاك جزءاً من Em على شكل حرارة فتتخامد الحركة.',
    },
    keyPoints: [
      {
        fr: 'Conservation de Em (sans frottement) : Ec + Epp = m·g·h₀ = constante.',
        ar: 'انحفاظ Em (بدون احتكاك): Ec + Epp = m·g·h₀ = ثابتة.',
      },
      {
        fr: 'Vitesse au point bas : v_max = √(2·g·h₀) ne dépend que de la hauteur initiale h₀ et de g.',
        ar: 'السرعة في أخفض نقطة: v_max = √(2·g·h₀) تتعلق فقط بالارتفاع البدئي h₀ و g.',
      },
      {
        fr: 'Non-conservation (avec frottement) : ΔEm = W(f) < 0 (dissipation thermique Q = −ΔEm).',
        ar: 'عدم الانحفاظ (بوجود احتكاك): ΔEm = W(f) < 0 (تبدد حراري Q = −ΔEm).',
      },
    ],
    observations: [
      {
        fr: 'Sans frottement, la barre verte Em reste fixe tandis que les barres Ec (cyan) et Epp (ambre) se relaient en opposition de phase.',
        ar: 'بدون احتكاك، يبقى العمود الأخضر Em ثابتاً بينما يتبادل العمودان Ec (أزرق) و Epp (أصفر) الارتفاع.',
      },
      {
        fr: 'Avec frottement, la barre Em baisse progressivement et la bille remonte moins haut à chaque oscillation.',
        ar: 'بوجود الاحتكاك، ينخفض العمود Em تدريجياً ولا تعود الكرية إلى نفس الارتفاع في كل تذبذب.',
      },
    ],
    interpretations: [
      {
        fr: 'À mi-hauteur (z = h₀/2) sans frottement, les courbes Ec(z) et Epp(z) se croisent : Ec = Epp = Em / 2.',
        ar: 'عند منتصف الارتفاع (z = h₀/2) بدون احتكاك، يتقاطع المنحنيان Ec(z) و Epp(z) حيث Ec = Epp = Em / 2.',
      },
      {
        fr: 'Modifier la masse m change les valeurs en Joules de Epp et Ec, mais ne modifie pas la vitesse maximale v_max !',
        ar: 'تغيير الكتلة m يغير قيم Epp و Ec بالجول، لكنه لا يغير السرعة القصوى v_max!',
      },
    ],
    toTest: [
      {
        fr: 'Sans frottement, fais varier m de 0,5 kg à 5 kg à h₀ = 8 m : vérifie que v_max reste identique.',
        ar: 'بدون احتكاك، غيّر m من 0,5 kg إلى 5 kg عند h₀ = 8 m وتحقق من ثبات v_max.',
      },
      {
        fr: 'Active les frottements et observe la diminution de la barre Em et de la hauteur maximale atteinte.',
        ar: 'فعّل الاحتكاك ولاحظ انخفاض العمود Em وتناقص الارتفاع الأقصى للكرية.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Sans frottement, une bille est lâchée sans vitesse initiale d’une hauteur h₀ = 8 m (g = 9,81 m/s²). Quelle est sa vitesse en bas de piste ?',
          ar: 'بدون احتكاك، تُحرر كرية بدون سرعة بدئية من ارتفاع h₀ = 8 m (g = 9,81 m/s²). ما سرعتها في أخفض نقطة؟',
        },
        options: [
          { fr: '6,3 m/s', ar: '6,3 m/s' },
          { fr: '8,9 m/s', ar: '8,9 m/s' },
          { fr: '12,5 m/s', ar: '12,5 m/s' },
          { fr: '25,0 m/s', ar: '25,0 m/s' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'v_max = √(2 × 9,81 × 8) = √(156,96) ≈ 12,53 m/s.',
          ar: 'v_max = √(2 × 9,81 × 8) = √(156,96) ≈ 12,53 m/s.',
        },
      },
      {
        question: {
          fr: 'Si l’on double la masse m de la bille sans changer h₀ (sans frottement), comment varie v_max en bas de piste ?',
          ar: 'إذا ضاعفنا كتلة الكرية m دون تغيير h₀ (بدون احتكاك)، كيف تتغير السرعة القصوى v_max؟',
        },
        options: [
          { fr: 'Elle est multipliée par 2', ar: 'تتضاعف مرتين' },
          { fr: 'Elle est multipliée par √2', ar: 'تضرب في √2' },
          { fr: 'Elle reste inchangée', ar: 'تبقى ثابتة لا تتغير' },
          { fr: 'Elle est divisée par 2', ar: 'تنقسم على 2' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La masse m se simplifie dans ½m·v² = m·g·h₀ : v_max = √(2·g·h₀) est indépendante de m.',
          ar: 'تُختزل الكتلة m في العلاقة ½m·v² = m·g·h₀، إذن v_max مستقلة عن m.',
        },
      },
    ],
  },
};

export const COMPLETE_D_REAL_WORLD: Record<string, RealWorldApp> = {
  'forces-machines': {
    title: {
      fr: 'Chantier de construction : levage d’une caisse avec un palan',
      ar: 'ورش بناء: رفع حمولة باستعمال ملفاف بكرات',
    },
    context: {
      fr: 'Un ouvrier doit hisser une caisse de matériel de 16 kg au 1er étage d’un chantier, mais son effort manuel maximal confortable est limité à 45 N.',
      ar: 'يريد عامل رفع صندوق معدات كتلته 16 kg إلى الطابق الأول في ورش بناء، لكن قوته اليدوية المريحة محدودة في 45 N كحد أقصى.',
    },
    challenge: {
      fr: 'Choisis le bon système de poulies pour soulever une charge d’au moins 16 kg avec une force motrice F ≤ 45 N.',
      ar: 'اختر نظام البكرات المناسب لرفع حمولة لا تقل عن 16 kg بقوة محركة F ≤ 45 N.',
    },
    presetParams: { m: 16, pulleyType: 1 },
    checkGoal: (params) => {
      const m = params.m ?? 10;
      const pulleyType = params.pulleyType === 4 ? 4 : params.pulleyType === 2 ? 2 : 1;
      const F = (m * G_ACCEL) / pulleyType;
      const passed = m >= 16 && pulleyType === 4 && F <= 45;
      return {
        passed,
        message: passed
          ? {
              fr: `Défi réussi ! Avec le palan 4 brins, lever ${m} kg ne demande que F = ${F.toFixed(1)} N (≤ 45 N).`,
              ar: `تم تحقيق التحدي! باستعمال ملفاف 4 حبال، يتطلب رفع ${m} kg قوة F = ${F.toFixed(1)} N فقط (≤ 45 N).`,
            }
          : {
              fr: `Effort actuel F = ${F.toFixed(1)} N pour m = ${m} kg (${pulleyType} brin(s)). Garde m ≥ 16 kg et passe au palan 4 brins pour descendre sous 45 N.`,
              ar: `القوة الحالية F = ${F.toFixed(1)} N لكتلة ${m} kg (${pulleyType} حبل). احتفظ بـ m ≥ 16 kg واختر ملفاف 4 حبال للنزول تحت 45 N.`,
            },
      };
    },
  },

  'average-speed': {
    title: {
      fr: 'Code de la route Maroc : freinage d’urgence sous la pluie',
      ar: 'مدونة السير بالمغرب: فرملة استعجالية تحت المطر',
    },
    context: {
      fr: 'Sur une route nationale mouillée par la pluie, un obstacle apparaît brusquement à 50 m devant le véhicule. À 90 km/h, la collision est inévitable !',
      ar: 'على طريق وطنية مبللة بالمطر، يظهر حاجز فجأة على بُعد 50 m أمام السيارة. عند 90 km/h يكون الاصطدام محتماً!',
    },
    challenge: {
      fr: 'En conservant la route mouillée (wet = 1), adapte la vitesse (et le temps de réaction) pour t’arrêter avant l’obstacle avec d_A ≤ 48 m.',
      ar: 'مع الإبقاء على الطريق المبلل (wet = 1)، اضبط السرعة (ومدة رد الفعل) للتوقف قبل الحاجز بحيث d_A ≤ 48 m.',
    },
    presetParams: { vKmh: 90, tReact: 1.0, wet: 1 },
    checkGoal: (params) => {
      const vKmh = params.vKmh ?? 60;
      const tReact = params.tReact ?? 1.0;
      const wet = params.wet === 1 ? 1 : 0;
      const mu = wet === 1 ? 0.35 : 0.75;
      const vMs = vKmh / 3.6;
      const dA = vMs * tReact + (vMs * vMs) / (2 * mu * G_ACCEL);
      const passed = wet === 1 && dA <= 48;
      return {
        passed,
        message: passed
          ? {
              fr: `Bravo ! Sur route mouillée à ${vKmh} km/h, tu t’arrêtes en ${dA.toFixed(1)} m (avant l’obstacle de 50 m).`,
              ar: `أحسنت! على الطريق المبلل بسرعة ${vKmh} km/h، تتوقف السيارة في ${dA.toFixed(1)} m (قبل الحاجز عند 50 m).`,
            }
          : {
              fr:
                wet !== 1
                  ? 'Garde la condition « Route mouillée » pour ce défi de sécurité routière !'
                  : `Distance d’arrêt actuelle d_A = ${dA.toFixed(1)} m (> 48 m). Réduis la vitesse sur route mouillée !`,
              ar:
                wet !== 1
                  ? 'يجب الإبقاء على حالة «طريق مبلل» في هذا التحدي!'
                  : `مسافة التوقف الحالية d_A = ${dA.toFixed(1)} m (> 48 m). خفّض السرعة على الطريق المبلل!`,
            },
      };
    },
  },

  'inertia-principle': {
    title: {
      fr: 'Métrologie de laboratoire : étalonnage d’un MRU sur table à coussin d’air',
      ar: 'مختبر الفيزياء: معايرة حركة مستقيمية منتظمة على منضدة هوائية',
    },
    context: {
      fr: 'Pour enregistrer une chronophotographie de référence à vitesse constante 4,0 m/s, le technicien a oublié d’allumer la soufflerie de la table.',
      ar: 'لتسجيل كرونوفوتوغرافيا مرجعية بسرعة ثابتة 4,0 m/s، نسي التقني تشغيل مضخة الوسادة الهوائية للمنضدة.',
    },
    challenge: {
      fr: 'Obtiens un mouvement rectiligne uniforme (f = 0) à exactement v₀ = 4,0 m/s.',
      ar: 'احصل على حركة مستقيمية منتظمة (f = 0) بسرعة بدئية تساوي بالضبط v₀ = 4,0 m/s.',
    },
    presetParams: { v0: 4, airCushion: 0 },
    checkGoal: (params) => {
      const v0 = params.v0 ?? 3;
      const airCushion = params.airCushion === 0 ? 0 : 1;
      const passed = airCushion === 1 && Math.abs(v0 - 4) < 0.01;
      return {
        passed,
        message: passed
          ? {
              fr: 'Parfait ! Le coussin d’air compense le poids (ΣF = 0) : MRU calibré à v₀ = 4,0 m/s.',
              ar: 'ممتاز! الوسادة الهوائية تعادل الوزن (ΣF = 0): حركة مستقيمية منتظمة معايرة عند v₀ = 4,0 m/s.',
            }
          : {
              fr:
                airCushion === 0
                  ? 'Active le coussin d’air (f = 0) pour supprimer les frottements et obtenir un MRU.'
                  : `Coussin d’air actif, mais v₀ = ${v0.toFixed(1)} m/s : règle v₀ exactement sur 4,0 m/s.`,
              ar:
                airCushion === 0
                  ? 'فعّل الوسادة الهوائية (f = 0) لإزالة الاحتكاك والحصول على حركة مستقيمية منتظمة.'
                  : `الوسادة الهوائية نشطة، لكن v₀ = ${v0.toFixed(1)} m/s: اضبطها على 4,0 m/s بالضبط.`,
            },
      };
    },
  },

  'torque-equilibrium': {
    title: {
      fr: 'Grue de chantier : équilibrage de la flèche par contrepoids',
      ar: 'رافعة ورش: موازنة الذراع باستعمال الثقل الموازن',
    },
    context: {
      fr: 'Une charge exerce une force F₁ = 12 N à un bras de levier r₁ = 0,25 m (M₁ = +3,00 N·m). Le contrepoids actuel (F₂ = 6 N à r₂ = 0,20 m) est insuffisant.',
      ar: 'تطبق حمولة قوة F₁ = 12 N على بُعد r₁ = 0,25 m (M₁ = +3,00 N·m)، بينما الثقل الموازن الحالي (F₂ = 6 N عند r₂ = 0,20 m) غير كافٍ.',
    },
    challenge: {
      fr: 'En gardant F₁ = 12 N et r₁ = 0,25 m, règle le contrepoids (F₂ et/ou r₂) pour équilibrer la grue (|ΣM| ≤ 0,15 N·m).',
      ar: 'مع الإبقاء على F₁ = 12 N و r₁ = 0,25 m، اضبط الثقل الموازن (F₂ و/أو r₂) لتحقيق التوازن (|ΣM| ≤ 0,15 N·m).',
    },
    presetParams: { F1: 12, r1: 0.25, F2: 6, r2: 0.2 },
    checkGoal: (params) => {
      const F1 = params.F1 ?? 10;
      const r1 = params.r1 ?? 0.3;
      const F2 = params.F2 ?? 6;
      const r2 = params.r2 ?? 0.4;
      const sumM = F1 * r1 - F2 * r2;
      const keepLoad = Math.abs(F1 - 12) < 0.01 && Math.abs(r1 - 0.25) < 0.01;
      const passed = keepLoad && Math.abs(sumM) <= 0.15;
      return {
        passed,
        message: passed
          ? {
              fr: `Grue équilibrée ! M₁ = +3,00 N·m et M₂ = −${(F2 * r2).toFixed(2)} N·m (|ΣM| = ${Math.abs(sumM).toFixed(2)} N·m).`,
              ar: `توازنت الرافعة! M₁ = +3,00 N·m و M₂ = −${(F2 * r2).toFixed(2)} N·m (|ΣM| = ${Math.abs(sumM).toFixed(2)} N·m).`,
            }
          : {
              fr: !keepLoad
                ? 'Conserve la charge imposée F₁ = 12 N et r₁ = 0,25 m, et ajuste uniquement F₂ et r₂.'
                : `Déséquilibre actuel ΣM = ${sumM >= 0 ? '+' : ''}${sumM.toFixed(2)} N·m : vise F₂·r₂ ≈ 3,00 N·m.`,
              ar: !keepLoad
                ? 'احتفظ بالحمولة المفروضة F₁ = 12 N و r₁ = 0,25 m واضبط فقط F₂ و r₂.'
                : `اختلال حالي ΣM = ${sumM >= 0 ? '+' : ''}${sumM.toFixed(2)} N·m: اضبط بحيث F₂·r₂ ≈ 3,00 N·m.`,
            },
      };
    },
  },

  'fixed-axis-rotation': {
    title: {
      fr: 'Centrale hydraulique : réglage de la vitesse périphérique d’une turbine',
      ar: 'محطة كهرومائية: ضبط السرعة المحيطية لعنفة دوارة',
    },
    context: {
      fr: 'Le rotor d’une petite turbine de rayon R = 0,50 m tourne actuellement trop lentement (ω = 2 rad/s, soit v = 1,0 m/s).',
      ar: 'يدور دوار عنفة صغيرة شعاعها R = 0,50 m ببطء شديد حالياً (ω = 2 rad/s أي v = 1,0 m/s).',
    },
    challenge: {
      fr: 'Pour R = 0,50 m, règle la vitesse angulaire ω afin d’obtenir une vitesse linéaire périphérique v ∈ [2,8 ; 3,2] m/s.',
      ar: 'عند الشعاع R = 0,50 m، اضبط السرعة الزاوية ω للحصول على سرعة خطية محيطية v ∈ [2,8 ; 3,2] m/s.',
    },
    presetParams: { omega: 2, R: 0.5 },
    checkGoal: (params) => {
      const omega = params.omega ?? 4;
      const R = params.R ?? 0.3;
      const v = R * omega;
      const keepR = Math.abs(R - 0.5) < 0.01;
      const passed = keepR && v >= 2.8 && v <= 3.2;
      return {
        passed,
        message: passed
          ? {
              fr: `Réglage optimal ! À R = 0,50 m et ω = ${omega.toFixed(1)} rad/s, v = ${v.toFixed(2)} m/s ∈ [2,8 ; 3,2] m/s.`,
              ar: `ضبط مثالي! عند R = 0,50 m و ω = ${omega.toFixed(1)} rad/s، تبلغ السرعة v = ${v.toFixed(2)} m/s.`,
            }
          : {
              fr: !keepR
                ? 'Conserve le rayon de la turbine R = 0,50 m et ajuste uniquement ω.'
                : `Vitesse actuelle v = ${v.toFixed(2)} m/s : augmente ω (indice : ω = v / R ≈ 6 rad/s).`,
              ar: !keepR
                ? 'احتفظ بشعاع العنفة R = 0,50 m واضبط السرعة الزاوية ω فقط.'
                : `السرعة الحالية v = ${v.toFixed(2)} m/s: اضبط ω (تلميح: ω = v / R ≈ 6 rad/s).`,
            },
      };
    },
  },

  'mechanical-energy': {
    title: {
      fr: 'Ingénierie de parc d’attractions : conception d’un roller-coaster',
      ar: 'هندسة مدن الألعاب: تصميم مسار أفعوانية (Roller-Coaster)',
    },
    context: {
      fr: 'Un bureau d’études conçoit la première descente d’un roller-coaster. Avec des rails mal lubrifiés et h₀ = 3 m, le wagonnet n’atteint que 6,5 m/s en bas.',
      ar: 'يصمم مكتب دراسات أول منحدر لأفعوانية. بوجود احتكاك وارتفاع h₀ = 3 m لا تتجاوز سرعة العربة 6,5 m/s في الأسفل.',
    },
    challenge: {
      fr: 'Supprime les frottements (friction = 0) et choisis la hauteur initiale h₀ pour atteindre v_max ∈ [11,5 ; 13,0] m/s au point bas.',
      ar: 'أزل الاحتكاك (friction = 0) واختر الارتفاع البدئي h₀ لبلوغ سرعة قصوى v_max ∈ [11,5 ; 13,0] m/s في أخفض نقطة.',
    },
    presetParams: { m: 2, h0: 3, friction: 1 },
    checkGoal: (params) => {
      const h0 = params.h0 ?? 6;
      const friction = params.friction === 1 ? 1 : 0;
      const effFactor = friction === 0 ? 1.0 : 0.72;
      const vMax = Math.sqrt(2 * G_ACCEL * h0 * effFactor);
      const passed = friction === 0 && vMax >= 11.5 && vMax <= 13.0;
      return {
        passed,
        message: passed
          ? {
              fr: `Conception validée ! Sans frottement depuis h₀ = ${h0.toFixed(1)} m, le wagonnet atteint v_max = ${vMax.toFixed(2)} m/s.`,
              ar: `تصميم ناجح! بدون احتكاك من ارتفاع h₀ = ${h0.toFixed(1)} m، تبلغ العربة v_max = ${vMax.toFixed(2)} m/s.`,
            }
          : {
              fr:
                friction !== 0
                  ? 'Passe d’abord en mode « Sans frottement » (rails magnétiques/lubrifiés), puis ajuste h₀.'
                  : `Vitesse actuelle v_max = ${vMax.toFixed(2)} m/s : vise h₀ entre 7,0 m et 8,5 m pour atteindre [11,5 ; 13,0] m/s.`,
              ar:
                friction !== 0
                  ? 'انتقل أولاً إلى وضع «بدون احتكاك» ثم اضبط الارتفاع h₀.'
                  : `السرعة الحالية v_max = ${vMax.toFixed(2)} m/s: اختر h₀ بين 7,0 m و 8,5 m لبلوغ [11,5 ; 13,0] m/s.`,
            },
      };
    },
  },
};
