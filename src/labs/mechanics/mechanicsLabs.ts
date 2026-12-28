import { LabDefinition } from '../../types/lab';

export const MECHANICS_LABS: LabDefinition[] = [
  {
    id: 'projectile',
    curriculumId: '2bac-phys-mouvements-plans',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Mouvement d’un projectile dans le champ de pesanteur', ar: 'حركة قذيفة في مجال الثقالة المنتظم' },
    subtitle: { fr: 'Trajectoire parabolique, flèche yS et portée xP', ar: 'المسار الشلجمي، قمة المسار yS والمدى xP' },
    hypothesis: {
      fr: 'À vitesse initiale fixée sur un sol plat, la portée maximale est atteinte pour un angle α = 45°.',
      ar: 'عند سرعة بدئية ثابتة وعلى أرض أفقية، يتحقق المدى الأقصى عند الزاوية α = 45°.',
    },
    equations: [
      'x(t) = (v₀ · cos α) · t',
      'y(t) = -(1/2) · g · t² + (v₀ · sin α) · t + h₀',
      'xP = (v₀² · sin 2α) / g  (pour h₀ = 0)',
    ],
    assumptions: {
      fr: 'Chute libre sans frottement de l’air ni poussée d’Archimède, champ g uniforme.',
      ar: 'سقوط حر دون احتكاك الهواء ودون دافعة أرخميدس، مجال الثقالة منتظم.',
    },
    params: [
      { key: 'v0', label: { fr: 'Vitesse initiale', ar: 'السرعة البدئية' }, symbol: 'v₀', unit: 'm/s', min: 5, max: 30, step: 1, defaultValue: 16 },
      { key: 'alpha', label: { fr: 'Angle de tir', ar: 'زاوية الإطلاق' }, symbol: 'α', unit: '°', min: 10, max: 80, step: 2, defaultValue: 45 },
      { key: 'h0', label: { fr: 'Hauteur initiale', ar: 'الارتفاع البدئي' }, symbol: 'h₀', unit: 'm', min: 0, max: 10, step: 0.5, defaultValue: 0 },
      {
        key: 'g',
        label: { fr: 'Pesanteur g', ar: 'شدة الثقالة g' },
        symbol: 'g',
        unit: 'm/s²',
        min: 1.62,
        max: 9.81,
        step: 0.01,
        defaultValue: 9.81,
        type: 'select',
        options: [
          { value: 9.81, label: { fr: 'Terre (9.81)', ar: 'الأرض (9.81)' } },
          { value: 3.72, label: { fr: 'Mars (3.72)', ar: 'المريخ (3.72)' } },
          { value: 1.62, label: { fr: 'Lune (1.62)', ar: 'القمر (1.62)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'proj-max',
        label: { fr: 'Portée maximale (45°)', ar: 'المدى الأقصى (45°)' },
        description: { fr: 'Tir depuis le sol à 16 m/s.', ar: 'إطلاق من الأرض بسرعة 16 m/s.' },
        params: { v0: 16, alpha: 45, h0: 0, g: 9.81 },
      },
      {
        id: 'proj-high',
        label: { fr: 'Tir en cloche (70°)', ar: 'رمية عالية (70°)' },
        description: { fr: 'Comparer la flèche yS et la portée.', ar: 'مقارنة القمة والمدى.' },
        params: { v0: 16, alpha: 70, h0: 0, g: 9.81 },
      },
      {
        id: 'proj-moon',
        label: { fr: 'Tir sur la Lune', ar: 'إطلاق على القمر' },
        description: { fr: 'Observer l’effet de g = 1.62 m/s².', ar: 'ملاحظة تأثير ضعف الثقالة.' },
        params: { v0: 10, alpha: 45, h0: 0, g: 1.62 },
      },
    ],
    compute: (p) => {
      const a = (p.alpha * Math.PI) / 180;
      const vx = p.v0 * Math.cos(a);
      const vy = p.v0 * Math.sin(a);
      const tFlight = (vy + Math.sqrt(vy * vy + 2 * p.g * p.h0)) / p.g;
      const xP = vx * tFlight;
      const tPeak = vy / p.g;
      const yS = p.h0 + vy * tPeak - 0.5 * p.g * tPeak * tPeak;
      const data = Array.from({ length: 61 }, (_, i) => {
        const t = (i / 60) * tFlight;
        return { x: vx * t, y: Math.max(0, p.h0 + vy * t - 0.5 * p.g * t * t) };
      });
      return {
        outputs: [
          { label: { fr: 'Portée', ar: 'المدى' }, symbol: 'xP', value: xP.toFixed(2), unit: 'm', accent: 'sky' },
          { label: { fr: 'Flèche (max)', ar: 'القمة' }, symbol: 'yS', value: yS.toFixed(2), unit: 'm', accent: 'amber' },
          { label: { fr: 'Durée de vol', ar: 'مدة الطيران' }, symbol: 'tv', value: tFlight.toFixed(2), unit: 's', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Trajectoire y(x)', ar: 'المسار y(x)' },
          xLabel: 'x (m)',
          yLabel: 'y (m)',
          xMin: 0,
          xMax: Math.max(xP * 1.05, 5),
          yMin: 0,
          yMax: Math.max(yS * 1.15, 5),
          series: [{ label: 'y(x)', color: '#38bdf8', data }],
          markers: [{ x: vx * tPeak, label: `S(${yS.toFixed(1)}m)`, color: '#fbbf24' }],
        },
      };
    },
  },
  {
    id: 'elastic-pendulum',
    curriculumId: '2bac-phys-systemes-oscillants',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Pendule élastique horizontal', ar: 'النواس المرن الأفقي' },
    subtitle: { fr: 'Oscillateur masse-ressort, énergie mécanique et amortissement', ar: 'المتذبذب جسم-نابض، الطاقة الميكانيكية والخمود' },
    hypothesis: {
      fr: 'En absence de frottement, la période propre T₀ = 2π√(m/k) ne dépend pas de l’amplitude Xm.',
      ar: 'في غياب الاحتكاك، الدور الخاص لا يتعلق بالوسع Xm.',
    },
    equations: ['m·ẍ + b·ẋ + k·x = 0', 'T₀ = 2π · √(m / k)', 'Em = (1/2)mẋ² + (1/2)kx²'],
    assumptions: {
      fr: 'Ressort à spires non jointives de masse négligeable, force de rappel de Hooke F = -k·x.',
      ar: 'نابض ذو لفات غير متصلة وكتلته مهملة، قوة الارتداد F = -k·x.',
    },
    params: [
      { key: 'm', label: { fr: 'Masse m', ar: 'الكتلة m' }, symbol: 'm', unit: 'kg', min: 0.2, max: 3, step: 0.1, defaultValue: 0.8 },
      { key: 'k', label: { fr: 'Raideur k', ar: 'صلابة النابض k' }, symbol: 'k', unit: 'N/m', min: 5, max: 60, step: 1, defaultValue: 20 },
      { key: 'x0', label: { fr: 'Amplitude initiale', ar: 'الوسع البدئي' }, symbol: 'Xm', unit: 'm', min: 0.1, max: 0.8, step: 0.05, defaultValue: 0.4 },
      { key: 'b', label: { fr: 'Frottement fluide', ar: 'معامل الاحتكاك' }, symbol: 'b', unit: 'N·s/m', min: 0, max: 2, step: 0.1, defaultValue: 0.1 },
    ],
    scenarios: [
      {
        id: 'ep-free',
        label: { fr: 'Sans frottement (b = 0)', ar: 'دون احتكاك (b = 0)' },
        description: { fr: 'Conservation totale de l’énergie mécanique Em.', ar: 'انحفاظ الطاقة الميكانيكية Em.' },
        params: { m: 0.8, k: 20, x0: 0.4, b: 0 },
      },
      {
        id: 'ep-damped',
        label: { fr: 'Amortissement faible', ar: 'خمود ضعيف' },
        description: { fr: 'Décroissance exponentielle de l’amplitude.', ar: 'تناقص أسي للوسع.' },
        params: { m: 0.8, k: 20, x0: 0.4, b: 0.4 },
      },
    ],
    compute: (p) => {
      const T0 = 2 * Math.PI * Math.sqrt(p.m / p.k);
      const w0 = Math.sqrt(p.k / p.m);
      const gamma = p.b / (2 * p.m);
      const tMax = T0 * 5;
      const data = Array.from({ length: 121 }, (_, i) => {
        const t = (i / 120) * tMax;
        let x = 0;
        if (gamma < w0) {
          const w = Math.sqrt(w0 * w0 - gamma * gamma);
          x = p.x0 * Math.exp(-gamma * t) * Math.cos(w * t);
        } else {
          x = p.x0 * Math.exp(-gamma * t);
        }
        return { x: t, y: x };
      });
      const Em0 = 0.5 * p.k * p.x0 * p.x0;
      return {
        outputs: [
          { label: { fr: 'Période propre', ar: 'الدور الخاص' }, symbol: 'T₀', value: T0.toFixed(2), unit: 's', accent: 'sky' },
          { label: { fr: 'Fréquence propre', ar: 'التردد الخاص' }, symbol: 'f₀', value: (1 / T0).toFixed(2), unit: 'Hz', accent: 'amber' },
          { label: { fr: 'Énergie initiale', ar: 'الطاقة البدئية' }, symbol: 'Em₀', value: Em0.toFixed(3), unit: 'J', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Élongation x(t)', ar: 'الأفصول x(t)' },
          xLabel: 't (s)',
          yLabel: 'x (m)',
          xMin: 0,
          xMax: tMax,
          yMin: -p.x0 * 1.1,
          yMax: p.x0 * 1.1,
          series: [{ label: 'x(t)', color: '#34d399', data }],
          markers: [{ y: 0, label: '0', color: '#475569' }],
        },
      };
    },
  },
  {
    id: 'simple-pendulum',
    curriculumId: '2bac-phys-systemes-oscillants',
    batch: 3,
    cycle: 'Lycée',
    levels: ['TC', '2BAC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Pendule simple — Isochronisme', ar: 'النواس البسيط — تساوي الأدوار' },
    subtitle: { fr: 'Oscillations gravitationnelles et résolution exacte RK4', ar: 'تذبذبات الثقالة والحل العددي الدقيق RK4' },
    hypothesis: {
      fr: 'Aux petits angles (θ₀ ≤ 20°), la période est indépendante de la masse et de l’amplitude : T₀ = 2π√(L/g).',
      ar: 'عند الزوايا الصغيرة (θ₀ ≤ 20°)، الدور مستقل عن الكتلة وعن الوسع.',
    },
    equations: ['θ̈ + (g / L) · sin θ = 0', 'T₀ = 2π · √(L / g)  (petits angles)'],
    assumptions: {
      fr: 'Fil inextensible de masse négligeable, frottements négligés.',
      ar: 'خيط غير قابل للامتداد كتلته مهملة، الاحتكاكات مهملة.',
    },
    params: [
      { key: 'L', label: { fr: 'Longueur du fil', ar: 'طول الخيط' }, symbol: 'L', unit: 'm', min: 0.4, max: 3, step: 0.1, defaultValue: 1.5 },
      { key: 'theta0', label: { fr: 'Angle initial', ar: 'الزاوية البدئية' }, symbol: 'θ₀', unit: '°', min: 5, max: 85, step: 5, defaultValue: 20 },
      { key: 'g', label: { fr: 'Pesanteur g', ar: 'شدة الثقالة g' }, symbol: 'g', unit: 'm/s²', min: 1.62, max: 9.81, step: 0.01, defaultValue: 9.81 },
    ],
    scenarios: [
      {
        id: 'sp-small',
        label: { fr: 'Petits angles (15°)', ar: 'زوايا صغيرة (15°)' },
        description: { fr: 'Oscillation quasi sinusoïdale.', ar: 'تذبذب شبه جيبي.' },
        params: { L: 1.5, theta0: 15, g: 9.81 },
      },
      {
        id: 'sp-large',
        label: { fr: 'Grands angles (75°)', ar: 'زوايا كبيرة (75°)' },
        description: { fr: 'Écart visible à l’approximation sin θ ≈ θ.', ar: 'فرق واضح عن تقريب الزوايا الصغيرة.' },
        params: { L: 1.5, theta0: 75, g: 9.81 },
      },
    ],
    compute: (p) => {
      const T0 = 2 * Math.PI * Math.sqrt(p.L / p.g);
      const th0 = (p.theta0 * Math.PI) / 180;
      const tMax = T0 * 3.5;
      const steps = 120;
      const dt = tMax / steps;
      let th = th0;
      let w = 0;
      const data = [{ x: 0, y: p.theta0 }];
      const approx = [{ x: 0, y: p.theta0 }];
      const w0 = Math.sqrt(p.g / p.L);
      for (let i = 1; i <= steps; i++) {
        const f = (a: number) => -(p.g / p.L) * Math.sin(a);
        const k1t = w;
        const k1w = f(th);
        const k2t = w + 0.5 * dt * k1w;
        const k2w = f(th + 0.5 * dt * k1t);
        const k3t = w + 0.5 * dt * k2w;
        const k3w = f(th + 0.5 * dt * k2t);
        const k4t = w + dt * k3w;
        const k4w = f(th + dt * k3t);
        th += (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
        w += (dt / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
        const t = i * dt;
        data.push({ x: t, y: (th * 180) / Math.PI });
        approx.push({ x: t, y: p.theta0 * Math.cos(w0 * t) });
      }
      const Tapprox = T0 * (1 + Math.pow(th0, 2) / 16);
      return {
        outputs: [
          { label: { fr: 'Période T₀ (petits angles)', ar: 'الدور T₀ (زوايا صغيرة)' }, symbol: 'T₀', value: T0.toFixed(2), unit: 's', accent: 'sky' },
          { label: { fr: 'Période réelle approx.', ar: 'الدور الفعلي التقريبي' }, symbol: 'T', value: Tapprox.toFixed(2), unit: 's', accent: 'amber' },
        ],
        graph: {
          title: { fr: 'Angle θ(t) : Exact vs Petits angles', ar: 'الزاوية θ(t) : دقيق مقابل تقريب' },
          xLabel: 't (s)',
          yLabel: 'θ (°)',
          xMin: 0,
          xMax: tMax,
          yMin: -p.theta0 * 1.15,
          yMax: p.theta0 * 1.15,
          series: [
            { label: 'RK4 exact', color: '#38bdf8', data },
            { label: 'sinθ≈θ', color: '#fbbf24', data: approx, dashed: true },
          ],
        },
      };
    },
  },
];
