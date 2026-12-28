import { LabDefinition } from '../../types/lab';

export const ELECTRIC_LABS: LabDefinition[] = [
  {
    id: 'ohm-law',
    curriculumId: '3ac-phys-loi-ohm',
    batch: 1,
    cycle: 'Collège',
    levels: ['1AC', '3AC', 'TC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: "Loi d'Ohm & Circuit en courant continu", ar: 'قانون أوم والدارة الكهربائية المستمرة' },
    subtitle: { fr: 'Caractéristique U = f(I) d’un conducteur ohmique', ar: 'المميزة U = f(I) لموصل أومي' },
    hypothesis: {
      fr: 'La tension aux bornes d’un conducteur ohmique est proportionnelle à l’intensité du courant qui le traverse.',
      ar: 'التوتر بين مربطي موصل أومي متناسب اطراداً مع شدة التيار المار فيه.',
    },
    equations: ['U = R · I', 'P = U · I = R · I²', 'I = U / R'],
    assumptions: {
      fr: 'Conducteur ohmique idéal (résistance R constante indépendante de la température).',
      ar: 'موصل أومي مثالي (مقاومة R ثابتة ومستقلة عن درجة الحرارة).',
    },
    params: [
      { key: 'U', label: { fr: 'Tension générateur', ar: 'توتر المولد' }, symbol: 'U', unit: 'V', min: 0, max: 24, step: 0.5, defaultValue: 12 },
      { key: 'R', label: { fr: 'Résistance', ar: 'المقاومة' }, symbol: 'R', unit: 'Ω', min: 10, max: 1000, step: 10, defaultValue: 220 },
      {
        key: 'closed',
        label: { fr: 'Interrupteur K', ar: 'قاطع التيار K' },
        symbol: 'K',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Ouvert', ar: 'مفتوح' } },
          { value: 1, label: { fr: 'Fermé', ar: 'مغلق' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'ohm-base',
        label: { fr: 'Cas standard (220 Ω)', ar: 'حالة عادية (220 Ω)' },
        description: { fr: 'Mesure sous 12 V avec R = 220 Ω.', ar: 'قياس تحت 12 V بمقاومة 220 Ω.' },
        params: { U: 12, R: 220, closed: 1 },
      },
      {
        id: 'ohm-low-r',
        label: { fr: 'Forte intensité (50 Ω)', ar: 'شدة قوية (50 Ω)' },
        description: { fr: 'Observer la puissance dissipée et la vitesse des charges.', ar: 'ملاحظة القدرة المبددة وسرعة الشحنات.' },
        params: { U: 12, R: 50, closed: 1 },
      },
      {
        id: 'ohm-high-r',
        label: { fr: 'Forte résistance (1 kΩ)', ar: 'مقاومة كبيرة (1 kΩ)' },
        description: { fr: 'Vérifier la chute du courant I.', ar: 'التحقق من انخفاض شدة التيار I.' },
        params: { U: 12, R: 1000, closed: 1 },
      },
    ],
    compute: (p) => {
      const I = p.closed ? p.U / p.R : 0;
      const P = p.U * I;
      const data = Array.from({ length: 25 }, (_, i) => {
        const iVal = (i / 24) * (24 / p.R);
        return { x: iVal * 1000, y: iVal * p.R };
      });
      return {
        outputs: [
          { label: { fr: 'Intensité', ar: 'شدة التيار' }, symbol: 'I', value: (I * 1000).toFixed(1), unit: 'mA', accent: 'sky' },
          { label: { fr: 'Puissance dissipée', ar: 'القدرة المبددة' }, symbol: 'P', value: P.toFixed(3), unit: 'W', accent: 'amber' },
          { label: { fr: 'Coefficient U/I', ar: 'المعامل U/I' }, symbol: 'R', value: p.R.toFixed(0), unit: 'Ω', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Caractéristique U = f(I)', ar: 'المميزة U = f(I)' },
          xLabel: 'I (mA)',
          yLabel: 'U (V)',
          xMin: 0,
          xMax: (24 / p.R) * 1000,
          yMin: 0,
          yMax: 25,
          series: [{ label: `R = ${p.R} Ω`, color: '#38bdf8', data }],
          markers: [{ x: I * 1000, label: `${(I * 1000).toFixed(0)}mA`, color: '#fbbf24' }],
        },
      };
    },
  },
  {
    id: 'dipole-rc',
    curriculumId: '2bac-phys-dipole-rc',
    batch: 1,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Dipôle RC — Charge et décharge', ar: 'ثنائي القطب RC — الشحن والتفريغ' },
    subtitle: { fr: 'Réponse d’un dipôle RC à un échelon de tension', ar: 'استجابة ثنائي القطب RC لرتبة توتر' },
    hypothesis: {
      fr: 'La constante de temps τ = R·C détermine la durée du régime transitoire (≈ 5τ).',
      ar: 'ثابتة الزمن τ = R·C تحدد مدة النظام الانتقالي (حوالي 5τ).',
    },
    equations: [
      'RC · (duC/dt) + uC = E  (charge)',
      'uC(t) = E · (1 - e^(-t/τ))',
      'uC(t) = E · e^(-t/τ)  (décharge)',
      'τ = R · C',
    ],
    assumptions: {
      fr: 'Générateur idéal de f.e.m. E, condensateur initialement déchargé en charge et chargé à E en décharge.',
      ar: 'مولد مثالي قوته الكهرمحركة E، مكثف فارغ بدئياً عند الشحن ومشحون بـ E عند التفريغ.',
    },
    params: [
      { key: 'E', label: { fr: 'Tension générateur', ar: 'توتر المولد' }, symbol: 'E', unit: 'V', min: 1, max: 15, step: 0.5, defaultValue: 10 },
      { key: 'R', label: { fr: 'Résistance', ar: 'المقاومة' }, symbol: 'R', unit: 'Ω', min: 100, max: 5000, step: 100, defaultValue: 1000 },
      { key: 'C', label: { fr: 'Capacité', ar: 'السعة' }, symbol: 'C', unit: 'µF', min: 10, max: 500, step: 10, defaultValue: 100 },
      {
        key: 'mode',
        label: { fr: 'Position K', ar: 'موضع القاطع K' },
        symbol: 'Mode',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 1, label: { fr: 'Charge', ar: 'شحن' } },
          { value: 0, label: { fr: 'Décharge', ar: 'تفريغ' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'rc-charge',
        label: { fr: 'Charge (τ = 0.1 s)', ar: 'شحن (τ = 0.1 s)' },
        description: { fr: 'R = 1 kΩ, C = 100 µF, E = 10 V.', ar: 'R = 1 kΩ, C = 100 µF, E = 10 V.' },
        params: { E: 10, R: 1000, C: 100, mode: 1 },
      },
      {
        id: 'rc-slow',
        label: { fr: 'Charge lente (τ = 0.6 s)', ar: 'شحن بطيء (τ = 0.6 s)' },
        description: { fr: 'Doubler R et tripler C pour voir l’influence sur τ.', ar: 'مضاعفة R و C لرؤية التأثير على τ.' },
        params: { E: 10, R: 2000, C: 300, mode: 1 },
      },
      {
        id: 'rc-discharge',
        label: { fr: 'Décharge exponentielle', ar: 'تفريغ أسي' },
        description: { fr: 'Décroissance à 37 % de E après t = τ.', ar: 'تناقص إلى 37% من E عند t = τ.' },
        params: { E: 10, R: 1000, C: 100, mode: 0 },
      },
    ],
    compute: (p, simTime) => {
      const Csi = p.C * 1e-6;
      const tau = p.R * Csi;
      const tMax = Math.max(tau * 6, 0.1);
      const tNow = Math.min(simTime % (tMax * 1.25), tMax);
      const uC = p.mode ? p.E * (1 - Math.exp(-tNow / tau)) : p.E * Math.exp(-tNow / tau);
      const Ee = 0.5 * Csi * uC * uC * 1000;
      const data = Array.from({ length: 61 }, (_, i) => {
        const t = (i / 60) * tMax;
        const y = p.mode ? p.E * (1 - Math.exp(-t / tau)) : p.E * Math.exp(-t / tau);
        return { x: t, y };
      });
      return {
        outputs: [
          { label: { fr: 'Constante de temps', ar: 'ثابتة الزمن' }, symbol: 'τ', value: tau.toFixed(3), unit: 's', accent: 'amber' },
          { label: { fr: 'Tension instantanée', ar: 'التوتر اللحظي' }, symbol: 'uC', value: uC.toFixed(2), unit: 'V', accent: 'sky' },
          { label: { fr: 'Énergie stockée', ar: 'الطاقة المخزونة' }, symbol: 'Ee', value: Ee.toFixed(3), unit: 'mJ', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Évolution temporelle uC(t)', ar: 'التطور الزمني uC(t)' },
          xLabel: 't (s)',
          yLabel: 'uC (V)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax: p.E * 1.1,
          series: [{ label: 'uC(t)', color: '#38bdf8', data }],
          markers: [
            { x: tau, label: `τ=${tau.toFixed(2)}s`, color: '#fbbf24' },
            { x: tNow, label: 't', color: '#34d399' },
          ],
        },
      };
    },
  },
  {
    id: 'dipole-rl',
    curriculumId: '2bac-phys-dipole-rl',
    batch: 1,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Dipôle RL — Établissement et rupture', ar: 'ثنائي القطب RL — إقامة وانعدام التيار' },
    subtitle: { fr: 'Influence de l’inductance L et de R + r sur τ', ar: 'تأثير معامل التحريض L و R + r على τ' },
    hypothesis: {
      fr: 'La bobine s’oppose aux variations brusques de l’intensité du courant électrique.',
      ar: 'الوشيعة تقاوم التغيرات المفاجئة لشدة التيار الكهربائي.',
    },
    equations: [
      'L · (di/dt) + (R + r) · i = E',
      'i(t) = (E / (R + r)) · (1 - e^(-t/τ))',
      'τ = L / (R + r)',
      'Em = (1/2) · L · i²',
    ],
    assumptions: {
      fr: 'Bobine d’inductance L et de résistance interne r constantes.',
      ar: 'وشيعة ذات معامل تحريض L ومقاومة داخلية r ثابتتين.',
    },
    params: [
      { key: 'E', label: { fr: 'Tension générateur', ar: 'توتر المولد' }, symbol: 'E', unit: 'V', min: 1, max: 15, step: 0.5, defaultValue: 10 },
      { key: 'R', label: { fr: 'Résistance R', ar: 'المقاومة R' }, symbol: 'R', unit: 'Ω', min: 10, max: 500, step: 10, defaultValue: 90 },
      { key: 'r', label: { fr: 'Résistance interne r', ar: 'المقاومة الداخلية r' }, symbol: 'r', unit: 'Ω', min: 0, max: 50, step: 2, defaultValue: 10 },
      { key: 'L', label: { fr: 'Inductance', ar: 'معامل التحريض' }, symbol: 'L', unit: 'H', min: 0.05, max: 2, step: 0.05, defaultValue: 0.5 },
    ],
    scenarios: [
      {
        id: 'rl-base',
        label: { fr: 'Établissement standard', ar: 'إقامة عادية' },
        description: { fr: 'R = 90 Ω, r = 10 Ω, L = 0.5 H → τ = 5 ms.', ar: 'R = 90 Ω, r = 10 Ω, L = 0.5 H.' },
        params: { E: 10, R: 90, r: 10, L: 0.5 },
      },
      {
        id: 'rl-big-l',
        label: { fr: 'Forte inductance (1.5 H)', ar: 'تحريض كبير (1.5 H)' },
        description: { fr: 'Allonge le régime transitoire.', ar: 'يطيل مدة النظام الانتقالي.' },
        params: { E: 10, R: 90, r: 10, L: 1.5 },
      },
    ],
    compute: (p, simTime) => {
      const Rtot = p.R + p.r;
      const tau = p.L / Rtot;
      const Imax = p.E / Rtot;
      const tMax = tau * 6;
      const tNow = (simTime * 0.008) % (tMax * 1.2);
      const iNow = Imax * (1 - Math.exp(-Math.min(tNow, tMax) / tau));
      const Em = 0.5 * p.L * iNow * iNow * 1000;
      const data = Array.from({ length: 61 }, (_, k) => {
        const t = (k / 60) * tMax;
        return { x: t * 1000, y: Imax * (1 - Math.exp(-t / tau)) * 1000 };
      });
      return {
        outputs: [
          { label: { fr: 'Constante de temps', ar: 'ثابتة الزمن' }, symbol: 'τ', value: (tau * 1000).toFixed(2), unit: 'ms', accent: 'amber' },
          { label: { fr: 'Courant permanent', ar: 'التيار الدائم' }, symbol: 'I₀', value: (Imax * 1000).toFixed(1), unit: 'mA', accent: 'sky' },
          { label: { fr: 'Énergie magnétique', ar: 'الطاقة المغناطيسية' }, symbol: 'Em', value: Em.toFixed(3), unit: 'mJ', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Établissement du courant i(t)', ar: 'إقامة التيار i(t)' },
          xLabel: 't (ms)',
          yLabel: 'i (mA)',
          xMin: 0,
          xMax: tMax * 1000,
          yMin: 0,
          yMax: Imax * 1100,
          series: [{ label: 'i(t)', color: '#34d399', data }],
          markers: [{ x: tau * 1000, label: `τ=${(tau * 1000).toFixed(1)}ms`, color: '#fbbf24' }],
        },
      };
    },
  },
  {
    id: 'circuit-rlc',
    curriculumId: '2bac-phys-oscillations-libres-rlc',
    batch: 1,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Oscillations libres — Circuit RLC série', ar: 'التذبذبات الحرة — الدارة RLC المتوالية' },
    subtitle: { fr: 'Régimes pseudopériodique, critique et apériodique', ar: 'الأنظمة شبه الدوري والحرج واللادوري' },
    hypothesis: {
      fr: 'La résistance totale Rt amortit les oscillations jusqu’à la disparition du régime périodique (Rt ≥ Rc).',
      ar: 'المقاومة الكلية Rt تخمد التذبذبات إلى غاية زوال النظام الدوري (Rt ≥ Rc).',
    },
    equations: [
      'LC(d²uC/dt²) + RtC(duC/dt) + uC = 0',
      'T₀ = 2π · √(L · C)',
      'Rc = 2 · √(L / C)',
    ],
    assumptions: {
      fr: 'Condensateur initialement chargé à E, i(0) = 0, bobine idéale de résistance intégrée dans Rt.',
      ar: 'مكثف مشحون بدئياً بالتوتر E و i(0) = 0، مقاومة الوشيعة مدمجة في Rt.',
    },
    params: [
      { key: 'E', label: { fr: 'Charge initiale', ar: 'الشحن البدئي' }, symbol: 'E', unit: 'V', min: 2, max: 12, step: 0.5, defaultValue: 8 },
      { key: 'Rt', label: { fr: 'Résistance totale', ar: 'المقاومة الكلية' }, symbol: 'Rt', unit: 'Ω', min: 0, max: 600, step: 10, defaultValue: 40 },
      { key: 'L', label: { fr: 'Inductance', ar: 'معامل التحريض' }, symbol: 'L', unit: 'H', min: 0.1, max: 1.5, step: 0.05, defaultValue: 0.4 },
      { key: 'C', label: { fr: 'Capacité', ar: 'السعة' }, symbol: 'C', unit: 'µF', min: 10, max: 200, step: 10, defaultValue: 40 },
    ],
    scenarios: [
      {
        id: 'rlc-pseudo',
        label: { fr: 'Pseudopériodique (40 Ω)', ar: 'شبه دوري (40 Ω)' },
        description: { fr: 'Amortissement modéré autour de 0 V.', ar: 'خمود متوسط حول 0 V.' },
        params: { E: 8, Rt: 40, L: 0.4, C: 40 },
      },
      {
        id: 'rlc-crit',
        label: { fr: 'Critique (200 Ω)', ar: 'حرج (200 Ω)' },
        description: { fr: 'Rt = Rc = 2√(L/C) : retour rapide sans oscillation.', ar: 'عودة سريعة نحو الصفر دون تذبذب.' },
        params: { E: 8, Rt: 200, L: 0.4, C: 40 },
      },
      {
        id: 'rlc-aper',
        label: { fr: 'Apériodique (450 Ω)', ar: 'لادوري (450 Ω)' },
        description: { fr: 'Fort amortissement, retour lent.', ar: 'خمود قوي وعودة بطيئة.' },
        params: { E: 8, Rt: 450, L: 0.4, C: 40 },
      },
    ],
    compute: (p) => {
      const Csi = p.C * 1e-6;
      const T0 = 2 * Math.PI * Math.sqrt(p.L * Csi);
      const Rc = 2 * Math.sqrt(p.L / Csi);
      const alpha = p.Rt / (2 * p.L);
      const w0 = 1 / Math.sqrt(p.L * Csi);
      const tMax = T0 * 5;
      const data = Array.from({ length: 121 }, (_, k) => {
        const t = (k / 120) * tMax;
        let u = 0;
        if (Math.abs(alpha - w0) < 1e-3 * w0) {
          u = p.E * (1 + alpha * t) * Math.exp(-alpha * t);
        } else if (alpha < w0) {
          const w = Math.sqrt(w0 * w0 - alpha * alpha);
          u = p.E * Math.exp(-alpha * t) * (Math.cos(w * t) + (alpha / w) * Math.sin(w * t));
        } else {
          const b = Math.sqrt(alpha * alpha - w0 * w0);
          u = p.E * Math.exp(-alpha * t) * (Math.cosh(b * t) + (alpha / b) * Math.sinh(b * t));
        }
        return { x: t * 1000, y: u };
      });
      const regime =
        p.Rt === 0
          ? { fr: 'Périodique', ar: 'دوري' }
          : p.Rt < Rc * 0.95
            ? { fr: 'Pseudopériodique', ar: 'شبه دوري' }
            : p.Rt <= Rc * 1.05
              ? { fr: 'Critique', ar: 'حرج' }
              : { fr: 'Apériodique', ar: 'لادوري' };
      return {
        outputs: [
          { label: { fr: 'Période propre', ar: 'الدور الخاص' }, symbol: 'T₀', value: (T0 * 1000).toFixed(2), unit: 'ms', accent: 'sky' },
          { label: { fr: 'Résistance critique', ar: 'المقاومة الحرجة' }, symbol: 'Rc', value: Rc.toFixed(1), unit: 'Ω', accent: 'amber' },
          { label: { fr: 'Régime', ar: 'النظام' }, symbol: 'Type', value: regime.fr, unit: '', accent: 'emerald' },
        ],
        statusNote: regime,
        graph: {
          title: { fr: 'Réponse libre uC(t)', ar: 'الاستجابة الحرة uC(t)' },
          xLabel: 't (ms)',
          yLabel: 'uC (V)',
          xMin: 0,
          xMax: tMax * 1000,
          yMin: -p.E * 1.05,
          yMax: p.E * 1.05,
          series: [{ label: 'uC(t)', color: '#fb7185', data }],
          markers: [{ y: 0, label: '0', color: '#475569' }],
        },
      };
    },
  },
];
