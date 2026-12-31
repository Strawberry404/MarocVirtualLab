import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// SHARED PHYSICAL CONSTANTS & PURE COMPUTE HELPERS — WAVE 9A (1AC & 3AC)
// ============================================================================

export const P_ATM_HPA = 1013;
export const SYRINGE_VMAX_ML = 60;

export interface ThreeStatesResult {
  stateIdx: number;
  stateFr: string;
  stateAr: string;
  tiltDeg: number;
  surfaceAngleDeg: number;
  volumeMl: number;
  pressureHpa: number;
  compressible: boolean;
  ownShape: boolean;
  ownVolume: boolean;
}

export function computeThreePhysicalStates(
  stateRaw: number,
  tiltRaw: number,
  compressionRaw: number
): ThreeStatesResult {
  const stateIdx = Math.max(0, Math.min(2, Math.round(Number.isFinite(stateRaw) ? stateRaw : 1)));
  const tiltDeg = Math.max(-35, Math.min(35, Number.isFinite(tiltRaw) ? tiltRaw : 20));
  const compPct = Math.max(20, Math.min(100, Number.isFinite(compressionRaw) ? compressionRaw : 60));

  if (stateIdx === 0) {
    return {
      stateIdx: 0,
      stateFr: 'Solide compact',
      stateAr: 'صلب متراص',
      tiltDeg,
      surfaceAngleDeg: tiltDeg,
      volumeMl: SYRINGE_VMAX_ML,
      pressureHpa: P_ATM_HPA,
      compressible: false,
      ownShape: true,
      ownVolume: true,
    };
  }
  if (stateIdx === 1) {
    return {
      stateIdx: 1,
      stateFr: 'Liquide au repos',
      stateAr: 'سائل في حالة سكون',
      tiltDeg,
      surfaceAngleDeg: 0,
      volumeMl: SYRINGE_VMAX_ML,
      pressureHpa: P_ATM_HPA,
      compressible: false,
      ownShape: false,
      ownVolume: true,
    };
  }
  const volumeMl = SYRINGE_VMAX_ML * (compPct / 100);
  const pressureHpa = P_ATM_HPA * (SYRINGE_VMAX_ML / volumeMl);
  return {
    stateIdx: 2,
    stateFr: 'Gaz (air enfermé)',
    stateAr: 'غاز (هواء محبوس)',
    tiltDeg,
    surfaceAngleDeg: 0,
    volumeMl,
    pressureHpa,
    compressible: true,
    ownShape: false,
    ownVolume: false,
  };
}

export const MIXTURE_SPECS = [
  {
    id: 'syrup',
    nameFr: 'Eau + Sirop de grenadine',
    nameAr: 'ماء + شراب الرمان',
    homogeneous: true,
    miscible: true,
    densityB: 1.28,
    tauSec: 8,
    baseColorHex: 0xe11d48,
    layerPosition: 'mixed' as const,
  },
  {
    id: 'oil',
    nameFr: 'Eau + Huile d’olive',
    nameAr: 'ماء + زيت الزيتون',
    homogeneous: false,
    miscible: false,
    densityB: 0.92,
    tauSec: 14,
    baseColorHex: 0xeab308,
    layerPosition: 'top' as const,
  },
  {
    id: 'sand',
    nameFr: 'Eau + Sable fin',
    nameAr: 'ماء + رمل ناعم',
    homogeneous: false,
    miscible: false,
    densityB: 2.65,
    tauSec: 9,
    baseColorHex: 0xd4a373,
    layerPosition: 'bottom' as const,
  },
  {
    id: 'alcohol',
    nameFr: 'Eau + Alcool éthylique',
    nameAr: 'ماء + كحول إيثيلي',
    homogeneous: true,
    miscible: true,
    densityB: 0.79,
    tauSec: 6,
    baseColorHex: 0x38bdf8,
    layerPosition: 'mixed' as const,
  },
] as const;

export interface MixtureStateResult {
  mixIdx: number;
  spec: (typeof MIXTURE_SPECS)[number];
  agitation: number;
  settleTime: number;
  isHomogeneous: boolean;
  phases: number;
  separationPct: number;
  transmittancePct: number;
  tyndallVisible: boolean;
}

export function computeMixtureState(
  mixTypeRaw: number,
  agitationRaw: number,
  settleTimeRaw: number
): MixtureStateResult {
  const mixIdx = Math.max(0, Math.min(3, Math.round(Number.isFinite(mixTypeRaw) ? mixTypeRaw : 1)));
  const agitation = Math.max(0, Math.min(100, Number.isFinite(agitationRaw) ? agitationRaw : 30));
  const settleTime = Math.max(0, Math.min(60, Number.isFinite(settleTimeRaw) ? settleTimeRaw : 20));
  const spec = MIXTURE_SPECS[mixIdx];

  if (spec.homogeneous) {
    const diffusion = 1 - Math.exp(-(settleTime + 0.4 * agitation + 5) / spec.tauSec);
    const transmittancePct = mixIdx === 3 ? 98 - 2 * (1 - diffusion) : 90 + 4 * diffusion;
    return {
      mixIdx,
      spec,
      agitation,
      settleTime,
      isHomogeneous: true,
      phases: 1,
      separationPct: 0,
      transmittancePct,
      tyndallVisible: false,
    };
  }

  const calmFactor = 1 - 0.85 * (agitation / 100);
  const kinetic = 1 - Math.exp(-settleTime / spec.tauSec);
  const separationPct = Math.max(0, Math.min(100, calmFactor * kinetic * 100));
  const transmittancePct = Math.max(12, Math.min(92, 16 + 0.72 * separationPct));
  return {
    mixIdx,
    spec,
    agitation,
    settleTime,
    isHomogeneous: false,
    phases: 2,
    separationPct,
    transmittancePct,
    tyndallVisible: separationPct < 80,
  };
}

export interface DissolutionResult {
  soluteMassG: number;
  waterVolMl: number;
  tempC: number;
  solubilityGL: number;
  maxDissolvableG: number;
  dissolvedMassG: number;
  depositMassG: number;
  totalMassG: number;
  concentrationGL: number;
  saturated: boolean;
  regimeFr: string;
  regimeAr: string;
}

export function computeDissolution(
  soluteMassRaw: number,
  waterVolRaw: number,
  tempRaw: number
): DissolutionResult {
  const soluteMassG = Math.max(5, Math.min(120, Number.isFinite(soluteMassRaw) ? soluteMassRaw : 30));
  const waterVolMl = Math.max(100, Math.min(500, Number.isFinite(waterVolRaw) ? waterVolRaw : 200));
  const tempC = Math.max(10, Math.min(80, Number.isFinite(tempRaw) ? tempRaw : 20));

  // Realistic NaCl solubility curve around 360 g/L at 20 °C
  const solubilityGL = 360 + 0.4 * (tempC - 20);
  const volL = waterVolMl / 1000;
  const maxDissolvableG = solubilityGL * volL;
  const dissolvedMassG = Math.min(soluteMassG, maxDissolvableG);
  const depositMassG = Math.max(0, soluteMassG - maxDissolvableG);
  const totalMassG = waterVolMl * 1.0 + soluteMassG;
  const concentrationGL = dissolvedMassG / volL;
  const saturated = depositMassG > 0.05;

  let regimeFr = 'Solution diluée';
  let regimeAr = 'محلول مخفف';
  if (saturated) {
    regimeFr = 'Solution saturée (+ dépôt)';
    regimeAr = 'محلول مشبع (مع راسب)';
  } else if (concentrationGL >= 0.45 * solubilityGL) {
    regimeFr = 'Solution concentrée';
    regimeAr = 'محلول مركز';
  }

  return {
    soluteMassG,
    waterVolMl,
    tempC,
    solubilityGL,
    maxDissolvableG,
    dissolvedMassG,
    depositMassG,
    totalMassG,
    concentrationGL,
    saturated,
    regimeFr,
    regimeAr,
  };
}

