import {
  BacAnnaleProblem,
  BacAnnaleQuestion,
  BacSession,
} from './bacAnnalesData';

export type StreamTc = 'TCS' | 'TCT';
export type DomainTc = 'Mécanique' | 'Électricité' | 'Chimie';

export interface AnnaleTcProblem extends Omit<BacAnnaleProblem, 'streams' | 'domain'> {
  streams: StreamTc[];
  domain: DomainTc;
  semester: 'S1' | 'S2';
  levelTag: 'TC';
}

export type AnnaleTcQuestion = BacAnnaleQuestion;
export type AnnaleTcSession = BacSession;

export const STREAMS_TC: StreamTc[] = ['TCS', 'TCT'];
export const DOMAINS_TC: DomainTc[] = ['Mécanique', 'Électricité', 'Chimie'];

export const ANNALES_TC_PROBLEMS: AnnaleTcProblem[] = [
  // =========================================================================
  // 1. MÉCANIQUE — Loi de la gravitation universelle (2025 DS S1)
  // =========================================================================
  {
    id: 'ds-tc-2025-meca-gravitation',
    year: 2025,
    session: 'normale',
    semester: 'S1',
    levelTag: 'TC',
    streams: ['TCS', 'TCT'],
    domain: 'Mécanique',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'universal-gravitation',
    linkedLabPreset: { m1: 6, m2: 7, d: 4 },
    title: {
      fr: 'Loi de la gravitation universelle et interaction Terre-Lune',
      ar: 'قانون التجاذب الكوني والتأثير البيني التجاذبي بين الأرض والقمر',
    },
    context: {
      fr: 'On étudie l’interaction gravitationnelle entre la Terre (T) de masse m₁ = 6,0 × 10²⁴ kg et de rayon R_T = 6,4 × 10⁶ m, et la Lune (L) de masse m₂ = 7,0 × 10²² kg. Les centres de la Terre et de la Lune sont séparés par la distance d = 4,0 × 10⁸ m. On donne la constante de gravitation universelle G = 6,67 × 10⁻¹¹ N·m²/kg².',
      ar: 'ندرس التأثير البيني التجاذبي بين الأرض (T) كتلتها m₁ = 6,0 × 10²⁴ kg وشعاعها R_T = 6,4 × 10⁶ m، والقمر (L) كتلته m₂ = 7,0 × 10²² kg. تفصل بين مركزي الأرض والقمر مسافة d = 4,0 × 10⁸ m. نعطي ثابتة التجاذب الكوني G = 6,67 × 10⁻¹¹ N·m²/kg².',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Énoncer la loi de la gravitation universelle de Newton et préciser les caractéristiques de la force F⃗ exercée par la Terre sur la Lune.',
          ar: 'اذكر نص قانون التجاذب الكوني لنيوتن وحدد مميزات القوة F⃗ المطبقة من طرف الأرض على القمر.',
        },
        hint: {
          fr: 'Deux corps ponctuels de masses m₁ et m₂ distants de d s’attirent mutuellement selon la droite joignant leurs centres avec F = G · m₁ · m₂ / d².',
          ar: 'يتجاذب جسمان نقطيان كتلتاهما m₁ و m₂ وتفصل بينهما مسافة d وفق المستقيم المار من مركزيهما بشدة F = G · m₁ · m₂ / d².',
        },
        formula: 'F_{T/L} = F_{L/T} = G \\cdot \\frac{m_1 \\cdot m_2}{d^2}',
        solution: {
          fr: 'Deux corps de masses m₁ et m₂ séparés d’une distance d exercent l’un sur l’autre des forces d’attraction gravitationnelle directement opposées, de même direction (la droite reliant leurs centres) et de même intensité F = G · m₁ · m₂ / d². La force exercée par la Terre sur la Lune a pour point d’application le centre de la Lune, pour direction la droite (TL) et est dirigée de la Lune vers la Terre.',
          ar: 'يطبق جسمان كتلتاهما m₁ و m₂ وتفصل بينهما مسافة d كل منهما على الآخر قوتين تجاذبيتين لهما نفس خط التأثير ونفس الشدة F = G · m₁ · m₂ / d² ومنحيان متعاكسان. القوة المطبقة من طرف الأرض على القمر نقطة تأثيرها مركز القمر، اتجاهها المستقيم (TL)، ومنحاها من القمر نحو الأرض.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la valeur F de la force d’attraction gravitationnelle exercée par la Terre sur la Lune.',
          ar: 'احسب شدة قوة التجاذب الكوني F المطبقة من طرف الأرض على القمر.',
        },
        hint: {
          fr: 'Remplacer m₁, m₂ et d en unités SI (kg et m) dans F = G · m₁ · m₂ / d² sans oublier d’élever d au carré.',
          ar: 'عوّض m₁ و m₂ و d بالوحدات العالمية (kg و m) في العلاقة F = G · m₁ · m₂ / d² مع عدم نسيان تربيع المسافة d.',
        },
        formula: 'F = 6{,}67 \\times 10^{-11} \\times \\frac{6{,}0 \\times 10^{24} \\times 7{,}0 \\times 10^{22}}{(4{,}0 \\times 10^8)^2} \\approx 1{,}75 \\times 10^{20}\\ \\text{N}',
        solution: {
          fr: 'On calcule : F = 6,67 × 10⁻¹¹ × (42 × 10⁴⁶) / (16 × 10¹⁶) = 2,8014 × 10³⁷ / 1,6 × 10¹⁷ ≈ 1,75 × 10²⁰ N.',
          ar: 'نحسب: F = 6,67 × 10⁻¹¹ × (42 × 10⁴⁶) / (16 × 10¹⁶) ≈ 1,75 × 10²⁰ N.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'En identifiant le poids P = m · g₀ d’un corps à la surface de la Terre à la force gravitationnelle, exprimer puis calculer l’intensité de la pesanteur g₀ au niveau du sol.',
          ar: 'بمطابقة وزن جسم P = m · g₀ على سطح الأرض مع قوة التجاذب الكوني، أوجد تعبير ثم احسب شدة الثقالة g₀ على سطح الأرض.',
        },
        hint: {
          fr: 'À la surface de la Terre, la distance au centre vaut R_T : m · g₀ = G · m₁ · m / R_T², donc g₀ = G · m₁ / R_T².',
          ar: 'على سطح الأرض تساوي المسافة عن المركز R_T، إذن m · g₀ = G · m₁ · m / R_T² ومنه g₀ = G · m₁ / R_T².',
        },
        formula: 'g_0 = \\frac{G \\cdot m_1}{R_T^2} = \\frac{6{,}67 \\times 10^{-11} \\times 6{,}0 \\times 10^{24}}{(6{,}4 \\times 10^6)^2} \\approx 9{,}77\\ \\text{N/kg}',
        solution: {
          fr: 'En égalisant m · g₀ = G · m₁ · m / R_T², on simplifie par m : g₀ = G · m₁ / R_T² = (6,67 × 10⁻¹¹ × 6,0 × 10²⁴) / (6,4 × 10⁶)² = 4,002 × 10¹⁴ / 4,096 × 10¹³ ≈ 9,77 N/kg.',
          ar: 'بمقارنة m · g₀ = G · m₁ · m / R_T² نختزل بـ m فنجد g₀ = G · m₁ / R_T² ≈ 9,77 N/kg.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Comment varie la force d’attraction gravitationnelle F si la distance entre les deux astres est divisée par 2 ? Calculer cette nouvelle valeur F′.',
          ar: 'كيف تتغير شدة قوة التجاذب الكوني F إذا قُسّمت المسافة بين الجسمين على 2؟ احسب القيمة الجديدة F′.',
        },
        hint: {
          fr: 'F est inversement proportionnelle au carré de la distance (1 / d²) : diviser d par 2 multiplie F par 2² = 4.',
          ar: 'تتناسب F عكسياً مع مربع المسافة (1 / d²)، إذن قسمة d على 2 تضرب F في 2² = 4.',
        },
        formula: 'd\' = \\frac{d}{2} \\implies F\' = 4 \\cdot F = 4 \\times 1{,}75 \\times 10^{20} = 7{,}00 \\times 10^{20}\\ \\text{N}',
        solution: {
          fr: 'Comme F est proportionnelle à 1 / d², lorsque la distance devient d′ = d / 2, la force est multipliée par 4 : F′ = 4 × 1,75 × 10²⁰ = 7,00 × 10²⁰ N.',
          ar: 'بما أن F تتناسب عكسياً مع مربع المسافة d²، فعندما تصبح المسافة d′ = d / 2 تتضاعف الشدة أربع مرات: F′ = 4 × 1,75 × 10²⁰ = 7,00 × 10²⁰ N.',
        },
      },
    ],
  },

  // =========================================================================
  // 2. MÉCANIQUE — Équilibre d'un solide soumis à deux forces (Hooke) (2024 DS S1)
  // =========================================================================
  {
    id: 'ds-tc-2024-meca-equilibre-hooke',
    year: 2024,
    session: 'normale',
    semester: 'S1',
    levelTag: 'TC',
    streams: ['TCS', 'TCT'],
    domain: 'Mécanique',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'hooke-equilibrium',
    linkedLabPreset: { m: 0.5, k: 25 },
    title: {
      fr: 'Équilibre d’un solide suspendu à un ressort — Loi de Hooke',
      ar: 'توازن جسم صلب معلق بطرف نابض — قانون هوك',
    },
    context: {
      fr: 'On suspend un solide (S) de masse m = 500 g à l’extrémité inférieure d’un ressort vertical de longueur à vide l₀ = 30 cm et de constante de raideur k = 25 N/m. À l’équilibre, le solide reste immobile. On prend l’intensité de la pesanteur g = 10 N/kg.',
      ar: 'نعلّق جسماً صلباً (S) كتلته m = 500 g بالطرف السفلي لنابض رأسي طوله الأصلي l₀ = 30 cm وصلابته k = 25 N/m. يبقى الجسم ساكناً عند التوازن. نأخذ شدة الثقالة g = 10 N/kg.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Faire le bilan des forces extérieures appliquées au solide (S) à l’équilibre et énoncer la condition d’équilibre d’un solide soumis à deux forces.',
          ar: 'أعط جرد القوى الخارجية المطبقة على الجسم الصلب (S) عند التوازن واذكر شرط توازن جسم صلب خاضع لقوتين.',
        },
        hint: {
          fr: 'Le solide (S) subit son poids P⃗ (action à distance) et la tension T⃗ du ressort (action de contact localisée).',
          ar: 'يخضع الجسم (S) لوزنه P⃗ (تأثير عن بُعد) وتوتر النابض T⃗ (تأثير تماس مموضع).',
        },
        formula: '\\vec{P} + \\vec{T} = \\vec{0} \\implies \\vec{T} = -\\vec{P}',
        solution: {
          fr: 'Le solide (S) est soumis à deux forces : son poids P⃗ (vertical vers le bas) et la tension du ressort T⃗ (verticale vers le haut). Un solide soumis à deux forces est en équilibre si et seulement si ces deux forces ont la même droite d’action, des sens opposés et la même intensité (P⃗ + T⃗ = 0⃗).',
          ar: 'يخضع الجسم (S) لقوتين: وزنه P⃗ (رأسي نحو الأسفل) وتوتر النابض T⃗ (رأسي نحو الأعلى). يكون الجسم في توازن إذا كان للقوتين نفس خط التأثير ونفس الشدة ومنحيان متعاكسان (P⃗ + T⃗ = 0⃗).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’intensité du poids P du solide (S), puis en déduire l’intensité T de la tension exercée par le ressort.',
          ar: 'احسب شدة وزن الجسم P، ثم استنتج شدة توتر النابض T.',
        },
        hint: {
          fr: 'Convertir d’abord la masse en kilogrammes : m = 500 g = 0,50 kg, puis utiliser P = m · g et T = P.',
          ar: 'حوّل الكتلة إلى الكيلوغرام أولاً: m = 500 g = 0,50 kg، ثم استعمل P = m · g و T = P.',
        },
        formula: 'P = m \\cdot g = 0{,}50 \\times 10 = 5{,}0\\ \\text{N} \\implies T = P = 5{,}0\\ \\text{N}',
        solution: {
          fr: 'Avec m = 0,50 kg et g = 10 N/kg, le poids vaut P = m · g = 0,50 × 10 = 5,0 N. D’après la condition d’équilibre, la tension du ressort a la même intensité : T = P = 5,0 N.',
          ar: 'بما أن m = 0,50 kg و g = 10 N/kg فإن P = m · g = 0,50 × 10 = 5,0 N. وحسب شرط التوازن نجد T = P = 5,0 N.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'En appliquant la loi de Hooke, calculer l’allongement Δl du ressort puis sa longueur totale l à l’équilibre.',
          ar: 'بتطبيق قانون هوك، احسب إطالة النابض Δl ثم طوله الكلي l عند التوازن.',
        },
        hint: {
          fr: 'La loi de Hooke s’écrit T = k · Δl, donc Δl = T / k (en mètres), puis l = l₀ + Δl.',
          ar: 'يكتب قانون هوك T = k · Δl، ومنه Δl = T / k (بالمتر)، ثم l = l₀ + Δl.',
        },
        formula: '\\Delta l = \\frac{T}{k} = \\frac{5{,}0}{25} = 0{,}20\\ \\text{m} = 20\\ \\text{cm} \\implies l = l_0 + \\Delta l = 50\\ \\text{cm}',
        solution: {
          fr: 'D’après la loi de Hooke, Δl = T / k = 5,0 / 25 = 0,20 m = 20 cm. La longueur finale du ressort à l’équilibre vaut donc l = l₀ + Δl = 30 + 20 = 50 cm.',
          ar: 'حسب قانون هوك: Δl = T / k = 5,0 / 25 = 0,20 m = 20 cm، وبالتالي يصبح طول النابض عند التوازن l = l₀ + Δl = 30 + 20 = 50 cm.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'On remplace (S) par un autre solide (S₂) et on mesure une longueur à l’équilibre l₂ = 60 cm. Déterminer la masse m₂ de (S₂).',
          ar: 'نعوض الجسم (S) بجسم آخر (S₂) فنقيس طول النابض عند التوازن l₂ = 60 cm. حدد كتلة الجسم m₂.',
        },
        hint: {
          fr: 'Calculer d’abord le nouvel allongement Δl₂ = l₂ − l₀ = 30 cm = 0,30 m, puis m₂ = k · Δl₂ / g.',
          ar: 'احسب الإطالة الجديدة Δl₂ = l₂ − l₀ = 30 cm = 0,30 m، ثم استنتج m₂ = k · Δl₂ / g.',
        },
        formula: '\\Delta l_2 = 0{,}30\\ \\text{m} \\implies m_2 = \\frac{k \\cdot \\Delta l_2}{g} = \\frac{25 \\times 0{,}30}{10} = 0{,}75\\ \\text{kg} = 750\\ \\text{g}',
        solution: {
          fr: 'L’allongement vaut Δl₂ = 60 − 30 = 30 cm = 0,30 m. À l’équilibre, m₂ · g = k · Δl₂ = 25 × 0,30 = 7,5 N, d’où m₂ = 7,5 / 10 = 0,75 kg (soit 750 g).',
          ar: 'تساوي الإطالة Δl₂ = 60 − 30 = 30 cm = 0,30 m. عند التوازن m₂ · g = k · Δl₂ = 7,5 N، ومنه m₂ = 7,5 / 10 = 0,75 kg (أي 750 g).',
        },
      },
    ],
  },

  // =========================================================================
  // 3. MÉCANIQUE — Principe d'inertie & table à coussin d'air (2023 DS S1)
  // =========================================================================
  {
    id: 'ds-tc-2023-meca-principe-inertie',
    year: 2023,
    session: 'normale',
    semester: 'S1',
    levelTag: 'TC',
    streams: ['TCS', 'TCT'],
    domain: 'Mécanique',
    points: 5.0,
    durationMin: 35,
    linkedLabId: 'inertia-principle',
    linkedLabPreset: { v0: 3, airCushion: 1 },
    title: {
      fr: 'Principe d’inertie et chronophotographie sur une table à coussin d’air',
      ar: 'مبدأ القصور والتصوير المتتالي لحركة حامل ذاتي على منضدة هوائية',
    },
    context: {
      fr: 'On lance un autoporteur (palet) de masse m = 0,40 kg sur une table à coussin d’air parfaitement horizontale (soufflerie activée, frottements négligeables). On enregistre les positions successives G₀, G₁, G₂, G₃, G₄ de son centre d’inertie G à intervalles de temps égaux τ = 40 ms. La vitesse initiale de lancement est v₀ = 3,0 m/s.',
      ar: 'ندفع حاملاً ذاتياً كتلته m = 0,40 kg على منضدة هوائية أفقية تماماً (مضخة الهواء مشغّلة والاحتكاكات مهملة). نسجل المواضع المتتالية G₀, G₁, G₂, G₃, G₄ لمركز قصوره G خلال مدد زمنية متساوية τ = 40 ms. تبلغ سرعة الانطلاق البدئية v₀ = 3,0 m/s.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'En faisant le bilan des forces appliquées à l’autoporteur lorsque la soufflerie fonctionne, justifier que le vecteur somme des forces est nul.',
          ar: 'بجرد القوى المطبقة على الحامل الذاتي عند تشغيل مضخة الهواء، علل لماذا ينعدم مجموع متجهات القوى.',
        },
        hint: {
          fr: 'En l’absence de frottement, la réaction R⃗ du coussin d’air est verticale vers le haut et compense exactement le poids P⃗.',
          ar: 'في غياب الاحتكاك يكون تأثير الوسادة الهوائية R⃗ رأسياً نحو الأعلى ويعادل الوزن P⃗ تماماً.',
        },
        formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{P} + \\vec{R} = \\vec{0}',
        solution: {
          fr: 'L’autoporteur est soumis à son poids P⃗ (vertical vers le bas) et à la réaction normale R⃗ du coussin d’air (verticale vers le haut, car il n’y a pas de frottement). Comme il ne se déplace pas verticalement, ces deux forces se compensent exactement : P⃗ + R⃗ = 0⃗.',
          ar: 'يخضع الحامل الذاتي لوزنه P⃗ (رأسي نحو الأسفل) وتأثير المنضدة الهوائية R⃗ (رأسي نحو الأعلى لانعدام الاحتكاك)، وبما أن القوتين متعاكستان ولهما نفس الشدة فإن P⃗ + R⃗ = 0⃗.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Énoncer le principe d’inertie et en déduire la nature du mouvement du centre d’inertie G de l’autoporteur.',
          ar: 'اذكر نص مبدأ القصور واستنتج طبيعة حركة مركز قصور الحامل الذاتي G.',
        },
        hint: {
          fr: 'Dans un référentiel galiléen, si ΣF⃗ = 0⃗, le vecteur vitesse v⃗_G reste constant.',
          ar: 'في معلم غاليلي، إذا كان مجموع القوى منعدماً فإن متجهة سرعة مركز القصور تبقى ثابتة.',
        },
        formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\iff \\vec{v}_G = \\overrightarrow{\\text{cte}}',
        solution: {
          fr: 'Principe d’inertie : dans un référentiel galiléen, si un solide est isolé ou pseudo-isolé (ΣF⃗ = 0⃗), son centre d’inertie G est soit au repos, soit animé d’un mouvement rectiligne uniforme. Comme v₀ = 3,0 m/s ≠ 0, le mouvement de G est rectiligne uniforme.',
          ar: 'نص مبدأ القصور: في معلم غاليلي، إذا كان جسم معزولاً أو شبه معزول (مجموع القوى منعدم)، فإن مركز قصوره G يكون إما في سكون أو في حركة مستقيمية منتظمة. بما أن v₀ = 3,0 m/s ≠ 0 فإن حركة G مستقيمية منتظمة.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la distance d séparant deux positions successives (ex. G₁G₂) sur l’enregistrement, puis la distance totale D parcourue pendant Δt = 0,60 s.',
          ar: 'احسب المسافة d الفاصلة بين موضعين متتاليين (مثل G₁G₂) في التسجيل، ثم المسافة الكلية D المقطوعة خلال المدة Δt = 0,60 s.',
        },
        hint: {
          fr: 'Convertir τ = 40 ms = 0,040 s ; pour un mouvement uniforme, d = v₀ · τ et D = v₀ · Δt.',
          ar: 'حوّل τ = 40 ms = 0,040 s؛ في الحركة المنتظمة لدينا d = v₀ · τ و D = v₀ · Δt.',
        },
        formula: 'd = v_0 \\cdot \\tau = 3{,}0 \\times 0{,}040 = 0{,}12\\ \\text{m} = 12\\ \\text{cm} \\quad ; \\quad D = v_0 \\cdot \\Delta t = 3{,}0 \\times 0{,}60 = 1{,}80\\ \\text{m}',
        solution: {
          fr: 'Avec τ = 0,040 s, deux points successifs sont séparés de d = v₀ · τ = 3,0 × 0,040 = 0,12 m = 12 cm (points alignés et équidistants). En Δt = 0,60 s, le palet parcourt D = 3,0 × 0,60 = 1,80 m.',
          ar: 'لدينا τ = 0,040 s، إذن المسافة بين نقطتين متتاليتين هي d = 3,0 × 0,040 = 0,12 m = 12 cm (نقط مستقيمية ومتساوية المسافة). وخلال Δt = 0,60 s يقطع الحامل مسافة D = 3,0 × 0,60 = 1,80 m.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'On coupe la soufflerie (coussin d’air arrêté) : comment évolue l’espacement entre les points enregistrés et quelle est la nouvelle nature du mouvement ?',
          ar: 'نوقف مضخة الهواء (بدون وسادة هوائية): كيف تتغير المسافات بين النقط المسجلة وما الطبيعة الجديدة للحركة؟',
        },
        hint: {
          fr: 'Sans coussin d’air, une force de frottement f⃗ opposée au mouvement apparaît : ΣF⃗ = f⃗ ≠ 0⃗.',
          ar: 'عند إيقاف المضخة تظهر قوة احتكاك f⃗ معاكسة لمنحى الحركة، فيصبح مجموع القوى غير منعدم.',
        },
        formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{f} \\neq \\vec{0} \\implies v(t)\\ \\text{diminue (mouvement rectiligne décéléré)}',
        solution: {
          fr: 'Sans coussin d’air, les frottements apparaissent et la somme des forces n’est plus nulle (elle s’oppose à la vitesse). Les distances entre deux points successifs diminuent progressivement : le mouvement devient rectiligne décéléré (retardé) jusqu’à l’arrêt.',
          ar: 'بدون وسادة هوائية تظهر قوى الاحتكاك ولا يبقى مجموع القوى منعدماً، فتتناقص المسافات بين النقط المتتالية تدريجياً وتصبح الحركة مستقيمية متباطئة إلى أن يتوقف الحامل.',
        },
      },
    ],
  },

  // =========================================================================
  // 4. ÉLECTRICITÉ — Courant continu, électrons & ampèremètre (2025 DS S2)
  // =========================================================================
  {
    id: 'ds-tc-2025-elec-courant-continu',
    year: 2025,
    session: 'normale',
    semester: 'S2',
    levelTag: 'TC',
    streams: ['TCS', 'TCT'],
    domain: 'Électricité',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'dc-current-electrons-tc',
    linkedLabPreset: { current: 0.75, duration: 20, calibre: 2 },
    title: {
      fr: 'Courant électrique continu — Charge électrique, électrons et ampèremètre',
      ar: 'التيار الكهربائي المستمر — كمية الكهرباء والإلكترونات والأمبيرمتر',
    },
    context: {
      fr: 'Un circuit électrique en courant continu comporte un générateur, un interrupteur fermé, une lampe et un ampèremètre analogique branché en série sur le calibre C = 1,0 A. Le cadran de l’ampèremètre comporte N = 100 divisions et son aiguille s’immobilise devant la graduation n = 75 divisions. On mesure le passage du courant pendant une durée Δt = 20 s. On donne la charge élémentaire e = 1,6 × 10⁻¹⁹ C.',
      ar: 'تتكون دارة كهربائية للتيار المستمر من مولد وقاطع تيار مغلق ومصباح وأمبيرمتر ذي إبرة مركب على التوالي، ومضبوط على العيار C = 1,0 A. يحتوي ميناء الأمبيرمتر على N = 100 تدريجة وتستقر الإبرة أمام التدريجة n = 75. يمر التيار الكهربائي لمدة Δt = 20 s. نعطي الشحنة الابتدائية e = 1,6 × 10⁻¹⁹ C.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’intensité I du courant électrique mesurée par l’ampèremètre et indiquer le sens conventionnel du courant par rapport au sens de déplacement des électrons libres.',
          ar: 'احسب شدة التيار الكهربائي I المقاسة بواسطة الأمبيرمتر وحدد المنحى الاصطلاحي للتيار مقارنة بمنحى انتقال الإلكترونات الحرة.',
        },
        hint: {
          fr: 'Appliquer la formule de lecture d’un appareil à aiguille I = C · n / N. Les électrons sont chargés négativement.',
          ar: 'طبق علاقة القراءة على جهاز ذي إبرة I = C · n / N. الإلكترونات تحمل شحنة سالبة.',
        },
        formula: 'I = \\frac{C \\cdot n}{N} = \\frac{1{,}0 \\times 75}{100} = 0{,}75\\ \\text{A}',
        solution: {
          fr: 'L’intensité mesurée vaut I = C · n / N = 1,0 × 75 / 100 = 0,75 A. À l’extérieur du générateur, le sens conventionnel du courant va de la borne positive (+) vers la borne négative (−), tandis que les électrons libres circulent en sens inverse, de la borne (−) vers la borne (+).',
          ar: 'تساوي شدة التيار المقاسة I = 1,0 × 75 / 100 = 0,75 A. خارج المولد يخرج التيار الاصطلاحي من القطب الموجب (+) نحو القطب السالب (−)، بينما تنتقل الإلكترونات الحرة في المنحى المعاكس من (−) نحو (+).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la quantité d’électricité (charge) Q qui traverse une section du fil conducteur pendant la durée Δt = 20 s.',
          ar: 'احسب كمية الكهرباء (الشحنة) Q التي تعبر مقطعاً من السلك الموصل خلال المدة Δt = 20 s.',
        },
        hint: {
          fr: 'La définition de l’intensité d’un courant continu donne I = Q / Δt, soit Q = I · Δt (en coulombs).',
          ar: 'تعريف شدة التيار المستمر يعطي I = Q / Δt، ومنه Q = I · Δt (بالكولوم).',
        },
        formula: 'Q = I \\cdot \\Delta t = 0{,}75 \\times 20 = 15{,}0\\ \\text{C}',
        solution: {
          fr: 'Pendant Δt = 20 s, la charge électrique ayant traversé une section du conducteur vaut Q = I · Δt = 0,75 × 20 = 15,0 C.',
          ar: 'خلال المدة Δt = 20 s تساوي كمية الكهرباء العابرة لمقطع السلك Q = I · Δt = 0,75 × 20 = 15,0 C.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'En déduire le nombre N_e d’électrons qui ont traversé cette section pendant les 20 secondes.',
          ar: 'استنتج عدد الإلكترونات N_e التي عبرت هذا المقطع خلال 20 ثانية.',
        },
        hint: {
          fr: 'Chaque électron porte une charge élémentaire en valeur absolue e = 1,6 × 10⁻¹⁹ C, donc Q = N_e · e.',
          ar: 'يحمل كل إلكترون شحنة قيمتها المطلقة e = 1,6 × 10⁻¹⁹ C، إذن Q = N_e · e.',
        },
        formula: 'N_e = \\frac{Q}{e} = \\frac{15{,}0}{1{,}6 \\times 10^{-19}} \\approx 9{,}38 \\times 10^{19}\\ \\text{électrons}',
        solution: {
          fr: 'Comme Q = N_e · e, on trouve N_e = 15,0 / (1,6 × 10⁻¹⁹) = 9,375 × 10¹⁹ ≈ 9,38 × 10¹⁹ électrons.',
          ar: 'بما أن Q = N_e · e نجد N_e = 15,0 / (1,6 × 10⁻¹⁹) ≈ 9,38 × 10¹⁹ إلكتروناً.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Le fil principal arrive à un nœud A où le courant I = 0,75 A se partage en deux branches dérivées. Sachant que la première branche reçoit I₁ = 0,45 A, calculer l’intensité I₂ dans la seconde branche.',
          ar: 'يصل السلك الرئيسي إلى عقدة A حيث يتفرع التيار I = 0,75 A إلى فرعين. علماً أن الفرع الأول يمر فيه I₁ = 0,45 A، احسب شدة التيار I₂ في الفرع الثاني.',
        },
        hint: {
          fr: 'Appliquer la loi des nœuds : la somme des intensités arrivant au nœud est égale à la somme des intensités qui en repartent (I = I₁ + I₂).',
          ar: 'طبق قانون العقد: مجموع شدات التيارات الداخلة إلى العقدة يساوي مجموع شدات التيارات الخارجة منها (I = I₁ + I₂).',
        },
        formula: 'I = I_1 + I_2 \\implies I_2 = I - I_1 = 0{,}75 - 0{,}45 = 0{,}30\\ \\text{A}',
        solution: {
          fr: 'D’après la loi des nœuds appliquée au nœud A : I = I₁ + I₂, d’où I₂ = 0,75 − 0,45 = 0,30 A.',
          ar: 'حسب قانون العقد في العقدة A لدينا I = I₁ + I₂، ومنه I₂ = 0,75 − 0,45 = 0,30 A.',
        },
      },
    ],
  },

  // =========================================================================
  // 5. ÉLECTRICITÉ (TCT) — Tension électrique & oscilloscope (2024 DS S2)
  // =========================================================================
  {
    id: 'ds-tc-2024-elec-tension-oscilloscope-tct',
    year: 2024,
    session: 'normale',
    semester: 'S2',
    levelTag: 'TC',
    streams: ['TCT'],
    domain: 'Électricité',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'voltage-oscilloscope-tc',
    linkedLabPreset: { uMax: 6, freq: 50, sv: 2, sh: 5 },
    title: {
      fr: 'Tension alternative sinusoïdale — Mesures à l’oscilloscope (Filière TCT)',
      ar: 'التوتر المتناوب الجيبي — القياسات براسم التذبذب (الجذع المشترك التكنولوجي TCT)',
    },
    context: {
      fr: 'Pour caractériser la tension sinusoïdale délivrée par un générateur basse fréquence (GBF), on la visualise à l’oscilloscope. Les réglages retenus sont : sensibilité verticale S_v = 2,0 V/div et vitesse de balayage horizontal S_h = 5,0 ms/div. L’oscillogramme stable montre une amplitude verticale de y_m = 3,0 divisions (de l’axe central jusqu’à une crête) et un motif périodique complet s’étendant sur x_T = 4,0 divisions horizontales.',
      ar: 'لتحديد مميزات توتر متناوب جيبي يمنحه مولد للترددات المنخفضة (GBF)، نعاينه على شاشة راسم التذبذب. ضُبط الجهاز على الحساسية الرأسية S_v = 2,0 V/div وسرعة الكسح الأفقي S_h = 5,0 ms/div. يُظهر الرسم التذبذبي وسعاً رأسياً قدره y_m = 3,0 تدريجات (من المحور المركزي نحو القمة) ويمتد دور كامل على x_T = 4,0 تدريجات أفقية.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer la tension maximale (amplitude) U_max et la tension crête-à-crête U_cc de ce signal sinusoïdal.',
          ar: 'احسب التوتر القصوي (الوسع) U_max والتوتر من القمة إلى القمة U_cc لهذه الإشارة الجيبية.',
        },
        hint: {
          fr: 'Utiliser U_max = S_v · y_m et U_cc = 2 · U_max.',
          ar: 'استعمل العلاقة U_max = S_v · y_m و U_cc = 2 · U_max.',
        },
        formula: 'U_{\\max} = S_v \\cdot y_m = 2{,}0 \\times 3{,}0 = 6{,}0\\ \\text{V} \\quad ; \\quad U_{cc} = 2 \\cdot U_{\\max} = 12{,}0\\ \\text{V}',
        solution: {
          fr: 'L’amplitude vaut U_max = S_v · y_m = 2,0 × 3,0 = 6,0 V. La tension crête-à-crête (entre le minimum et le maximum) vaut U_cc = 2 · U_max = 12,0 V.',
          ar: 'التوتر القصوي هو U_max = 2,0 × 3,0 = 6,0 V، والتوتر من القمة إلى القمة يساوي U_cc = 2 · U_max = 12,0 V.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Quelle valeur U_eff afficherait un voltmètre numérique en mode AC branché aux bornes du générateur ?',
          ar: 'ما القيمة الفعالة U_eff التي يشير إليها فولطمتر رقمي مضبوط على الوضع المتناوب AC ومربوط بين مربطي المولد؟',
        },
        hint: {
          fr: 'Un voltmètre en mode AC mesure la valeur efficace : U_eff = U_max / √2.',
          ar: 'يقيس الفولطمتر في الوضع المتناوب القيمة الفعالة: U_eff = U_max / √2.',
        },
        formula: 'U_{\\text{eff}} = \\frac{U_{\\max}}{\\sqrt{2}} = \\frac{6{,}0}{\\sqrt{2}} \\approx 4{,}24\\ \\text{V}',
        solution: {
          fr: 'Pour une tension sinusoïdale, la valeur efficace est reliée à la valeur maximale par U_eff = U_max / √2 = 6,0 / 1,414 ≈ 4,24 V.',
          ar: 'بالنسبة لتوتر جيبي ترتبط القيمة الفعالة بالقيمة القصوية بالعلاقة U_eff = U_max / √2 = 6,0 / 1,414 ≈ 4,24 V.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Déterminer la période T (en ms puis en s) et la fréquence f (en Hz) de cette tension alternative.',
          ar: 'حدد الدور T (بـ ms ثم بـ s) والتردد f (بـ Hz) لهذا التوتر المتناوب.',
        },
        hint: {
          fr: 'Calculer T = S_h · x_T, convertir en secondes (1 ms = 10⁻³ s), puis calculer f = 1 / T.',
          ar: 'احسب T = S_h · x_T، ثم حوّل إلى الثانية (1 ms = 10⁻³ s)، واحسب f = 1 / T.',
        },
        formula: 'T = S_h \\cdot x_T = 5{,}0 \\times 4{,}0 = 20\\ \\text{ms} = 0{,}020\\ \\text{s} \\implies f = \\frac{1}{T} = \\frac{1}{0{,}020} = 50\\ \\text{Hz}',
        solution: {
          fr: 'La période vaut T = S_h · x_T = 5,0 × 4,0 = 20 ms = 0,020 s. On en déduit la fréquence f = 1 / T = 1 / 0,020 = 50 Hz (identique à la fréquence du secteur au Maroc).',
          ar: 'يساوي الدور T = 5,0 × 4,0 = 20 ms = 0,020 s، ومنه التردد f = 1 / T = 1 / 0,020 = 50 Hz (وهو نفس تردد الشبكة الكهربائية بالمغرب).',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Un élève passe la sensibilité verticale à S_v′ = 1,0 V/div alors que l’écran ne comporte que 4 divisions au-dessus de l’axe central. Que se passe-t-il sur l’écran ? Justifier par le calcul.',
          ar: 'غيّر تلميذ الحساسية الرأسية إلى S_v′ = 1,0 V/div علماً أن الشاشة تتوفر على 4 تدريجات فقط فوق المحور المركزي. ماذا يلاحظ على الشاشة؟ علل بالحساب.',
        },
        hint: {
          fr: 'Calculer le nouveau nombre de divisions nécessaires y_m′ = U_max / S_v′ et comparer à 4 divisions.',
          ar: 'احسب عدد التدريجات اللازمة y_m′ = U_max / S_v′ وقارنها مع 4 تدريجات.',
        },
        formula: 'y_m\' = \\frac{U_{\\max}}{S_v\'} = \\frac{6{,}0}{1{,}0} = 6{,}0\\ \\text{div} > 4\\ \\text{div}',
        solution: {
          fr: 'Avec S_v′ = 1,0 V/div, les crêtes devraient atteindre y_m′ = 6,0 / 1,0 = 6,0 divisions, ce qui dépasse les 4 divisions disponibles : le signal sort de l’écran (crêtes coupées). Il faut donc conserver S_v = 2,0 V/div.',
          ar: 'مع S_v′ = 1,0 V/div ستحتاج القمة إلى y_m′ = 6,0 / 1,0 = 6,0 تدريجات، وهو ما يتجاوز 4 تدريجات المتاحة، فتخرج قمم المنحنى عن الشاشة؛ لذلك يجب الإبقاء على S_v = 2,0 V/div.',
        },
      },
    ],
  },

  // =========================================================================
  // 6. CHIMIE — La mole & constante d'Avogadro (2025 DS S2)
  // =========================================================================
  {
    id: 'ds-tc-2025-chimie-mole-avogadro',
    year: 2025,
    session: 'normale',
    semester: 'S2',
    levelTag: 'TC',
    streams: ['TCS', 'TCT'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'mole-avogadro-counter',
    linkedLabPreset: { species: 0, massG: 36 },
    title: {
      fr: 'La mole, masse molaire et constante d’Avogadro',
      ar: 'المول والكتلة المولية وثابتة أفوكادرو',
    },
    context: {
      fr: 'On pèse dans un bécher une masse m = 36,0 g d’eau pure H₂O liquide, de masse volumique ρ = 1,00 g/mL. On donne les masses molaires atomiques : M(H) = 1,0 g/mol, M(O) = 16,0 g/mol, M(Fe) = 56,0 g/mol et la constante d’Avogadro N_A = 6,02 × 10²³ mol⁻¹.',
      ar: 'نزن داخل كأس زجاجية كتلة m = 36,0 g من الماء الخالص H₂O السائل كتلته الحجمية ρ = 1,00 g/mL. نعطي الكتل المولية الذرية: M(H) = 1,0 g/mol و M(O) = 16,0 g/mol و M(Fe) = 56,0 g/mol وثابتة أفوكادرو N_A = 6,02 × 10²³ mol⁻¹.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer la masse molaire moléculaire M(H₂O) de l’eau, puis déterminer la quantité de matière n d’eau contenue dans le bécher.',
          ar: 'احسب الكتلة المولية الجزيئية للماء M(H₂O)، ثم حدد كمية مادة الماء n الموجودة في الكأس.',
        },
        hint: {
          fr: 'M(H₂O) = 2 · M(H) + M(O), puis appliquer n = m / M.',
          ar: 'لدينا M(H₂O) = 2 · M(H) + M(O)، ثم نطبق العلاقة n = m / M.',
        },
        formula: 'M(\\text{H}_2\\text{O}) = 2(1{,}0) + 16{,}0 = 18{,}0\\ \\text{g/mol} \\implies n = \\frac{m}{M} = \\frac{36{,}0}{18{,}0} = 2{,}00\\ \\text{mol}',
        solution: {
          fr: 'La masse molaire de l’eau vaut M(H₂O) = 2 × 1,0 + 16,0 = 18,0 g/mol. La quantité de matière correspondante est n = m / M = 36,0 / 18,0 = 2,00 mol.',
          ar: 'تساوي الكتلة المولية للماء M(H₂O) = 2 × 1,0 + 16,0 = 18,0 g/mol، ومنه كمية المادة هي n = m / M = 36,0 / 18,0 = 2,00 mol.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer le nombre N de molécules d’eau présentes dans cet échantillon de 36,0 g.',
          ar: 'احسب عدد جزيئات الماء N الموجودة في هذه العينة التي كتلتها 36,0 g.',
        },
        hint: {
          fr: 'Une mole contient N_A entités : N = n · N_A.',
          ar: 'يحتوي كل مول واحد على N_A دقيقة، إذن N = n · N_A.',
        },
        formula: 'N = n \\cdot N_A = 2{,}00 \\times 6{,}02 \\times 10^{23} = 1{,}204 \\times 10^{24}\\ \\text{molécules}',
        solution: {
          fr: 'Le nombre de molécules d’eau vaut N = n · N_A = 2,00 × 6,02 × 10²³ = 1,204 × 10²⁴ molécules.',
          ar: 'عدد جزيئات الماء هو N = n · N_A = 2,00 × 6,02 × 10²³ = 1,204 × 10²⁴ جزيئة.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Quel volume V (en mL) occupe cette masse d’eau liquide dans une éprouvette graduée ?',
          ar: 'ما الحجم V (بـ mL) الذي تشغله هذه الكتلة من الماء السائل في مخبار مدرج؟',
        },
        hint: {
          fr: 'Utiliser la définition de la masse volumique ρ = m / V, donc V = m / ρ.',
          ar: 'استعمل تعريف الكتلة الحجمية ρ = m / V، ومنه V = m / ρ.',
        },
        formula: 'V = \\frac{m}{\\rho} = \\frac{36{,}0}{1{,}00} = 36{,}0\\ \\text{mL}',
        solution: {
          fr: 'À partir de ρ = m / V, on obtient V = m / ρ = 36,0 / 1,00 = 36,0 mL.',
          ar: 'انطلاقاً من ρ = m / V نجد V = 36,0 / 1,00 = 36,0 mL.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Quelle masse m(Fe) de fer pur faudrait-il peser pour obtenir exactement le même nombre d’atomes de fer que de molécules d’eau (soit n = 2,00 mol) ?',
          ar: 'ما كتلة الحديد الخالص m(Fe) التي يجب وزنها للحصول على نفس عدد ذرات الحديد تماماً مثل عدد جزيئات الماء (أي n = 2,00 mol)؟',
        },
        hint: {
          fr: 'Même nombre d’entités implique même quantité de matière n = 2,00 mol : m(Fe) = n · M(Fe).',
          ar: 'نفس عدد الدقائق يعني نفس كمية المادة n = 2,00 mol، إذن m(Fe) = n · M(Fe).',
        },
        formula: 'm(\\text{Fe}) = n \\cdot M(\\text{Fe}) = 2{,}00 \\times 56{,}0 = 112\\ \\text{g}',
        solution: {
          fr: 'Pour avoir N = 1,204 × 10²⁴ atomes de fer, il faut n = 2,00 mol de fer, soit une masse m(Fe) = 2,00 × 56,0 = 112 g.',
          ar: 'للحصول على 2,00 mol من الحديد (نفس عدد الدقائق)، يجب وزن كتلة m(Fe) = 2,00 × 56,0 = 112 g.',
        },
      },
    ],
  },

  // =========================================================================
  // 7. CHIMIE — Concentration molaire, dissolution & dilution (2024 DS S2)
  // =========================================================================
  {
    id: 'ds-tc-2024-chimie-concentration-molaire',
    year: 2024,
    session: 'normale',
    semester: 'S2',
    levelTag: 'TC',
    streams: ['TCS', 'TCT'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'molar-concentration',
    linkedLabPreset: { mSolute: 8, V: 0.25 },
    title: {
      fr: 'Préparation d’une solution aqueuse par dissolution et par dilution',
      ar: 'تحضير محلول مائي بالذوبان وبالتخفيف — التركيز المولي والكتلي',
    },
    context: {
      fr: 'On prépare une solution aqueuse mère (S₀) d’hydroxyde de sodium NaOH en dissolvant une masse m = 8,0 g de pastilles de soude dans une fiole jaugée de volume V = 250 mL remplie d’eau distillée jusqu’au trait de jauge. On donne la masse molaire M(NaOH) = 40,0 g/mol.',
      ar: 'نحضّر محلولاً مائياً أماً (S₀) لهيدروكسيد الصوديوم NaOH بإذابة كتلة m = 8,0 g من أقراص الصودا في حوجلة معيارية حجمها V = 250 mL مملوءة بالماء المقطر إلى خط العيار. نعطي الكتلة المولية M(NaOH) = 40,0 g/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer la quantité de matière n de soluté NaOH dissous dans la fiole jaugée.',
          ar: 'احسب كمية مادة المذاب NaOH المذابة في الحوجلة المعيارية.',
        },
        hint: {
          fr: 'Appliquer n = m / M(NaOH).',
          ar: 'طبق العلاقة n = m / M(NaOH).',
        },
        formula: 'n = \\frac{m}{M(\\text{NaOH})} = \\frac{8{,}0}{40{,}0} = 0{,}20\\ \\text{mol}',
        solution: {
          fr: 'La quantité de matière de NaOH dissous vaut n = 8,0 / 40,0 = 0,20 mol.',
          ar: 'كمية مادة هيدروكسيد الصوديوم المذابة هي n = 8,0 / 40,0 = 0,20 mol.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la concentration molaire C₀ de la solution mère (S₀) en mol/L.',
          ar: 'احسب التركيز المولي C₀ للمحلول الأم (S₀) بوحدة mol/L.',
        },
        hint: {
          fr: 'Convertir le volume en litres : V = 250 mL = 0,25 L, puis calculer C₀ = n / V.',
          ar: 'حوّل الحجم إلى اللتر: V = 250 mL = 0,25 L، ثم احسب C₀ = n / V.',
        },
        formula: 'C_0 = \\frac{n}{V} = \\frac{0{,}20}{0{,}25} = 0{,}80\\ \\text{mol/L}',
        solution: {
          fr: 'Avec V = 0,25 L, la concentration molaire de (S₀) vaut C₀ = 0,20 / 0,25 = 0,80 mol/L.',
          ar: 'بما أن V = 0,25 L فإن التركيز المولي للمحلول الأم هو C₀ = 0,20 / 0,25 = 0,80 mol/L.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la concentration massique C_m de (S₀) en g/L et vérifier la relation C_m = C₀ · M.',
          ar: 'احسب التركيز الكتلي C_m للمحلول (S₀) بوحدة g/L وتحقق من العلاقة C_m = C₀ · M.',
        },
        hint: {
          fr: 'Calculer C_m = m / V puis comparer avec le produit C₀ · M(NaOH).',
          ar: 'احسب C_m = m / V ثم قارن النتيجة مع الجداء C₀ · M(NaOH).',
        },
        formula: 'C_m = \\frac{m}{V} = \\frac{8{,}0}{0{,}25} = 32{,}0\\ \\text{g/L} \\quad ; \\quad C_0 \\cdot M = 0{,}80 \\times 40{,}0 = 32{,}0\\ \\text{g/L}',
        solution: {
          fr: 'La concentration massique vaut C_m = m / V = 8,0 / 0,25 = 32,0 g/L. On vérifie bien que C₀ · M = 0,80 × 40,0 = 32,0 g/L.',
          ar: 'التركيز الكتلي هو C_m = 8,0 / 0,25 = 32,0 g/L، ونتحقق أن C₀ · M = 0,80 × 40,0 = 32,0 g/L.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'On souhaite préparer par dilution un volume V₁ = 200 mL d’une solution fille (S₁) de concentration C₁ = 0,20 mol/L. Calculer le volume V_p de solution mère (S₀) à prélever et le facteur de dilution F.',
          ar: 'نريد تحضير حجم V₁ = 200 mL من محلول مخفف (S₁) تركيزه C₁ = 0,20 mol/L انطلاقاً من (S₀). احسب الحجم V_p الواجب أخذه من المحلول الأم ومعامل التخفيف F.',
        },
        hint: {
          fr: 'Au cours d’une dilution, la quantité de matière de soluté se conserve : C₀ · V_p = C₁ · V₁, et F = C₀ / C₁.',
          ar: 'أثناء التخفيف تنحفظ كمية مادة المذاب: C₀ · V_p = C₁ · V₁، ومعامل التخفيف هو F = C₀ / C₁.',
        },
        formula: 'V_p = \\frac{C_1 \\cdot V_1}{C_0} = \\frac{0{,}20 \\times 200}{0{,}80} = 50{,}0\\ \\text{mL} \\quad ; \\quad F = \\frac{C_0}{C_1} = 4',
        solution: {
          fr: 'Par conservation de la matière lors de la dilution : C₀ · V_p = C₁ · V₁ ⇒ V_p = (0,20 × 200) / 0,80 = 50,0 mL à prélever avec une pipette jaugée. Le facteur de dilution vaut F = C₀ / C₁ = 0,80 / 0,20 = 4 (dilution au quart).',
          ar: 'بانحفاظ كمية المادة أثناء التخفيف نجد C₀ · V_p = C₁ · V₁ ومنه V_p = (0,20 × 200) / 0,80 = 50,0 mL. ومعامل التخفيف هو F = C₀ / C₁ = 4.',
        },
      },
    ],
  },

  // =========================================================================
  // 8. CHIMIE (TCS) — Modélisation d'une transformation & bilan de matière (2022 DS S2)
  // =========================================================================
  {
    id: 'ds-tc-2022-chimie-bilan-matiere-tcs',
    year: 2022,
    session: 'normale',
    semester: 'S2',
    levelTag: 'TC',
    streams: ['TCS'],
    domain: 'Chimie',
    points: 7.0,
    durationMin: 45,
    linkedLabId: 'chemical-stoichiometry-bilan',
    linkedLabPreset: { nA: 2, nB: 3 },
    title: {
      fr: 'Modélisation d’une transformation chimique — Avancement et bilan de matière (TCS)',
      ar: 'نمذجة التحول الكيميائي — التقدم وحصيلة المادة (الجذع المشترك العلمي TCS)',
    },
    context: {
      fr: 'Dans un réacteur fermé, on réalise la combustion complète du méthane CH₄(g) dans le dioxygène O₂(g), produisant du dioxyde de carbone CO₂(g) et de l’eau liquide H₂O(l). À l’état initial, le mélange contient n₀(CH₄) = 2,0 mol de méthane et n₀(O₂) = 3,0 mol de dioxygène. On donne le volume molaire des gaz dans les conditions de l’expérience : V_m = 24,0 L/mol.',
      ar: 'ننجز داخل مفاعل مغلق الاحتراق الكامل لغاز الميثان CH₄(g) في ثنائي الأوكسجين O₂(g)، فينتج ثنائي أوكسيد الكربون CO₂(g) والماء السائل H₂O(l). يحتوي الخليط البدئي على n₀(CH₄) = 2,0 mol من الميثان و n₀(O₂) = 3,0 mol من ثنائي الأوكسجين. نعطي الحجم المولي للغازات في ظروف التجربة: V_m = 24,0 L/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Écrire et équilibrer l’équation chimique de la combustion complète du méthane en respectant la conservation des éléments et des charges.',
          ar: 'اكتب ووازن المعادلة الكيميائية للاحتراق الكامل للميثان مع احترام قانون انحفاظ الذرات.',
        },
        hint: {
          fr: 'Équilibrer d’abord le carbone C, puis l’hydrogène H, et enfin l’oxygène O.',
          ar: 'وازن أولاً ذرات الكربون C ثم الهيدروجين H وأخيراً الأوكسجين O.',
        },
        formula: '\\text{CH}_4(g) + 2\\,\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) + 2\\,\\text{H}_2\\text{O}(l)',
        solution: {
          fr: 'La conservation des atomes (1 C, 4 H et 4 O de chaque côté) conduit à l’équation équilibrée : CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l).',
          ar: 'انحفاظ الذرات (1 C و 4 H و 4 O في كل طرف) يعطي المعادلة المتوازنة: CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 2.0,
        prompt: {
          fr: 'À l’aide du tableau d’avancement, déterminer l’avancement maximal x_max et identifier le réactif limitant. Le mélange initial est-il stœchiométrique ?',
          ar: 'باستعمال جدول التقدم، حدد التقدم الأقصى x_max والمتفاعل المحد. هل الخليط البدئي ستوكيومتري؟',
        },
        hint: {
          fr: 'Comparer n₀(CH₄) / 1 et n₀(O₂) / 2 : la plus petite valeur donne x_max et le réactif limitant.',
          ar: 'قارن بين n₀(CH₄) / 1 و n₀(O₂) / 2؛ القيمة الأصغر تحدد x_max والمتفاعل المحد.',
        },
        formula: '\\frac{n_0(\\text{CH}_4)}{1} = 2{,}0\\ \\text{mol} > \\frac{n_0(\\text{O}_2)}{2} = 1{,}5\\ \\text{mol} \\implies x_{\\max} = 1{,}5\\ \\text{mol}',
        solution: {
          fr: 'Si CH₄ est limitant : 2,0 − x₁ = 0 ⇒ x₁ = 2,0 mol. Si O₂ est limitant : 3,0 − 2x₂ = 0 ⇒ x₂ = 1,5 mol. Comme x₂ < x₁, le dioxygène O₂ est le réactif limitant et x_max = 1,5 mol. Les deux rapports étant différents, le mélange initial n’est pas stœchiométrique.',
          ar: 'إذا كان CH₄ محدّاً نجد x₁ = 2,0 mol، وإذا كان O₂ محدّاً نجد x₂ = 1,5 mol. بما أن x₂ < x₁ فإن O₂ هو المتفاعل المحد و x_max = 1,5 mol، والخليط البدئي غير ستوكيومتري.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 2.0,
        prompt: {
          fr: 'Établir le bilan de matière complet (en moles) de toutes les espèces présentes dans le réacteur à l’état final.',
          ar: 'أعط حصيلة المادة الكاملة (بالمول) لجميع الأنواع الكيميائية الموجودة في المفاعل عند الحالة النهائية.',
        },
        hint: {
          fr: 'Remplacer x par x_max = 1,5 mol dans chaque colonne du tableau d’avancement.',
          ar: 'عوّض x بـ x_max = 1,5 mol في كل عمود من جدول التقدم.',
        },
        formula: 'n_f(\\text{CH}_4) = 0{,}5\\ \\text{mol} \\; ; \\; n_f(\\text{O}_2) = 0 \\; ; \\; n_f(\\text{CO}_2) = 1{,}5\\ \\text{mol} \\; ; \\; n_f(\\text{H}_2\\text{O}) = 3{,}0\\ \\text{mol}',
        solution: {
          fr: 'À l’état final (x = x_max = 1,5 mol) : n_f(CH₄) = 2,0 − 1,5 = 0,5 mol (en excès) ; n_f(O₂) = 3,0 − 2(1,5) = 0 mol ; n_f(CO₂) = 1,5 mol ; n_f(H₂O) = 2 × 1,5 = 3,0 mol.',
          ar: 'في الحالة النهائية (x_max = 1,5 mol): n_f(CH₄) = 0,5 mol (متفاعل وفير)، و n_f(O₂) = 0 mol، و n_f(CO₂) = 1,5 mol، و n_f(H₂O) = 3,0 mol.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Calculer le volume de dioxyde de carbone V(CO₂) formé à l’état final ainsi que le volume total de gaz restant dans le réacteur.',
          ar: 'احسب حجم غاز ثنائي أوكسيد الكربون V(CO₂) المتكون في الحالة النهائية وكذلك الحجم الكلي للغازات المتبقية في المفاعل.',
        },
        hint: {
          fr: 'Utiliser V(CO₂) = n_f(CO₂) · V_m. Les gaz finaux sont le CH₄ restant et le CO₂ formé (H₂O est liquide).',
          ar: 'استعمل V(CO₂) = n_f(CO₂) · V_m. الغازات النهائية هي CH₄ المتبقي و CO₂ المتكون (بينما الماء سائل).',
        },
        formula: 'V(\\text{CO}_2) = 1{,}5 \\times 24{,}0 = 36{,}0\\ \\text{L} \\quad ; \\quad V_{\\text{gaz}} = (0{,}5 + 1{,}5) \\times 24{,}0 = 48{,}0\\ \\text{L}',
        solution: {
          fr: 'Le volume de CO₂ produit vaut V(CO₂) = 1,5 × 24,0 = 36,0 L. Les espèces gazeuses finales sont CH₄ (0,5 mol) et CO₂ (1,5 mol), soit n_gaz = 2,0 mol et V_gaz = 2,0 × 24,0 = 48,0 L.',
          ar: 'حجم CO₂ المتكون هو V(CO₂) = 1,5 × 24,0 = 36,0 L. والأنواع الغازية المتبقية هي CH₄ (0,5 mol) و CO₂ (1,5 mol)، أي مجموع 2,0 mol وحجم كلي V_gaz = 2,0 × 24,0 = 48,0 L.',
        },
      },
    ],
  },
];
