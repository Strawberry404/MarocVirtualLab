import { LabDefinition } from '../../types/lab';

export const CHEMISTRY_LABS: LabDefinition[] = [
  {
    id: 'acid-base-titration',
    curriculumId: '2bac-chim-dosages-acido-basiques',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC', '2BAC'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Dosage / Titrage acido-basique (pH-métrique)', ar: 'المعايرة حمض - قاعدة (تتبع pH)' },
    subtitle: { fr: 'Courbe pH = f(Vb), point d’équivalence E et indicateur coloré', ar: 'المنحنى pH = f(Vb)، نقطة التكافؤ E والكاشف الملون' },
    hypothesis: {
      fr: 'À l’équivalence, les réactifs titré et titrant ont été introduits dans les proportions stœchiométriques (Ca·Va = Cb·VbE).',
      ar: 'عند التكافؤ، يتفاعل الحمض والقاعدة بنسب تناسقية (Ca·Va = Cb·VbE).',
    },
    equations: ['Ca · Va = Cb · VbE', 'HA + HO⁻ → A⁻ + H₂O', 'pH = pKa + log([A⁻]/[HA])'],
    assumptions: {
      fr: 'Réaction de dosage totale, rapide et unique. Solution aqueuse à 25 °C (pKe = 14).',
      ar: 'تفاعل المعايرة كلي وسريع ووحيد. محلول مائي عند 25°C.',
    },
    params: [
      { key: 'Ca', label: { fr: 'Concentration acide Ca', ar: 'تركيز الحمض Ca' }, symbol: 'Ca', unit: 'mol/L', min: 0.02, max: 0.2, step: 0.01, defaultValue: 0.1 },
      { key: 'Va', label: { fr: 'Volume acide Va', ar: 'حجم الحمض Va' }, symbol: 'Va', unit: 'mL', min: 10, max: 30, step: 2, defaultValue: 20 },
      { key: 'Cb', label: { fr: 'Concentration base Cb', ar: 'تركيز القاعدة Cb' }, symbol: 'Cb', unit: 'mol/L', min: 0.05, max: 0.25, step: 0.01, defaultValue: 0.1 },
      { key: 'Vb', label: { fr: 'Volume versé Vb', ar: 'الحجم المضاف Vb' }, symbol: 'Vb', unit: 'mL', min: 0, max: 40, step: 0.5, defaultValue: 12 },
    ],
    scenarios: [
      {
        id: 'titr-before',
        label: { fr: 'Avant équivalence (10 mL)', ar: 'قبل التكافؤ (10 mL)' },
        description: { fr: 'Milieu acide, BBT jaune.', ar: 'وسط حمضي، أزرق البروموتيمول أصفر.' },
        params: { Ca: 0.1, Va: 20, Cb: 0.1, Vb: 10 },
      },
      {
        id: 'titr-eq',
        label: { fr: 'À l’équivalence (20 mL)', ar: 'عند التكافؤ (20 mL)' },
        description: { fr: 'Saut de pH brutal, virage vert → bleu.', ar: 'قفزة pH حادة، تغير اللون.' },
        params: { Ca: 0.1, Va: 20, Cb: 0.1, Vb: 20 },
      },
      {
        id: 'titr-after',
        label: { fr: 'Après équivalence (30 mL)', ar: 'بعد التكافؤ (30 mL)' },
        description: { fr: 'Excès de base HO⁻, milieu basique.', ar: 'فائض من القاعدة، وسط قاعدي.' },
        params: { Ca: 0.1, Va: 20, Cb: 0.1, Vb: 30 },
      },
    ],
    compute: (p) => {
      const VbE = (p.Ca * p.Va) / p.Cb;
      const calcPH = (vb: number) => {
        const nA = p.Ca * p.Va * 1e-3;
        const nB = p.Cb * vb * 1e-3;
        const Vtot = (p.Va + vb) * 1e-3;
        if (Math.abs(nA - nB) < 1e-6) return 7;
        if (nA > nB) {
          const h3o = (nA - nB) / Vtot;
          return Math.max(0.5, Math.min(6.95, -Math.log10(h3o)));
        }
        const oh = (nB - nA) / Vtot;
        return Math.min(13.8, Math.max(7.05, 14 + Math.log10(oh)));
      };
      const phNow = calcPH(p.Vb);
      const data = Array.from({ length: 81 }, (_, i) => {
        const v = (i / 80) * 40;
        return { x: v, y: calcPH(v) };
      });
      return {
        outputs: [
          { label: { fr: 'pH mesuré', ar: 'قيمة pH' }, symbol: 'pH', value: phNow.toFixed(2), unit: '', accent: phNow < 6.5 ? 'amber' : phNow > 7.5 ? 'sky' : 'emerald' },
          { label: { fr: 'Volume équivalent', ar: 'الحجم عند التكافؤ' }, symbol: 'VbE', value: VbE.toFixed(1), unit: 'mL', accent: 'rose' },
          { label: { fr: 'Avancement', ar: 'التقدم' }, symbol: 'Vb/VbE', value: ((p.Vb / VbE) * 100).toFixed(0), unit: '%', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Courbe de dosage pH = f(Vb)', ar: 'منحنى المعايرة pH = f(Vb)' },
          xLabel: 'Vb (mL)',
          yLabel: 'pH',
          xMin: 0,
          xMax: 40,
          yMin: 0,
          yMax: 14,
          series: [{ label: 'pH(Vb)', color: '#38bdf8', data }],
          markers: [
            { x: VbE, label: `VbE=${VbE.toFixed(1)}`, color: '#fb7185' },
            { x: p.Vb, label: 'Vb', color: '#34d399' },
            { y: 7, label: 'pH 7', color: '#475569' },
          ],
        },
      };
    },
  },
  {
    id: 'daniell-cell',
    curriculumId: '2bac-chim-piles-production-energie',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: { fr: 'Pile Daniell (Zn / Cu) — Production d’énergie', ar: 'عمود دانيال (Zn / Cu) — إنتاج الطاقة' },
    subtitle: { fr: 'Demi-piles, pont salin, sens des électrons et quantité d’électricité Q', ar: 'نصفي العمود، القنطرة الملحية، منحى الإلكترونات وكمية الكهرباء Q' },
    hypothesis: {
      fr: 'La réaction spontanée d’oxydo-réduction génère un courant continu tant que le réactif limitant n’est pas épuisé.',
      ar: 'التفاعل التلقائي أكسدة-اختزال يولد تياراً مستمراً طالما لم يُستهلك المتفاعل المحد.',
    },
    equations: ['Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'Q = I · Δt = n(e⁻) · F', 'F = 96 500 C/mol'],
    assumptions: {
      fr: 'Intensité I supposée constante pendant Δt, conditions standard à 25 °C (f.e.m. ≈ 1.10 V).',
      ar: 'شدة التيار I ثابتة خلال Δt، شروط قياسية عند 25°C.',
    },
    params: [
      { key: 'I', label: { fr: 'Intensité débitée', ar: 'شدة التيار' }, symbol: 'I', unit: 'mA', min: 20, max: 500, step: 20, defaultValue: 180 },
      { key: 'minutes', label: { fr: 'Durée de fonctionnement', ar: 'مدة الاشتغال' }, symbol: 'Δt', unit: 'min', min: 5, max: 120, step: 5, defaultValue: 30 },
    ],
    scenarios: [
      {
        id: 'dan-normal',
        label: { fr: 'Fonctionnement 30 min', ar: 'اشتغال لمدة 30 دقيقة' },
        description: { fr: 'I = 180 mA : calculer Δm(Zn) et Δm(Cu).', ar: 'I = 180 mA : حساب تغير الكتلة.' },
        params: { I: 180, minutes: 30 },
      },
      {
        id: 'dan-long',
        label: { fr: 'Débit fort (2 h, 400 mA)', ar: 'اشتغال قوي (ساعتان)' },
        description: { fr: 'Forte usure de l’anode Zn et dépôt Cu.', ar: 'تآكل كبير لصفيحة الزنك وترسب النحاس.' },
        params: { I: 400, minutes: 120 },
      },
    ],
    compute: (p) => {
      const F = 96500;
      const Q = (p.I * 1e-3) * (p.minutes * 60);
      const nE = Q / F;
      const dmZn = (nE / 2) * 65.4;
      const dmCu = (nE / 2) * 63.5;
      const c0 = 0.5; // mol/L in V = 100 mL per half-cell
      const vol = 0.1; // L
      const cuData: { x: number; y: number }[] = [];
      const znData: { x: number; y: number }[] = [];
      for (let tMin = 0; tMin <= 120; tMin += 4) {
        const xMol = ((p.I * 1e-3) * (tMin * 60)) / (2 * F);
        const dC = Math.min(c0, xMol / vol);
        cuData.push({ x: tMin, y: Math.max(0, c0 - dC) });
        znData.push({ x: tMin, y: c0 + dC });
      }
      return {
        outputs: [
          { label: { fr: 'Charge électrique Q', ar: 'كمية الكهرباء Q' }, symbol: 'Q', value: Q.toFixed(1), unit: 'C', accent: 'sky' },
          { label: { fr: 'Masse Zn consommée', ar: 'كتلة الزنك المستهلكة' }, symbol: 'Δm(Zn)', value: dmZn.toFixed(3), unit: 'g', accent: 'amber' },
          { label: { fr: 'Masse Cu déposée', ar: 'كتلة النحاس المترسبة' }, symbol: 'Δm(Cu)', value: dmCu.toFixed(3), unit: 'g', accent: 'emerald' },
        ],
        graph: {
          title: { fr: 'Évolution des concentrations [Cu²⁺](t) et [Zn²⁺](t)', ar: 'تطور التركيزين [Cu²⁺](t) و [Zn²⁺](t)' },
          xLabel: 't (min)',
          yLabel: 'C (mol/L)',
          xMin: 0,
          xMax: 120,
          yMin: 0,
          yMax: 0.8,
          series: [
            { label: '[Cu²⁺](t)', color: '#38bdf8', data: cuData },
            { label: '[Zn²⁺](t)', color: '#fbbf24', data: znData },
          ],
          markers: [
            { x: p.minutes, label: `Δt=${p.minutes} min`, color: '#34d399' },
          ],
        },
      };
    },
  },
];
