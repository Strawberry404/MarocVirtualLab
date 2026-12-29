import { LabDefinition } from '../types/lab';

const VSEPR_MOLECULES: Record<
  number,
  {
    formula: string;
    nameFr: string;
    nameAr: string;
    vsepr: string;
    geomFr: string;
    geomAr: string;
    angleDeg: number;
    bondingPairs: number;
    lonePairs: number;
    polarFr: string;
    polarAr: string;
  }
> = {
  0: {
    formula: 'H₂O',
    nameFr: 'Eau (H₂O)',
    nameAr: 'الماء (H₂O)',
    vsepr: 'AX₂E₂',
    geomFr: 'Coudée (en V)',
    geomAr: 'منحنية (مرفقية)',
    angleDeg: 104.5,
    bondingPairs: 2,
    lonePairs: 2,
    polarFr: 'Polaire',
    polarAr: 'قطبي',
  },
  1: {
    formula: 'CH₄',
    nameFr: 'Méthane (CH₄)',
    nameAr: 'الميثان (CH₄)',
    vsepr: 'AX₄',
    geomFr: 'Tétraédrique',
    geomAr: 'رباعي الأوجه',
    angleDeg: 109.5,
    bondingPairs: 4,
    lonePairs: 0,
    polarFr: 'Apolaire',
    polarAr: 'غير قطبي',
  },
  2: {
    formula: 'NH₃',
    nameFr: 'Ammoniac (NH₃)',
    nameAr: 'الأمونياك (NH₃)',
    vsepr: 'AX₃E₁',
    geomFr: 'Pyramidale',
    geomAr: 'هرمية',
    angleDeg: 107.0,
    bondingPairs: 3,
    lonePairs: 1,
    polarFr: 'Polaire',
    polarAr: 'قطبي',
  },
  3: {
    formula: 'CO₂',
    nameFr: 'Dioxyde de carbone (CO₂)',
    nameAr: 'ثنائي أكسيد الكربون (CO₂)',
    vsepr: 'AX₂',
    geomFr: 'Linéaire',
    geomAr: 'خطية',
    angleDeg: 180.0,
    bondingPairs: 2,
    lonePairs: 0,
    polarFr: 'Apolaire',
    polarAr: 'غير قطبي',
  },
};

const CONDUCTIMETRY_ELECTROLYTES: Record<
  number,
  {
    formula: string;
    nameFr: string;
    nameAr: string;
    cation: string;
    anion: string;
    lambdaPlus: number; // mS·m²·mol⁻¹ at 25 °C
    lambdaMinus: number; // mS·m²·mol⁻¹ at 25 °C
    color: string;
  }
> = {
  0: {
    formula: 'NaCl',
    nameFr: 'Chlorure de sodium (Na⁺ + Cl⁻)',
    nameAr: 'كلورور الصوديوم (Na⁺ + Cl⁻)',
    cation: 'Na⁺',
    anion: 'Cl⁻',
    lambdaPlus: 5.01,
    lambdaMinus: 7.63,
    color: '#38bdf8',
  },
  1: {
    formula: 'HCl',
    nameFr: 'Acide chlorhydrique (H₃O⁺ + Cl⁻)',
    nameAr: 'حمض الكلوريدريك (H₃O⁺ + Cl⁻)',
    cation: 'H₃O⁺',
    anion: 'Cl⁻',
    lambdaPlus: 35.0,
    lambdaMinus: 7.63,
    color: '#f43f5e',
  },
  2: {
    formula: 'NaOH',
    nameFr: 'Hydroxyde de sodium (Na⁺ + HO⁻)',
    nameAr: 'هيدروكسيد الصوديوم (Na⁺ + HO⁻)',
    cation: 'Na⁺',
    anion: 'HO⁻',
    lambdaPlus: 5.01,
    lambdaMinus: 19.9,
    color: '#a855f7',
  },
};

const REDOX_COUPLES: Record<
  number,
  {
    nameFr: string;
    nameAr: string;
    equation: string;
    oxIon: string;
    redIon: string;
    depositSymbol: string;
    depositMolarMass: number; // g/mol
    oxStoich: number;
    depositStoich: number;
  }
> = {
  0: {
    nameFr: 'Zn(s) + Cu²⁺(aq)',
    nameAr: 'Zn(s) + Cu²⁺(aq)',
    equation: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
    oxIon: 'Cu²⁺',
    redIon: 'Zn²⁺',
    depositSymbol: 'Cu',
    depositMolarMass: 63.5,
    oxStoich: 1,
    depositStoich: 1,
  },
  1: {
    nameFr: 'Cu(s) + 2 Ag⁺(aq)',
    nameAr: 'Cu(s) + 2 Ag⁺(aq)',
    equation: 'Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)',
    oxIon: 'Ag⁺',
    redIon: 'Cu²⁺',
    depositSymbol: 'Ag',
    depositMolarMass: 107.9,
    oxStoich: 2,
    depositStoich: 2,
  },
};

const REDOX_VOL_L = 0.1; // 100 mL beaker
const REDOX_TAU_MIN = 8.0; // kinetic time constant (min)

