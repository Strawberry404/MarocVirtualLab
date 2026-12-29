import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// PHYSICAL CONSTANTS & LOOKUP TABLES
// ============================================================================

const THERMAL_MATERIALS = [
  {
    nameFr: 'Cuivre',
    nameAr: 'النحاس',
    k: 400, // W/(m·K)
    alpha: 1.11e-4, // m²/s
    isConductor: true,
  },
  {
    nameFr: 'Aluminium',
    nameAr: 'الألمنيوم',
    k: 237,
    alpha: 9.7e-5,
    isConductor: true,
  },
  {
    nameFr: 'Verre',
    nameAr: 'الزجاج',
    k: 1.0,
    alpha: 4.5e-7,
    isConductor: false,
  },
  {
    nameFr: 'Bois',
    nameAr: 'الخشب',
    k: 0.15,
    alpha: 1.0e-7,
    isConductor: false,
  },
] as const;

const APPLIANCES = [
  { nameFr: 'Lampe LED (10 W)', nameAr: 'مصباح LED (10 W)', powerW: 10 },
  { nameFr: 'Téléviseur (100 W)', nameAr: 'تلفاز (100 W)', powerW: 100 },
  { nameFr: 'Fer à repasser (1500 W)', nameAr: 'مكواة (1500 W)', powerW: 1500 },
  { nameFr: 'Chauffe-eau (2000 W)', nameAr: 'سخان ماء (2000 W)', powerW: 2000 },
] as const;

const ONEE_TARIFF_MAD_PER_KWH = 1.1;

/** 1D steady-state fin temperature profile along a rod of length L (m) */
function computeRodTempAtX(
  x: number,
  L: number,
  k: number,
  tSource: number,
  tAmb = 20
): number {
  const hConv = 12; // W/(m²·K) natural air convection
  const diameter = 0.012; // 1.2 cm rod diameter
  const m = Math.sqrt((4 * hConv) / (k * diameter));
  const mL = m * L;
  let ratio: number;
  if (mL > 20) {
    ratio = Math.exp(-m * x);
  } else {
    ratio = Math.cosh(m * (L - x)) / Math.cosh(mL);
  }
  return tAmb + (tSource - tAmb) * ratio;
}

