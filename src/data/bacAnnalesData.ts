import { BilingualText } from '../types/lab';

export type BacStream = 'PC' | 'SVT' | 'SM';
export type BacSession = 'normale' | 'rattrapage';
export type BacDomain = 'Ondes' | 'Nucléaire' | 'Électricité' | 'Mécanique' | 'Chimie';

export interface BacAnnaleQuestion {
  id: string;
  label: string;
  points: number;
  prompt: BilingualText;
  hint: BilingualText;
  formula: string;
  solution: BilingualText;
}

export interface BacAnnaleProblem {
  id: string;
  year: number;
  session: BacSession;
  streams: BacStream[];
  domain: BacDomain;
  points: number;
  durationMin: number;
  linkedLabId: string;
  linkedLabPreset?: Record<string, number>;
  title: BilingualText;
  context: BilingualText;
  questions: BacAnnaleQuestion[];
}

export const BAC_STREAMS: BacStream[] = ['PC', 'SVT', 'SM'];
export const BAC_DOMAINS: BacDomain[] = [
  'Ondes',
  'Nucléaire',
  'Électricité',
  'Mécanique',
  'Chimie',
];

export const BAC_ANNALES_PROBLEMS: BacAnnaleProblem[] = [
  // =========================================================================
  // 1. ONDES — Ondes mécaniques progressives périodiques (2024 Normale)
  // =========================================================================
  {
    id: 'bac-2024-norm-ondes-mecaniques',
    year: 2024,
    session: 'normale',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Ondes',
    points: 3.5,
    durationMin: 30,
    linkedLabId: 'mechanical-wave',
    linkedLabPreset: { v: 6, N: 2.5, A: 20 },
    title: {
      fr: 'Propagation d’une onde mécanique progressive périodique le long d’une corde',
      ar: 'انتشار موجة ميكانيكية متوالية دورية على طول حبل مرن',
    },
    context: {
      fr: 'Un vibreur de fréquence N = 2,5 Hz impose à l’extrémité S d’une corde tendue horizontale des oscillations sinusoïdales verticales d’amplitude A = 20 cm. L’onde se propage sans amortissement ni réflexion avec une célérité constante v = 6,0 m/s. On considère un point M de la corde situé à la distance d = SM = 3,60 m de la source S.',
      ar: 'يفرض هزاز تردده N = 2,5 Hz على الطرف S لحبل أفقي متوتر تذبذبات جيبية رأسية وسعها A = 20 cm. تنتشر الموجة دون خمود ودون انعكاس بسرعة انتشار ثابتة v = 6,0 m/s. نعتبر نقطة M من الحبل توجد على المسافة d = SM = 3,60 m من المنبع S.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 0.75,
        prompt: {
          fr: 'Justifier que l’onde étudiée est transversale, puis calculer sa période temporelle T.',
          ar: 'علل لماذا تعتبر الموجة المدروسة مستعرضة، ثم احسب دورها الزمني T.',
        },
        hint: {
          fr: 'Comparer la direction de perturbation (verticale) à celle de propagation (horizontale), puis utiliser T = 1 / N.',
          ar: 'قارن اتجاه التشويه (رأسي) باتجاه الانتشار (أفقي)، ثم استعمل العلاقة T = 1 / N.',
        },
        formula: 'T = \\frac{1}{N} = \\frac{1}{2{,}5} = 0{,}40\\ \\text{s}',
        solution: {
          fr: 'La direction de perturbation des points de la corde (verticale) est perpendiculaire à la direction de propagation de l’onde (horizontale) : l’onde est donc transversale. Sa période vaut T = 1 / N = 1 / 2,5 = 0,40 s.',
          ar: 'اتجاه تشويه نقط الحبل (رأسي) متعامد مع اتجاه انتشار الموجة (أفقي)، إذن فالموجة مستعرضة. يساوي دورها الزمني T = 1 / N = 1 / 2,5 = 0,40 s.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.0,
        prompt: {
          fr: 'Déterminer la longueur d’onde λ de l’onde mécanique progressive périodique.',
          ar: 'حدد طول الموجة λ للموجة الميكانيكية المتوالية الدورية.',
        },
        hint: {
          fr: 'Relier la longueur d’onde λ à la célérité v et à la fréquence N (ou à la période T).',
          ar: 'اربط بين طول الموجة λ وسرعة الانتشار v والتردد N (أو الدور T).',
        },
        formula: '\\lambda = v \\cdot T = \\frac{v}{N} = \\frac{6{,}0}{2{,}5} = 2{,}40\\ \\text{m}',
        solution: {
          fr: 'La longueur d’onde représente la périodicité spatiale de l’onde : λ = v · T = v / N = 6,0 / 2,5 = 2,40 m.',
          ar: 'يمثل طول الموجة الدورية المكانية للموجة: λ = v · T = v / N = 6,0 / 2,5 = 2,40 m.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 0.75,
        prompt: {
          fr: 'Calculer le retard temporel τ du mouvement du point M par rapport à celui de la source S.',
          ar: 'احسب التأخر الزمني τ لحركة النقطة M بالنسبة لحركة المنبع S.',
        },
        hint: {
          fr: 'Le retard temporel τ est la durée mise par l’onde pour parcourir la distance d = SM à la vitesse v.',
          ar: 'التأخر الزمني τ هو المدة التي تستغرقها الموجة لقطع المسافة d = SM بالسرعة v.',
        },
        formula: '\\tau = \\frac{SM}{v} = \\frac{3{,}60}{6{,}0} = 0{,}60\\ \\text{s}',
        solution: {
          fr: 'Le point M reproduit le mouvement de la source S avec un retard temporel τ = SM / v = 3,60 / 6,0 = 0,60 s.',
          ar: 'تعيد النقطة M نفس حركة المنبع S بتأخر زمني قدره τ = SM / v = 3,60 / 6,0 = 0,60 s.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'Comparer l’état vibratoire des points S et M en calculant le rapport SM / λ.',
          ar: 'قارن الحالة الاهتزازية للنقطتين S و M بحساب النسبة SM / λ.',
        },
        hint: {
          fr: 'Vérifier si SM / λ est un entier k (en phase) ou un demi-entier k + 1/2 (en opposition de phase).',
          ar: 'تحقق هل النسبة SM / λ عدد صحيح k (توافق في الطور) أم نصف صحيح k + 1/2 (تعاكس في الطور).',
        },
        formula: '\\frac{SM}{\\lambda} = \\frac{3{,}60}{2{,}40} = 1{,}5 = 1 + \\frac{1}{2}',
        solution: {
          fr: 'On obtient SM / λ = 3,60 / 2,40 = 1,5 = (2×1 + 1)/2. Le rapport étant demi-entier, les points S et M vibrent en opposition de phase (déphasage Δφ = 3π rad).',
          ar: 'نجد SM / λ = 3,60 / 2,40 = 1,5 = 1 + 1/2. بما أن النسبة تكتب على شكل k + 1/2، فإن النقطتين S و M تهتزان على تعاكس في الطور (فرق الطور Δφ = 3π rad).',
        },
      },
    ],
  },

  // =========================================================================
  // 2. ONDES — Diffraction d'une onde lumineuse (2023 Rattrapage)
  // =========================================================================
  {
    id: 'bac-2023-ratt-ondes-diffraction',
    year: 2023,
    session: 'rattrapage',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Ondes',
    points: 3.5,
    durationMin: 30,
    linkedLabId: 'diffraction',
    linkedLabPreset: { lambda: 630, a: 70, D: 2.0 },
    title: {
      fr: 'Diffraction d’un faisceau laser — Détermination du diamètre d’un cheveu',
      ar: 'حيود حزمة ليزر أحادية اللون — تحديد قطر شعرة',
    },
    context: {
      fr: 'On éclaire une fente verticale fine de largeur a = 70 µm par un laser monochromatique de longueur d’onde dans l’air λ = 630 nm. On observe sur un écran placé à la distance D = 2,0 m de la fente une figure de diffraction horizontale. Célérité de la lumière dans l’air : c = 3,00 × 10⁸ m/s.',
      ar: 'نضيء شقاً رأسياً رقيقاً عرضه a = 70 µm بواسطة ليزر أحادي اللون طول موجته في الهواء λ = 630 nm. نلاحظ على شاشة موضوعة على مسافة D = 2,0 m من الشق شكل حيود أفقياً. سرعة انتشار الضوء في الهواء: c = 3,00 × 10⁸ m/s.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 0.75,
        prompt: {
          fr: 'Quelle nature de la lumière le phénomène de diffraction met-il en évidence ? Calculer l’écart angulaire θ (en mrad).',
          ar: 'ما هي طبيعة الضوء التي تبرزها ظاهرة الحيود؟ احسب الفرق الزاوي θ بوحدة mrad.',
        },
        hint: {
          fr: 'Convertir λ en m et a en m avant d’appliquer θ = λ / a.',
          ar: 'حوّل λ و a إلى المتر قبل تطبيق العلاقة θ = λ / a.',
        },
        formula: '\\theta = \\frac{\\lambda}{a} = \\frac{630 \\times 10^{-9}}{70 \\times 10^{-6}} = 9{,}0 \\times 10^{-3}\\ \\text{rad} = 9{,}0\\ \\text{mrad}',
        solution: {
          fr: 'Le phénomène de diffraction met en évidence la nature ondulatoire de la lumière. L’écart angulaire vaut θ = λ / a = (630 × 10⁻⁹) / (70 × 10⁻⁶) = 9,0 × 10⁻³ rad = 9,0 mrad.',
          ar: 'تبرز ظاهرة الحيود الطبيعة الموجية للضوء. يساوي الفرق الزاوي θ = λ / a = (630 × 10⁻⁹) / (70 × 10⁻⁶) = 9,0 × 10⁻³ rad = 9,0 mrad.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.0,
        prompt: {
          fr: 'Dans l’approximation des petits angles (tan θ ≈ θ), exprimer puis calculer la largeur L de la tache centrale sur l’écran.',
          ar: 'في تقريب الزوايا الصغيرة (tan θ ≈ θ)، عبّر ثم احسب عرض البقعة المركزية L على الشاشة.',
        },
        hint: {
          fr: 'Dans le triangle rectangle formé par la fente et l’écran : tan θ = (L / 2) / D.',
          ar: 'في المثلث القائم الزاوية المكون من الشق والشاشة: tan θ = (L / 2) / D.',
        },
        formula: 'L = \\frac{2 \\cdot \\lambda \\cdot D}{a} = 2 \\cdot \\theta \\cdot D = 3{,}6\\ \\text{cm}',
        solution: {
          fr: 'On a tan θ = L / (2D) ≈ θ = λ / a, d’où L = 2λD / a = 2 × 9,0 × 10⁻³ × 2,0 = 3,6 × 10⁻² m = 3,6 cm.',
          ar: 'لدينا tan θ = L / (2D) ≈ θ = λ / a، ومنه L = 2λD / a = 2 × 9,0 × 10⁻³ × 2,0 = 3,6 × 10⁻² m = 3,6 cm.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 0.75,
        prompt: {
          fr: 'Calculer la fréquence ν de l’onde lumineuse émise par le laser.',
          ar: 'احسب التردد ν للموجة الضوئية المنبعثة من الليزر.',
        },
        hint: {
          fr: 'Utiliser la relation fondamentale c = λ · ν.',
          ar: 'استعمل العلاقة الأساسية c = λ · ν.',
        },
        formula: '\\nu = \\frac{c}{\\lambda} = \\frac{3{,}00 \\times 10^{8}}{630 \\times 10^{-9}} \\approx 4{,}76 \\times 10^{14}\\ \\text{Hz}',
        solution: {
          fr: 'La fréquence de la radiation monochromatique vaut ν = c / λ = (3,00 × 10⁸) / (6,30 × 10⁻⁷) ≈ 4,76 × 10¹⁴ Hz (lumière rouge visible).',
          ar: 'تردد الإشعاع أحادي اللون هو ν = c / λ = (3,00 × 10⁸) / (6,30 × 10⁻⁷) ≈ 4,76 × 10¹⁴ Hz (ضوء أحمر مرئي).',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'On remplace la fente par un cheveu vertical de diamètre a′ à la même distance D = 2,0 m. On mesure une tache centrale de largeur L′ = 2,8 cm. En déduire le diamètre a′ du cheveu.',
          ar: 'نعوض الشق بشعرة رأسية قطرها a′ على نفس المسافة D = 2,0 m، فنقيس عرض البقعة المركزية L′ = 2,8 cm. استنتج قطر الشعرة a′.',
        },
        hint: {
          fr: 'Isoler a′ depuis la relation L′ = 2λD / a′ (théorème de Babinet).',
          ar: 'استخرج a′ من العلاقة L′ = 2λD / a′.',
        },
        formula: 'a\' = \\frac{2 \\cdot \\lambda \\cdot D}{L\'} = \\frac{2 \\times 630 \\times 10^{-9} \\times 2{,}0}{2{,}8 \\times 10^{-2}} = 90\\ \\mu\\text{m}',
        solution: {
          fr: 'Par le principe de Babinet, un fil de diamètre a′ donne la même figure de diffraction qu’une fente de largeur a′ : a′ = 2λD / L′ = (2 × 630 × 10⁻⁹ × 2,0) / (2,8 × 10⁻²) = 9,0 × 10⁻⁵ m = 90 µm.',
          ar: 'يعطي السلك الرفيع نفس شكل الحيود لشق عرضه a′، إذن: a′ = 2λD / L′ = (2 × 630 × 10⁻⁹ × 2,0) / (2,8 × 10⁻²) = 9,0 × 10⁻⁵ m = 90 µm.',
        },
      },
    ],
  },

  // =========================================================================
  // 3. NUCLÉAIRE — Décroissance radioactive : Iode 131 (2024 Rattrapage)
  // =========================================================================
  {
    id: 'bac-2024-ratt-nucleaire-decroissance',
    year: 2024,
    session: 'rattrapage',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Nucléaire',
    points: 3.0,
    durationMin: 25,
    linkedLabId: 'radioactive-decay',
    linkedLabPreset: { N0: 100, tHalf: 8 },
    title: {
      fr: 'Décroissance radioactive de l’iode 131 en médecine nucléaire',
      ar: 'التناقص الإشعاعي لليود 131 في الطب النووي',
    },
    context: {
      fr: 'L’iode 131 (¹³¹₅₃I) est un radio-isotope émetteur β⁻ utilisé en scintigraphie thyroïdienne. Sa demi-vie vaut t₁/₂ = 8,0 jours. À l’instant t = 0 de l’injection, l’activité de la dose injectée est a₀ = 4,0 × 10⁸ Bq. On donne : 1 jour = 86 400 s et ln(2) ≈ 0,693.',
      ar: 'اليود 131 (¹³¹₅₃I) نظير مشع باعث لدقائق β⁻ يُستعمل في الفحص الطبي للغدة الدرقية. عمر نصفه t₁/₂ = 8,0 jours. عند لحظة الحقن t = 0، يكون نشاط الجرعة المحقونة a₀ = 4,0 × 10⁸ Bq. نعطي: 1 jour = 86 400 s و ln(2) ≈ 0,693.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 0.75,
        prompt: {
          fr: 'Écrire l’équation de désintégration β⁻ de l’iode 131 en identifiant le noyau fils ᴬ_Z Xe (Xénon) à l’aide des lois de Soddy.',
          ar: 'اكتب معادلة التفتت الإشعاعي β⁻ لليود 131 محدداً النواة المتولدة ᴬ_Z Xe باستعمال قانوني صودي.',
        },
        hint: {
          fr: 'Une particule β⁻ est un électron ⁰₋₁e : appliquer la conservation du nombre de nucléons A et du nombre de charge Z.',
          ar: 'الدقيقة β⁻ هي إلكترون ⁰₋₁e : طبق انحفاظ عدد النويات A وانحفاظ عدد الشحنة Z.',
        },
        formula: '{}^{131}_{53}\\text{I} \\rightarrow {}^{131}_{54}\\text{Xe} + {}^{0}_{-1}\\text{e}',
        solution: {
          fr: 'D’après les lois de conservation de Soddy : A + 0 = 131 ⇒ A = 131 ; Z − 1 = 53 ⇒ Z = 54. L’équation de désintégration est : ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e.',
          ar: 'حسب قانوني صودي للانحفاظ: A + 0 = 131 أي A = 131، و Z − 1 = 53 أي Z = 54. معادلة التفتت هي: ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 0.75,
        prompt: {
          fr: 'Calculer la constante radioactive λ de l’iode 131 en s⁻¹.',
          ar: 'احسب ثابتة النشاط الإشعاعي λ لليود 131 بوحدة s⁻¹.',
        },
        hint: {
          fr: 'Convertir t₁/₂ = 8,0 jours en secondes avant de calculer λ = ln(2) / t₁/₂.',
          ar: 'حوّل عمر النصف t₁/₂ = 8,0 jours إلى الثواني قبل حساب λ = ln(2) / t₁/₂.',
        },
        formula: '\\lambda = \\frac{\\ln(2)}{t_{1/2}} = \\frac{0{,}693}{8{,}0 \\times 86400} \\approx 1{,}00 \\times 10^{-6}\\ \\text{s}^{-1}',
        solution: {
          fr: 'On a t₁/₂ = 8,0 × 86 400 = 6,912 × 10⁵ s. Donc λ = ln(2) / t₁/₂ = 0,693 / (6,912 × 10⁵) ≈ 1,00 × 10⁻⁶ s⁻¹.',
          ar: 'لدينا t₁/₂ = 8,0 × 86 400 = 6,912 × 10⁵ s، إذن: λ = ln(2) / t₁/₂ = 0,693 / (6,912 × 10⁵) ≈ 1,00 × 10⁻⁶ s⁻¹.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 0.75,
        prompt: {
          fr: 'En déduire le nombre initial N₀ de noyaux d’iode 131 injectés au patient à t = 0.',
          ar: 'استنتج عدد النوى البدئي N₀ لليود 131 المحقونة للمريض عند اللحظة t = 0.',
        },
        hint: {
          fr: 'Utiliser la relation entre activité initiale et nombre de noyaux : a₀ = λ · N₀.',
          ar: 'استعمل العلاقة بين النشاط البدئي وعدد النوى: a₀ = λ · N₀.',
        },
        formula: 'N_0 = \\frac{a_0}{\\lambda} = \\frac{4{,}0 \\times 10^{8}}{1{,}00 \\times 10^{-6}} = 4{,}0 \\times 10^{14}\\ \\text{noyaux}',
        solution: {
          fr: 'Comme a₀ = λ · N₀ (avec a₀ en Bq = s⁻¹ et λ en s⁻¹), on trouve N₀ = a₀ / λ = (4,0 × 10⁸) / (1,00 × 10⁻⁶) = 4,0 × 10¹⁴ noyaux.',
          ar: 'بما أن a₀ = λ · N₀ (حيث a₀ بوحدة Bq و λ بوحدة s⁻¹)، نحصل على N₀ = a₀ / λ = 4,0 × 10¹⁴ نواة.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 0.75,
        prompt: {
          fr: 'Déterminer la durée t₁ (en jours) au bout de laquelle l’activité de l’échantillon ne représente plus que 25 % de sa valeur initiale a₀.',
          ar: 'حدد المدة الزمنية t₁ (بالأيام) التي يصبح بعدها نشاط العينة مساوياً لـ 25% فقط من قيمته البدئية a₀.',
        },
        hint: {
          fr: 'Résoudre a(t₁) = a₀ · e^(−λt₁) = a₀ / 4 ou remarquer que 1/4 = (1/2)².',
          ar: 'حل المعادلة a(t₁) = a₀ · e^(−λt₁) = a₀ / 4 أو لاحظ أن 1/4 = (1/2)².',
        },
        formula: 't_1 = \\frac{t_{1/2}}{\\ln(2)} \\cdot \\ln(4) = 2 \\cdot t_{1/2} = 16\\ \\text{jours}',
        solution: {
          fr: 'a(t₁) / a₀ = 0,25 = 1/4 = e^(−λt₁) ⇒ λ·t₁ = ln(4) = 2·ln(2). Or λ = ln(2)/t₁/₂, donc t₁ = 2 · t₁/₂ = 2 × 8,0 = 16 jours.',
          ar: 'لدينا a(t₁) / a₀ = 0,25 = 1/4 = e^(−λt₁)، ومنه λ·t₁ = ln(4) = 2·ln(2). وبما أن λ = ln(2)/t₁/₂ فإن t₁ = 2 · t₁/₂ = 16 يوماً.',
        },
      },
    ],
  },

  // =========================================================================
  // 4. NUCLÉAIRE — Fission de l'Uranium 235 (2022 Normale)
  // =========================================================================
  {
    id: 'bac-2022-norm-nucleaire-fission',
    year: 2022,
    session: 'normale',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Nucléaire',
    points: 3.5,
    durationMin: 30,
    linkedLabId: 'nuclear-mass-energy',
    linkedLabPreset: { reaction: 0, nEvents: 1 },
    title: {
      fr: 'Bilan massique et énergétique de la fission de l’uranium 235',
      ar: 'الحصيلة الكتلية والطاقية لانشطار الأورانيوم 235',
    },
    context: {
      fr: 'Dans le cœur d’un réacteur nucléaire, un neutron thermique provoque la fission d’un noyau d’uranium 235 selon l’équation : ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + x ¹₀n. Données : m(²³⁵U) = 234,9935 u ; m(¹⁴¹Ba) = 140,8835 u ; m(⁹²Kr) = 91,9064 u ; m(n) = 1,0087 u ; 1 u = 931,5 MeV/c² ; 1 MeV = 1,60 × 10⁻¹³ J ; N_A = 6,02 × 10²³ mol⁻¹ ; M(²³⁵U) = 235 g/mol.',
      ar: 'داخل قلب مفاعل نووي، يُحدث نيوترون بطيء انشطار نواة الأورانيوم 235 وفق المعادلة: ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + x ¹₀n. المعطيات: m(²³⁵U) = 234,9935 u و m(¹⁴¹Ba) = 140,8835 u و m(⁹²Kr) = 91,9064 u و m(n) = 1,0087 u و 1 u = 931,5 MeV/c² و 1 MeV = 1,60 × 10⁻¹³ J و N_A = 6,02 × 10²³ mol⁻¹ و M(²³⁵U) = 235 g/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 0.75,
        prompt: {
          fr: 'Déterminer le nombre x de neutrons émis lors de cette fission et préciser le rôle de ces neutrons.',
          ar: 'حدد عدد النيوترونات x المنبعثة خلال هذا الانشطار وأبرز دورها في المفاعل النووي.',
        },
        hint: {
          fr: 'Appliquer la loi de conservation du nombre de masse A entre réactifs et produits.',
          ar: 'طبق قانون انحفاظ عدد الكتلة A بين المتفاعلات والنواتج.',
        },
        formula: '235 + 1 = 141 + 92 + x \\implies x = 3',
        solution: {
          fr: 'Conservation de A : 235 + 1 = 141 + 92 + x ⇒ x = 236 − 233 = 3 neutrons (et Z : 92 + 0 = 56 + 36). Ces 3 neutrons peuvent à leur tour provoquer d’autres fissions et entretenir une réaction en chaîne.',
          ar: 'انحفاظ عدد الكتلة A يعطي: 235 + 1 = 141 + 92 + x ومنه x = 3 نيوترونات (مع تحقق انحفاظ الشحنة 92 = 56 + 36). تُمكّن هذه النيوترونات من إحداث انشطارات جديدة وإدامة التفاعل المتسلسل.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.0,
        prompt: {
          fr: 'Calculer la variation de masse Δm (en u) de cette réaction nucléaire.',
          ar: 'احسب تغير الكتلة Δm (بوحدة u) لهذا التفاعل النووي.',
        },
        hint: {
          fr: 'Δm = m(produits) − m(réactifs) ; simplifier un neutron de chaque côté.',
          ar: 'Δm = m(النواتج) − m(المتفاعلات)؛ يمكن اختزال نيوترون واحد من الطرفين.',
        },
        formula: '\\Delta m = m(\\text{Ba}) + m(\\text{Kr}) + 2\\,m(\\text{n}) - m(\\text{U}) = -0{,}1862\\ \\text{u}',
        solution: {
          fr: 'Δm = 140,8835 + 91,9064 + 2 × 1,0087 − 234,9935 = 234,8073 − 234,9935 = −0,1862 u. Le signe négatif traduit une perte de masse convertie en énergie.',
          ar: 'Δm = 140,8835 + 91,9064 + 2 × 1,0087 − 234,9935 = −0,1862 u. الإشارة السالبة تدل على نقص كتلي يتحول إلى طاقة محررة.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 0.75,
        prompt: {
          fr: 'Calculer l’énergie libérée E_lib par la fission d’un seul noyau d’uranium 235 en MeV puis en joules (J).',
          ar: 'احسب الطاقة المحررة E_lib عند انشطار نواة واحدة من الأورانيوم 235 بوحدة MeV ثم بوحدة الجول (J).',
        },
        hint: {
          fr: 'Utiliser la relation d’Einstein E_lib = |Δm| · c² avec 1 u·c² = 931,5 MeV.',
          ar: 'استعمل علاقة أينشتاين E_lib = |Δm| · c² علماً أن 1 u·c² = 931,5 MeV.',
        },
        formula: 'E_{\\text{lib}} = |\\Delta m| \\cdot c^2 = 0{,}1862 \\times 931{,}5 \\approx 173{,}4\\ \\text{MeV} = 2{,}77 \\times 10^{-11}\\ \\text{J}',
        solution: {
          fr: 'E_lib = |Δm| · c² = 0,1862 × 931,5 ≈ 173,4 MeV. En joules : E_lib = 173,4 × 1,60 × 10⁻¹³ ≈ 2,77 × 10⁻¹¹ J.',
          ar: 'E_lib = |Δm| · c² = 0,1862 × 931,5 ≈ 173,4 MeV. وبوحدة الجول: E_lib = 173,4 × 1,60 × 10⁻¹³ ≈ 2,77 × 10⁻¹¹ J.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'En déduire l’énergie totale E_tot (en GJ) libérée par la fission complète d’une masse m = 1,0 g d’uranium 235.',
          ar: 'استنتج الطاقة الكلية E_tot (بوحدة GJ) المحررة عند الانشطار الكلي لكتلة m = 1,0 g من الأورانيوم 235.',
        },
        hint: {
          fr: 'Déterminer d’abord le nombre de noyaux N = (m / M) · N_A contenus dans 1,0 g d’uranium 235.',
          ar: 'احسب أولاً عدد النوى N = (m / M) · N_A الموجودة في 1,0 g من الأورانيوم 235.',
        },
        formula: 'E_{\\text{tot}} = \\frac{m}{M} \\cdot N_A \\cdot E_{\\text{lib}} \\approx 7{,}10 \\times 10^{10}\\ \\text{J} = 71{,}0\\ \\text{GJ}',
        solution: {
          fr: 'Le nombre de noyaux dans 1,0 g vaut N = (1,0 / 235) × 6,02 × 10²³ ≈ 2,56 × 10²¹ noyaux. L’énergie libérée est donc E_tot = N · E_lib = 2,56 × 10²¹ × 2,77 × 10⁻¹¹ ≈ 7,10 × 10¹⁰ J = 71,0 GJ.',
          ar: 'عدد النوى في 1,0 g هو N = (1,0 / 235) × 6,02 × 10²³ ≈ 2,56 × 10²¹ نواة. وبالتالي فإن الطاقة الكلية المحررة هي E_tot = N · E_lib ≈ 7,10 × 10¹⁰ J = 71,0 GJ.',
        },
      },
    ],
  },

  // =========================================================================
  // 5. ÉLECTRICITÉ — Dipôle RC : Charge d'un condensateur (2025 Normale)
  // =========================================================================
  {
    id: 'bac-2025-norm-elec-rc',
    year: 2025,
    session: 'normale',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Électricité',
    points: 5.0,
    durationMin: 40,
    linkedLabId: 'dipole-rc',
    linkedLabPreset: { E: 12, R: 2000, C: 100, mode: 1 },
    title: {
      fr: 'Réponse d’un dipôle RC à un échelon de tension montant',
      ar: 'استجابة ثنائي القطب RC لرتبة توتر صاعدة',
    },
    context: {
      fr: 'On réalise un circuit série comportant un générateur idéal de tension de f.é.m. E = 12 V, un conducteur ohmique de résistance R = 2,0 kΩ, un condensateur initialement déchargé de capacité C = 100 µF et un interrupteur K. À l’instant t = 0, on ferme l’interrupteur K.',
      ar: 'ننجز دارة كهربائية متوالية تضم مولداً مثالياً للتوتر قوته الكهرمحركة E = 12 V، وموصلاً أومياً مقاومته R = 2,0 kΩ، ومكثفاً فارغاً بدئياً سعته C = 100 µF، وقاطع تيار K. عند اللحظة t = 0 نغلق القاطع K.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.25,
        prompt: {
          fr: 'Établir l’équation différentielle vérifiée par la tension u_C(t) aux bornes du condensateur.',
          ar: 'أثبت المعادلة التفاضلية التي يحققها التوتر u_C(t) بين مربطي المكثف.',
        },
        hint: {
          fr: 'Appliquer la loi d’additivité des tensions u_R + u_C = E avec u_R = R·i et i = C·(du_C/dt).',
          ar: 'طبق قانون إضافية التوترات u_R + u_C = E مع u_R = R·i و i = C·(du_C/dt).',
        },
        formula: 'R \\cdot C \\cdot \\frac{du_C}{dt} + u_C = E',
        solution: {
          fr: 'D’après la loi d’additivité des tensions : u_R(t) + u_C(t) = E. Or u_R = R·i et i = dq/dt = C·(du_C/dt). On obtient l’équation différentielle du 1er ordre : R·C·(du_C/dt) + u_C = E.',
          ar: 'حسب قانون إضافية التوترات: u_R(t) + u_C(t) = E. وبما أن u_R = R·i و i = C·(du_C/dt)، نحصل على المعادلة التفاضلية: R·C·(du_C/dt) + u_C = E.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.25,
        prompt: {
          fr: 'Vérifier par analyse dimensionnelle que τ = R · C est homogène à un temps, puis calculer sa valeur numérique en ms.',
          ar: 'تحقق بواسطة معادلة الأبعاد أن τ = R · C لها بعد زمني، ثم احسب قيمتها العددية بوحدة ms.',
        },
        hint: {
          fr: 'Exprimer [R] = [U]/[I] et [C] = [I]·[T]/[U], puis convertir C = 100 µF = 1,0 × 10⁻⁴ F.',
          ar: 'عبّر عن [R] = [U]/[I] و [C] = [I]·[T]/[U]، ثم حوّل C = 100 µF = 1,0 × 10⁻⁴ F.',
        },
        formula: '\\tau = R \\cdot C = 2000 \\times 100 \\times 10^{-6} = 0{,}20\\ \\text{s} = 200\\ \\text{ms}',
        solution: {
          fr: '[τ] = [R]·[C] = ([U]/[I]) · ([I]·[T]/[U]) = [T], donc τ s’exprime en secondes (s). Application numérique : τ = 2000 × 100 × 10⁻⁶ = 0,20 s = 200 ms.',
          ar: '[τ] = [R]·[C] = ([U]/[I]) · ([I]·[T]/[U]) = [T]، إذن τ لها بعد زمني (s). التطبيق العددي: τ = 2000 × 100 × 10⁻⁶ = 0,20 s = 200 ms.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.25,
        prompt: {
          fr: 'La solution est u_C(t) = E·(1 − e^(−t/τ)). Calculer la tension u_C(τ) ainsi que l’intensité initiale I₀ du courant à t = 0.',
          ar: 'حل المعادلة هو u_C(t) = E·(1 − e^(−t/τ)). احسب التوتر u_C(τ) وكذا الشدة البدئية للتيار I₀ عند t = 0.',
        },
        hint: {
          fr: 'À t = τ, 1 − e⁻¹ ≈ 0,632 ; à t = 0, u_C(0) = 0 donc I₀ = E / R.',
          ar: 'عند t = τ لدينا 1 − e⁻¹ ≈ 0,632؛ وعند t = 0 يكون u_C(0) = 0 أي I₀ = E / R.',
        },
        formula: 'u_C(\\tau) = E(1 - e^{-1}) \\approx 7{,}58\\ \\text{V} \\quad ; \\quad I_0 = \\frac{E}{R} = 6{,}0\\ \\text{mA}',
        solution: {
          fr: 'À t = τ : u_C(τ) = 12 × (1 − e⁻¹) ≈ 12 × 0,632 = 7,58 V (63,2 % de E). À t = 0 : i(0) = C·(du_C/dt)₀ = E / R = 12 / 2000 = 6,0 × 10⁻³ A = 6,0 mA.',
          ar: 'عند t = τ: u_C(τ) = 12 × (1 − e⁻¹) ≈ 7,58 V (أي 63,2% من E). وعند t = 0: I₀ = E / R = 12 / 2000 = 6,0 mA.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.25,
        prompt: {
          fr: 'Calculer l’énergie électrique maximale E_e,max emmagasinée par le condensateur en régime permanent (t ≥ 5τ).',
          ar: 'احسب الطاقة الكهربائية القصوى E_e,max المخزونة في المكثف في النظام الدائم (t ≥ 5τ).',
        },
        hint: {
          fr: 'En régime permanent, u_C = E et E_e = (1/2) · C · u_C².',
          ar: 'في النظام الدائم يكون u_C = E و E_e = (1/2) · C · u_C².',
        },
        formula: 'E_{e,\\max} = \\frac{1}{2} \\cdot C \\cdot E^2 = \\frac{1}{2} \\times 100 \\times 10^{-6} \\times 12^2 = 7{,}20\\ \\text{mJ}',
        solution: {
          fr: 'En régime permanent, la tension aux bornes du condensateur atteint E = 12 V. L’énergie emmagasinée vaut : E_e,max = 0,5 × 100 × 10⁻⁶ × 144 = 7,20 × 10⁻³ J = 7,20 mJ.',
          ar: 'في النظام الدائم يبلغ التوتر بين مربطي المكثف E = 12 V، فتكون الطاقة المخزونة: E_e,max = 0,5 × 100 × 10⁻⁶ × 144 = 7,20 × 10⁻³ J = 7,20 mJ.',
        },
      },
    ],
  },

  // =========================================================================
  // 6. ÉLECTRICITÉ — Dipôle RL : Établissement du courant (2023 Normale)
  // =========================================================================
  {
    id: 'bac-2023-norm-elec-rl',
    year: 2023,
    session: 'normale',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Électricité',
    points: 5.0,
    durationMin: 40,
    linkedLabId: 'dipole-rl',
    linkedLabPreset: { E: 12, R: 110, r: 10, L: 0.6 },
    title: {
      fr: 'Détermination de l’inductance L et de la résistance interne r d’une bobine',
      ar: 'تحديد معامل التحريض L والمقاومة الداخلية r لوشيعة',
    },
    context: {
      fr: 'On associe en série un générateur idéal de f.é.m. E = 12 V, un conducteur ohmique de résistance R = 110 Ω, une bobine d’inductance L et de résistance interne r, et un interrupteur K. À t = 0, on ferme K. L’enregistrement de i(t) montre que l’intensité tend vers I₀ = 100 mA en régime permanent et que la tangente à l’origine coupe l’asymptote horizontale à τ = 5,0 ms.',
      ar: 'نركب على التوالي مولداً مثالياً قوته الكهرمحركة E = 12 V، وموصلاً أومياً مقاومته R = 110 Ω، ووشيعة معامل تحريضها L ومقاومتها الداخلية r، وقاطع تيار K. نغلق K عند t = 0. يبين منحنى i(t) أن الشدة تؤول إلى I₀ = 100 mA في النظام الدائم، وأن المماس عند الأصل يقطع المقارب الأفقي عند τ = 5,0 ms.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.25,
        prompt: {
          fr: 'Établir l’équation différentielle régissant l’évolution de l’intensité i(t) dans le circuit.',
          ar: 'أثبت المعادلة التفاضلية التي تحققها شدة التيار i(t) في الدارة.',
        },
        hint: {
          fr: 'Écrire la loi d’additivité u_b + u_R = E avec u_b = L·(di/dt) + r·i.',
          ar: 'اكتب قانون إضافية التوترات u_b + u_R = E مع u_b = L·(di/dt) + r·i.',
        },
        formula: 'L \\cdot \\frac{di}{dt} + (R + r) \\cdot i = E',
        solution: {
          fr: 'D’après la loi d’additivité des tensions : u_b + u_R = E ⇒ L·(di/dt) + r·i + R·i = E, soit L·(di/dt) + (R + r)·i = E.',
          ar: 'حسب قانون إضافية التوترات: u_b + u_R = E، أي L·(di/dt) + r·i + R·i = E، ومنه L·(di/dt) + (R + r)·i = E.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.25,
        prompt: {
          fr: 'En exploitant le régime permanent (I₀ = 100 mA), calculer la résistance interne r de la bobine.',
          ar: 'باستغلال النظام الدائم (I₀ = 100 mA)، احسب المقاومة الداخلية r للوشيعة.',
        },
        hint: {
          fr: 'En régime permanent, i = I₀ = Cte donc di/dt = 0 et (R + r)·I₀ = E.',
          ar: 'في النظام الدائم i = I₀ ثابتة، إذن di/dt = 0 و (R + r)·I₀ = E.',
        },
        formula: 'r = \\frac{E}{I_0} - R = \\frac{12}{0{,}100} - 110 = 10\\ \\Omega',
        solution: {
          fr: 'En régime permanent, di/dt = 0 donc I₀ = E / (R + r), d’où R + r = E / I₀ = 12 / 0,100 = 120 Ω et r = 120 − 110 = 10 Ω.',
          ar: 'في النظام الدائم ينعدم المشتق di/dt = 0، فنحصل على R + r = E / I₀ = 12 / 0,100 = 120 Ω، وبالتالي r = 120 − 110 = 10 Ω.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.25,
        prompt: {
          fr: 'Déduire l’inductance L de la bobine à partir de la constante de temps τ = 5,0 ms.',
          ar: 'استنتج معامل التحريض L للوشيعة انطلاقاً من ثابتة الزمن τ = 5,0 ms.',
        },
        hint: {
          fr: 'Rappeler τ = L / (R + r) et convertir τ en secondes.',
          ar: 'تذكر أن τ = L / (R + r) وحوّل τ إلى الثواني.',
        },
        formula: 'L = \\tau \\cdot (R + r) = 5{,}0 \\times 10^{-3} \\times 120 = 0{,}60\\ \\text{H}',
        solution: {
          fr: 'Comme τ = L / (R + r), on obtient L = τ · (R + r) = 5,0 × 10⁻³ × 120 = 0,60 H.',
          ar: 'بما أن τ = L / (R + r)، نجد L = τ · (R + r) = 5,0 × 10⁻³ × 120 = 0,60 H.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.25,
        prompt: {
          fr: 'Calculer l’énergie magnétique E_m emmagasinée dans la bobine en régime permanent.',
          ar: 'احسب الطاقة المغناطيسية E_m المخزونة في الوشيعة في النظام الدائم.',
        },
        hint: {
          fr: 'Utiliser E_m = (1/2) · L · I₀² avec I₀ en ampères.',
          ar: 'استعمل العلاقة E_m = (1/2) · L · I₀² مع التعبير عن I₀ بالأمبير.',
        },
        formula: 'E_m = \\frac{1}{2} \\cdot L \\cdot I_0^2 = \\frac{1}{2} \\times 0{,}60 \\times (0{,}100)^2 = 3{,}0\\ \\text{mJ}',
        solution: {
          fr: 'En régime permanent, E_m = 0,5 × 0,60 × (0,100)² = 3,0 × 10⁻³ J = 3,0 mJ.',
          ar: 'في النظام الدائم تساوي الطاقة المغناطيسية المخزونة: E_m = 0,5 × 0,60 × (0,100)² = 3,0 × 10⁻³ J = 3,0 mJ.',
        },
      },
    ],
  },

  // =========================================================================
  // 7. ÉLECTRICITÉ — Oscillations libres RLC série (2022 Rattrapage)
  // =========================================================================
  {
    id: 'bac-2022-ratt-elec-rlc',
    year: 2022,
    session: 'rattrapage',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Électricité',
    points: 5.0,
    durationMin: 45,
    linkedLabId: 'circuit-rlc',
    linkedLabPreset: { E: 10, Rt: 30, L: 0.4, C: 40 },
    title: {
      fr: 'Oscillations libres amorties dans un circuit RLC série',
      ar: 'التذبذبات الحرة المخمدة في دارة RLC متوالية',
    },
    context: {
      fr: 'Un condensateur de capacité C = 40 µF, préalablement chargé sous une tension E = 10 V, est déchargé à t = 0 dans une bobine d’inductance L = 0,40 H en série avec un conducteur ohmique. La résistance totale du circuit vaut R_t = 30 Ω. On donne π ≈ 3,14.',
      ar: 'نفرغ عند اللحظة t = 0 مكثفاً سعته C = 40 µF، مشحوناً مسبقاً تحت توتر E = 10 V، في وشيعة معامل تحريضها L = 0,40 H مركبة على التوالي مع موصل أومي. تبلغ المقاومة الكلية للدارة R_t = 30 Ω. نعطي π ≈ 3,14.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.25,
        prompt: {
          fr: 'Établir l’équation différentielle vérifiée par la tension u_C(t) aux bornes du condensateur.',
          ar: 'أثبت المعادلة التفاضلية التي يحققها التوتر u_C(t) بين مربطي المكثف.',
        },
        hint: {
          fr: 'Utiliser u_L + u_R + u_C = 0 avec i = C·(du_C/dt) et di/dt = C·(d²u_C/dt²).',
          ar: 'طبق قانون إضافية التوترات u_L + u_R + u_C = 0 مع i = C·(du_C/dt).',
        },
        formula: 'L \\cdot C \\cdot \\frac{d^2 u_C}{dt^2} + R_t \\cdot C \\cdot \\frac{du_C}{dt} + u_C = 0',
        solution: {
          fr: 'La loi d’additivité donne L·(di/dt) + R_t·i + u_C = 0. En remplaçant i = C·(du_C/dt), on obtient : L·C·(d²u_C/dt²) + R_t·C·(du_C/dt) + u_C = 0.',
          ar: 'يعطي قانون إضافية التوترات L·(di/dt) + R_t·i + u_C = 0. وبتعويض i = C·(du_C/dt) نحصل على: L·C·(d²u_C/dt²) + R_t·C·(du_C/dt) + u_C = 0.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.25,
        prompt: {
          fr: 'Calculer la période propre T₀ (en ms) de l’oscillateur LC idéal associé.',
          ar: 'احسب الدور الخاص T₀ (بوحدة ms) للمتذبذب LC المثالي الموافق.',
        },
        hint: {
          fr: 'Appliquer la formule de Thomson T₀ = 2π·√(L·C) avec C en farads.',
          ar: 'طبق صيغة طومسون T₀ = 2π·√(L·C) مع تحويل C إلى الفاراد.',
        },
        formula: 'T_0 = 2\\pi \\sqrt{L \\cdot C} = 2\\pi \\sqrt{0{,}40 \\times 40 \\times 10^{-6}} \\approx 25{,}1\\ \\text{ms}',
        solution: {
          fr: 'L·C = 0,40 × 4,0 × 10⁻⁵ = 1,6 × 10⁻⁵ s², d’où √(L·C) = 4,0 × 10⁻³ s et T₀ = 2π × 4,0 × 10⁻³ ≈ 2,51 × 10⁻² s = 25,1 ms.',
          ar: 'لدينا L·C = 1,6 × 10⁻⁵ s²، ومنه √(L·C) = 4,0 × 10⁻³ s و T₀ = 2π × 4,0 × 10⁻³ ≈ 25,1 ms.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.25,
        prompt: {
          fr: 'Calculer la résistance critique R_c = 2√(L/C) et en déduire le régime des oscillations pour R_t = 30 Ω.',
          ar: 'احسب المقاومة الحرجة R_c = 2√(L/C) واستنتج نظام التذبذبات من أجل R_t = 30 Ω.',
        },
        hint: {
          fr: 'Comparer R_t à R_c : pseudopériodique si R_t < R_c, critique si R_t = R_c, apériodique si R_t > R_c.',
          ar: 'قارن R_t بـ R_c: شبه دوري إذا كان R_t < R_c، حرج إذا كان R_t = R_c، ولادوري إذا كان R_t > R_c.',
        },
        formula: 'R_c = 2 \\sqrt{\\frac{L}{C}} = 2 \\sqrt{\\frac{0{,}40}{40 \\times 10^{-6}}} = 200\\ \\Omega',
        solution: {
          fr: 'L / C = 0,40 / (4,0 × 10⁻⁵) = 10⁴ Ω², donc R_c = 2 × 100 = 200 Ω. Puisque R_t = 30 Ω < R_c, le circuit est le siège d’oscillations libres amorties en régime pseudopériodique.',
          ar: 'لدينا L / C = 10⁴ Ω²، إذن R_c = 2 × 100 = 200 Ω. وبما أن R_t = 30 Ω < R_c، فإن النظام شبه دوري (تذبذبات حرة مخمدة).',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.25,
        prompt: {
          fr: 'À l’instant t₁ d’un maximum de tension, on relève u_C(t₁) = 6,0 V (avec i(t₁) = 0). Calculer l’énergie dissipée par effet Joule entre t = 0 et t₁.',
          ar: 'عند لحظة t₁ توافق قيمة قصوى للتوتر، نقيس u_C(t₁) = 6,0 V (حيث i(t₁) = 0). احسب الطاقة المبددة بمفعول جول بين t = 0 و t₁.',
        },
        hint: {
          fr: 'Lorsque i = 0, l’énergie totale est purement électrique : E_J = E_T(0) − E_T(t₁).',
          ar: 'عندما يكون i = 0 تكون الطاقة الكلية كهربائية محضة: E_J = E_T(0) − E_T(t₁).',
        },
        formula: 'E_J = \\frac{1}{2} \\cdot C \\cdot \\left(E^2 - u_C(t_1)^2\\right) = 1{,}28\\ \\text{mJ}',
        solution: {
          fr: 'À t = 0 et t = t₁, i = 0 donc E_m = 0. L’énergie dissipée par effet Joule vaut : E_J = 0,5 × 40 × 10⁻⁶ × (10² − 6,0²) = 2,0 × 10⁻⁵ × 64 = 1,28 × 10⁻³ J = 1,28 mJ.',
          ar: 'عند t = 0 و t = t₁ يكون i = 0، فتكون الطاقة المبددة بمفعول جول: E_J = 0,5 × 40 × 10⁻⁶ × (10² − 6,0²) = 1,28 × 10⁻³ J = 1,28 mJ.',
        },
      },
    ],
  },

  // =========================================================================
  // 8. ÉLECTRICITÉ — Modulation d'amplitude AM (2021 Normale — PC & SM)
  // =========================================================================
  {
    id: 'bac-2021-norm-elec-am',
    year: 2021,
    session: 'normale',
    streams: ['PC', 'SM'],
    domain: 'Électricité',
    points: 4.5,
    durationMin: 35,
    linkedLabId: 'amplitude-modulation',
    linkedLabPreset: { m: 0.5, ratio: 16 },
    title: {
      fr: 'Modulation et démodulation d’amplitude d’une onde radio (AM)',
      ar: 'تضمين الوسع وإزالة التضمين لموجة راديوية (AM)',
    },
    context: {
      fr: 'Pour transmettre un signal sinusoïdal basse fréquence de fréquence f_s = 500 Hz et d’amplitude S_m = 1,5 V, on réalise une modulation d’amplitude avec une porteuse de fréquence f_p = 8,0 kHz. L’oscillogramme de la tension modulée u_s(t) = A·[1 + m·cos(2πf_s·t)]·cos(2πf_p·t) indique une amplitude maximale U_max = 3,0 V et une amplitude minimale U_min = 1,0 V.',
      ar: 'لإرسال إشارة جيبية منخفضة التردد ترددها f_s = 500 Hz ووسعها S_m = 1,5 V، ننجز تضمين الوسع بموجة حاملة ترددها f_p = 8,0 kHz. يبين الرسم التذبذبي للتوتر المضمن u_s(t) وسعاً أقصى U_max = 3,0 V ووسعاً أدنى U_min = 1,0 V.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'Calculer le taux de modulation m à partir de U_max et U_min.',
          ar: 'احسب نسبة التضمين m انطلاقاً من U_max و U_min.',
        },
        hint: {
          fr: 'Utiliser la relation graphique m = (U_max − U_min) / (U_max + U_min).',
          ar: 'استعمل العلاقة المبيانية m = (U_max − U_min) / (U_max + U_min).',
        },
        formula: 'm = \\frac{U_{\\max} - U_{\\min}}{U_{\\max} + U_{\\min}} = \\frac{3{,}0 - 1{,}0}{3{,}0 + 1{,}0} = 0{,}50',
        solution: {
          fr: 'Le taux de modulation vaut m = (3,0 − 1,0) / (3,0 + 1,0) = 2,0 / 4,0 = 0,50 (sans unité).',
          ar: 'نسبة التضمين هي m = (3,0 − 1,0) / (3,0 + 1,0) = 0,50 (مقدار بدون وحدة).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.0,
        prompt: {
          fr: 'Justifier que la modulation réalisée est de bonne qualité en vérifiant les deux conditions nécessaires.',
          ar: 'علل لماذا يعتبر التضمين المنجز ذا جودة جيدة بالتحقق من الشرطين اللازمين.',
        },
        hint: {
          fr: 'Vérifier les conditions sur m (< 1) et sur le rapport f_p / f_s (≥ 10).',
          ar: 'تحقق من الشرط على m (< 1) والشرط على النسبة f_p / f_s (≥ 10).',
        },
        formula: 'm = 0{,}50 < 1 \\quad ; \\quad \\frac{f_p}{f_s} = \\frac{8000}{500} = 16 > 10',
        solution: {
          fr: 'Les deux conditions d’une bonne modulation sont satisfaites : m = 0,50 < 1 (absence de surmodulation) et f_p / f_s = 8000 / 500 = 16 > 10 (porteuse beaucoup plus rapide que le signal modulant).',
          ar: 'الشرطان محققان معاً: m = 0,50 < 1 (غياب التضمين المفرط) و f_p / f_s = 16 > 10 (تردد الحاملة أكبر بكثير من تردد الإشارة المضمنة).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.25,
        prompt: {
          fr: 'Calculer la tension continue de décalage U₀ ajoutée au signal modulant sachant que S_m = 1,5 V.',
          ar: 'احسب توتر الإزاحة المستمر U₀ المضاف إلى الإشارة المضمنة علماً أن S_m = 1,5 V.',
        },
        hint: {
          fr: 'Par définition, le taux de modulation est m = S_m / U₀.',
          ar: 'بحسب التعريف، نسبة التضمين هي m = S_m / U₀.',
        },
        formula: 'U_0 = \\frac{S_m}{m} = \\frac{1{,}5}{0{,}50} = 3{,}0\\ \\text{V}',
        solution: {
          fr: 'D’après la définition m = S_m / U₀, on déduit U₀ = S_m / m = 1,5 / 0,50 = 3,0 V.',
          ar: 'من العلاقة m = S_m / U₀ نستنتج U₀ = S_m / m = 1,5 / 0,50 = 3,0 V.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.25,
        prompt: {
          fr: 'Pour la détection d’enveloppe, on utilise un dipôle RC parallèle avec C_d = 10 nF et R_d = 100 kΩ. Vérifier que la constante de temps τ_d convient à une bonne démodulation.',
          ar: 'لكشف الغلاف، نستعمل ثنائي قطب RC على التوازي حيث C_d = 10 nF و R_d = 100 kΩ. تحقق أن ثابتة الزمن τ_d مناسبة لإزالة تضمين جيدة.',
        },
        hint: {
          fr: 'Comparer τ_d = R_d · C_d aux périodes T_p = 1/f_p et T_s = 1/f_s : on doit avoir T_p ≪ τ_d < T_s.',
          ar: 'قارن τ_d = R_d · C_d بالدورين T_p = 1/f_p و T_s = 1/f_s: يجب أن يتحقق T_p ≪ τ_d < T_s.',
        },
        formula: 'T_p = 0{,}125\\ \\text{ms} \\ll \\tau_d = 1{,}0\\ \\text{ms} < T_s = 2{,}0\\ \\text{ms}',
        solution: {
          fr: 'On calcule T_p = 1 / 8000 = 0,125 ms, T_s = 1 / 500 = 2,0 ms et τ_d = R_d · C_d = 10⁵ × 10 × 10⁻⁹ = 1,0 ms. Comme T_p ≪ τ_d < T_s, le filtre RC assure une détection d’enveloppe de bonne qualité.',
          ar: 'نحسب T_p = 0,125 ms و T_s = 2,0 ms و τ_d = 10⁵ × 10⁻⁸ = 1,0 ms. بما أن T_p ≪ τ_d < T_s فإن كاشف الغلاف يضمن إزالة تضمين جيدة.',
        },
      },
    ],
  },

  // =========================================================================
  // 9. MÉCANIQUE — Mouvement d'un projectile (2024 Normale)
  // =========================================================================
  {
    id: 'bac-2024-norm-meca-projectile',
    year: 2024,
    session: 'normale',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Mécanique',
    points: 5.0,
    durationMin: 40,
    linkedLabId: 'projectile',
    linkedLabPreset: { v0: 20, alpha: 45, h0: 0, g: 9.81 },
    title: {
      fr: 'Mouvement d’un projectile dans le champ de pesanteur uniforme',
      ar: 'حركة قذيفة في مجال الثقالة المنتظم',
    },
    context: {
      fr: 'Lors d’un tir depuis le sol horizontal (point O, h₀ = 0), un ballon de masse m est lancé à t = 0 avec une vitesse initiale v₀ = 20 m/s faisant un angle α = 45° avec l’horizontale. On néglige toute action de l’air et on étudie le mouvement dans le repère (O, i, j) avec g = 9,81 m/s².',
      ar: 'خلال تسديدة من سطح أرض أفقي (النقطة O، حيث h₀ = 0)، تُقذف كرة كتلتها m عند t = 0 بسرعة بدئية v₀ = 20 m/s تكوّن زاوية α = 45° مع الأفق. نهمل جميع تأثيرات الهواء وندرس الحركة في المعلم (O, i, j) علماً أن g = 9,81 m/s².',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.25,
        prompt: {
          fr: 'En appliquant la deuxième loi de Newton, établir les équations horaires x(t) et y(t) du centre d’inertie G.',
          ar: 'بتطبيق القانون الثاني لنيوتن، أوجد المعادلتين الزمنيتين x(t) و y(t) لمركز القصور G.',
        },
        hint: {
          fr: 'Projeter P = m·g = m·a sur (Ox) et (Oy), puis intégrer deux fois avec x(0) = 0, y(0) = 0, v_0x = v₀·cos α et v_0y = v₀·sin α.',
          ar: 'أسقط العلاقة P = m·g = m·a على المحورين (Ox) و (Oy) ثم كامل مرتين باستعمال الشروط البدئية.',
        },
        formula: 'x(t) = (v_0 \\cos \\alpha)\\,t \\quad ; \\quad y(t) = -\\frac{1}{2} g t^2 + (v_0 \\sin \\alpha)\\,t',
        solution: {
          fr: 'La 2e loi de Newton donne a_x = 0 et a_y = −g. Par intégration successive : v_x = v₀·cos α = 14,14 m/s, v_y = −g·t + v₀·sin α, puis x(t) = 14,14·t et y(t) = −4,905·t² + 14,14·t (en SI).',
          ar: 'يعطي القانون الثاني لنيوتن a_x = 0 و a_y = −g. وبالتكامل المتتالي نحصل على: x(t) = (v₀·cos α)·t = 14,14·t و y(t) = −4,905·t² + 14,14·t.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.25,
        prompt: {
          fr: 'Établir l’équation cartésienne de la trajectoire y(x) et indiquer sa nature géométrique.',
          ar: 'أثبت المعادلة الديكارتية للمسار y(x) وحدد طبيعته الهندسية.',
        },
        hint: {
          fr: 'Éliminer le temps t en substituant t = x / (v₀·cos α) dans y(t).',
          ar: 'أقصِ الزمن t بتعويض t = x / (v₀·cos α) في تعبير y(t).',
        },
        formula: 'y(x) = -\\frac{g}{2 v_0^2 \\cos^2 \\alpha}\\,x^2 + (\\tan \\alpha)\\,x',
        solution: {
          fr: 'En remplaçant t = x / (v₀·cos α) dans y(t), on trouve y(x) = −[g / (2v₀²·cos²α)]·x² + (tan α)·x. Numériquement (cos²45° = 0,5, tan 45° = 1) : y(x) = −0,0245·x² + x. La trajectoire est une parabole.',
          ar: 'بتعويض t = x / (v₀·cos α) في y(t) نحصل على y(x) = −0,0245·x² + x، وهو قوس من شلجم (معادلة من الدرجة الثانية).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.25,
        prompt: {
          fr: 'Calculer la hauteur maximale (flèche y_S) atteinte par le ballon au sommet S de sa trajectoire.',
          ar: 'احسب الارتفاع الأقصى (قمة المسار y_S) الذي تبلغه الكرة.',
        },
        hint: {
          fr: 'Au sommet S, la composante verticale de la vitesse s’annule : v_y(t_S) = 0.',
          ar: 'عند قمة المسار S تنعدم المركبة الرأسية للسرعة: v_y(t_S) = 0.',
        },
        formula: 'y_S = \\frac{v_0^2 \\sin^2 \\alpha}{2g} = \\frac{20^2 \\times 0{,}5}{2 \\times 9{,}81} \\approx 10{,}19\\ \\text{m}',
        solution: {
          fr: 'v_y(t_S) = −g·t_S + v₀·sin α = 0 ⇒ t_S = v₀·sin α / g ≈ 1,44 s. En reportant dans y(t) : y_S = (v₀²·sin²α) / (2g) = 200 / 19,62 ≈ 10,19 m.',
          ar: 'عند القمة S لدينا t_S = v₀·sin α / g ≈ 1,44 s، ومنه y_S = (v₀²·sin²α) / (2g) ≈ 10,19 m.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.25,
        prompt: {
          fr: 'Déterminer la portée horizontale x_P du tir (point d’impact P au sol y = 0).',
          ar: 'حدد المدى الأفقي x_P للقذيفة (نقطة سقوط الكرة على الأرض y = 0).',
        },
        hint: {
          fr: 'Résoudre y(x_P) = 0 pour x_P > 0 et utiliser 2·sin α·cos α = sin(2α).',
          ar: 'حل المعادلة y(x_P) = 0 حيث x_P > 0 واستعمل 2·sin α·cos α = sin(2α).',
        },
        formula: 'x_P = \\frac{v_0^2 \\sin(2\\alpha)}{g} = \\frac{20^2 \\times \\sin(90^\\circ)}{9{,}81} \\approx 40{,}77\\ \\text{m}',
        solution: {
          fr: 'y(x_P) = 0 (x_P > 0) ⇒ x_P = (v₀²·sin(2α)) / g = (400 × 1) / 9,81 ≈ 40,77 m. Pour α = 45°, cette portée est maximale pour une vitesse initiale donnée.',
          ar: 'لما y(x_P) = 0 مع x_P > 0 نجد x_P = (v₀²·sin(2α)) / g = 400 / 9,81 ≈ 40,77 m، وهو المدى الأقصى من أجل الزاوية α = 45°.',
        },
      },
    ],
  },

  // =========================================================================
  // 10. MÉCANIQUE — Satellites artificiels & Lois de Kepler (2023 Normale — PC & SM)
  // =========================================================================
  {
    id: 'bac-2023-norm-meca-kepler',
    year: 2023,
    session: 'normale',
    streams: ['PC', 'SM'],
    domain: 'Mécanique',
    points: 4.5,
    durationMin: 35,
    linkedLabId: 'kepler-satellites',
    linkedLabPreset: { h: 800 },
    title: {
      fr: 'Satellite marocain Mohammed VI-A et lois de Kepler',
      ar: 'القمر الاصطناعي المغربي محمد السادس-أ وقوانين كيبلر',
    },
    context: {
      fr: 'Le satellite marocain d’observation de la Terre Mohammed VI-A décrit une orbite supposée circulaire d’altitude h = 800 km dans le référentiel géocentrique supposé galiléen. Données : rayon terrestre R_T = 6371 km ; constante gravitationnelle G·M_T = 3,986 × 10¹⁴ m³·s⁻² ; période de rotation sidérale de la Terre T_geo = 86 164 s.',
      ar: 'ينجز القمر الاصطناعي المغربي لمراقبة الأرض محمد السادس-أ حركة مدارية دائرية على ارتفاع h = 800 km في المرجع المركزي الأرضي المفترض غاليلياً. المعطيات: شعاع الأرض R_T = 6371 km، الجداء G·M_T = 3,986 × 10¹⁴ m³·s⁻²، دور دوران الأرض حول محورها القطبي T_geo = 86 164 s.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'En appliquant la 2e loi de Newton dans la base de Frenet, montrer que le mouvement du satellite est circulaire uniforme.',
          ar: 'بتطبيق القانون الثاني لنيوتن في أساس فريني، بيّن أن حركة القمر الاصطناعي دائرية منتظمة.',
        },
        hint: {
          fr: 'La force gravitationnelle est purement radiale (centripète), donc l’accélération tangentielle a_t = dv/dt est nulle.',
          ar: 'قوة التجاذب الكوني مركزية فقط، إذن التسارع المماسي a_t = dv/dt منعدم.',
        },
        formula: 'a_t = \\frac{dv}{dt} = 0 \\implies v = \\text{Cte} \\quad ; \\quad a_n = \\frac{v^2}{r} = \\frac{G \\cdot M_T}{r^2}',
        solution: {
          fr: 'La seule force exercée sur le satellite est la force gravitationnelle F = (G·M_T·m / r²)·n⃗ dirigée vers le centre de la Terre. Par projection sur la base de Frenet : a_t = dv/dt = 0 ⇒ v = Cte. La trajectoire étant circulaire, le mouvement est circulaire uniforme.',
          ar: 'يخضع القمر الاصطناعي فقط لقوة التجاذب الكوني المركزية الموجهة نحو مركز الأرض. بالإسقاط في أساس فريني نجد a_t = dv/dt = 0، إذن السرعة ثابتة والحركة دائرية منتظمة.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.25,
        prompt: {
          fr: 'Établir l’expression de la vitesse orbitale v du satellite et calculer sa valeur numérique en km/s.',
          ar: 'أوجد تعبير السرعة المدارية v للقمر الاصطناعي ثم احسب قيمتها العددية بوحدة km/s.',
        },
        hint: {
          fr: 'Utiliser r = R_T + h = 7171 km = 7,171 × 10⁶ m dans a_n = v² / r = G·M_T / r².',
          ar: 'استعمل r = R_T + h = 7171 km = 7,171 × 10⁶ m في العلاقة v² / r = G·M_T / r².',
        },
        formula: 'v = \\sqrt{\\frac{G \\cdot M_T}{R_T + h}} = \\sqrt{\\frac{3{,}986 \\times 10^{14}}{7{,}171 \\times 10^{6}}} \\approx 7{,}46\\ \\text{km/s}',
        solution: {
          fr: 'D’après la projection normale : v² / r = G·M_T / r² ⇒ v = √(G·M_T / r). Avec r = (6371 + 800) × 10³ = 7,171 × 10⁶ m, on obtient v ≈ 7455 m/s ≈ 7,46 km/s.',
          ar: 'من الإسقاط المنظمي نجد v = √(G·M_T / r). وبما أن r = 7,171 × 10⁶ m نحصل على v ≈ 7455 m/s ≈ 7,46 km/s.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.0,
        prompt: {
          fr: 'Calculer la période de révolution T du satellite en heures et conclure s’il est géostationnaire.',
          ar: 'احسب دور الحركة المدارية T للقمر الاصطناعي بالساعات واستنتج هل هو ساكن بالنسبة للأرض (جيومستقر).',
        },
        hint: {
          fr: 'Calculer T = 2π·r / v puis diviser par 3600 pour convertir en heures.',
          ar: 'احسب T = 2π·r / v ثم اقسم على 3600 للتحويل إلى الساعات.',
        },
        formula: 'T = \\frac{2\\pi r}{v} = \\frac{2\\pi \\times 7{,}171 \\times 10^{6}}{7455} \\approx 6044\\ \\text{s} \\approx 1{,}68\\ \\text{h}',
        solution: {
          fr: 'T = 2π·r / v ≈ 6044 s ≈ 1,68 h (1 h 41 min). Comme T ≪ 24 h, ce satellite en orbite basse n’est pas géostationnaire.',
          ar: 'T = 2π·r / v ≈ 6044 s ≈ 1,68 h. وبما أن الدور أصغر بكثير من 24 ساعة، فالقمر ليس جيومستقراً بل في مدار منخفض.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.25,
        prompt: {
          fr: 'Établir la 3e loi de Kepler T²/r³ = Cte et calculer l’altitude h_geo d’un satellite géostationnaire.',
          ar: 'أثبت القانون الثالث لكيبلر T²/r³ = Cte ثم احسب ارتفاع h_geo لقمر اصطناعي جيومستقر.',
        },
        hint: {
          fr: 'Élever T = 2π·r / √(G·M_T / r) au carré, puis calculer r_geo = [G·M_T·T_geo² / (4π²)]^(1/3) et h_geo = r_geo − R_T.',
          ar: 'ارفع العلاقة T = 2π·r / √(G·M_T / r) إلى المربع ثم استخرج r_geo واطرح منه R_T.',
        },
        formula: '\\frac{T^2}{r^3} = \\frac{4\\pi^2}{G \\cdot M_T} \\implies h_{\\text{geo}} = \\sqrt[3]{\\frac{G \\cdot M_T \\cdot T_{\\text{geo}}^2}{4\\pi^2}} - R_T \\approx 35\\,800\\ \\text{km}',
        solution: {
          fr: 'De T = 2π·√(r³ / (G·M_T)), on obtient T²/r³ = 4π² / (G·M_T) = Cte. Pour T_geo = 86 164 s, r_geo ≈ 4,216 × 10⁷ m = 42 164 km, d’où h_geo = 42 164 − 6371 ≈ 35 793 km ≈ 35 800 km.',
          ar: 'نحصل على T²/r³ = 4π² / (G·M_T) = Cte. ومن أجل T_geo = 86 164 s نجد r_geo ≈ 42 164 km، وبالتالي h_geo = 42 164 − 6371 ≈ 35 800 km.',
        },
      },
    ],
  },

  // =========================================================================
  // 11. CHIMIE — Dosage pH-métrique d'un acide faible (2024 Normale)
  // =========================================================================
  {
    id: 'bac-2024-norm-chimie-titrage',
    year: 2024,
    session: 'normale',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Chimie',
    points: 7.0,
    durationMin: 45,
    linkedLabId: 'acid-base-titration',
    linkedLabPreset: { Ca: 0.12, Va: 20, Cb: 0.15, Vb: 16 },
    title: {
      fr: 'Dosage pH-métrique de l’acide éthanoïque dans un vinaigre commercial',
      ar: 'المعايرة pH-مترية لحمض الإيثانويك في خل تجاري',
    },
    context: {
      fr: 'On dose un volume V_a = 20,0 mL d’une solution diluée d’acide éthanoïque CH₃COOH de concentration inconnue C_a par une solution aqueuse d’hydroxyde de sodium (Na⁺ + HO⁻) de concentration C_b = 0,15 mol/L à 25 °C. L’exploitation de la courbe pH = f(V_b) par la méthode des tangentes donne le point d’équivalence E(V_bE = 16,0 mL ; pH_E = 8,7). Données : pK_a(CH₃COOH/CH₃COO⁻) = 4,8 ; pK_e = 14.',
      ar: 'نعاير حجماً V_a = 20,0 mL من محلول مخفف لحمض الإيثانويك CH₃COOH تركيزه المجهول C_a بواسطة محلول مائي لهيدروكسيد الصوديوم (Na⁺ + HO⁻) تركيزه C_b = 0,15 mol/L عند 25 °C. يعطي استغلال المنحنى pH = f(V_b) بطريقة المماسات نقطة التكافؤ E(V_bE = 16,0 mL ; pH_E = 8,7). المعطيات: pK_a = 4,8 و pK_e = 14.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Écrire l’équation chimique de la réaction de dosage et rappeler les deux caractéristiques indispensables d’une réaction de titrage.',
          ar: 'اكتب المعادلة الكيميائية لتفاعل المعايرة، واذكر الخاصيتين الأساسيتين لتفاعل المعايرة.',
        },
        hint: {
          fr: 'L’acide CH₃COOH cède un proton H⁺ à l’ion hydroxyde HO⁻.',
          ar: 'يفقد الحمض CH₃COOH بروتوناً H⁺ لفائدة أيون الهيدروكسيد HO⁻.',
        },
        formula: '\\text{CH}_3\\text{COOH} + \\text{HO}^- \\rightarrow \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}',
        solution: {
          fr: 'Équation de dosage : CH₃COOH(aq) + HO⁻(aq) → CH₃COO⁻(aq) + H₂O(l). Une réaction de dosage doit être rapide et totale (et unique).',
          ar: 'معادلة المعايرة: CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O. يتميز تفاعل المعايرة بكونه سريعاً وكلياً (وإنتقائياً).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 2.0,
        prompt: {
          fr: 'Écrire la relation d’équivalence puis calculer la concentration molaire C_a de la solution acide.',
          ar: 'اكتب علاقة التكافؤ ثم احسب التركيز المولي C_a للمحلول الحمضي.',
        },
        hint: {
          fr: 'À l’équivalence, les réactifs sont introduits dans les proportions stœchiométriques : C_a · V_a = C_b · V_bE.',
          ar: 'عند التكافؤ، تكون المتفاعلات في نسب تناسقية: C_a · V_a = C_b · V_bE.',
        },
        formula: 'C_a = \\frac{C_b \\cdot V_{bE}}{V_a} = \\frac{0{,}15 \\times 16{,}0}{20{,}0} = 0{,}12\\ \\text{mol/L}',
        solution: {
          fr: 'À l’équivalence : n(CH₃COOH)₀ = n(HO⁻)_versé ⇒ C_a · V_a = C_b · V_bE, d’où C_a = (0,15 × 16,0) / 20,0 = 0,12 mol/L.',
          ar: 'عند التكافؤ لدينا C_a · V_a = C_b · V_bE، ومنه C_a = (0,15 × 16,0) / 20,0 = 0,12 mol/L.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la constante d’équilibre K associée à la réaction de dosage et justifier que la réaction est totale.',
          ar: 'احسب ثابتة التوازن K المقرونة بتفاعل المعايرة وعلل أن التفاعل كلي.',
        },
        hint: {
          fr: 'Exprimer K = K_a / K_e = 10^(pK_e − pK_a) et comparer à 10⁴.',
          ar: 'عبّر عن K = K_a / K_e = 10^(pK_e − pK_a) وقارنها بـ 10⁴.',
        },
        formula: 'K = \\frac{K_a}{K_e} = 10^{\\text{p}K_e - \\text{p}K_a} = 10^{14 - 4{,}8} = 10^{9{,}2} \\approx 1{,}58 \\times 10^{9}',
        solution: {
          fr: 'K = ([CH₃COO⁻]_éq) / ([CH₃COOH]_éq · [HO⁻]_éq) = K_a / K_e = 10^(14 − 4,8) = 10^(9,2) ≈ 1,58 × 10⁹. Comme K ≫ 10⁴, la réaction de dosage est bien totale.',
          ar: 'K = K_a / K_e = 10^(14 − 4,8) = 10^(9,2) ≈ 1,58 × 10⁹. بما أن K ≫ 10⁴ فإن تفاعل المعايرة كلي.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 2.0,
        prompt: {
          fr: 'Quelle est la valeur du pH à la demi-équivalence (V_b = 8,0 mL) ? Choisir l’indicateur coloré le plus adapté parmi : Hélianthine [3,1–4,4], BBT [6,0–7,6], Phénolphtaléine [8,2–10,0].',
          ar: 'ما قيمة pH عند نصف التكافؤ (V_b = 8,0 mL)؟ اختر الكاشف الملون الأنسب من بين: الهليانتين [3,1–4,4]، BBT [6,0–7,6]، الفينولفتالين [8,2–10,0].',
        },
        hint: {
          fr: 'À V_b = V_bE / 2, [A⁻] = [AH] donc pH = pK_a. Pour un titrage colorimétrique, pH_E doit appartenir à la zone de virage.',
          ar: 'عند V_b = V_bE / 2 يكون [A⁻] = [AH] أي pH = pK_a. ويجب أن ينتمي pH_E إلى مجال انعطاف الكاشف.',
        },
        formula: '\\text{pH}_{1/2} = \\text{p}K_a = 4{,}8 \\quad ; \\quad 8{,}2 < \\text{pH}_E = 8{,}7 < 10{,}0',
        solution: {
          fr: 'À la demi-équivalence (V_b = 8,0 mL), la moitié de l’acide a été transformée en base conjuguée : [CH₃COO⁻] = [CH₃COOH], donc pH = pK_a = 4,8. L’indicateur adapté est la phénolphtaléine car sa zone de virage [8,2 ; 10,0] encadre pH_E = 8,7.',
          ar: 'عند نصف التكافؤ (V_b = 8,0 mL) يتحقق [CH₃COO⁻] = [CH₃COOH] ومنه pH = pK_a = 4,8. الكاشف الملون الأنسب هو الفينولفتالين لأن مجال انعطافه [8,2 ; 10,0] يضم pH_E = 8,7.',
        },
      },
    ],
  },

  // =========================================================================
  // 12. CHIMIE — Pile Daniell & Évolution spontanée (2023 Rattrapage)
  // =========================================================================
  {
    id: 'bac-2023-ratt-chimie-pile',
    year: 2023,
    session: 'rattrapage',
    streams: ['PC', 'SVT', 'SM'],
    domain: 'Chimie',
    points: 7.0,
    durationMin: 45,
    linkedLabId: 'daniell-cell',
    linkedLabPreset: { I: 200, minutes: 45 },
    title: {
      fr: 'Étude quantitative de la pile Daniell (Zn / Cu) — Production d’énergie électrique',
      ar: 'الدراسة الكمية لعمود دانيال (Zn / Cu) — تحصيل الطاقة الكهربائية',
    },
    context: {
      fr: 'On réalise la pile Daniell associant une demi-pile Zn(s) / Zn²⁺(aq) et une demi-pile Cu(s) / Cu²⁺(aq), chaque compartiment contenant un volume V = 100 mL de solution de concentration initiale C₀ = 0,50 mol/L. La pile débite un courant constant I = 200 mA pendant Δt = 45 min. Données : K = 1,9 × 10³⁷ à 25 °C ; F = 96 500 C/mol ; M(Zn) = 65,4 g/mol ; M(Cu) = 63,5 g/mol.',
      ar: 'ننجز عمود دانيال المكون من نصف عمود Zn(s) / Zn²⁺(aq) ونصف عمود Cu(s) / Cu²⁺(aq)، حيث يحتوي كل مقصورة على حجم V = 100 mL من محلول تركيزه البدئي C₀ = 0,50 mol/L. يعطي العمود تياراً ثابتاً شدته I = 200 mA خلال المدة Δt = 45 min. المعطيات: K = 1,9 × 10³⁷ عند 25 °C و F = 96 500 C/mol و M(Zn) = 65,4 g/mol و M(Cu) = 63,5 g/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.75,
        prompt: {
          fr: 'En utilisant le critère d’évolution spontanée, déterminer le sens d’évolution de la réaction Zn(s) + Cu²⁺ ⇌ Zn²⁺ + Cu(s) et préciser la polarité des électrodes.',
          ar: 'باستعمال معيار التطور التلقائي، حدد منحى تطور التفاعل Zn(s) + Cu²⁺ ⇌ Zn²⁺ + Cu(s) وعيّن قطبية الإلكترودين.',
        },
        hint: {
          fr: 'Calculer Q_r,i = [Zn²⁺]_i / [Cu²⁺]_i et le comparer à K = 1,9 × 10³⁷.',
          ar: 'احسب خارج التفاعل البدئي Q_r,i = [Zn²⁺]_i / [Cu²⁺]_i وقارنه بثابتة التوازن K.',
        },
        formula: 'Q_{r,i} = \\frac{[\\text{Zn}^{2+}]_i}{[\\text{Cu}^{2+}]_i} = 1 < K \\implies \\text{Zn} + \\text{Cu}^{2+} \\rightarrow \\text{Zn}^{2+} + \\text{Cu}',
        solution: {
          fr: 'Q_r,i = 0,50 / 0,50 = 1 ≪ K = 1,9 × 10³⁷. Le système évolue spontanément dans le sens direct : oxydation de Zn à l’anode (pôle négatif −) et réduction de Cu²⁺ à la cathode (pôle positif +).',
          ar: 'نجد Q_r,i = 0,50 / 0,50 = 1 ≪ K، إذن تتطور المجموعة تلقائياً في المنحى المباشر: أكسدة الزنك عند الأنود (القطب السالب −) واختزال Cu²⁺ عند الكاثود (القطب الموجب +).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.75,
        prompt: {
          fr: 'Calculer la quantité d’électricité Q débitée pendant Δt = 45 min, puis l’avancement x de la réaction.',
          ar: 'احسب كمية الكهرباء Q الممنوحة خلال المدة Δt = 45 min، ثم استنتج تقدم التفاعل x.',
        },
        hint: {
          fr: 'Convertir I = 0,20 A et Δt = 45 × 60 = 2700 s ; noter que n(e⁻) = 2x = Q / F.',
          ar: 'حوّل I = 0,20 A و Δt = 2700 s، ولاحظ أن n(e⁻) = 2x = Q / F.',
        },
        formula: 'Q = I \\cdot \\Delta t = 540\\ \\text{C} \\quad ; \\quad x = \\frac{Q}{2F} = \\frac{540}{2 \\times 96500} \\approx 2{,}80 \\times 10^{-3}\\ \\text{mol}',
        solution: {
          fr: 'Q = I · Δt = 0,20 × (45 × 60) = 540 C. La quantité d’électrons échangés est n(e⁻) = Q / F = 540 / 96 500 ≈ 5,60 × 10⁻³ mol, d’où x = n(e⁻) / 2 ≈ 2,80 × 10⁻³ mol.',
          ar: 'كمية الكهرباء Q = 0,20 × 2700 = 540 C، وكمية الإلكترونات n(e⁻) = Q / F ≈ 5,60 × 10⁻³ mol، وبالتالي التقدم x = n(e⁻) / 2 ≈ 2,80 × 10⁻³ mol.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.75,
        prompt: {
          fr: 'Calculer la masse de cuivre déposée Δm(Cu) et la masse de zinc consommée Δm(Zn) pendant ces 45 minutes.',
          ar: 'احسب كتلة النحاس المترسبة Δm(Cu) وكتلة الزنك المستهلكة Δm(Zn) خلال 45 دقيقة.',
        },
        hint: {
          fr: 'D’après le tableau d’avancement, n(Cu)_formé = x et n(Zn)_consommé = x.',
          ar: 'من جدول التقدم، كمية النحاس المتكونة وكمية الزنك المستهلكة تساويان x.',
        },
        formula: '\\Delta m(\\text{Cu}) = +x \\cdot M(\\text{Cu}) \\approx +0{,}178\\ \\text{g} \\quad ; \\quad \\Delta m(\\text{Zn}) = -x \\cdot M(\\text{Zn}) \\approx -0{,}183\\ \\text{g}',
        solution: {
          fr: 'La masse de la cathode augmente de Δm(Cu) = x · M(Cu) = 2,80 × 10⁻³ × 63,5 ≈ 0,178 g (178 mg). La masse de l’anode diminue de |Δm(Zn)| = x · M(Zn) = 2,80 × 10⁻³ × 65,4 ≈ 0,183 g (183 mg).',
          ar: 'تزداد كتلة الكاثود بمقدار Δm(Cu) = 2,80 × 10⁻³ × 63,5 ≈ 0,178 g، وتنقص كتلة الأنود بمقدار 2,80 × 10⁻³ × 65,4 ≈ 0,183 g.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.75,
        prompt: {
          fr: 'En supposant le zinc en excès, calculer la durée maximale de fonctionnement Δt_max de la pile (en heures).',
          ar: 'بافتراض أن الزنك بوفرة، احسب المدة القصوى لاشتغال العمود Δt_max بالساعات.',
        },
        hint: {
          fr: 'Le réactif limitant est Cu²⁺ avec n_i(Cu²⁺) = C₀·V = 0,050 mol ; alors Q_max = 2·n_i·F = I·Δt_max.',
          ar: 'المتفاعل المحد هو Cu²⁺ بكمية n_i = C₀·V = 0,050 mol، ومنه Q_max = 2·n_i·F = I·Δt_max.',
        },
        formula: '\\Delta t_{\\max} = \\frac{2 \\cdot C_0 \\cdot V \\cdot F}{I} = \\frac{2 \\times 0{,}050 \\times 96500}{0{,}20} = 48\\,250\\ \\text{s} \\approx 13{,}4\\ \\text{h}',
        solution: {
          fr: 'La quantité initiale d’ions Cu²⁺ vaut n_i = C₀·V = 0,50 × 0,100 = 0,050 mol, soit x_max = 0,050 mol et Q_max = 2·x_max·F = 9650 C. La durée maximale de fonctionnement est Δt_max = Q_max / I = 9650 / 0,20 = 48 250 s ≈ 13,4 h.',
          ar: 'كمية المادة البدئية لأيونات Cu²⁺ هي n_i = 0,050 mol، فتكون كمية الكهرباء القصوى Q_max = 2·n_i·F = 9650 C، والمدة القصوى للاشتغال Δt_max = 9650 / 0,20 = 48 250 s ≈ 13,4 h.',
        },
      },
    ],
  },
];