export const CONDUCTIVITY_MATERIALS = [
  {
    nameFr: 'Cuivre (Cu)',
    nameAr: 'نحاس (Cu)',
    rAt15Cm: 0.02,
    isConductor: true,
    categoryFr: 'Bon conducteur métallique',
    categoryAr: 'موصل فلزي جيد',
    colorHex: 0xd97745,
    metalness: 0.9,
    roughness: 0.22,
    isLiquid: false,
  },
  {
    nameFr: 'Fer (Fe)',
    nameAr: 'حديد (Fe)',
    rAt15Cm: 0.14,
    isConductor: true,
    categoryFr: 'Conducteur métallique',
    categoryAr: 'موصل فلزي',
    colorHex: 0x64748b,
    metalness: 0.85,
    roughness: 0.34,
    isLiquid: false,
  },
  {
    nameFr: 'Aluminium (Al)',
    nameAr: 'ألمنيوم (Al)',
    rAt15Cm: 0.035,
    isConductor: true,
    categoryFr: 'Bon conducteur métallique',
    categoryAr: 'موصل فلزي جيد',
    colorHex: 0xcbd5e1,
    metalness: 0.88,
    roughness: 0.24,
    isLiquid: false,
  },
  {
    nameFr: 'Graphite (mine de crayon)',
    nameAr: 'غرافيت (قلم الرصاص)',
    rAt15Cm: 18.0,
    isConductor: true,
    categoryFr: 'Conducteur moyen',
    categoryAr: 'موصل متوسط',
    colorHex: 0x27272a,
    metalness: 0.25,
    roughness: 0.65,
    isLiquid: false,
  },
  {
    nameFr: 'Eau salée (NaCl aq)',
    nameAr: 'ماء مالح (محلول أيوني)',
    rAt15Cm: 42.0,
    isConductor: true,
    categoryFr: 'Conducteur ionique',
    categoryAr: 'موصل أيوني',
    colorHex: 0x38bdf8,
    metalness: 0.05,
    roughness: 0.12,
    isLiquid: true,
  },
  {
    nameFr: 'Plastique PVC',
    nameAr: 'بلاستيك PVC',
    rAt15Cm: 1e9,
    isConductor: false,
    categoryFr: 'Isolant électrique',
    categoryAr: 'عازل كهربائي',
    colorHex: 0xfacc15,
    metalness: 0.04,
    roughness: 0.42,
    isLiquid: false,
  },
  {
    nameFr: 'Bois sec',
    nameAr: 'خشب جاف',
    rAt15Cm: 5e8,
    isConductor: false,
    categoryFr: 'Isolant électrique',
    categoryAr: 'عازل كهربائي',
    colorHex: 0x92400e,
    metalness: 0.02,
    roughness: 0.82,
    isLiquid: false,
  },
  {
    nameFr: 'Verre',
    nameAr: 'زجاج',
    rAt15Cm: 1e10,
    isConductor: false,
    categoryFr: 'Isolant électrique',
    categoryAr: 'عازل كهربائي',
    colorHex: 0xbae6fd,
    metalness: 0.05,
    roughness: 0.06,
    isLiquid: false,
  },
] as const;

export const TEST_BULB_RESISTANCE = 12;

export interface ConductivityResult {
  matIdx: number;
  material: (typeof CONDUCTIVITY_MATERIALS)[number];
  voltageV: number;
  lengthCm: number;
  sampleResistanceOhm: number;
  currentA: number;
  currentMa: number;
  bulbPowerW: number;
  brightness: number;
  lampOn: boolean;
}

export function computeConductivityBench(
  materialRaw: number,
  voltageRaw: number,
  lengthRaw: number
): ConductivityResult {
  const matIdx = Math.max(0, Math.min(7, Math.round(Number.isFinite(materialRaw) ? materialRaw : 0)));
  const voltageV = Math.max(3, Math.min(12, Number.isFinite(voltageRaw) ? voltageRaw : 6));
  const lengthCm = Math.max(5, Math.min(30, Number.isFinite(lengthRaw) ? lengthRaw : 15));
  const material = CONDUCTIVITY_MATERIALS[matIdx];

  const sampleResistanceOhm = material.rAt15Cm * (lengthCm / 15);
  const currentA = material.isConductor ? voltageV / (TEST_BULB_RESISTANCE + sampleResistanceOhm) : 0;
  const currentMa = currentA * 1000;
  const bulbPowerW = TEST_BULB_RESISTANCE * currentA * currentA;
  const brightness = material.isConductor ? Math.min(1.4, bulbPowerW / 3.0) : 0;
  const lampOn = currentMa >= 15;

  return {
    matIdx,
    material,
    voltageV,
    lengthCm,
    sampleResistanceOhm,
    currentA,
    currentMa,
    bulbPowerW,
    brightness,
    lampOn,
  };
}

export interface TwoForcesResult {
  f1: number;
  f2: number;
  angleOffsetDeg: number;
  angleBetweenDeg: number;
  rx: number;
  ry: number;
  resultantN: number;
  resultantAngleRad: number;
  isCollinear: boolean;
  isEqualMag: boolean;
  isEquilibrium: boolean;
}

export function computeTwoForcesEquilibrium(
  f1Raw: number,
  f2Raw: number,
  angleOffsetRaw: number
): TwoForcesResult {
  const f1 = Math.max(1, Math.min(10, Number.isFinite(f1Raw) ? f1Raw : 5));
  const f2 = Math.max(1, Math.min(10, Number.isFinite(f2Raw) ? f2Raw : 5));
  const angleOffsetDeg = Math.max(-45, Math.min(45, Number.isFinite(angleOffsetRaw) ? angleOffsetRaw : 0));

  const rad = (angleOffsetDeg * Math.PI) / 180;
  const rx = f2 * Math.cos(rad) - f1;
  const ry = f2 * Math.sin(rad);
  const resultantN = Math.hypot(rx, ry);
  const resultantAngleRad = Math.atan2(ry, rx);
  const angleBetweenDeg = 180 - Math.abs(angleOffsetDeg);
  const isCollinear = Math.abs(angleOffsetDeg) < 0.5;
  const isEqualMag = Math.abs(f1 - f2) < 0.05;
  const isEquilibrium = resultantN < 0.08 && isCollinear && isEqualMag;

  return {
    f1,
    f2,
    angleOffsetDeg,
    angleBetweenDeg,
    rx,
    ry,
    resultantN,
    resultantAngleRad,
    isCollinear,
    isEqualMag,
    isEquilibrium,
  };
}

