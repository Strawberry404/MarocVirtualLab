import { LabDefinition } from '../types/lab';

const G_CONST = 6.674e-11; // N·m²/kg²
const K_COULOMB = 8.99e9; // N·m²/C²
const E_CHARGE = 1.602e-19; // C

const THERMAL_MATERIALS: Record<
  number,
  { nameFr: string; nameAr: string; c: number; color: string }
> = {
  0: { nameFr: 'Eau', nameAr: 'الماء', c: 4185, color: '#38bdf8' },
  1: { nameFr: 'Huile', nameAr: 'الزيت', c: 2000, color: '#f59e0b' },
  2: { nameFr: 'Aluminium', nameAr: 'الألمنيوم', c: 900, color: '#94a3b8' },
  3: { nameFr: 'Cuivre', nameAr: 'النحاس', c: 385, color: '#ea580c' },
};

const LORENTZ_PARTICLES: Record<
  number,
  { nameFr: string; nameAr: string; symbol: string; mass: number; qMult: number }
> = {
  0: { nameFr: 'Proton (H⁺)', nameAr: 'بروتون (H⁺)', symbol: 'H⁺', mass: 1.6726e-27, qMult: 1 },
  1: { nameFr: 'Deutéron (D⁺)', nameAr: 'دوتيرون (D⁺)', symbol: 'D⁺', mass: 3.3436e-27, qMult: 1 },
  2: { nameFr: 'Particule α (He²⁺)', nameAr: 'دقيقة α (He²⁺)', symbol: 'He²⁺', mass: 6.6447e-27, qMult: 2 },
};

