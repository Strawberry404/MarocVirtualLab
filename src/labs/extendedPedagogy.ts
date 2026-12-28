import { CourseSheet, RealWorldApp } from '../types/lab';

const G_ACCEL = 9.81;
const MU0 = 4 * Math.PI * 1e-7;
const EARTH_RADIUS_KM = 6371;
const GM_EARTH = 3.986e14;
const FARADAY = 96500;
const M_CU = 63.5;

export const EXTENDED_COURSE_SHEETS: Record<string, CourseSheet> = {
  'levers-balance': {
    officialFile: 'docs/curriculum/primaire/6ap.md',
    stream: '6AP (Commun)',
    objectives: [
      {
        fr: 'Identifier les trois éléments caractéristiques d’un levier : le point d’appui O, la force résistante F₁ (charge) et la force motrice F₂ (effort).',
        ar: 'تحديد العناصر الثلاثة للرافعة: نقطة الارتكاز O، القوة المقاومة F₁ (الحمولة) والقوة المحركة F₂ (الجهد).',
      },
      {
        fr: 'Appliquer la loi d’équilibre des leviers F₁ · d₁ = F₂ · d₂ (égalité des moments M₁ = M₂) pour calculer une force ou un bras de levier.',
        ar: 'تطبيق قانون توازن الرافعات F₁ · d₁ = F₂ · d₂ (تساوي العزوم M₁ = M₂) لحساب قوة أو طول ذراع.',
      },
      {
        fr: 'Distinguer les trois genres de leviers dans la vie courante (ciseaux, brouette, pince à épiler) et comprendre le rôle de l’avantage mécanique d₂ / d₁.',
        ar: 'التمييز بين أنواع الرافعات الثلاثة في الحياة اليومية (المقص، العربة اليدوية، الملقط) وفهم الفائدة الميكانيكية d₂ / d₁.',
      },
    ],
    summary: {
      fr: 'Un levier est une barre rigide mobile autour d’un point d’appui O permettant de soulever une charge lourde avec un effort réduit. L’équilibre horizontal est atteint lorsque le produit « force × distance au pivot » (moment) est identique de part et d’autre : F₁ · d₁ = F₂ · d₂.',
      ar: 'الرافعة عارضة صلبة قابلة للدوران حول نقطة ارتكاز O تمكن من رفع حمولة ثقيلة بجهد أصغر. يتحقق التوازن الأفقي عندما يتساوى جداء «القوة × المسافة عن نقطة الارتكاز» (العزم) في الجانبين: F₁ · d₁ = F₂ · d₂.',
    },
    keyPoints: [
      {
        fr: 'Moment d’une force par rapport au pivot : M = F · d  (F en N, d en m, M en N·m)',
        ar: 'عزم قوة بالنسبة لنقطة الارتكاز : M = F · d  (F بالنيوتن N، d بالمتر m، M بـ N·m)',
      },
      {
        fr: 'Loi d’équilibre du levier : M₁ = M₂  ⇔  F₁ · d₁ = F₂ · d₂',
        ar: 'قانون توازن الرافعة : M₁ = M₂  ⇔  F₁ · d₁ = F₂ · d₂',
      },
      {
        fr: 'Avantage mécanique : AM = d₂ / d₁ = F₁ / F₂ (si d₂ > d₁, on soulève une charge plus grande que l’effort)',
        ar: 'الفائدة الميكانيكية : AM = d₂ / d₁ = F₁ / F₂ (إذا كان d₂ > d₁ نرفع حمولة أكبر من الجهد المبذول)',
      },
      {
        fr: 'Trois genres : 1er (appui au milieu : balançoire, ciseaux), 2e (charge au milieu : brouette, casse-noix), 3e (effort au milieu : pince à épiler)',
        ar: 'الأنواع الثلاثة: النوع 1 (الارتكاز في الوسط: أرجوحة، مقص)، النوع 2 (الحمولة في الوسط: عربة يدوية، كسارة جوز)، النوع 3 (القوة في الوسط: ملقط)',
      },
    ],
    observations: [
      {
        fr: 'Lorsque M₁ > M₂, la barre s’incline du côté de la charge F₁ ; lorsque M₂ > M₁, elle bascule du côté de l’effort F₂.',
        ar: 'عندما يكون M₁ > M₂ تميل العارضة نحو الحمولة F₁؛ وعندما يكون M₂ > M₁ تميل نحو القوة المحركة F₂.',
      },
      {
        fr: 'En éloignant le point d’application de la force motrice F₂ (augmentation de d₂), son moment M₂ augmente proportionnellement sans changer F₂.',
        ar: 'عند إبعاد نقطة تأثير القوة المحركة F₂ (زيادة d₂)، يزداد عزمها M₂ بشكل متناسب دون تغيير شدة F₂.',
      },
      {
        fr: 'Sur le graphe M₂(d₂), le point d’équilibre correspond exactement à l’intersection de la droite M₂ avec la ligne horizontale M₁.',
        ar: 'على المنحنى M₂(d₂)، توافق نقطة التوازن بالضبط تقاطع المستقيم M₂ مع الخط الأفقي M₁.',
      },
    ],
    interpretations: [
      {
        fr: 'Le levier ne crée pas d’énergie : il permet de diviser l’effort nécessaire par le rapport d₂ / d₁ en échange d’un déplacement plus grand du côté moteur.',
        ar: 'لا تخلق الرافعة طاقة جديدة، بل تسمح بتقليص القوة اللازمة بنسبة d₂ / d₁ مقابل مسافة انتقال أكبر في جهة الجهد.',
      },
      {
        fr: 'Plus la charge est proche du point d’appui (petit d₁) et plus l’effort en est éloigné (grand d₂), plus il est facile de la soulever.',
        ar: 'كلما كانت الحمولة أقرب إلى نقطة الارتكاز (d₁ صغير) وكان الجهد أبعد عنها (d₂ كبير)، كان رفعها أسهل.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer F₁ = 10 N, d₁ = 1,0 m, F₂ = 5 N et augmenter d₂ jusqu’à 2,0 m pour vérifier l’équilibre M₁ = M₂ = 10,0 N·m.',
        ar: 'تثبيت F₁ = 10 N و d₁ = 1,0 m و F₂ = 5 N ثم زيادة d₂ إلى 2,0 m للتحقق من التوازن M₁ = M₂ = 10,0 N·m.',
      },
      {
        fr: 'Doubler F₁ de 8 N à 16 N à d₁ = 0,5 m et vérifier qu’il faut doubler F₂ ou d₂ pour rétablir l’équilibre.',
        ar: 'مضاعفة F₁ من 8 N إلى 16 N عند d₁ = 0,5 m والتحقق من ضرورة مضاعفة F₂ أو d₂ لاستعادة التوازن.',
      },
      {
        fr: 'Tester d₁ = d₂ = 1,0 m : vérifier que l’équilibre exige F₁ = F₂ (principe de la balance de Roberval).',
        ar: 'اختبار d₁ = d₂ = 1,0 m والتحقق من أن التوازن يتطلب F₁ = F₂ (مبدأ ميزان روبيرفال).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une charge F₁ = 12 N est placée à d₁ = 0,5 m du point d’appui. Pour équilibrer le levier avec une force motrice F₂ = 4 N, quelle doit être la longueur du bras d₂ ?',
          ar: 'تُوضع حمولة F₁ = 12 N على بُعد d₁ = 0,5 m من نقطة الارتكاز. لتحقيق التوازن بقوة محركة F₂ = 4 N، ما طول الذراع d₂ اللازم؟',
        },
        options: [
          { fr: '0,5 m', ar: '0,5 m' },
          { fr: '1,0 m', ar: '1,0 m' },
          { fr: '1,5 m', ar: '1,5 m' },
          { fr: '2,0 m', ar: '2,0 m' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D’après la loi des leviers F₁ · d₁ = F₂ · d₂, on obtient d₂ = (12 × 0,5) / 4 = 6 / 4 = 1,5 m.',
          ar: 'حسب قانون الرافعات F₁ · d₁ = F₂ · d₂، نجد d₂ = (12 × 0,5) / 4 = 6 / 4 = 1,5 m.',
        },
      },
      {
        question: {
          fr: 'Parmi ces objets usuels, lequel est un levier du 2ᵉ genre (la charge résistante est située entre le point d’appui et la force motrice) ?',
          ar: 'من بين الأدوات التالية، أيّها يمثل رافعة من النوع الثاني (تقع الحمولة المقاومة بين نقطة الارتكاز والقوة المحركة)؟',
        },
        options: [
          { fr: 'Une paire de ciseaux', ar: 'مقص' },
          { fr: 'Une brouette', ar: 'عربة يدوية (برويطة)' },
          { fr: 'Une pince à épiler', ar: 'ملقط' },
          { fr: 'Une balançoire à bascule', ar: 'أرجوحة التوازن' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Dans la brouette, le point d’appui est la roue à l’avant, la charge est au milieu dans la cuve et la force motrice s’exerce aux poignées : c’est un levier du 2ᵉ genre.',
          ar: 'في العربة اليدوية، نقطة الارتكاز هي العجلة الأمامية، والحمولة في الوسط، والقوة المحركة عند المقبضين؛ فهي رافعة من النوع الثاني.',
        },
      },
    ],
  },

  'combustion-reaction': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC / 6AP (Commun)',
    objectives: [
      {
        fr: 'Identifier les réactifs (combustible : butane C₄H₁₀ ; comburant : dioxygène O₂) et les produits d’une combustion.',
        ar: 'تحديد المتفاعلات (المحروق: البوتان C₄H₁₀؛ المحرق: ثنائي الأوكسجين O₂) ونواتج الاحتراق.',
      },
      {
        fr: 'Distinguer expérimentalement la combustion complète (flamme bleue, CO₂ + H₂O) de la combustion incomplète (flamme jaune fuligineuse, C + CO + CO₂ + H₂O).',
        ar: 'التمييز تجريبياً بين الاحتراق الكامل (لهب أزرق، CO₂ + H₂O) والاحتراق غير الكامل (لهب أصفر مدخن، C + CO + CO₂ + H₂O).',
      },
      {
        fr: 'Écrire l’équation équilibrée de la combustion complète du butane et connaître les règles de prévention contre l’intoxication au monoxyde de carbone CO.',
        ar: 'كتابة المعادلة المتوازنة للاحتراق الكامل للبوتان ومعرفة قواعد الوقاية من التسمم بغاز أحادي أوكسيد الكربون CO.',
      },
    ],
    summary: {
      fr: 'La combustion du butane (C₄H₁₀) dans le dioxygène de l’air dépend de la quantité d’air disponible. Lorsque le dioxygène est en excès (virole ouverte, r ≥ 1), la combustion est complète : la flamme est bleue, très chaude, et produit uniquement CO₂ (qui trouble l’eau de chaux) et H₂O. En défaut d’air (r < 1), elle devient incomplète : la flamme est jaune, laisse un dépôt noir de carbone (suie) et dégage du monoxyde de carbone CO, gaz toxique mortel.',
      ar: 'يتعلق احتراق البوتان (C₄H₁₀) في ثنائي أوكسجين الهواء بكمية الهواء المتوفرة. عند وفرة O₂ (الفتحة مفتوحة، r ≥ 1) يكون الاحتراق كاملاً: لهب أزرق وحار ينتج فقط CO₂ (يعكر ماء الجير) و H₂O. وعند نقص الهواء (r < 1) يصبح الاحتراق غير كامل: لهب أصفر يترك راسباً أسود من الكربون (السخام) وينتج غاز CO السام والقاتل.',
    },
    keyPoints: [
      {
        fr: 'Équation de la combustion complète du butane : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O',
        ar: 'معادلة الاحتراق الكامل للبوتان : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O',
      },
      {
        fr: 'Tests d’identification : eau de chaux limpide qui se trouble → présence de CO₂ ; buée sur paroi froide → H₂O ; dépôt noir sur soucoupe → carbone C.',
        ar: 'روائز الكشف: تعكر ماء الجير ← وجود CO₂؛ تكاثف بخار الماء على جدار بارد ← H₂O؛ راسب أسود على صحن ← الكربون C.',
      },
      {
        fr: 'Danger majeur : le monoxyde de carbone (CO) est un gaz incolore, inodore et mortel produit lors d’une combustion incomplète.',
        ar: 'خطر قاتل: أحادي أوكسيد الكربون (CO) غاز عديم اللون والرائحة وسام جداً ينتج عن الاحتراق غير الكامل.',
      },
      {
        fr: 'Prévention : aérer les pièces, nettoyer les brûleurs des chauffe-eau à gaz et vérifier que la flamme reste bien bleue.',
        ar: 'الوقاية: تهوية الغرف والحمامات، تنظيف مواقد سخانات الماء بالغاز والتأكد من أن اللهب أزرق دائماً.',
      },
    ],
    observations: [
      {
        fr: 'Virole largement ouverte (r ≥ 1) : flamme bleue, peu éclairante mais très chaude (≈ 1400 °C), taux de CO nul (0 ppm), aucun dépôt noir.',
        ar: 'عند فتح مدخل الهواء جيداً (r ≥ 1): لهب أزرق قليل الإضاءة لكنه شديد الحرارة (≈ 1400 °C)، ونسبة CO منعدمة (0 ppm) دون سخام.',
      },
      {
        fr: 'Virole fermée ou insuffisante (r < 1) : flamme jaune orangé éclairante et fumeuse, température plus basse, dépôt noir de suie et montée rapide du CO.',
        ar: 'عند غلق أو تضييق مدخل الهواء (r < 1): لهب أصفر برتقالي مضيء ومدخن، حرارة أقل، راسب أسود وارتفاع سريع لتركيز CO.',
      },
      {
        fr: 'Lorsqu’on augmente le débit de butane sans augmenter l’apport d’air, le ratio r chute et la combustion bascule du régime complet vers le régime incomplet.',
        ar: 'عند رفع صبيب البوتان دون زيادة التهوية، تنخفض النسبة r ويتحول الاحتراق من كامل إلى غير كامل.',
      },
    ],
    interpretations: [
      {
        fr: 'La couleur jaune de la flamme provient de fines particules de carbone (C) portées à incandescence qui n’ont pas trouvé assez de O₂ pour s’oxyder en CO₂.',
        ar: 'يرجع اللون الأصفر للهب إلى توهج دقائق الكربون (C) العالقة التي لم تجد كمية كافية من O₂ لتتأكسد إلى CO₂.',
      },
      {
        fr: 'L’aération d’un local équipé d’un appareil à gaz garantit le maintien du rapport air/combustible au-dessus du seuil stœchiométrique (r ≥ 1) et empêche la formation de CO.',
        ar: 'تضمن تهوية المكان المجهز بجهاز غاز بقاء نسبة الهواء/الوقود فوق العتبة التناسقية (r ≥ 1) وتمنع تكوّن غاز CO.',
      },
    ],
    toTest: [
      {
        fr: 'À débit Q = 2, réduire progressivement l’air de 80 % à 20 % et repérer le seuil critique de passage à la flamme jaune (air = 36 %, r = 1).',
        ar: 'عند صبيب Q = 2، خفض الهواء تدريجياً من 80% إلى 20% وتحديد عتبة التحول إلى اللهب الأصفر (هواء = 36%، r = 1).',
      },
      {
        fr: 'Passer à Q = 4 et vérifier sur le graphe CO(air) qu’il faut au moins 75 % d’air pour annuler totalement le CO.',
        ar: 'الانتقال إلى Q = 4 والتحقق عبر المنحنى CO(air) من ضرورة توفير 75% من الهواء على الأقل لانعدام CO.',
      },
      {
        fr: 'Comparer la température de la flamme bleue et de la flamme jaune pour comprendre pourquoi on chauffe toujours avec une flamme bleue.',
        ar: 'مقارنة درجة حرارة اللهب الأزرق واللهب الأصفر لفهم سبب تفضيل اللهب الأزرق للتسخين.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Lorsqu’on ferme la virole d’un bec Bunsen alimenté au butane, la flamme devient jaune et fumeuse. Quels produits dangereux ou solides caractérisent cette combustion incomplète ?',
          ar: 'عند غلق مدخل الهواء لموقد بنزن يعمل بالبوتان، يصبح اللهب أصفر ومدخناً. ما الناتجان السام والصلب المميزان لهذا الاحتراق غير الكامل؟',
        },
        options: [
          { fr: 'Dioxygène (O₂) et vapeur d’eau (H₂O)', ar: 'ثنائي الأوكسجين (O₂) وبخار الماء (H₂O)' },
          { fr: 'Monoxyde de carbone (CO) et carbone (C, suie)', ar: 'أحادي أوكسيد الكربون (CO) والكربون (C، السخام)' },
          { fr: 'Diazote (N₂) et dioxyde de carbone (CO₂)', ar: 'ثنائي الأزوت (N₂) وثنائي أوكسيد الكربون (CO₂)' },
          { fr: 'Uniquement du dioxyde de carbone (CO₂) et de l’eau', ar: 'فقط ثنائي أوكسيد الكربون (CO₂) والماء' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Par manque de dioxygène (O₂), la combustion du butane devient incomplète : elle produit du carbone noir C (suie) et du monoxyde de carbone CO, gaz incolore, inodore et mortel.',
          ar: 'بسبب نقص ثنائي الأوكسجين (O₂)، يصبح احتراق البوتان غير كامل وينتج الكربون الأسود C (السخام) وأحادي أوكسيد الكربون CO السام.',
        },
      },
      {
        question: {
          fr: 'Quelle est l’équation chimique correctement équilibrée de la combustion complète du butane (C₄H₁₀) dans le dioxygène (O₂) ?',
          ar: 'ما هي المعادلة الكيميائية المتوازنة الصحيحة للاحتراق الكامل للبوتان (C₄H₁₀) في ثنائي الأوكسجين (O₂)؟',
        },
        options: [
          { fr: 'C₄H₁₀ + 6 O₂ → 4 CO₂ + 5 H₂O', ar: 'C₄H₁₀ + 6 O₂ → 4 CO₂ + 5 H₂O' },
          { fr: '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O', ar: '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O' },
          { fr: '2 C₄H₁₀ + 10 O₂ → 8 CO₂ + 10 H₂O', ar: '2 C₄H₁₀ + 10 O₂ → 8 CO₂ + 10 H₂O' },
          { fr: 'C₄H₁₀ + 9 O₂ → 4 CO + 5 H₂O', ar: 'C₄H₁₀ + 9 O₂ → 4 CO + 5 H₂O' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Conservation des atomes : 8 atomes de C, 20 atomes de H et 26 atomes de O de chaque côté → 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.',
          ar: 'انحفاظ الذرات: 8 ذرات كربون C و 20 ذرة هيدروجين H و 26 ذرة أوكسجين O في كل طرف ← 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.',
        },
      },
    ],
  },

  'work-kinetic-energy': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Calculer le travail du poids W(P) = m·g·L·sin(α) (travail moteur) et le travail de la force de frottement W(f) = −μ·m·g·cos(α)·L (travail résistant) sur un plan incliné.',
        ar: 'حساب شغل الوزن W(P) = m·g·L·sin(α) (شغل محرك) وشغل قوة الاحتكاك W(f) = −μ·m·g·cos(α)·L (شغل مقاوم) على مستوى مائل.',
      },
      {
        fr: 'Énoncer et appliquer le théorème de l’énergie cinétique (TEC) entre A et B : ΔEc = Ec(B) − Ec(A) = Σ W_AB(F_ext) pour déterminer la vitesse vB.',
        ar: 'نص وتطبيق مبرهنة الطاقة الحركية بين A و B: ΔEc = Ec(B) − Ec(A) = Σ W_AB(F_ext) لتحديد السرعة vB.',
      },
      {
        fr: 'Exploiter les courbes Ec(x) et Epp(x) pour analyser la conservation de l’énergie mécanique (μ = 0) et sa dissipation thermique par frottement (μ > 0).',
        ar: 'استثمار المنحنيين Ec(x) و Epp(x) لتحليل انحفاظ الطاقة الميكانيكية (μ = 0) وتبددها حرارياً بالاحتكاك (μ > 0).',
      },
    ],
    summary: {
      fr: 'D’après le théorème de l’énergie cinétique (TEC), la variation d’énergie cinétique d’un solide en translation entre A et B est égale à la somme des travaux des forces extérieures appliquées. Sur un plan incliné descendant de longueur L, le poids effectue un travail moteur, la réaction normale un travail nul et les frottements un travail résistant négatif qui réduit la vitesse finale vB.',
      ar: 'حسب مبرهنة الطاقة الحركية، يساوي تغير الطاقة الحركية لجسم صلب في إزاحة بين A و B مجموع أشغال القوى الخارجية المطبقة عليه. على مستوى مائل نازل طوله L، ينجز الوزن شغلاً محركاً، والمركبة المنظمية شغلاً منعدماً، وقوة الاحتكاك شغلاً مقاوماً سالباً يخفض السرعة النهائية vB.',
    },
    keyPoints: [
      {
        fr: 'Énergie cinétique de translation : Ec = ½ · m · v²  (en J, m en kg, v en m·s⁻¹)',
        ar: 'الطاقة الحركية للإزاحة : Ec = ½ · m · v²  (بالجول J، m بـ kg، v بـ m·s⁻¹)',
      },
      {
        fr: 'Théorème de l’énergie cinétique : ΔEc = Ec(B) − Ec(A) = W(P) + W(RN) + W(f)',
        ar: 'مبرهنة الطاقة الحركية : ΔEc = Ec(B) − Ec(A) = W(P) + W(RN) + W(f)',
      },
      {
        fr: 'En descente : W(P) = +m·g·L·sin(α), W(RN) = 0 et W(f) = −f·L = −μ·m·g·cos(α)·L',
        ar: 'أثناء النزول: W(P) = +m·g·L·sin(α) و W(RN) = 0 و W(f) = −f·L = −μ·m·g·cos(α)·L',
      },
      {
        fr: 'Vitesse finale (vA = 0) : vB = √(2 · ΔEc / m) = √(2·g·L·(sin α − μ·cos α)) si μ < tan α',
        ar: 'السرعة النهائية (vA = 0): vB = √(2 · ΔEc / m) = √(2·g·L·(sin α − μ·cos α)) إذا كان μ < tan α',
      },
    ],
    observations: [
      {
        fr: 'Sans frottement (μ = 0), la droite Ec(x) est symétrique de Epp(x) : la perte d’énergie potentielle devient intégralement de l’énergie cinétique.',
        ar: 'بدون احتكاك (μ = 0)، يكون المستقيم Ec(x) متماثلاً مع Epp(x): يتحول نقص طاقة الوضع كلياً إلى طاقة حركية.',
      },
      {
        fr: 'Lorsque μ augmente, le travail résistant |W(f)| croît, la pente de Ec(x) baisse et la vitesse vB en bas du plan diminue fortement.',
        ar: 'كلما ازداد μ، يكبر الشغل المقاوم |W(f)| وينخفض ميل Ec(x) وتتناقص السرعة vB أسفل المستوى بشكل واضح.',
      },
      {
        fr: 'La vitesse vB ne dépend pas de la masse m tant que le coefficient de frottement μ reste constant (m se simplifie dans ΔEc / m).',
        ar: 'لا تتعلق السرعة vB بالكتلة m ما دام معامل الاحتكاك μ ثابتاً (تُختزل m في النسبة ΔEc / m).',
      },
    ],
    interpretations: [
      {
        fr: 'La réaction normale RN étant toujours orthogonale au vecteur déplacement, son travail est strictement nul et elle ne modifie jamais Ec.',
        ar: 'بما أن المركبة المنظمية RN عمودية دائماً على متجهة الانتقال، فإن شغلها منعدم تماماً ولا تغير الطاقة الحركية.',
      },
      {
        fr: 'Lorsque μ ≥ tan(α), la force maximale de frottement compense la composante motrice m·g·sin(α) du poids et le solide reste bloqué en haut du plan.',
        ar: 'عندما يكون μ ≥ tan(α)، تعادل قوة الاحتكاك مركبة الوزن المحركة m·g·sin(α) فيبقى الجسم ساكناً فوق المستوى.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer α = 20°, L = 4 m, μ = 0 et faire varier m de 1 kg à 5 kg : constater que W(P) est multiplié par 5 mais vB reste constante (≈ 5,18 m/s).',
        ar: 'تثبيت α = 20° و L = 4 m و μ = 0 وتغيير m من 1 kg إلى 5 kg: ملاحظة تضاعف W(P) خمس مرات مع ثبات vB (≈ 5,18 m/s).',
      },
      {
        fr: 'À m = 2 kg, α = 20°, L = 4 m, augmenter μ de 0 à 0,20 et comparer ΔEc à W(P) + W(f).',
        ar: 'عند m = 2 kg و α = 20° و L = 4 m، زيادة μ من 0 إلى 0,20 ومقارنة ΔEc مع المجموع W(P) + W(f).',
      },
      {
        fr: 'Régler α = 15° et monter μ à 0,30 (> tan 15° ≈ 0,27) : vérifier que ΔEc = 0 J et vB = 0 m/s.',
        ar: 'ضبط α = 15° ورفع μ إلى 0,30 (> tan 15° ≈ 0,27): التحقق من أن ΔEc = 0 J و vB = 0 m/s.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un solide de masse m = 2 kg glisse sans vitesse initiale sur un plan incliné d’angle α = 30° sur une longueur L = 4 m sans frottement (g = 10 m·s⁻²). Quelle est son énergie cinétique en bas du plan ?',
          ar: 'ينزلق جسم صلب كتلته m = 2 kg بدون سرعة بدئية على مستوى مائل بزاوية α = 30° على طول L = 4 m بدون احتكاك (g = 10 m·s⁻²). ما طاقته الحركية أسفل المستوى؟',
        },
        options: [
          { fr: '20 J', ar: '20 J' },
          { fr: '40 J', ar: '40 J' },
          { fr: '69,3 J', ar: '69,3 J' },
          { fr: '80 J', ar: '80 J' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Par le TEC : Ec(B) − 0 = W(P) + W(RN) = m·g·L·sin(30°) + 0 = 2 × 10 × 4 × 0,5 = 40 J.',
          ar: 'حسب مبرهنة الطاقة الحركية: Ec(B) − 0 = W(P) + W(RN) = m·g·L·sin(30°) + 0 = 2 × 10 × 4 × 0,5 = 40 J.',
        },
      },
      {
        question: {
          fr: 'En présence d’une force de frottement constante f = μ·m·g·cos(α) opposée au mouvement sur une distance L, que valent W(f) et la variation d’énergie mécanique ΔEm ?',
          ar: 'بوجود قوة احتكاك ثابتة f = μ·m·g·cos(α) معاكسة لمنحى الحركة على مسافة L، ماذا يساوي شغلها W(f) وكيف تتغير الطاقة الميكانيكية ΔEm؟',
        },
        options: [
          { fr: 'W(f) = +μ·m·g·cos(α)·L > 0 et Em augmente', ar: 'W(f) = +μ·m·g·cos(α)·L > 0 وتزداد Em' },
          { fr: 'W(f) = 0 et Em reste constante', ar: 'W(f) = 0 وتبقى Em ثابتة' },
          { fr: 'W(f) = −μ·m·g·cos(α)·L < 0 et Em diminue (ΔEm = W(f))', ar: 'W(f) = −μ·m·g·cos(α)·L < 0 وتنقص Em بحيث ΔEm = W(f)' },
          { fr: 'W(f) = −μ·m·g·sin(α)·L < 0 et Em reste constante', ar: 'W(f) = −μ·m·g·sin(α)·L < 0 وتبقى Em ثابتة' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La force f étant opposée au déplacement (angle 180°), son travail est résistant : W(f) = −f·L = −μ·m·g·cos(α)·L < 0, et l’énergie mécanique décroît de ΔEm = W(f).',
          ar: 'بما أن قوة الاحتكاك معاكسة للانتقال (الزاوية 180°)، فشغلها مقاوم سالب W(f) = −μ·m·g·cos(α)·L < 0، وتتناقص الطاقة الميكانيكية بمقدار ΔEm = W(f).',
        },
      },
    ],
  },

  'magnetic-field-solenoid': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Décrire la topographie du champ magnétique à l’intérieur d’un solénoïde long (champ uniforme, lignes de champ parallèles à l’axe).',
        ar: 'وصف طوبوغرافية المجال المغناطيسي داخل ملف لولبي طويل (مجال منتظم وخطوط مجال متوازية مع المحور).',
      },
      {
        fr: 'Déterminer le sens du vecteur champ magnétique B et les faces Nord/Sud par la règle de la main droite.',
        ar: 'تحديد منحى متجهة المجال المغناطيسي B والوجهين الشمالي والجنوبي باستعمال قاعدة اليد اليمنى.',
      },
      {
        fr: 'Appliquer la relation B = μ₀ · (N / L) · |I| et exploiter la courbe linéaire B = f(|I|).',
        ar: 'تطبيق العلاقة B = μ₀ · (N / L) · |I| واستثمار المنحنى الخطي B = f(|I|).',
      },
    ],
    summary: {
      fr: 'Un solénoïde long parcouru par un courant continu I crée en son intérieur un champ magnétique uniforme parallèle à son axe. Son intensité vaut B = μ₀ · n · |I| où n = N / L est le nombre de spires par mètre et μ₀ = 4π × 10⁻⁷ T·m·A⁻¹. Inverser le sens du courant inverse la polarité Nord/Sud du solénoïde.',
      ar: 'يُحدث ملف لولبي طويل يمر فيه تيار مستمر I مجالاً مغناطيسياً منتظماً بداخله وموازياً لمحوره. شدته B = μ₀ · n · |I| حيث n = N / L عدد اللفات في المتر و μ₀ = 4π × 10⁻⁷ T·m·A⁻¹. عكس منحى التيار يعكس قطبية الملف (الشمالي/الجنوبي).',
    },
    keyPoints: [
      {
        fr: 'Intensité au centre d’un solénoïde long : B = μ₀ · n · |I| = μ₀ · (N / L) · |I|  (en T)',
        ar: 'شدة المجال في مركز ملف لولبي طويل : B = μ₀ · n · |I| = μ₀ · (N / L) · |I|  (بالتسلا T)',
      },
      {
        fr: 'Perméabilité magnétique du vide : μ₀ = 4π × 10⁻⁷ T·m·A⁻¹ (L doit être convertie en mètres)',
        ar: 'نفاذية الفراغ المغناطيسية : μ₀ = 4π × 10⁻⁷ T·m·A⁻¹ (يجب تحويل الطول L إلى المتر)',
      },
      {
        fr: 'Densité linéique de spires : n = N / L  (en m⁻¹) ; augmenter N ou réduire L renforce B',
        ar: 'كثافة اللفات الطولية : n = N / L  (بـ m⁻¹)؛ رفع N أو تقليص L يضاعف شدة المجال B',
      },
      {
        fr: 'Orientation : le vecteur B sort par la face Nord et entre par la face Sud (règle de la main droite).',
        ar: 'الاتجاه والمنحى: تخرج المتجهة B من الوجه الشمالي وتدخل من الوجه الجنوبي (قاعدة اليد اليمنى).',
      },
    ],
    observations: [
      {
        fr: 'Le graphe B = f(|I|) est une droite passant par l’origine de pente k = μ₀ · n : B est strictement proportionnel à |I|.',
        ar: 'المنحنى B = f(|I|) مستقيم يمر من الأصل معامله الموجه k = μ₀ · n، مما يثبت تناسب B مع |I|.',
      },
      {
        fr: 'Pour un même nombre de spires N, raccourcir la longueur L augmente la densité n = N / L et intensifie le champ B.',
        ar: 'لعدد اللفات نفسه N، تقليص الطول L يرفع الكثافة n = N / L ويزيد من شدة المجال B.',
      },
      {
        fr: 'Le passage de I > 0 à I < 0 inverse immédiatement l’orientation du vecteur B sans modifier sa norme pour un même |I|.',
        ar: 'الانتقال من I > 0 إلى I < 0 يعكس فوراً منحى المتجهة B دون تغيير شدتها بالنسبة لنفس القيمة |I|.',
      },
    ],
    interpretations: [
      {
        fr: 'La superposition des champs élémentaires de chaque spire alignée produit un champ uniforme au centre du solénoïde, à la base du fonctionnement des électroaimants.',
        ar: 'يؤدي تراكب المجالات المغناطيسية لجميع اللفات المتراصة إلى مجال منتظم في المركز، وهو مبدأ اشتغال الكهرمغناطيس.',
      },
      {
        fr: 'Le contrôle électrique de B via l’intensité I permet d’activer, de doser ou d’inverser instantanément un champ magnétique industriel (relais, IRM, tri magnétique).',
        ar: 'يمكّن التحكم الكهربائي عبر الشدة I من تشغيل أو معايرة أو عكس المجال المغناطيسي فورياً في التطبيقات الصناعية والطبية.',
      },
    ],
    toTest: [
      {
        fr: 'Régler N = 500, L = 25 cm (n = 2000 m⁻¹) et I = 5 A : vérifier B = 12,57 mT.',
        ar: 'ضبط N = 500 و L = 25 cm (n = 2000 m⁻¹) و I = 5 A والتحقق من أن B = 12,57 mT.',
      },
      {
        fr: 'Basculer I de +6 A à −6 A : vérifier que B garde la même valeur numérique mais que le sens s’inverse.',
        ar: 'تغيير I من +6 A إلى −6 A والتحقق من ثبات القيمة العددية لـ B مع انعكاس المنحى.',
      },
      {
        fr: 'Doubler N de 400 à 800 spires à I et L constants : observer le doublement exact de B et de la pente du graphe.',
        ar: 'مضاعفة N من 400 إلى 800 لفة عند ثبات I و L وملاحظة تضاعف B وميل المنحنى.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un solénoïde long de longueur L = 25 cm comporte N = 500 spires et est parcouru par I = 5 A. Quelle est l’intensité du champ magnétique B en son centre ? (μ₀ = 4π × 10⁻⁷ T·m·A⁻¹)',
          ar: 'ملف لولبي طويل طوله L = 25 cm وعدد لفاته N = 500 يمر فيه تيار I = 5 A. ما شدة المجال المغناطيسي B في مركزه؟ (μ₀ = 4π × 10⁻⁷ T·m·A⁻¹)',
        },
        options: [
          { fr: '3,14 mT', ar: '3,14 mT' },
          { fr: '6,28 mT', ar: '6,28 mT' },
          { fr: '12,6 mT', ar: '12,6 mT' },
          { fr: '25,1 mT', ar: '25,1 mT' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'On convertit L = 0,25 m ⇒ n = N / L = 500 / 0,25 = 2000 m⁻¹. Puis B = μ₀ · n · I = 4π × 10⁻⁷ × 2000 × 5 = 4π × 10⁻³ T ≈ 12,6 mT.',
          ar: 'نحول L = 0,25 m فتكون n = 500 / 0,25 = 2000 m⁻¹، ومنه B = 4π × 10⁻⁷ × 2000 × 5 = 4π × 10⁻³ T ≈ 12,6 mT.',
        },
      },
      {
        question: {
          fr: 'Si l’on inverse le sens du courant I dans le solénoïde en gardant la même valeur absolue |I|, que se passe-t-il à l’intérieur du solénoïde ?',
          ar: 'إذا عكسنا منحى التيار الكهربائي I في الملف اللولبي مع الاحتفاظ بنفس القيمة |I|، ماذا يحدث داخل الملف؟',
        },
        options: [
          { fr: 'L’intensité B s’annule', ar: 'تنعدم شدة المجال B' },
          { fr: 'L’intensité B double sans changement de sens', ar: 'تتضاعف شدة المجال B دون تغير المنحى' },
          { fr: 'La norme B reste identique, mais le sens de B et les faces Nord/Sud s’inversent', ar: 'تبقى شدة B نفسها، لكن ينعكس منحى المتجهة B والوجهان الشمالي والجنوبي' },
          { fr: 'Les lignes de champ deviennent circulaires à l’intérieur', ar: 'تصبح خطوط المجال دائرية داخل الملف' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La norme B = μ₀ · (N/L) · |I| ne dépend que de |I|, tandis que le sens du vecteur B (règle de la main droite) s’inverse avec le courant.',
          ar: 'تتعلق الشدة B = μ₀ · (N/L) · |I| بالقيمة المطلقة |I| فقط، بينما ينعكس منحى المتجهة B والقطبية بانعكاس منحى التيار.',
        },
      },
    ],
  },

  'kepler-satellites': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SM)',
    objectives: [
      {
        fr: 'Appliquer la deuxième loi de Newton dans le repère de Frenet pour démontrer que le mouvement circulaire d’un satellite est uniforme.',
        ar: 'تطبيق القانون الثاني لنيوتن في معلم فريني لإثبات أن الحركة الدائرية لقمر اصطناعي منتظمة.',
      },
      {
        fr: 'Établir les expressions de la vitesse orbitale v = √(G·M_T / (R_T + h)), de la période T = 2π·√(r³ / (G·M_T)) et vérifier la 3ᵉ loi de Kepler T² / r³ = cte.',
        ar: 'إثبات تعبير السرعة المدارية v = √(G·M_T / (R_T + h)) والدور المداري T = 2π·√(r³ / (G·M_T)) والتحقق من القانون الثالث لكيبلر T² / r³ = ثابتة.',
      },
      {
        fr: 'Caractériser un satellite géostationnaire (plan équatorial, même sens que la Terre, T ≈ 24 h, altitude h ≈ 35 800 km).',
        ar: 'تحديد شروط القمر الاصطناعي الجيومستقر (المستوى الاستوائي، نفس منحى دوران الأرض، T ≈ 24 h، والارتفاع h ≈ 35 800 km).',
      },
    ],
    summary: {
      fr: 'Dans le référentiel géocentrique supposé galiléen, un satellite de masse m soumis uniquement à la force de gravitation terrestre décrit un mouvement circulaire uniforme de rayon r = R_T + h. Sa vitesse v et sa période T ne dépendent pas de sa masse m, et le rapport T² / r³ = 4π² / (G·M_T) est une constante universelle pour tous les satellites terrestres.',
      ar: 'في المرجع المركزي الأرضي الغاليلي، يخضع قمر اصطناعي لقوة التجاذب الكوني فقط فينجز حركة دائرية منتظمة شعاعها r = R_T + h. لا تتعلق سرعته v ولا دوره T بكتلته m، وتبقى النسبة T² / r³ = 4π² / (G·M_T) ثابتة لجميع الأقمار الاصطناعية التي تدور حول الأرض.',
    },
    keyPoints: [
      {
        fr: 'Loi de gravitation et 2ᵉ loi de Newton : G·M_T·m / r² = m·v² / r  ⇒  v = √(G·M_T / r)',
        ar: 'التجاذب الكوني والقانون الثاني لنيوتن : G·M_T·m / r² = m·v² / r  ⇐  v = √(G·M_T / r)',
      },
      {
        fr: 'Période de révolution : T = 2π·r / v = 2π·√(r³ / (G·M_T))  avec r = R_T + h (en mètres)',
        ar: 'الدور المداري : T = 2π·r / v = 2π·√(r³ / (G·M_T))  مع r = R_T + h (بالمتر)',
      },
      {
        fr: 'Troisième loi de Kepler : T² / r³ = 4π² / (G·M_T) ≈ 9,90 × 10⁻¹⁴ s²·m⁻³ (indépendante de m et de h)',
        ar: 'القانون الثالث لكيبلر : T² / r³ = 4π² / (G·M_T) ≈ 9,90 × 10⁻¹⁴ s²·m⁻³ (ثابتة لا تتعلق بـ m ولا بـ h)',
      },
      {
        fr: 'Orbite géostationnaire : circulaire, équatoriale, sens direct, T = T_sid ≈ 23 h 56 min (h ≈ 35 786 km, v ≈ 3,07 km/s)',
        ar: 'المدار الجيومستقر: دائري في المستوى الاستوائي، نفس منحى دوران الأرض، T ≈ 23 h 56 min (h ≈ 35 786 km، v ≈ 3,07 km/s)',
      },
    ],
    observations: [
      {
        fr: 'La courbe v(h) est strictement décroissante : un satellite en orbite basse (h = 800 km) file à ≈ 7,46 km/s, contre ≈ 3,07 km/s en orbite géostationnaire.',
        ar: 'المنحنى v(h) تناقصي باستمرار: يتحرك قمر المدار المنخفض (800 km) بسرعة ≈ 7,46 km/s مقابل ≈ 3,07 km/s في المدار الجيومستقر.',
      },
      {
        fr: 'À l’inverse, la période T augmente rapidement avec h (de 1,68 h à 800 km jusqu’à ≈ 24 h autour de 35 800 km).',
        ar: 'في المقابل يزداد الدور T بسرعة مع الارتفاع h (من 1,68 h عند 800 km إلى ≈ 24 h قرب 35 800 km).',
      },
      {
        fr: 'Quelle que soit l’altitude h choisie entre 400 km et 42 000 km, l’indicateur T² / r³ demeure rigoureusement constant à 9,90 × 10⁻¹⁴ s²·m⁻³.',
        ar: 'مهما كان الارتفاع h بين 400 km و 42 000 km، تظل القيمة T² / r³ ثابتة بدقة عند 9,90 × 10⁻¹⁴ s²·m⁻³.',
      },
    ],
    interpretations: [
      {
        fr: 'À haute altitude, la force gravitationnelle (∝ 1/r²) est beaucoup plus faible : une vitesse tangentielle moindre suffit à maintenir l’orbite circulaire.',
        ar: 'في الارتفاعات الكبيرة تضعف قوة التجاذب الكوني (∝ 1/r²)، فتكفي سرعة مماسية أصغر للحفاظ على المدار الدائري.',
      },
      {
        fr: 'L’indépendance de v et T vis-à-vis de la masse du satellite s’explique par l’égalité entre masse grave et masse inerte (m se simplifie dans F = m·a).',
        ar: 'يعود عدم تعلق v و T بكتلة القمر إلى اختزال الكتلة m بين قوة التجاذب الكوني والقانون الثاني لنيوتن.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer l’orbite basse (h = 800 km, type Mohammed VI-A) et l’orbite GPS (h = 20 000 km) : vérifier que T passe de 1,68 h à 11,84 h.',
        ar: 'مقارنة المدار المنخفض (800 km، مثل محمد السادس-أ) ومدار GPS (20 000 km) والتحقق من انتقال T من 1,68 h إلى 11,84 h.',
      },
      {
        fr: 'Ajuster h à 35 600 km puis 36 000 km pour encadrer la période sidérale exacte (23,93 h) et observer la zone GEO.',
        ar: 'ضبط h عند 35 600 km ثم 36 000 km لتأطير اليوم الفلكي (23,93 h) وملاحظة منطقة المدار الجيومستقر.',
      },
      {
        fr: 'Balayer tout le curseur h et vérifier l’invariance de la 3ᵉ loi de Kepler T² / r³ = 9,90 × 10⁻¹⁴ s²·m⁻³.',
        ar: 'تحريك الزالقة h عبر كامل المجال والتحقق من ثبات القانون الثالث لكيبلر T² / r³ = 9,90 × 10⁻¹⁴ s²·m⁻³.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour un satellite en mouvement circulaire uniforme autour de la Terre, comment évoluent sa vitesse orbitale v et sa période T lorsque son altitude h augmente ?',
          ar: 'بالنسبة لقمر اصطناعي في حركة دائرية منتظمة حول الأرض، كيف تتغير سرعته المدارية v ودوره T عندما يزداد ارتفاعه h؟',
        },
        options: [
          { fr: 'v augmente et T diminue', ar: 'تزداد v وينقص T' },
          { fr: 'v diminue et T augmente', ar: 'تنقص v ويزداد T' },
          { fr: 'v et T augmentent toutes les deux', ar: 'يزداد كل من v و T معاً' },
          { fr: 'v reste constante et T augmente', ar: 'تبقى v ثابتة ويزداد T' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Puisque v = √(G·M_T / (R_T + h)) et T = 2π·√((R_T + h)³ / (G·M_T)), une hausse de h diminue v et augmente T.',
          ar: 'بما أن v = √(G·M_T / (R_T + h)) و T = 2π·√((R_T + h)³ / (G·M_T))، فإن ارتفاع h يُنقص السرعة v ويرفع الدور T.',
        },
      },
      {
        question: {
          fr: 'Quelles sont les caractéristiques exactes d’un satellite géostationnaire terrestre ?',
          ar: 'ما هي الخصائص الصحيحة لقمر اصطناعي جيومستقر بالنسبة للأرض؟',
        },
        options: [
          { fr: 'Orbite polaire, altitude h ≈ 800 km et période T ≈ 1,7 h', ar: 'مدار قطبي، ارتفاع h ≈ 800 km ودور T ≈ 1,7 h' },
          { fr: 'Orbite circulaire équatoriale, même sens que la Terre, T ≈ 24 h (h ≈ 35 800 km)', ar: 'مدار دائري في المستوى الاستوائي، نفس منحى دوران الأرض، T ≈ 24 h (h ≈ 35 800 km)' },
          { fr: 'Orbite elliptique très allongée avec T = 12 h', ar: 'مدار إهليلجي ممدود جداً بدور T = 12 h' },
          { fr: 'Orbite équatoriale de sens opposé à la Terre avec h ≈ 20 000 km', ar: 'مدار استوائي في المنحى المعاكس لدوران الأرض بارتفاع h ≈ 20 000 km' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Pour rester immobile à la verticale d’un point de l’équateur, le satellite doit tourner dans le plan équatorial, dans le même sens que la Terre, avec une période T égale au jour sidéral (≈ 23 h 56 min, h ≈ 35 786 km).',
          ar: 'ليظل القمر ساكناً فوق نقطة من خط الاستواء، يجب أن يكون مداره دائرياً في المستوى الاستوائي وبنفس منحى دوران الأرض وبنفس دورها (حوالي 24 h عند h ≈ 35 786 km).',
        },
      },
    ],
  },

  electrolysis: {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SM)',
    objectives: [
      {
        fr: 'Distinguer une transformation forcée (électrolyse imposée par un générateur extérieur) d’une transformation spontanée dans une pile.',
        ar: 'التمييز بين التحول القسري (التحليل الكهربائي المفروض بواسطة مولد خارجي) والتحول التلقائي في العمود.',
      },
      {
        fr: 'Identifier les réactions aux électrodes : réduction à la cathode (reliée au pôle −) et oxydation à l’anode (reliée au pôle +).',
        ar: 'تحديد التفاعلات عند الإلكترودين: الاختزال عند الكاثود (المرتبط بالقطب −) والأكسدة عند الأنود (المرتبط بالقطب +).',
      },
      {
        fr: 'Réaliser le bilan quantitatif par la loi de Faraday : Q = I·Δt = n(e⁻)·F pour calculer la masse métallique déposée m(Cu) et le volume de gaz dégagé V(H₂).',
        ar: 'إنجاز الحصيلة الكمية باستعمال قانون فاراداي Q = I·Δt = n(e⁻)·F لحساب كتلة الفلز المترسب m(Cu) وحجم الغاز المنطلق V(H₂).',
      },
    ],
    summary: {
      fr: 'L’électrolyse est une transformation chimique forcée au cours de laquelle un générateur de courant continu impose une évolution dans le sens inverse du sens spontané. La quantité d’électricité Q = I·Δt qui traverse l’électrolyseur détermine directement le nombre de moles d’électrons n(e⁻) = Q / F, donc la masse de métal déposée à la cathode et les volumes gazeux dégagés.',
      ar: 'التحليل الكهربائي تحول كيميائي قسري يفرض فيه مولد للتيار المستمر تطور المجموعة في المنحى المعاكس للمنحى التلقائي. تحدد كمية الكهرباء Q = I·Δt مباشرة كمية مادة الإلكترونات n(e⁻) = Q / F، وبالتالي كتلة الفلز المترسبة على الكاثود وحجم الغاز المنطلق.',
    },
    keyPoints: [
      {
        fr: 'Quantité d’électricité et constante de Faraday : Q = I · Δt = n(e⁻) · F  (F = 96 500 C·mol⁻¹, Δt en s)',
        ar: 'كمية الكهرباء وثابتة فاراداي : Q = I · Δt = n(e⁻) · F  (F = 96 500 C·mol⁻¹، Δt بالثانية)',
      },
      {
        fr: 'Cathode (pôle − du générateur) : siège de la réduction, ex. Cu²⁺(aq) + 2 e⁻ → Cu(s) ou 2 H₂O + 2 e⁻ → H₂(g) + 2 HO⁻',
        ar: 'الكاثود (القطب − للمولد): مقر الاختزال، مثل Cu²⁺ + 2 e⁻ → Cu(s) أو 2 H₂O + 2 e⁻ → H₂(g) + 2 HO⁻',
      },
      {
        fr: 'Masse de cuivre déposée : m(Cu) = [n(e⁻) / 2] · M(Cu) = (I · Δt · 63,5) / (2 · F)',
        ar: 'كتلة النحاس المترسبة : m(Cu) = [n(e⁻) / 2] · M(Cu) = (I · Δt · 63,5) / (2 · F)',
      },
      {
        fr: 'Volume de dihydrogène dégagé (à 25 °C, Vm = 24 L·mol⁻¹) : V(H₂) = [n(e⁻) / 2] · Vm',
        ar: 'حجم ثنائي الهيدروجين المنطلق (عند 25 °C، Vm = 24 L·mol⁻¹) : V(H₂) = [n(e⁻) / 2] · Vm',
      },
    ],
    observations: [
      {
        fr: 'La masse de cuivre déposée m(Cu) croît linéairement avec la durée Δt à courant constant I (droite passant par l’origine).',
        ar: 'تتزايد كتلة النحاس المترسبة m(Cu) خطياً مع المدة الزمنية Δt عند ثبات شدة التيار I (مستقيم يمر من الأصل).',
      },
      {
        fr: 'Doubler l’intensité I ou doubler la durée Δt produit exactement le même doublement de Q, de m(Cu) et de V(H₂).',
        ar: 'مضاعفة الشدة I أو مضاعفة المدة Δt تؤديان إلى نفس التضاعف بالضبط لكل من Q و m(Cu) و V(H₂).',
      },
      {
        fr: 'Le dépôt métallique rougeâtre de cuivre s’effectue exclusivement sur l’électrode reliée à la borne négative (cathode).',
        ar: 'يحدث الترسب الفلزي الأحمر للنحاس حصرياً على الإلكترود المرتبط بالقطب السالب للمولد (الكاثود).',
      },
    ],
    interpretations: [
      {
        fr: 'Contrairement à la pile où la cathode est le pôle (+), dans un électrolyseur le générateur injecte les électrons vers l’électrode reliée à sa borne (−), qui devient la cathode (lieu de réduction).',
        ar: 'على عكس العمود حيث الكاثود هو القطب (+)، يضخ المولد في المحلل الكهربائي الإلكترونات نحو الإلكترود المرتبط بقطبه (−) ليصبح هو الكاثود (مقر الاختزال).',
      },
      {
        fr: 'Le facteur 1/2 dans n(Cu) = n(e⁻) / 2 traduit la stœchiométrie de la demi-équation Cu²⁺ + 2 e⁻ → Cu : il faut 2 moles d’électrons pour former 1 mole de cuivre métallique.',
        ar: 'يعبّر المعامل 1/2 في العلاقة n(Cu) = n(e⁻) / 2 عن المعاملات التناسقية لنصف المعادلة Cu²⁺ + 2 e⁻ → Cu: يلزم 2 mol من الإلكترونات لترسيب 1 mol من النحاس.',
      },
    ],
    toTest: [
      {
        fr: 'Régler I = 2,0 A et Δt = 30 min : vérifier Q = 3600 C, n(e⁻) ≈ 37,3 mmol et m(Cu) ≈ 1,184 g.',
        ar: 'ضبط I = 2,0 A و Δt = 30 min والتحقق من Q = 3600 C و n(e⁻) ≈ 37,3 mmol و m(Cu) ≈ 1,184 g.',
      },
      {
        fr: 'Comparer (I = 2,0 A, Δt = 50 min) et (I = 5,0 A, Δt = 20 min) : vérifier que le même produit Q = 6000 C dépose la même masse m(Cu) ≈ 1,974 g.',
        ar: 'مقارنة (I = 2,0 A، Δt = 50 min) و (I = 5,0 A، Δt = 20 min) والتحقق من أن نفس الكمية Q = 6000 C تعطي نفس الكتلة 1,974 g.',
      },
      {
        fr: 'Observer le volume V(H₂) dégagé en parallèle : pour Q = 9650 C (0,1 mol e⁻), vérifier V(H₂) = 1,20 L.',
        ar: 'ملاحظة حجم H₂ المنطلق: عند Q = 9650 C (0,1 mol من الإلكترونات)، التحقق من أن V(H₂) = 1,20 L.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On réalise l’électrolyse d’une solution de Cu²⁺ sous I = 2,0 A pendant Δt = 30 min. Quelle masse de cuivre se dépose à la cathode ? (F = 96 500 C/mol, M(Cu) = 63,5 g/mol)',
          ar: 'ننجز التحليل الكهربائي لمحلول أيونات Cu²⁺ بتيار شدته I = 2,0 A خلال المدة Δt = 30 min. ما كتلة النحاس المترسبة على الكاثود؟ (F = 96 500 C/mol، M(Cu) = 63,5 g/mol)',
        },
        options: [
          { fr: '0,59 g', ar: '0,59 g' },
          { fr: '1,18 g', ar: '1,18 g' },
          { fr: '2,37 g', ar: '2,37 g' },
          { fr: '3,55 g', ar: '3,55 g' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Q = I·Δt = 2,0 × (30 × 60) = 3600 C, donc n(e⁻) = 3600 / 96 500 ≈ 0,0373 mol. Comme Cu²⁺ + 2 e⁻ → Cu, m(Cu) = (n(e⁻) / 2) × 63,5 ≈ 1,18 g.',
          ar: 'Q = I·Δt = 2,0 × 1800 = 3600 C، ومنه n(e⁻) = 3600 / 96 500 ≈ 0,0373 mol. وبما أن Cu²⁺ + 2 e⁻ → Cu فإن m(Cu) = (n(e⁻)/2) × 63,5 ≈ 1,18 g.',
        },
      },
      {
        question: {
          fr: 'Lors d’une électrolyse (transformation forcée par un générateur continu), quelle proposition est exacte concernant les électrodes ?',
          ar: 'أثناء التحليل الكهربائي (تحول قسري بواسطة مولد للتيار المستمر)، أي عبارة صحيحة بخصوص الإلكترودين؟',
        },
        options: [
          { fr: 'La cathode est reliée au pôle (+) et est le siège d’une oxydation', ar: 'الكاثود مرتبط بالقطب (+) وهو مقر للأكسدة' },
          { fr: 'L’anode est reliée au pôle (−) et est le siège d’une réduction', ar: 'الأنود مرتبط بالقطب (−) وهو مقر للاختزال' },
          { fr: 'La cathode est reliée au pôle (−) et est le siège d’une réduction (dépôt de Cu ou dégagement de H₂)', ar: 'الكاثود مرتبط بالقطب (−) وهو مقر للاختزال (ترسب Cu أو انطلاق H₂)' },
          { fr: 'Une électrolyse s’effectue dans le sens spontané sans générateur', ar: 'يحدث التحليل الكهربائي في المنحى التلقائي بدون مولد' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Dans un électrolyseur, la borne (−) du générateur alimente la cathode en électrons : la cathode est donc le siège de la réduction, tandis que l’anode reliée au pôle (+) est le siège de l’oxydation.',
          ar: 'في المحلل الكهربائي يزود القطب (−) للمولد الكاثود بالإلكترونات، فيكون الكاثود مقر الاختزال، بينما الأنود المرتبط بالقطب (+) هو مقر الأكسدة.',
        },
      },
    ],
  },
};

