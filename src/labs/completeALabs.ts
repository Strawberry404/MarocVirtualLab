import { GraphMarker, LabDefinition } from '../types/lab';

interface ElementSpec {
  z: number;
  a: number;
  symbol: string;
  nameFr: string;
  nameAr: string;
}

const ELEMENTS_1_TO_18: readonly ElementSpec[] = [
  { z: 1, a: 1, symbol: 'H', nameFr: 'Hydrogène', nameAr: 'الهيدروجين' },
  { z: 2, a: 4, symbol: 'He', nameFr: 'Hélium', nameAr: 'الهيليوم' },
  { z: 3, a: 7, symbol: 'Li', nameFr: 'Lithium', nameAr: 'الليثيوم' },
  { z: 4, a: 9, symbol: 'Be', nameFr: 'Béryllium', nameAr: 'البيريليوم' },
  { z: 5, a: 11, symbol: 'B', nameFr: 'Bore', nameAr: 'البور' },
  { z: 6, a: 12, symbol: 'C', nameFr: 'Carbone', nameAr: 'الكربون' },
  { z: 7, a: 14, symbol: 'N', nameFr: 'Azote', nameAr: 'الآزوت' },
  { z: 8, a: 16, symbol: 'O', nameFr: 'Oxygène', nameAr: 'الأكسجين' },
  { z: 9, a: 19, symbol: 'F', nameFr: 'Fluor', nameAr: 'الفلور' },
  { z: 10, a: 20, symbol: 'Ne', nameFr: 'Néon', nameAr: 'النيون' },
  { z: 11, a: 23, symbol: 'Na', nameFr: 'Sodium', nameAr: 'الصوديوم' },
  { z: 12, a: 24, symbol: 'Mg', nameFr: 'Magnésium', nameAr: 'المغنيسيوم' },
  { z: 13, a: 27, symbol: 'Al', nameFr: 'Aluminium', nameAr: 'الألومنيوم' },
  { z: 14, a: 28, symbol: 'Si', nameFr: 'Silicium', nameAr: 'السيليسيوم' },
  { z: 15, a: 31, symbol: 'P', nameFr: 'Phosphore', nameAr: 'الفوسفور' },
  { z: 16, a: 32, symbol: 'S', nameFr: 'Soufre', nameAr: 'الكبريت' },
  { z: 17, a: 35, symbol: 'Cl', nameFr: 'Chlore', nameAr: 'الكلور' },
  { z: 18, a: 40, symbol: 'Ar', nameFr: 'Argon', nameAr: 'الأرغون' },
] as const;

function getShells(z: number): { k: number; l: number; m: number; outer: number; formula: string } {
  const safeZ = Math.max(1, Math.min(18, Math.round(z)));
  const k = Math.min(2, safeZ);
  const l = Math.min(8, Math.max(0, safeZ - 2));
  const m = Math.max(0, safeZ - 10);
  const outer = m > 0 ? m : l > 0 ? l : k;
  const parts: string[] = [`(K)^${k}`];
  if (l > 0) parts.push(`(L)^${l}`);
  if (m > 0) parts.push(`(M)^${m}`);
  return { k, l, m, outer, formula: parts.join(' ') };
}

const MAGNET_K = 120; // N·cm²
const BOYLE_P0 = 1013; // hPa
const BOYLE_V0 = 60; // mL
const C_WATER = 4.18; // J/(g·°C)

