import { LabDefinition } from '../../types/lab';

export const OPTICS_LABS: LabDefinition[] = [
  {
    id: 'thin-lens',
    curriculumId: '1bac-phys-lentille-mince-convergente',
    batch: 2,
    cycle: 'Lycée',
    levels: ['2AC', '1BAC'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Lentille mince convergente — Conjugaison', ar: 'العدسة الرقيقة المجمعة — علاقة التوافق' },
    subtitle: { fr: 'Construction géométrique des rayons et position de l’image A′B′', ar: 'الإنشاء الهندسي للأشعة وموضع الصورة A′B′' },
    hypothesis: {
      fr: 'La position et la taille de l’image dépendent de la distance objet |OA| par rapport à la distance focale f′.',
      ar: 'موضع وطول الصورة يتعلقان بمسافة الجسم |OA| مقارنة بالبعد البؤري f′.',
    },
    equations: [
      '1/OA′ - 1/OA = 1/f′ = C',
      'γ = A′B′/AB = OA′/OA',
      'OA < 0 (objet réel)',
    ],
    assumptions: {
      fr: 'Conditions de Gauss (rayons paraxiaux faiblement inclinés), lentille mince dans l’air.',
      ar: 'شروط غاوس (أشعة قريبة من المحور البصري)، عدسة رقيقة في الهواء.',
    },
    params: [
      { key: 'f', label: { fr: 'Distance focale', ar: 'البعد البؤري' }, symbol: "f'", unit: 'cm', min: 10, max: 40, step: 2, defaultValue: 20 },
      { key: 'd', label: { fr: 'Distance objet |OA|', ar: 'مسافة الجسم |OA|' }, symbol: '|OA|', unit: 'cm', min: 12, max: 90, step: 2, defaultValue: 45 },
      { key: 'h', label: { fr: 'Taille objet AB', ar: 'طول الجسم AB' }, symbol: 'AB', unit: 'cm', min: 2, max: 12, step: 0.5, defaultValue: 6 },
    ],
    scenarios: [
      {
        id: 'lens-real-inv',
        label: { fr: 'Image réelle renversée (|OA| > 2f′)', ar: 'صورة حقيقية مقلوبة' },
        description: { fr: 'Image plus petite entre F′ et 2F′.', ar: 'صورة أصغر بين F′ و 2F′.' },
        params: { f: 20, d: 60, h: 6 },
      },
      {
        id: 'lens-2f',
        label: { fr: 'Symétrie (|OA| = 2f′)', ar: 'تناظر (|OA| = 2f′)' },
        description: { fr: 'γ = -1 : image réelle de même taille.', ar: 'γ = -1 : صورة حقيقية بنفس الطول.' },
        params: { f: 20, d: 40, h: 6 },
      },
      {
        id: 'lens-loupe',
        label: { fr: 'Mode loupe (|OA| < f′)', ar: 'وضع المكبرة (|OA| < f′)' },
        description: { fr: 'Image virtuelle, droite et agrandie.', ar: 'صورة وهمية، معتدلة ومكبرة.' },
        params: { f: 25, d: 16, h: 5 },
      },
    ],
    compute: (p) => {
      const OA = -p.d;
      const denom = 1 / p.f + 1 / OA;
      const isInfinity = Math.abs(denom) < 1e-4;
      const OAp = isInfinity ? Infinity : 1 / denom;
      const gamma = isInfinity ? Infinity : OAp / OA;
      const ApBp = isInfinity ? Infinity : gamma * p.h;
      const C = 100 / p.f;
      const nature = isInfinity
        ? { fr: 'À l’infini', ar: 'في اللانهاية' }
        : OAp > 0
          ? { fr: 'Réelle, renversée', ar: 'حقيقية ومقلوبة' }
          : { fr: 'Virtuelle, droite (loupe)', ar: 'وهمية ومعتدلة (مكبرة)' };
      const clampOAp = (val: number) => Math.max(-150, Math.min(150, val));
      const virtualData: { x: number; y: number }[] = [];
      const realData: { x: number; y: number }[] = [];
      for (let d = 5; d <= 90; d += 1) {
        if (Math.abs(d - p.f) < 1.5) continue;
        const val = (d * p.f) / (d - p.f);
        if (!Number.isFinite(val)) continue;
        const pt = { x: d, y: clampOAp(val) };
        if (d < p.f) virtualData.push(pt);
        else realData.push(pt);
      }
      const series = [
        ...(realData.length > 0 ? [{ label: "OA' (réelle, |OA| > f')", color: '#38bdf8', data: realData }] : []),
        ...(virtualData.length > 0 ? [{ label: "OA' (virtuelle, |OA| < f')", color: '#a78bfa', data: virtualData, dashed: true }] : []),
      ];
      const markers = [
        {
          x: p.d,
          ...(Number.isFinite(OAp) ? { y: clampOAp(OAp) } : {}),
          label: `|OA|=${p.d} cm`,
          color: '#fbbf24',
        },
        { x: p.f, label: `f'=${p.f} cm`, color: '#fb7185' },
      ];
      return {
        outputs: [
          { label: { fr: 'Vergence', ar: 'قوة العدسة' }, symbol: 'C', value: C.toFixed(2), unit: 'δ', accent: 'amber' },
          { label: { fr: 'Position image', ar: 'موضع الصورة' }, symbol: "OA'", value: isInfinity ? '∞' : OAp.toFixed(1), unit: 'cm', accent: 'sky' },
          { label: { fr: 'Grandissement', ar: 'التكبير' }, symbol: 'γ', value: isInfinity ? '∞' : gamma.toFixed(2), unit: '', accent: 'emerald' },
          { label: { fr: 'Taille image', ar: 'طول الصورة' }, symbol: "A'B'", value: isInfinity ? '∞' : ApBp.toFixed(1), unit: 'cm', accent: 'rose' },
        ],
        statusNote: nature,
        graph: {
          title: { fr: "Position de l'image OA' en fonction de |OA|", ar: "موضع الصورة OA' بدلالة مسافة الجسم |OA|" },
          xLabel: '|OA| (cm)',
          yLabel: "OA' (cm)",
          xMin: 5,
          xMax: 90,
          yMin: -150,
          yMax: 150,
          series,
          markers,
        },
      };
    },
  },
  {
    id: 'diffraction',
    curriculumId: '2bac-phys-propagation-onde-lumineuse',
    batch: 2,
    cycle: 'Lycée',
    levels: ['2BAC'],
    semester: 'S1',
    domain: 'Optique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: { fr: 'Diffraction d’une onde lumineuse', ar: 'حيود موجة ضوئية' },
    subtitle: { fr: 'Laser monochromatique, fente fine a et écran à distance D', ar: 'ليزر أحادي اللون، شق رقيق a وشاشة على مسافة D' },
    hypothesis: {
      fr: 'L’écart angulaire θ augmente quand la longueur d’onde λ augmente ou quand la largeur de la fente a diminue.',
      ar: 'الفرق الزاوي θ يزداد كلما زاد طول الموجة λ أو نقص عرض الشق a.',
    },
    equations: ['θ = λ / a', 'L = (2 · λ · D) / a', 'I(x) ∝ sinc²(π · a · x / (λ · D))'],
    assumptions: {
      fr: 'Approximation des petits angles (tan θ ≈ θ), diffraction de Fraunhofer (D ≫ a).',
      ar: 'تقريب الزوايا الصغيرة (tan θ ≈ θ)، حيود فراونهوفر.',
    },
    params: [
      { key: 'lambda', label: { fr: 'Longueur d’onde', ar: 'طول الموجة' }, symbol: 'λ', unit: 'nm', min: 400, max: 700, step: 10, defaultValue: 632 },
      { key: 'a', label: { fr: 'Largeur de la fente', ar: 'عرض الشق' }, symbol: 'a', unit: 'µm', min: 20, max: 200, step: 10, defaultValue: 80 },
      { key: 'D', label: { fr: 'Distance fente-écran', ar: 'المسافة شق-شاشة' }, symbol: 'D', unit: 'm', min: 0.5, max: 3, step: 0.1, defaultValue: 1.5 },
    ],
    scenarios: [
      {
        id: 'diff-hene',
        label: { fr: 'Laser He-Ne rouge (632 nm)', ar: 'ليزر أحمر He-Ne (632 nm)' },
        description: { fr: 'Tache centrale large pour a = 80 µm.', ar: 'بقعة مركزية عريضة.' },
        params: { lambda: 632, a: 80, D: 1.5 },
      },
      {
        id: 'diff-green',
        label: { fr: 'Laser vert (532 nm)', ar: 'ليزر أخضر (532 nm)' },
        description: { fr: 'Comparer L avec le laser rouge.', ar: 'مقارنة L مع الليزر الأحمر.' },
        params: { lambda: 532, a: 80, D: 1.5 },
      },
      {
        id: 'diff-narrow',
        label: { fr: 'Fente très fine (40 µm)', ar: 'شق جد رقيق (40 µm)' },
        description: { fr: 'La tache centrale double de largeur.', ar: 'عرض البقعة المركزية يتضاعف.' },
        params: { lambda: 632, a: 40, D: 1.5 },
      },
    ],
    compute: (p) => {
      const lam = p.lambda * 1e-9;
      const a = p.a * 1e-6;
      const theta = lam / a;
      const L = (2 * lam * p.D) / a;
      const halfSpan = Math.max(L * 1.4, 0.03);
      const data = Array.from({ length: 121 }, (_, k) => {
        const x = -halfSpan + (k / 120) * (2 * halfSpan);
        const u = (Math.PI * a * x) / (lam * p.D);
        const inten = Math.abs(u) < 1e-6 ? 1 : Math.pow(Math.sin(u) / u, 2);
        return { x: x * 1000, y: inten };
      });
      return {
        outputs: [
          { label: { fr: 'Écart angulaire', ar: 'الفرق الزاوي' }, symbol: 'θ', value: (theta * 1000).toFixed(2), unit: 'mrad', accent: 'amber' },
          { label: { fr: 'Largeur tache centrale', ar: 'عرض البقعة المركزية' }, symbol: 'L', value: (L * 100).toFixed(2), unit: 'cm', accent: 'sky' },
        ],
        graph: {
          title: { fr: 'Profil d’intensité I(x) sur l’écran', ar: 'شدة الإضاءة I(x) على الشاشة' },
          xLabel: 'x (mm)',
          yLabel: 'I / I₀',
          xMin: -halfSpan * 1000,
          xMax: halfSpan * 1000,
          yMin: 0,
          yMax: 1.05,
          series: [{ label: 'I(x)', color: '#fb7185', data }],
          markers: [
            { x: (-L / 2) * 1000, label: '-L/2', color: '#38bdf8' },
            { x: (L / 2) * 1000, label: '+L/2', color: '#38bdf8' },
          ],
        },
      };
    },
  },
];
