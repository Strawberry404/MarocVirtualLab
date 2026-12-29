import { LabDefinition } from '../types/lab';

export const EXTRA_LABS: LabDefinition[] = [
  {
    id: 'resistor-association',
    curriculumId: 'tc-phys-association-conducteurs-ohmiques',
    batch: 1,
    cycle: 'Lycée',
    levels: ['1AC', 'TC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Association des conducteurs ohmiques (Série & Parallèle)', ar: 'تجميع الموصلات الأومية (على التوالي وعلى التوازي)' },
    subtitle: { fr: 'Calcul et mesure de la résistance équivalente Req', ar: 'حساب وقياس المقاومة المكافئة Req' },
    hypothesis: {
      fr: 'En série, Req s’additionne (Req = R₁ + R₂) ; en dérivation, l’inverse s’additionne (1/Req = 1/R₁ + 1/R₂).',
      ar: 'على التوالي، تزداد المقاومة المكافئة (Req = R₁ + R₂)؛ على التوازي، تنقص وتكون أصغر من أصغر مقاومة.',
    },
    equations: ['Série : Req = R₁ + R₂', 'Dérivation : Req = (R₁·R₂) / (R₁ + R₂)', 'I = U / Req'],
    assumptions: {
      fr: 'Conducteurs ohmiques idéaux, fils de connexion de résistance négligeable.',
      ar: 'موصلات أومية مثالية، أسلاك توصيل مهملة المقاومة.',
    },
    params: [
      { key: 'R1', label: { fr: 'Résistance R₁', ar: 'المقاومة R₁' }, symbol: 'R₁', unit: 'Ω', min: 20, max: 500, step: 10, defaultValue: 100 },
      { key: 'R2', label: { fr: 'Résistance R₂', ar: 'المقاومة R₂' }, symbol: 'R₂', unit: 'Ω', min: 20, max: 500, step: 10, defaultValue: 200 },
      { key: 'U', label: { fr: 'Tension U', ar: 'التوتر U' }, symbol: 'U', unit: 'V', min: 2, max: 24, step: 1, defaultValue: 12 },
      {
        key: 'config',
        label: { fr: 'Type de montage', ar: 'نوع التركيب' },
        symbol: 'Cfg',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Série', ar: 'توالي' } },
          { value: 1, label: { fr: 'Parallèle', ar: 'توازي' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'ra-series',
        label: { fr: 'Série (100 + 200 Ω)', ar: 'توالي (100 + 200 Ω)' },
        description: { fr: 'Req = 300 Ω, courant unique I = 40 mA.', ar: 'Req = 300 Ω، نفس الشدة I.' },
        params: { R1: 100, R2: 200, U: 12, config: 0 },
      },
      {
        id: 'ra-par',
        label: { fr: 'Parallèle (100 // 200 Ω)', ar: 'توازي (100 // 200 Ω)' },
        description: { fr: 'Req = 66.7 Ω, courant total plus fort.', ar: 'Req = 66.7 Ω، شدة كلية أكبر.' },
        params: { R1: 100, R2: 200, U: 12, config: 1 },
      },
    ],
    compute: (p) => {
      const Req = p.config === 0 ? p.R1 + p.R2 : (p.R1 * p.R2) / (p.R1 + p.R2);
      const I = p.U / Req;
      const data = Array.from({ length: 21 }, (_, i) => {
        const u = (i / 20) * 24;
        return { x: (u / Req) * 1000, y: u };
      });
      return {
        outputs: [
          { label: { fr: 'Résistance équivalente', ar: 'المقاومة المكافئة' }, symbol: 'Req', value: Req.toFixed(1), unit: 'Ω', accent: 'amber' },
          { label: { fr: 'Courant principal', ar: 'التيار الرئيسي' }, symbol: 'I', value: (I * 1000).toFixed(1), unit: 'mA', accent: 'sky' },
        ],
        graph: {
          title: { fr: 'Caractéristique globale U = Req · I', ar: 'المميزة الإجمالية U = Req · I' },
          xLabel: 'I (mA)',
          yLabel: 'U (V)',
          xMin: 0,
          xMax: (24 / Req) * 1000,
          yMin: 0,
          yMax: 25,
          series: [{ label: p.config === 0 ? 'Série' : 'Parallèle', color: '#38bdf8', data }],
        },
      };
    },
  },
  {
    id: 'amplitude-modulation',
    curriculumId: '2bac-phys-modulation-amplitude',
    batch: 1,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P2',
    mode: 'Hybride',
    status: 'to-verify',
    title: { fr: 'Modulation d’amplitude (AM)', ar: 'تضمين الوسع (AM)' },
    subtitle: { fr: 'Taux de modulation m, porteuse et prévention de la surmodulation', ar: 'نسبة التضمين m، الموجة الحاملة وتفادي التضمين المفرط' },
    hypothesis: {
      fr: 'Pour une modulation de bonne qualité sans surmodulation, le taux de modulation doit vérifier m = Sm / U₀ < 1.',
      ar: 'للحصول على تضمين جيد دون تشويه، يجب أن تتحقق العلاقة m = Sm / U₀ < 1.',
    },
    equations: ['u(t) = A · [1 + m · cos(2πfs·t)] · cos(2πfp·t)', 'm = Sm / U₀ = (Umax - Umin) / (Umax + Umin)'],
    assumptions: {
      fr: 'Signal modulant sinusoïdal de fréquence fs très inférieure à celle de la porteuse fp.',
      ar: 'إشارة مضمنة جيبية ترددها fs أصغر بكثير من تردد الحاملة fp.',
    },
    params: [
      { key: 'm', label: { fr: 'Taux de modulation m', ar: 'نسبة التضمين m' }, symbol: 'm', unit: '', min: 0.1, max: 1.5, step: 0.05, defaultValue: 0.6 },
      { key: 'ratio', label: { fr: 'Rapport fp / fs', ar: 'النسبة fp / fs' }, symbol: 'fp/fs', unit: '', min: 6, max: 20, step: 2, defaultValue: 12 },
    ],
    scenarios: [
      {
        id: 'am-good',
        label: { fr: 'Bonne modulation (m = 0.6)', ar: 'تضمين جيد (m = 0.6)' },
        description: { fr: 'Enveloppe sinusoïdale fidèle.', ar: 'غلاف جيبي واضح وسليم.' },
        params: { m: 0.6, ratio: 12 },
      },
      {
        id: 'am-over',
        label: { fr: 'Surmodulation (m = 1.3)', ar: 'تضمين مفرط (m = 1.3)' },
        description: { fr: 'Distorsion de l’enveloppe.', ar: 'تشوه الغلاف عند الصفر.' },
        params: { m: 1.3, ratio: 12 },
      },
    ],
    compute: (p) => {
      const data = Array.from({ length: 161 }, (_, i) => {
        const t = i / 160;
        const env = 1 + p.m * Math.cos(2 * Math.PI * 2 * t);
        return { x: t, y: env * Math.cos(2 * Math.PI * 2 * p.ratio * t) };
      });
      const envData = Array.from({ length: 161 }, (_, i) => {
        const t = i / 160;
        return { x: t, y: 1 + p.m * Math.cos(2 * Math.PI * 2 * t) };
      });
      const quality = p.m < 1 ? { fr: 'Modulation de qualité (m < 1)', ar: 'تضمين جيد (m < 1)' } : { fr: 'Surmodulation ! (m ≥ 1)', ar: 'تضمين مفرط! (m ≥ 1)' };
      return {
        outputs: [
          { label: { fr: 'Taux de modulation', ar: 'نسبة التضمين' }, symbol: 'm', value: p.m.toFixed(2), unit: '', accent: p.m < 1 ? 'emerald' : 'rose' },
          { label: { fr: 'Qualité', ar: 'الجودة' }, symbol: 'État', value: p.m < 1 ? 'Valide' : 'Distordu', unit: '', accent: p.m < 1 ? 'sky' : 'rose' },
        ],
        statusNote: quality,
        graph: {
          title: { fr: 'Signal modulé u(t) et enveloppe', ar: 'الإشارة المضمنة u(t) والغلاف' },
          xLabel: 't / T',
          yLabel: 'u(t)',
          xMin: 0,
          xMax: 1,
          yMin: -2.6,
          yMax: 2.6,
          series: [
            { label: 'u(t)', color: '#38bdf8', data },
            { label: 'Enveloppe', color: '#fbbf24', data: envData, dashed: true },
          ],
        },
      };
    },
  },
  {
    id: 'prism-dispersion',
    curriculumId: '2ac-phys-dispersion-lumiere',
    batch: 2,
    cycle: 'Collège',
    levels: ['4AP', '2AC', '2BAC'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Dispersion de la lumière blanche par un prisme', ar: 'تبدد الضوء الأبيض بواسطة موشور' },
    subtitle: { fr: 'Loi de Snell-Descartes et dépendance de l’indice n(λ)', ar: 'قانون سنيل-ديكارت وتغير معامل الانكسار n(λ)' },
    hypothesis: {
      fr: 'Le prisme dévie davantage les courtes longueurs d’onde (violet) que les grandes longueurs d’onde (rouge).',
      ar: 'الموشور يحرف الموجات القصيرة (البنفسجي) أكثر من الموجات الطويلة (الأحمر).',
    },
    equations: ['n(λ) · sin r = sin i', 'n(λ) = A + B / λ²  (Cauchy)', 'D = i + i′ - A'],
    assumptions: {
      fr: 'Prisme en verre flint d’angle au sommet A dans l’air (n_air ≈ 1).',
      ar: 'موشور من الزجاج بزاوية رأس A في الهواء.',
    },
    params: [
      { key: 'i', label: { fr: 'Angle d’incidence i', ar: 'زاوية الورود i' }, symbol: 'i', unit: '°', min: 25, max: 75, step: 1, defaultValue: 45 },
      { key: 'A', label: { fr: 'Angle du prisme A', ar: 'زاوية الموشور A' }, symbol: 'A', unit: '°', min: 30, max: 65, step: 5, defaultValue: 60 },
    ],
    scenarios: [
      {
        id: 'pr-std',
        label: { fr: 'Prisme équilatéral (60°)', ar: 'موشور متساوي الأضلاع (60°)' },
        description: { fr: 'Séparation nette du rouge au violet.', ar: 'فصل واضح من الأحمر إلى البنفسجي.' },
        params: { i: 45, A: 60 },
      },
      {
        id: 'pr-thin',
        label: { fr: 'Prisme faible (35°)', ar: 'موشور رقيق (35°)' },
        description: { fr: 'Déviation globale plus faible.', ar: 'انحراف إجمالي أقل.' },
        params: { i: 45, A: 35 },
      },
    ],
    compute: (p) => {
      const iRad = (p.i * Math.PI) / 180;
      const ARad = (p.A * Math.PI) / 180;
      const calcD = (n: number) => {
        const r = Math.asin(Math.sin(iRad) / n);
        const rp = ARad - r;
        const s = n * Math.sin(rp);
        if (Math.abs(s) > 1) return NaN;
        const ip = Math.asin(s);
        return ((iRad + ip - ARad) * 180) / Math.PI;
      };
      const dRed = calcD(1.51);
      const dViolet = calcD(1.54);
      // Cauchy dispersion curve n(λ) = A_c + B_c / λ² matching n(700nm)=1.51 and n(400nm)=1.54
      const cauchyA = 1.495455;
      const cauchyB = 0.00712727;
      const cauchyData = Array.from({ length: 61 }, (_, k) => {
        const lam = 400 + k * 5;
        const lamUm = lam / 1000;
        return { x: lam, y: cauchyA + cauchyB / (lamUm * lamUm) };
      });
      return {
        outputs: [
          { label: { fr: 'Déviation Rouge (700 nm)', ar: 'انحراف الأحمر' }, symbol: 'DR', value: Number.isFinite(dRed) ? dRed.toFixed(1) : 'Réf.', unit: '°', accent: 'rose' },
          { label: { fr: 'Déviation Violet (400 nm)', ar: 'انحراف البنفسجي' }, symbol: 'DV', value: Number.isFinite(dViolet) ? dViolet.toFixed(1) : 'Réf.', unit: '°', accent: 'sky' },
          { label: { fr: 'Écart angulaire', ar: 'الفرق الزاوي' }, symbol: 'ΔD', value: Number.isFinite(dRed) && Number.isFinite(dViolet) ? Math.abs(dViolet - dRed).toFixed(2) : '—', unit: '°', accent: 'amber' },
        ],
        graph: {
          title: { fr: 'Courbe de dispersion de Cauchy n(λ)', ar: 'منحنى التبدد لكوشي n(λ)' },
          xLabel: 'λ (nm)',
          yLabel: 'n(λ)',
          xMin: 400,
          xMax: 700,
          yMin: 1.5,
          yMax: 1.55,
          series: [{ label: 'n(λ) = A + B/λ²', color: '#38bdf8', data: cauchyData }],
          markers: [
            { x: 400, y: 1.54, label: 'Violet (400 nm)', color: '#a78bfa' },
            { x: 700, y: 1.51, label: 'Rouge (700 nm)', color: '#fb7185' },
          ],
        },
      };
    },
  },
  {
    id: 'vertical-fall',
    curriculumId: '2bac-phys-chute-verticale',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Chute verticale d’un solide avec frottement fluide', ar: 'السقوط الرأسي لجسم صلب باحتكاك مائع' },
    subtitle: { fr: 'Poids, poussée d’Archimède, vitesse limite vlim et τ', ar: 'الوزن، دافعة أرخميدس، السرعة الحدية vlim و τ' },
    hypothesis: {
      fr: 'La vitesse d’une bille dans un fluide visqueux tend vers une vitesse limite constante vlim.',
      ar: 'سرعة كرية في مائع لزج تؤول نحو سرعة حدية ثابتة vlim.',
    },
    equations: ['dv/dt + (k/m)·v = g·(1 - ρf/ρs)', 'v(t) = vlim · (1 - e^(-t/τ))', 'τ = m / k'],
    assumptions: {
      fr: 'Force de frottement laminaire f = -k·v (modèle Stokes).',
      ar: 'قوة احتكاك خطية f = -k·v.',
    },
    params: [
      { key: 'm', label: { fr: 'Masse m', ar: 'الكتلة m' }, symbol: 'm', unit: 'kg', min: 0.05, max: 0.5, step: 0.05, defaultValue: 0.1 },
      { key: 'k', label: { fr: 'Coeff. frottement k', ar: 'معامل الاحتكاك k' }, symbol: 'k', unit: 'kg/s', min: 0.05, max: 0.6, step: 0.05, defaultValue: 0.2 },
    ],
    scenarios: [
      {
        id: 'vf-oil',
        label: { fr: 'Chute dans l’huile', ar: 'سقوط في الزيت' },
        description: { fr: 'Forte viscosité, régime permanent rapide.', ar: 'لزوجة مرتفعة وبلوغ سريع للسرعة الحدية.' },
        params: { m: 0.1, k: 0.35 },
      },
      {
        id: 'vf-water',
        label: { fr: 'Chute dans l’eau', ar: 'سقوط في الماء' },
        description: { fr: 'Frottement plus faible, vlim élevée.', ar: 'احتكاك أقل وسرعة حدية أكبر.' },
        params: { m: 0.1, k: 0.1 },
      },
    ],
    compute: (p) => {
      const gEff = 9.81 * 0.88; // buoyancy reduced
      const tau = p.m / p.k;
      const vLim = gEff * tau;
      const tMax = tau * 6;
      const data = Array.from({ length: 61 }, (_, i) => {
        const t = (i / 60) * tMax;
        return { x: t, y: vLim * (1 - Math.exp(-t / tau)) };
      });
      return {
        outputs: [
          { label: { fr: 'Vitesse limite', ar: 'السرعة الحدية' }, symbol: 'vlim', value: vLim.toFixed(2), unit: 'm/s', accent: 'sky' },
          { label: { fr: 'Temps caractéristique', ar: 'الزمن المميز' }, symbol: 'τ', value: tau.toFixed(2), unit: 's', accent: 'amber' },
        ],
        graph: {
          title: { fr: 'Évolution de la vitesse v(t)', ar: 'تطور السرعة v(t)' },
          xLabel: 't (s)',
          yLabel: 'v (m/s)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax: vLim * 1.12,
          series: [{ label: 'v(t)', color: '#34d399', data }],
          markers: [
            { x: tau, label: `τ=${tau.toFixed(2)}s`, color: '#fbbf24' },
            { y: vLim, label: 'vlim', color: '#38bdf8' },
          ],
        },
      };
    },
  },
  {
    id: 'weight-mass',
    curriculumId: '3ac-phys-poids-et-masse',
    batch: 3,
    cycle: 'Collège',
    levels: ['6AP', '3AC', 'TC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Le poids et la masse — Dynamomètre 3D', ar: 'الوزن والكتلة — الدينامومتر' },
    subtitle: { fr: 'Relation P = m · g sur Terre, Lune, Mars et Jupiter', ar: 'العلاقة P = m · g على الأرض والقمر والمريخ والمشتري' },
    hypothesis: {
      fr: 'La masse m reste invariable quel que soit le lieu, tandis que le poids P varie proportionnellement à g.',
      ar: 'الكتلة m مقدار ثابت لا يتغير بالمكان، بينما الوزن P يتغير حسب شدة الثقالة g.',
    },
    equations: ['P = m · g', 'g = P / m  (N/kg)'],
    assumptions: {
      fr: 'Objet immobile suspendu à un dynamomètre idéal.',
      ar: 'جسم في توازن معلق بدينامومتر مثالي.',
    },
    params: [
      { key: 'm', label: { fr: 'Masse m', ar: 'الكتلة m' }, symbol: 'm', unit: 'kg', min: 0.5, max: 10, step: 0.5, defaultValue: 2 },
      {
        key: 'g',
        label: { fr: 'Astre / Lieu', ar: 'الكوكب / المكان' },
        symbol: 'g',
        unit: 'N/kg',
        min: 1.62,
        max: 24.8,
        step: 0.01,
        defaultValue: 9.81,
        type: 'select',
        options: [
          { value: 9.81, label: { fr: 'Terre (9.81)', ar: 'الأرض' } },
          { value: 1.62, label: { fr: 'Lune (1.62)', ar: 'القمر' } },
          { value: 3.72, label: { fr: 'Mars (3.72)', ar: 'المريخ' } },
          { value: 24.8, label: { fr: 'Jupiter (24.8)', ar: 'المشتري' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'wm-earth',
        label: { fr: 'Sur Terre (2 kg)', ar: 'على الأرض (2 kg)' },
        description: { fr: 'P ≈ 19.6 N.', ar: 'P ≈ 19.6 N.' },
        params: { m: 2, g: 9.81 },
      },
      {
        id: 'wm-moon',
        label: { fr: 'Sur la Lune (2 kg)', ar: 'على القمر (2 kg)' },
        description: { fr: 'P ≈ 3.2 N (6× plus faible).', ar: 'P ≈ 3.2 N.' },
        params: { m: 2, g: 1.62 },
      },
    ],
    compute: (p) => {
      const P = p.m * p.g;
      const data = Array.from({ length: 11 }, (_, i) => ({ x: i, y: i * p.g }));
      return {
        outputs: [
          { label: { fr: 'Poids mesuré', ar: 'الوزن المقاس' }, symbol: 'P', value: P.toFixed(2), unit: 'N', accent: 'amber' },
          { label: { fr: 'Masse invariable', ar: 'الكتلة الثابتة' }, symbol: 'm', value: p.m.toFixed(1), unit: 'kg', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Proportionnalité P = f(m)', ar: 'التناسبية P = f(m)' },
          xLabel: 'm (kg)',
          yLabel: 'P (N)',
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: Math.max(100, p.g * 10.5),
          series: [{ label: `g = ${p.g}`, color: '#fbbf24', data }],
          markers: [{ x: p.m, label: `${p.m}kg`, color: '#38bdf8' }],
        },
      };
    },
  },
  {
    id: 'chemical-kinetics',
    curriculumId: '2bac-chim-suivi-temporel-vitesse',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Cinétique chimique — Suivi temporel & t₁/₂', ar: 'الحركية الكيميائية — التتبع الزمني و t₁/₂' },
    subtitle: { fr: 'Avancement x(t), vitesse volumique v(t) et facteurs cinétiques', ar: 'التقدم x(t)، السرعة الحجمية والعوامل الحركية' },
    hypothesis: {
      fr: 'Une élévation de température ou de concentration accélère la réaction (diminution de t₁/₂).',
      ar: 'رفع درجة الحرارة أو التركيز يسرع التفاعل (ينقص زمن نصف التفاعل t₁/₂).',
    },
    equations: ['x(t) = xmax · (1 - e^(-k·t))', 'v(t) = (1/V) · (dx/dt)', 't₁/₂ = ln(2) / k'],
    assumptions: {
      fr: 'Cinétique modélisée par une loi de premier ordre à volume V constant.',
      ar: 'حركية من الرتبة الأولى عند حجم V ثابت.',
    },
    params: [
      { key: 'temp', label: { fr: 'Température T', ar: 'درجة الحرارة T' }, symbol: 'T', unit: '°C', min: 15, max: 65, step: 5, defaultValue: 25 },
      { key: 'conc', label: { fr: 'Facteur concentration', ar: 'معامل التركيز' }, symbol: 'C', unit: '×', min: 0.5, max: 2.5, step: 0.25, defaultValue: 1 },
    ],
    scenarios: [
      {
        id: 'kin-cold',
        label: { fr: 'Ambiante (25 °C)', ar: 'حرارة عادية (25°C)' },
        description: { fr: 'Réaction lente.', ar: 'تفاعل بطيء.' },
        params: { temp: 25, conc: 1 },
      },
      {
        id: 'kin-hot',
        label: { fr: 'Chauffage (60 °C)', ar: 'تسخين (60°C)' },
        description: { fr: 't₁/₂ fortement réduit.', ar: 'انخفاض واضح في t₁/₂.' },
        params: { temp: 60, conc: 1.5 },
      },
    ],
    compute: (p) => {
      const k = 0.03 * p.conc * Math.pow(2, (p.temp - 25) / 18);
      const tHalf = Math.LN2 / k;
      const xmax = 10; // mmol
      const tMax = 80;
      const data = Array.from({ length: 81 }, (_, i) => {
        const t = (i / 80) * tMax;
        return { x: t, y: xmax * (1 - Math.exp(-k * t)) };
      });
      return {
        outputs: [
          { label: { fr: 'Temps de demi-réaction', ar: 'زمن نصف التفاعل' }, symbol: 't₁/₂', value: tHalf.toFixed(1), unit: 's', accent: 'amber' },
          { label: { fr: 'Vitesse initiale', ar: 'السرعة البدئية' }, symbol: 'v₀', value: (k * xmax).toFixed(2), unit: 'mmol/s', accent: 'sky' },
        ],
        graph: {
          title: { fr: 'Courbe d’avancement x(t)', ar: 'منحنى التقدم x(t)' },
          xLabel: 't (s)',
          yLabel: 'x (mmol)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax: xmax * 1.1,
          series: [{ label: 'x(t)', color: '#34d399', data }],
          markers: [
            { x: tHalf, label: `t₁/₂=${tHalf.toFixed(0)}s`, color: '#fbbf24' },
            { y: xmax / 2, label: 'xmax/2', color: '#475569' },
          ],
        },
      };
    },
  },
  {
    id: 'laplace-force',
    curriculumId: '1bac-phys-forces-electromagnetiques-laplace',
    batch: 5,
    cycle: 'Lycée',
    levels: ['1BAC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: { fr: 'Force électromagnétique de Laplace (Rails)', ar: 'قوة لابلاص الكهرمغناطيسية (السكتين)' },
    subtitle: { fr: 'Action d’un champ magnétique B sur une tige parcourue par I', ar: 'تأثير مجال مغناطيسي B على ساق يمر فيها تيار I' },
    hypothesis: {
      fr: 'La force F = I · L · B · sin(α) est perpendiculaire au conducteur et au champ magnétique.',
      ar: 'شدة قوة لابلاص F = I · L · B · sin(α) متعامدة مع الموصل ومع المجال المغناطيسي.',
    },
    equations: ['F = I · L · B · sin(α)', 'Sens : règle de la main droite'],
    assumptions: {
      fr: 'Champ magnétique B uniforme et perpendiculaire au plan des rails (α = 90°).',
      ar: 'مجال مغناطيسي منتظم وعمودي على مستوى السكتين.',
    },
    params: [
      { key: 'I', label: { fr: 'Intensité du courant', ar: 'شدة التيار' }, symbol: 'I', unit: 'A', min: -10, max: 10, step: 0.5, defaultValue: 5 },
      { key: 'B', label: { fr: 'Champ magnétique', ar: 'شدة المجال المغناطيسي' }, symbol: 'B', unit: 'mT', min: 20, max: 200, step: 10, defaultValue: 100 },
      { key: 'L', label: { fr: 'Longueur tige', ar: 'طول الساق' }, symbol: 'L', unit: 'cm', min: 5, max: 25, step: 1, defaultValue: 15 },
    ],
    scenarios: [
      {
        id: 'lap-pos',
        label: { fr: 'Courant positif (+5 A)', ar: 'تيار موجب (+5 A)' },
        description: { fr: 'La tige accélère vers la droite.', ar: 'الساق تنزلق نحو اليمين.' },
        params: { I: 5, B: 100, L: 15 },
      },
      {
        id: 'lap-neg',
        label: { fr: 'Inverser le courant (-5 A)', ar: 'عكس منحى التيار (-5 A)' },
        description: { fr: 'La force de Laplace change de sens.', ar: 'تنعكس جهة قوة لابلاص.' },
        params: { I: -5, B: 100, L: 15 },
      },
    ],
    compute: (p) => {
      const BL = (p.B * 1e-3) * (p.L * 1e-2);
      const F = Math.abs(p.I) * BL;
      const signedF = p.I * BL;
      const fMax = Math.max(0.05, 10 * BL * 1.15);
      const forceData = Array.from({ length: 41 }, (_, k) => {
        const curr = -10 + k * 0.5;
        return { x: curr, y: curr * BL };
      });
      return {
        outputs: [
          { label: { fr: 'Force de Laplace', ar: 'شدة قوة لابلاص' }, symbol: 'F', value: (F * 1000).toFixed(1), unit: 'mN', accent: 'sky' },
          { label: { fr: 'Sens de déplacement', ar: 'منحى الحركة' }, symbol: 'Dir', value: p.I > 0 ? '→ Droite' : p.I < 0 ? '← Gauche' : 'Arrêt', unit: '', accent: 'amber' },
        ],
        statusNote: p.I > 0 ? { fr: 'Force dirigée vers la droite', ar: 'القوة موجهة نحو اليمين' } : p.I < 0 ? { fr: 'Force dirigée vers la gauche', ar: 'القوة موجهة نحو اليسار' } : { fr: 'F = 0 N', ar: 'F = 0 N' },
        graph: {
          title: { fr: 'Force de Laplace F_L(I) en fonction du courant I', ar: 'قوة لابلاص F_L(I) بدلالة شدة التيار I' },
          xLabel: 'I (A)',
          yLabel: 'F_L (N)',
          xMin: -10,
          xMax: 10,
          yMin: -fMax,
          yMax: fMax,
          series: [{ label: 'F_L = I · L · B', color: '#38bdf8', data: forceData }],
          markers: [
            { x: p.I, y: signedF, label: `I=${p.I} A (${signedF.toFixed(3)} N)`, color: '#fbbf24' },
          ],
        },
      };
    },
  },
];
