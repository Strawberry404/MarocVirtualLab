import { LabDefinition } from '../types/lab';

// ============================================================================
// HELPER PHYSICS & DATA TABLES — WAVE 7B COLLÈGE (1AC–3AC)
// ============================================================================

/** ISA-aligned atmospheric temperature profile T(z) in °C across 0–120 km */
export function computeAtmosphereTempC(zKm: number): number {
  const z = Math.max(0, Math.min(120, zKm));
  if (z <= 11) {
    // Troposphère: linear lapse rate -6.5 °C/km from +15 °C to -56.5 °C
    return 15 - 6.5 * z;
  }
  if (z <= 20) {
    // Tropopause & lower Stratosphère isothermal zone (-56.5 °C)
    return -56.5;
  }
  if (z <= 50) {
    // Stratosphère: ozone UV absorption warms air from -56.5 °C to 0 °C
    return -56.5 + (56.5 / 30) * (z - 20);
  }
  if (z <= 85) {
    // Mésosphère: cools rapidly from 0 °C down to -86 °C
    return -(86 / 35) * (z - 50);
  }
  // Thermosphère: solar extreme UV warms tenuous air from -86 °C to +120 °C at 120 km
  return -86 + (206 / 35) * (z - 85);
}

export function getAtmosphereLayerInfo(zKm: number): {
  index: number;
  nameFr: string;
  nameAr: string;
  range: string;
  accent: 'sky' | 'emerald' | 'amber' | 'rose';
  noteFr: string;
  noteAr: string;
} {
  if (zKm < 15) {
    return {
      index: 0,
      nameFr: 'Troposphère',
      nameAr: 'التروبوسفير',
      range: '0 – 15 km',
      accent: 'sky',
      noteFr:
        'Couche la plus proche du sol (≈ 80 % de la masse d’air) : siège des nuages, de la pluie et des vents. T diminue avec l’altitude.',
      noteAr:
        'الطبقة الأقرب إلى سطح الأرض (نحو 80% من كتلة الهواء): تحدث فيها السحب والأمطار والرياح وتنخفض فيها الحرارة مع الارتفاع.',
    };
  }
  if (zKm < 50) {
    const inOzone = zKm >= 20 && zKm <= 35;
    return {
      index: 1,
      nameFr: inOzone ? 'Stratosphère (Couche d’ozone O₃)' : 'Stratosphère',
      nameAr: inOzone ? 'الستراتوسفير (طبقة الأوزون O₃)' : 'الستراتوسفير',
      range: '15 – 50 km',
      accent: 'emerald',
      noteFr: inOzone
        ? 'Au cœur de la couche d’ozone (O₃) : l’absorption des rayons UV solaires réchauffe l’air et protège la vie sur Terre.'
        : 'Couche stable contenant la couche d’ozone (O₃) ; la température augmente progressivement avec l’altitude.',
      noteAr: inOzone
        ? 'في قلب طبقة الأوزون (O₃): امتصاص الأشعة فوق البنفسجية يسخن الهواء ويحمي الكائنات الحية على الأرض.'
        : 'طبقة مستقرة تحتوي على غاز الأوزون (O₃) وترتفع فيها درجة الحرارة تدريجياً مع الارتفاع.',
    };
  }
  if (zKm < 85) {
    return {
      index: 2,
      nameFr: 'Mésosphère',
      nameAr: 'الميزوسفير',
      range: '50 – 85 km',
      accent: 'amber',
      noteFr:
        'Couche la plus froide de l’atmosphère (jusqu’à −86 °C) : la plupart des météorites s’y consument en étoiles filantes.',
      noteAr:
        'أبرد طبقة في الغلاف الجوي (حتى −86 °C): تحترق فيها أغلب النيازك مكونة الشهب.',
    };
  }
  return {
    index: 3,
    nameFr: 'Thermosphère',
    nameAr: 'التيرموسفير',
    range: '> 85 km',
    accent: 'rose',
    noteFr:
      'Air extrêmement raréfié (P < 0,05 hPa) chauffé par le rayonnement solaire ; siège des aurores polaires et des satellites.',
    noteAr:
      'هواء شديد التخلخل (P < 0,05 hPa) تسخنه الإشعاعات الشمسية؛ تحدث فيه الشفق القطبي وتدور الأقمار الاصطناعية.',
  };
}

export interface MaterialSpec {
  id: number;
  nameFr: string;
  nameAr: string;
  shortLabel: string;
  familyFr: 'Métal' | 'Plastique' | 'Verre';
  familyAr: string;
  density: number; // g/cm³
  magnetic: boolean;
  conductor: boolean;
  floatsFreshWater: boolean;
  greenFlame: boolean;
  flameFr: string;
  flameAr: string;
  colorFr: string;
  colorAr: string;
}