export const EXTENDED_REAL_WORLD: Record<string, RealWorldApp> = {
  'levers-balance': {
    title: {
      fr: 'Soulever une pierre lourde avec une barre à mine',
      ar: 'رفع صخرة ثقيلة باستعمال عتلة (رافعة)',
    },
    context: {
      fr: 'Sur un chantier rural, un ouvrier doit soulever un bloc de pierre lourd (F₁ = 16 N sur maquette, placé près du pivot à d₁ = 0,5 m) en ne fournissant qu’un petit effort musculaire (F₂ ≤ 5 N). En allongeant son bras de levier d₂, il multiplie son efficacité mécanique.',
      ar: 'في ورش بناء، يريد عامل رفع صخرة ثقيلة (F₁ = 16 N في النموذج، قريبة من نقطة الارتكاز عند d₁ = 0,5 m) ببذل جهد عضلي صغير فقط (F₂ ≤ 5 N). بإطالة ذراع القوة d₂ يضاعف الفائدة الميكانيكية للرافعة.',
    },
    challenge: {
      fr: 'Conservez la charge lourde (F₁ ≥ 15 N), limitez l’effort à F₂ ≤ 5 N et allongez le bras moteur d₂ pour équilibrer exactement le levier (|M₁ − M₂| ≤ 0,3 N·m).',
      ar: 'حافظ على الحمولة الثقيلة (F₁ ≥ 15 N)، واجعل الجهد المبذول F₂ ≤ 5 N، ثم أطِل الذراع المحرك d₂ حتى يتوازن العزمان (|M₁ − M₂| ≤ 0,3 N·m).',
    },
    presetParams: { F1: 16, d1: 0.5, F2: 4, d2: 0.8 },
    checkGoal: (p) => {
      const M1 = p.F1 * p.d1;
      const M2 = p.F2 * p.d2;
      const diff = Math.abs(M1 - M2);
      if (p.F1 < 15) {
        return {
          passed: false,
          message: {
            fr: `La pierre a été allégée (F₁ = ${p.F1} N < 15 N) : conservez la charge lourde F₁ ≥ 15 N.`,
            ar: `تم تخفيف الصخرة (F₁ = ${p.F1} N < 15 N): حافظ على الحمولة الثقيلة F₁ ≥ 15 N.`,
          },
        };
      }
      if (p.F2 > 5) {
        return {
          passed: false,
          message: {
            fr: `Effort trop intense (F₂ = ${p.F2} N > 5 N) : réduisez F₂ ≤ 5 N et utilisez un bras d₂ plus long.`,
            ar: `الجهد المبذول كبير جداً (F₂ = ${p.F2} N > 5 N): اجعل F₂ ≤ 5 N واستعمل ذراعاً أطول d₂.`,
          },
        };
      }
      const passed = diff <= 0.3;
      return {
        passed,
        message: passed
          ? {
              fr: `Bravo ! Équilibre atteint (M₁ = ${M1.toFixed(1)} N·m ≈ M₂ = ${M2.toFixed(1)} N·m) avec un effort réduit de ${p.F2} N !`,
              ar: `أحسنت! تحقق التوازن (M₁ = ${M1.toFixed(1)} N·m ≈ M₂ = ${M2.toFixed(1)} N·m) بجهد صغير قدره ${p.F2} N فقط!`,
            }
          : M1 > M2
            ? {
                fr: `La pierre l’emporte encore (M₁ = ${M1.toFixed(1)} > M₂ = ${M2.toFixed(1)} N·m) : allongez le bras moteur d₂ !`,
                ar: `الصخرة ما زالت أثقل عزماً (M₁ = ${M1.toFixed(1)} > M₂ = ${M2.toFixed(1)} N·m): أطِل الذراع المحرك d₂!`,
              }
            : {
                fr: `Moment moteur trop grand (M₂ = ${M2.toFixed(1)} > M₁ = ${M1.toFixed(1)} N·m) : ajustez d₂ ou F₂ pour équilibrer.`,
                ar: `العزم المحرك أكبر من اللازم (M₂ = ${M2.toFixed(1)} > M₁ = ${M1.toFixed(1)} N·m): عدّل d₂ أو F₂ لتحقيق التوازن.`,
              },
      };
    },
  },

  'combustion-reaction': {
    title: {
      fr: 'Sécurité d’un chauffe-eau à gaz domestique (Prévention CO)',
      ar: 'سلامة سخان الماء المنزلي بالغاز (الوقاية من غاز CO)',
    },
    context: {
      fr: 'Chaque hiver au Maroc, des chauffe-eau à butane installés dans des salles de bain mal ventilées provoquent de graves intoxications au monoxyde de carbone (CO), gaz invisible et inodore issu d’une combustion incomplète.',
      ar: 'في كل شتاء بالمغرب، تسبب سخانات الماء بالبوتان المثبتة في أماكن ضعيفة التهوية حوادث تسمم خطيرة بغاز أحادي أوكسيد الكربون (CO) عديم اللون والرائحة والناتج عن الاحتراق غير الكامل.',
    },
    challenge: {
      fr: 'En maintenant un fort débit d’eau chaude (Q ≥ 3), ouvrez suffisamment l’aération (Air) pour atteindre une combustion 100 % complète (r ≥ 1,0 ; flamme bleue ; CO = 0 ppm).',
      ar: 'مع الحفاظ على صبيب غاز مرتفع للتسخين (Q ≥ 3)، افتح التهوية (Air) بشكل كافٍ لتحقيق احتراق كامل 100% (r ≥ 1,0؛ لهب أزرق؛ CO = 0 ppm).',
    },
    presetParams: { air: 30, fuel: 3 },
    checkGoal: (p) => {
      const r = p.air / (18 * p.fuel);
      if (p.fuel < 3) {
        return {
          passed: false,
          message: {
            fr: `Débit insuffisant pour chauffer l’eau (Q = ${p.fuel} < 3) : maintenez Q ≥ 3 et ouvrez l’aération.`,
            ar: `صبيب الغاز ضعيف لتسخين الماء (Q = ${p.fuel} < 3): حافظ على Q ≥ 3 وافتح التهوية.`,
          },
        };
      }
      const passed = r >= 1.0;
      const coPpm = passed
        ? 0
        : Math.max(10, Math.round((1 - r) * 600 * (0.6 + 0.2 * p.fuel)));
      return {
        passed,
        message: passed
          ? {
              fr: `Sécurisé ! Combustion complète (r = ${r.toFixed(2)} ≥ 1,0, flamme bleue, CO = 0 ppm) : aucun risque d’intoxication.`,
              ar: `آمن تماماً! احتراق كامل (r = ${r.toFixed(2)} ≥ 1,0، لهب أزرق، CO = 0 ppm): لا يوجد أي خطر للتسمم.`,
            }
          : {
              fr: `ALERTE CO = ${coPpm} ppm (r = ${r.toFixed(2)} < 1,0) : augmentez l’ouverture d’air au-delà de ${Math.ceil(18 * p.fuel)} % !`,
              ar: `إنذار خطر CO = ${coPpm} ppm (r = ${r.toFixed(2)} < 1,0): ارفع التهوية لتتجاوز ${Math.ceil(18 * p.fuel)}% !`,
            },
      };
    },
  },

  'work-kinetic-energy': {
    title: {
      fr: 'Sécurité routière — Contrôle de descente en montagne',
      ar: 'السلامة الطرقية — التحكم في السرعة عند منحدر جبلي',
    },
    context: {
      fr: 'Sur une route de montagne en pente (α = 15°, tronçon L = 8 m sur banc d’essai), une chaussée glissante (faible adhérence μ = 0,05) fait emballer le véhicule sous l’effet du travail moteur du poids. Un freinage/adhérence suffisant (μ ≥ 0,25) dissipe l’énergie excédentaire.',
      ar: 'على طريق جبلي منحدر (α = 15°، مقطع L = 8 m)، يؤدي ضعف الاحتكاك (μ = 0,05) إلى تسارع خطير للمركبة بفعل شغل الوزن. يضمن رفع الاحتكاك/الكبح (μ ≥ 0,25) تبديد الطاقة الفائضة والتحكم في السرعة.',
    },
    challenge: {
      fr: 'Sur la pente imposée (α ≥ 15° et L ≥ 8 m), augmentez l’adhérence/freinage (μ ≥ 0,25) afin de maintenir la vitesse en bas de la descente vB ≤ 4,5 m/s.',
      ar: 'على المنحدر المفروض (α ≥ 15° و L ≥ 8 m)، ارفع معامل الاحتكاك/الكبح (μ ≥ 0,25) لإبقاء السرعة أسفل المنحدر vB ≤ 4,5 m/s.',
    },
    presetParams: { m: 2, angle: 15, mu: 0.05, L: 8 },
    checkGoal: (p) => {
      if (p.angle < 15 || p.L < 8) {
        return {
          passed: false,
          message: {
            fr: `Conservez les caractéristiques de la route en pente (α ≥ 15° et L ≥ 8 m) puis augmentez μ.`,
            ar: `حافظ على خصائص المنحدر الجبلي (α ≥ 15° و L ≥ 8 m) ثم ارفع معامل الاحتكاك μ.`,
          },
        };
      }
      const rad = (p.angle * Math.PI) / 180;
      const netWork = p.m * G_ACCEL * p.L * (Math.sin(rad) - p.mu * Math.cos(rad));
      const dEc = Math.max(0, netWork);
      const vB = Math.sqrt((2 * dEc) / p.m);
      const passed = p.mu >= 0.25 && vB <= 4.5;
      return {
        passed,
        message: passed
          ? {
              fr: `Descente maîtrisée ! Avec μ = ${p.mu.toFixed(2)}, la vitesse en bas est limitée à vB = ${vB.toFixed(2)} m/s (≤ 4,5 m/s).`,
              ar: `نزول آمن ومتحكم فيه! عند μ = ${p.mu.toFixed(2)}، تبقى السرعة أسفل المنحدر vB = ${vB.toFixed(2)} m/s (≤ 4,5 m/s).`,
            }
          : p.mu < 0.25
            ? {
                fr: `Adhérence insuffisante (μ = ${p.mu.toFixed(2)} < 0,25 ; vB = ${vB.toFixed(2)} m/s) : augmentez μ ≥ 0,25.`,
                ar: `الاحتكاك غير كافٍ (μ = ${p.mu.toFixed(2)} < 0,25؛ vB = ${vB.toFixed(2)} m/s): ارفع μ ≥ 0,25.`,
              }
            : {
                fr: `Vitesse finale encore trop élevée (vB = ${vB.toFixed(2)} m/s > 4,5 m/s) : augmentez davantage μ.`,
                ar: `السرعة النهائية ما زالت مرتفعة (vB = ${vB.toFixed(2)} m/s > 4,5 m/s): ارفع معامل الاحتكاك μ أكثر.`,
              },
      };
    },
  },

  'magnetic-field-solenoid': {
    title: {
      fr: 'Calibrage d’un électroaimant industriel / bobine de capteur',
      ar: 'معايرة كهرمغناطيس صناعي ووشيعة مستشعر مغناطيسي',
    },
    context: {
      fr: 'Dans une chaîne industrielle (tri de métaux ferromagnétiques ou bobine d’étalonnage d’un capteur à effet Hall), le solénoïde doit délivrer un champ magnétique uniforme bien calibré entre 18 mT et 25 mT avec une polarité positive.',
      ar: 'في خط إنتاج صناعي (فرز المعادن الحديدية أو معايرة مستشعر مغناطيسي)، يجب أن يولّد الملف اللولبي مجالاً مغناطيسياً منتظماً ومضبوطاً بين 18 mT و 25 mT بقطبية موجبة.',
    },
    challenge: {
      fr: 'Choisissez un courant positif (I > 0) et ajustez I, N ou L pour calibrer le champ magnétique B entre 18 mT et 25 mT.',
      ar: 'اختر تياراً موجباً (I > 0) واضبط I أو N أو L لمعايرة شدة المجال المغناطيسي B بين 18 mT و 25 mT.',
    },
    presetParams: { I: 2, N: 300, L: 30 },
    checkGoal: (p) => {
      const n = p.N / (p.L * 1e-2);
      const B_mT = MU0 * n * Math.abs(p.I) * 1000;
      if (p.I <= 0) {
        return {
          passed: false,
          message: {
            fr: `Le courant doit être strictement positif (I > 0) pour respecter la polarité Nord/Sud attendue.`,
            ar: `يجب أن يكون التيار موجباً (I > 0) لاحترام القطبية المغناطيسية المطلوبة.`,
          },
        };
      }
      const passed = B_mT >= 18 && B_mT <= 25;
      return {
        passed,
        message: passed
          ? {
              fr: `Électroaimant calibré ! B = ${B_mT.toFixed(2)} mT ∈ [18, 25] mT avec I = +${p.I.toFixed(1)} A.`,
              ar: `معايرة ناجحة! شدة المجال B = ${B_mT.toFixed(2)} mT محصورة بين 18 و 25 mT بتيار I = +${p.I.toFixed(1)} A.`,
            }
          : B_mT < 18
            ? {
                fr: `Champ trop faible (B = ${B_mT.toFixed(2)} mT < 18 mT) : augmentez I ou N, ou réduisez L.`,
                ar: `المجال ضعيف (B = ${B_mT.toFixed(2)} mT < 18 mT): ارفع I أو N، أو قلّص الطول L.`,
              }
            : {
                fr: `Champ trop fort (B = ${B_mT.toFixed(2)} mT > 25 mT) : réduisez légèrement I ou N, ou augmentez L.`,
                ar: `المجال قوي جداً (B = ${B_mT.toFixed(2)} mT > 25 mT): أنقص قليلاً من I أو N، أو زد في الطول L.`,
              },
      };
    },
  },

  'kepler-satellites': {
    title: {
      fr: 'Mise en orbite géostationnaire d’un satellite de télécommunication',
      ar: 'وضع قمر اصطناعي للاتصالات في المدار الجيومستقر',
    },
    context: {
      fr: 'Contrairement aux satellites marocains d’observation de la Terre (Mohammed VI-A et B, en orbite basse autour de 700–800 km), un satellite de télévision et de télécommunication doit rester immobile au-dessus d’un même point de l’équateur pour que les antennes paraboliques restent fixes.',
      ar: 'على خلاف قمري المراقبة المغربيين (محمد السادس أ وب في مدار منخفض قرب 700–800 km)، يجب أن يظل قمر الاتصالات والبث التلفزي ساكناً فوق نفس النقطة من خط الاستواء حتى تبقى الهوائيات المقعرة ثابتة.',
    },
    challenge: {
      fr: 'Élevez l’altitude h du satellite depuis son orbite basse initiale jusqu’à obtenir une période géostationnaire T comprise entre 23,5 h et 24,5 h.',
      ar: 'ارفع ارتفاع القمر الاصطناعي h انطلاقاً من مداره المنخفض حتى يبلغ دوراً جيومستقراً T محصوراً بين 23,5 h و 24,5 h.',
    },
    presetParams: { h: 800 },
    checkGoal: (p) => {
      const rMeters = (EARTH_RADIUS_KM + p.h) * 1e3;
      const tHours = (2 * Math.PI * Math.sqrt((rMeters * rMeters * rMeters) / GM_EARTH)) / 3600;
      const passed = tHours >= 23.5 && tHours <= 24.5;
      return {
        passed,
        message: passed
          ? {
              fr: `Orbite géostationnaire réussie ! À h = ${p.h} km, la période vaut T = ${tHours.toFixed(2)} h (≈ 1 jour sidéral).`,
              ar: `نجاح! تم بلوغ المدار الجيومستقر عند h = ${p.h} km بدور T = ${tHours.toFixed(2)} h (≈ يوم فلكي واحد).`,
            }
          : tHours < 23.5
            ? {
                fr: `Orbite trop basse (h = ${p.h} km → T = ${tHours.toFixed(2)} h < 23,5 h) : augmentez l’altitude vers 35 800 km.`,
                ar: `المدار منخفض جداً (h = ${p.h} km ← T = ${tHours.toFixed(2)} h < 23,5 h): ارفع الارتفاع نحو 35 800 km.`,
              }
            : {
                fr: `Orbite trop haute (h = ${p.h} km → T = ${tHours.toFixed(2)} h > 24,5 h) : redescendez vers 35 800 km.`,
                ar: `المدار مرتفع جداً (h = ${p.h} km ← T = ${tHours.toFixed(2)} h > 24,5 h): اخفض الارتفاع نحو 35 800 km.`,
              },
      };
    },
  },

  electrolysis: {
    title: {
      fr: 'Galvanoplastie industrielle — Cuivrage protecteur d’une pièce',
      ar: 'الطلاء الكهربائي الصناعي — تغطية قطعة معدنية بالنحاس',
    },
    context: {
      fr: 'En galvanoplastie industrielle, on protège et embellit une pièce métallique (placée à la cathode) en y déposant par électrolyse une couche maîtrisée de cuivre pur. L’épaisseur du revêtement dépend directement de la masse déposée m(Cu).',
      ar: 'في صناعة الطلاء الكهربائي، تُحمى قطعة معدنية (توضع ككاثود) وتُكسى بطبقة مضبوطة من النحاس النقي عبر التحليل الكهربائي. يتعلق سمك الطلاء مباشرة بكتلة النحاس المترسبة m(Cu).',
    },
    challenge: {
      fr: 'Ajustez l’intensité I et la durée Δt de l’électrolyse pour déposer une masse de cuivre m(Cu) comprise entre 1,50 g et 2,50 g.',
      ar: 'اضبط شدة التيار I ومدة التحليل الكهربائي Δt لترسيب كتلة من النحاس m(Cu) محصورة بين 1,50 g و 2,50 g.',
    },
    presetParams: { I: 0.6, minutes: 10 },
    checkGoal: (p) => {
      const Q = p.I * p.minutes * 60;
      const mCu = (Q / (2 * FARADAY)) * M_CU;
      const passed = mCu >= 1.5 && mCu <= 2.5;
      return {
        passed,
        message: passed
          ? {
              fr: `Revêtement conforme ! Dépôt m(Cu) = ${mCu.toFixed(2)} g ∈ [1,50 ; 2,50] g (Q = ${Q.toFixed(0)} C).`,
              ar: `طلاء مطابق للمواصفات! كتلة النحاس المترسبة m(Cu) = ${mCu.toFixed(2)} g محصورة بين 1,50 و 2,50 g (Q = ${Q.toFixed(0)} C).`,
            }
          : mCu < 1.5
            ? {
                fr: `Couche trop fine (m(Cu) = ${mCu.toFixed(2)} g < 1,50 g) : augmentez l’intensité I et/ou la durée Δt.`,
                ar: `الطبقة رقيقة جداً (m(Cu) = ${mCu.toFixed(2)} g < 1,50 g): ارفع شدة التيار I و/أو مدة التحليل Δt.`,
              }
            : {
                fr: `Dépôt excessif (m(Cu) = ${mCu.toFixed(2)} g > 2,50 g) : diminuez I ou Δt pour économiser le cuivre et l’énergie.`,
                ar: `الترسب زائد عن الحد (m(Cu) = ${mCu.toFixed(2)} g > 2,50 g): أنقص I أو Δt لتفادي هدر النحاس والطاقة.`,
              },
      };
    },
  },
};
