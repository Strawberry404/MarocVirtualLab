import { LabDefinition } from '../../types/lab';

export const WAVES_NUCLEAR_LABS: LabDefinition[] = [
  {
    id: 'mechanical-wave',
    curriculumId: '2bac-phys-ondes-mecaniques-periodiques',
    batch: 5,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Ondes',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Onde mécanique progressive périodique', ar: 'الموجة الميكانيكية المتوالية الدورية' },
    subtitle: { fr: 'Célérité v, longueur d’onde λ = v/N et déphasage', ar: 'سرعة الانتشار v، طول الموجة λ = v/N وتوافق الطور' },
    hypothesis: {
      fr: 'La longueur d’onde λ est la distance parcourue par l’onde pendant une période T : λ = v · T = v / N.',
      ar: 'طول الموجة λ هو المسافة التي تقطعها الموجة خلال دور واحد T.',
    },
    equations: ['λ = v · T = v / N', 'y(x, t) = A · sin(2π(t/T - x/λ))', 'Δφ = 2π · d / λ'],
    assumptions: {
      fr: 'Propagation unidimensionnelle sans amortissement ni réflexion aux extrémités.',
      ar: 'انتشار أحادي البعد دون خمود ودون انعكاس.',
    },
    params: [
      { key: 'v', label: { fr: 'Célérité v', ar: 'سرعة الانتشار v' }, symbol: 'v', unit: 'm/s', min: 1, max: 12, step: 0.5, defaultValue: 4 },
      { key: 'N', label: { fr: 'Fréquence N', ar: 'التردد N' }, symbol: 'N', unit: 'Hz', min: 0.5, max: 5, step: 0.25, defaultValue: 1.5 },
      { key: 'A', label: { fr: 'Amplitude A', ar: 'الوسع A' }, symbol: 'A', unit: 'cm', min: 5, max: 35, step: 5, defaultValue: 20 },
    ],
    scenarios: [
      {
        id: 'wave-std',
        label: { fr: 'Onde standard (λ ≈ 2.7 m)', ar: 'موجة عادية' },
        description: { fr: 'v = 4 m/s, N = 1.5 Hz.', ar: 'v = 4 m/s, N = 1.5 Hz.' },
        params: { v: 4, N: 1.5, A: 20 },
      },
      {
        id: 'wave-fast',
        label: { fr: 'Haute fréquence (4 Hz)', ar: 'تردد عال (4 Hz)' },
        description: { fr: 'Observer la diminution de λ.', ar: 'ملاحظة نقصان طول الموجة λ.' },
        params: { v: 4, N: 4, A: 20 },
      },
    ],
    compute: (p, simTime) => {
      const T = 1 / p.N;
      const lambda = p.v / p.N;
      const xMax = Math.max(lambda * 3, 6);
      const data = Array.from({ length: 101 }, (_, i) => {
        const x = (i / 100) * xMax;
        return { x, y: (p.A / 100) * Math.sin(2 * Math.PI * (simTime / T - x / lambda)) };
      });
      return {
        outputs: [
          { label: { fr: 'Longueur d’onde', ar: 'طول الموجة' }, symbol: 'λ', value: lambda.toFixed(2), unit: 'm', accent: 'sky' },
          { label: { fr: 'Période', ar: 'الدور' }, symbol: 'T', value: T.toFixed(2), unit: 's', accent: 'amber' },
        ],
        graph: {
          title: { fr: 'Aspect instantané de la corde y(x, t)', ar: 'مظهر الحبل y(x, t)' },
          xLabel: 'x (m)',
          yLabel: 'y (m)',
          xMin: 0,
          xMax,
          yMin: -0.4,
          yMax: 0.4,
          series: [{ label: 'y(x)', color: '#38bdf8', data }],
          markers: [{ x: lambda, label: `λ=${lambda.toFixed(1)}m`, color: '#fbbf24' }],
        },
      };
    },
  },
  {
    id: 'radioactive-decay',
    curriculumId: '2bac-phys-decroissance-radioactive',
    batch: 5,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Nucléaire',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Décroissance radioactive & Demi-vie t₁/₂', ar: 'التناقص الإشعاعي وعمر النصف t₁/₂' },
    subtitle: { fr: 'Loi statistique N(t) = N₀ · e^(-λt) et activité A(t)', ar: 'القانون الإحصائي N(t) والنشاط الإشعاعي A(t)' },
    hypothesis: {
      fr: 'La moitié des noyaux radioactifs présents se désintègre après chaque durée égale à la demi-vie t₁/₂.',
      ar: 'نصف النوى المشعة تتفتت بعد مرور كل مدة تساوي عمر النصف t₁/₂.',
    },
    equations: ['N(t) = N₀ · e^(-λt)', 't₁/₂ = ln(2) / λ', 'a(t) = λ · N(t)'],
    assumptions: {
      fr: 'Désintégration aléatoire, spontanée, inéluctable et indépendante des conditions extérieures.',
      ar: 'تفتت عشوائي وتلقائي وحتمي ومستقل عن الظروف الخارجية.',
    },
    params: [
      { key: 'N0', label: { fr: 'Noyaux initiaux', ar: 'عدد النوى البدئي' }, symbol: 'N₀', unit: 'noyaux', min: 20, max: 120, step: 10, defaultValue: 80 },
      { key: 'tHalf', label: { fr: 'Demi-vie t₁/₂', ar: 'عمر النصف t₁/₂' }, symbol: 't₁/₂', unit: 's', min: 2, max: 15, step: 1, defaultValue: 5 },
    ],
    scenarios: [
      {
        id: 'nuc-fast',
        label: { fr: 'Désintégration rapide (3 s)', ar: 'تفتت سريع (3 s)' },
        description: { fr: 'Constante λ élevée.', ar: 'ثابتة نشاط إشعاعي λ مرتفعة.' },
        params: { N0: 80, tHalf: 3 },
      },
      {
        id: 'nuc-slow',
        label: { fr: 'Demi-vie longue (12 s)', ar: 'عمر نصف طويل (12 s)' },
        description: { fr: 'Décroissance lente, 50 % restants à 12 s.', ar: 'تناقص بطيء.' },
        params: { N0: 80, tHalf: 12 },
      },
    ],
    compute: (p, simTime) => {
      const lam = Math.LN2 / p.tHalf;
      const tMax = p.tHalf * 4.5;
      const tNow = simTime % tMax;
      const Nnow = p.N0 * Math.exp(-lam * tNow);
      const data = Array.from({ length: 61 }, (_, i) => {
        const t = (i / 60) * tMax;
        return { x: t, y: p.N0 * Math.exp(-lam * t) };
      });
      return {
        outputs: [
          { label: { fr: 'Constante radioactive', ar: 'ثابتة النشاط الإشعاعي' }, symbol: 'λ', value: lam.toFixed(3), unit: 's⁻¹', accent: 'amber' },
          { label: { fr: 'Noyaux restants (théo)', ar: 'النوى المتبقية' }, symbol: 'N(t)', value: Math.round(Nnow).toString(), unit: '', accent: 'sky' },
          { label: { fr: 'Activité', ar: 'النشاط' }, symbol: 'a(t)', value: (lam * Nnow).toFixed(1), unit: 'Bq', accent: 'rose' },
        ],
        graph: {
          title: { fr: 'Courbe de décroissance N(t)', ar: 'منحنى التناقص N(t)' },
          xLabel: 't (s)',
          yLabel: 'N',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax: p.N0 * 1.05,
          series: [{ label: 'N(t)', color: '#fbbf24', data }],
          markers: [
            { x: p.tHalf, label: `t₁/₂=${p.tHalf}s`, color: '#38bdf8' },
            { y: p.N0 / 2, label: 'N₀/2', color: '#475569' },
          ],
        },
      };
    },
  },
  {
    id: 'primary-circuit',
    curriculumId: '4ap-ev-circuit-electrique-simple',
    batch: 5,
    cycle: 'Primaire',
    levels: ['4AP', '5AP', '6AP', '1AC'],
    semester: 'S1',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: { fr: 'Circuit électrique simple — Conducteurs & Isolants', ar: 'الدارة الكهربائية البسيطة — الموصلات والعوازل' },
    subtitle: { fr: 'Tester différents matériaux pour fermer le circuit de l’ampoule', ar: 'اختبار مواد مختلفة لغلق الدارة وإضاءة المصباح' },
    hypothesis: {
      fr: 'Seuls les matériaux conducteurs (métaux, eau salée) laissent passer le courant électrique et allument la lampe.',
      ar: 'فقط المواد الموصلة (الفلزات، الماء المالح) تسمح بمرور التيار وإضاءة المصباح.',
    },
    equations: ['Circuit fermé + conducteur → lampe allumée', 'Circuit ouvert ou isolant → lampe éteinte'],
    assumptions: {
      fr: 'Pile plate 4.5 V en bon état, lampe adaptée.',
      ar: 'عمود مسطح 4.5 V سليم ومصباح ملائم.',
    },
    params: [
      {
        key: 'material',
        label: { fr: 'Matériau testé', ar: 'المادة المختبرة' },
        symbol: 'Mat',
        unit: '',
        min: 0,
        max: 4,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Cuivre (conducteur)', ar: 'نحاس (موصل)' } },
          { value: 1, label: { fr: 'Fer (conducteur)', ar: 'حديد (موصل)' } },
          { value: 2, label: { fr: 'Plastique (isolant)', ar: 'بلاستيك (عازل)' } },
          { value: 3, label: { fr: 'Bois sec (isolant)', ar: 'خشب جاف (عازل)' } },
          { value: 4, label: { fr: 'Verre (isolant)', ar: 'زجاج (عازل)' } },
        ],
      },
      {
        key: 'closed',
        label: { fr: 'Interrupteur', ar: 'قاطع التيار' },
        symbol: 'K',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 1, label: { fr: 'Fermé', ar: 'مغلق' } },
          { value: 0, label: { fr: 'Ouvert', ar: 'مفتوح' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'pc-cu',
        label: { fr: 'Tester le Cuivre', ar: 'اختبار النحاس' },
        description: { fr: 'La lampe s’allume immédiatement.', ar: 'المصباح يضيء فوراً.' },
        params: { material: 0, closed: 1 },
      },
      {
        id: 'pc-pl',
        label: { fr: 'Tester le Plastique', ar: 'اختبار البلاستيك' },
        description: { fr: 'La lampe reste éteinte.', ar: 'المصباح يبقى مطفأ.' },
        params: { material: 2, closed: 1 },
      },
    ],
    compute: (p) => {
      const isConductor = p.material === 0 || p.material === 1;
      const lit = p.closed === 1 && isConductor;
      const rEq = p.material === 0 ? 15 : 18; // Ω (lampe + fil conducteur)
      const uPile = 4.5;
      const iNow = lit ? (uPile / rEq) * 1000 : 0;
      const data = Array.from({ length: 13 }, (_, k) => {
        const u = k * 0.5;
        return { x: u, y: lit ? (u / rEq) * 1000 : 0 };
      });
      return {
        outputs: [
          { label: { fr: 'Type de matériau', ar: 'نوع المادة' }, symbol: 'Type', value: isConductor ? 'Conducteur' : 'Isolant', unit: '', accent: isConductor ? 'emerald' : 'rose' },
          { label: { fr: 'État de la lampe', ar: 'حالة المصباح' }, symbol: 'L', value: lit ? 'Allumée' : 'Éteinte', unit: '', accent: lit ? 'amber' : 'sky' },
        ],
        statusNote: lit ? { fr: 'Le courant circule !', ar: 'التيار يمر!' } : { fr: 'Pas de courant', ar: 'لا يوجد تيار' },
        graph: {
          title: { fr: 'Intensité du courant I(U) selon le matériau et l’interrupteur', ar: 'شدة التيار I(U) حسب المادة وقاطع التيار' },
          xLabel: 'U (V)',
          yLabel: 'I (mA)',
          xMin: 0,
          xMax: 6,
          yMin: 0,
          yMax: 420,
          series: [
            {
              label: lit ? 'I(U) — Circuit fermé' : 'I(U) = 0 (Ouvert / Isolant)',
              color: lit ? '#34d399' : '#fb7185',
              data,
            },
          ],
          markers: [
            { x: uPile, y: iNow, label: `U=4,5 V (${iNow.toFixed(0)} mA)`, color: '#fbbf24' },
          ],
        },
      };
    },
  },
  {
    id: 'states-of-matter',
    curriculumId: '1ac-phys-changements-etat',
    batch: 5,
    cycle: 'Collège',
    levels: ['2AP', '4AP', '1AC'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'États de la matière & Changements d’état de l’eau', ar: 'حالات المادة وتحولات حالة الماء' },
    subtitle: { fr: 'Solide, liquide, gaz et paliers de température (0 °C et 100 °C)', ar: 'صلب، سائل، غاز وثبات درجة الحرارة (0°C و 100°C)' },
    hypothesis: {
      fr: 'Pendant la fusion (0 °C) et l’ébullition (100 °C) de l’eau pure, la température reste constante.',
      ar: 'أثناء انصهار (0°C) وغليان (100°C) الماء الخالص، تبقى درجة الحرارة ثابتة.',
    },
    equations: ['T < 0 °C : Solide (glace)', '0 °C < T < 100 °C : Liquide', 'T > 100 °C : Gaz (vapeur)'],
    assumptions: {
      fr: 'Eau pure à la pression atmosphérique normale P₀ = 1 013 hPa.',
      ar: 'ماء خالص تحت الضغط الجوي العادي P₀ = 1013 hPa.',
    },
    params: [
      { key: 'temp', label: { fr: 'Température T', ar: 'درجة الحرارة T' }, symbol: 'T', unit: '°C', min: -20, max: 120, step: 2, defaultValue: 25 },
    ],
    scenarios: [
      {
        id: 'st-ice',
        label: { fr: 'Glace (-12 °C)', ar: 'جليد (-12 °C)' },
        description: { fr: 'Particules ordonnées et serrées.', ar: 'جزيئات مرتبة ومتقاربة.' },
        params: { temp: -12 },
      },
      {
        id: 'st-liq',
        label: { fr: 'Eau liquide (30 °C)', ar: 'ماء سائل (30 °C)' },
        description: { fr: 'Particules mobiles qui glissent.', ar: 'جزيئات متحركة ومنزلقة.' },
        params: { temp: 30 },
      },
      {
        id: 'st-gas',
        label: { fr: 'Vapeur d’eau (115 °C)', ar: 'بخار الماء (115 °C)' },
        description: { fr: 'Agitation rapide dans tout le volume.', ar: 'حركة سريعة تملأ كل الحجم.' },
        params: { temp: 115 },
      },
    ],
    compute: (p) => {
      const state =
        p.temp < 0
          ? { fr: 'Solide (glace)', ar: 'صلب (جليد)' }
          : p.temp === 0
            ? { fr: 'Palier de fusion (0 °C)', ar: 'عتبة الانصهار (0°C)' }
            : p.temp < 100
              ? { fr: 'Liquide', ar: 'سائل' }
              : p.temp === 100
                ? { fr: 'Palier d’ébullition (100 °C)', ar: 'عتبة الغليان (100°C)' }
                : { fr: 'Gaz (vapeur)', ar: 'غاز (بخار)' };

      const curveData = [
        { x: 0, y: -20 },
        { x: 1, y: 0 },
        { x: 3, y: 0 },
        { x: 6, y: 100 },
        { x: 9, y: 100 },
        { x: 10, y: 120 },
      ];
      return {
        outputs: [
          { label: { fr: 'Température', ar: 'درجة الحرارة' }, symbol: 'T', value: p.temp.toFixed(0), unit: '°C', accent: p.temp >= 100 ? 'rose' : p.temp <= 0 ? 'sky' : 'emerald' },
          { label: { fr: 'État physique', ar: 'الحالة الفيزيائية' }, symbol: 'État', value: state.fr, unit: '', accent: 'amber' },
        ],
        statusNote: state,
        graph: {
          title: { fr: 'Courbe de chauffage de l’eau pure', ar: 'منحنى تسخين الماء الخالص' },
          xLabel: 't (min)',
          yLabel: 'T (°C)',
          xMin: 0,
          xMax: 10,
          yMin: -25,
          yMax: 125,
          series: [{ label: 'T(t)', color: '#fb7185', data: curveData }],
          markers: [
            { y: 0, label: '0°C', color: '#38bdf8' },
            { y: 100, label: '100°C', color: '#fbbf24' },
          ],
        },
      };
    },
  },
];