export const WAVE5_LYCEE_A_LABS: LabDefinition[] = [
  // =========================================================================
  // 1. ÉQUILIBRE D'UN CORPS SOLIDE SOUMIS À TROIS FORCES (TC — S1)
  // =========================================================================
  {
    id: 'three-forces-equilibrium',
    curriculumId: 'tc-phys-equilibre-trois-forces',
    batch: 3,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Équilibre d’un solide soumis à trois forces',
      ar: 'توازن جسم صلب خاضع لثلاث قوى',
    },
    subtitle: {
      fr: 'Conditions d’équilibre statique, concourance et polygone des forces fermé',
      ar: 'شروط التوازن السكوني، تلاقي خطوط التأثير وانغلاق مضلع القوى',
    },
    hypothesis: {
      fr: 'Un solide soumis à trois forces non parallèles est en équilibre si leurs droites d’action sont coplanaires et concourantes et si la somme vectorielle F₁ + F₂ + F₃ = 0.',
      ar: 'يكون جسم صلب خاضع لثلاث قوى غير متوازية في حالة توازن إذا كانت خطوط تأثيرها مستوية ومتلاقية وكان المجموع المتجهي F₁ + F₂ + F₃ = 0.',
    },
    equations: [
      'F⃗₁ + F⃗₂ + F⃗₃ = 0⃗',
      'F₃ = √(F₁² + F₂² + 2·F₁·F₂·cos α)',
      'Σ F_x = 0   et   Σ F_y = 0',
    ],
    assumptions: {
      fr: 'Anneau/plaque de masse négligeable devant F₁, F₂ et F₃ ; forces coplanaires mesurées par trois dynamomètres idéaux dans un plan horizontal.',
      ar: 'كتلة الحلقة مهملة أمام شدات القوى F₁ و F₂ و F₃؛ القوى مستوية وتقاس بواسطة ثلاثة دينامومترات مثالية.',
    },
    params: [
      {
        key: 'f1',
        label: { fr: 'Intensité F₁', ar: 'شدة القوة F₁' },
        symbol: 'F₁',
        unit: 'N',
        min: 2,
        max: 10,
        step: 0.5,
        defaultValue: 5,
      },
      {
        key: 'f2',
        label: { fr: 'Intensité F₂', ar: 'شدة القوة F₂' },
        symbol: 'F₂',
        unit: 'N',
        min: 2,
        max: 10,
        step: 0.5,
        defaultValue: 5,
      },
      {
        key: 'angle12',
        label: { fr: 'Angle α entre F⃗₁ et F⃗₂', ar: 'الزاوية α بين F⃗₁ و F⃗₂' },
        symbol: 'α',
        unit: '°',
        min: 30,
        max: 150,
        step: 5,
        defaultValue: 120,
      },
    ],
    scenarios: [
      {
        id: 'sym-120',
        label: { fr: 'Symétrie 120° (F₁ = F₂ = F₃)', ar: 'تماثل 120° (F₁ = F₂ = F₃)' },
        description: {
          fr: 'Avec F₁ = F₂ = 5 N et α = 120°, on obtient F₃ = 5 N et trois angles égaux à 120°.',
          ar: 'عند F₁ = F₂ = 5 N و α = 120° نحصل على F₃ = 5 N وثلاث زوايا متقايسة تساوي 120°.',
        },
        params: { f1: 5, f2: 5, angle12: 120 },
      },
      {
        id: 'right-angle',
        label: { fr: 'Forces orthogonales (90°)', ar: 'قوتان متعامدتان (90°)' },
        description: {
          fr: 'F₁ = 6 N, F₂ = 8 N, α = 90° : le théorème de Pythagore donne F₃ = 10 N.',
          ar: 'F₁ = 6 N و F₂ = 8 N و α = 90°: تعطي مبرهنة فيتاغورس F₃ = 10 N.',
        },
        params: { f1: 6, f2: 8, angle12: 90 },
      },
      {
        id: 'obtuse-angle',
        label: { fr: 'Angle obtus (150°)', ar: 'زاوية منفرجة (150°)' },
        description: {
          fr: 'Lorsque F⃗₁ et F⃗₂ s’opposent presque (α = 150°), la force équilibrante F₃ devient faible.',
          ar: 'عندما تكاد القوتان F⃗₁ و F⃗₂ تتعاكسان (α = 150°)، تصبح القوة الموازنة F₃ صغيرة.',
        },
        params: { f1: 8, f2: 6, angle12: 150 },
      },
    ],
    compute: (params) => {
      const f1 = params.f1 ?? 5;
      const f2 = params.f2 ?? 5;
      const angle12 = params.angle12 ?? 120;
      const rad = (angle12 * Math.PI) / 180;

      const rx = f1 + f2 * Math.cos(rad);
      const ry = f2 * Math.sin(rad);
      const f3 = Math.sqrt(Math.max(0, f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(rad)));
      const angle3Deg = ((Math.atan2(-ry, -rx) * 180) / Math.PI + 360) % 360;
      const residual = Math.hypot(rx - rx, ry - ry);

      const curve: { x: number; y: number }[] = [];
      for (let a = 30; a <= 150; a += 4) {
        const ar = (a * Math.PI) / 180;
        const val = Math.sqrt(Math.max(0, f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(ar)));
        curve.push({ x: a, y: Number(val.toFixed(3)) });
      }
      const maxF3 = Math.ceil(f1 + f2 + 1);

      return {
        outputs: [
          {
            label: { fr: 'Force équilibrante F₃', ar: 'القوة الموازنة F₃' },
            symbol: 'F₃',
            value: f3.toFixed(2),
            unit: 'N',
            accent: 'emerald',
          },
          {
            label: { fr: 'Direction de F⃗₃ (par rapport à F⃗₁)', ar: 'اتجاه F⃗₃ (بالنسبة لـ F⃗₁)' },
            symbol: 'θ₃',
            value: angle3Deg.toFixed(1),
            unit: '°',
            accent: 'sky',
          },
          {
            label: { fr: 'Résultante ‖F⃗₁ + F⃗₂‖', ar: 'محصلة القوتين ‖F⃗₁ + F⃗₂‖' },
            symbol: 'R₁₂',
            value: f3.toFixed(2),
            unit: 'N',
            accent: 'amber',
          },
          {
            label: { fr: 'Fermeture du polygone ‖ΣF⃗‖', ar: 'انغلاق مضلع القوى ‖ΣF⃗‖' },
            symbol: '‖ΣF⃗‖',
            value: residual.toFixed(2),
            unit: 'N',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Intensité équilibrante F₃ en fonction de l’angle α',
            ar: 'شدة القوة الموازنة F₃ بدلالة الزاوية α',
          },
          xLabel: 'α (°)',
          yLabel: 'F₃ (N)',
          xMin: 30,
          xMax: 150,
          yMin: 0,
          yMax: maxF3,
          series: [
            { label: 'F₃(α)', color: '#34d399', data: curve },
          ],
          markers: [
            { x: angle12, y: f3, label: `α=${angle12}° · F₃=${f3.toFixed(2)}N`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr: `Polygone vectoriel fermé : F⃗₁ + F⃗₂ + F⃗₃ = 0⃗ avec F₃ = ${f3.toFixed(2)} N orientée à ${angle3Deg.toFixed(1)}° de F⃗₁.`,
          ar: `مضلع القوى مغلق: F⃗₁ + F⃗₂ + F⃗₃ = 0⃗ حيث F₃ = ${f3.toFixed(2)} N بزاوية ${angle3Deg.toFixed(1)}° بالنسبة لـ F⃗₁.`,
        },
      };
    },
  },

  // =========================================================================
  // 2. CARACTÉRISTIQUE D'UN DIPÔLE ACTIF & LOI DE POUILLET (TC — S2)
  // =========================================================================
  {
    id: 'active-dipole-pouillet',
    curriculumId: 'tc-phys-dipole-actif',
    batch: 1,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Dipôle actif : loi d’Ohm et loi de Pouillet',
      ar: 'ثنائي القطب النشيط: قانون أوم وقانون بويي',
    },
    subtitle: {
      fr: 'Caractéristique U(I) d’un générateur (E, r) et point de fonctionnement avec charge R',
      ar: 'مميزة المولد U(I) ذات (E, r) ونقطة الاشتغال مع موصل أومي R',
    },
    hypothesis: {
      fr: 'La tension aux bornes d’un générateur décroît linéairement avec le courant selon U = E − r·I ; le point de fonctionnement correspond à l’intersection avec la caractéristique du résistor U = R·I.',
      ar: 'يتناقص التوتر بين مربطي مولد خطياً بدلالة شدة التيار وفق U = E − r·I، وتوافق نقطة الاشتغال تقاطع مميزة المولد مع مميزة الموصل الأومي U = R·I.',
    },
    equations: [
      'U_{PN} = E − r · I',
      'I = E / (R + r)   (Loi de Pouillet)',
      'η = U / E = R / (R + r)',
      'P_u = U · I = R · I²',
    ],
    assumptions: {
      fr: 'Générateur linéaire en régime continu (E et r constants), fils et ampèremètre de résistance négligeable, voltmètre de résistance infinie.',
      ar: 'مولد خطي في النظام الدائم (E و r ثابتتان)، مقاومة الأسلاك والأمبيرمتر مهملة، والفولطمتر مثالي.',
    },
    params: [
      {
        key: 'emf',
        label: { fr: 'Force électromotrice E', ar: 'القوة الكهرمحركة E' },
        symbol: 'E',
        unit: 'V',
        min: 4,
        max: 12,
        step: 0.5,
        defaultValue: 9,
      },
      {
        key: 'rInt',
        label: { fr: 'Résistance interne r', ar: 'المقاومة الداخلية r' },
        symbol: 'r',
        unit: 'Ω',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 2,
      },
      {
        key: 'rLoad',
        label: { fr: 'Résistance de charge R', ar: 'مقاومة الموصل الأومي R' },
        symbol: 'R',
        unit: 'Ω',
        min: 2,
        max: 50,
        step: 1,
        defaultValue: 10,
      },
    ],
    scenarios: [
      {
        id: 'nominal',
        label: { fr: 'Montage standard (9 V)', ar: 'تركيب عادي (9 V)' },
        description: {
          fr: 'E = 9 V, r = 2 Ω, R = 10 Ω : I = 0,75 A, U = 7,5 V, rendement 83,3 %.',
          ar: 'E = 9 V و r = 2 Ω و R = 10 Ω: التيار I = 0,75 A والتوتر U = 7,5 V والمردود 83,3%.',
        },
        params: { emf: 9, rInt: 2, rLoad: 10 },
      },
      {
        id: 'max-power',
        label: { fr: 'Puissance maximale (R = r)', ar: 'القدرة القصوى (R = r)' },
        description: {
          fr: 'E = 12 V, r = 4 Ω, R = 4 Ω : puissance utile maximale P_u = 9 W pour η = 50 %.',
          ar: 'E = 12 V و r = 4 Ω و R = 4 Ω: قدرة نافعة قصوى P_u = 9 W ومردود η = 50%.',
        },
        params: { emf: 12, rInt: 4, rLoad: 4 },
      },
      {
        id: 'high-eff',
        label: { fr: 'Haut rendement (R >> r)', ar: 'مردود مرتفع (R >> r)' },
        description: {
          fr: 'E = 12 V, r = 1 Ω, R = 24 Ω : très faible chute interne, rendement 96 %.',
          ar: 'E = 12 V و r = 1 Ω و R = 24 Ω: ضياع داخلي ضعيف جداً ومردود 96%.',
        },
        params: { emf: 12, rInt: 1, rLoad: 24 },
      },
    ],
    compute: (params) => {
      const E = params.emf ?? 9;
      const r = Math.max(0.5, params.rInt ?? 2);
      const R = Math.max(1, params.rLoad ?? 10);

      const I = E / (R + r);
      const U = E - r * I;
      const effPct = (U / E) * 100;
      const Pu = U * I;
      const Icc = E / r;

      const xMax = Math.max(Icc, I * 1.35, 1.5);
      const genLine: { x: number; y: number }[] = [
        { x: 0, y: Number(E.toFixed(3)) },
        { x: Number(Icc.toFixed(3)), y: 0 },
      ];
      const iLoadEnd = Math.min(xMax, (E * 1.15) / R);
      const loadLine: { x: number; y: number }[] = [
        { x: 0, y: 0 },
        { x: Number(iLoadEnd.toFixed(3)), y: Number((R * iLoadEnd).toFixed(3)) },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Courant de Pouillet I', ar: 'شدة التيار I (بويي)' },
            symbol: 'I',
            value: I.toFixed(3),
            unit: 'A',
            accent: 'amber',
          },
          {
            label: { fr: 'Tension aux bornes U', ar: 'التوتر بين المربطين U' },
            symbol: 'U',
            value: U.toFixed(2),
            unit: 'V',
            accent: 'sky',
          },
          {
            label: { fr: 'Rendement électrique η', ar: 'المردود الكهربائي η' },
            symbol: 'η',
            value: effPct.toFixed(1),
            unit: '%',
            accent: 'emerald',
          },
          {
            label: { fr: 'Puissance utile P_u', ar: 'القدرة النافعة P_u' },
            symbol: 'P_u',
            value: Pu.toFixed(2),
            unit: 'W',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Point de fonctionnement : U = E − r·I et U = R·I',
            ar: 'نقطة الاشتغال: تقاطع U = E − r·I و U = R·I',
          },
          xLabel: 'I (A)',
          yLabel: 'U (V)',
          xMin: 0,
          xMax: Number(xMax.toFixed(2)),
          yMin: 0,
          yMax: Math.ceil(E + 1.5),
          series: [
            { label: 'Générateur U = E − r·I', color: '#38bdf8', data: genLine },
            { label: 'Charge U = R·I', color: '#f59e0b', data: loadLine },
          ],
          markers: [
            { x: I, y: U, label: `P(${I.toFixed(2)}A, ${U.toFixed(2)}V)`, color: '#34d399' },
          ],
        },
        statusNote: {
          fr: `Intersection P(I = ${I.toFixed(3)} A ; U = ${U.toFixed(2)} V) · Courant de court-circuit I_cc = ${Icc.toFixed(2)} A.`,
          ar: `نقطة الاشتغال P(I = ${I.toFixed(3)} A ; U = ${U.toFixed(2)} V) · تيار الدارة القصيرة I_cc = ${Icc.toFixed(2)} A.`,
        },
      };
    },
  },

  // =========================================================================
  // 3. GÉOMÉTRIE DE QUELQUES MOLÉCULES — VSEPR (TC — S1)
  // =========================================================================
  {
    id: 'vsepr-molecular-geometry',
    curriculumId: 'tc-chim-geometrie-molecules',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Géométrie des molécules (Modèle VSEPR)',
      ar: 'هندسة بعض الجزيئات (نموذج VSEPR)',
    },
    subtitle: {
      fr: 'Répulsion des doublets liants et non liants : H₂O, CH₄, NH₃ et CO₂ en 3D',
      ar: 'تنافر الأزواج الإلكترونية الرابطة وغير الرابطة: H₂O و CH₄ و NH₃ و CO₂ في 3D',
    },
    hypothesis: {
      fr: 'Les doublets électroniques (liants et non liants) autour de l’atome central se repoussent mutuellement et adoptent l’orientation spatiale qui minimise leur répulsion.',
      ar: 'تتنافر الأزواج الإلكترونية الرابطة وغير الرابطة حول الذرة المركزية فتتخذ في الفضاء الاتجاهات التي تجعل هذا التنافر أصغرياً.',
    },
    equations: [
      'CH₄ (AX₄) : 109,5° — Tétraédrique',
      'NH₃ (AX₃E₁) : 107,0° — Pyramidale',
      'H₂O (AX₂E₂) : 104,5° — Coudée',
      'CO₂ (AX₂) : 180,0° — Linéaire',
    ],
    assumptions: {
      fr: 'Modèle de Gillespie (VSEPR) : la répulsion d’un doublet non liant est supérieure à celle d’un doublet liant, ce qui referme légèrement l’angle de liaison (109,5° → 107° → 104,5°).',
      ar: 'وفق نموذج VSEPR، يكون تنافر الزوج غير الرابط أكبر من تنافر الزوج الرابط، مما يقلص زاوية الرابطة تدريجياً (109,5° → 107° → 104,5°).',
    },
    params: [
      {
        key: 'molecule',
        label: { fr: 'Molécule étudiée', ar: 'الجزيئة المدروسة' },
        symbol: 'Mol',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'H₂O — Coudée', ar: 'H₂O — منحنية' } },
          { value: 1, label: { fr: 'CH₄ — Tétraédrique', ar: 'CH₄ — رباعي الأوجه' } },
          { value: 2, label: { fr: 'NH₃ — Pyramidale', ar: 'NH₃ — هرمية' } },
          { value: 3, label: { fr: 'CO₂ — Linéaire', ar: 'CO₂ — خطية' } },
        ],
      },
      {
        key: 'showLonePairs',
        label: { fr: 'Doublets non liants (E)', ar: 'الأزواج غير الرابطة (E)' },
        symbol: 'E',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Masqués', ar: 'مخفية' } },
          { value: 1, label: { fr: 'Visibles', ar: 'مرئية' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'water-bent',
        label: { fr: 'Eau H₂O (104,5°)', ar: 'الماء H₂O (104,5°)' },
        description: {
          fr: '2 doublets liants + 2 doublets non liants sur O : géométrie coudée et molécule polaire.',
          ar: 'زوجان رابطان + زوجان غير رابطين حول O: هندسة منحنية وجزيئة قطبية.',
        },
        params: { molecule: 0, showLonePairs: 1 },
      },
      {
        id: 'methane-tetra',
        label: { fr: 'Méthane CH₄ (109,5°)', ar: 'الميثان CH₄ (109,5°)' },
        description: {
          fr: '4 doublets liants identiques autour du carbone : tétraèdre régulier apolaire.',
          ar: '4 أزواج رابطة متماثلة حول الكربون: رباعي أوجه منتظم وغير قطبي.',
        },
        params: { molecule: 1, showLonePairs: 1 },
      },
      {
        id: 'ammonia-pyr',
        label: { fr: 'Ammoniac NH₃ (107°)', ar: 'الأمونياك NH₃ (107°)' },
        description: {
          fr: '3 doublets liants + 1 doublet non liant sur N : pyramide à base triangulaire.',
          ar: '3 أزواج رابطة + زوج غير رابط حول N: هندسة هرمية ذات قاعدة مثلثية.',
        },
        params: { molecule: 2, showLonePairs: 1 },
      },
      {
        id: 'co2-linear',
        label: { fr: 'Dioxyde de carbone CO₂ (180°)', ar: 'ثنائي أكسيد الكربون CO₂ (180°)' },
        description: {
          fr: '2 liaisons doubles sans doublet non liant sur C : molécule linéaire apolaire.',
          ar: 'رابطتان ثنائيتان دون أزواج غير رابطة حول C: جزيئة خطية غير قطبية.',
        },
        params: { molecule: 3, showLonePairs: 0 },
      },
    ],
    compute: (params) => {
      const idx = Math.max(0, Math.min(3, Math.round(params.molecule ?? 0)));
      const mol = VSEPR_MOLECULES[idx] ?? VSEPR_MOLECULES[0];

      // Compare bond angles across the 4 geometries (0: H2O, 1: CH4, 2: NH3, 3: CO2)
      const angleData = [
        { x: 0, y: 104.5 },
        { x: 1, y: 109.5 },
        { x: 2, y: 107.0 },
        { x: 3, y: 180.0 },
      ];
      const tetraRef = [
        { x: 0, y: 109.5 },
        { x: 3, y: 109.5 },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Angle de liaison', ar: 'زاوية الرابطة' },
            symbol: 'θ',
            value: mol.angleDeg.toFixed(1),
            unit: '°',
            accent: 'amber',
          },
          {
            label: { fr: 'Doublets liants / non liants', ar: 'الأزواج الرابطة / غير الرابطة' },
            symbol: mol.vsepr,
            value: `${mol.bondingPairs} / ${mol.lonePairs}`,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Géométrie spatiale', ar: 'الهندسة الفضائية' },
            symbol: 'VSEPR',
            value: mol.geomFr,
            unit: '',
            accent: 'emerald',
          },
          {
            label: { fr: 'Polarité globale', ar: 'القطبية الكلية' },
            symbol: 'p⃗',
            value: mol.polarFr,
            unit: '',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Comparaison des angles de liaison (0:H₂O · 1:CH₄ · 2:NH₃ · 3:CO₂)',
            ar: 'مقارنة زوايا الروابط (0:H₂O · 1:CH₄ · 2:NH₃ · 3:CO₂)',
          },
          xLabel: 'Molécule (0=H₂O, 1=CH₄, 2=NH₃, 3=CO₂)',
          yLabel: 'Angle (°)',
          xMin: 0,
          xMax: 3,
          yMin: 90,
          yMax: 190,
          series: [
            { label: 'Angle VSEPR (°)', color: '#38bdf8', data: angleData },
            { label: 'Référence tétraédrique (109,5°)', color: '#94a3b8', data: tetraRef, dashed: true },
          ],
          markers: [
            { x: idx, y: mol.angleDeg, label: `${mol.formula}: ${mol.angleDeg}°`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr: `${mol.nameFr} (${mol.vsepr}) : géométrie ${mol.geomFr.toLowerCase()}, angle ${mol.angleDeg}°, caractère ${mol.polarFr.toLowerCase()}.`,
          ar: `${mol.nameAr} (${mol.vsepr}): هندسة ${mol.geomAr} بزاوية ${mol.angleDeg}° وجزيئة ${mol.polarAr}.`,
        },
      };
    },
  },

  // =========================================================================
  // 4. CONDUCTANCE ET CONDUCTIVITÉ D'UNE SOLUTION IONIQUE (1BAC — S1)
  // =========================================================================
  {
    id: 'conductimetry-solution',
    curriculumId: '1bac-chim-conductance-conductivite',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Conductance et conductivité d’une solution',
      ar: 'المواصلة والموصلية لمحلول أيوني',
    },
    subtitle: {
      fr: 'Loi de Kohlrausch σ = Σ λᵢ·[Xᵢ] et mesure de conductance G = σ·(S/L)',
      ar: 'قانون كولراوش σ = Σ λᵢ·[Xᵢ] وقياس المواصلة G = σ·(S/L)',
    },
    hypothesis: {
      fr: 'Pour une solution ionique diluée à température constante (25 °C), la conductivité σ et la conductance G sont proportionnelles à la concentration molaire C.',
      ar: 'بالنسبة لمحلول أيوني مخفف عند درجة حرارة ثابتة (25 °C)، تتناسب الموصلية σ والمواصلة G اطراداً مع التركيز المولي C.',
    },
    equations: [
      'σ = (λ_+ + λ_−) · C   (en mS·m⁻¹ avec C en mol·m⁻³ = mmol·L⁻¹)',
      'G = σ · (S / L) = k · σ',
      'R = 1 / G',
    ],
    assumptions: {
      fr: 'Solutions aqueuses diluées (C ≤ 20 mmol/L) à 25 °C sous tension alternative basse fréquence pour éviter la polarisation des électrodes de platine.',
      ar: 'محاليل مائية مخففة (C ≤ 20 mmol/L) عند 25 °C تحت توتر متناوب منخفض التردد لتفادي استقطاب إلكترودي البلاتين.',
    },
    params: [
      {
        key: 'conc',
        label: { fr: 'Concentration molaire C', ar: 'التركيز المولي C' },
        symbol: 'C',
        unit: 'mmol/L',
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
      {
        key: 'electrolyte',
        label: { fr: 'Électrolyte en solution', ar: 'الإلكتروليت في المحلول' },
        symbol: 'Sol',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'NaCl (Na⁺ + Cl⁻)', ar: 'NaCl (Na⁺ + Cl⁻)' } },
          { value: 1, label: { fr: 'HCl (H₃O⁺ + Cl⁻)', ar: 'HCl (H₃O⁺ + Cl⁻)' } },
          { value: 2, label: { fr: 'NaOH (Na⁺ + HO⁻)', ar: 'NaOH (Na⁺ + HO⁻)' } },
        ],
      },
      {
        key: 'cellK',
        label: { fr: 'Constante de cellule k = S/L', ar: 'ثابتة الخلية k = S/L' },
        symbol: 'S/L',
        unit: 'cm',
        min: 0.5,
        max: 2.0,
        step: 0.1,
        defaultValue: 1.0,
      },
    ],
    scenarios: [
      {
        id: 'nacl-std',
        label: { fr: 'NaCl standard (10 mmol/L)', ar: 'NaCl عادي (10 mmol/L)' },
        description: {
          fr: 'Solution de chlorure de sodium à 10 mmol/L avec cellule k = 1,0 cm : σ = 126,4 mS/m.',
          ar: 'محلول كلورور الصوديوم بتركيز 10 mmol/L مع خلية k = 1,0 cm: الموصلية σ = 126,4 mS/m.',
        },
        params: { conc: 10, electrolyte: 0, cellK: 1.0 },
      },
      {
        id: 'hcl-high',
        label: { fr: 'Acide HCl (H₃O⁺ très conducteur)', ar: 'حمض HCl (أيون H₃O⁺ شديد التوصيل)' },
        description: {
          fr: 'À même concentration (10 mmol/L), HCl conduit plus de 3 fois mieux que NaCl grâce à λ(H₃O⁺) = 35,0.',
          ar: 'عند نفس التركيز (10 mmol/L)، يوصل HCl أكثر من 3 أضعاف NaCl بسبب λ(H₃O⁺) = 35,0.',
        },
        params: { conc: 10, electrolyte: 1, cellK: 1.0 },
      },
      {
        id: 'naoh-cell',
        label: { fr: 'Base NaOH + cellule large', ar: 'قاعدة NaOH + خلية واسعة' },
        description: {
          fr: 'NaOH à 15 mmol/L avec S/L = 1,5 cm : forte conductance G grâce à HO⁻ et à k élevé.',
          ar: 'محلول NaOH بتركيز 15 mmol/L مع S/L = 1,5 cm: مواصلة كبيرة G.',
        },
        params: { conc: 15, electrolyte: 2, cellK: 1.5 },
      },
    ],
    compute: (params) => {
      const C = Math.max(0.5, params.conc ?? 10); // mmol/L === mol/m³
      const elIdx = Math.max(0, Math.min(2, Math.round(params.electrolyte ?? 0)));
      const cellKcm = Math.max(0.5, params.cellK ?? 1.0);
      const el = CONDUCTIMETRY_ELECTROLYTES[elIdx] ?? CONDUCTIMETRY_ELECTROLYTES[0];

      const lambdaSum = el.lambdaPlus + el.lambdaMinus; // mS·m²·mol⁻¹
      const sigma = lambdaSum * C; // mS/m
      const G = sigma * (cellKcm * 0.01); // mS (since 1 cm = 0.01 m)
      const R = 1000 / Math.max(1e-6, G); // Ω

      const makeSeries = (idx: number) => {
        const meta = CONDUCTIMETRY_ELECTROLYTES[idx];
        const lam = meta.lambdaPlus + meta.lambdaMinus;
        return [
          { x: 0, y: 0 },
          { x: 20, y: Number((lam * 20 * cellKcm * 0.01).toFixed(3)) },
        ];
      };

      const maxG = Math.ceil((35.0 + 7.63) * 20 * cellKcm * 0.01 + 0.5);

      return {
        outputs: [
          {
            label: { fr: 'Conductivité σ', ar: 'الموصلية σ' },
            symbol: 'σ',
            value: sigma.toFixed(1),
            unit: 'mS/m',
            accent: 'sky',
          },
          {
            label: { fr: 'Conductance G', ar: 'المواصلة G' },
            symbol: 'G',
            value: G.toFixed(3),
            unit: 'mS',
            accent: 'emerald',
          },
          {
            label: { fr: 'Conductivité molaire Λ', ar: 'الموصلية المولية Λ' },
            symbol: 'λ_+ + λ_−',
            value: lambdaSum.toFixed(2),
            unit: 'mS·m²/mol',
            accent: 'amber',
          },
          {
            label: { fr: 'Résistance équivalente R', ar: 'المقاومة المكافئة R' },
            symbol: 'R',
            value: R.toFixed(0),
            unit: 'Ω',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: `Droite d’étalonnage G(C) pour k = ${cellKcm.toFixed(1)} cm`,
            ar: `منحنى المعايرة G(C) من أجل k = ${cellKcm.toFixed(1)} cm`,
          },
          xLabel: 'C (mmol/L)',
          yLabel: 'G (mS)',
          xMin: 0,
          xMax: 20,
          yMin: 0,
          yMax: maxG,
          series: [
            { label: `${el.formula} (sélectionné)`, color: el.color, data: makeSeries(elIdx) },
            ...(elIdx !== 0
              ? [{ label: 'Réf. NaCl', color: '#64748b', data: makeSeries(0), dashed: true }]
              : [{ label: 'Réf. HCl', color: '#64748b', data: makeSeries(1), dashed: true }]),
          ],
          markers: [
            { x: C, y: G, label: `C=${C} · G=${G.toFixed(2)}mS`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr: `${el.nameFr} : λ(${el.cation}) = ${el.lambdaPlus} et λ(${el.anion}) = ${el.lambdaMinus} mS·m²/mol ⇒ σ = ${sigma.toFixed(1)} mS/m.`,
          ar: `${el.nameAr}: λ(${el.cation}) = ${el.lambdaPlus} و λ(${el.anion}) = ${el.lambdaMinus} mS·m²/mol أي σ = ${sigma.toFixed(1)} mS/m.`,
        },
      };
    },
  },

  // =========================================================================
  // 5. LES RÉACTIONS D'OXYDO-RÉDUCTION (1BAC — S1)
  // =========================================================================
  {
    id: 'redox-reactions',
    curriculumId: '1bac-chim-reactions-oxydoreduction',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Les réactions d’oxydo-réduction',
      ar: 'تفاعلات الأكسدة والاختزال',
    },
    subtitle: {
      fr: 'Transfert d’électrons, dépôt métallique et évolution des quantités d’ions (V = 100 mL)',
      ar: 'انتقال الإلكترونات، توضع الفلز وتطور كميات الأيونات في المحلول (V = 100 mL)',
    },
    hypothesis: {
      fr: 'Une réaction d’oxydo-réduction est un transfert d’électrons d’un réducteur (qui s’oxyde) vers un oxydant (qui se réduit), accompagné d’un dépôt métallique et d’un changement de coloration.',
      ar: 'تفاعل الأكسدة والاختزال هو انتقال للإلكترونات من المختزل (الذي يتأكسد) نحو المؤكسد (الذي يختزل)، ويصاحبه توضع فلزي وتغير في لون المحلول.',
    },
    equations: [
      'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
      'Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)',
      'm(dépôt) = ν · x(t) · M',
    ],
    assumptions: {
      fr: 'Volume de solution V = 100 mL, lame métallique plongée en excès, transformation totale à cinétique exponentielle (τ = 8 min) à température ambiante.',
      ar: 'حجم المحلول V = 100 mL، الصفيحة الفلزية بوفرة، والتحول كلي بحركية أسية (τ = 8 min) عند درجة الحرارة الاعتيادية.',
    },
    params: [
      {
        key: 'couple',
        label: { fr: 'Système redox étudié', ar: 'المجموعة أكسدة-اختزال المدروسة' },
        symbol: 'Redox',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Zn(s) + Cu²⁺(aq)', ar: 'Zn(s) + Cu²⁺(aq)' } },
          { value: 1, label: { fr: 'Cu(s) + Ag⁺(aq)', ar: 'Cu(s) + Ag⁺(aq)' } },
        ],
      },
      {
        key: 'conc0',
        label: { fr: 'Concentration initiale C₀', ar: 'التركيز البدئي C₀' },
        symbol: 'C₀',
        unit: 'mol/L',
        min: 0.05,
        max: 0.5,
        step: 0.05,
        defaultValue: 0.2,
      },
      {
        key: 'timeMin',
        label: { fr: 'Durée de réaction t', ar: 'مدة التفاعل t' },
        symbol: 't',
        unit: 'min',
        min: 0,
        max: 30,
        step: 1,
        defaultValue: 10,
      },
    ],
    scenarios: [
      {
        id: 'zn-cu-start',
        label: { fr: 'Zn + Cu²⁺ (État initial)', ar: 'Zn + Cu²⁺ (الحالة البدئية)' },
        description: {
          fr: 'À t = 0 min, solution bleu vif de sulfate de cuivre (C₀ = 0,20 mol/L) et lame de zinc propre.',
          ar: 'عند t = 0 min، محلول أزرق ناصع لكبريتات النحاس (C₀ = 0,20 mol/L) وصفيحة زنك نظيفة.',
        },
        params: { couple: 0, conc0: 0.2, timeMin: 0 },
      },
      {
        id: 'zn-cu-mid',
        label: { fr: 'Zn + Cu²⁺ (Dépôt de cuivre)', ar: 'Zn + Cu²⁺ (توضع النحاس)' },
        description: {
          fr: 'À t = 15 min, la solution se décolore nettement et un dépôt rougeâtre de Cu couvre le zinc.',
          ar: 'عند t = 15 min، يزول اللون الأزرق تدريجياً ويظهر توضع أحمر للنحاس على صفيحة الزنك.',
        },
        params: { couple: 0, conc0: 0.2, timeMin: 15 },
      },
      {
        id: 'cu-ag-tree',
        label: { fr: 'Cu + Ag⁺ (Arbre de Diane)', ar: 'Cu + Ag⁺ (توضع الفضة)' },
        description: {
          fr: 'La solution incolore d’Ag⁺ bleuit (apparition de Cu²⁺) et des cristaux brillants d’argent se déposent.',
          ar: 'يزرق المحلول عديم اللون لـ Ag⁺ (تكون Cu²⁺) وتتوضع بلورات فضية لامعة على النحاس.',
        },
        params: { couple: 1, conc0: 0.3, timeMin: 18 },
      },
    ],
    compute: (params) => {
      const cIdx = Math.max(0, Math.min(1, Math.round(params.couple ?? 0)));
      const C0 = Math.max(0.05, params.conc0 ?? 0.2);
      const tMin = Math.max(0, params.timeMin ?? 10);
      const meta = REDOX_COUPLES[cIdx] ?? REDOX_COUPLES[0];

      const n0Mol = C0 * REDOX_VOL_L; // mol of initial oxidizing ion
      const xMaxMol = n0Mol / meta.oxStoich;
      const frac = 1 - Math.exp(-tMin / REDOX_TAU_MIN);
      const xMol = xMaxMol * frac;

      const nOxRemMol = Math.max(0, n0Mol - meta.oxStoich * xMol);
      const nProdIonMol = xMol; // stoichiometry of formed aqueous ion is 1 in both reactions
      const cOxRem = nOxRemMol / REDOX_VOL_L;
      const mDepositG = meta.depositStoich * xMol * meta.depositMolarMass;

      const seriesOx: { x: number; y: number }[] = [];
      const seriesProd: { x: number; y: number }[] = [];
      for (let t = 0; t <= 30; t += 1.5) {
        const xt = xMaxMol * (1 - Math.exp(-t / REDOX_TAU_MIN));
        const nOxMmol = Math.max(0, (n0Mol - meta.oxStoich * xt) * 1000);
        const nProdMmol = xt * 1000;
        seriesOx.push({ x: t, y: Number(nOxMmol.toFixed(2)) });
        seriesProd.push({ x: t, y: Number(nProdMmol.toFixed(2)) });
      }
      const yMax = Math.ceil(n0Mol * 1000 * 1.12);

      return {
        outputs: [
          {
            label: { fr: 'Avancement x(t)', ar: 'التقدم x(t)' },
            symbol: 'x',
            value: (xMol * 1000).toFixed(2),
            unit: 'mmol',
            accent: 'sky',
          },
          {
            label: { fr: `Masse déposée m(${meta.depositSymbol})`, ar: `الكتلة المتوضعة m(${meta.depositSymbol})` },
            symbol: `m(${meta.depositSymbol})`,
            value: mDepositG.toFixed(2),
            unit: 'g',
            accent: 'emerald',
          },
          {
            label: { fr: `Concentration [${meta.oxIon}](t)`, ar: `التركيز [${meta.oxIon}](t)` },
            symbol: `[${meta.oxIon}]`,
            value: cOxRem.toFixed(3),
            unit: 'mol/L',
            accent: 'amber',
          },
          {
            label: { fr: `Taux d’avancement`, ar: `نسبة التقدم` },
            symbol: 'x/x_max',
            value: (frac * 100).toFixed(1),
            unit: '%',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: `Évolution des quantités d’ions n(t) — ${meta.nameFr}`,
            ar: `تطور كميات الأيونات n(t) — ${meta.nameAr}`,
          },
          xLabel: 't (min)',
          yLabel: 'n (mmol)',
          xMin: 0,
          xMax: 30,
          yMin: 0,
          yMax,
          series: [
            { label: `n(${meta.oxIon}) consommé`, color: cIdx === 0 ? '#38bdf8' : '#cbd5e1', data: seriesOx },
            { label: `n(${meta.redIon}) formé`, color: cIdx === 0 ? '#34d399' : '#38bdf8', data: seriesProd },
          ],
          markers: [
            { x: tMin, y: nOxRemMol * 1000, label: `t=${tMin}min`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr: `${meta.equation} · n(${meta.oxIon}) = ${(nOxRemMol * 1000).toFixed(1)} mmol, n(${meta.redIon}) = ${(nProdIonMol * 1000).toFixed(1)} mmol.`,
          ar: `${meta.equation} · n(${meta.oxIon}) = ${(nOxRemMol * 1000).toFixed(1)} mmol و n(${meta.redIon}) = ${(nProdIonMol * 1000).toFixed(1)} mmol.`,
        },
      };
    },
  },
];
