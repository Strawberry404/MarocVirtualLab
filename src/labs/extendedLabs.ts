import { LabDefinition } from '../types/lab';

const G_ACCEL = 9.81;
const MU0 = 4 * Math.PI * 1e-7;
const EARTH_RADIUS_KM = 6371;
const GM_EARTH = 3.986e14;
const FARADAY = 96500;
const M_CU = 63.5;
const VM_25C = 24;

export const EXTENDED_LABS: LabDefinition[] = [
  {
    id: 'levers-balance',
    curriculumId: '6ap-ev-leviers-loi-types',
    batch: 3,
    cycle: 'Primaire',
    levels: ['6AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Les leviers et l’équilibre — Loi des moments',
      ar: 'الرافعات والتوازن — قانون العزوم',
    },
    subtitle: {
      fr: 'Condition d’équilibre F₁ · d₁ = F₂ · d₂ et avantage mécanique',
      ar: 'شرط التوازن F₁ · d₁ = F₂ · d₂ والفائدة الميكانيكية',
    },
    hypothesis: {
      fr: 'Un levier est en équilibre horizontal lorsque le moment résistant M₁ = F₁ · d₁ est égal au moment moteur M₂ = F₂ · d₂.',
      ar: 'تكون الرافعة في توازن أفقي عندما يتساوى عزم القوة المقاومة M₁ = F₁ · d₁ مع عزم القوة المحركة M₂ = F₂ · d₂.',
    },
    equations: [
      'M₁ = F₁ · d₁   (N·m)',
      'M₂ = F₂ · d₂   (N·m)',
      'Équilibre : F₁ · d₁ = F₂ · d₂',
      'Avantage mécanique : AM = d₂ / d₁',
    ],
    assumptions: {
      fr: 'Barre rigide de masse négligeable, pivot sans frottement, forces F₁ et F₂ verticales et perpendiculaires à la barre à l’équilibre.',
      ar: 'عارضة صلبة مهملة الكتلة، نقطة ارتكاز بدون احتكاك، القوتان F₁ و F₂ عموديتان على العارضة عند التوازن.',
    },
    params: [
      {
        key: 'F1',
        label: { fr: 'Force résistante F₁ (charge)', ar: 'القوة المقاومة F₁ (الحمولة)' },
        symbol: 'F₁',
        unit: 'N',
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
      {
        key: 'd1',
        label: { fr: 'Bras résistant d₁', ar: 'ذراع المقاومة d₁' },
        symbol: 'd₁',
        unit: 'm',
        min: 0.2,
        max: 2.0,
        step: 0.1,
        defaultValue: 1.0,
      },
      {
        key: 'F2',
        label: { fr: 'Force motrice F₂ (effort)', ar: 'القوة المحركة F₂ (الجهد)' },
        symbol: 'F₂',
        unit: 'N',
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 5,
      },
      {
        key: 'd2',
        label: { fr: 'Bras moteur d₂', ar: 'ذراع القوة المحركة d₂' },
        symbol: 'd₂',
        unit: 'm',
        min: 0.2,
        max: 2.0,
        step: 0.1,
        defaultValue: 1.4,
      },
    ],
    scenarios: [
      {
        id: 'lev-balanced-gain',
        label: { fr: 'Équilibre avec gain ×2', ar: 'توازن بفائدة ×2' },
        description: {
          fr: 'F₁ = 10 N à 1,0 m équilibrée par F₂ = 5 N à 2,0 m.',
          ar: 'توازن حمولة 10 N على بُعد 1,0 m بقوة 5 N على بُعد 2,0 m.',
        },
        params: { F1: 10, d1: 1.0, F2: 5, d2: 2.0 },
      },
      {
        id: 'lev-symmetric',
        label: { fr: 'Balance symétrique (1:1)', ar: 'ميزان متماثل (1:1)' },
        description: {
          fr: 'Bras égaux d₁ = d₂ = 1,0 m et forces égales 8 N.',
          ar: 'ذراعان متساويان d₁ = d₂ = 1,0 m وقوتان متساويتان 8 N.',
        },
        params: { F1: 8, d1: 1.0, F2: 8, d2: 1.0 },
      },
      {
        id: 'lev-unbalanced',
        label: { fr: 'Charge lourde déséquilibrée', ar: 'حمولة ثقيلة غير متوازنة' },
        description: {
          fr: 'M₁ = 8,0 N·m > M₂ = 3,2 N·m : le levier bascule à gauche.',
          ar: 'M₁ = 8,0 N·m > M₂ = 3,2 N·m : تميل الرافعة نحو اليسار.',
        },
        params: { F1: 16, d1: 0.5, F2: 4, d2: 0.8 },
      },
    ],
    compute: (p) => {
      const M1 = p.F1 * p.d1;
      const M2 = p.F2 * p.d2;
      const diff = Math.abs(M1 - M2);
      const balanced = diff <= 0.3;
      const advantage = p.d2 / p.d1;

      const dataM2 = Array.from({ length: 19 }, (_, i) => {
        const d = 0.2 + i * 0.1;
        return { x: Number(d.toFixed(1)), y: p.F2 * d };
      });
      const yMax = Math.max(p.F2 * 2.0, M1, 5) * 1.15;

      const statusNote = balanced
        ? {
            fr: `Équilibre horizontal atteint ! |M₁ − M₂| = ${diff.toFixed(2)} N·m ≤ 0,3 N·m.`,
            ar: `تحقق التوازن الأفقي للرافعة! |M₁ − M₂| = ${diff.toFixed(2)} N·m ≤ 0,3 N·m.`,
          }
        : M1 > M2
          ? {
              fr: `Bascule à gauche (M₁ > M₂) : augmentez F₂ ou allongez le bras d₂.`,
              ar: `تميل الرافعة نحو اليسار (M₁ > M₂): ارفع القوة F₂ أو أطِل الذراع d₂.`,
            }
          : {
              fr: `Bascule à droite (M₂ > M₁) : diminuez F₂ ou raccourcissez d₂.`,
              ar: `تميل الرافعة نحو اليمين (M₂ > M₁): أنقص القوة F₂ أو قصّر الذراع d₂.`,
            };

      return {
        outputs: [
          {
            label: { fr: 'Moment résistant', ar: 'العزم المقاوم' },
            symbol: 'M₁',
            value: M1.toFixed(2),
            unit: 'N·m',
            accent: 'amber',
          },
          {
            label: { fr: 'Moment moteur', ar: 'العزم المحرك' },
            symbol: 'M₂',
            value: M2.toFixed(2),
            unit: 'N·m',
            accent: balanced ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Avantage mécanique', ar: 'الفائدة الميكانيكية' },
            symbol: 'AM',
            value: advantage.toFixed(2),
            unit: '×',
            accent: 'sky',
          },
          {
            label: { fr: 'État du levier', ar: 'حالة الرافعة' },
            symbol: 'État',
            value: balanced ? 'Équilibre' : M1 > M2 ? 'Gauche' : 'Droite',
            unit: '',
            accent: balanced ? 'emerald' : 'rose',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Moment moteur M₂(d₂) comparé au moment résistant M₁',
            ar: 'مقارنة العزم المحرك M₂(d₂) مع العزم المقاوم M₁',
          },
          xLabel: 'd₂ (m)',
          yLabel: 'M (N·m)',
          xMin: 0.2,
          xMax: 2.0,
          yMin: 0,
          yMax,
          series: [{ label: 'M₂ = F₂·d₂', color: '#38bdf8', data: dataM2 }],
          markers: [
            { y: M1, label: `M₁=${M1.toFixed(1)}`, color: '#fbbf24' },
            { x: p.d2, label: `d₂=${p.d2.toFixed(1)}m`, color: balanced ? '#34d399' : '#fb7185' },
          ],
        },
      };
    },
  },

  {
    id: 'combustion-reaction',
    curriculumId: '2ac-chim-combustions',
    batch: 4,
    cycle: 'Collège',
    levels: ['6AP', '2AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Combustion complète et incomplète du butane',
      ar: 'الاحتراق الكامل وغير الكامل للبوتان',
    },
    subtitle: {
      fr: 'Rôle du dioxygène O₂, couleur de la flamme et prévention du CO',
      ar: 'دور ثنائي الأوكسجين O₂ ولون اللهب والوقاية من غاز CO السام',
    },
    hypothesis: {
      fr: 'Lorsque l’apport en air (O₂) est suffisant (r ≥ 1), la combustion du butane est complète (flamme bleue, CO = 0) ; en manque d’air (r < 1), elle devient incomplète et produit du carbone C et du monoxyde de carbone CO toxique.',
      ar: 'عندما يكون الهواء (O₂) وافراً (r ≥ 1) يكون احتراق البوتان كاملاً (لهب أزرق، CO = 0)؛ وعند نقص الهواء (r < 1) يصبح غير كامل وينتج الكربون C وأحادي أوكسيد الكربون CO السام.',
    },
    equations: [
      'Complète : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O',
      'Incomplète : C₄H₁₀ + O₂ (défaut) → C (suie) + CO + CO₂ + H₂O',
      'Ratio stœchiométrique : r = air / (18 · débit)',
    ],
    assumptions: {
      fr: 'Combustion du butane C₄H₁₀ à pression atmosphérique dans un brûleur à virole réglable ; eau de chaux témoin présente.',
      ar: 'احتراق غاز البوتان C₄H₁₀ عند الضغط الجوي في موقد بفتحة هواء قابلة للضبط مع ماء الجير للكشف عن CO₂.',
    },
    params: [
      {
        key: 'air',
        label: { fr: 'Ouverture virole d’air (O₂)', ar: 'انفتاح مدخل الهواء (O₂)' },
        symbol: 'Air',
        unit: '%',
        min: 0,
        max: 100,
        step: 5,
        defaultValue: 80,
      },
      {
        key: 'fuel',
        label: { fr: 'Débit de butane', ar: 'صبيب غاز البوتان' },
        symbol: 'Q',
        unit: '',
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 2,
      },
    ],
    scenarios: [
      {
        id: 'comb-complete',
        label: { fr: 'Virole ouverte — Flamme bleue', ar: 'فتحة مفتوحة — لهب أزرق' },
        description: {
          fr: 'Apport d’air suffisant (80 %), combustion complète sans CO.',
          ar: 'هواء وافر (80%)، احتراق كامل دون إنتاج CO.',
        },
        params: { air: 80, fuel: 2 },
      },
      {
        id: 'comb-incomplete',
        label: { fr: 'Virole quasi fermée — Flamme jaune', ar: 'فتحة شبه مغلقة — لهب أصفر' },
        description: {
          fr: 'Manque de O₂ : suie noire et forte émission de CO toxique.',
          ar: 'نقص في O₂: تكون السخام الأسود وانبعاث غاز CO السام.',
        },
        params: { air: 15, fuel: 2 },
      },
      {
        id: 'comb-threshold',
        label: { fr: 'Débit fort sécurisé (Q = 3)', ar: 'صبيب مرتفع وآمن (Q = 3)' },
        description: {
          fr: 'Air à 60 % pour un débit de 3 : r = 1,11 ≥ 1, combustion complète.',
          ar: 'هواء 60% لصبيب 3: النسبة r = 1,11 ≥ 1، احتراق كامل.',
        },
        params: { air: 60, fuel: 3 },
      },
    ],
    compute: (p) => {
      const r = p.air / (18 * p.fuel);
      const isComplete = r >= 1;
      const calcCo = (airVal: number, fuelVal: number) => {
        const ratio = airVal / (18 * fuelVal);
        if (ratio >= 1) return 0;
        return Math.max(10, Math.round((1 - ratio) * 600 * (0.6 + 0.2 * fuelVal)));
      };
      const coPpm = calcCo(p.air, p.fuel);
      const tempC = isComplete
        ? Math.round(1250 + 250 * Math.min(1.4, r - 0.5))
        : Math.round(700 + 450 * r);

      const dataCo = Array.from({ length: 51 }, (_, i) => {
        const a = i * 2;
        return { x: a, y: calcCo(a, p.fuel) };
      });
      const thresholdAir = Math.min(100, 18 * p.fuel);
      const yMax = Math.max(calcCo(0, p.fuel) * 1.12, 100);

      return {
        outputs: [
          {
            label: { fr: 'Ratio stœchiométrique', ar: 'النسبة التناسقية' },
            symbol: 'r',
            value: r.toFixed(2),
            unit: '',
            accent: isComplete ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Monoxyde de carbone', ar: 'أحادي أوكسيد الكربون' },
            symbol: 'CO',
            value: String(coPpm),
            unit: 'ppm',
            accent: coPpm === 0 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Température flamme', ar: 'درجة حرارة اللهب' },
            symbol: 'T',
            value: String(tempC),
            unit: '°C',
            accent: isComplete ? 'sky' : 'amber',
          },
          {
            label: { fr: 'Régime', ar: 'نوع الاحتراق' },
            symbol: 'Type',
            value: isComplete ? 'Complète' : 'Incomplète',
            unit: '',
            accent: isComplete ? 'emerald' : 'rose',
          },
        ],
        statusNote: isComplete
          ? {
              fr: 'Combustion complète : flamme bleue chaude, CO = 0 ppm, eau de chaux troublée (CO₂ + H₂O).',
              ar: 'احتراق كامل: لهب أزرق حار، CO = 0 ppm، تعكر ماء الجير (CO₂ + H₂O).',
            }
          : {
              fr: `DANGER — Combustion incomplète : flamme jaune fuligineuse, dépôt noir (C) et CO = ${coPpm} ppm !`,
              ar: `خطر — احتراق غير كامل: لهب أصفر مدخن، راسب أسود (C) وغاز CO السام = ${coPpm} ppm!`,
            },
        graph: {
          title: {
            fr: 'Émission de monoxyde de carbone CO(air)',
            ar: 'انبعاث أحادي أوكسيد الكربون بدلالة فتحة الهواء',
          },
          xLabel: 'Air (%)',
          yLabel: 'CO (ppm)',
          xMin: 0,
          xMax: 100,
          yMin: 0,
          yMax,
          series: [{ label: 'CO (ppm)', color: '#fb7185', data: dataCo }],
          markers: [
            { x: thresholdAir, label: `Seuil (${thresholdAir}%)`, color: '#34d399' },
            { x: p.air, label: `Air=${p.air}%`, color: '#fbbf24' },
          ],
        },
      };
    },
  },

  {
    id: 'work-kinetic-energy',
    curriculumId: '1bac-phys-travail-energie-cinetique',
    batch: 3,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Travail et théorème de l’énergie cinétique (TEC)',
      ar: 'الشغل ومبرهنة الطاقة الحركية',
    },
    subtitle: {
      fr: 'Descente sur plan incliné avec frottements : W(P), W(f), ΔEc et vB',
      ar: 'انزلاق على مستوى مائل باحتكاك: W(P) و W(f) و ΔEc و vB',
    },
    hypothesis: {
      fr: 'La variation d’énergie cinétique entre le sommet A (vA = 0) et le bas B vaut ΔEc = W(P) + W(f) ; les frottements dissipent une partie de l’énergie mécanique.',
      ar: 'يساوي تغير الطاقة الحركية بين الموضع A (vA = 0) و B مجموع أشغال القوى ΔEc = W(P) + W(f)، وتبدد الاحتكاكات جزءاً من الطاقة الميكانيكية.',
    },
    equations: [
      'W(P) = m · g · L · sin(α)',
      'W(f) = −μ · m · g · cos(α) · L',
      'ΔEc = Ec(B) − Ec(A) = W(P) + W(f)',
      'vB = √(2 · ΔEc / m)',
    ],
    assumptions: {
      fr: 'Solide lâché sans vitesse initiale (vA = 0) sur un plan incliné rectiligne ; réaction normale perpendiculaire au déplacement donc W(RN) = 0 ; g = 9,81 m/s².',
      ar: 'جسم يُطلق بدون سرعة بدئية (vA = 0) على مستوى مائل مستقيمي؛ شغل المركبة المنظمية منعدم W(RN) = 0؛ g = 9,81 m/s².',
    },
    params: [
      {
        key: 'm',
        label: { fr: 'Masse m', ar: 'الكتلة m' },
        symbol: 'm',
        unit: 'kg',
        min: 0.5,
        max: 5,
        step: 0.5,
        defaultValue: 2,
      },
      {
        key: 'angle',
        label: { fr: 'Inclinaison α', ar: 'زاوية الميل α' },
        symbol: 'α',
        unit: '°',
        min: 5,
        max: 45,
        step: 5,
        defaultValue: 20,
      },
      {
        key: 'mu',
        label: { fr: 'Coeff. frottement μ', ar: 'معامل الاحتكاك μ' },
        symbol: 'μ',
        unit: '',
        min: 0,
        max: 0.5,
        step: 0.05,
        defaultValue: 0.1,
      },
      {
        key: 'L',
        label: { fr: 'Longueur du plan L', ar: 'طول المستوى L' },
        symbol: 'L',
        unit: 'm',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 4,
      },
    ],
    scenarios: [
      {
        id: 'wke-frictionless',
        label: { fr: 'Glissière sans frottement (μ = 0)', ar: 'انزلاق بدون احتكاك (μ = 0)' },
        description: {
          fr: 'Conservation de Em : toute l’énergie potentielle se convertit en Ec.',
          ar: 'انحفاظ الطاقة الميكانيكية Em: تحول كامل لطاقة الوضع إلى طاقة حركية.',
        },
        params: { m: 2, angle: 20, mu: 0, L: 4 },
      },
      {
        id: 'wke-friction',
        label: { fr: 'Descente avec frottement (μ = 0,15)', ar: 'انزلاق باحتكاك (μ = 0,15)' },
        description: {
          fr: 'W(f) < 0 freine le solide et réduit vB.',
          ar: 'الشغل المقاوم W(f) < 0 يخفض السرعة النهائية vB.',
        },
        params: { m: 2, angle: 20, mu: 0.15, L: 4 },
      },
      {
        id: 'wke-blocked',
        label: { fr: 'Adhérence forte — Blocage', ar: 'احتكاك كبير — توقف الجسم' },
        description: {
          fr: 'α = 15° et μ = 0,30 > tan(15°) : le solide ne glisse pas (vB = 0).',
          ar: 'α = 15° و μ = 0,30 > tan(15°): يبقى الجسم ساكناً (vB = 0).',
        },
        params: { m: 2, angle: 15, mu: 0.3, L: 8 },
      },
    ],
    compute: (p) => {
      const rad = (p.angle * Math.PI) / 180;
      const sinA = Math.sin(rad);
      const cosA = Math.cos(rad);
      const Wp = p.m * G_ACCEL * p.L * sinA;
      const Wf = -p.mu * p.m * G_ACCEL * cosA * p.L;
      const netWork = Wp + Wf;
      const dEc = Math.max(0, netWork);
      const vB = Math.sqrt((2 * dEc) / p.m);
      const blocked = netWork <= 0;

      const ecSeries = Array.from({ length: 41 }, (_, i) => {
        const x = (i / 40) * p.L;
        const ecX = Math.max(0, (p.m * G_ACCEL * sinA - p.mu * p.m * G_ACCEL * cosA) * x);
        return { x, y: ecX };
      });
      const eppSeries = Array.from({ length: 41 }, (_, i) => {
        const x = (i / 40) * p.L;
        const eppX = p.m * G_ACCEL * (p.L - x) * sinA;
        return { x, y: eppX };
      });
      const yMax = Math.max(Wp * 1.15, 5);

      return {
        outputs: [
          {
            label: { fr: 'Travail du poids', ar: 'شغل الوزن' },
            symbol: 'W(P)',
            value: Wp.toFixed(2),
            unit: 'J',
            accent: 'emerald',
          },
          {
            label: { fr: 'Travail des frottements', ar: 'شغل الاحتكاك' },
            symbol: 'W(f)',
            value: Wf.toFixed(2),
            unit: 'J',
            accent: 'rose',
          },
          {
            label: { fr: 'Variation d’énergie cinétique', ar: 'تغير الطاقة الحركية' },
            symbol: 'ΔEc',
            value: dEc.toFixed(2),
            unit: 'J',
            accent: 'sky',
          },
          {
            label: { fr: 'Vitesse en bas B', ar: 'السرعة عند النقطة B' },
            symbol: 'vB',
            value: vB.toFixed(2),
            unit: 'm/s',
            accent: 'amber',
          },
        ],
        statusNote: blocked
          ? {
              fr: `Adhérence supérieure à la pente (μ ≥ tan ${p.angle}°) : le solide reste immobile (vB = 0 m/s).`,
              ar: `الاحتكاك أكبر من مركبة الوزن (μ ≥ tan ${p.angle}°): يبقى الجسم في حالة سكون (vB = 0 m/s).`,
            }
          : p.mu === 0
            ? {
                fr: 'Sans frottement : ΔEc = W(P) et l’énergie mécanique Em = Ec + Epp se conserve.',
                ar: 'بدون احتكاك: ΔEc = W(P) وتنحفظ الطاقة الميكانيكية Em = Ec + Epp.',
              }
            : {
                fr: `Dissipation thermique par frottement : |W(f)| = ${Math.abs(Wf).toFixed(2)} J.`,
                ar: `الطاقة المبددة حرارياً بالاحتكاك: |W(f)| = ${Math.abs(Wf).toFixed(2)} J.`,
              },
        graph: {
          title: {
            fr: 'Évolution énergétique Ec(x) et Epp(x) le long du plan',
            ar: 'تطور الطاقة الحركية Ec(x) وطاقة الوضع Epp(x) على طول المستوى',
          },
          xLabel: 'x (m)',
          yLabel: 'Énergie (J)',
          xMin: 0,
          xMax: p.L,
          yMin: 0,
          yMax,
          series: [
            { label: 'Ec(x)', color: '#38bdf8', data: ecSeries },
            { label: 'Epp(x)', color: '#fbbf24', data: eppSeries, dashed: true },
          ],
          markers: [{ x: p.L, label: `B (vB=${vB.toFixed(1)}m/s)`, color: '#34d399' }],
        },
      };
    },
  },

  {
    id: 'magnetic-field-solenoid',
    curriculumId: '1bac-phys-champ-magnetique-courant',
    batch: 5,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Champ magnétique créé par un solénoïde',
      ar: 'المجال المغناطيسي المحدث داخل وشيعة لولبية (ملف لولبي)',
    },
    subtitle: {
      fr: 'Champ uniforme B = μ₀ · (N / L) · |I| et inversion de polarité',
      ar: 'المجال المنتظم B = μ₀ · (N / L) · |I| وعكس القطبية',
    },
    hypothesis: {
      fr: 'À l’intérieur d’un solénoïde long, le champ magnétique B est uniforme, proportionnel à |I| et à la densité de spires n = N / L ; son sens s’inverse quand le courant change de signe.',
      ar: 'داخل ملف لولبي طويل، يكون المجال المغناطيسي B منتظماً ومتناسباً مع |I| ومع كثافة اللفات n = N / L، وينعكس منحاه عند عكس منحى التيار.',
    },
    equations: [
      'B = μ₀ · n · |I| = μ₀ · (N / L) · |I|',
      'n = N / L   (spires·m⁻¹)',
      'μ₀ = 4π × 10⁻⁷ T·m·A⁻¹',
    ],
    assumptions: {
      fr: 'Solénoïde long (L ≫ R) dans l’air ou le vide, mesure au centre sur l’axe de symétrie (effets de bord négligés).',
      ar: 'ملف لولبي طويل (L ≫ R) في الهواء أو الفراغ، القياس في المركز على محور التماثل (إهمال تأثيرات الحواف).',
    },
    params: [
      {
        key: 'I',
        label: { fr: 'Intensité du courant I', ar: 'شدة التيار الكهربائي I' },
        symbol: 'I',
        unit: 'A',
        min: -10,
        max: 10,
        step: 0.5,
        defaultValue: 4,
      },
      {
        key: 'N',
        label: { fr: 'Nombre de spires N', ar: 'عدد اللفات N' },
        symbol: 'N',
        unit: 'spires',
        min: 100,
        max: 1000,
        step: 50,
        defaultValue: 400,
      },
      {
        key: 'L',
        label: { fr: 'Longueur du solénoïde L', ar: 'طول الملف اللولبي L' },
        symbol: 'L',
        unit: 'cm',
        min: 10,
        max: 50,
        step: 5,
        defaultValue: 25,
      },
    ],
    scenarios: [
      {
        id: 'sol-standard',
        label: { fr: 'Réglage standard (+4 A)', ar: 'ضبط قياسي (+4 A)' },
        description: {
          fr: '400 spires sur 25 cm (n = 1600 m⁻¹) : B ≈ 8,04 mT.',
          ar: '400 لفة على طول 25 cm (n = 1600 m⁻¹): شدة المجال B ≈ 8,04 mT.',
        },
        params: { I: 4, N: 400, L: 25 },
      },
      {
        id: 'sol-reversed',
        label: { fr: 'Courant inversé (−6 A)', ar: 'تيار معكوس (−6 A)' },
        description: {
          fr: 'Les faces Nord et Sud s’échangent et le vecteur B change de sens.',
          ar: 'يتبادل الوجهان الشمالي والجنوبي وينعكس منحى المتجهة B.',
        },
        params: { I: -6, N: 400, L: 25 },
      },
      {
        id: 'sol-calibrated',
        label: { fr: 'Électroaimant calibré (20 mT)', ar: 'كهرمغناطيس معاير (20 mT)' },
        description: {
          fr: 'I = 8 A, N = 600, L = 30 cm → B ≈ 20,1 mT.',
          ar: 'I = 8 A و N = 600 و L = 30 cm ← B ≈ 20,1 mT.',
        },
        params: { I: 8, N: 600, L: 30 },
      },
    ],
    compute: (p) => {
      const lMeters = p.L * 1e-2;
      const n = p.N / lMeters;
      const B_mT = MU0 * n * Math.abs(p.I) * 1000;
      const bMaxGraph = Math.max(MU0 * n * 10 * 1000 * 1.12, 5);

      const data = Array.from({ length: 21 }, (_, i) => {
        const cur = i * 0.5;
        return { x: cur, y: MU0 * n * cur * 1000 };
      });

      const dirLabel = p.I > 0 ? '→ Droite (+x)' : p.I < 0 ? '← Gauche (-x)' : 'Nul';
      const statusNote =
        p.I > 0
          ? {
              fr: 'Sens positif (I > 0) : face Nord à droite, vecteur B orienté vers +x (règle de la main droite).',
              ar: 'منحى موجب (I > 0): الوجه الشمالي نحو اليمين والمتجهة B موجهة نحو +x (قاعدة اليد اليمنى).',
            }
          : p.I < 0
            ? {
                fr: 'Courant inversé (I < 0) : face Nord à gauche, vecteur B orienté vers −x.',
                ar: 'تيار معكوس (I < 0): الوجه الشمالي نحو اليسار والمتجهة B موجهة نحو −x.',
              }
            : {
                fr: 'Courant nul (I = 0 A) : aucun champ magnétique créé par le solénoïde.',
                ar: 'تيار منعدم (I = 0 A): لا يوجد مجال مغناطيسي محدث داخل الملف.',
              };

      return {
        outputs: [
          {
            label: { fr: 'Champ magnétique B', ar: 'شدة المجال المغناطيسي B' },
            symbol: 'B',
            value: B_mT.toFixed(2),
            unit: 'mT',
            accent: 'sky',
          },
          {
            label: { fr: 'Densité de spires', ar: 'كثافة اللفات' },
            symbol: 'n',
            value: n.toFixed(0),
            unit: 'm⁻¹',
            accent: 'amber',
          },
          {
            label: { fr: 'Orientation de B', ar: 'منحى المتجهة B' },
            symbol: 'Sens',
            value: dirLabel,
            unit: '',
            accent: p.I === 0 ? 'rose' : 'emerald',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Proportionnalité B = f(|I|) au centre du solénoïde',
            ar: 'تناسبية شدة المجال B = f(|I|) في مركز الملف اللولبي',
          },
          xLabel: '|I| (A)',
          yLabel: 'B (mT)',
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: bMaxGraph,
          series: [{ label: 'B(|I|)', color: '#38bdf8', data }],
          markers: [
            { x: Math.abs(p.I), label: `|I|=${Math.abs(p.I).toFixed(1)}A`, color: '#fbbf24' },
            { y: B_mT, label: `B=${B_mT.toFixed(1)}mT`, color: '#34d399' },
          ],
        },
      };
    },
  },

  {
    id: 'kepler-satellites',
    curriculumId: '2bac-phys-satellites-planetes',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Satellites artificiels et lois de Kepler',
      ar: 'الأقمار الاصطناعية وقوانين كيبلر',
    },
    subtitle: {
      fr: 'Orbite circulaire, vitesse v(h), période T et orbite géostationnaire',
      ar: 'المدار الدائري، السرعة المدارية v(h)، الدور T والمدار الجيومستقر',
    },
    hypothesis: {
      fr: 'Pour tout satellite en orbite circulaire autour de la Terre, la vitesse v = √(GM_T/r) décroît avec l’altitude h tandis que le rapport T²/r³ = 4π²/(GM_T) demeure rigoureusement constant.',
      ar: 'بالنسبة لأي قمر اصطناعي في مدار دائري حول الأرض، تتناقص سرعته v = √(GM_T/r) مع الارتفاع h بينما تبقى النسبة T²/r³ = 4π²/(GM_T) ثابتة تماماً.',
    },
    equations: [
      'r = R_T + h   (R_T = 6371 km)',
      'v = √(G · M_T / r)',
      'T = 2π · √(r³ / (G · M_T))',
      'T² / r³ = 4π² / (G · M_T) ≈ 9,90 × 10⁻¹⁴ s²·m⁻³',
    ],
    assumptions: {
      fr: 'Référentiel géocentrique supposé galiléen, Terre à répartition sphérique de masse (G·M_T = 3,986 × 10¹⁴ m³·s⁻²), orbite circulaire sans frottement atmosphérique.',
      ar: 'مرجع مركزي أرضي غاليلي، توزيع كروي لكتلة الأرض (G·M_T = 3,986 × 10¹⁴ m³·s⁻²)، مدار دائري مع إهمال احتكاك الغلاف الجوي.',
    },
    params: [
      {
        key: 'h',
        label: { fr: 'Altitude du satellite h', ar: 'ارتفاع القمر الاصطناعي h' },
        symbol: 'h',
        unit: 'km',
        min: 400,
        max: 42000,
        step: 400,
        defaultValue: 800,
      },
    ],
    scenarios: [
      {
        id: 'kep-leo',
        label: { fr: 'Orbite basse (h = 800 km)', ar: 'مدار منخفض (h = 800 km)' },
        description: {
          fr: 'Type satellite d’observation Mohammed VI-A : rapide (7,46 km/s, T ≈ 1,68 h).',
          ar: 'على غرار القمر محمد السادس-أ: سرعة عالية (7,46 km/s) ودور قصير (1,68 h).',
        },
        params: { h: 800 },
      },
      {
        id: 'kep-meo',
        label: { fr: 'Orbite moyenne GPS (20 000 km)', ar: 'مدار متوسط GPS (20 000 km)' },
        description: {
          fr: 'Période proche de 12 h, vitesse ≈ 3,89 km/s.',
          ar: 'دور يقارب 12 ساعة وسرعة مدارية ≈ 3,89 km/s.',
        },
        params: { h: 20000 },
      },
      {
        id: 'kep-geo',
        label: { fr: 'Orbite géostationnaire (35 600 km)', ar: 'مدار جيومستقر (35 600 km)' },
        description: {
          fr: 'Période T ≈ 23,8 h ≈ 1 jour sidéral : fixe au-dessus de l’équateur.',
          ar: 'الدور T ≈ 23,8 h ≈ يوم فلكي واحد: ثابت فوق نقطة من خط الاستواء.',
        },
        params: { h: 35600 },
      },
    ],
    compute: (p) => {
      const rKm = EARTH_RADIUS_KM + p.h;
      const rMeters = rKm * 1e3;
      const vMs = Math.sqrt(GM_EARTH / rMeters);
      const vKms = vMs / 1000;
      const tSec = 2 * Math.PI * Math.sqrt((rMeters * rMeters * rMeters) / GM_EARTH);
      const tHours = tSec / 3600;
      const keplerScaled = ((tSec * tSec) / (rMeters * rMeters * rMeters)) * 1e14;
      const isGeo = tHours >= 23.5 && tHours <= 24.5;

      const data = Array.from({ length: 61 }, (_, i) => {
        const hk = 400 + (i / 60) * (42000 - 400);
        const rm = (EARTH_RADIUS_KM + hk) * 1e3;
        return { x: hk, y: Math.sqrt(GM_EARTH / rm) / 1000 };
      });

      const statusNote = isGeo
        ? {
            fr: `Orbite géostationnaire atteinte (T = ${tHours.toFixed(2)} h ≈ 24 h) : le satellite reste fixe au-dessus de l’équateur.`,
            ar: `تم بلوغ المدار الجيومستقر (T = ${tHours.toFixed(2)} h ≈ 24 h): يبدو القمر ساكناً فوق خط الاستواء.`,
          }
        : tHours < 23.5
          ? {
              fr: `Orbite basse/moyenne (T = ${tHours.toFixed(2)} h < 24 h) : le satellite tourne plus vite que la Terre.`,
              ar: `مدار منخفض أو متوسط (T = ${tHours.toFixed(2)} h < 24 h): يدور القمر أسرع من دوران الأرض.`,
            }
          : {
              fr: `Orbite super-synchrone (T = ${tHours.toFixed(2)} h > 24 h) : le satellite tourne plus lentement que la Terre.`,
              ar: `مدار فوق المتزامن (T = ${tHours.toFixed(2)} h > 24 h): يدور القمر أبطأ من دوران الأرض.`,
            };

      return {
        outputs: [
          {
            label: { fr: 'Vitesse orbitale', ar: 'السرعة المدارية' },
            symbol: 'v',
            value: vKms.toFixed(2),
            unit: 'km/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Période de révolution', ar: 'دور الحركة المدارية' },
            symbol: 'T',
            value: tHours.toFixed(2),
            unit: 'h',
            accent: isGeo ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Rayon orbital', ar: 'شعاع المدار' },
            symbol: 'r',
            value: rKm.toFixed(0),
            unit: 'km',
            accent: 'sky',
          },
          {
            label: { fr: 'Constante de Kepler', ar: 'ثابتة كيبلر' },
            symbol: 'T²/r³',
            value: keplerScaled.toFixed(2),
            unit: '×10⁻¹⁴ s²/m³',
            accent: 'emerald',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Vitesse orbitale v(h) en fonction de l’altitude',
            ar: 'تغير السرعة المدارية v(h) بدلالة الارتفاع',
          },
          xLabel: 'h (km)',
          yLabel: 'v (km/s)',
          xMin: 0,
          xMax: 42000,
          yMin: 0,
          yMax: 8.5,
          series: [{ label: 'v(h)', color: '#38bdf8', data }],
          markers: [
            { x: p.h, label: `h=${p.h}km`, color: '#fbbf24' },
            { x: 35800, label: 'GEO', color: '#34d399' },
          ],
        },
      };
    },
  },

  {
    id: 'electrolysis',
    curriculumId: '2bac-chim-electrolyse',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Transformations forcées — Électrolyse et loi de Faraday',
      ar: 'التحولات القسرية — التحليل الكهربائي وقانون فاراداي',
    },
    subtitle: {
      fr: 'Bilan quantitatif Q = I · Δt, dépôt métallique de cuivre et dégagement de H₂',
      ar: 'الحصيلة الكمية Q = I · Δt وترسب النحاس Cu وانطلاق ثنائي الهيدروجين H₂',
    },
    hypothesis: {
      fr: 'La quantité d’électrons échangés n(e⁻) = I·Δt / F impose directement la masse de cuivre déposée à la cathode et le volume de gaz dégagé.',
      ar: 'تحدد كمية مادة الإلكترونات المتبادلة n(e⁻) = I·Δt / F مباشرة كتلة النحاس المترسبة على الكاثود وحجم الغاز المنطلق.',
    },
    equations: [
      'Q = I · Δt = n(e⁻) · F   (F = 96 500 C/mol)',
      'Cathode (−) : Cu²⁺ + 2 e⁻ → Cu(s)',
      'm(Cu) = [n(e⁻) / 2] · M(Cu)   (M = 63,5 g/mol)',
      'V(H₂) = [n(e⁻) / 2] · Vm   (Vm = 24 L/mol à 25 °C)',
    ],
    assumptions: {
      fr: 'Intensité I maintenue constante pendant Δt, rendement faradique 100 %, volume molaire des gaz Vm = 24 L·mol⁻¹ à 25 °C.',
      ar: 'شدة التيار I ثابتة خلال المدة Δt، مردود فارادي 100%، والحجم المولي للغازات Vm = 24 L·mol⁻¹ عند 25 °C.',
    },
    params: [
      {
        key: 'I',
        label: { fr: 'Intensité imposée I', ar: 'شدة التيار المفروضة I' },
        symbol: 'I',
        unit: 'A',
        min: 0.2,
        max: 5.0,
        step: 0.2,
        defaultValue: 1.5,
      },
      {
        key: 'minutes',
        label: { fr: 'Durée d’électrolyse Δt', ar: 'مدة التحليل الكهربائي Δt' },
        symbol: 'Δt',
        unit: 'min',
        min: 5,
        max: 60,
        step: 5,
        defaultValue: 20,
      },
    ],
    scenarios: [
      {
        id: 'elec-lab',
        label: { fr: 'Cuivrage laboratoire (1,6 A, 20 min)', ar: 'تغطية مخبرية بالنحاس (1,6 A، 20 min)' },
        description: {
          fr: 'Q = 1920 C → dépôt d’environ 0,63 g de cuivre.',
          ar: 'Q = 1920 C ← ترسب حوالي 0,63 g من النحاس.',
        },
        params: { I: 1.6, minutes: 20 },
      },
      {
        id: 'elec-galvano',
        label: { fr: 'Galvanoplastie cible (2,0 A, 50 min)', ar: 'طلاء كهربائي صناعي (2,0 A، 50 min)' },
        description: {
          fr: 'Q = 6000 C → dépôt industriel de 1,97 g de cuivre.',
          ar: 'Q = 6000 C ← ترسب صناعي قدره 1,97 g من النحاس.',
        },
        params: { I: 2.0, minutes: 50 },
      },
      {
        id: 'elec-intense',
        label: { fr: 'Électrolyse intense (4,0 A, 45 min)', ar: 'تحليل كهربائي قوي (4,0 A، 45 min)' },
        description: {
          fr: 'Forte quantité d’électricité Q = 10 800 C (3,55 g Cu).',
          ar: 'كمية كهرباء كبيرة Q = 10 800 C (3,55 g من النحاس).',
        },
        params: { I: 4.0, minutes: 45 },
      },
    ],
    compute: (p) => {
      const dtSec = p.minutes * 60;
      const Q = p.I * dtSec;
      const nE = Q / FARADAY;
      const mCu = (nE / 2) * M_CU;
      const vH2 = (nE / 2) * VM_25C;

      const data = Array.from({ length: 31 }, (_, i) => {
        const minVal = i * 2;
        const mAtT = ((p.I * minVal * 60) / (2 * FARADAY)) * M_CU;
        return { x: minVal, y: mAtT };
      });
      const mMax = ((p.I * 60 * 60) / (2 * FARADAY)) * M_CU;
      const yMax = Math.max(mMax * 1.15, 0.5);

      return {
        outputs: [
          {
            label: { fr: 'Quantité d’électricité', ar: 'كمية الكهرباء' },
            symbol: 'Q',
            value: Q.toFixed(0),
            unit: 'C',
            accent: 'sky',
          },
          {
            label: { fr: 'Quantité d’électrons', ar: 'كمية مادة الإلكترونات' },
            symbol: 'n(e⁻)',
            value: (nE * 1000).toFixed(2),
            unit: 'mmol',
            accent: 'amber',
          },
          {
            label: { fr: 'Masse de cuivre déposée', ar: 'كتلة النحاس المترسبة' },
            symbol: 'm(Cu)',
            value: mCu.toFixed(3),
            unit: 'g',
            accent: 'emerald',
          },
          {
            label: { fr: 'Volume de H₂ équivalent', ar: 'حجم ثنائي الهيدروجين H₂' },
            symbol: 'V(H₂)',
            value: vH2.toFixed(3),
            unit: 'L',
            accent: 'sky',
          },
        ],
        statusNote: {
          fr: `Transformation forcée : la cathode (−) reçoit ${(nE * 1000).toFixed(1)} mmol d’électrons et dépose ${mCu.toFixed(2)} g de cuivre.`,
          ar: `تحول قسري: يستقبل الكاثود (−) ${(nE * 1000).toFixed(1)} mmol من الإلكترونات ويترسب ${mCu.toFixed(2)} g من النحاس.`,
        },
        graph: {
          title: {
            fr: 'Masse de cuivre déposée m(Cu) en fonction de Δt',
            ar: 'تطور كتلة النحاس المترسبة m(Cu) بدلالة الزمن Δt',
          },
          xLabel: 'Δt (min)',
          yLabel: 'm(Cu) (g)',
          xMin: 0,
          xMax: 60,
          yMin: 0,
          yMax,
          series: [{ label: 'm(Cu)', color: '#34d399', data }],
          markers: [
            { x: p.minutes, label: `${p.minutes} min`, color: '#fbbf24' },
            { y: mCu, label: `${mCu.toFixed(2)} g`, color: '#38bdf8' },
          ],
        },
      };
    },
  },
];
