import { CourseSheet, RealWorldApp } from '../types/lab';
import { MOLE_SPECIES, R_GAS } from './wave8B_Labs';

export const WAVE8_B_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. MOLE-AVOGADRO-COUNTER (TC — S2)
  // ============================================================================
  'mole-avogadro-counter': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT — BIOF / AR)',
    objectives: [
      {
        fr: 'Définir la mole (mol) et la constante d’Avogadro N_A = 6,02 × 10²³ mol⁻¹ pour relier l’échelle microscopique à l’échelle macroscopique.',
        ar: 'تعريف المول (mol) وثابتة أفوكادرو N_A = 6,02 × 10²³ mol⁻¹ للربط بين السلم المجهري والسلم العياني.',
      },
      {
        fr: 'Calculer la quantité de matière n = m / M et le nombre d’entités N = n · N_A à partir de la masse m et de la masse molaire M.',
        ar: 'حساب كمية المادة n = m / M وعدد الدقائق N = n · N_A انطلاقاً من الكتلة m والكتلة المولية M.',
      },
      {
        fr: 'Comparer graphiquement les droites n(m) de pente 1 / M pour différentes espèces chimiques (H₂O, Fe, NaCl, saccharose).',
        ar: 'المقارنة المبيانية بين المستقيمات n(m) ذات الميل 1 / M لأنواع كيميائية مختلفة (H₂O، Fe، NaCl، السكروز).',
      },
    ],
    summary: {
      fr: 'Les atomes, ions et molécules sont si petits que les chimistes les comptent par paquets appelés moles : une mole contient toujours N_A = 6,02 × 10²³ entités élémentaires. La masse d’une mole d’une espèce est sa masse molaire M (en g·mol⁻¹). Pour un échantillon pur de masse m, la quantité de matière vaut n = m / M et le nombre total d’entités vaut N = n · N_A. Ainsi, 18 g d’eau, 56 g de fer, 58,5 g de sel et 342 g de sucre contiennent tous exactement une mole !',
      ar: 'الذرات والأيونات والجزيئات متناهية الصغر، لذا يعدّها الكيميائيون في مجموعات تُسمى المول: يحتوي مول واحد دائماً على N_A = 6,02 × 10²³ دقيقة عنصرية. وتُسمى كتلة مول واحد من نوع كيميائي كتلته المولية M (بوحدة g·mol⁻¹). بالنسبة لعينة نقية كتلتها m تكون كمية المادة n = m / M وعدد الدقائق N = n · N_A. وهكذا فإن 18 g من الماء و56 g من الحديد و58,5 g من الملح و342 g من السكر تحتوي جميعها على مول واحد بالضبط!',
    },
    keyPoints: [
      {
        fr: 'Une mole (1 mol) correspond toujours à N_A = 6,02 × 10²³ entités (atomes, molécules ou motifs ioniques).',
        ar: 'يوافق المول الواحد (1 mol) دائماً N_A = 6,02 × 10²³ دقيقة (ذرات أو جزيئات أو وحدات أيونية).',
      },
      {
        fr: 'Relation fondamentale masse–quantité de matière : n = m / M (avec m en g, M en g·mol⁻¹, n en mol).',
        ar: 'العلاقة الأساسية بين الكتلة وكمية المادة: n = m / M (مع m بالغرام، و M بـ g·mol⁻¹، و n بالمول).',
      },
      {
        fr: 'Sur le graphe n(m), chaque espèce donne une droite passant par l’origine de coefficient directeur 1 / M : plus M est grand, plus la pente est faible.',
        ar: 'على المبيان n(m) يعطي كل نوع كيميائي مستقيماً يمر من الأصل ميله 1 / M: كلما كبرت M صغر الميل.',
      },
      {
        fr: 'À masse égale (ex. 36 g), l’eau (M = 18 g/mol) renferme 19 fois plus de molécules que le saccharose (M = 342 g/mol).',
        ar: 'عند نفس الكتلة (مثلاً 36 g)، يحتوي الماء (M = 18 g/mol) على عدد جزيئات أكبر بـ 19 مرة من السكروز (M = 342 g/mol).',
      },
    ],
    observations: [
      {
        fr: 'Quand on augmente la masse pesée m sur la balance électronique, l’échantillon dans le bécher grandit et la chambre moléculaire d’Avogadro se remplit proportionnellement.',
        ar: 'عند زيادة الكتلة المقاسة m على الميزان الإلكتروني يزداد حجم العينة في الكأس وتتكاثف الدقائق داخل حجرة أفوكادرو بتناسب طردي.',
      },
      {
        fr: 'En passant de H₂O (M = 18) au saccharose (M = 342) à masse fixée (36 g), n chute de 2,00 mol à 0,105 mol.',
        ar: 'عند الانتقال من الماء (M = 18) إلى السكروز (M = 342) مع تثبيت الكتلة (36 g)، تنخفض n من 2,00 mol إلى 0,105 mol.',
      },
    ],
    interpretations: [
      {
        fr: 'Une molécule de saccharose C₁₂H₂₂O₁₁ est 19 fois plus lourde qu’une molécule d’eau H₂O (342 / 18 = 19), donc il en faut 19 fois moins pour atteindre la même masse.',
        ar: 'جزيئة السكروز C₁₂H₂₂O₁₁ أثقل بـ 19 مرة من جزيئة الماء H₂O (342 / 18 = 19)، لذلك يلزم عدد أقل بـ 19 مرة للحصول على نفس الكتلة.',
      },
      {
        fr: 'La mole joue le rôle d’un pont quantitatif indispensable pour équilibrer les réactions chimiques et préparer des solutions de concentration exacte.',
        ar: 'يمثل المول جسراً كمياً لا غنى عنه لموازنة التفاعلات الكيميائية وتحضير محاليل ذات تركيز مضبوط.',
      },
    ],
    toTest: [
      {
        fr: 'Choisir le fer (Fe, M = 56 g/mol) et régler m = 56,0 g pour vérifier n = 1,00 mol et N = 6,02 × 10²³ atomes.',
        ar: 'اختر الحديد (Fe, M = 56 g/mol) واضبط m = 56,0 g للتحقق من n = 1,00 mol و N = 6,02 × 10²³ ذرة.',
      },
      {
        fr: 'Comparer la pente de H₂O (bleue) et celle du sucre (rose) sur le graphe n(m).',
        ar: 'قارن ميل مستقيم الماء (الأزرق) بميل مستقيم السكر (الوردي) على المبيان n(m).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la quantité de matière contenue dans 36 g d’eau pure (M(H₂O) = 18 g·mol⁻¹) ?',
          ar: 'ما كمية المادة الموجودة في 36 g من الماء الخالص (M(H₂O) = 18 g·mol⁻¹)؟',
        },
        options: [
          { fr: '2,00 mol', ar: '2,00 mol' },
          { fr: '0,50 mol', ar: '0,50 mol' },
          { fr: '18,0 mol', ar: '18,0 mol' },
          { fr: '648 mol', ar: '648 mol' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après n = m / M, on obtient n = 36 / 18 = 2,00 mol (soit 12,04 × 10²³ molécules d’eau).',
          ar: 'حسب العلاقة n = m / M نجد n = 36 / 18 = 2,00 mol (أي 12,04 × 10²³ جزيئة ماء).',
        },
      },
      {
        question: {
          fr: 'Parmi ces quatre échantillons pesant chacun 50 g, lequel contient le plus grand nombre d’entités ?',
          ar: 'من بين هذه العينات الأربع التي تزن كل منها 50 g، أيها تحتوي على أكبر عدد من الدقائق؟',
        },
        options: [
          { fr: 'Eau H₂O (M = 18 g/mol)', ar: 'الماء H₂O (M = 18 g/mol)' },
          { fr: 'Fer Fe (M = 56 g/mol)', ar: 'الحديد Fe (M = 56 g/mol)' },
          { fr: 'Sel NaCl (M = 58,5 g/mol)', ar: 'الملح NaCl (M = 58,5 g/mol)' },
          { fr: 'Sucre C₁₂H₂₂O₁₁ (M = 342 g/mol)', ar: 'السكر C₁₂H₂₂O₁₁ (M = 342 g/mol)' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'À masse m identique, n = m / M est maximal pour la plus petite masse molaire M : c’est donc l’eau H₂O.',
          ar: 'عند نفس الكتلة m تكون n = m / M أكبر ما يمكن لأصغر كتلة مولية M، أي للماء H₂O.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. CHEMICAL-SPECIES-TESTS (TC — S1)
  // ============================================================================
  'chemical-species-tests': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT — BIOF / AR)',
    objectives: [
      {
        fr: 'Réaliser et interpréter les tests chimiques d’identification de l’eau (CuSO₄ anhydre), du glucose (liqueur de Fehling à chaud) et des acides (papier pH).',
        ar: 'إنجاز وتفسير الروائز الكيميائية للكشف عن الماء (كبريتات النحاس اللامائي)، والغلوكوز (محلول فهلنغ بالتسخين)، والأحماض (ورق pH).',
      },
      {
        fr: 'Distinguer une espèce chimique naturelle d’une espèce chimique de synthèse et savoir qu’elles possèdent des propriétés identiques si leur formule est identique.',
        ar: 'التمييز بين النوع الكيميائي الطبيعي والنوع الكيميائي المصنّع ومعرفة أن لهما نفس الخصائص إذا كانت لهما نفس الصيغة.',
      },
      {
        fr: 'Comparer la composition chimique de produits courants (jus d’orange, pomme, huile d’olive, eau sucrée).',
        ar: 'مقارنة التركيب الكيميائي لمنتجات متداولة (عصير البرتقال، التفاحة، زيت الزيتون، الماء المحلى).',
      },
    ],
    summary: {
      fr: 'Les substances qui nous entourent sont généralement des mélanges de plusieurs espèces chimiques. Pour les identifier sans danger au laboratoire, on utilise des tests caractéristiques : le sulfate de cuivre anhydre (poudre blanche) bleuit en présence d’eau ; la liqueur de Fehling (bleue) donne à chaud un précipité rouge brique en présence de glucose ; le papier pH indique le caractère acide (pH < 7), neutre (pH = 7) ou basique (pH > 7) d’une solution aqueuse. Qu’une espèce (comme le glucose ou l’acide citrique) soit extraite d’un fruit ou synthétisée, elle reste strictement identique.',
      ar: 'تُعد المواد المحيطة بنا غالباً خلائط من عدة أنواع كيميائية. وللكشف عنها في المختبر نعتمد على روائز مميزة: يزرق مسحوق كبريتات النحاس اللامائي الأبيض بوجود الماء؛ ويعطي محلول فهلنغ الأزرق بالتسخين راسباً أحمر آجورياً بوجود الغلوكوز؛ ويبين ورق pH الطبيعة الحمضية (pH < 7) أو المحايدة (pH = 7) أو القاعدية (pH > 7) للمحاليل المائية. وسواء كان النوع الكيميائي طبيعياً أو مصنّعاً فإنه يظل متطابقاً في خصائصه.',
    },
    keyPoints: [
      {
        fr: 'Test de l’eau : le sulfate de cuivre anhydre blanc (CuSO₄) devient bleu (CuSO₄·5H₂O) en présence d’eau.',
        ar: 'رائز الماء: يتحول كبريتات النحاس اللامائي الأبيض (CuSO₄) إلى الأزرق (CuSO₄·5H₂O) عند وجود الماء.',
      },
      {
        fr: 'Test du glucose : la liqueur de Fehling bleue, chauffée au bec Bunsen, forme un précipité rouge brique (Cu₂O).',
        ar: 'رائز الغلوكوز: يكوّن محلول فهلنغ الأزرق عند التسخين راسباً أحمر آجورياً (Cu₂O).',
      },
      {
        fr: 'Test d’acidité : le papier pH vire à l’orange-rouge pour les fruits acides (jus d’orange pH = 3,5 ; pomme pH = 3,8) et reste vert pour l’eau sucrée neutre (pH = 7,0).',
        ar: 'رائز الحمضية: يتلون ورق pH بالبرتقالي المحمر مع الفواكه الحمضية (عصير البرتقال 3,5 والتفاحة 3,8) ويبقى أخضر مع الماء المحلى المحايد (7,0).',
      },
      {
        fr: 'L’huile d’olive pure est anhydre et sans glucose : les tests au CuSO₄ anhydre et à la liqueur de Fehling sont tous deux négatifs.',
        ar: 'زيت الزيتون الخالص خالٍ من الماء والغلوكوز: لذا يكون رائزا كبريتات النحاس ومحلول فهلنغ سلبيين معاً.',
      },
    ],
    observations: [
      {
        fr: 'Quelques gouttes de jus d’orange ou de pomme font immédiatement bleuir la coupelle de CuSO₄ anhydre, contrairement à l’huile d’olive.',
        ar: 'بضع قطرات من عصير البرتقال أو التفاحة تزرّق فوراً مسحوق CuSO₄ اللامائي، على عكس زيت الزيتون.',
      },
      {
        fr: 'Au-dessus de la flamme du bec Bunsen, le tube contenant le jus d’orange et la liqueur de Fehling vire du bleu profond au rouge brique opaque.',
        ar: 'فوق لهب موقد بنزن يتحول لون الأنبوب المحتوي على عصير البرتقال ومحلول فهلنغ من الأزرق الداكن إلى راسب أحمر آجوري.',
      },
    ],
    interpretations: [
      {
        fr: 'Un fruit frais comme l’orange ou la pomme est un mélange naturel complexe contenant à la fois de l’eau, du glucose (sucre réducteur) et des acides organiques.',
        ar: 'الفاكهة الطازجة كالبرتقال والتفاح خليط طبيعي مركب يجمع بين الماء والغلوكوز (سكر مختزل) وأحماض عضوية.',
      },
      {
        fr: 'La chimie analytique montre que le glucose présent dans l’eau sucrée préparée réagit exactement comme celui des fruits : une même espèce chimique a toujours les mêmes tests.',
        ar: 'تثبت الكيمياء التحليلية أن الغلوكوز في الماء المحلى يتفاعل بالطريقة نفسها التي يتفاعل بها غلوكوز الفواكه: فالنوع الكيميائي نفسه يعطي دائماً نفس الروائز.',
      },
    ],
    toTest: [
      {
        fr: 'Tester l’huile d’olive pure avec les trois réactifs pour constater l’absence d’eau et de glucose.',
        ar: 'اختبر زيت الزيتون الخالص بالكواشف الثلاثة للتحقق من غياب الماء والغلوكوز.',
      },
      {
        fr: 'Comparer le papier pH entre le jus d’orange (pH = 3,5) et l’eau sucrée (pH = 7,0).',
        ar: 'قارن لون ورق pH بين عصير البرتقال (pH = 3,5) والماء المحلى (pH = 7,0).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quel réactif permet de mettre en évidence la présence d’eau dans un jus de fruit ?',
          ar: 'ما الكاشف المستعمل لإبراز وجود الماء في عصير فاكهة؟',
        },
        options: [
          { fr: 'Le sulfate de cuivre anhydre (blanc → bleu)', ar: 'كبريتات النحاس اللامائي (أبيض ← أزرق)' },
          { fr: 'La liqueur de Fehling à chaud (rouge brique)', ar: 'محلول فهلنغ بالتسخين (أحمر آجوري)' },
          { fr: 'L’eau de chaux (trouble blanc)', ar: 'ماء الجير (تعكر أبيض)' },
          { fr: 'Le papier pH (vert)', ar: 'ورق pH (أخضر)' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le sulfate de cuivre anhydre (CuSO₄) est blanc et s’hydrate en bleu au contact de l’eau.',
          ar: 'مسحوق كبريتات النحاس اللامائي (CuSO₄) أبيض اللون ويتحول إلى الأزرق عند ملامسة الماء.',
        },
      },
      {
        question: {
          fr: 'Qu’observe-t-on lorsqu’on chauffe un mélange de jus d’orange et de liqueur de Fehling ?',
          ar: 'ماذا نلاحظ عند تسخين خليط من عصير البرتقال ومحلول فهلنغ؟',
        },
        options: [
          { fr: 'Un précipité rouge brique indiquant la présence de glucose', ar: 'راسب أحمر آجوري يدل على وجود الغلوكوز' },
          { fr: 'La solution devient incolore', ar: 'يصبح المحلول عديم اللون' },
          { fr: 'La formation d’un gaz bleu', ar: 'تكون غاز أزرق' },
          { fr: 'Aucun changement de couleur', ar: 'لا يحدث أي تغير في اللون' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le glucose réduit les ions Cu²⁺ de la liqueur de Fehling à chaud en oxyde de cuivre(I) Cu₂O, précipité rouge brique.',
          ar: 'يختزل الغلوكوز أيونات Cu²⁺ لمحلول فهلنغ بالتسخين مكوّناً راسباً أحمر آجورياً من Cu₂O.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. CIRCUIT-GLOBAL-BEHAVIOR (1BAC — S2)
  // ============================================================================
  'circuit-global-behavior': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex & SM — BIOF / AR)',
    objectives: [
      {
        fr: 'Appliquer la loi de Pouillet généralisée I = (E − E’) / R_tot dans un circuit série comprenant un générateur et un récepteur actif.',
        ar: 'تطبيق قانون بويي المعمم I = (E − E’) / R_tot في دارة متوالية تضم مولداً ومستقبلاً نشيطاً.',
      },
      {
        fr: 'Établir le bilan global des puissances : P_g = E·I = P_u + P_J avec P_u = E’·I et P_J = R_tot·I².',
        ar: 'إنجاز الحصيلة الإجمالية للقدرات: P_g = E·I = P_u + P_J حيث P_u = E’·I و P_J = R_tot·I².',
      },
      {
        fr: 'Analyser le rendement énergétique global η = P_u / P_g = E’ / E et le rôle critique des pertes par effet Joule.',
        ar: 'تحليل المردود الطاقي الإجمالي η = P_u / P_g = E’ / E ودور الضياع الحراري بمفعول جول.',
      },
    ],
    summary: {
      fr: 'Lorsqu’un générateur de f.é.m. E alimente un moteur ou un électrolyseur de f.c.é.m. E’ à travers une résistance totale R_tot = r + r’ + R, le courant ne circule que si E > E’ et vaut I = (E − E’) / R_tot (loi de Pouillet). La puissance électrique totale engendrée P_g = E·I se conserve intégralement : une part P_u = E’·I est convertie en puissance utile (mécanique ou chimique), tandis que le reste P_J = R_tot·I² est dissipé en chaleur par effet Joule. Le rendement global du circuit s’écrit simplement η = P_u / P_g = E’ / E.',
      ar: 'عندما يغذي مولد قوته الكهرمحركة E محركاً أو محللاً كهربائياً قوته الكهرمحركة المضادة E’ عبر مقاومة كلية R_tot = r + r’ + R، لا يمر التيار إلا إذا كان E > E’ وتساوي شدته I = (E − E’) / R_tot (قانون بويي). تنحفظ القدرة الكهربائية المولّدة P_g = E·I كلياً: يُحوَّل جزء منها P_u = E’·I إلى قدرة نافعة (ميكانيكية أو كيميائية)، بينما يتبدد الباقي P_J = R_tot·I² حرارياً بمفعول جول. ويعبَّر عن المردود الإجمالي بالبساطة η = P_u / P_g = E’ / E.',
    },
    keyPoints: [
      {
        fr: 'Loi de Pouillet généralisée : I = (E − E’) / R_tot si E > E’, et I = 0 si E ≤ E’.',
        ar: 'قانون بويي المعمم: I = (E − E’) / R_tot إذا كان E > E’، و I = 0 إذا كان E ≤ E’.',
      },
      {
        fr: 'Bilan de conservation des puissances : P_g = P_u + P_J ⇔ E·I = E’·I + R_tot·I².',
        ar: 'حصيلة انحفاظ القدرات: P_g = P_u + P_J أي E·I = E’·I + R_tot·I².',
      },
      {
        fr: 'Rendement global du circuit : η = P_u / P_g = E’ / E (indépendant de R_tot tant que I > 0, mais diminuer R_tot augmente P_u).',
        ar: 'المردود الإجمالي للدارة: η = P_u / P_g = E’ / E (لا يتعلق بـ R_tot ما دام I > 0، غير أن تقليص R_tot يرفع P_u).',
      },
      {
        fr: 'Si le moteur est bloqué (E’ = 0), I atteint son maximum E / R_tot, η = 0 % et la puissance Joule P_J peut endommager les enroulements.',
        ar: 'عند توقف المحرك (E’ = 0) تبلغ الشدة قيمتها القصوى E / R_tot وينعدم المردود، وقد يؤدي مفعول جول إلى إتلاف الوشائع.',
      },
    ],
    observations: [
      {
        fr: 'Sur la paillasse 3D, diminuer R_tot accélère les flèches de courant et la turbine du moteur tout en faisant monter les trois colonnes P_g, P_u et P_J.',
        ar: 'على المنضدة ثلاثية الأبعاد يؤدي خفض R_tot إلى تسريع أسهم التيار ومروحة المحرك وارتفاع الأعمدة الثلاثة P_g و P_u و P_J.',
      },
      {
        fr: 'À E’ = 0 V (moteur bloqué), la turbine s’immobilise et la résistance rougit fortement sous l’effet des pertes thermiques P_J.',
        ar: 'عند E’ = 0 V (محرك متوقف) تتوقف المروحة ويتوهج الموصل الأومي بشدة بسبب ارتفاع القدرة الحرارية P_J.',
      },
    ],
    interpretations: [
      {
        fr: 'Un bon rendement (η élevé) exige un rapport E’/E proche de 1, tandis qu’une forte puissance utile P_u = E’(E − E’)/R_tot nécessite aussi une faible résistance totale R_tot.',
        ar: 'يتطلب المردود المرتفع نسبة E’/E قريبة من 1، بينما تتطلب القدرة النافعة القوية P_u = E’(E − E’)/R_tot مقاومة كلية R_tot صغيرة أيضاً.',
      },
      {
        fr: 'L’identité P_g = P_u + P_J traduit directement le principe fondamental de conservation de l’énergie en régime permanent.',
        ar: 'تترجم العلاقة P_g = P_u + P_J مباشرة مبدأ انحفاظ الطاقة في النظام الدائم.',
      },
    ],
    toTest: [
      {
        fr: 'Régler E = 12 V, E’ = 6 V, R_tot = 6 Ω : vérifier I = 1,00 A, P_g = 12 W, P_u = 6 W, P_J = 6 W et η = 50 %.',
        ar: 'اضبط E = 12 V و E’ = 6 V و R_tot = 6 Ω وتحقق من I = 1,00 A و P_g = 12 W و P_u = 6 W و P_J = 6 W و η = 50 %.',
      },
      {
        fr: 'Mettre E’ = 0 V pour simuler un blocage mécanique du moteur et observer la hausse brutale de P_J.',
        ar: 'اضبط E’ = 0 V لمحاكاة توقف ميكانيكي للمحرك ولاحظ القفزة الحادة في P_J.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un circuit série comporte E = 18 V, E’ = 12 V et R_tot = 3 Ω. Quelle est l’intensité du courant I ?',
          ar: 'تضم دارة متوالية E = 18 V و E’ = 12 V و R_tot = 3 Ω. ما شدة التيار I؟',
        },
        options: [
          { fr: '2,00 A', ar: '2,00 A' },
          { fr: '6,00 A', ar: '6,00 A' },
          { fr: '10,0 A', ar: '10,0 A' },
          { fr: '0,50 A', ar: '0,50 A' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Par la loi de Pouillet : I = (E − E’) / R_tot = (18 − 12) / 3 = 2,00 A.',
          ar: 'حسب قانون بويي: I = (E − E’) / R_tot = (18 − 12) / 3 = 2,00 A.',
        },
      },
      {
        question: {
          fr: 'Pour ce même circuit (E = 18 V, E’ = 12 V, R_tot = 3 Ω), quel est le rendement énergétique global η ?',
          ar: 'بالنسبة للدارة نفسها (E = 18 V و E’ = 12 V و R_tot = 3 Ω)، ما قيمة المردود الإجمالي η؟',
        },
        options: [
          { fr: '66,7 %', ar: '66,7 %' },
          { fr: '33,3 %', ar: '33,3 %' },
          { fr: '50,0 %', ar: '50,0 %' },
          { fr: '100 %', ar: '100 %' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le rendement global vaut η = P_u / P_g = E’ / E = 12 / 18 = 66,7 % (P_u = 24 W sur P_g = 36 W).',
          ar: 'يساوي المردود الإجمالي η = P_u / P_g = E’ / E = 12 / 18 = 66,7 % (أي 24 W نافعة من أصل 36 W).',
        },
      },
    ],
  },

  // ============================================================================
  // 4. CHEMISTRY-GAS-PRESSURE-MEASURE (1BAC — S1)
  // ============================================================================
  'chemistry-gas-pressure-measure': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex & SM — BIOF / AR)',
    objectives: [
      {
        fr: 'Exploiter l’équation d’état des gaz parfaits PV = nRT dans le Système International (P en Pa, V en m³, T en K).',
        ar: 'استغلال معادلة الحالة للغازات الكاملة PV = nRT في النظام العالمي للوحدات (P بـ Pa، و V بـ m³، و T بـ K).',
      },
      {
        fr: 'Convertir la température Celsius en Kelvin (T = θ + 273,15 K) et calculer le volume molaire V_m = V / n = RT / P.',
        ar: 'تحويل درجة الحرارة المئوية إلى الكلفن (T = θ + 273,15 K) وحساب الحجم المولي V_m = V / n = RT / P.',
      },
      {
        fr: 'Interpréter graphiquement une courbe isotherme P(V) (loi de Boyle-Mariotte) et retrouver V_m ≈ 22,4 L/mol aux CNTP.',
        ar: 'تفسير منحنى إيزوتيرم P(V) (قانون بويل-ماريوط) وإعادة إيجاد V_m ≈ 22,4 L/mol في الشروط النظامية CNTP.',
      },
    ],
    summary: {
      fr: 'En chimie, mesurer la pression P, le volume V et la température T d’un gaz permet de déterminer directement sa quantité de matière n sans balance, grâce à l’équation d’état des gaz parfaits : P·V = n·R·T (avec R = 8,314 J·mol⁻¹·K⁻¹ et T = θ + 273,15 K). À température et quantité de matière constantes, P varie comme 1/V (isotherme hyperbolique de Boyle-Mariotte). Aux conditions normales de température et de pression (0 °C et 1 atm = 101,325 kPa), le volume molaire vaut V_m = 22,4 L·mol⁻¹ quel que soit le gaz.',
      ar: 'في الكيمياء يُمكّن قياس الضغط P والحجم V ودرجة الحرارة T لغاز من تحديد كمية مادته n مباشرة دون ميزان، بفضل معادلة الحالة للغازات الكاملة: P·V = n·R·T (حيث R = 8,314 J·mol⁻¹·K⁻¹ و T = θ + 273,15 K). عند ثبات الحرارة وكمية المادة يتناسب الضغط عكسياً مع الحجم (منحنى بويل-ماريوط). وفي الشروط النظامية (0 °C و 1 atm = 101,325 kPa) يساوي الحجم المولي V_m = 22,4 L·mol⁻¹ مهما كانت طبيعة الغاز.',
    },
    keyPoints: [
      {
        fr: 'Équation d’état des gaz parfaits : P·V = n·R·T, avec R = 8,314 J·mol⁻¹·K⁻¹ (1 kPa·L = 1 Pa·m³).',
        ar: 'معادلة الحالة للغازات الكاملة: P·V = n·R·T مع R = 8,314 J·mol⁻¹·K⁻¹.',
      },
      {
        fr: 'Température absolue : T(K) = θ(°C) + 273,15 ; la pression est proportionnelle à T (en Kelvin) et non à θ (en °C).',
        ar: 'درجة الحرارة المطلقة: T(K) = θ(°C) + 273,15؛ ويتناسب الضغط طردياً مع T (بالكلفن) وليس مع θ.',
      },
      {
        fr: 'Loi de Boyle-Mariotte (isotherme) : à n et T constants, P·V = cte — diviser V par 2 double exactement la pression P.',
        ar: 'قانون بويل-ماريوط (إيزوتيرم): عند ثبات n و T يكون P·V = ثابتة، فقسمة V على 2 تضاعف الضغط P.',
      },
      {
        fr: 'Volume molaire : V_m = V / n = R·T / P ; aux CNTP (0 °C, 101,3 kPa), V_m = 22,4 L·mol⁻¹.',
        ar: 'الحجم المولي: V_m = V / n = R·T / P؛ وفي الشروط النظامية (0 °C و 101,3 kPa) نجد V_m = 22,4 L·mol⁻¹.',
      },
    ],
    observations: [
      {
        fr: 'En abaissant le piston de 8 L à 4 L à 25 °C, les molécules disposent de deux fois moins d’espace, frappent deux fois plus souvent les parois et l’aiguille du manomètre double de valeur.',
        ar: 'عند خفض المكبس من 8 L إلى 4 L عند 25 °C يتقلص الحجم إلى النصف فتتضاعف تصادمات الجزيئات مع الجدران وتتضاعف قراءة المانومتر.',
      },
      {
        fr: 'En chauffant le bain thermostaté de 0 °C à 100 °C, l’agitation thermique des molécules s’accélère et la courbe isotherme P(V) se décale vers le haut.',
        ar: 'عند تسخين الحمام الحراري من 0 °C إلى 100 °C تتسارع حركة الجزيئات وينزاح منحنى الإيزوتيرم P(V) نحو الأعلى.',
      },
    ],
    interpretations: [
      {
        fr: 'Microscopiquement, la pression résulte des chocs incessants des molécules gazeuses sur les parois : plus n ou T augmente, ou plus V diminue, plus la fréquence et la violence des chocs croissent.',
        ar: 'مجهرياً ينتج الضغط عن التصادمات المستمرة لجزيئات الغاز مع جدران الوعاء: كلما زادت n أو T أو نقص V ازداد تردد وقوة التصادمات.',
      },
      {
        fr: 'La mesure de pression par manomètre est un outil non destructif clé en chimie pour suivre un dégagement gazeux au cours d’une réaction.',
        ar: 'يُعد قياس الضغط بالمانومتر وسيلة مخبرية أساسية لتتبع تحول كيميائي ينتج غازاً دون إتلاف العينة.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer n = 0,25 mol, θ = 0 °C et V = 5,6 L : vérifier P ≈ 101,4 kPa (1,00 atm) et V_m = 22,4 L/mol.',
        ar: 'اضبط n = 0,25 mol و θ = 0 °C و V = 5,6 L وتحقق من P ≈ 101,4 kPa (1,00 atm) و V_m = 22,4 L/mol.',
      },
      {
        fr: 'Diviser V de 8,0 L à 4,0 L à température constante et observer le doublement exact de P.',
        ar: 'قلّص الحجم من 8,0 L إلى 4,0 L مع تثبيت الحرارة ولاحظ التضاعف الدقيق للضغط P.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la température absolue T (en Kelvin) correspondant à θ = 25 °C ?',
          ar: 'ما درجة الحرارة المطلقة T (بالكلفن) الموافقة لـ θ = 25 °C؟',
        },
        options: [
          { fr: '298,15 K', ar: '298,15 K' },
          { fr: '248,15 K', ar: '248,15 K' },
          { fr: '273,15 K', ar: '273,15 K' },
          { fr: '325,0 K', ar: '325,0 K' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'On utilise T(K) = θ(°C) + 273,15, soit T = 25 + 273,15 = 298,15 K.',
          ar: 'نطبق العلاقة T(K) = θ(°C) + 273,15 فنجد T = 25 + 273,15 = 298,15 K.',
        },
      },
      {
        question: {
          fr: 'À température et quantité de matière constantes, si on divise le volume V d’un gaz parfait par 2, que devient sa pression P ?',
          ar: 'عند ثبات درجة الحرارة وكمية المادة، إذا قسمنا حجم غاز كامل V على 2 فماذا يحدث لضغطه P؟',
        },
        options: [
          { fr: 'Elle est multipliée par 2', ar: 'يتضاعف الضغط مرتين (× 2)' },
          { fr: 'Elle est divisée par 2', ar: 'ينقسم الضغط على 2' },
          { fr: 'Elle reste constante', ar: 'يبقى الضغط ثابتاً' },
          { fr: 'Elle est multipliée par 4', ar: 'يتضاعف الضغط 4 مرات' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après la loi de Boyle-Mariotte (P·V = nRT = cte), si V est divisé par 2, P est multiplié par 2.',
          ar: 'حسب قانون بويل-ماريوط (P·V = nRT = ثابتة)، عندما يُقسم الحجم على 2 يتضاعف الضغط مرتين.',
        },
      },
    ],
  },
};

export const WAVE8_B_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. MOLE-AVOGADRO-COUNTER — Peser exactement 1,00 mol de sel NaCl
  // ============================================================================
  'mole-avogadro-counter': {
    title: {
      fr: 'Préparer exactement 1,00 mole de chlorure de sodium (NaCl)',
      ar: 'تحضير 1,00 مول بالضبط من كلورور الصوديوم (NaCl)',
    },
    context: {
      fr: 'Pour préparer une solution physiologique étalon, tu as posé seulement 20,0 g de sel NaCl sur la balance (soit 0,342 mol). C’est insuffisant !',
      ar: 'لتحضير محلول معياري في المختبر وضعت فقط 20,0 g من الملح NaCl على الميزان (أي 0,342 mol)، وهذه الكمية غير كافية!',
    },
    challenge: {
      fr: 'Garde l’espèce « Sel NaCl (M = 58,5 g/mol) » et ajuste la masse pesée m pour obtenir exactement n = 1,00 mol (± 0,03 mol, soit 6,02 × 10²³ motifs NaCl).',
      ar: 'أبقِ النوع الكيميائي «الملح NaCl (M = 58,5 g/mol)» واضبط الكتلة m للحصول على n = 1,00 mol (± 0,03 mol).',
    },
    presetParams: { species: 2, massG: 20 },
    checkGoal: (params) => {
      const idx = Math.max(0, Math.min(3, Math.round(params.species ?? 2)));
      const sp = MOLE_SPECIES[idx];
      const massG = Math.max(1, Math.min(100, params.massG ?? 20));
      const nMol = massG / sp.molarMass;
      if (idx === 2 && Math.abs(nMol - 1.0) <= 0.03) {
        return {
          passed: true,
          message: {
            fr: `Pesée parfaite ! ${massG.toFixed(1)} g de NaCl donnent n = ${nMol.toFixed(3)} mol ≈ 1,00 mol (6,02 × 10²³ motifs).`,
            ar: `وزن مثالي! كتلة ${massG.toFixed(1)} g من NaCl تعطي n = ${nMol.toFixed(3)} mol ≈ 1,00 mol (6,02 × 10²³ وحدة).`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr:
            idx !== 2
              ? `Espèce actuelle : ${sp.nameFr}. Sélectionne « Sel NaCl (M = 58,5 g/mol) » et pèse 58,5 g !`
              : `Actuel : m = ${massG.toFixed(1)} g → n = ${nMol.toFixed(3)} mol. Calcule m = 1,00 × M(NaCl) pour atteindre 1,00 mol !`,
          ar:
            idx !== 2
              ? `النوع الحالي: ${sp.nameAr}. اختر «الملح NaCl (M = 58,5 g/mol)» وزن 58,5 g!`
              : `الحالي: m = ${massG.toFixed(1)} g أي n = ${nMol.toFixed(3)} mol. احسب m = 1,00 × M(NaCl) لبلوغ 1,00 mol!`,
        },
      };
    },
  },

  // ============================================================================
  // 2. CHEMICAL-SPECIES-TESTS — Contrôle qualité du glucose dans le jus d'orange
  // ============================================================================
  'chemical-species-tests': {
    title: {
      fr: 'Détecter le glucose naturel du jus d’orange marocain',
      ar: 'الكشف عن الغلوكوز الطبيعي في عصير البرتقال المغربي',
    },
    context: {
      fr: 'Tu testes actuellement de l’huile d’olive pure au sulfate de cuivre anhydre : le test est négatif (absence d’eau). Le contrôleur qualité demande maintenant de prouver la présence de glucose dans le jus d’orange.',
      ar: 'أنت تختبر حالياً زيت الزيتون الخالص بكبريتات النحاس اللامائي والنتيجة سلبية (غياب الماء). يطلب مراقب الجودة الآن إثبات وجود الغلوكوز في عصير البرتقال.',
    },
    challenge: {
      fr: 'Sélectionne l’échantillon « Jus d’orange » ET le réactif « Liqueur de Fehling — Glucose » pour faire apparaître le précipité rouge brique !',
      ar: 'اختر العينة «عصير البرتقال» والكاشف «محلول فهلنغ — الغلوكوز» لإظهار الراسب الأحمر الآجوري!',
    },
    presetParams: { sample: 2, testReagent: 0 },
    checkGoal: (params) => {
      const sample = Math.max(0, Math.min(3, Math.round(params.sample ?? 2)));
      const reagent = Math.max(0, Math.min(2, Math.round(params.testReagent ?? 0)));
      if (sample === 0 && reagent === 1) {
        return {
          passed: true,
          message: {
            fr: 'Contrôle réussi ! À chaud, la liqueur de Fehling forme un précipité rouge brique : le glucose du jus d’orange est identifié.',
            ar: 'مراقبة ناجحة! بالتسخين يكوّن محلول فهلنغ راسباً أحمر آجورياً يثبت وجود الغلوكوز في عصير البرتقال.',
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: 'Choisis « Jus d’orange » comme échantillon et « Liqueur de Fehling — Glucose » comme réactif pour obtenir le précipité rouge brique.',
          ar: 'اختر «عصير البرتقال» كعينة و«محلول فهلنغ — الغلوكوز» ككاشف للحصول على الراسب الأحمر الآجوري.',
        },
      };
    },
  },

  // ============================================================================
  // 3. CIRCUIT-GLOBAL-BEHAVIOR — Optimiser un moteur électrique (η ≥ 60% et P_u ≥ 10 W)
  // ============================================================================
  'circuit-global-behavior': {
    title: {
      fr: 'Optimiser le rendement (η ≥ 60 %) et la puissance utile (P_u ≥ 10 W)',
      ar: 'تحسين مردود محرك كهربائي (η ≥ 60 %) وقدرته النافعة (P_u ≥ 10 W)',
    },
    context: {
      fr: 'Réglage actuel : E = 12 V, E’ = 3 V et R_tot = 6 Ω. Le rendement n’est que de 25 % et la puissance utile plafonne à 4,5 W : 75 % de l’énergie est gaspillée en chaleur !',
      ar: 'الضبط الحالي: E = 12 V و E’ = 3 V و R_tot = 6 Ω. المردود لا يتجاوز 25 % والقدرة النافعة 4,5 W فقط، بينما يضيع 75 % من الطاقة كحرارة!',
    },
    challenge: {
      fr: 'Ajuste E, E’ et R_tot pour atteindre simultanément un rendement global η ≥ 60 % ET une puissance utile P_u ≥ 10,0 W !',
      ar: 'اضبط E و E’ و R_tot لبلوغ مردود إجمالي η ≥ 60 % وقدرة نافعة P_u ≥ 10,0 W في آنٍ واحد!',
    },
    presetParams: { emf: 12, backEmf: 3, rTotal: 6 },
    checkGoal: (params) => {
      const emf = Math.max(6, Math.min(24, params.emf ?? 12));
      const backEmf = Math.max(0, Math.min(12, params.backEmf ?? 3));
      const rTotal = Math.max(2, Math.min(20, params.rTotal ?? 6));
      const i = Math.max(0, (emf - backEmf) / rTotal);
      const pGen = emf * i;
      const pUseful = backEmf * i;
      const eta = pGen > 1e-6 ? (pUseful / pGen) * 100 : 0;

      if (eta >= 60 && pUseful >= 10) {
        return {
          passed: true,
          message: {
            fr: `Circuit optimisé ! Rendement η = ${eta.toFixed(1)} % (≥ 60 %) et puissance utile P_u = ${pUseful.toFixed(1)} W (≥ 10 W) avec I = ${i.toFixed(2)} A.`,
            ar: `دارة محسّنة! المردود η = ${eta.toFixed(1)} % (≥ 60 %) والقدرة النافعة P_u = ${pUseful.toFixed(1)} W (≥ 10 W) بشدة I = ${i.toFixed(2)} A.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : η = ${eta.toFixed(1)} % (objectif ≥ 60 %) et P_u = ${pUseful.toFixed(1)} W (objectif ≥ 10 W). Indice : rapproche E’ de E et réduis R_tot !`,
          ar: `الحالي: η = ${eta.toFixed(1)} % (الهدف ≥ 60 %) و P_u = ${pUseful.toFixed(1)} W (الهدف ≥ 10 W). تلميح: قرّب E’ من E وقلّل R_tot!`,
        },
      };
    },
  },

  // ============================================================================
  // 4. CHEMISTRY-GAS-PRESSURE-MEASURE — Reproduire les CNTP (0 °C, 1 atm, 22,4 L/mol)
  // ============================================================================
  'chemistry-gas-pressure-measure': {
    title: {
      fr: 'Étalonner le gaz aux CNTP (0 °C · 1,00 atm · V_m ≈ 22,4 L/mol)',
      ar: 'معايرة الغاز في الشروط النظامية CNTP (0 °C · 1,00 atm · V_m ≈ 22,4 L/mol)',
    },
    context: {
      fr: 'Dans le cylindre initial (n = 0,15 mol, V = 8,0 L, θ = 25 °C), le gaz est détendu à 46,5 kPa (0,46 atm) et V_m = 53,3 L/mol.',
      ar: 'في الأسطوانة الابتدائية (n = 0,15 mol، V = 8,0 L، θ = 25 °C) يكون الضغط منخفضاً (46,5 kPa أي 0,46 atm) والحجم المولي 53,3 L/mol.',
    },
    challenge: {
      fr: 'Refroidis le bain à θ = 0 °C (273,15 K) et règle le piston V (et/ou n) pour obtenir une pression atmosphérique normale P ∈ [98 ; 105] kPa (soit V_m ≈ 22,4 L/mol) !',
      ar: 'برّد الحمام إلى θ = 0 °C (273,15 K) واضبط حجم المكبس V (و/أو n) لبلوغ الضغط الجوي النظامي P ∈ [98 ; 105] kPa (أي V_m ≈ 22,4 L/mol)!',
    },
    presetParams: { moles: 0.15, volL: 8.0, tempC: 25 },
    checkGoal: (params) => {
      const moles = Math.max(0.05, Math.min(0.5, params.moles ?? 0.15));
      const volL = Math.max(1.0, Math.min(10.0, params.volL ?? 8.0));
      const tempC = Math.max(0, Math.min(100, params.tempC ?? 25));
      const tempK = tempC + 273.15;
      const pKpa = (moles * R_GAS * tempK) / volL;
      const vm = volL / moles;

      if (tempC === 0 && pKpa >= 98 && pKpa <= 105) {
        return {
          passed: true,
          message: {
            fr: `CNTP atteintes ! À 0 °C (273,15 K), P = ${pKpa.toFixed(1)} kPa (${(pKpa / 101.325).toFixed(2)} atm) et V_m = ${vm.toFixed(2)} L/mol ≈ 22,4 L/mol.`,
            ar: `تحققت الشروط النظامية! عند 0 °C (273,15 K) يساوي الضغط ${pKpa.toFixed(1)} kPa و V_m = ${vm.toFixed(2)} L/mol ≈ 22,4 L/mol.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : θ = ${tempC.toFixed(0)} °C (objectif 0 °C) et P = ${pKpa.toFixed(1)} kPa (objectif 98–105 kPa). Indice : essaie θ = 0 °C, n = 0,25 mol, V = 5,6 L !`,
          ar: `الحالي: θ = ${tempC.toFixed(0)} °C (الهدف 0 °C) و P = ${pKpa.toFixed(1)} kPa (الهدف 98–105 kPa). تلميح: جرّب θ = 0 °C و n = 0,25 mol و V = 5,6 L!`,
        },
      };
    },
  },
};