// ============================================================================
// WAVE 9A — 5 OFFICIAL MOROCCAN COLLÈGE LABS (COMPLETING 100% OF 1AC & 3AC)
// ============================================================================

export const WAVE9_A_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. THREE-PHYSICAL-STATES — 1AC S1 : Les trois états physiques de la matière
  // ==========================================================================
  {
    id: 'three-physical-states',
    curriculumId: '1ac-phys-etats-physiques',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Les trois états physiques de la matière',
      ar: 'الحالات الفيزيائية الثلاث للمادة',
    },
    subtitle: {
      fr: 'Forme propre du solide, surface libre plane et horizontale du liquide incliné, compressibilité et expansibilité du gaz en seringue',
      ar: 'الشكل الخاص للصلب، السطح الحر المستوي والأفقي للسائل المائل، وقابلية انضغاط وتوسع الغاز في المحقنة',
    },
    hypothesis: {
      fr: 'Un solide compact garde sa forme propre même si on incline le récipient. Un liquide prend la forme du récipient et sa surface libre reste toujours plane et horizontale. Seul un gaz est compressible et expansible.',
      ar: 'يحافظ الجسم الصلب المتراص على شكله الخاص حتى عند إمالة الإناء. يأخذ السائل شكل الإناء ويبقى سطحه الحر مستوياً وأفقياً دائماً. والغاز وحده قابل للانضغاط والتوسع.',
    },
    equations: [
      '\\alpha_{\\text{liquide}} = 0^\\circ \\quad (\\text{surface libre plane et horizontale})',
      'P \\cdot V = P_0 \\cdot V_0 = \\text{cte} \\quad (\\text{gaz à } T \\text{ constante})',
      'P = \\frac{P_0 \\cdot V_0}{V}, \\quad P_0 = 1013\\,\\text{hPa}',
    ],
    assumptions: {
      fr: 'Liquide au repos sous pesanteur verticale (g = 9,81 m/s²), solide compact rigide indéformable, air enfermé dans une seringue étanche à température constante (20 °C).',
      ar: 'سائل في حالة سكون تحت تأثير الجاذبية العمودية، جسم صلب متراص غير قابل للتشويه، وهواء محبوس في محقنة محكمة الإغلاق عند درجة حرارة ثابتة (20 °C).',
    },
    params: [
      {
        key: 'state',
        label: { fr: 'État physique étudié', ar: 'الحالة الفيزيائية المدروسة' },
        symbol: 'État',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Solide compact', ar: 'صلب متراص' } },
          { value: 1, label: { fr: 'Liquide (eau colorée)', ar: 'سائل (ماء ملون)' } },
          { value: 2, label: { fr: 'Gaz (air en seringue)', ar: 'غاز (هواء في محقنة)' } },
        ],
      },
      {
        key: 'tilt',
        label: { fr: 'Inclinaison du bécher θ', ar: 'زاوية ميل الكأس θ' },
        symbol: 'θ',
        unit: '°',
        min: -35,
        max: 35,
        step: 5,
        defaultValue: 20,
      },
      {
        key: 'compression',
        label: { fr: 'Volume relatif du piston', ar: 'الحجم النسبي للمكبس' },
        symbol: 'V%',
        unit: '%',
        min: 20,
        max: 100,
        step: 5,
        defaultValue: 60,
      },
    ],
    scenarios: [
      {
        id: 'tps-liquid-tilted',
        label: { fr: 'Bécher d’eau incliné à +30°', ar: 'كأس ماء مائل بزاوية +30°' },
        description: {
          fr: 'Malgré l’inclinaison de 30° du bécher, la surface libre de l’eau reste strictement horizontale (α = 0°).',
          ar: 'رغم إمالة الكأس بـ 30° يبقى السطح الحر للماء أفقياً تماماً (α = 0°).',
        },
        params: { state: 1, tilt: 30, compression: 100 },
      },
      {
        id: 'tps-solid-tilted',
        label: { fr: 'Cube solide incliné à −25°', ar: 'مكعب صلب مائل بزاوية −25°' },
        description: {
          fr: 'Le solide compact possède une forme propre : sa face supérieure s’incline avec le bécher (α = −25°).',
          ar: 'يمتلك الجسم الصلب شكلاً خاصاً لذلك يميل سطحه العلوي مع الكأس (α = −25°).',
        },
        params: { state: 0, tilt: -25, compression: 100 },
      },
      {
        id: 'tps-gas-compressed',
        label: { fr: 'Compression de l’air (V = 35 %)', ar: 'انضغاط الهواء (V = 35 %)' },
        description: {
          fr: 'En poussant le piston à 35 % du volume initial (21 mL), la pression de l’air monte à 2894 hPa.',
          ar: 'بدفع المكبس إلى 35 % من الحجم البدئي (21 mL) يرتفع ضغط الهواء إلى 2894 hPa.',
        },
        params: { state: 2, tilt: 0, compression: 35 },
      },
    ],
    compute: (params) => {
      const res = computeThreePhysicalStates(params.state, params.tilt, params.compression);

      const graph =
        res.stateIdx === 2
          ? (() => {
              const pts: { x: number; y: number }[] = [];
              for (let i = 0; i <= 40; i++) {
                const vMl = 12 + (i / 40) * (SYRINGE_VMAX_ML - 12);
                const pHpa = P_ATM_HPA * (SYRINGE_VMAX_ML / vMl);
                pts.push({ x: Number(vMl.toFixed(1)), y: Number(pHpa.toFixed(1)) });
              }
              const markers: GraphMarker[] = [
                {
                  x: Number(res.volumeMl.toFixed(1)),
                  label: `V = ${res.volumeMl.toFixed(0)} mL → ${res.pressureHpa.toFixed(0)} hPa`,
                  color: '#f59e0b',
                },
              ];
              return {
                title: {
                  fr: 'Compressibilité du gaz : Pression P en fonction du volume V',
                  ar: 'انضغاط الغاز: الضغط P بدلالة الحجم V',
                },
                xLabel: 'V (mL)',
                yLabel: 'P (hPa)',
                xMin: 10,
                xMax: 65,
                yMin: 0,
                yMax: 5500,
                series: [{ label: 'P(V) gaz (Boyle-Mariotte)', color: '#38bdf8', data: pts }],
                markers,
              };
            })()
          : (() => {
              const solidPts: { x: number; y: number }[] = [];
              const liquidPts: { x: number; y: number }[] = [];
              for (let deg = -35; deg <= 35; deg += 5) {
                solidPts.push({ x: deg, y: deg });
                liquidPts.push({ x: deg, y: 0 });
              }
              const markers: GraphMarker[] = [
                {
                  x: res.tiltDeg,
                  label: `θ = ${res.tiltDeg}° → α = ${res.surfaceAngleDeg}°`,
                  color: res.stateIdx === 1 ? '#38bdf8' : '#f59e0b',
                },
              ];
              return {
                title: {
                  fr: 'Angle de la surface libre α selon l’inclinaison du bécher θ',
                  ar: 'زاوية السطح الحر α بدلالة ميل الكأس θ',
                },
                xLabel: 'Inclinaison θ (°)',
                yLabel: 'Angle surface α (°)',
                xMin: -35,
                xMax: 35,
                yMin: -40,
                yMax: 40,
                series: [
                  { label: 'Liquide (α = 0° horizontal)', color: '#38bdf8', data: liquidPts },
                  { label: 'Solide compact (α = θ)', color: '#f59e0b', data: solidPts, dashed: res.stateIdx === 1 },
                ],
                markers,
              };
            })();

      return {
        outputs: [
          {
            label: { fr: 'Forme propre', ar: 'شكل خاص' },
            symbol: 'Forme',
            value: res.ownShape ? 'Oui (propre)' : 'Non (récipient)',
            unit: '',
            accent: res.ownShape ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Angle de la surface libre', ar: 'زاوية السطح الحر' },
            symbol: 'α',
            value: res.stateIdx === 2 ? 'Aucune' : `${res.surfaceAngleDeg.toFixed(0)}`,
            unit: res.stateIdx === 2 ? '(gaz)' : '°',
            accent: res.surfaceAngleDeg === 0 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Volume occupé', ar: 'الحجم المشغول' },
            symbol: 'V',
            value: res.volumeMl.toFixed(1),
            unit: 'mL',
            accent: 'sky',
          },
          {
            label: { fr: 'Pression mesurée', ar: 'الضغط المقاس' },
            symbol: 'P',
            value: res.pressureHpa.toFixed(0),
            unit: 'hPa',
            accent: res.pressureHpa > 1500 ? 'rose' : 'emerald',
          },
        ],
        graph,
        statusNote:
          res.stateIdx === 1
            ? {
                fr: `Liquide incliné à ${res.tiltDeg}° : la surface libre reste plane et strictement horizontale (α = 0°).`,
                ar: `سائل في كأس مائل بـ ${res.tiltDeg}°: يبقى السطح الحر مستوياً وأفقياً تماماً (α = 0°).`,
              }
            : res.stateIdx === 0
              ? {
                  fr: `Solide compact : forme et volume propres conservés ; le bloc bascule avec le récipient (α = ${res.tiltDeg}°).`,
                  ar: `صلب متراص: يحتفظ بشكله وحجمه الخاصين، ويميل المكعب مع الكأس (α = ${res.tiltDeg}°).`,
                }
              : {
                  fr: `Gaz compressible : le volume passe à ${res.volumeMl.toFixed(0)} mL et la pression atteint ${res.pressureHpa.toFixed(0)} hPa.`,
                  ar: `غاز قابل للانضغاط: يصبح الحجم ${res.volumeMl.toFixed(0)} mL ويرتفع الضغط إلى ${res.pressureHpa.toFixed(0)} hPa.`,
                },
      };
    },
  },

  // ==========================================================================
  // 2. HOMOGENEOUS-HETEROGENEOUS-MIX — 1AC S1 : Les mélanges
  // ==========================================================================
  {
    id: 'homogeneous-heterogeneous-mix',
    curriculumId: '1ac-chim-melanges',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Les mélanges (homogènes et hétérogènes)',
      ar: 'الخلائط (المتجانسة وغير المتجانسة)',
    },
    subtitle: {
      fr: 'Comparer liquides miscibles (eau + sirop / alcool) et mélanges hétérogènes (eau + huile, eau + sable) par agitation, décantation et faisceau optique',
      ar: 'مقارنة السوائل القابلة للامتزاج (ماء + شراب / كحول) والخلائط غير المتجانسة (ماء + زيت، ماء + رمل) بالتحريك والتصفيق والحزمة الضوئية',
    },
    hypothesis: {
      fr: 'Un mélange homogène ne présente qu’une seule phase uniforme à l’œil nu (constituants miscibles). Un mélange hétérogène laisse apparaître au repos au moins deux phases distinctes classées selon leurs masses volumiques.',
      ar: 'لا يظهر في الخليط المتجانس سوى طور واحد موحد بالعين المجردة (سوائل قابلة للامتزاج)، بينما تنفصل مكونات الخليط غير المتجانس عند السكون إلى طورين مميزين حسب كتلتها الحجمية.',
    },
    equations: [
      'f_{\\text{sép}}(t) = f_{\\max} \\cdot \\left(1 - e^{-t / \\tau}\\right)',
      '\\rho_{\\text{huile}} = 0.92\\,\\text{g/cm}^3 < \\rho_{\\text{eau}} = 1.00\\,\\text{g/cm}^3 < \\rho_{\\text{sable}} = 2.65\\,\\text{g/cm}^3',
      '\\text{Homogène : } 1\\text{ phase} \\quad ; \\quad \\text{Hétérogène : } 2\\text{ phases distinctes}',
    ],
    assumptions: {
      fr: 'Volume total constant (250 mL) à 20 °C. La séparation gravitaire (crémage de l’huile ou sédimentation du sable) suit une relaxation exponentielle perturbée par l’agitateur magnétique.',
      ar: 'حجم إجمالي ثابت (250 mL) عند 20 °C. يتبع انفصال الطورين (طفو الزيت أو ترسب الرمل) وتيرة أسية يبطئها المحرك المغناطيسي.',
    },
    params: [
      {
        key: 'mixType',
        label: { fr: 'Type de mélange', ar: 'نوع الخليط' },
        symbol: 'Mél',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Eau + Sirop (miscibles)', ar: 'ماء + شراب (قابلان للامتزاج)' } },
          { value: 1, label: { fr: 'Eau + Huile (non miscibles)', ar: 'ماء + زيت (غير قابلين للامتزاج)' } },
          { value: 2, label: { fr: 'Eau + Sable (suspension)', ar: 'ماء + رمل (عالق)' } },
          { value: 3, label: { fr: 'Eau + Alcool (miscibles)', ar: 'ماء + كحول (قابلان للامتزاج)' } },
        ],
      },
      {
        key: 'agitation',
        label: { fr: 'Intensité d’agitation', ar: 'شدة التحريك' },
        symbol: 'Ag',
        unit: '%',
        min: 0,
        max: 100,
        step: 5,
        defaultValue: 30,
      },
      {
        key: 'settleTime',
        label: { fr: 'Temps de repos / décantation', ar: 'مدة السكون / التصفيق' },
        symbol: 't',
        unit: 's',
        min: 0,
        max: 60,
        step: 2,
        defaultValue: 20,
      },
    ],
    scenarios: [
      {
        id: 'mix-oil-decanted',
        label: { fr: 'Eau + Huile décantée (2 phases)', ar: 'ماء + زيت بعد السكون (طوران)' },
        description: {
          fr: 'Sans agitation après 45 s de repos, l’huile (0,92 g/cm³) surnage au-dessus de l’eau : mélange hétérogène.',
          ar: 'بدون تحريك وبعد 45 s من السكون يطفو الزيت (0,92 g/cm³) فوق الماء: خليط غير متجانس.',
        },
        params: { mixType: 1, agitation: 0, settleTime: 46 },
      },
      {
        id: 'mix-syrup-homo',
        label: { fr: 'Eau + Sirop homogène (1 phase)', ar: 'ماء + شراب متجانس (طور واحد)' },
        description: {
          fr: 'Le sirop et l’eau sont miscibles : le mélange reste limpide et uniforme en une seule phase.',
          ar: 'الشراب والماء قابلان للامتزاج فيعطي الخليط طوراً واحداً صافياً وموحداً.',
        },
        params: { mixType: 0, agitation: 50, settleTime: 30 },
      },
      {
        id: 'mix-sand-settling',
        label: { fr: 'Eau + Sable décanté au fond', ar: 'ماء + رمل مترسب في القعر' },
        description: {
          fr: 'Plus dense que l’eau (2,65 g/cm³), le sable se dépose progressivement au fond du bécher.',
          ar: 'بما أن كثافة الرمل أكبر من الماء (2,65 g/cm³) فإنه يترسب تدريجياً في قعر الكأس.',
        },
        params: { mixType: 2, agitation: 0, settleTime: 40 },
      },
    ],
    compute: (params) => {
      const res = computeMixtureState(params.mixType, params.agitation, params.settleTime);

      const sepCurve: { x: number; y: number }[] = [];
      const clarityCurve: { x: number; y: number }[] = [];
      for (let t = 0; t <= 60; t += 2) {
        const pt = computeMixtureState(res.mixIdx, res.agitation, t);
        sepCurve.push({ x: t, y: Number(pt.separationPct.toFixed(1)) });
        clarityCurve.push({ x: t, y: Number(pt.transmittancePct.toFixed(1)) });
      }

      const markers: GraphMarker[] = [
        {
          x: res.settleTime,
          label: `t = ${res.settleTime} s`,
          color: '#f59e0b',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Nature du mélange', ar: 'طبيعة الخليط' },
            symbol: 'Type',
            value: res.isHomogeneous ? 'Homogène' : 'Hétérogène',
            unit: `(${res.phases} phase${res.phases > 1 ? 's' : ''})`,
            accent: res.isHomogeneous ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Séparation des phases', ar: 'نسبة انفصال الطورين' },
            symbol: 'f_sép',
            value: res.separationPct.toFixed(0),
            unit: '%',
            accent: res.isHomogeneous ? 'sky' : 'amber',
          },
          {
            label: { fr: 'Transmission laser (limpidité)', ar: 'نفاذية الليزر (الصفاء)' },
            symbol: 'T_opt',
            value: res.transmittancePct.toFixed(0),
            unit: '%',
            accent: res.transmittancePct >= 80 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Densité du constituant B', ar: 'الكتلة الحجمية للمكون B' },
            symbol: 'ρ_B',
            value: res.spec.densityB.toFixed(2),
            unit: 'g/cm³',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Cinétique de décantation et limpidité optique en fonction du temps',
            ar: 'حركية التصفيق وصفاء الخليط بدلالة الزمن',
          },
          xLabel: 'Temps de repos t (s)',
          yLabel: 'Pourcentage (%)',
          xMin: 0,
          xMax: 60,
          yMin: 0,
          yMax: 105,
          series: [
            { label: 'Limpidité optique (%)', color: '#38bdf8', data: clarityCurve },
            { label: 'Séparation des phases (%)', color: '#f59e0b', data: sepCurve, dashed: res.isHomogeneous },
          ],
          markers,
        },
        statusNote: res.isHomogeneous
          ? {
              fr: `${res.spec.nameFr} : liquides miscibles formant une seule phase limpide (pas de diffusion Tyndall).`,
              ar: `${res.spec.nameAr}: سائلان قابلان للامتزاج يكوّنان طوراً واحداً صافياً.`,
            }
          : {
              fr: `${res.spec.nameFr} : mélange hétérogène (${res.separationPct.toFixed(0)} % séparé). ${res.spec.layerPosition === 'top' ? 'L’huile moins dense flotte au-dessus.' : 'Le sable plus dense décante au fond.'}`,
              ar: `${res.spec.nameAr}: خليط غير متجانس (نسبة الانفصال ${res.separationPct.toFixed(0)} %).`,
            },
      };
    },
  },

  // ==========================================================================
  // 3. AQUEOUS-DISSOLUTION-MASS — 1AC S1 : La dissolution dans l'eau
  // ==========================================================================
  {
    id: 'aqueous-dissolution-mass',
    curriculumId: '1ac-chim-dissolution',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'La dissolution dans l’eau et conservation de la masse',
      ar: 'الذوبان في الماء وانحفاظ الكتلة',
    },
    subtitle: {
      fr: 'Dissolution du sel (NaCl), mesure de la concentration massique C_m, seuil de saturation et vérification de la conservation de la masse sur balance',
      ar: 'ذوبان الملح في الماء، حساب التركيز الكتلي C_m، حد الإشباع والتحقق من انحفاظ الكتلة على الميزان',
    },
    hypothesis: {
      fr: 'Lors de la dissolution du sel dans l’eau, la masse totale se conserve exactement (m_totale = m_eau + m_soluté). Au-delà de la limite de solubilité s(T), le sel excédentaire ne se dissout plus et forme un dépôt au fond.',
      ar: 'أثناء ذوبان الملح في الماء تنحفظ الكتلة الإجمالية بدقة (كتلة المحلول = كتلة الماء + كتلة المذاب)، وعند تجاوز حد الذوبانية يترسب الملح الزائد في القعر (محلول مشبع).',
    },
    equations: [
      'm_{\\text{totale}} = m_{\\text{eau}} + m_{\\text{soluté}} \\quad (\\text{conservation de la masse})',
      'C_m = \\frac{m_{\\text{dissoute}}}{V} \\quad (\\text{en g/L})',
      'm_{\\max} = s(T) \\cdot V \\quad \\text{avec } s(20^\\circ\\text{C}) = 360\\,\\text{g/L}',
    ],
    assumptions: {
      fr: 'Solvant : eau pure (ρ = 1,00 g/mL), soluté : chlorure de sodium (NaCl) de solubilité s(T) = 360 + 0,4·(T − 20) g/L. Bécher taré sur la balance électronique.',
      ar: 'المذيب ماء خالص (ρ = 1,00 g/mL)، والمذاب ملح الطعام (NaCl) بذوبانية 360 g/L عند 20 °C. الكأس الفارغ مصفّر (TARE) على الميزان الإلكتروني.',
    },
    params: [
      {
        key: 'soluteMass',
        label: { fr: 'Masse de sel ajoutée (NaCl)', ar: 'كتلة الملح المضافة (NaCl)' },
        symbol: 'm_s',
        unit: 'g',
        min: 5,
        max: 120,
        step: 5,
        defaultValue: 30,
      },
      {
        key: 'waterVol',
        label: { fr: 'Volume d’eau (solvant)', ar: 'حجم الماء (المذيب)' },
        symbol: 'V',
        unit: 'mL',
        min: 100,
        max: 500,
        step: 25,
        defaultValue: 200,
      },
      {
        key: 'temp',
        label: { fr: 'Température de l’eau', ar: 'درجة حرارة الماء' },
        symbol: 'T',
        unit: '°C',
        min: 10,
        max: 80,
        step: 5,
        defaultValue: 20,
      },
    ],
    scenarios: [
      {
        id: 'dis-diluted',
        label: { fr: 'Solution diluée (15 g / 250 mL)', ar: 'محلول مخفف (15 g في 250 mL)' },
        description: {
          fr: 'Tout le sel se dissout totalement (C_m = 60 g/L) et la balance affiche exactement 265,0 g.',
          ar: 'يذوب الملح بالكامل (C_m = 60 g/L) ويعرض الميزان 265,0 g بدقة.',
        },
        params: { soluteMass: 15, waterVol: 250, temp: 20 },
      },
      {
        id: 'dis-saturated-100',
        label: { fr: 'Saturation dépassée (60 g / 100 mL)', ar: 'تجاوز الإشباع (60 g في 100 mL)' },
        description: {
          fr: 'Dans 100 mL à 20 °C, seuls 36 g se dissolvent ; 24 g forment un dépôt blanc au fond, mais la masse totale reste 160,0 g !',
          ar: 'في 100 mL عند 20 °C يذوب 36 g فقط ويترسب 24 g في القعر مع بقاء الكتلة الإجمالية 160,0 g.',
        },
        params: { soluteMass: 60, waterVol: 100, temp: 20 },
      },
      {
        id: 'dis-hot-brine',
        label: { fr: 'Eau chaude (80 °C) : solubilité accrue', ar: 'ماء ساخن (80 °C): ارتفاع الذوبانية' },
        description: {
          fr: 'En chauffant à 80 °C, la solubilité de NaCl passe à 384 g/L, permettant de dissoudre davantage de sel.',
          ar: 'عند التسخين إلى 80 °C ترتفع ذوبانية الملح إلى 384 g/L مما يسمح بإذابة كمية أكبر.',
        },
        params: { soluteMass: 75, waterVol: 200, temp: 80 },
      },
    ],
    compute: (params) => {
      const res = computeDissolution(params.soluteMass, params.waterVol, params.temp);

      const cmPts: { x: number; y: number }[] = [];
      const depPts: { x: number; y: number }[] = [];
      for (let m = 0; m <= 120; m += 4) {
        const volL = res.waterVolMl / 1000;
        const mDiss = Math.min(m, res.maxDissolvableG);
        cmPts.push({ x: m, y: Number((mDiss / volL).toFixed(1)) });
        depPts.push({ x: m, y: Number((Math.max(0, m - res.maxDissolvableG) * 4).toFixed(1)) });
      }

      const markers: GraphMarker[] = [
        {
          x: res.soluteMassG,
          label: `m_s = ${res.soluteMassG} g → C_m = ${res.concentrationGL.toFixed(0)} g/L`,
          color: res.saturated ? '#fb7185' : '#38bdf8',
        },
        {
          y: Number(res.solubilityGL.toFixed(0)),
          label: `Solubilité s = ${res.solubilityGL.toFixed(0)} g/L`,
          color: '#f59e0b',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Masse totale (balance)', ar: 'الكتلة الإجمالية (الميزان)' },
            symbol: 'm_tot',
            value: res.totalMassG.toFixed(1),
            unit: 'g',
            accent: 'emerald',
          },
          {
            label: { fr: 'Concentration massique', ar: 'التركيز الكتلي' },
            symbol: 'C_m',
            value: res.concentrationGL.toFixed(1),
            unit: 'g/L',
            accent: res.saturated ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Masse non dissoute (dépôt)', ar: 'الكتلة المترسبة غير الذائبة' },
            symbol: 'm_dép',
            value: res.depositMassG.toFixed(1),
            unit: 'g',
            accent: res.saturated ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'État de la solution', ar: 'حالة المحلول' },
            symbol: 'État',
            value: res.saturated ? 'Saturée' : res.concentrationGL >= 0.45 * res.solubilityGL ? 'Concentrée' : 'Diluée',
            unit: `(s=${res.solubilityGL.toFixed(0)} g/L)`,
            accent: res.saturated ? 'rose' : 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Concentration massique C_m(m_s) et palier de saturation',
            ar: 'التركيز الكتلي C_m بدلالة كتلة الملح وعتبة الإشباع',
          },
          xLabel: 'Masse de sel ajoutée m_s (g)',
          yLabel: 'C_m (g/L)',
          xMin: 0,
          xMax: 120,
          yMin: 0,
          yMax: 420,
          series: [
            { label: `C_m(m_s) dans ${res.waterVolMl} mL`, color: '#38bdf8', data: cmPts },
          ],
          markers,
        },
        statusNote: {
          fr: `Conservation vérifiée : ${res.waterVolMl.toFixed(0)} g (eau) + ${res.soluteMassG.toFixed(0)} g (sel) = ${res.totalMassG.toFixed(1)} g. ${res.regimeFr}.`,
          ar: `انحفاظ الكتلة محقق: ${res.waterVolMl.toFixed(0)} g ماء + ${res.soluteMassG.toFixed(0)} g ملح = ${res.totalMassG.toFixed(1)} g. ${res.regimeAr}.`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. CONDUCTORS-INSULATORS-BENCH — 1AC S2 : Les conducteurs et les isolants
  // ==========================================================================
  {
    id: 'conductors-insulators-bench',
    curriculumId: '1ac-phys-conducteurs-isolants',
    batch: 1,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Les conducteurs et les isolants électriques',
      ar: 'الموصلات والعوازل الكهربائية',
    },
    subtitle: {
      fr: 'Banc testeur de conductivité avec générateur, lampe témoin, ampèremètre et 8 échantillons (métaux, graphite, eau salée, PVC, bois, verre)',
      ar: 'منصة اختبار التوصيل الكهربائي بمولد ومصباح شاهد وأمبيرمتر و8 عينات (فلزات، غرافيت، ماء مالح، بلاستيك، خشب، زجاج)',
    },
    hypothesis: {
      fr: 'Un matériau conducteur (métaux, graphite, eau salée) ferme le circuit et permet à la lampe témoin de s’allumer. Un isolant (plastique PVC, bois sec, verre) bloque le courant (I = 0 A) et la lampe reste éteinte.',
      ar: 'يسمح الموصل (الفلزات، الغرافيت، الماء المالح) بمرور التيار الكهربائي فيضيء المصباح الشاهد، بينما يمنع العازل (البلاستيك، الخشب الجاف، الزجاج) مرور التيار فيبقى المصباح منطفئاً.',
    },
    equations: [
      'I = \\frac{U}{R_{\\text{lampe}} + R_{\\text{éch}}}',
      'R_{\\text{éch}} = \\rho \\cdot \\frac{L}{S}',
      '\\text{Isolant : } R_{\\text{éch}} \\gg R_{\\text{lampe}} \\implies I \\approx 0\\,\\text{A}',
    ],
    assumptions: {
      fr: 'Générateur de tension continue idéale (3 à 12 V), lampe témoin de résistance équivalente 12 Ω, pinces crocodiles de résistance de contact négligeable.',
      ar: 'مولد توتر مستمر مثالي (3 إلى 12 V)، مصباح شاهد مقاومته المكافئة 12 Ω، وملاقط تمساحية ذات مقاومة تلامس مهملة.',
    },
    params: [
      {
        key: 'material',
        label: { fr: 'Échantillon entre les pinces', ar: 'العينة الموضوعة بين الملقطين' },
        symbol: 'Mat',
        unit: '',
        min: 0,
        max: 7,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: CONDUCTIVITY_MATERIALS.map((m, idx) => ({
          value: idx,
          label: { fr: m.nameFr, ar: m.nameAr },
        })),
      },
      {
        key: 'voltage',
        label: { fr: 'Tension du générateur U', ar: 'توتر المولد U' },
        symbol: 'U',
        unit: 'V',
        min: 3,
        max: 12,
        step: 1,
        defaultValue: 6,
      },
      {
        key: 'length',
        label: { fr: 'Longueur de l’échantillon L', ar: 'طول العينة L' },
        symbol: 'L',
        unit: 'cm',
        min: 5,
        max: 30,
        step: 5,
        defaultValue: 15,
      },
    ],
    scenarios: [
      {
        id: 'ci-copper',
        label: { fr: 'Cuivre (bon conducteur, 6 V)', ar: 'النحاس (موصل جيد، 6 V)' },
        description: {
          fr: 'Le cuivre conduit parfaitement le courant (I ≈ 500 mA) : la lampe témoin brille vivement.',
          ar: 'يوصل النحاس التيار بشكل ممتاز (I ≈ 500 mA) فيضيء المصباح بشدة.',
        },
        params: { material: 0, voltage: 6, length: 15 },
      },
      {
        id: 'ci-graphite',
        label: { fr: 'Graphite (conducteur moyen)', ar: 'الغرافيت (موصل متوسط)' },
        description: {
          fr: 'La mine de crayon en graphite conduit le courant mais offre une résistance notable : la lampe brille plus faiblement.',
          ar: 'يوصل الغرافيت التيار لكنه يقاومه قليلاً فتكون إضاءة المصباح متوسطة.',
        },
        params: { material: 3, voltage: 6, length: 15 },
      },
      {
        id: 'ci-pvc-insulator',
        label: { fr: 'Plastique PVC (isolant)', ar: 'بلاستيك PVC (عازل)' },
        description: {
          fr: 'Le PVC bloque totalement le courant électrique (I = 0 mA) : la lampe reste éteinte.',
          ar: 'يمنع البلاستيك مرور التيار الكهربائي تماماً (I = 0 mA) ويبقى المصباح منطفئاً.',
        },
        params: { material: 5, voltage: 6, length: 15 },
      },
      {
        id: 'ci-saline',
        label: { fr: 'Eau salée (conducteur ionique)', ar: 'الماء المالح (موصل أيوني)' },
        description: {
          fr: 'Grâce aux ions Na⁺ et Cl⁻, l’eau salée laisse passer un courant modéré qui allume faiblement la lampe.',
          ar: 'بفضل أيونات الصوديوم والكلورور يسمح الماء المالح بمرور تيار متوسط يضيء المصباح بشكل خافت.',
        },
        params: { material: 4, voltage: 9, length: 15 },
      },
    ],
    compute: (params) => {
      const res = computeConductivityBench(params.material, params.voltage, params.length);

      const samplePts: { x: number; y: number }[] = [];
      const refCuPts: { x: number; y: number }[] = [];
      for (let u = 0; u <= 12; u += 1) {
        const cur = res.material.isConductor
          ? (u / (TEST_BULB_RESISTANCE + res.sampleResistanceOhm)) * 1000
          : 0;
        const refCu = (u / (TEST_BULB_RESISTANCE + 0.02)) * 1000;
        samplePts.push({ x: u, y: Number(cur.toFixed(1)) });
        refCuPts.push({ x: u, y: Number(refCu.toFixed(1)) });
      }

      const markers: GraphMarker[] = [
        {
          x: res.voltageV,
          label: `U = ${res.voltageV} V → I = ${res.currentMa.toFixed(0)} mA`,
          color: res.material.isConductor ? '#22c55e' : '#fb7185',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Classement du matériau', ar: 'تصنيف المادة' },
            symbol: 'Nature',
            value: res.material.isConductor ? 'Conducteur' : 'Isolant',
            unit: '',
            accent: res.material.isConductor ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Intensité mesurée', ar: 'شدة التيار المقاسة' },
            symbol: 'I',
            value: res.currentMa.toFixed(0),
            unit: 'mA',
            accent: res.lampOn ? 'amber' : 'sky',
          },
          {
            label: { fr: 'État de la lampe témoin', ar: 'حالة المصباح الشاهد' },
            symbol: 'Lampe',
            value: !res.lampOn ? 'Éteinte' : res.brightness > 0.6 ? 'Brillante' : 'Faible éclat',
            unit: `${res.bulbPowerW.toFixed(2)} W`,
            accent: res.lampOn ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Résistance échantillon', ar: 'مقاومة العينة' },
            symbol: 'R_éch',
            value: res.material.isConductor ? res.sampleResistanceOhm.toFixed(2) : '> 10⁸',
            unit: 'Ω',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Intensité du courant I(U) : échantillon testé vs cuivre témoin',
            ar: 'شدة التيار I(U): العينة المختبرة مقارنة بالنحاس الشاهد',
          },
          xLabel: 'Tension U (V)',
          yLabel: 'Intensité I (mA)',
          xMin: 0,
          xMax: 12,
          yMin: 0,
          yMax: 1050,
          series: [
            { label: res.material.nameFr, color: res.material.isConductor ? '#22c55e' : '#fb7185', data: samplePts },
            { label: 'Référence Cuivre', color: '#f59e0b', data: refCuPts, dashed: true },
          ],
          markers,
        },
        statusNote: {
          fr: `${res.material.nameFr} (${res.material.categoryFr}) : I = ${res.currentMa.toFixed(0)} mA sous ${res.voltageV} V.`,
          ar: `${res.material.nameAr} (${res.material.categoryAr}): شدة التيار I = ${res.currentMa.toFixed(0)} mA تحت توتر ${res.voltageV} V.`,
        },
      };
    },
  },

  // ==========================================================================
  // 5. TWO-FORCES-EQUILIBRIUM-3AC — 3AC S2 : Équilibre d'un corps soumis à deux forces
  // ==========================================================================
  {
    id: 'two-forces-equilibrium-3ac',
    curriculumId: '3ac-phys-equilibre-corps-deux-forces',
    batch: 3,
    cycle: 'Collège',
    levels: ['3AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Équilibre d’un corps soumis à deux forces',
      ar: 'توازن جسم خاضع لقوتين',
    },
    subtitle: {
      fr: 'Vérification expérimentale des 3 conditions d’équilibre entre deux dynamomètres : même droite d’action, même intensité et sens opposés',
      ar: 'التحقق التجريبي من شروط توازن جسم خفيف بين دينامومترين: نفس خط التأثير ونفس الشدة ومنحيان متعاكسان',
    },
    hypothesis: {
      fr: 'Un solide léger soumis uniquement à deux forces est en équilibre si et seulement si ces deux forces ont la même droite d’action (angle 180°), la même intensité (F₁ = F₂) et des sens opposés, soit une résultante nulle.',
      ar: 'يكون جسم صلب خفيف خاضع لقوتين فقط في حالة توازن إذا وفقط إذا كان للقوتين نفس خط التأثير ونفس الشدة ومنحيان متعاكسان، أي مجموع متجهي منعدم.',
    },
    equations: [
      '\\vec{F}_1 + \\vec{F}_2 = \\vec{0} \\quad (\\text{condition d’équilibre})',
      'F_1 = F_2 \\quad ; \\quad \\theta_{12} = 180^\\circ \\quad (\\text{même droite d’action, sens opposés})',
      '\\|\\vec{R}\\| = \\sqrt{F_1^2 + F_2^2 - 2\\,F_1\\,F_2\\,\\cos(\\Delta\\theta)}',
    ],
    assumptions: {
      fr: 'Plaque légère de masse négligeable (poids P ≪ F₁, F₂), suspendue sans frottement entre deux dynamomètres gradués de 0 à 10 N.',
      ar: 'صفيحة خفيفة ذات وزن مهمل أمام شدتي القوتين، مشدودة بدون احتكاك بين دينامومترين مدرجين من 0 إلى 10 N.',
    },
    params: [
      {
        key: 'f1',
        label: { fr: 'Intensité force gauche F₁', ar: 'شدة القوة اليسرى F₁' },
        symbol: 'F₁',
        unit: 'N',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 5.0,
      },
      {
        key: 'f2',
        label: { fr: 'Intensité force droite F₂', ar: 'شدة القوة اليمنى F₂' },
        symbol: 'F₂',
        unit: 'N',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 5.0,
      },
      {
        key: 'angleOffset',
        label: { fr: 'Écart angulaire de F₂ (Δθ)', ar: 'انحراف زاوية القوة F₂ (Δθ)' },
        symbol: 'Δθ',
        unit: '°',
        min: -45,
        max: 45,
        step: 5,
        defaultValue: 0,
      },
    ],
    scenarios: [
      {
        id: 'tfe-perfect-eq',
        label: { fr: 'Équilibre parfait (5 N / 5 N, 180°)', ar: 'توازن تام (5 N / 5 N، 180°)' },
        description: {
          fr: 'Même droite d’action (Δθ = 0°), même intensité (5,0 N) et sens opposés : résultante R = 0,00 N.',
          ar: 'نفس خط التأثير (Δθ = 0°) ونفس الشدة (5,0 N) ومنحيان متعاكسان: المحصلة R = 0,00 N.',
        },
        params: { f1: 5.0, f2: 5.0, angleOffset: 0 },
      },
      {
        id: 'tfe-unbalanced-mag',
        label: { fr: 'Déséquilibre d’intensité (4 N vs 8 N)', ar: 'اختلال الشدة (4 N مقابل 8 N)' },
        description: {
          fr: 'Même droite d’action mais F₂ > F₁ : la résultante de 4,0 N entraîne la plaque vers la droite.',
          ar: 'نفس خط التأثير لكن F₂ > F₁ فتسحب المحصلة (4,0 N) الصفيحة نحو اليمين.',
        },
        params: { f1: 4.0, f2: 8.0, angleOffset: 0 },
      },
      {
        id: 'tfe-non-collinear',
        label: { fr: 'Non colinéaires (6 N / 6 N, Δθ = 30°)', ar: 'غير مستقيميتين (6 N / 6 N، Δθ = 30°)' },
        description: {
          fr: 'Même si F₁ = F₂ = 6 N, l’angle vaut 150° ≠ 180° : la résultante R = 3,11 N empêche l’équilibre !',
          ar: 'رغم أن F₁ = F₂ = 6 N فإن الزاوية 150° ≠ 180° فتنتج محصلة R = 3,11 N وتفقد الصفيحة توازنها.',
        },
        params: { f1: 6.0, f2: 6.0, angleOffset: 30 },
      },
    ],
    compute: (params) => {
      const res = computeTwoForcesEquilibrium(params.f1, params.f2, params.angleOffset);

      const pts: { x: number; y: number }[] = [];
      for (let d = -45; d <= 45; d += 3) {
        const pt = computeTwoForcesEquilibrium(res.f1, res.f2, d);
        pts.push({ x: d, y: Number(pt.resultantN.toFixed(2)) });
      }

      const markers: GraphMarker[] = [
        {
          x: res.angleOffsetDeg,
          label: `Δθ = ${res.angleOffsetDeg}° → R = ${res.resultantN.toFixed(2)} N`,
          color: res.isEquilibrium ? '#22c55e' : '#f59e0b',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Norme de la résultante', ar: 'شدة المحصلة R' },
            symbol: '‖R‖',
            value: res.resultantN.toFixed(2),
            unit: 'N',
            accent: res.isEquilibrium ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Angle entre F₁ et F₂', ar: 'الزاوية بين F₁ و F₂' },
            symbol: 'θ₁₂',
            value: res.angleBetweenDeg.toFixed(0),
            unit: '°',
            accent: res.isCollinear ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Écart d’intensité |F₁−F₂|', ar: 'فرق الشدتين |F₁−F₂|' },
            symbol: 'ΔF',
            value: Math.abs(res.f1 - res.f2).toFixed(1),
            unit: 'N',
            accent: res.isEqualMag ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Verdict d’équilibre', ar: 'حالة التوازن' },
            symbol: 'État',
            value: res.isEquilibrium ? 'Équilibre' : 'Déséquilibre',
            unit: res.isEquilibrium ? '(R = 0)' : '(mouvement)',
            accent: res.isEquilibrium ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Norme de la résultante ‖F₁ + F₂‖ en fonction de l’écart angulaire Δθ',
            ar: 'شدة المحصلة بدلالة الانحراف الزاوي Δθ',
          },
          xLabel: 'Écart angulaire Δθ (°)',
          yLabel: 'Résultante ‖R‖ (N)',
          xMin: -45,
          xMax: 45,
          yMin: 0,
          yMax: Math.max(8, Number((res.f1 + res.f2).toFixed(0))),
          series: [{ label: '‖F₁ + F₂‖ (N)', color: '#38bdf8', data: pts }],
          markers,
        },
        statusNote: res.isEquilibrium
          ? {
              fr: `Équilibre vérifié : F₁ = F₂ = ${res.f1.toFixed(1)} N, angle = 180°, sens opposés → ‖R‖ = 0,00 N.`,
              ar: `التوازن محقق: F₁ = F₂ = ${res.f1.toFixed(1)} N، الزاوية 180°، منحى متعاكس ← المحصلة منعدمة.`,
            }
          : {
              fr: `Pas d’équilibre (‖R‖ = ${res.resultantN.toFixed(2)} N) : ${!res.isEqualMag ? 'les intensités diffèrent' : 'les droites d’action ne sont pas colinéaires'}.`,
              ar: `عدم توازن (‖R‖ = ${res.resultantN.toFixed(2)} N): ${!res.isEqualMag ? 'الشدتان غير متساويتين' : 'خطا التأثير غير منطبقين'}.`,
            },
      };
    },
  },
];