export const WAVE4_PRIMAIRE_LABS: LabDefinition[] = [
  // ============================================================================
  // 1. THERMAL-CONDUCTION — 4AP : Conduction thermique (conducteurs & isolants)
  // ============================================================================
  {
    id: 'thermal-conduction',
    curriculumId: '4ap-ev-energie-conduction-thermique',
    batch: 5,
    cycle: 'Primaire',
    levels: ['4AP'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Conduction thermique : conducteurs et isolants',
      ar: 'التوصيل الحراري: الموصلات والعوازل الحرارية',
    },
    subtitle: {
      fr: 'Propagation de la chaleur le long d’une tige (loi de Fourier) et fonte de la cire',
      ar: 'انتشار الحرارة عبر قضيب (قانون فورييه) وذوبان قطرات الشمع',
    },
    hypothesis: {
      fr: 'La chaleur se propage du bloc chaud vers le bout froid d’une tige, mais beaucoup plus rapidement dans les métaux (cuivre, aluminium) que dans le verre ou le bois.',
      ar: 'تنتشر الحرارة من المصدر الساخن نحو الطرف البارد للقضيب، لكن بسرعة أكبر بكثير في الفلزات (النحاس والألمنيوم) مقارنة بالزجاج أو الخشب.',
    },
    equations: [
      'Φ = −k · S · (dT / dx)   (loi de Fourier)',
      'T(x) = T_amb + (T_source − T_amb) · cosh[m(L − x)] / cosh(mL)',
      'm = √(4 · h / (k · d))   (atténuation thermique)',
      'T_cire = 52 °C   (seuil de fonte des plots de cire)',
    ],
    assumptions: {
      fr: 'Tige cylindrique de longueur L = 40 cm et diamètre d = 1,2 cm dans l’air à T_amb = 20 °C (h = 12 W/(m²·K)). Quatre plots de cire (T_fusion = 52 °C) sont fixés à x = 8, 16, 24 et 32 cm.',
      ar: 'قضيب أسطواني طوله L = 40 cm وقطره d = 1,2 cm في هواء بدرجة T_amb = 20 °C. أربع قطرات شمع (تنصهر عند 52 °C) مثبتة عند 8 و16 و24 و32 cm.',
    },
    params: [
      {
        key: 'material',
        label: { fr: 'Matériau de la tige', ar: 'مادة القضيب' },
        symbol: 'Mat',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Cuivre (k = 400)', ar: 'النحاس (k = 400)' } },
          { value: 1, label: { fr: 'Aluminium (k = 237)', ar: 'الألمنيوم (k = 237)' } },
          { value: 2, label: { fr: 'Verre (k = 1,0)', ar: 'الزجاج (k = 1,0)' } },
          { value: 3, label: { fr: 'Bois (k = 0,15)', ar: 'الخشب (k = 0,15)' } },
        ],
      },
      {
        key: 'tempSource',
        label: { fr: 'Température de la source T₀', ar: 'درجة حرارة المصدر T₀' },
        symbol: 'T₀',
        unit: '°C',
        min: 40,
        max: 100,
        step: 5,
        defaultValue: 85,
      },
    ],
    scenarios: [
      {
        id: 'tc-copper-hot',
        label: { fr: 'Tige en cuivre à 90 °C', ar: 'قضيب نحاسي عند 90 °C' },
        description: {
          fr: 'Le cuivre conduit très vite la chaleur : les 4 plots de cire fondent successivement.',
          ar: 'يوصل النحاس الحرارة بسرعة كبيرة فتذوب قطرات الشمع الأربع الواحدة تلو الأخرى.',
        },
        params: { material: 0, tempSource: 90 },
      },
      {
        id: 'tc-aluminum-hot',
        label: { fr: 'Tige en aluminium à 85 °C', ar: 'قضيب ألمنيوم عند 85 °C' },
        description: {
          fr: 'L’aluminium est un bon conducteur, légèrement moins rapide que le cuivre.',
          ar: 'الألمنيوم موصل حراري جيد لكنه أبطأ قليلاً من النحاس.',
        },
        params: { material: 1, tempSource: 85 },
      },
      {
        id: 'tc-wood-insulator',
        label: { fr: 'Tige en bois (isolant) à 95 °C', ar: 'قضيب خشبي (عازل) عند 95 °C' },
        description: {
          fr: 'Le bois bloque la chaleur : le bout reste froid et aucun plot de cire ne fond.',
          ar: 'يمنع الخشب انتشار الحرارة فيبقى الطرف بارداً ولا تذوب أي قطرة شمع.',
        },
        params: { material: 3, tempSource: 95 },
      },
    ],
    compute: (params) => {
      const matIdx = Math.max(
        0,
        Math.min(3, Math.round(Number.isFinite(params.material) ? params.material : 0))
      );
      const tSource = Math.max(
        40,
        Math.min(100, Number.isFinite(params.tempSource) ? params.tempSource : 85)
      );
      const mat = THERMAL_MATERIALS[matIdx];
      const L = 0.4; // m
      const tAmb = 20; // °C
      const tMelt = 52; // °C

      const waxPositionsM = [0.08, 0.16, 0.24, 0.32];
      let meltedCount = 0;
      let firstMeltTime: number | null = null;

      for (const x of waxPositionsM) {
        const tLocal = computeRodTempAtX(x, L, mat.k, tSource, tAmb);
        if (tLocal >= tMelt) {
          meltedCount += 1;
          if (firstMeltTime === null) {
            const frac = (tMelt - tAmb) / Math.max(0.5, tLocal - tAmb);
            firstMeltTime = ((x * x) / (2 * mat.alpha)) * frac * 0.45;
          }
        }
      }

      const tEnd = computeRodTempAtX(L, L, mat.k, tSource, tAmb);

      const profilePts = Array.from({ length: 41 }, (_, i) => {
        const xCm = i; // 0 .. 40 cm
        const xM = xCm / 100;
        const temp = computeRodTempAtX(xM, L, mat.k, tSource, tAmb);
        return { x: xCm, y: Number(temp.toFixed(1)) };
      });

      const markers: GraphMarker[] = [
        { y: tMelt, label: 'Fonte cire (52 °C)', color: '#f59e0b' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Conductivité thermique', ar: 'الموصلية الحرارية' },
            symbol: 'k',
            value: mat.k >= 10 ? mat.k.toFixed(0) : mat.k.toFixed(2),
            unit: 'W/(m·K)',
            accent: mat.isConductor ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Température au bout (40 cm)', ar: 'حرارة الطرف (40 cm)' },
            symbol: 'T(L)',
            value: tEnd.toFixed(1),
            unit: '°C',
            accent: tEnd >= 45 ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Plots de cire fondus', ar: 'قطرات الشمع الذائبة' },
            symbol: 'N_cire',
            value: `${meltedCount} / 4`,
            unit: '',
            accent: meltedCount > 0 ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Temps 1er plot fondu', ar: 'زمن ذوبان أول قطرة' },
            symbol: 't₁',
            value: firstMeltTime !== null ? firstMeltTime.toFixed(1) : '∞',
            unit: firstMeltTime !== null ? 's' : '',
            accent: firstMeltTime !== null ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: `Profil de température T(x) — ${mat.nameFr}`,
            ar: `توزيع الحرارة T(x) — ${mat.nameAr}`,
          },
          xLabel: 'Position x (cm)',
          yLabel: 'Température T (°C)',
          xMin: 0,
          xMax: 40,
          yMin: 15,
          yMax: 105,
          series: [
            {
              label: `T(x) ${mat.nameFr}`,
              color: mat.isConductor ? '#f97316' : '#38bdf8',
              data: profilePts,
            },
          ],
          markers,
        },
        statusNote: mat.isConductor
          ? {
              fr: `${mat.nameFr} : bon conducteur thermique (k = ${mat.k} W/(m·K)). La chaleur progresse rapidement jusqu’à l’extrémité (${tEnd.toFixed(1)} °C).`,
              ar: `${mat.nameAr}: موصل حراري جيد (k = ${mat.k} W/(m·K)). تنتشر الحرارة بسرعة حتى الطرف (${tEnd.toFixed(1)} °C).`,
            }
          : {
              fr: `${mat.nameFr} : isolant thermique (k = ${mat.k} W/(m·K)). La chaleur reste bloquée près de la source et le bout reste froid (${tEnd.toFixed(1)} °C).`,
              ar: `${mat.nameAr}: عازل حراري (k = ${mat.k} W/(m·K)). تبقى الحرارة محصورة قرب المصدر ويبقى الطرف بارداً (${tEnd.toFixed(1)} °C).`,
            },
      };
    },
  },

  // ============================================================================
  // 2. BICYCLE-DYNAMO — 5AP : Alternateur / Dynamo de vélo
  // ============================================================================
  {
    id: 'bicycle-dynamo',
    curriculumId: '5ap-ev-alternateur-production-electricite',
    batch: 5,
    cycle: 'Primaire',
    levels: ['5AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Dynamo de vélo : produire de l’électricité',
      ar: 'منوب الدراجة (الدينامو): إنتاج الكهرباء',
    },
    subtitle: {
      fr: 'Aimant tournant devant une bobine, tension sinusoïdale u(t) et éclat du phare',
      ar: 'مغناطيس يدور أمام وشيعة، توتر متناوب u(t) وإضاءة المصباح',
    },
    hypothesis: {
      fr: 'Un aimant immobile ne produit aucun courant, mais dès que la roue fait tourner l’aimant devant la bobine, une tension alternative apparaît et grandit avec la vitesse et le nombre de spires.',
      ar: 'لا يُنتج المغناطيس الساكن أي تيار، لكن بمجرد دورانه أمام الوشيعة يظهر توتر كهربائي متناوب يزداد كلما زادت سرعة الدراجة أو عدد لفات الوشيعة.',
    },
    equations: [
      'f = v / (2 · π · r_galet)   (fréquence de rotation)',
      'U_max = N · Φ₀ · 2 · π · f   (loi de Faraday)',
      'U_eff = U_max / √2   (tension efficace)',
      'P = U_eff² / R_phare   (puissance lumineuse)',
    ],
    assumptions: {
      fr: 'Galet d’entraînement de rayon r = 2,5 cm en contact avec le pneu, flux magnétique par spire Φ₀ = 0,14 mWb, ampoule de phare de résistance R = 12 Ω (régime nominal ≈ 6 V / 3 W).',
      ar: 'بكرة قطرها 5 cm تلامس عجلة الدراجة، تدفق مغناطيسي Φ₀ = 0,14 mWb لكل لفة، ومصباح دراجة مقاومته R = 12 Ω (نظام عادي ≈ 6 V / 3 W).',
    },
    params: [
      {
        key: 'speed',
        label: { fr: 'Vitesse du vélo v', ar: 'سرعة الدراجة v' },
        symbol: 'v',
        unit: 'km/h',
        min: 0,
        max: 30,
        step: 1,
        defaultValue: 15,
      },
      {
        key: 'coils',
        label: { fr: 'Nombre de spires de la bobine N', ar: 'عدد لفات الوشيعة N' },
        symbol: 'N',
        unit: 'spires',
        min: 100,
        max: 500,
        step: 50,
        defaultValue: 250,
      },
    ],
    scenarios: [
      {
        id: 'dyn-stopped',
        label: { fr: 'Vélo à l’arrêt (0 km/h)', ar: 'دراجة متوقفة (0 km/h)' },
        description: {
          fr: 'L’aimant ne tourne pas : aucune tension induite, le phare reste éteint.',
          ar: 'المغناطيس ساكن: لا يوجد أي توتر كهربائي والمصباح منطفئ.',
        },
        params: { speed: 0, coils: 250 },
      },
      {
        id: 'dyn-cruise',
        label: { fr: 'Allure normale (18 km/h, 300 spires)', ar: 'سرعة عادية (18 km/h، 300 لفة)' },
        description: {
          fr: 'Le phare éclaire bien avec une tension efficace proche de 6 V.',
          ar: 'يضيء مصباح الدراجة جيداً بتوتر فعال قريب من 6 V.',
        },
        params: { speed: 18, coils: 300 },
      },
      {
        id: 'dyn-sprint',
        label: { fr: 'Descente rapide (28 km/h, 450 spires)', ar: 'سرعة كبيرة (28 km/h، 450 لفة)' },
        description: {
          fr: 'La fréquence et l’amplitude U_max augmentent fortement : éclairage très intense.',
          ar: 'يرتفع التردد والوسع U_max بقوة فتصبح إضاءة المصباح شديدة جداً.',
        },
        params: { speed: 28, coils: 450 },
      },
    ],
    compute: (params) => {
      const speedKmh = Math.max(0, Math.min(30, Number.isFinite(params.speed) ? params.speed : 15));
      const coils = Math.max(100, Math.min(500, Number.isFinite(params.coils) ? params.coils : 250));

      const vMs = speedKmh / 3.6;
      const rRoller = 0.025; // m
      const freq = vMs / (2 * Math.PI * rRoller); // Hz
      const omega = 2 * Math.PI * freq; // rad/s
      const phi0 = 1.4e-4; // Wb per turn
      const uMax = coils * phi0 * omega; // V
      const uEff = uMax / Math.SQRT2; // V
      const rBulb = 12; // Ω
      const powerW = (uEff * uEff) / rBulb;

      const tMaxMs = 100; // 0 to 100 ms
      const wavePts = Array.from({ length: 81 }, (_, i) => {
        const tMs = (i / 80) * tMaxMs;
        const tS = tMs / 1000;
        const uVal = uMax * Math.sin(omega * tS);
        return { x: Number(tMs.toFixed(2)), y: Number(uVal.toFixed(2)) };
      });

      const yBound = Math.max(10, Math.ceil((uMax + 2) / 5) * 5);
      const markers: GraphMarker[] =
        uEff > 0.1
          ? [
              { y: Number(uEff.toFixed(2)), label: `U_eff = ${uEff.toFixed(1)} V`, color: '#34d399' },
            ]
          : [];

      return {
        outputs: [
          {
            label: { fr: 'Fréquence du courant', ar: 'تردد التيار' },
            symbol: 'f',
            value: freq.toFixed(1),
            unit: 'Hz',
            accent: 'sky',
          },
          {
            label: { fr: 'Tension maximale', ar: 'التوتر الأقصى' },
            symbol: 'U_max',
            value: uMax.toFixed(1),
            unit: 'V',
            accent: 'amber',
          },
          {
            label: { fr: 'Tension efficace', ar: 'التوتر الفعال' },
            symbol: 'U_eff',
            value: uEff.toFixed(1),
            unit: 'V',
            accent: uEff > 12 ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Puissance du phare', ar: 'قدرة المصباح' },
            symbol: 'P',
            value: powerW.toFixed(2),
            unit: 'W',
            accent: powerW >= 2.5 ? 'amber' : 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Tension alternative produite u(t)',
            ar: 'التوتر المتناوب المنتج u(t)',
          },
          xLabel: 'Temps t (ms)',
          yLabel: 'Tension u (V)',
          xMin: 0,
          xMax: tMaxMs,
          yMin: -yBound,
          yMax: yBound,
          series: [
            {
              label: 'u(t) (V)',
              color: '#38bdf8',
              data: wavePts,
            },
          ],
          markers,
        },
        statusNote:
          speedKmh === 0
            ? {
                fr: 'Aimant immobile : f = 0 Hz, U = 0 V. Il faut pédaler pour transformer l’énergie mécanique en énergie électrique.',
                ar: 'المغناطيس ساكن: f = 0 Hz و U = 0 V. يجب تحريك العجلة لتحويل الطاقة الميكانيكية إلى طاقة كهربائية.',
              }
            : uEff > 12
              ? {
                  fr: `Tension élevée (${uEff.toFixed(1)} V) : le phare brille très fort mais risque de griller au-delà de 12 V !`,
                  ar: `توتر مرتفع (${uEff.toFixed(1)} V): يضيء المصباح بقوة شديدة لكنه قد يتلف فوق 12 V!`,
                }
              : {
                  fr: `Énergie mécanique → électrique : à ${speedKmh} km/h avec ${coils} spires, U_eff = ${uEff.toFixed(1)} V et le phare développe ${powerW.toFixed(2)} W.`,
                  ar: `تحويل الطاقة الميكانيكية إلى كهربائية: عند ${speedKmh} km/h و${coils} لفة، نحصل على U_eff = ${uEff.toFixed(1)} V وقدرة ${powerW.toFixed(2)} W.`,
                },
      };
    },
  },

  // ============================================================================
  // 3. DISSOLUTION-FACTORS — 5AP : La dissolution et ses facteurs
  // ============================================================================
  {
    id: 'dissolution-factors',
    curriculumId: '5ap-ev-dissolution-facteurs',
    batch: 5,
    cycle: 'Primaire',
    levels: ['5AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'La dissolution dans l’eau et ses facteurs',
      ar: 'الذوبان في الماء والعوامل المؤثرة فيه',
    },
    subtitle: {
      fr: 'Température, agitation, taille des grains et conservation de la masse totale',
      ar: 'درجة الحرارة، التحريك، تفتيت المذاب وانحفاظ الكتلة الكلية',
    },
    hypothesis: {
      fr: 'Chauffer l’eau, agiter la solution et réduire le sucre en poudre fine accélèrent fortement la dissolution, tandis que la masse totale (eau + sucre) reste rigoureusement constante.',
      ar: 'تسخين الماء وتحريك الخليط وسحق السكر إلى مسحوق ناعم تُسرّع الذوبان بشكل كبير، بينما تبقى الكتلة الكلية (الماء + السكر) ثابتة تماماً.',
    },
    equations: [
      'm_solution = m_eau + m_sucre = 100 g + 20 g = 120 g   (conservation)',
      't_diss = t₀ / [f_T · f_agit · f_grain]   (temps de dissolution)',
      'f_T = 1 + 0,035 · (T − 20)   (effet thermique)',
      'm(t) = m₀ · [1 − (1 − t / t_diss)²]   (pour t ≤ t_diss)',
    ],
    assumptions: {
      fr: 'Bécher contenant 100 mL d’eau pure (100 g) et m₀ = 20 g de sucre (en dessous du seuil de saturation). Modèle cinétique de dissolution à surface décroissante.',
      ar: 'كأس به 100 mL من الماء الخالص (100 g) و m₀ = 20 g من السكر (أقل من حد الإشباع). نموذج حركي لتناقص حجم حبيبات المذاب.',
    },
    params: [
      {
        key: 'temp',
        label: { fr: 'Température de l’eau T', ar: 'درجة حرارة الماء T' },
        symbol: 'T',
        unit: '°C',
        min: 10,
        max: 80,
        step: 5,
        defaultValue: 25,
      },
      {
        key: 'stirring',
        label: { fr: 'Agitation', ar: 'التحريك' },
        symbol: 'Agit',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Repos (sans agitation)', ar: 'سكون (بدون تحريك)' } },
          { value: 1, label: { fr: 'Agitation active', ar: 'تحريك مستمر' } },
        ],
      },
      {
        key: 'grain',
        label: { fr: 'Forme du sucre (soluté)', ar: 'شكل السكر (المذاب)' },
        symbol: 'Grain',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Morceau entier', ar: 'قطعة سكر كبيرة' } },
          { value: 1, label: { fr: 'Poudre fine', ar: 'مسحوق ناعم' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'diss-slow-cold',
        label: { fr: 'Eau froide au repos (morceau)', ar: 'ماء بارد بدون تحريك (قطعة)' },
        description: {
          fr: 'Dans l’eau froide sans agitation, un morceau de sucre met plus de 2 minutes à se dissoudre.',
          ar: 'في الماء البارد بدون تحريك تستغرق قطعة السكر أكثر من دقيقتين لتذوب.',
        },
        params: { temp: 15, stirring: 0, grain: 0 },
      },
      {
        id: 'diss-warm-stir',
        label: { fr: 'Eau tiède avec agitation (morceau)', ar: 'ماء دافئ مع التحريك (قطعة)' },
        description: {
          fr: 'L’agitation et la chaleur divisent le temps de dissolution par plus de 4.',
          ar: 'التحريك والدفء يُقلصان زمن الذوبان بأكثر من 4 مرات.',
        },
        params: { temp: 45, stirring: 1, grain: 0 },
      },
      {
        id: 'diss-express',
        label: { fr: 'Dissolution express (chaud + poudre + agitation)', ar: 'ذوبان سريع (ساخن + مسحوق + تحريك)' },
        description: {
          fr: 'En combinant les trois facteurs, les 20 g de sucre disparaissent en quelques secondes !',
          ar: 'عند الجمع بين العوامل الثلاثة يذوب 20 g من السكر في ثوانٍ معدودة!',
        },
        params: { temp: 70, stirring: 1, grain: 1 },
      },
    ],
    compute: (params, simTime) => {
      const temp = Math.max(10, Math.min(80, Number.isFinite(params.temp) ? params.temp : 25));
      const stirring = Math.round(Number.isFinite(params.stirring) ? params.stirring : 0) === 1 ? 1 : 0;
      const grain = Math.round(Number.isFinite(params.grain) ? params.grain : 0) === 1 ? 1 : 0;

      const mSolute = 20; // g
      const mWater = 100; // g
      const mTotal = mWater + mSolute; // 120 g conserved

      const tBase = 120; // s at 20 °C, still, lump
      const fTemp = Math.max(0.65, 1 + 0.035 * (temp - 20));
      const fStir = stirring === 1 ? 2.5 : 1.0;
      const fGrain = grain === 1 ? 2.8 : 1.0;
      const tDiss = tBase / (fTemp * fStir * fGrain);

      // Cycle elapsed time visually across [0, tDiss * 1.15] so live percentage advances smoothly
      const cycleT = simTime % (Math.max(8, tDiss) * 1.25);
      const ratio = Math.min(1, cycleT / Math.max(0.5, tDiss));
      const dissolvedNow = mSolute * (1 - Math.pow(1 - ratio, 2));
      const dissolvedPct = (dissolvedNow / mSolute) * 100;

      const tMaxGraph = 180;
      const curvePts = Array.from({ length: 61 }, (_, i) => {
        const t = (i / 60) * tMaxGraph;
        const u = Math.min(1, t / tDiss);
        const m = mSolute * (1 - Math.pow(1 - u, 2));
        return { x: Number(t.toFixed(1)), y: Number(m.toFixed(2)) };
      });

      const markers: GraphMarker[] = [
        { x: Number(Math.min(tMaxGraph, tDiss).toFixed(1)), label: `t_diss = ${tDiss.toFixed(1)} s`, color: '#34d399' },
        { y: mSolute, label: '20 g dissous', color: '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Temps de dissolution', ar: 'زمن الذوبان الكلي' },
            symbol: 't_diss',
            value: tDiss.toFixed(1),
            unit: 's',
            accent: tDiss <= 15 ? 'emerald' : tDiss <= 45 ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Fraction dissoute (direct)', ar: 'نسبة الذوبان الآنية' },
            symbol: '%',
            value: dissolvedPct.toFixed(0),
            unit: '%',
            accent: 'sky',
          },
          {
            label: { fr: 'Vitesse moyenne', ar: 'السرعة المتوسطة للذوبان' },
            symbol: 'v_m',
            value: (mSolute / tDiss).toFixed(2),
            unit: 'g/s',
            accent: 'amber',
          },
          {
            label: { fr: 'Masse totale conservée', ar: 'الكتلة الكلية المحفوظة' },
            symbol: 'm_tot',
            value: mTotal.toFixed(1),
            unit: 'g',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Masse de sucre dissoute m(t)',
            ar: 'كتلة السكر المذابة m(t)',
          },
          xLabel: 'Temps t (s)',
          yLabel: 'Masse dissoute m (g)',
          xMin: 0,
          xMax: tMaxGraph,
          yMin: 0,
          yMax: 24,
          series: [
            {
              label: 'm(t) (g)',
              color: '#34d399',
              data: curvePts,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `Dissolution complète en ${tDiss.toFixed(1)} s (${grain === 1 ? 'poudre fine' : 'morceau'}, ${stirring === 1 ? 'avec agitation' : 'au repos'}, ${temp} °C). La masse totale reste toujours 120,0 g.`,
          ar: `ذوبان كامل خلال ${tDiss.toFixed(1)} s (${grain === 1 ? 'مسحوق ناعم' : 'قطعة'}، ${stirring === 1 ? 'مع التحريك' : 'بدون تحريك'}، ${temp} °C). تبقى الكتلة الكلية دائماً 120,0 g.`,
        },
      };
    },
  },

  // ============================================================================
  // 4. HOME-ELECTRICITY-METER — 6AP : Consommation électrique (compteur ONEE)
  // ============================================================================
  {
    id: 'home-electricity-meter',
    curriculumId: '6ap-ev-consommation-electricite',
    batch: 5,
    cycle: 'Primaire',
    levels: ['6AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Compteur électrique domestique et facture ONEE',
      ar: 'العداد الكهربائي المنزلي وفاتورة الاستهلاك',
    },
    subtitle: {
      fr: 'Puissance P, énergie E = P × t en kWh et gestes de rationalisation à la maison',
      ar: 'القدرة P، الطاقة E = P × t بالكيلوواط-ساعة وترشيد الاستهلاك',
    },
    hypothesis: {
      fr: 'L’énergie électrique consommée dépend à la fois de la puissance de l’appareil et de sa durée d’utilisation : les appareils chauffants consomment beaucoup plus que l’éclairage LED.',
      ar: 'تعتمد الطاقة الكهربائية المستهلكة على قدرة الجهاز ومدة تشغيله معاً: فالأجهزة الحرارية تستهلك طاقة أكبر بكثير من مصابيح LED.',
    },
    equations: [
      'E_jour (kWh) = P (kW) × t (h/jour)',
      'E_mois (kWh) = 30 × E_jour',
      'E (J) = P (W) × t (s)   (1 kWh = 3,6 MJ)',
      'Coût ≈ E_mois × 1,10 MAD/kWh   (tarif domestique indicatif)',
    ],
    assumptions: {
      fr: 'Réseau domestique marocain 220 V / 50 Hz. Tarif indicatif moyen ONEE fixé à 1,10 MAD/kWh sur un mois de 30 jours. Comparaison automatique avec une lampe LED 10 W.',
      ar: 'شبكة كهربائية منزلية 220 V / 50 Hz. تعريفة تقديرية متوسطة 1,10 درهم/kWh خلال شهر (30 يوماً) مع مقارنة تلقائية بمصباح LED 10 W.',
    },
    params: [
      {
        key: 'appliance',
        label: { fr: 'Appareil électrique', ar: 'الجهاز الكهربائي' },
        symbol: 'App',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Lampe LED (10 W)', ar: 'مصباح LED (10 W)' } },
          { value: 1, label: { fr: 'Téléviseur (100 W)', ar: 'تلفاز (100 W)' } },
          { value: 2, label: { fr: 'Fer à repasser (1500 W)', ar: 'مكواة (1500 W)' } },
          { value: 3, label: { fr: 'Chauffe-eau (2000 W)', ar: 'سخان ماء (2000 W)' } },
        ],
      },
      {
        key: 'hours',
        label: { fr: 'Durée d’utilisation par jour', ar: 'مدة التشغيل اليومية' },
        symbol: 't',
        unit: 'h/jour',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 3,
      },
    ],
    scenarios: [
      {
        id: 'hem-led-eco',
        label: { fr: 'Éclairage LED économique (10 W, 5 h/j)', ar: 'إضاءة LED اقتصادية (10 W، 5 ساعات)' },
        description: {
          fr: 'Une lampe LED allumée 5 h par jour ne consomme que 1,5 kWh sur tout le mois !',
          ar: 'مصباح LED يعمل 5 ساعات يومياً لا يستهلك سوى 1,5 kWh خلال شهر كامل!',
        },
        params: { appliance: 0, hours: 5 },
      },
      {
        id: 'hem-tv-evening',
        label: { fr: 'Téléviseur le soir (100 W, 4 h/j)', ar: 'تلفاز في المساء (100 W، 4 ساعات)' },
        description: {
          fr: 'Consommation modérée de 12 kWh par mois (environ 13,2 MAD).',
          ar: 'استهلاك معتدل يبلغ 12 kWh شهرياً (حوالي 13,2 درهم).',
        },
        params: { appliance: 1, hours: 4 },
      },
      {
        id: 'hem-heater-high',
        label: { fr: 'Chauffe-eau intensif (2000 W, 6 h/j)', ar: 'سخان ماء مكثف (2000 W، 6 ساعات)' },
        description: {
          fr: 'Forte consommation : 360 kWh par mois, soit près de 396 MAD à lui seul !',
          ar: 'استهلاك مرتفع جداً: 360 kWh شهرياً أي نحو 396 درهماً لجهاز واحد!',
        },
        params: { appliance: 3, hours: 6 },
      },
    ],
    compute: (params) => {
      const appIdx = Math.max(
        0,
        Math.min(3, Math.round(Number.isFinite(params.appliance) ? params.appliance : 1))
      );
      const hours = Math.max(1, Math.min(10, Number.isFinite(params.hours) ? params.hours : 3));
      const app = APPLIANCES[appIdx];

      const powerKw = app.powerW / 1000;
      const eDay = powerKw * hours; // kWh/day
      const eMonth = eDay * 30; // kWh/month
      const costMonth = eMonth * ONEE_TARIFF_MAD_PER_KWH; // MAD

      const ledMonth = (10 / 1000) * hours * 30;

      const appPts = Array.from({ length: 31 }, (_, day) => ({
        x: day,
        y: Number((eDay * day).toFixed(2)),
      }));
      const ledPts = Array.from({ length: 31 }, (_, day) => ({
        x: day,
        y: Number(((10 / 1000) * hours * day).toFixed(2)),
      }));

      const yMax = Math.max(5, Math.ceil(eMonth * 1.15));

      return {
        outputs: [
          {
            label: { fr: 'Puissance électrique', ar: 'القدرة الكهربائية' },
            symbol: 'P',
            value: app.powerW.toFixed(0),
            unit: 'W',
            accent: app.powerW >= 1000 ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Énergie journalière', ar: 'الطاقة اليومية' },
            symbol: 'E_j',
            value: eDay < 1 ? eDay.toFixed(2) : eDay.toFixed(1),
            unit: 'kWh',
            accent: 'amber',
          },
          {
            label: { fr: 'Énergie mensuelle (30 j)', ar: 'الطاقة الشهرية (30 يوماً)' },
            symbol: 'E_mois',
            value: eMonth < 10 ? eMonth.toFixed(2) : eMonth.toFixed(1),
            unit: 'kWh',
            accent: eMonth > 120 ? 'rose' : eMonth > 30 ? 'amber' : 'emerald',
          },
          {
            label: { fr: 'Coût mensuel ONEE', ar: 'التكلفة الشهرية التقديرية' },
            symbol: 'Coût',
            value: costMonth.toFixed(1),
            unit: 'MAD',
            accent: costMonth > 130 ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: `Énergie cumulée sur 30 jours — ${app.nameFr}`,
            ar: `الطاقة التراكمية خلال 30 يوماً — ${app.nameAr}`,
          },
          xLabel: 'Durée (jours)',
          yLabel: 'Énergie cumulée E (kWh)',
          xMin: 0,
          xMax: 30,
          yMin: 0,
          yMax,
          series: [
            {
              label: app.nameFr,
              color: app.powerW >= 1000 ? '#f43f5e' : '#38bdf8',
              data: appPts,
            },
            ...(appIdx !== 0
              ? [
                  {
                    label: `Réf. LED 10 W (${ledMonth.toFixed(1)} kWh)`,
                    color: '#34d399',
                    data: ledPts,
                    dashed: true,
                  },
                ]
              : []),
          ],
          markers: [
            { y: Number(eMonth.toFixed(1)), label: `${eMonth.toFixed(1)} kWh`, color: '#fbbf24' },
          ],
        },
        statusNote:
          eMonth <= 30
            ? {
                fr: `Consommation très économe (${eMonth.toFixed(1)} kWh/mois ≈ ${costMonth.toFixed(1)} MAD). Le disque du compteur tourne lentement.`,
                ar: `استهلاك اقتصادي جداً (${eMonth.toFixed(1)} kWh/شهر ≈ ${costMonth.toFixed(1)} درهم). يدور قرص العداد ببطء.`,
              }
            : {
                fr: `Appareil énergivore (${app.powerW} W × ${hours} h/j = ${eMonth.toFixed(1)} kWh/mois ≈ ${costMonth.toFixed(1)} MAD). Réduire la durée d’usage fait baisser la facture !`,
                ar: `جهاز مستهلك للطاقة (${app.powerW} W × ${hours} ساعات = ${eMonth.toFixed(1)} kWh/شهر ≈ ${costMonth.toFixed(1)} درهم). تقليص مدة التشغيل يخفض الفاتورة!`,
              },
      };
    },
  },
];