export const MATERIALS_3AC: MaterialSpec[] = [
  {
    id: 0,
    nameFr: 'Fer (Fe)',
    nameAr: 'الحديد (Fe)',
    shortLabel: 'Fe',
    familyFr: 'Métal',
    familyAr: 'فلز',
    density: 7.9,
    magnetic: true,
    conductor: true,
    floatsFreshWater: false,
    greenFlame: false,
    flameFr: 'Pas de coloration (métal)',
    flameAr: 'لا يتغير لون اللهب (فلز)',
    colorFr: 'Gris métallique',
    colorAr: 'رمادي فلزي',
  },
  {
    id: 1,
    nameFr: 'Cuivre (Cu)',
    nameAr: 'النحاس (Cu)',
    shortLabel: 'Cu',
    familyFr: 'Métal',
    familyAr: 'فلز',
    density: 8.9,
    magnetic: false,
    conductor: true,
    floatsFreshWater: false,
    greenFlame: false,
    flameFr: 'Rouge-brique, incombustible',
    flameAr: 'أحمر آجوري غير قابل للاحتراق',
    colorFr: 'Rouge-brique brillant',
    colorAr: 'أحمر آجوري لامع',
  },
  {
    id: 2,
    nameFr: 'Aluminium (Al)',
    nameAr: 'الألومنيوم (Al)',
    shortLabel: 'Al',
    familyFr: 'Métal',
    familyAr: 'فلز',
    density: 2.7,
    magnetic: false,
    conductor: true,
    floatsFreshWater: false,
    greenFlame: false,
    flameFr: 'Métal léger, incombustible',
    flameAr: 'فلز خفيف غير قابل للاحتراق',
    colorFr: 'Gris argenté léger',
    colorAr: 'رمادي فضي خفيف',
  },
  {
    id: 3,
    nameFr: 'PVC (Polychlorure de vinyle)',
    nameAr: 'متعدد كلورور الفينيل (PVC)',
    shortLabel: 'PVC',
    familyFr: 'Plastique',
    familyAr: 'بلاستيك (مادة عضوية)',
    density: 1.38,
    magnetic: false,
    conductor: false,
    floatsFreshWater: false,
    greenFlame: true,
    flameFr: 'Flamme VERTE caractéristique !',
    flameAr: 'لهب أخضر مميز (وجود الكلور)!',
    colorFr: 'Gris / blanc rigide',
    colorAr: 'رمادي أو أبيض صلب',
  },
  {
    id: 4,
    nameFr: 'Polyéthylène (PE)',
    nameAr: 'متعدد الإيثيلين (PE)',
    shortLabel: 'PE',
    familyFr: 'Plastique',
    familyAr: 'بلاستيك (مادة عضوية)',
    density: 0.94,
    magnetic: false,
    conductor: false,
    floatsFreshWater: true,
    greenFlame: false,
    flameFr: 'Flamme jaune-bleue (sans vert)',
    flameAr: 'لهب أصفر وأزرق (بدون لون أخضر)',
    colorFr: 'Blanc translucide souple',
    colorAr: 'أبيض نصف شفاف مرن',
  },
  {
    id: 5,
    nameFr: 'Verre',
    nameAr: 'الزجاج',
    shortLabel: 'Verre',
    familyFr: 'Verre',
    familyAr: 'زجاج',
    density: 2.5,
    magnetic: false,
    conductor: false,
    floatsFreshWater: false,
    greenFlame: false,
    flameFr: 'Incombustible (ne brûle pas)',
    flameAr: 'غير قابل للاحتراق',
    colorFr: 'Transparent et fragile',
    colorAr: 'شفاف وهش',
  },
];

// ============================================================================
// WAVE 7B — 4 OFFICIAL MOROCCAN COLLÈGE 3D LABS (1AC–3AC)
// ============================================================================