export const WAVE3_LYCEE_LABS: LabDefinition[] = [
  // 1. UNIVERSAL GRAVITATION (TC)
  {
    id: 'universal-gravitation',
    curriculumId: 'tc-phys-gravitation-universelle',
    batch: 3,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Loi de la gravitation universelle',
      ar: 'قانون التجاذب الكوني',
    },
    subtitle: {
      fr: 'Interaction gravitationnelle réciproque entre deux astres (Terre–Lune)',
      ar: 'التأثير البيني التجاذبي المتبادل بين جرمين سماويين (الأرض–القمر)',
    },
    hypothesis: {
      fr: 'Deux corps ponctuels de masses m₁ et m₂ séparés d’une distance d s’attirent mutuellement avec une force proportionnelle au produit des masses et inversement proportionnelle au carré de la distance.',
      ar: 'يتجاذب جسمان نقطيان كتلتاهما m₁ و m₂ تفصل بينهما مسافة d بقوة تتناسب اطراداً مع جداء الكتلتين وعكساً مع مربع المسافة بين مركزيهما.',
    },
    equations: [
      'F_{A/B} = F_{B/A} = G · (m₁ · m₂) / d²',
      'G = 6,674 × 10⁻¹¹ N·m²·kg⁻²',
      'g_A(d) = G · m₁ / d²',
    ],
    assumptions: {
      fr: 'Astres assimilés à des corps à répartition sphérique de masse dans le vide spatial ; aucune perturbation gravitationnelle extérieure.',
      ar: 'الأجرام السماوية ذات توزيع كروي للكتلة في الفراغ الكوني مع إهمال تأثير باقي الأجرام.',
    },
    params: [
      {
        key: 'm1',
        label: { fr: 'Masse de l’astre A (m₁)', ar: 'كتلة الجرم A (m₁)' },
        symbol: 'm₁',
        unit: '×10²⁴ kg',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 6,
      },
      {
        key: 'm2',
        label: { fr: 'Masse de l’astre B (m₂)', ar: 'كتلة الجرم B (m₂)' },
        symbol: 'm₂',
        unit: '×10²² kg',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 7,
      },
      {
        key: 'd',
        label: { fr: 'Distance entre centres (d)', ar: 'المسافة بين المركزين (d)' },
        symbol: 'd',
        unit: '×10⁸ m',
        min: 2,
        max: 8,
        step: 0.5,
        defaultValue: 4,
      },
    ],
    scenarios: [
      {
        id: 'earth-moon',
        label: { fr: 'Système Terre–Lune', ar: 'المجموعة الأرض–القمر' },
        description: {
          fr: 'm₁ = 6×10²⁴ kg, m₂ = 7×10²² kg, d = 4×10⁸ m.',
          ar: 'm₁ = 6×10²⁴ kg و m₂ = 7×10²² kg و d = 4×10⁸ m.',
        },
        params: { m1: 6, m2: 7, d: 4 },
      },
      {
        id: 'double-distance',
        label: { fr: 'Distance doublée (F / 4)', ar: 'مضاعفة المسافة (F / 4)' },
        description: {
          fr: 'En doublant d de 4 à 8×10⁸ m, la force est divisée par 4.',
          ar: 'عند مضاعفة المسافة من 4 إلى 8×10⁸ m تنقسم شدة القوة على 4.',
        },
        params: { m1: 6, m2: 7, d: 8 },
      },
      {
        id: 'close-heavy',
        label: { fr: 'Astres massifs proches', ar: 'جرمان ضخمان متقاربان' },
        description: {
          fr: 'Forte attraction gravitationnelle à courte distance (d = 2,5×10⁸ m).',
          ar: 'تجاذب كوني قوي عند مسافة قصيرة (d = 2,5×10⁸ m).',
        },
        params: { m1: 9, m2: 8, d: 2.5 },
      },
    ],
    compute: (params) => {
      const m1 = Math.max(1, params.m1 ?? 6);
      const m2 = Math.max(1, params.m2 ?? 7);
      const d = Math.max(2, params.d ?? 4);

      const m1SI = m1 * 1e24;
      const m2SI = m2 * 1e22;
      const dSI = d * 1e8;

      const F = (G_CONST * m1SI * m2SI) / (dSI * dSI);
      const F20 = F / 1e20;
      const gA_mm = ((G_CONST * m1SI) / (dSI * dSI)) * 1000; // mm/s²

      const pts: { x: number; y: number }[] = [];
      let yMax = 5;
      for (let dist = 2; dist <= 8.001; dist += 0.25) {
        const dCur = dist * 1e8;
        const fCur = (G_CONST * m1SI * m2SI) / (dCur * dCur) / 1e20;
        pts.push({ x: Number(dist.toFixed(2)), y: Number(fCur.toFixed(3)) });
        if (fCur > yMax) yMax = fCur;
      }

      return {
        outputs: [
          {
            label: { fr: 'Force gravitationnelle F', ar: 'قوة التجاذب الكوني F' },
            symbol: 'F',
            value: F20.toFixed(2),
            unit: '×10²⁰ N',
            accent: 'sky',
          },
          {
            label: { fr: 'Intensité du champ de A en B', ar: 'شدة مجال الجاذبية لـ A عند B' },
            symbol: 'g_A',
            value: gA_mm.toFixed(2),
            unit: 'mm/s²',
            accent: 'emerald',
          },
          {
            label: { fr: 'Rapport réciproque F_{A/B} / F_{B/A}', ar: 'النسبة المتبادلة F_{A/B} / F_{B/A}' },
            symbol: 'F₁/F₂',
            value: '1.00',
            unit: '',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Force gravitationnelle F(d) en 10²⁰ N',
            ar: 'شدة قوة التجاذب الكوني F(d) بوحدة 10²⁰ N',
          },
          xLabel: 'd (×10⁸ m)',
          yLabel: 'F (×10²⁰ N)',
          xMin: 2,
          xMax: 8,
          yMin: 0,
          yMax: Number((Math.ceil(yMax * 1.15 * 10) / 10).toFixed(1)),
          series: [{ label: 'F(d)', color: '#38bdf8', data: pts }],
          markers: [
            { x: d, label: `d = ${d.toFixed(1)}`, color: '#fbbf24' },
            { y: F20, label: `F = ${F20.toFixed(2)}`, color: '#34d399' },
          ],
        },
        statusNote: {
          fr: `Principe des actions réciproques : F(A/B) = F(B/A) = ${F20.toFixed(2)} × 10²⁰ N (loi en 1/d²).`,
          ar: `مبدأ التأثيرات المتبادلة: F(A/B) = F(B/A) = ${F20.toFixed(2)} × 10²⁰ N (تتناسب عكساً مع d²).`,
        },
      };
    },
  },

  // 2. ELECTROSTATIC FIELD (1BAC SM)
  {
    id: 'electrostatic-field',
    curriculumId: '1bac-phys-champ-electrostatique',
    batch: 1,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['SM'],
    semester: 'S1',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Champ électrostatique et loi de Coulomb',
      ar: 'المجال الكهرساكن وقانون كولوم',
    },
    subtitle: {
      fr: 'Interaction entre deux charges ponctuelles et cartographie du champ résultant E',
      ar: 'التأثير البيني بين شحنتين نقطيتين وخريطة المجال الكهرساكن المحصل E',
    },
    hypothesis: {
      fr: 'Deux charges ponctuelles exercent l’une sur l’autre une force électrostatique attractive (signes contraires) ou répulsive (même signe) et créent en tout point un champ résultant E = E₁ + E₂.',
      ar: 'تطبق شحنتان نقطيتان على بعضهما قوة كهرساكنة تجاذبية (إشارتان مختلفتان) أو تنافرية (نفس الإشارة) وتحدثان في كل نقطة مجالاً محصلاً E = E₁ + E₂.',
    },
    equations: [
      'F = k · |q₁ · q₂| / d²   (k = 8,99 × 10⁹ N·m²·C⁻²)',
      'E_total = E₁ + E₂',
      'E_mid = 4k · |q₁ − q₂| / d²',
    ],
    assumptions: {
      fr: 'Charges ponctuelles placées dans le vide (ε_r = 1), immobiles sur supports isolants parfaits.',
      ar: 'شحنتان نقطيتان ساكنتان في الفراغ (ε_r = 1) على حوامل عازلة مثالية.',
    },
    params: [
      {
        key: 'q1',
        label: { fr: 'Charge q₁ (gauche)', ar: 'الشحنة q₁ (يسار)' },
        symbol: 'q₁',
        unit: 'µC',
        min: -10,
        max: 10,
        step: 1,
        defaultValue: 5,
      },
      {
        key: 'q2',
        label: { fr: 'Charge q₂ (droite)', ar: 'الشحنة q₂ (يمين)' },
        symbol: 'q₂',
        unit: 'µC',
        min: -10,
        max: 10,
        step: 1,
        defaultValue: -5,
      },
      {
        key: 'd',
        label: { fr: 'Distance entre charges (d)', ar: 'المسافة بين الشحنتين (d)' },
        symbol: 'd',
        unit: 'cm',
        min: 10,
        max: 50,
        step: 5,
        defaultValue: 25,
      },
    ],
    scenarios: [
      {
        id: 'dipole',
        label: { fr: 'Dipôle électrostatique (+5 / −5 µC)', ar: 'ثنائي قطب كهرساكن (+5 / −5 µC)' },
        description: {
          fr: 'Attraction symétrique et lignes de champ orientées de q₁ (+) vers q₂ (−).',
          ar: 'تجاذب متماثل وخطوط مجال موجهة من الشحنة الموجبة q₁ نحو السالبة q₂.',
        },
        params: { q1: 5, q2: -5, d: 25 },
      },
      {
        id: 'repulsion',
        label: { fr: 'Répulsion (+6 / +6 µC)', ar: 'تنافر (+6 / +6 µC)' },
        description: {
          fr: 'Deux charges positives identiques : force répulsive et champ nul au milieu.',
          ar: 'شحنتان موجبتان متماثلتان: قوة تنافر ومجال كهرساكن منعدم في المنتصف.',
        },
        params: { q1: 6, q2: 6, d: 25 },
      },
      {
        id: 'strong-short',
        label: { fr: 'Interaction intense (d = 15 cm)', ar: 'تفاعل قوي (d = 15 cm)' },
        description: {
          fr: 'À courte distance, la force de Coulomb croît fortement en 1/d².',
          ar: 'عند مسافة قصيرة، تزداد شدة قوة كولوم بسرعة وفق القانون 1/d².',
        },
        params: { q1: 8, q2: -6, d: 15 },
      },
    ],
    compute: (params) => {
      const q1 = params.q1 ?? 5;
      const q2 = params.q2 ?? -5;
      const dCm = Math.max(10, params.d ?? 25);

      const q1SI = q1 * 1e-6;
      const q2SI = q2 * 1e-6;
      const dSI = dCm / 100;

      const F = (K_COULOMB * Math.abs(q1SI * q2SI)) / (dSI * dSI);
      const EmidMV = (4 * K_COULOMB * Math.abs(q1SI - q2SI)) / (dSI * dSI) / 1e6;

      const prod = q1 * q2;
      const natureFr = prod < 0 ? 'Attraction' : prod > 0 ? 'Répulsion' : 'Nulle';
      const natureAr = prod < 0 ? 'تجاذب' : prod > 0 ? 'تنافر' : 'منعدمة';

      const pts: { x: number; y: number }[] = [];
      let yMax = 10;
      for (let distCm = 10; distCm <= 50; distCm += 2) {
        const dCur = distCm / 100;
        const fCur = (K_COULOMB * Math.abs(q1SI * q2SI)) / (dCur * dCur);
        pts.push({ x: distCm, y: Number(fCur.toFixed(2)) });
        if (fCur > yMax) yMax = fCur;
      }

      return {
        outputs: [
          {
            label: { fr: 'Force de Coulomb F', ar: 'شدة قوة كولوم F' },
            symbol: 'F',
            value: F.toFixed(2),
            unit: 'N',
            accent: prod < 0 ? 'emerald' : prod > 0 ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Champ au milieu E_mid', ar: 'شدة المجال في المنتصف E_mid' },
            symbol: 'E_mid',
            value: EmidMV.toFixed(2),
            unit: 'MV/m',
            accent: 'sky',
          },
          {
            label: { fr: 'Nature de l’interaction', ar: 'طبيعة التأثير البيني' },
            symbol: 'Type',
            value: `${natureFr}`,
            unit: '',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Force de Coulomb F(d) en fonction de la distance',
            ar: 'قوة كولوم F(d) بدلالة المسافة بين الشحنتين',
          },
          xLabel: 'd (cm)',
          yLabel: 'F (N)',
          xMin: 10,
          xMax: 50,
          yMin: 0,
          yMax: Math.max(5, Math.ceil(yMax * 1.12)),
          series: [{ label: 'F(d)', color: '#fbbf24', data: pts }],
          markers: [
            { x: dCm, label: `d = ${dCm} cm`, color: '#38bdf8' },
            { y: F, label: `F = ${F.toFixed(2)} N`, color: '#34d399' },
          ],
        },
        statusNote: {
          fr: `Interaction : ${natureFr} (F = ${F.toFixed(2)} N) · Champ au milieu E_mid = ${EmidMV.toFixed(2)} MV/m.`,
          ar: `التأثير البيني: ${natureAr} (F = ${F.toFixed(2)} N) · المجال في المنتصف E_mid = ${EmidMV.toFixed(2)} MV/m.`,
        },
      };
    },
  },

  // 3. THERMAL ENERGY (1BAC Sc.Ex / SM)
  {
    id: 'thermal-energy',
    curriculumId: '1bac-phys-energie-interne-transfert-thermique',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Énergie interne et transfert thermique',
      ar: 'الطاقة الداخلية والتبادل الحراري',
    },
    subtitle: {
      fr: 'Calorimétrie : quantité de chaleur Q = m · c · ΔT selon la nature du corps',
      ar: 'المسعرية: كمية الحرارة المكتسبة Q = m · c · ΔT حسب طبيعة الجسم',
    },
    hypothesis: {
      fr: 'Sans changement d’état, la variation d’énergie interne d’un corps chauffé est égale au transfert thermique Q = m · c · ΔT, proportionnel à sa masse m, sa capacité thermique massique c et l’élévation de température ΔT.',
      ar: 'دون تغير في الحالة الفيزيائية، يساوي تغير الطاقة الداخلية لجسم مسخّن كمية الحرارة المكتسبة Q = m · c · ΔT، وتتناسب مع كتلته وسعته الحرارية الكتلية وارتفاع درجة حرارته.',
    },
    equations: [
      'Q = ΔU = m · c · ΔT',
      'C_th = m · c   (en J·K⁻¹)',
      'T_f = T_i + ΔT   (T_i = 20 °C)',
    ],
    assumptions: {
      fr: 'Calorimètre adiabatique parfait (pertes thermiques nulles), capacité thermique massique c constante, aucun changement d’état.',
      ar: 'مسعر معزول حرارياً بشكل مثالي (دون ضياع حراري)، سعة حرارية كتلية c ثابتة دون تغير في الحالة الفيزيائية.',
    },
    params: [
      {
        key: 'm',
        label: { fr: 'Masse du corps (m)', ar: 'كتلة الجسم (m)' },
        symbol: 'm',
        unit: 'kg',
        min: 0.2,
        max: 2.0,
        step: 0.2,
        defaultValue: 1.0,
      },
      {
        key: 'dT',
        label: { fr: 'Élévation de température (ΔT)', ar: 'ارتفاع درجة الحرارة (ΔT)' },
        symbol: 'ΔT',
        unit: '°C',
        min: 5,
        max: 80,
        step: 5,
        defaultValue: 30,
      },
      {
        key: 'mat',
        label: { fr: 'Nature du matériau', ar: 'طبيعة المادة' },
        symbol: 'c',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Eau (4185 J/kg·K)', ar: 'الماء (4185 J/kg·K)' } },
          { value: 1, label: { fr: 'Huile (2000 J/kg·K)', ar: 'الزيت (2000 J/kg·K)' } },
          { value: 2, label: { fr: 'Aluminium (900 J/kg·K)', ar: 'الألمنيوم (900 J/kg·K)' } },
          { value: 3, label: { fr: 'Cuivre (385 J/kg·K)', ar: 'النحاس (385 J/kg·K)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'water-standard',
        label: { fr: 'Chauffage de 1 kg d’eau (+30 °C)', ar: 'تسخين 1 kg من الماء (+30 °C)' },
        description: {
          fr: 'L’eau possède une très grande capacité thermique massique (c = 4185 J/kg·K).',
          ar: 'يمتلك الماء سعة حرارية كتلية كبيرة جداً (c = 4185 J/kg·K).',
        },
        params: { m: 1.0, dT: 30, mat: 0 },
      },
      {
        id: 'oil-compare',
        label: { fr: 'Huile végétale (1 kg, +30 °C)', ar: 'الزيت (1 kg، +30 °C)' },
        description: {
          fr: 'Pour une même masse et même ΔT, l’huile demande moins de la moitié de l’énergie de l’eau.',
          ar: 'لنفس الكتلة ونفس ΔT، يحتاج الزيت لأقل من نصف الطاقة اللازمة لتسخين الماء.',
        },
        params: { m: 1.0, dT: 30, mat: 1 },
      },
      {
        id: 'copper-fast',
        label: { fr: 'Bloc de cuivre (1 kg, +60 °C)', ar: 'قطعة نحاس (1 kg، +60 °C)' },
        description: {
          fr: 'Le cuivre s’échauffe très rapidement grâce à son faible c = 385 J/kg·K.',
          ar: 'يسخن النحاس بسرعة كبيرة لأن سعته الحرارية الكتلية ضعيفة (385 J/kg·K).',
        },
        params: { m: 1.0, dT: 60, mat: 3 },
      },
    ],
    compute: (params) => {
      const m = Math.max(0.2, params.m ?? 1.0);
      const dT = Math.max(5, params.dT ?? 30);
      const matIdx = Math.round(params.mat ?? 0);
      const matInfo = THERMAL_MATERIALS[matIdx] ?? THERMAL_MATERIALS[0];

      const QkJ = (m * matInfo.c * dT) / 1000;
      const Tf = 20 + dT;
      const Cth = m * matInfo.c;

      const ptsMat: { x: number; y: number }[] = [];
      const ptsWater: { x: number; y: number }[] = [];
      for (let dtCur = 0; dtCur <= 80; dtCur += 5) {
        ptsMat.push({ x: dtCur, y: Number(((m * matInfo.c * dtCur) / 1000).toFixed(2)) });
        ptsWater.push({ x: dtCur, y: Number(((m * 4185 * dtCur) / 1000).toFixed(2)) });
      }
      const yMax = Math.max(50, Math.ceil(((m * 4185 * 80) / 1000) * 1.1));

      return {
        outputs: [
          {
            label: { fr: 'Transfert thermique Q', ar: 'كمية الحرارة المكتسبة Q' },
            symbol: 'Q',
            value: QkJ.toFixed(1),
            unit: 'kJ',
            accent: 'rose',
          },
          {
            label: { fr: 'Température finale T_f', ar: 'درجة الحرارة النهائية T_f' },
            symbol: 'T_f',
            value: Tf.toFixed(0),
            unit: '°C',
            accent: 'amber',
          },
          {
            label: { fr: 'Capacité thermique m·c', ar: 'السعة الحرارية m·c' },
            symbol: 'C_th',
            value: Cth.toFixed(0),
            unit: 'J/K',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: `Transfert thermique Q(ΔT) — ${matInfo.nameFr}`,
            ar: `كمية الحرارة Q(ΔT) — ${matInfo.nameAr}`,
          },
          xLabel: 'ΔT (°C)',
          yLabel: 'Q (kJ)',
          xMin: 0,
          xMax: 80,
          yMin: 0,
          yMax,
          series: [
            { label: `${matInfo.nameFr} (c=${matInfo.c})`, color: matInfo.color, data: ptsMat },
            ...(matIdx !== 0
              ? [{ label: 'Eau (réf. 4185)', color: '#38bdf8', data: ptsWater, dashed: true }]
              : []),
          ],
          markers: [
            { x: dT, label: `ΔT = ${dT}°C`, color: '#fbbf24' },
            { y: QkJ, label: `Q = ${QkJ.toFixed(1)} kJ`, color: '#fb7185' },
          ],
        },
        statusNote: {
          fr: `${matInfo.nameFr} (c = ${matInfo.c} J/kg·K) : chauffer ${m.toFixed(1)} kg de 20 °C à ${Tf} °C requiert Q = ${QkJ.toFixed(1)} kJ.`,
          ar: `${matInfo.nameAr} (c = ${matInfo.c} J/kg·K): تسخين ${m.toFixed(1)} kg من 20 °C إلى ${Tf} °C يتطلب Q = ${QkJ.toFixed(1)} kJ.`,
        },
      };
    },
  },

  // 4. PLANE MIRROR (1BAC Sc.Ex / SM)
  {
    id: 'plane-mirror',
    curriculumId: '1bac-phys-miroir-plan',
    batch: 2,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Miroir plan et lois de Descartes',
      ar: 'المرآة المستوية وقوانين ديكارت للانعكاس',
    },
    subtitle: {
      fr: 'Réflexion d’un faisceau laser, déviation D = 180° − 2i et image virtuelle symétrique',
      ar: 'انعكاس حزمة ليزر، زاوية الانحراف D = 180° − 2i والصورة الوهمية المتماثلة',
    },
    hypothesis: {
      fr: 'Lors de la réflexion sur un miroir plan, le rayon réfléchi appartient au plan d’incidence avec r = i, et l’image A’ d’un objet A est virtuelle et symétrique par rapport au plan du miroir.',
      ar: 'عند الانعكاس على مرآة مستوية ينتمي الشعاع المنعكس إلى مستوى الورود بحيث r = i، وتكون صورة جسم حقيقي A صورة وهمية A’ متماثلة معه بالنسبة لمستوى المرآة.',
    },
    equations: [
      'r = i   (2ᵉ loi de Descartes)',
      'D = 180° − 2·i',
      'd_img = d_obj   (AA’ = 2·d_obj)',
    ],
    assumptions: {
      fr: 'Miroir plan parfaitement réfléchissant et mince ; propagation rectiligne de la lumière dans l’air homogène.',
      ar: 'مرآة مستوية رقيقة وعالية الانعكاس؛ انتشار مستقيمي للضوء في الهواء المتجانس.',
    },
    params: [
      {
        key: 'i',
        label: { fr: 'Angle d’incidence (i)', ar: 'زاوية الورود (i)' },
        symbol: 'i',
        unit: '°',
        min: 10,
        max: 75,
        step: 5,
        defaultValue: 40,
      },
      {
        key: 'dObj',
        label: { fr: 'Distance objet–miroir (d_obj)', ar: 'مسافة الجسم عن المرآة (d_obj)' },
        symbol: 'd_obj',
        unit: 'cm',
        min: 10,
        max: 50,
        step: 5,
        defaultValue: 25,
      },
    ],
    scenarios: [
      {
        id: 'periscope-45',
        label: { fr: 'Renvoi à 90° (Périscope, i = 45°)', ar: 'انعكاس بزاوية 90° (البيريسكوب، i = 45°)' },
        description: {
          fr: 'Pour i = 45°, l’angle entre rayon incident et rayon réfléchi vaut i + r = 90° et D = 90°.',
          ar: 'عند i = 45° تكون الزاوية بين الشعاع الوارد والمنعكس 90° وزاوية الانحراف D = 90°.',
        },
        params: { i: 45, dObj: 25 },
      },
      {
        id: 'near-normal',
        label: { fr: 'Incidence rasante faible (i = 15°)', ar: 'ورود قريب من المنظمي (i = 15°)' },
        description: {
          fr: 'Le faisceau est presque renvoyé sur lui-même (D = 150°).',
          ar: 'يرتد الشعاع المنعكس تقريباً نحو مصدره (D = 150°).',
        },
        params: { i: 15, dObj: 20 },
      },
      {
        id: 'grazing',
        label: { fr: 'Incidence rasante (i = 70°)', ar: 'ورود مماسي (i = 70°)' },
        description: {
          fr: 'Forte incidence i = 70°, faible déviation D = 40°.',
          ar: 'زاوية ورود كبيرة i = 70° تقابلها زاوية انحراف صغيرة D = 40°.',
        },
        params: { i: 70, dObj: 35 },
      },
    ],
    compute: (params) => {
      const iDeg = Math.max(10, Math.min(75, params.i ?? 40));
      const dObj = Math.max(10, Math.min(50, params.dObj ?? 25));
      const rDeg = iDeg;
      const D = 180 - 2 * iDeg;
      const dImg = dObj;

      const ptsR: { x: number; y: number }[] = [];
      const ptsD: { x: number; y: number }[] = [];
      for (let ang = 10; ang <= 75; ang += 5) {
        ptsR.push({ x: ang, y: ang });
        ptsD.push({ x: ang, y: 180 - 2 * ang });
      }

      return {
        outputs: [
          {
            label: { fr: 'Angle de réflexion r', ar: 'زاوية الانعكاس r' },
            symbol: 'r',
            value: rDeg.toFixed(0),
            unit: '°',
            accent: 'emerald',
          },
          {
            label: { fr: 'Angle de déviation D', ar: 'زاوية الانحراف D' },
            symbol: 'D',
            value: D.toFixed(0),
            unit: '°',
            accent: 'amber',
          },
          {
            label: { fr: 'Distance image virtuelle d_img', ar: 'مسافة الصورة الوهمية d_img' },
            symbol: 'd_img',
            value: dImg.toFixed(0),
            unit: 'cm',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Angles de réflexion r(i) et de déviation D(i)',
            ar: 'زاوية الانعكاس r(i) وزاوية الانحراف D(i)',
          },
          xLabel: 'i (°)',
          yLabel: 'Angle (°)',
          xMin: 10,
          xMax: 75,
          yMin: 0,
          yMax: 180,
          series: [
            { label: 'r = i', color: '#34d399', data: ptsR },
            { label: 'D = 180° − 2i', color: '#fbbf24', data: ptsD },
          ],
          markers: [
            { x: iDeg, label: `i = ${iDeg}°`, color: '#38bdf8' },
            { y: D, label: `D = ${D}°`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr: `Loi de Descartes : r = i = ${rDeg}° · Déviation D = ${D}° · Image virtuelle symétrique à d_img = ${dImg} cm.`,
          ar: `قانون ديكارت: r = i = ${rDeg}° · الانحراف D = ${D}° · الصورة الوهمية متماثلة على بعد d_img = ${dImg} cm.`,
        },
      };
    },
  },

  // 5. LORENTZ CHARGED PARTICLE (2BAC PC / SM)
  {
    id: 'lorentz-charged-particle',
    curriculumId: '2bac-phys-mouvements-plans',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Mouvement d’une particule chargée dans un champ magnétique B',
      ar: 'حركة دقيقة مشحونة في مجال مغناطيسي منتظم B',
    },
    subtitle: {
      fr: 'Force de Lorentz F = q·v∧B, trajectoire circulaire uniforme et spectromètre de masse',
      ar: 'قوة لورنتز F = q·v∧B، المسار الدائري المنتظم ومطياف الكتلة',
    },
    hypothesis: {
      fr: 'Une particule de charge q entrant avec une vitesse v₀ orthogonale à un champ magnétique uniforme B subit la force centripète de Lorentz et décrit un mouvement circulaire uniforme de rayon R = m·v₀ / (|q|·B).',
      ar: 'تخضع دقيقة مشحونة تدخل بسرعة v₀ عمودية على مجال مغناطيسي منتظم B لقوة لورنتز المركزية، فتنجز حركة دائرية منتظمة شعاعها R = m·v₀ / (|q|·B).',
    },
    equations: [
      'F_L = |q| · v · B',
      'R = (m · v) / (|q| · B)',
      'T = (2π · m) / (|q| · B)   ;   D = 2·R',
    ],
    assumptions: {
      fr: 'Champ magnétique B uniforme dans une chambre à vide ; poids de la particule négligeable devant la force de Lorentz ; régime non relativiste.',
      ar: 'مجال مغناطيسي منتظم B داخل غرفة مفرغة من الهواء؛ إهمال وزن الدقيقة أمام قوة لورنتز في النظام غير النسبي.',
    },
    params: [
      {
        key: 'v',
        label: { fr: 'Vitesse initiale (v₀)', ar: 'السرعة البدئية (v₀)' },
        symbol: 'v',
        unit: '×10⁵ m/s',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 4,
      },
      {
        key: 'B',
        label: { fr: 'Champ magnétique (B)', ar: 'شدة المجال المغناطيسي (B)' },
        symbol: 'B',
        unit: 'T',
        min: 0.05,
        max: 0.5,
        step: 0.05,
        defaultValue: 0.2,
      },
      {
        key: 'particle',
        label: { fr: 'Type de particule', ar: 'نوع الدقيقة المشحونة' },
        symbol: 'q/m',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Proton (H⁺)', ar: 'بروتون (H⁺)' } },
          { value: 1, label: { fr: 'Deutéron (D⁺)', ar: 'دوتيرون (D⁺)' } },
          { value: 2, label: { fr: 'Particule α (He²⁺)', ar: 'دقيقة α (He²⁺)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'proton-ref',
        label: { fr: 'Proton H⁺ (v = 4×10⁵ m/s, B = 0,20 T)', ar: 'بروتون H⁺ (v = 4×10⁵ m/s, B = 0,20 T)' },
        description: {
          fr: 'Trajectoire semi-circulaire de référence : R ≈ 2,09 cm.',
          ar: 'مسار نصف دائري مرجعي للبروتون: R ≈ 2,09 cm.',
        },
        params: { v: 4, B: 0.2, particle: 0 },
      },
      {
        id: 'deuteron-isotope',
        label: { fr: 'Séparation isotopique (Deutéron D⁺)', ar: 'فصل النظائر (دوتيرون D⁺)' },
        description: {
          fr: 'Deux fois plus lourd que le proton à charge égale : le rayon R double !',
          ar: 'كتلته ضعف كتلة البروتون بنفس الشحنة، فيتضاعف شعاع المسار R!',
        },
        params: { v: 4, B: 0.2, particle: 1 },
      },
      {
        id: 'strong-field',
        label: { fr: 'Champ fort (B = 0,45 T)', ar: 'مجال قوي (B = 0,45 T)' },
        description: {
          fr: 'Un champ magnétique intense courbe fortement la trajectoire (petit rayon R).',
          ar: 'المجال المغناطيسي القوي يزيد من انحناء المسار فيصغر الشعاع R.',
        },
        params: { v: 6, B: 0.45, particle: 0 },
      },
    ],
    compute: (params) => {
      const vScale = Math.max(1, params.v ?? 4);
      const B = Math.max(0.05, params.B ?? 0.2);
      const pIdx = Math.round(params.particle ?? 0);
      const pInfo = LORENTZ_PARTICLES[pIdx] ?? LORENTZ_PARTICLES[0];

      const vSI = vScale * 1e5;
      const qSI = pInfo.qMult * E_CHARGE;
      const F_fN = (qSI * vSI * B) * 1e15; // femtonewtons (10^-15 N)
      const R_m = (pInfo.mass * vSI) / (qSI * B);
      const R_cm = R_m * 100;
      const T_ns = ((2 * Math.PI * pInfo.mass) / (qSI * B)) * 1e9;

      const pts: { x: number; y: number }[] = [];
      let yMax = 5;
      for (let vc = 1; vc <= 10; vc += 1) {
        const rCur = ((pInfo.mass * vc * 1e5) / (qSI * B)) * 100;
        pts.push({ x: vc, y: Number(rCur.toFixed(2)) });
        if (rCur > yMax) yMax = rCur;
      }

      return {
        outputs: [
          {
            label: { fr: 'Rayon de courbure R', ar: 'شعاع الانحناء R' },
            symbol: 'R',
            value: R_cm.toFixed(2),
            unit: 'cm',
            accent: 'sky',
          },
          {
            label: { fr: 'Force de Lorentz F_L', ar: 'قوة لورنتز F_L' },
            symbol: 'F_L',
            value: F_fN.toFixed(1),
            unit: 'fN',
            accent: 'rose',
          },
          {
            label: { fr: 'Période cyclotron T', ar: 'الدور السيكلوتروني T' },
            symbol: 'T',
            value: T_ns.toFixed(0),
            unit: 'ns',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: `Rayon de courbure R(v) — ${pInfo.nameFr}`,
            ar: `شعاع المسار R(v) — ${pInfo.nameAr}`,
          },
          xLabel: 'v (×10⁵ m/s)',
          yLabel: 'R (cm)',
          xMin: 1,
          xMax: 10,
          yMin: 0,
          yMax: Number((Math.ceil(yMax * 1.15 * 2) / 2).toFixed(1)),
          series: [{ label: `R(v) — ${pInfo.symbol}`, color: '#38bdf8', data: pts }],
          markers: [
            { x: vScale, label: `v = ${vScale}×10⁵`, color: '#fbbf24' },
            { y: R_cm, label: `R = ${R_cm.toFixed(2)} cm`, color: '#34d399' },
          ],
        },
        statusNote: {
          fr: `${pInfo.nameFr} : impact sur le détecteur à D = 2R = ${(2 * R_cm).toFixed(2)} cm (T = ${T_ns.toFixed(0)} ns indépendant de v).`,
          ar: `${pInfo.nameAr}: تصطدم الدقيقة بالكاشف على مسافة D = 2R = ${(2 * R_cm).toFixed(2)} cm (الدور T = ${T_ns.toFixed(0)} ns مستقل عن v).`,
        },
      };
    },
  },
];