export const COMPLETE_A_LABS: LabDefinition[] = [
  // =========================================================================
  // 1. MAGNET-PROPERTIES (3AP / 5AP)
  // =========================================================================
  {
    id: 'magnet-properties',
    curriculumId: '3ap-ev-proprietes-aimant',
    batch: 5,
    cycle: 'Primaire',
    levels: ['3AP', '5AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Propriétés des aimants et interaction magnétique',
      ar: 'خصائص المغناطيس والتأثير المغناطيسي',
    },
    subtitle: {
      fr: 'Pôles Nord/Sud, attraction/répulsion, loi en 1/d² et boussole',
      ar: 'القطب الشمالي والجنوبي، التجاذب والتنافر، قانون 1/d² والبوصلة',
    },
    hypothesis: {
      fr: 'Deux pôles magnétiques de noms contraires (N–S) s’attirent tandis que deux pôles de même nom (N–N) se repoussent avec une force qui décroît rapidement comme 1/d².',
      ar: 'يتجاذب القطبان المغناطيسيان المختلفان (N–S) بينما يتنافر القطبان المتشابهان (N–N) بقوة تتناقص بسرعة وفق 1/d².',
    },
    equations: [
      'F(d) = k / d²   (k = 120 N·cm²)',
      'Pôles contraires (N–S) ⇒ Attraction',
      'Mêmes pôles (N–N ou S–S) ⇒ Répulsion',
      'B(d) ∝ 1 / d²   (champ magnétique local)',
    ],
    assumptions: {
      fr: 'Deux aimants droits identiques alignés sans frottement sur un rail gradué en centimètres, loin de toute masse ferromagnétique perturbatrice.',
      ar: 'مغناطيسان مستقيمان متماثلان مصطفان دون احتكاك على سكة مدرجة بالسنتيمتر بعيداً عن الأجسام الحديدية المشوشة.',
    },
    params: [
      {
        key: 'dist',
        label: { fr: 'Distance entre les pôles d', ar: 'المسافة بين القطبين d' },
        symbol: 'd',
        unit: 'cm',
        min: 2,
        max: 20,
        step: 1,
        defaultValue: 8,
      },
      {
        key: 'orientation',
        label: { fr: 'Orientation des pôles', ar: 'وضعية الأقطاب' },
        symbol: 'Pôles',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Pôles opposés N–S (Attraction)', ar: 'أقطاب مختلفة N–S (تجاذب)' } },
          { value: 1, label: { fr: 'Mêmes pôles N–N (Répulsion)', ar: 'أقطاب متشابهة N–N (تنافر)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'mag-attract-close',
        label: { fr: 'Attraction forte (N–S, 4 cm)', ar: 'تجاذب قوي (N–S، 4 cm)' },
        description: {
          fr: 'Deux pôles opposés rapprochés à 4 cm : la force d’attraction atteint 7,50 N.',
          ar: 'قطبان مختلفان على مسافة 4 cm: تبلغ قوة التجاذب 7,50 N.',
        },
        params: { dist: 4, orientation: 0 },
      },
      {
        id: 'mag-repel',
        label: { fr: 'Répulsion nette (N–N, 5 cm)', ar: 'تنافر واضح (N–N، 5 cm)' },
        description: {
          fr: 'Deux pôles Nord face à face : force répulsive de 4,80 N qui écarte les aimants.',
          ar: 'قطبان شماليان متقابلان: قوة تنافر قدرها 4,80 N تُبعد المغناطيسين.',
        },
        params: { dist: 5, orientation: 1 },
      },
      {
        id: 'mag-far',
        label: { fr: 'Interaction faible (16 cm)', ar: 'تأثير ضعيف (16 cm)' },
        description: {
          fr: 'À grande distance (16 cm), l’interaction magnétique devient très faible (0,47 N).',
          ar: 'على مسافة كبيرة (16 cm)، يصبح التأثير المغناطيسي ضعيفاً جداً (0,47 N).',
        },
        params: { dist: 16, orientation: 0 },
      },
    ],
    compute: (params) => {
      const dist = Math.max(2, Math.min(20, params.dist ?? 8));
      const orientation = Math.round(params.orientation ?? 0);
      const isAttraction = orientation === 0;
      const force = MAGNET_K / (dist * dist);
      const fieldMt = 320 / (dist * dist);

      const curve: { x: number; y: number }[] = [];
      for (let d = 2; d <= 20; d += 0.5) {
        curve.push({ x: d, y: MAGNET_K / (d * d) });
      }
      const markers: GraphMarker[] = [
        { x: dist, y: force, label: `d=${dist} cm (${force.toFixed(2)} N)`, color: isAttraction ? '#34d399' : '#f43f5e' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Force magnétique', ar: 'القوة المغناطيسية' },
            symbol: 'F',
            value: force.toFixed(2),
            unit: 'N',
            accent: isAttraction ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Type d’interaction', ar: 'نوع التأثير' },
            symbol: 'Type',
            value: isAttraction ? 'Attraction (N–S)' : 'Répulsion (N–N)',
            unit: '',
            accent: isAttraction ? 'sky' : 'amber',
          },
          {
            label: { fr: 'Champ magnétique local', ar: 'المجال المغناطيسي' },
            symbol: 'B',
            value: fieldMt.toFixed(1),
            unit: 'mT',
            accent: 'sky',
          },
          {
            label: { fr: 'Intensité relative', ar: 'شدة التأثير' },
            symbol: 'Niveau',
            value: dist <= 5 ? 'Forte' : dist <= 11 ? 'Moyenne' : 'Faible',
            unit: '',
            accent: dist <= 5 ? 'emerald' : 'amber',
          },
        ],
        graph: {
          title: { fr: 'Force magnétique F(d) en 1/d²', ar: 'القوة المغناطيسية F(d) بدلالة المسافة' },
          xLabel: 'd (cm)',
          yLabel: 'F (N)',
          xMin: 2,
          xMax: 20,
          yMin: 0,
          yMax: 32,
          series: [{ label: 'F(d) = k/d²', color: isAttraction ? '#34d399' : '#fb7185', data: curve }],
          markers,
        },
        statusNote: {
          fr: isAttraction
            ? `Les pôles opposés N–S s’attirent avec F = ${force.toFixed(2)} N ; l’aiguille de la boussole s’oriente suivant les lignes de champ.`
            : `Les pôles identiques N–N se repoussent avec F = ${force.toFixed(2)} N ; les lignes de champ s’écartent entre les deux aimants.`,
          ar: isAttraction
            ? `يتجاذب القطبان المختلفان N–S بقوة F = ${force.toFixed(2)} N وتصطف إبرة البوصلة وفق خطوط المجال.`
            : `يتنافر القطبان المتشابهان N–N بقوة F = ${force.toFixed(2)} N وتتباعد خطوط المجال بين المغناطيسين.`,
        },
      };
    },
  },

  // =========================================================================
  // 2. THERMOMETER-HEAT (3AP)
  // =========================================================================
  {
    id: 'thermometer-heat',
    curriculumId: '3ap-ev-thermometre-chaleur',
    batch: 4,
    cycle: 'Primaire',
    levels: ['3AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Thermomètre, chaleur et équilibre thermique',
      ar: 'المحرار، الحرارة والتوازن الحراري',
    },
    subtitle: {
      fr: 'Mélange d’eau chaude et d’eau froide : température finale Tf',
      ar: 'مزج الماء الساخن بالماء البارد: درجة الحرارة النهائية Tf',
    },
    hypothesis: {
      fr: 'Lorsqu’on mélange deux masses d’eau à des températures différentes, la chaleur passe toujours du corps chaud vers le corps froid jusqu’à atteindre une température d’équilibre Tf comprise entre T₂ et T₁.',
      ar: 'عند مزج كتلتين من الماء بدرجتي حرارة مختلفتين، تنتقل الحرارة دائماً من الجسم الساخن إلى الجسم البارد حتى بلوغ درجة حرارة التوازن Tf المحصورة بين T₂ و T₁.',
    },
    equations: [
      'Tf = (m₁ · T₁ + m₂ · T₂) / (m₁ + m₂)',
      'Q_cédée = m₁ · c · (T₁ − Tf)',
      'Q_reçue = m₂ · c · (Tf − T₂)   (c = 4,18 J·g⁻¹·°C⁻¹)',
      'm_totale = m₁ + m₂',
    ],
    assumptions: {
      fr: 'Mélange adiabatique dans un récipient isolant (pertes thermiques négligeables avec l’air ambiant), eau pure de capacité thermique massique constante.',
      ar: 'مزج معزول حرارياً (إهمال الضياع الحراري مع الهواء المحيط) لماء خالص ذي سعة حرارية كتلية ثابتة.',
    },
    params: [
      {
        key: 'T1',
        label: { fr: 'Température eau chaude T₁', ar: 'درجة حرارة الماء الساخن T₁' },
        symbol: 'T₁',
        unit: '°C',
        min: 10,
        max: 90,
        step: 5,
        defaultValue: 80,
      },
      {
        key: 'T2',
        label: { fr: 'Température eau froide T₂', ar: 'درجة حرارة الماء البارد T₂' },
        symbol: 'T₂',
        unit: '°C',
        min: 5,
        max: 40,
        step: 5,
        defaultValue: 20,
      },
      {
        key: 'm1',
        label: { fr: 'Masse d’eau chaude m₁', ar: 'كتلة الماء الساخن m₁' },
        symbol: 'm₁',
        unit: 'g',
        min: 100,
        max: 500,
        step: 50,
        defaultValue: 200,
      },
      {
        key: 'm2',
        label: { fr: 'Masse d’eau froide m₂', ar: 'كتلة الماء البارد m₂' },
        symbol: 'm₂',
        unit: 'g',
        min: 100,
        max: 500,
        step: 50,
        defaultValue: 200,
      },
    ],
    scenarios: [
      {
        id: 'th-equal',
        label: { fr: 'Masses égales (Tf = moyenne)', ar: 'كتلتان متساويتان (Tf = المعدل)' },
        description: {
          fr: '200 g à 80 °C + 200 g à 20 °C donnent exactement 50,0 °C.',
          ar: '200 g عند 80 °C مع 200 g عند 20 °C تعطي بالضبط 50,0 °C.',
        },
        params: { T1: 80, T2: 20, m1: 200, m2: 200 },
      },
      {
        id: 'th-bath',
        label: { fr: 'Bain tiède idéal (38 °C)', ar: 'حمام دافئ مثالي (38 °C)' },
        description: {
          fr: '150 g d’eau chaude (80 °C) + 350 g d’eau froide (20 °C) ⇒ Tf = 38,0 °C.',
          ar: '150 g ماء ساخن (80 °C) + 350 g ماء بارد (20 °C) ⇐ Tf = 38,0 °C.',
        },
        params: { T1: 80, T2: 20, m1: 150, m2: 350 },
      },
      {
        id: 'th-hot-dom',
        label: { fr: 'Excès d’eau chaude (65 °C)', ar: 'فائض ماء ساخن (65 °C)' },
        description: {
          fr: '300 g à 80 °C + 100 g à 20 °C ⇒ Tf = 65,0 °C (trop chaud).',
          ar: '300 g عند 80 °C + 100 g عند 20 °C ⇐ Tf = 65,0 °C (ساخن جداً).',
        },
        params: { T1: 80, T2: 20, m1: 300, m2: 100 },
      },
    ],
    compute: (params) => {
      const T1 = Math.max(10, Math.min(90, params.T1 ?? 80));
      const T2 = Math.max(5, Math.min(40, params.T2 ?? 20));
      const m1 = Math.max(100, Math.min(500, params.m1 ?? 200));
      const m2 = Math.max(100, Math.min(500, params.m2 ?? 200));
      const mTot = m1 + m2;
      const Tf = (m1 * T1 + m2 * T2) / mTot;
      const qKj = (Math.abs(m1 * C_WATER * (T1 - Tf))) / 1000;

      const curve: { x: number; y: number }[] = [];
      for (let m = 100; m <= 500; m += 20) {
        curve.push({ x: m, y: (m * T1 + m2 * T2) / (m + m2) });
      }
      const markers: GraphMarker[] = [
        { x: m1, y: Tf, label: `Tf = ${Tf.toFixed(1)} °C`, color: Tf >= 36 && Tf <= 40 ? '#34d399' : '#fbbf24' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Température d’équilibre', ar: 'درجة حرارة التوازن' },
            symbol: 'Tf',
            value: Tf.toFixed(1),
            unit: '°C',
            accent: Tf >= 36 && Tf <= 40 ? 'emerald' : Tf > 50 ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Chaleur échangée', ar: 'كمية الحرارة المتبادلة' },
            symbol: 'Q',
            value: qKj.toFixed(1),
            unit: 'kJ',
            accent: 'amber',
          },
          {
            label: { fr: 'Masse totale', ar: 'الكتلة الإجمالية' },
            symbol: 'm_tot',
            value: mTot.toFixed(0),
            unit: 'g',
            accent: 'sky',
          },
          {
            label: { fr: 'Écart thermique', ar: 'الفرق الحراري' },
            symbol: 'ΔT',
            value: Math.abs(T1 - T2).toFixed(0),
            unit: '°C',
            accent: 'emerald',
          },
        ],
        graph: {
          title: { fr: 'Température d’équilibre Tf en fonction de m₁', ar: 'درجة حرارة التوازن Tf بدلالة m₁' },
          xLabel: 'm₁ (g)',
          yLabel: 'Tf (°C)',
          xMin: 100,
          xMax: 500,
          yMin: 0,
          yMax: 95,
          series: [{ label: 'Tf(m₁)', color: '#fb7185', data: curve }],
          markers,
        },
        statusNote: {
          fr: `L’eau chaude (${T1} °C) cède ${qKj.toFixed(1)} kJ à l’eau froide (${T2} °C) : le thermomètre se stabilise à Tf = ${Tf.toFixed(1)} °C.`,
          ar: `يفقد الماء الساخن (${T1} °C) طاقة حرارية قدرها ${qKj.toFixed(1)} kJ لصالح الماء البارد (${T2} °C) فيستقر المحرار عند Tf = ${Tf.toFixed(1)} °C.`,
        },
      };
    },
  },

  // =========================================================================
  // 3. MATTER-MIXTURES (4AP / 5AP)
  // =========================================================================
  {
    id: 'matter-mixtures',
    curriculumId: '5ap-ev-melanges-types',
    batch: 4,
    cycle: 'Primaire',
    levels: ['4AP', '5AP'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Mélanges homogènes et mélanges hétérogènes',
      ar: 'الخلائط المتجانسة والخلائط غير المتجانسة',
    },
    subtitle: {
      fr: 'Distinction visuelle des phases, dissolution, émulsion et décantation',
      ar: 'تمييز الأطوار بالعين المجردة، الذوبان، الاستحلاب والتصفيق',
    },
    hypothesis: {
      fr: 'Dans un mélange homogène (eau + sel, eau + sirop), on ne distingue qu’une seule phase à l’œil nu ; dans un mélange hétérogène (eau + huile, eau + sable), au moins deux constituants restent visibles au repos.',
      ar: 'في الخليط المتجانس (ماء + ملح، ماء + شراب) لا نلاحظ إلا طوراً واحداً بالعين المجردة؛ بينما في الخليط غير المتجانس (ماء + زيت، ماء + رمل) تبقى مكوناته مميزة عند السكون.',
    },
    equations: [
      'Mélange homogène ⇒ 1 seule phase limpide (miscible / soluble)',
      'Mélange hétérogène ⇒ ≥ 2 phases distinctes au repos',
      'Eau + Huile : ρ_huile (0,91) < ρ_eau (1,00) ⇒ l’huile flotte',
      'Eau + Sable : ρ_sable (2,65) > ρ_eau (1,00) ⇒ le sable décante',
    ],
    assumptions: {
      fr: 'Température ambiante (20 °C), pression atmosphérique normale, concentrations inférieures à la saturation pour le sel.',
      ar: 'درجة الحرارة الاعتيادية (20 °C) والضغط الجوي العادي، مع تركيز للملح أقل من حد الإشباع.',
    },
    params: [
      {
        key: 'mix',
        label: { fr: 'Type de mélange', ar: 'نوع الخليط' },
        symbol: 'Mélange',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Eau + Sel (Homogène)', ar: 'ماء + ملح (متجانس)' } },
          { value: 1, label: { fr: 'Eau + Sirop (Homogène)', ar: 'ماء + شراب (متجانس)' } },
          { value: 2, label: { fr: 'Eau + Huile (Hétérogène)', ar: 'ماء + زيت (غير متجانس)' } },
          { value: 3, label: { fr: 'Eau + Sable (Hétérogène)', ar: 'ماء + رمل (غير متجانس)' } },
        ],
      },
      {
        key: 'stir',
        label: { fr: 'Vitesse d’agitation', ar: 'سرعة التحريك' },
        symbol: 'Agitation',
        unit: '%',
        min: 0,
        max: 100,
        step: 20,
        defaultValue: 60,
      },
    ],
    scenarios: [
      {
        id: 'mm-salt',
        label: { fr: 'Eau salée limpide', ar: 'ماء مالح صافٍ' },
        description: {
          fr: 'Le sel se dissout totalement sous agitation : mélange homogène à 1 phase.',
          ar: 'يذوب الملح كلياً بالتحريك: خليط متجانس ذو طور واحد.',
        },
        params: { mix: 0, stir: 80 },
      },
      {
        id: 'mm-oil-rest',
        label: { fr: 'Eau + Huile au repos', ar: 'ماء + زيت في حالة سكون' },
        description: {
          fr: 'Sans agitation, l’huile moins dense forme une couche jaune nette au-dessus de l’eau.',
          ar: 'دون تحريك، يشكل الزيت الأقل كثافة طبقة صفراء واضحة فوق الماء.',
        },
        params: { mix: 2, stir: 0 },
      },
      {
        id: 'mm-sand-rest',
        label: { fr: 'Eau + Sable décanté', ar: 'ماء + رمل مترسب' },
        description: {
          fr: 'Au repos (0 %), les grains de sable se déposent au fond du bécher.',
          ar: 'عند السكون (0 %)، تترسب حبيبات الرمل في قعر الكأس.',
        },
        params: { mix: 3, stir: 0 },
      },
    ],
    compute: (params) => {
      const mix = Math.max(0, Math.min(3, Math.round(params.mix ?? 0)));
      const stir = Math.max(0, Math.min(100, params.stir ?? 60));
      const isHomogeneous = mix <= 1;
      const decanted = !isHomogeneous && stir === 0;
      const phases = isHomogeneous ? 1 : 2;
      const clarity = isHomogeneous ? (mix === 0 ? 96 : 92) : decanted ? 82 : Math.max(25, 78 - stir * 0.5);
      // Solubility / dissolved mass vs added mass in 100 mL water at 20 °C
      const satLimit = mix === 0 ? 36 : mix === 1 ? 50 : 0;
      const solubilityData = Array.from({ length: 26 }, (_, k) => {
        const added = k * 2;
        const dissolved = mix === 1 ? added : Math.min(added, satLimit);
        return { x: added, y: dissolved };
      });
      const mixMarkers: GraphMarker[] =
        mix === 0
          ? [{ x: 36, y: 36, label: 'Saturation NaCl (36 g/100mL)', color: '#fbbf24' }]
          : [];

      return {
        outputs: [
          {
            label: { fr: 'Classification', ar: 'التصنيف' },
            symbol: 'Nature',
            value: isHomogeneous ? 'Homogène' : 'Hétérogène',
            unit: '',
            accent: isHomogeneous ? 'sky' : 'amber',
          },
          {
            label: { fr: 'Phases visibles', ar: 'عدد الأطوار' },
            symbol: 'Phases',
            value: String(phases),
            unit: phases === 1 ? 'phase' : 'phases',
            accent: isHomogeneous ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'État physique', ar: 'الحالة المشاهدة' },
            symbol: 'État',
            value: isHomogeneous
              ? 'Solution limpide'
              : decanted
                ? 'Décanté (2 couches)'
                : mix === 2
                  ? 'Émulsion instable'
                  : 'Suspension trouble',
            unit: '',
            accent: decanted ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Limpidité', ar: 'الصفاء' },
            symbol: 'T',
            value: clarity.toFixed(0),
            unit: '%',
            accent: clarity >= 80 ? 'emerald' : 'amber',
          },
        ],
        graph: {
          title: { fr: 'Masse dissoute en fonction de la masse ajoutée (100 mL d’eau)', ar: 'الكتلة المذابة بدلالة الكتلة المضافة (100 mL ماء)' },
          xLabel: 'm_ajoutée (g)',
          yLabel: 'm_dissoute (g)',
          xMin: 0,
          xMax: 50,
          yMin: 0,
          yMax: 55,
          series: [
            {
              label: mix === 0 ? 'Eau + Sel (plateau 36 g)' : mix === 1 ? 'Eau + Sirop (miscible)' : 'Insoluble / Non miscible',
              color: isHomogeneous ? '#38bdf8' : '#fb7185',
              data: solubilityData,
            },
          ],
          markers: mixMarkers,
        },
        statusNote: {
          fr: isHomogeneous
            ? 'Mélange homogène : impossible de distinguer les constituants à l’œil nu.'
            : decanted
              ? 'Mélange hétérogène décanté : les deux phases sont nettement séparées par gravité.'
              : 'Mélange hétérogène agité : arrêtez l’agitateur (0 %) pour observer la séparation nette des deux phases.',
          ar: isHomogeneous
            ? 'خليط متجانس: لا يمكن التمييز بين مكوناته بالعين المجردة.'
            : decanted
              ? 'خليط غير متجانس مصفّق: انفصل الطوران بوضوح تحت تأثير الجاذبية.'
              : 'خليط غير متجانس متحرك: أوقف المحرك (0 %) لملاحظة انفصال الطورين بوضوح.',
        },
      };
    },
  },

  // =========================================================================
  // 4. MIXTURE-SEPARATION (5AP / 1AC)
  // =========================================================================
  {
    id: 'mixture-separation',
    curriculumId: '1ac-chim-separation-melanges',
    batch: 4,
    cycle: 'Collège',
    levels: ['5AP', '1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Techniques de séparation des mélanges',
      ar: 'تقنيات فصل مكونات الخلائط',
    },
    subtitle: {
      fr: 'Décantation, filtration sur papier filtre et distillation',
      ar: 'التصفيق، الترشيح عبر ورق الترشيح والتقطير',
    },
    hypothesis: {
      fr: 'On choisit la technique de séparation selon la nature du mélange : décantation puis filtration pour un mélange hétérogène boueux, et distillation pour obtenir de l’eau pure à partir d’un mélange homogène.',
      ar: 'نختار تقنية الفصل حسب طبيعة الخليط: التصفيق ثم الترشيح لفصل خليط غير متجانس عكر، والتقطير للحصول على ماء خالص انطلاقاً من خليط متجانس.',
    },
    equations: [
      'Décantation : séparation par différence de densité (repos)',
      'Filtration : résidu solide (papier filtre) + filtrat limpide',
      'Distillation : vaporisation (100 °C) + condensation ⇒ distillat pur',
      'V_récupéré = V₀ · (Avancement / 100)',
    ],
    assumptions: {
      fr: 'Volume initial de mélange V₀ = 200 mL ; papier filtre à pores fins retenant les particules solides en suspension.',
      ar: 'الحجم البدئي للخليط V₀ = 200 mL، مع ورق ترشيح ذي مسام دقيقة تحجز الدقائق الصلبة العالقة.',
    },
    params: [
      {
        key: 'method',
        label: { fr: 'Technique de séparation', ar: 'تقنية الفصل' },
        symbol: 'Méthode',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Décantation', ar: 'التصفيق' } },
          { value: 1, label: { fr: 'Filtration', ar: 'الترشيح' } },
          { value: 2, label: { fr: 'Distillation', ar: 'التقطير' } },
        ],
      },
      {
        key: 'progress',
        label: { fr: 'Avancement de l’opération', ar: 'تقدم العملية' },
        symbol: 'Avanc.',
        unit: '%',
        min: 0,
        max: 100,
        step: 10,
        defaultValue: 50,
      },
    ],
    scenarios: [
      {
        id: 'ms-decant',
        label: { fr: 'Décantation en cours', ar: 'التصفيق قيد الإنجاز' },
        description: {
          fr: 'Les particules lourdes de boue se déposent lentement au fond du récipient.',
          ar: 'تترسب الدقائق الثقيلة للطين ببطء في قعر الإناء.',
        },
        params: { method: 0, progress: 60 },
      },
      {
        id: 'ms-filter-full',
        label: { fr: 'Filtration complète (100 %)', ar: 'ترشيح كامل (100 %)' },
        description: {
          fr: 'Toute la boue reste sur le papier filtre ; on recueille 200 mL de filtrat limpide.',
          ar: 'يبقى الطين على ورق الترشيح ونحصل على 200 mL من الرشاحة الصافية.',
        },
        params: { method: 1, progress: 100 },
      },
      {
        id: 'ms-distill',
        label: { fr: 'Distillation (eau pure)', ar: 'التقطير (ماء خالص)' },
        description: {
          fr: 'L’eau vaporisée puis condensée dans le réfrigérant donne un distillat pur à 99,9 %.',
          ar: 'يتبخر الماء ثم يتكاثف في المبرد ليعطي قطارة نقية بنسبة 99,9 %.',
        },
        params: { method: 2, progress: 80 },
      },
    ],
    compute: (params) => {
      const method = Math.max(0, Math.min(2, Math.round(params.method ?? 1)));
      const progress = Math.max(0, Math.min(100, params.progress ?? 50));
      const vCollected = (200 * progress) / 100;
      const basePurity = method === 0 ? 72 : method === 1 ? 94 : 99.8;
      const purity = progress === 0 ? 30 : 30 + ((basePurity - 30) * progress) / 100;
      const methodName = method === 0 ? 'Décantation' : method === 1 ? 'Filtration' : 'Distillation';
      const productLabel = method === 0 ? 'Surnageant' : method === 1 ? 'Filtrat limpide' : 'Distillat pur';

      const curve: { x: number; y: number }[] = [];
      for (let p = 0; p <= 100; p += 10) {
        curve.push({ x: p, y: (200 * p) / 100 });
      }
      const markers: GraphMarker[] = [
        { x: progress, y: vCollected, label: `${vCollected.toFixed(0)} mL`, color: '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Technique active', ar: 'التقنية المستعملة' },
            symbol: 'Procédé',
            value: methodName,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Volume récupéré', ar: 'الحجم المحصل عليه' },
            symbol: 'V',
            value: vCollected.toFixed(0),
            unit: 'mL',
            accent: 'emerald',
          },
          {
            label: { fr: 'Pureté estimée', ar: 'نسبة النقاوة' },
            symbol: 'Pureté',
            value: purity.toFixed(1),
            unit: '%',
            accent: purity >= 90 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Phase obtenue', ar: 'الناتج المحصل' },
            symbol: 'Produit',
            value: productLabel,
            unit: '',
            accent: 'sky',
          },
        ],
        graph: {
          title: { fr: 'Volume récupéré V en fonction de l’avancement', ar: 'الحجم المحصل V بدلالة تقدم العملية' },
          xLabel: 'Avancement (%)',
          yLabel: 'V (mL)',
          xMin: 0,
          xMax: 100,
          yMin: 0,
          yMax: 220,
          series: [{ label: 'V(avancement)', color: '#38bdf8', data: curve }],
          markers,
        },
        statusNote: {
          fr:
            method === 1
              ? `Filtration à ${progress} % : le papier filtre retient les résidus solides et laisse passer ${vCollected.toFixed(0)} mL de filtrat limpide.`
              : method === 0
                ? `Décantation à ${progress} % : les particules solides les plus denses se déposent progressivement au fond.`
                : `Distillation à ${progress} % : l’eau s’évapore puis se condense dans le réfrigérant pour former un distillat pur.`,
          ar:
            method === 1
              ? `الترشيح عند ${progress} %: يحجز ورق الترشيح الشوائب الصلبة ويسمح بمرور ${vCollected.toFixed(0)} mL من الرشاحة الصافية.`
              : method === 0
                ? `التصفيق عند ${progress} %: تترسب الدقائق الصلبة الأكثر كثافة تدريجياً في القعر.`
                : `التقطير عند ${progress} %: يتبخر الماء ثم يتكاثف في المبرد ليشكل قطارة خالصة.`,
        },
      };
    },
  },

  // =========================================================================
  // 5. AIR-PRESSURE (6AP / 1AC)
  // =========================================================================
  {
    id: 'air-pressure',
    curriculumId: '1ac-phys-pression',
    batch: 4,
    cycle: 'Collège',
    levels: ['6AP', '1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Pression atmosphérique et loi de Boyle-Mariotte',
      ar: 'الضغط الجوي وقانون بويل-ماريوط',
    },
    subtitle: {
      fr: 'Compressibilité et expansibilité de l’air (78 % N₂, 21 % O₂) : P·V = Cte',
      ar: 'انضغاط وتوسع الهواء (78 % N₂ و 21 % O₂): P·V = ثابتة',
    },
    hypothesis: {
      fr: 'À température constante, lorsqu’on réduit le volume V d’une quantité d’air emprisonnée dans une seringue, sa pression P augmente de façon inversement proportionnelle selon P · V = P₀ · V₀.',
      ar: 'عند درجة حرارة ثابتة، عندما نقلص حجم الهواء المحبوس داخل محقنة، يزداد ضغطه P بشكل عكسي وفق العلاقة P · V = P₀ · V₀.',
    },
    equations: [
      'P · V = P₀ · V₀ = Cte   (T = constante)',
      'P₀ = 1013 hPa  pour  V₀ = 60 mL',
      'P(V) = (1013 × 60) / V   (en hPa)',
      'Composition de l’air : 78 % N₂ + 21 % O₂ + 1 % autres gaz',
    ],
    assumptions: {
      fr: 'Air assimilé à un gaz parfait, transformation isotherme (T = 20 °C), seringue parfaitement étanche reliée à un manomètre numérique.',
      ar: 'يُعتبر الهواء غازاً كاملاً خلال تحول بثبات درجة الحرارة (20 °C) داخل محقنة محكمة الإغلاق مرتبطة بمانومتر رقمي.',
    },
    params: [
      {
        key: 'V',
        label: { fr: 'Volume d’air dans la seringue V', ar: 'حجم الهواء داخل المحقنة V' },
        symbol: 'V',
        unit: 'mL',
        min: 20,
        max: 100,
        step: 5,
        defaultValue: 60,
      },
    ],
    scenarios: [
      {
        id: 'ap-atm',
        label: { fr: 'Pression atmosphérique (60 mL)', ar: 'الضغط الجوي العادي (60 mL)' },
        description: {
          fr: 'À V = 60 mL, la pression intérieure égale la pression atmosphérique normale (1013 hPa).',
          ar: 'عند V = 60 mL، يساوي الضغط الداخلي الضغط الجوي العادي (1013 hPa).',
        },
        params: { V: 60 },
      },
      {
        id: 'ap-compress',
        label: { fr: 'Compression 2× (30 mL → 2026 hPa)', ar: 'انضغاط مضاعف (30 mL ← 2026 hPa)' },
        description: {
          fr: 'En divisant le volume par 2 (30 mL), la pression double exactement à 2026 hPa (~2 bar).',
          ar: 'عند تقسيم الحجم على 2 (30 mL)، يتضاعف الضغط بالضبط إلى 2026 hPa (~2 bar).',
        },
        params: { V: 30 },
      },
      {
        id: 'ap-expand',
        label: { fr: 'Détente / Dépression (100 mL)', ar: 'توسع / انخفاض الضغط (100 mL)' },
        description: {
          fr: 'En tirant le piston jusqu’à 100 mL, la pression chute à 608 hPa.',
          ar: 'عند سحب المكبس إلى 100 mL، ينخفض الضغط إلى 608 hPa.',
        },
        params: { V: 100 },
      },
    ],
    compute: (params) => {
      const V = Math.max(20, Math.min(100, params.V ?? 60));
      const P = (BOYLE_P0 * BOYLE_V0) / V;
      const pBar = P / 1000;
      const pvConst = P * V;

      const curve: { x: number; y: number }[] = [];
      for (let vol = 20; vol <= 100; vol += 2) {
        curve.push({ x: vol, y: (BOYLE_P0 * BOYLE_V0) / vol });
      }
      const markers: GraphMarker[] = [
        { x: V, y: P, label: `(${V} mL ; ${P.toFixed(0)} hPa)`, color: P > 1800 ? '#f43f5e' : '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Pression de l’air', ar: 'ضغط الهواء' },
            symbol: 'P',
            value: P.toFixed(0),
            unit: 'hPa',
            accent: P >= 1950 && P <= 2150 ? 'emerald' : P > 2150 ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Pression en bar', ar: 'الضغط بالبار' },
            symbol: 'P',
            value: pBar.toFixed(2),
            unit: 'bar',
            accent: 'amber',
          },
          {
            label: { fr: 'Produit P · V', ar: 'الجداء P · V' },
            symbol: 'P·V',
            value: (pvConst / 1000).toFixed(2),
            unit: 'kPa·mL',
            accent: 'emerald',
          },
          {
            label: { fr: 'Composition de l’air', ar: 'تركيب الهواء' },
            symbol: 'Air',
            value: '78% N₂ / 21% O₂',
            unit: '',
            accent: 'sky',
          },
        ],
        graph: {
          title: { fr: 'Isotherme de Boyle-Mariotte P(V)', ar: 'منحنى بويل-ماريوط P(V)' },
          xLabel: 'V (mL)',
          yLabel: 'P (hPa)',
          xMin: 20,
          xMax: 100,
          yMin: 500,
          yMax: 3200,
          series: [{ label: 'P = P₀·V₀ / V', color: '#38bdf8', data: curve }],
          markers,
        },
        statusNote: {
          fr:
            V < 60
              ? `Compression : le volume passe à ${V} mL, les molécules N₂ et O₂ frappent plus souvent les parois et P monte à ${P.toFixed(0)} hPa.`
              : V > 60
                ? `Détente (expansion) : le volume augmente à ${V} mL, les chocs moléculaires s’espacent et P descend à ${P.toFixed(0)} hPa.`
                : 'Équilibre atmosphérique : V = 60 mL et P = 1013 hPa (1,01 bar).',
          ar:
            V < 60
              ? `انضغاط: يتقلص الحجم إلى ${V} mL فتزداد تصادمات جزيئات N₂ و O₂ مع الجدران ويرتفع الضغط إلى ${P.toFixed(0)} hPa.`
              : V > 60
                ? `توسع: يزداد الحجم إلى ${V} mL فتتباعد التصادمات وينخفض الضغط إلى ${P.toFixed(0)} hPa.`
                : 'توازن جوي: V = 60 mL و P = 1013 hPa (1,01 bar).',
        },
      };
    },
  },

  // =========================================================================
  // 6. ATOMS-MOLECULES (2AC / 3AC / TC)
  // =========================================================================
  {
    id: 'atoms-molecules',
    curriculumId: 'tc-chim-modele-atome',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2AC', '3AC', 'TC'],
    streams: ['Commun', 'TCS', 'TCT'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Modèle de l’atome et structure électronique (K, L, M)',
      ar: 'نموذج الذرة والبنية الإلكترونية (K, L, M)',
    },
    subtitle: {
      fr: 'Noyau (+Ze), électrons (−Ze), couches K, L, M pour Z = 1 à 18 (H → Ar)',
      ar: 'النواة (+Ze)، الإلكترونات (−Ze)، والطبقات K و L و M من Z = 1 إلى 18',
    },
    hypothesis: {
      fr: 'Un atome est électriquement neutre : son noyau contient Z protons (+Ze) et N = A − Z neutrons, entouré de Z électrons répartis sur les couches successives K (max 2), L (max 8) et M (max 8 pour Z ≤ 18).',
      ar: 'الذرة متعادلة كهربائياً: تحتوي نواتها على Z بروتون (+Ze) و N = A − Z نيوترون، وتحيط بها Z إلكترون موزعة على الطبقات K (حد أقصى 2) و L (حد أقصى 8) و M.',
    },
    equations: [
      'Q_noyau = +Z · e   ;   Q_électrons = −Z · e   ⇒   Q_atome = 0',
      'A = Z + N   (nombre de nucléons ≈ 2·Z)',
      'Couches : K (2 e⁻ max), L (8 e⁻ max), M (8 e⁻ max pour Z ≤ 18)',
      'Électrons de valence = électrons de la couche externe',
    ],
    assumptions: {
      fr: 'Modèle planétaire simplifié de Bohr pour les 18 premiers éléments du tableau périodique (isotopes majoritaires naturels).',
      ar: 'نموذج بور الكوكبي المبسط للعناصر الـ 18 الأولى في الجدول الدوري (النظائر الطبيعية السائدة).',
    },
    params: [
      {
        key: 'Z',
        label: { fr: 'Numéro atomique Z', ar: 'العدد الذري Z' },
        symbol: 'Z',
        unit: '',
        min: 1,
        max: 18,
        step: 1,
        defaultValue: 6,
      },
    ],
    scenarios: [
      {
        id: 'am-carbon',
        label: { fr: 'Carbone C (Z = 6)', ar: 'الكربون C (Z = 6)' },
        description: {
          fr: 'Structure (K)² (L)⁴ : 4 électrons externes, base de la chimie organique.',
          ar: 'البنية (K)² (L)⁴: 4 إلكترونات في الطبقة الخارجية، أساس الكيمياء العضوية.',
        },
        params: { Z: 6 },
      },
      {
        id: 'am-oxygen',
        label: { fr: 'Oxygène O (Z = 8)', ar: 'الأكسجين O (Z = 8)' },
        description: {
          fr: 'Structure (K)² (L)⁶ : 6 électrons externes, forme facilement l’ion O²⁻ ou H₂O.',
          ar: 'البنية (K)² (L)⁶: 6 إلكترونات خارجية، يكوّن بسهولة الأيون O²⁻ وجزيئة الماء H₂O.',
        },
        params: { Z: 8 },
      },
      {
        id: 'am-sodium',
        label: { fr: 'Sodium Na (Z = 11)', ar: 'الصوديوم Na (Z = 11)' },
        description: {
          fr: 'Structure (K)² (L)⁸ (M)¹ : 1 électron externe, perd facilement 1 e⁻ → Na⁺.',
          ar: 'البنية (K)² (L)⁸ (M)¹: إلكترون وحيد في الطبقة الخارجية فيفقد إلكتروناً ليصبح Na⁺.',
        },
        params: { Z: 11 },
      },
    ],
    compute: (params) => {
      const z = Math.max(1, Math.min(18, Math.round(params.Z ?? 6)));
      const el = ELEMENTS_1_TO_18[z - 1];
      const shells = getShells(z);
      const neutrons = Math.max(0, el.a - el.z);

      const curve: { x: number; y: number }[] = ELEMENTS_1_TO_18.map((e) => ({
        x: e.z,
        y: getShells(e.z).outer,
      }));
      const markers: GraphMarker[] = [
        { x: z, y: shells.outer, label: `${el.symbol} (Z=${z}, ext=${shells.outer})`, color: '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Élément chimique', ar: 'العنصر الكيميائي' },
            symbol: 'Symb.',
            value: `${el.symbol} — ${el.nameFr}`,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Structure électronique', ar: 'البنية الإلكترونية' },
            symbol: 'KLM',
            value: shells.formula,
            unit: '',
            accent: 'emerald',
          },
          {
            label: { fr: 'Charge du noyau', ar: 'شحنة النواة' },
            symbol: 'Q_noy',
            value: `+${z} e`,
            unit: '',
            accent: 'rose',
          },
          {
            label: { fr: 'Nucléons (A = Z + N)', ar: 'النويات (A = Z + N)' },
            symbol: 'A',
            value: `${el.a} (${z}p⁺, ${neutrons}n⁰)`,
            unit: '',
            accent: 'amber',
          },
        ],
        graph: {
          title: { fr: 'Électrons de la couche externe selon Z', ar: 'إلكترونات الطبقة الخارجية بدلالة Z' },
          xLabel: 'Numéro atomique Z',
          yLabel: 'e⁻ externes',
          xMin: 1,
          xMax: 18,
          yMin: 0,
          yMax: 9,
          series: [{ label: 'Valence(Z)', color: '#38bdf8', data: curve }],
          markers,
        },
        statusNote: {
          fr: `Atome de ${el.nameFr} (${el.symbol}) : noyau de ${z} protons et ${neutrons} neutrons, entouré de ${z} électrons répartis en ${shells.formula}.`,
          ar: `ذرة ${el.nameAr} (${el.symbol}): نواة بها ${z} بروتون و ${neutrons} نيوترون، تحيط بها ${z} إلكترون وفق البنية ${shells.formula}.`,
        },
      };
    },
  },

  // =========================================================================
  // 7. ION-TESTS (3AC)
  // =========================================================================
  {
    id: 'ion-tests',
    curriculumId: '3ac-chim-tests-reconnaissance-ions',
    batch: 4,
    cycle: 'Collège',
    levels: ['3AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Tests de reconnaissance de quelques ions',
      ar: 'روائز الكشف عن بعض الأيونات',
    },
    subtitle: {
      fr: 'Précipitation des ions Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺ (NaOH) et Cl⁻ (AgNO₃)',
      ar: 'ترسيب الأيونات Cu²⁺ و Fe²⁺ و Fe³⁺ و Zn²⁺ بالصودا و Cl⁻ بنترات الفضة',
    },
    hypothesis: {
      fr: 'L’ajout de quelques gouttes de soude (NaOH) révèle les cations métalliques par la couleur de leur précipité d’hydroxyde, tandis que le nitrate d’argent (AgNO₃) révèle les ions chlorure Cl⁻ par un précipité blanc d’AgCl.',
      ar: 'تكشف قطرات الصودا (NaOH) عن الكاتيونات الفلزية بلون راسب الهيدروكسيد المميز، بينما يكشف محلول نترات الفضة (AgNO₃) عن أيونات الكلورور Cl⁻ بتكون راسب أبيض من AgCl.',
    },
    equations: [
      'Cu²⁺ + 2 OH⁻ → Cu(OH)₂ ↓   (précipité bleu)',
      'Fe²⁺ + 2 OH⁻ → Fe(OH)₂ ↓   (précipité vert)',
      'Fe³⁺ + 3 OH⁻ → Fe(OH)₃ ↓   (précipité rouille)',
      'Zn²⁺ + 2 OH⁻ → Zn(OH)₂ ↓   (précipité blanc)',
      'Ag⁺ + Cl⁻ → AgCl ↓   (précipité blanc noircissant à la lumière)',
    ],
    assumptions: {
      fr: 'Solutions aqueuses diluées à température ambiante (20 °C) ; ajout de quelques gouttes de réactif détecteur sans excès.',
      ar: 'محاليل مائية مخففة في درجة الحرارة الاعتيادية (20 °C) مع إضافة بضع قطرات من الكاشف دون إفراط.',
    },
    params: [
      {
        key: 'ion',
        label: { fr: 'Ion présent dans le tube', ar: 'الأيون الموجود في الأنبوب' },
        symbol: 'Ion',
        unit: '',
        min: 0,
        max: 4,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Cu²⁺ (Solution bleue)', ar: 'Cu²⁺ (محلول أزرق)' } },
          { value: 1, label: { fr: 'Fe²⁺ (Solution vert pâle)', ar: 'Fe²⁺ (محلول أخضر فاتح)' } },
          { value: 2, label: { fr: 'Fe³⁺ (Solution jaune-orangé)', ar: 'Fe³⁺ (محلول أصفر-برتقالي)' } },
          { value: 3, label: { fr: 'Zn²⁺ (Solution incolore)', ar: 'Zn²⁺ (محلول عديم اللون)' } },
          { value: 4, label: { fr: 'Cl⁻ (Solution incolore)', ar: 'Cl⁻ (محلول عديم اللون)' } },
        ],
      },
      {
        key: 'reagent',
        label: { fr: 'Réactif détecteur ajouté', ar: 'الكاشف المضاف' },
        symbol: 'Réactif',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Aucun réactif', ar: 'بدون كاشف' } },
          { value: 1, label: { fr: 'Soude (NaOH)', ar: 'محلول الصودا (NaOH)' } },
          { value: 2, label: { fr: 'Nitrate d’argent (AgNO₃)', ar: 'نترات الفضة (AgNO₃)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'it-cu',
        label: { fr: 'Test Cu²⁺ + Soude (Bleu)', ar: 'رائز Cu²⁺ + الصودا (أزرق)' },
        description: {
          fr: 'Formation immédiate d’un précipité bleu gélatineux de Cu(OH)₂.',
          ar: 'تكون فوري لراسب أزرق هلامي من هيدروكسيد النحاس II.',
        },
        params: { ion: 0, reagent: 1 },
      },
      {
        id: 'it-fe3',
        label: { fr: 'Test Fe³⁺ + Soude (Rouille)', ar: 'رائز Fe³⁺ + الصودا (صدئي)' },
        description: {
          fr: 'Formation d’un précipité couleur rouille caractéristique de Fe(OH)₃.',
          ar: 'تكون راسب بلون الصدأ مميز لهيدروكسيد الحديد III.',
        },
        params: { ion: 2, reagent: 1 },
      },
      {
        id: 'it-cl',
        label: { fr: 'Test Cl⁻ + AgNO₃ (Blanc AgCl)', ar: 'رائز Cl⁻ + AgNO₃ (أبيض AgCl)' },
        description: {
          fr: 'Formation d’un précipité blanc de chlorure d’argent AgCl qui noircit à la lumière.',
          ar: 'تكون راسب أبيض من كلورور الفضة AgCl يسودّ عند تعرضه للضوء.',
        },
        params: { ion: 4, reagent: 2 },
      },
    ],
    compute: (params) => {
      const ion = Math.max(0, Math.min(4, Math.round(params.ion ?? 0)));
      const reagent = Math.max(0, Math.min(2, Math.round(params.reagent ?? 0)));

      const ionNames = ['Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'Cl⁻'] as const;
      const isPositive = (ion <= 3 && reagent === 1) || (ion === 4 && reagent === 2);

      const precipData: Record<number, { formula: string; colorFr: string; colorAr: string; eq: string; mMax: number; hex: string }> = {
        0: { formula: 'Cu(OH)₂ ↓', colorFr: 'Précipité bleu', colorAr: 'راسب أزرق', eq: 'Cu²⁺ + 2 OH⁻ → Cu(OH)₂', mMax: 97.5, hex: '#38bdf8' },
        1: { formula: 'Fe(OH)₂ ↓', colorFr: 'Précipité vert', colorAr: 'راسب أخضر', eq: 'Fe²⁺ + 2 OH⁻ → Fe(OH)₂', mMax: 89.9, hex: '#34d399' },
        2: { formula: 'Fe(OH)₃ ↓', colorFr: 'Précipité rouille', colorAr: 'راسب صدئي', eq: 'Fe³⁺ + 3 OH⁻ → Fe(OH)₃', mMax: 106.9, hex: '#f97316' },
        3: { formula: 'Zn(OH)₂ ↓', colorFr: 'Précipité blanc', colorAr: 'راسب أبيض', eq: 'Zn²⁺ + 2 OH⁻ → Zn(OH)₂', mMax: 99.4, hex: '#e2e8f0' },
        4: { formula: 'AgCl ↓', colorFr: 'Précipité blanc (AgCl)', colorAr: 'راسب أبيض (AgCl)', eq: 'Ag⁺ + Cl⁻ → AgCl', mMax: 143.3, hex: '#e2e8f0' },
      };

      const pInfo = precipData[ion];
      const vEq = 4; // mL for complete precipitation of 1 mmol
      const precipCurve = Array.from({ length: 21 }, (_, k) => {
        const v = k * 0.5;
        const mass = isPositive ? pInfo.mMax * Math.min(1, v / vEq) : 0;
        return { x: v, y: mass };
      });
      const ionMarkers: GraphMarker[] = isPositive
        ? [{ x: vEq, y: pInfo.mMax, label: `${pInfo.formula} (${pInfo.mMax.toFixed(0)} mg)`, color: pInfo.hex }]
        : [];

      return {
        outputs: [
          {
            label: { fr: 'Ion testé', ar: 'الأيون المختبَر' },
            symbol: 'Ion',
            value: ionNames[ion],
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Résultat du test', ar: 'نتيجة الرائز' },
            symbol: 'Test',
            value: reagent === 0 ? 'En attente' : isPositive ? 'Positif ✓' : 'Négatif (aucun précipité)',
            unit: '',
            accent: reagent === 0 ? 'amber' : isPositive ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Précipité formé', ar: 'الراسب المتكون' },
            symbol: 'Solide',
            value: isPositive ? pInfo.formula : 'Aucun',
            unit: '',
            accent: isPositive ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Couleur observée', ar: 'اللون المشاهد' },
            symbol: 'Aspect',
            value: isPositive ? pInfo.colorFr : 'Solution inchangée',
            unit: '',
            accent: isPositive ? 'amber' : 'sky',
          },
        ],
        graph: {
          title: { fr: 'Masse de précipité formé en fonction du volume de réactif', ar: 'كتلة الراسب المتكون بدلالة حجم الكاشف المضاف' },
          xLabel: reagent === 2 ? 'V(AgNO₃) (mL)' : 'V(NaOH) (mL)',
          yLabel: 'm_précipité (mg)',
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: 160,
          series: [
            {
              label: isPositive ? pInfo.formula : 'Aucun précipité',
              color: isPositive ? pInfo.hex : '#64748b',
              data: precipCurve,
            },
          ],
          markers: ionMarkers,
        },
        statusNote: {
          fr:
            reagent === 0
              ? `Sélectionnez un réactif détecteur (NaOH ou AgNO₃) pour identifier l’ion ${ionNames[ion]}.`
              : isPositive
                ? `Test positif ! ${pInfo.eq} : apparition immédiate d’un ${pInfo.colorFr.toLowerCase()}.`
                : `Test négatif : ce réactif ne forme pas de précipité caractéristique avec ${ionNames[ion]}. Essayez l’autre réactif !`,
          ar:
            reagent === 0
              ? `اختر كاشفاً (الصودا أو نترات الفضة) للكشف عن الأيون ${ionNames[ion]}.`
              : isPositive
                ? `رائز إيجابي! ${pInfo.eq}: تكون فوري لـ ${pInfo.colorAr}.`
                : `رائز سلبي: هذا الكاشف لا يكوّن راسباً مميزاً مع الأيون ${ionNames[ion]}. جرّب الكاشف الآخر!`,
        },
      };
    },
  },
];