export const WAVE7_B_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. ATMOSPHERE LAYERS 3D (2AC — S1 — Chimie)
  // ==========================================================================
  {
    id: 'atmosphere-layers-3d',
    curriculumId: '2ac-chim-air-autour-nous',
    batch: 4,
    cycle: 'Collège',
    levels: ['2AC'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Les couches de l’atmosphère et profil thermique',
      ar: 'طبقات الغلاف الجوي وتغير الحرارة والضغط مع الارتفاع',
    },
    subtitle: {
      fr: 'Troposphère, Stratosphère (couche d’ozone O₃), Mésosphère et Thermosphère (0 à 120 km)',
      ar: 'التروبوسفير، الستراتوسفير (طبقة الأوزون O₃)، الميزوسفير والتيرموسفير (0 إلى 120 km)',
    },
    hypothesis: {
      fr: 'L’atmosphère terrestre est structurée en quatre couches successives caractérisées par l’évolution de la température T(z) et la décroissance exponentielle de la pression atmosphérique P(z).',
      ar: 'يتكون الغلاف الجوي للأرض من أربع طبقات متتالية تتميز بتغير درجة الحرارة T(z) وتناقص الضغط الجوي P(z) بشكل أسي مع الارتفاع.',
    },
    equations: [
      'P(z) = 1013 \\cdot e^{-z / 8.5}\\ \\text{hPa}',
      '\\text{Troposphère } (0\\text{–}15\\ \\text{km}) : T \\searrow \\quad | \\quad \\text{Stratosphère } (15\\text{–}50\\ \\text{km},\\ \\text{O}_3) : T \\nearrow',
      '\\text{Mésosphère } (50\\text{–}85\\ \\text{km}) : T \\searrow \\quad | \\quad \\text{Thermosphère } (> 85\\ \\text{km}) : T \\nearrow',
    ],
    assumptions: {
      fr: 'Modèle d’atmosphère normalisée (ISA) avec pression au niveau de la mer P₀ = 1013 hPa et hauteur d’échelle H = 8,5 km.',
      ar: 'نموذج الغلاف الجوي القياسي (ISA) بضغط عند سطح البحر P₀ = 1013 hPa وارتفاع مميز H = 8,5 km.',
    },
    params: [
      {
        key: 'altitudeKm',
        label: { fr: 'Altitude du ballon-sonde (z)', ar: 'ارتفاع المسبار الجوي (z)' },
        symbol: 'z',
        unit: 'km',
        min: 0,
        max: 120,
        step: 1,
        defaultValue: 10,
      },
    ],
    scenarios: [
      {
        id: 'troposphere-weather',
        label: { fr: 'Troposphère (10 km)', ar: 'التروبوسفير (10 km)' },
        description: {
          fr: 'Altitude de croisière des avions de ligne : froid intense (−50 °C) et pression réduite au tiers.',
          ar: 'ارتفاع تحليق الطائرات: برودة شديدة (−50 °C) وضغط منخفض إلى نحو الثلث.',
        },
        params: { altitudeKm: 10 },
      },
      {
        id: 'ozone-stratosphere',
        label: { fr: 'Couche d’ozone (30 km)', ar: 'طبقة الأوزون (30 km)' },
        description: {
          fr: 'Au cœur de la stratosphère : la couche d’ozone O₃ absorbe les UV et réchauffe l’air.',
          ar: 'في قلب الستراتوسفير: تمتص طبقة الأوزون O₃ الأشعة فوق البنفسجية فترتفع الحرارة.',
        },
        params: { altitudeKm: 30 },
      },
      {
        id: 'mesosphere-cold',
        label: { fr: 'Mésosphère (75 km)', ar: 'الميزوسفير (75 km)' },
        description: {
          fr: 'Zone glaciale où les météorites s’embrasent par frottement avec l’air.',
          ar: 'المنطقة الأكثر برودة حيث تحترق النيازك بفعل الاحتكاك بالهواء.',
        },
        params: { altitudeKm: 75 },
      },
      {
        id: 'thermosphere-aurora',
        label: { fr: 'Thermosphère (105 km)', ar: 'التيرموسفير (105 km)' },
        description: {
          fr: 'Frontière de l’espace (ligne de Kármán) : air quasi vide et aurores polaires.',
          ar: 'حدود الفضاء الخارجي: هواء شبه منعدم وظاهرة الشفق القطبي.',
        },
        params: { altitudeKm: 105 },
      },
    ],
    compute: (params) => {
      const z = Math.max(0, Math.min(120, params.altitudeKm ?? 10));
      const tempC = computeAtmosphereTempC(z);
      const pressureHpa = 1013 * Math.exp(-z / 8.5);
      const layer = getAtmosphereLayerInfo(z);

      const profileData: { x: number; y: number }[] = [];
      for (let alt = 0; alt <= 120; alt += 2) {
        profileData.push({ x: alt, y: computeAtmosphereTempC(alt) });
      }

      const pressureStr =
        pressureHpa >= 10
          ? pressureHpa.toFixed(1)
          : pressureHpa >= 0.1
            ? pressureHpa.toFixed(2)
            : pressureHpa.toExponential(1);

      return {
        outputs: [
          {
            label: { fr: 'Couche atmosphérique', ar: 'الطبقة الجوية' },
            symbol: 'Couche',
            value: layer.nameFr,
            unit: layer.range,
            accent: layer.accent,
          },
          {
            label: { fr: 'Température ISA T(z)', ar: 'درجة الحرارة T(z)' },
            symbol: 'T',
            value: tempC.toFixed(1),
            unit: '°C',
            accent: tempC < -40 ? 'sky' : tempC > 10 ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Pression atmosphérique P(z)', ar: 'الضغط الجوي P(z)' },
            symbol: 'P',
            value: pressureStr,
            unit: 'hPa',
            accent: 'amber',
          },
          {
            label: { fr: 'Fraction de pression P/P₀', ar: 'نسبة الضغط P/P₀' },
            symbol: 'P/P₀',
            value: ((pressureHpa / 1013) * 100).toFixed(2),
            unit: '%',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Profil thermique T(z) à travers les 4 couches',
            ar: 'منحنى تغير درجة الحرارة T(z) عبر الطبقات الأربع',
          },
          xLabel: 'z (km)',
          yLabel: 'T (°C)',
          xMin: 0,
          xMax: 120,
          yMin: -100,
          yMax: 130,
          series: [
            { label: 'T(z) ISA (°C)', color: '#38bdf8', data: profileData },
            {
              label: '0 °C',
              color: '#64748b',
              dashed: true,
              data: [
                { x: 0, y: 0 },
                { x: 120, y: 0 },
              ],
            },
          ],
          markers: [
            { x: 15, label: 'Tropo 15', color: '#38bdf8' },
            { x: 50, label: 'Strato 50', color: '#10b981' },
            { x: 85, label: 'Méso 85', color: '#f59e0b' },
            { x: z, y: tempC, label: `z=${z} km (${tempC.toFixed(0)}°C)`, color: '#f43f5e' },
          ],
        },
        statusNote: {
          fr: `${layer.nameFr} (${layer.range}) — ${layer.noteFr}`,
          ar: `${layer.nameAr} (${layer.range}) — ${layer.noteAr}`,
        },
      };
    },
  },

  // ==========================================================================
  // 2. MATERIALS IDENTIFICATION LAB (3AC — S1 — Chimie)
  // ==========================================================================
  {
    id: 'materials-identification-lab',
    curriculumId: '3ac-chim-exemples-materiaux',
    batch: 4,
    cycle: 'Collège',
    levels: ['3AC'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Identification des matériaux (Métaux, Plastiques, Verre)',
      ar: 'التمييز بين المواد (الفلزات، البلاستيك والزجاج)',
    },
    subtitle: {
      fr: 'Tests officiels 3AC : aimant, conductivité, flottaison dans l’eau douce et test à la flamme (PVC)',
      ar: 'الروائز الرسمية (3AC): المغناطيس، التوصيل الكهربائي، الطفو في الماء العذب ورائز اللهب الأخضر (PVC)',
    },
    hypothesis: {
      fr: 'Chaque famille (métaux, plastiques, verres) et chaque matériau usuel possède des propriétés caractéristiques permettant de l’identifier sans ambiguïté par une série de tests simples.',
      ar: 'تتميز كل عائلة (الفلزات، البلاستيك، الزجاج) وكل مادة اعتيادية بخصائص فيزيائية وكيميائية تمكّن من التعرف عليها بدقة عبر روائز بسيطة.',
    },
    equations: [
      '\\rho = \\frac{m}{V} \\quad (\\text{flotte si } \\rho < \\rho_{\\text{eau}} = 1{,}0\\ \\text{g/cm}^3)',
      '\\text{Fer (Fe)} : \\text{attiré par l\'aimant} \\quad | \\quad \\text{Cuivre (Cu)} : \\text{rouge-brique}',
      '\\text{PE } (0{,}94) < 1{,}0 < \\text{PVC } (1{,}38) \\implies \\text{PVC : flamme verte (chlore Cl)}',
    ],
    assumptions: {
      fr: 'Échantillons purs à 20 °C testés dans de l’eau douce (ρ_eau = 1,00 g/cm³), avec un aimant droit, un testeur de conductivité et un fil de cuivre chauffé (test de Beilstein pour le PVC).',
      ar: 'عينات نقية عند 20 °C تُختبر في ماء عذب (ρ_eau = 1,00 g/cm³) مع مغناطيس، جهاز كشف التوصيل الكهربائي وسلك نحاسي ساخن (رائز اللهب الأخضر لـ PVC).',
    },
    params: [
      {
        key: 'material',
        label: { fr: 'Matériau testé', ar: 'المادة المختبرة' },
        symbol: 'Mat',
        unit: '',
        min: 0,
        max: 5,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Fer (Fe)', ar: 'الحديد (Fe)' } },
          { value: 1, label: { fr: 'Cuivre (Cu)', ar: 'النحاس (Cu)' } },
          { value: 2, label: { fr: 'Aluminium (Al)', ar: 'الألومنيوم (Al)' } },
          { value: 3, label: { fr: 'PVC (Plastique)', ar: 'PVC (بلاستيك)' } },
          { value: 4, label: { fr: 'Polyéthylène (PE)', ar: 'متعدد الإيثيلين (PE)' } },
          { value: 5, label: { fr: 'Verre', ar: 'الزجاج' } },
        ],
      },
      {
        key: 'testMode',
        label: { fr: 'Test d’identification', ar: 'رائز التعرف' },
        symbol: 'Test',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Aimant & Conductivité', ar: 'المغناطيس والتوصيل الكهربائي' } },
          { value: 1, label: { fr: 'Flottaison (eau douce)', ar: 'الطفو في الماء العذب' } },
          { value: 2, label: { fr: 'Test à la flamme', ar: 'رائز اللهب' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'iron-magnet',
        label: { fr: 'Fer + Aimant', ar: 'الحديد + المغناطيس' },
        description: {
          fr: 'Le fer est le seul métal usuel attiré par un aimant et bon conducteur électrique.',
          ar: 'الحديد هو الفلز الاعتيادي الوحيد الذي ينجذب إلى المغناطيس وهو موصل جيد للكهرباء.',
        },
        params: { material: 0, testMode: 0 },
      },
      {
        id: 'pe-floats',
        label: { fr: 'PE flotte (eau douce)', ar: 'PE يطفو في الماء العذب' },
        description: {
          fr: 'Avec ρ = 0,94 g/cm³ < 1,0 g/cm³, le polyéthylène (PE) flotte sur l’eau douce.',
          ar: 'بكتلة حجمية ρ = 0,94 g/cm³ < 1,0 g/cm³، يطفو متعدد الإيثيلين (PE) فوق الماء العذب.',
        },
        params: { material: 4, testMode: 1 },
      },
      {
        id: 'pvc-green-flame',
        label: { fr: 'PVC : Flamme verte !', ar: 'PVC: اللهب الأخضر!' },
        description: {
          fr: 'Le PVC contient du chlore et colore la flamme en vert au contact d’un fil de cuivre.',
          ar: 'يحتوي PVC على الكلور فيلوّن اللهب باللون الأخضر عند ملامسته لسلك نحاسي ساخن.',
        },
        params: { material: 3, testMode: 2 },
      },
      {
        id: 'copper-conductor',
        label: { fr: 'Cuivre (Cu) conducteur', ar: 'النحاس (Cu) موصل' },
        description: {
          fr: 'Couleur rouge-brique, non magnétique, densité élevée (8,9 g/cm³) et excellent conducteur.',
          ar: 'لونه أحمر آجوري، غير مغناطيسي، كتلته الحجمية كبيرة (8,9 g/cm³) وموصل ممتاز للكهرباء.',
        },
        params: { material: 1, testMode: 0 },
      },
    ],
    compute: (params) => {
      const matIdx = Math.max(0, Math.min(5, Math.round(params.material ?? 0)));
      const testIdx = Math.max(0, Math.min(2, Math.round(params.testMode ?? 0)));
      const mat = MATERIALS_3AC[matIdx];

      // Build clean bar-column profile for the 6 materials (x = 1..6)
      const barsData: { x: number; y: number }[] = [];
      MATERIALS_3AC.forEach((m, i) => {
        const cx = i + 1;
        barsData.push({ x: cx - 0.3, y: 0 });
        barsData.push({ x: cx - 0.3, y: m.density });
        barsData.push({ x: cx + 0.3, y: m.density });
        barsData.push({ x: cx + 0.3, y: 0 });
      });

      const activeTestResultFr =
        testIdx === 0
          ? `${mat.magnetic ? 'Attiré par l’aimant' : 'Non magnétique'} · ${mat.conductor ? 'Conducteur' : 'Isolant'}`
          : testIdx === 1
            ? mat.floatsFreshWater
              ? 'Flotte dans l’eau douce (ρ < 1,0)'
              : 'Coule dans l’eau douce (ρ > 1,0)'
            : mat.flameFr;

      const activeTestResultAr =
        testIdx === 0
          ? `${mat.magnetic ? 'ينجذب للمغناطيس' : 'لا ينجذب للمغناطيس'} · ${mat.conductor ? 'موصل كهربائي' : 'عازل كهربائي'}`
          : testIdx === 1
            ? mat.floatsFreshWater
              ? 'يطفو في الماء العذب (ρ < 1,0)'
              : 'يغوص في الماء العذب (ρ > 1,0)'
            : mat.flameAr;

      return {
        outputs: [
          {
            label: { fr: 'Famille du matériau', ar: 'عائلة المادة' },
            symbol: 'Famille',
            value: mat.familyFr,
            unit: mat.shortLabel,
            accent: mat.familyFr === 'Métal' ? 'sky' : mat.familyFr === 'Plastique' ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Masse volumique ρ', ar: 'الكتلة الحجمية ρ' },
            symbol: 'ρ',
            value: mat.density.toFixed(2),
            unit: 'g/cm³',
            accent: mat.floatsFreshWater ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Aimant / Conductivité', ar: 'المغناطيس / التوصيل' },
            symbol: 'Élec',
            value: `${mat.magnetic ? 'Aimanté' : 'Non aim.'} · ${mat.conductor ? 'Cond.' : 'Isol.'}`,
            unit: '',
            accent: mat.magnetic || mat.conductor ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Eau douce / Flamme', ar: 'الماء العذب / اللهب' },
            symbol: 'Test',
            value: mat.greenFlame
              ? 'Flamme VERTE (PVC)'
              : mat.floatsFreshWater
                ? 'Flotte (PE)'
                : 'Coule · Pas de vert',
            unit: '',
            accent: mat.greenFlame ? 'emerald' : mat.floatsFreshWater ? 'emerald' : 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Masse volumique ρ des 6 matériaux vs eau (1,0 g/cm³)',
            ar: 'مقارنة الكتلة الحجمية ρ للمواد الست مع الماء (1,0 g/cm³)',
          },
          xLabel: '1:Fe  2:Cu  3:Al  4:PVC  5:PE  6:Verre',
          yLabel: 'ρ (g/cm³)',
          xMin: 0.4,
          xMax: 6.6,
          yMin: 0,
          yMax: 10,
          series: [
            { label: 'ρ matériau (g/cm³)', color: '#38bdf8', data: barsData },
            {
              label: 'Eau douce (1,0)',
              color: '#10b981',
              dashed: true,
              data: [
                { x: 0.4, y: 1.0 },
                { x: 6.6, y: 1.0 },
              ],
            },
          ],
          markers: [
            {
              x: matIdx + 1,
              y: mat.density,
              label: `${mat.shortLabel}: ${mat.density} g/cm³`,
              color: mat.greenFlame || mat.floatsFreshWater ? '#10b981' : '#f59e0b',
            },
          ],
        },
        statusNote: {
          fr: `${mat.nameFr} (${mat.familyFr}, ${mat.colorFr}) — ${activeTestResultFr}.`,
          ar: `${mat.nameAr} (${mat.familyAr}، ${mat.colorAr}) — ${activeTestResultAr}.`,
        },
      };
    },
  },

  // ==========================================================================
  // 3. MECHANICAL FORCE VECTOR & DYNAMOMETER (3AC — S2 — Mécanique)
  // ==========================================================================
  {
    id: 'mechanical-force-vector',
    curriculumId: '3ac-phys-actions-mecaniques-forces',
    batch: 3,
    cycle: 'Collège',
    levels: ['3AC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Actions mécaniques, dynamomètre et vecteur force',
      ar: 'التأثيرات الميكانيكية، الدينامومتر وتمثيل متجهة القوة',
    },
    subtitle: {
      fr: 'Les 4 caractéristiques d’une force F⃗, mesure au dynamomètre (N) et représentation à l’échelle',
      ar: 'مميزات القوة الأربع، قياس الشدة بالدينامومتر (N) وتمثيل المتجهة F⃗ حسب السلم',
    },
    hypothesis: {
      fr: 'Une force est entièrement définie par 4 caractéristiques (point d’application, droite d’action, sens, intensité F en N) et se représente par une flèche de longueur L = F / Échelle.',
      ar: 'تُحدَّد القوة بأربع مميزات (نقطة التأثير، خط التأثير، المنحى والشدة F بالنيوتن N) وتُمثَّل بسهم طوله L = F / السلم.',
    },
    equations: [
      'L_{\\text{vecteur}} = \\frac{F}{E} \\quad (E = 1\\ \\text{N/cm} \\text{ ou } 2\\ \\text{N/cm})',
      'F_x = F \\cdot \\cos(\\theta) \\quad ; \\quad F_y = F \\cdot \\sin(\\theta)',
      'F = k \\cdot \\Delta \\ell \\quad (k = 100\\ \\text{N/m} = 1{,}0\\ \\text{N/cm})',
    ],
    assumptions: {
      fr: 'Dynamomètre à ressort linéaire idéal de raideur k = 100 N/m (allongement de 1,0 cm par Newton) accroché au point d’application A.',
      ar: 'دينامومتر ذو نابض خطي مثالي صلابته k = 100 N/m (إطالة 1,0 cm لكل نيوتن) مثبت عند نقطة التأثير A.',
    },
    params: [
      {
        key: 'forceN',
        label: { fr: 'Intensité de la force (F)', ar: 'شدة القوة (F)' },
        symbol: 'F',
        unit: 'N',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 5,
      },
      {
        key: 'angleDeg',
        label: { fr: 'Angle de la droite d’action (θ)', ar: 'زاوية خط التأثير (θ)' },
        symbol: 'θ',
        unit: '°',
        min: 0,
        max: 90,
        step: 5,
        defaultValue: 0,
      },
      {
        key: 'scaleCm',
        label: { fr: 'Échelle de représentation', ar: 'سلم تمثيل المتجهة' },
        symbol: 'E',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: '1 cm ↔ 1 N', ar: '1 cm ↔ 1 N' } },
          { value: 1, label: { fr: '1 cm ↔ 2 N', ar: '1 cm ↔ 2 N' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'horizontal-5n',
        label: { fr: 'Force horizontale 5 N', ar: 'قوة أفقية 5 N' },
        description: {
          fr: 'Traction horizontale (θ = 0°) de 5 N : L = 5,0 cm à l’échelle 1 cm = 1 N.',
          ar: 'جرّ أفقي (θ = 0°) بشدة 5 N: طول السهم L = 5,0 cm بسلم 1 cm = 1 N.',
        },
        params: { forceN: 5, angleDeg: 0, scaleCm: 0 },
      },
      {
        id: 'oblique-8n-scale2',
        label: { fr: 'Force oblique 8 N (1 cm = 2 N)', ar: 'قوة مائلة 8 N (1 cm = 2 N)' },
        description: {
          fr: 'Force inclinée à 35° d’intensité 8 N représentée par un vecteur de 4,0 cm.',
          ar: 'قوة مائلة بزاوية 35° وشدة 8 N ممثلة بسهم طوله 4,0 cm.',
        },
        params: { forceN: 8, angleDeg: 35, scaleCm: 1 },
      },
      {
        id: 'vertical-6n',
        label: { fr: 'Traction verticale 6 N', ar: 'قوة رأسية 6 N' },
        description: {
          fr: 'Force dirigée verticalement vers le haut (θ = 90°) : Fx = 0 N, Fy = 6,0 N.',
          ar: 'قوة رأسية موجهة نحو الأعلى (θ = 90°): Fx = 0 N و Fy = 6,0 N.',
        },
        params: { forceN: 6, angleDeg: 90, scaleCm: 0 },
      },
    ],
    compute: (params) => {
      const F = Math.max(1, Math.min(10, params.forceN ?? 5));
      const angleDeg = Math.max(0, Math.min(90, params.angleDeg ?? 0));
      const scaleIdx = Math.round(params.scaleCm ?? 0) === 1 ? 1 : 0;
      const scaleNPerCm = scaleIdx === 1 ? 2 : 1;

      const rad = (angleDeg * Math.PI) / 180;
      const Fx = F * Math.cos(rad);
      const Fy = F * Math.sin(rad);
      const vecLenCm = F / scaleNPerCm;
      const stretchCm = F; // k = 100 N/m = 1 N/cm

      const lineScale1 = [
        { x: 0, y: 0 },
        { x: 10, y: 10 },
      ];
      const lineScale2 = [
        { x: 0, y: 0 },
        { x: 10, y: 5 },
      ];

      const dirFr =
        angleDeg === 0
          ? 'Horizontale (→ droite)'
          : angleDeg === 90
            ? 'Verticale (↑ haut)'
            : `Oblique (${angleDeg}° vers le haut/droite)`;
      const dirAr =
        angleDeg === 0
          ? 'أفقي (نحو اليمين)'
          : angleDeg === 90
            ? 'رأسي (نحو الأعلى)'
            : `مائل (بزاوية ${angleDeg}° نحو الأعلى واليمين)`;

      return {
        outputs: [
          {
            label: { fr: 'Longueur du vecteur L', ar: 'طول متجهة القوة L' },
            symbol: 'L',
            value: vecLenCm.toFixed(2),
            unit: 'cm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Composante horizontale Fx', ar: 'المركبة الأفقية Fx' },
            symbol: 'Fx',
            value: Fx.toFixed(2),
            unit: 'N',
            accent: 'sky',
          },
          {
            label: { fr: 'Composante verticale Fy', ar: 'المركبة الرأسية Fy' },
            symbol: 'Fy',
            value: Fy.toFixed(2),
            unit: 'N',
            accent: 'amber',
          },
          {
            label: { fr: 'Allongement du ressort Δℓ', ar: 'إطالة نابض الدينامومتر Δℓ' },
            symbol: 'Δℓ',
            value: stretchCm.toFixed(1),
            unit: 'cm',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Longueur du vecteur L en fonction de l’intensité F',
            ar: 'طول المتجهة L بدلالة شدة القوة F',
          },
          xLabel: 'F (N)',
          yLabel: 'L (cm)',
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: 10.5,
          series: [
            {
              label: 'Échelle 1 cm = 1 N',
              color: '#38bdf8',
              data: lineScale1,
              dashed: scaleIdx === 1,
            },
            {
              label: 'Échelle 1 cm = 2 N',
              color: '#10b981',
              data: lineScale2,
              dashed: scaleIdx === 0,
            },
          ],
          markers: [
            {
              x: F,
              y: vecLenCm,
              label: `F=${F.toFixed(1)} N → L=${vecLenCm.toFixed(1)} cm`,
              color: '#f59e0b',
            },
          ],
        },
        statusNote: {
          fr: `Point A · Direction : ${dirFr} · F = ${F.toFixed(1)} N · Échelle 1 cm ↔ ${scaleNPerCm} N ⇒ L = ${vecLenCm.toFixed(2)} cm.`,
          ar: `نقطة التأثير A · خط التأثير: ${dirAr} · الشدة F = ${F.toFixed(1)} N · السلم 1 cm ↔ ${scaleNPerCm} N ← L = ${vecLenCm.toFixed(2)} cm.`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. VOLTAGE ADDITIVITY IN SERIES VS PARALLEL (1AC — S2 — Électricité)
  // ==========================================================================
  {
    id: 'voltage-additivity-series',
    curriculumId: '1ac-phys-loi-additivite-tensions',
    batch: 1,
    cycle: 'Collège',
    levels: ['1AC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Loi d’additivité et d’unicité des tensions',
      ar: 'قانون إضافية التوترات وقانون التساوي في التوازي',
    },
    subtitle: {
      fr: 'Vérification expérimentale aux 3 voltmètres : U_G = U₁ + U₂ en série vs U_G = U₁ = U₂ en dérivation',
      ar: 'التحقق التجريبي بثلاثة أجهزة فولطمتر: U_G = U₁ + U₂ على التوالي و U_G = U₁ = U₂ على التوازي',
    },
    hypothesis: {
      fr: 'Dans un montage en série, la tension du générateur se partage entre les récepteurs (U_G = U₁ + U₂), tandis qu’en dérivation tous les dipôles reçoivent la même tension (U₁ = U₂ = U_G).',
      ar: 'في التركيب على التوالي يتوزع توتر المولد بين المستقبلات (U_G = U₁ + U₂)، بينما في التركيب على التوازي تخضع جميع ثنائيات القطب لنفس التوتر (U₁ = U₂ = U_G).',
    },
    equations: [
      '\\text{Série : } U_G = U_1 + U_2 \\quad \\left(U_1 = U_G \\cdot \\frac{R_1}{R_1 + R_2}\\right)',
      '\\text{Dérivation : } U_G = U_1 = U_2',
    ],
    assumptions: {
      fr: 'Générateur continu idéal (résistance interne négligeable), fils de connexion parfaits et voltmètres numériques branchés en dérivation aux bornes de G, L₁ et L₂.',
      ar: 'مولد مستمر مثالي (مقاومته الداخلية مهملة)، أسلاك توصيل مثالية وثلاثة أجهزة فولطمتر رقمية مركبة على التوازي بين مربطي G و L₁ و L₂.',
    },
    params: [
      {
        key: 'circuitType',
        label: { fr: 'Type de montage', ar: 'نوع التركيب الكهربائي' },
        symbol: 'Type',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Montage en série', ar: 'تركيب على التوالي' } },
          { value: 1, label: { fr: 'Montage en dérivation', ar: 'تركيب على التوازي' } },
        ],
      },
      {
        key: 'uGen',
        label: { fr: 'Tension du générateur (U_G)', ar: 'توتر المولد (U_G)' },
        symbol: 'U_G',
        unit: 'V',
        min: 3,
        max: 12,
        step: 0.5,
        defaultValue: 9,
      },
      {
        key: 'rRatio',
        label: { fr: 'Part de résistance de L₁ (R₁ / R_tot)', ar: 'نسبة مقاومة المصباح L₁' },
        symbol: 'r₁',
        unit: '%',
        min: 20,
        max: 80,
        step: 5,
        defaultValue: 40,
      },
    ],
    scenarios: [
      {
        id: 'series-asymmetric',
        label: { fr: 'Série : 9 V (40% / 60%)', ar: 'توالي: 9 V (40% / 60%)' },
        description: {
          fr: 'Deux lampes différentes en série : U₁ = 3,6 V et U₂ = 5,4 V, soit U₁ + U₂ = 9,0 V.',
          ar: 'مصباحان مختلفان على التوالي: U₁ = 3,6 V و U₂ = 5,4 V ومجموعهما 9,0 V.',
        },
        params: { circuitType: 0, uGen: 9, rRatio: 40 },
      },
      {
        id: 'series-equal',
        label: { fr: 'Série : lampes identiques', ar: 'توالي: مصباحان متماثلان' },
        description: {
          fr: 'À 50 % / 50 % sous 12 V, chaque lampe reçoit exactement la moitié : 6,0 V.',
          ar: 'عند 50% / 50% تحت 12 V، يحصل كل مصباح على نصف التوتر بالضبط: 6,0 V.',
        },
        params: { circuitType: 0, uGen: 12, rRatio: 50 },
      },
      {
        id: 'parallel-equal',
        label: { fr: 'Dérivation : unicité (9 V)', ar: 'توازي: تساوي التوتر (9 V)' },
        description: {
          fr: 'En dérivation, même avec des résistances différentes, U₁ = U₂ = U_G = 9,0 V.',
          ar: 'في التوازي، حتى مع اختلاف المقاومتين، يبقى U₁ = U₂ = U_G = 9,0 V.',
        },
        params: { circuitType: 1, uGen: 9, rRatio: 40 },
      },
    ],
    compute: (params) => {
      const isParallel = Math.round(params.circuitType ?? 0) === 1;
      const uG = Math.max(3, Math.min(12, params.uGen ?? 9));
      const ratio = Math.max(20, Math.min(80, params.rRatio ?? 40)) / 100;

      const u1 = isParallel ? uG : uG * ratio;
      const u2 = isParallel ? uG : uG * (1 - ratio);
      const sumU = u1 + u2;

      const makeBar = (cx: number, h: number) => [
        { x: cx - 0.28, y: 0 },
        { x: cx - 0.28, y: h },
        { x: cx + 0.28, y: h },
        { x: cx + 0.28, y: 0 },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Tension générateur U_G', ar: 'توتر المولد U_G' },
            symbol: 'U_G',
            value: uG.toFixed(2),
            unit: 'V',
            accent: 'sky',
          },
          {
            label: { fr: 'Tension lampe L₁ (V₁)', ar: 'توتر المصباح L₁ (V₁)' },
            symbol: 'U₁',
            value: u1.toFixed(2),
            unit: 'V',
            accent: 'emerald',
          },
          {
            label: { fr: 'Tension lampe L₂ (V₂)', ar: 'توتر المصباح L₂ (V₂)' },
            symbol: 'U₂',
            value: u2.toFixed(2),
            unit: 'V',
            accent: 'amber',
          },
          {
            label: isParallel
              ? { fr: 'Écart |U₁ − U₂| (Unicité)', ar: 'الفرق |U₁ − U₂| (التساوي)' }
              : { fr: 'Somme U₁ + U₂ (Additivité)', ar: 'المجموع U₁ + U₂ (الإضافية)' },
            symbol: isParallel ? 'ΔU' : 'U₁+U₂',
            value: isParallel ? Math.abs(u1 - u2).toFixed(2) : sumU.toFixed(2),
            unit: 'V',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: isParallel
              ? 'Comparaison des tensions en dérivation (U_G = U₁ = U₂)'
              : 'Comparaison des tensions en série (U₁ + U₂ = U_G)',
            ar: isParallel
              ? 'مقارنة التوترات في التوازي (U_G = U₁ = U₂)'
              : 'مقارنة التوترات في التوالي (U₁ + U₂ = U_G)',
          },
          xLabel: '1 : U_G     2 : U₁     3 : U₂',
          yLabel: 'U (V)',
          xMin: 0.4,
          xMax: 3.6,
          yMin: 0,
          yMax: 13.5,
          series: [
            { label: `U_G (${uG.toFixed(1)} V)`, color: '#38bdf8', data: makeBar(1, uG) },
            { label: `U₁ (${u1.toFixed(1)} V)`, color: '#10b981', data: makeBar(2, u1) },
            { label: `U₂ (${u2.toFixed(1)} V)`, color: '#f59e0b', data: makeBar(3, u2) },
            {
              label: 'Réf U_G',
              color: '#94a3b8',
              dashed: true,
              data: [
                { x: 0.4, y: uG },
                { x: 3.6, y: uG },
              ],
            },
          ],
          markers: [
            {
              y: uG,
              label: `U_G = ${uG.toFixed(1)} V`,
              color: '#38bdf8',
            },
          ],
        },
        statusNote: isParallel
          ? {
              fr: `Montage en dérivation — Loi d’unicité vérifiée : U₁ = U₂ = U_G = ${uG.toFixed(2)} V (quelle que soit la résistance des lampes).`,
              ar: `تركيب على التوازي — قانون تساوي التوترات محقق: U₁ = U₂ = U_G = ${uG.toFixed(2)} V (بغض النظر عن مقاومة المصباحين).`,
            }
          : {
              fr: `Montage en série — Loi d’additivité vérifiée : U₁ + U₂ = ${u1.toFixed(2)} + ${u2.toFixed(2)} = ${sumU.toFixed(2)} V = U_G.`,
              ar: `تركيب على التوالي — قانون إضافية التوترات محقق: U₁ + U₂ = ${u1.toFixed(2)} + ${u2.toFixed(2)} = ${sumU.toFixed(2)} V = U_G.`,
            },
      };
    },
  },
];
