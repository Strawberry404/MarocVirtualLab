import { GraphData, LabDefinition } from '../types/lab';

// ============================================================================
// PHYSICAL CONSTANTS & SHARED PURE COMPUTE HELPERS — WAVE 9C (TC & 1BAC)
// ============================================================================

export const G_EARTH_9C = 9.81; // N·kg^-1
export const E_CHARGE_9C = 1.6e-19; // C
export const AMMETER_CALIBRES_9C = [0.1, 0.5, 1.0, 3.0] as const; // A
export const AMMETER_DIVISIONS_9C = 100;
export const CIRCLE_RADIUS_9C = 0.8; // m (for circular trajectory mode)
export const SCREEN_TO_OBJ_CM_9C = 40; // cm (fixed diaphragm-to-object plane distance)

export function clampNum(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

// ----------------------------------------------------------------------------
// 1. Mechanical Actions & Friction Helper
// ----------------------------------------------------------------------------
export interface MechanicalActionsResult {
  mass: number;
  angleDeg: number;
  angleRad: number;
  mu: number;
  weight: number;
  rn: number;
  pt: number;
  rtMax: number;
  rt: number;
  rTotal: number;
  phiDeg: number;
  reactionTiltDeg: number;
  isSliding: boolean;
  accel: number;
}

export function computeMechanicalActions(
  params: Record<string, number>
): MechanicalActionsResult {
  const mass = clampNum(params.mass ?? 2.0, 0.5, 5.0);
  const angleDeg = clampNum(params.angle ?? 20, 0, 40);
  const mu = clampNum(params.mu ?? 0.36, 0.0, 0.8);

  const angleRad = (angleDeg * Math.PI) / 180;
  const weight = mass * G_EARTH_9C;
  const rn = weight * Math.cos(angleRad);
  const pt = weight * Math.sin(angleRad);
  const rtMax = mu * rn;
  const phiDeg = (Math.atan(mu) * 180) / Math.PI;

  const isSliding = angleDeg > 0 && Math.tan(angleRad) > mu + 1e-6;
  const rt = isSliding ? rtMax : pt;
  const rTotal = Math.hypot(rn, rt);
  const reactionTiltDeg = rn > 1e-6 ? (Math.atan(rt / rn) * 180) / Math.PI : 0;
  const accel = isSliding ? Math.max(0, G_EARTH_9C * (Math.sin(angleRad) - mu * Math.cos(angleRad))) : 0;

  return {
    mass,
    angleDeg,
    angleRad,
    mu,
    weight,
    rn,
    pt,
    rtMax,
    rt,
    rTotal,
    phiDeg,
    reactionTiltDeg,
    isSliding,
    accel,
  };
}

// ----------------------------------------------------------------------------
// 2. Motion & Chronophotography Helper
// ----------------------------------------------------------------------------
export interface StrobePoint {
  index: number;
  t: number;
  s: number;
  vExact: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
}

export interface MotionTrajectoriesResult {
  mode: number; // 0 = Rectiligne, 1 = Circulaire
  v0: number;
  accel: number;
  tauMs: number;
  tauS: number;
  points: StrobePoint[];
  vMean: number;
  vInst2: number;
  vInst4: number;
  totalDist: number;
  totalTime: number;
  omega0: number;
  periodS: number;
  nature: 'uniform' | 'accelerated' | 'decelerated';
}

export function evalArcMotion(v0: number, accel: number, t: number): { s: number; v: number } {
  const safeT = Math.max(0, t);
  if (accel < -1e-6) {
    const tStop = -v0 / accel;
    if (safeT >= tStop) {
      return { s: v0 * tStop + 0.5 * accel * tStop * tStop, v: 0 };
    }
  }
  const s = v0 * safeT + 0.5 * accel * safeT * safeT;
  const v = Math.max(0, v0 + accel * safeT);
  return { s, v };
}

export function computeMotionTrajectories(
  params: Record<string, number>
): MotionTrajectoriesResult {
  const mode = Math.round(clampNum(params.mode ?? 0, 0, 1));
  const v0 = clampNum(params.v0 ?? 2.0, 0.5, 5.0);
  const accel = clampNum(params.accel ?? 0.8, -1.5, 2.0);
  const tauMs = clampNum(params.tauMs ?? 80, 40, 120);
  const tauS = tauMs / 1000;

  const points: StrobePoint[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i * tauS;
    const { s, v } = evalArcMotion(v0, accel, t);
    if (mode === 0) {
      points.push({ index: i, t, s, vExact: v, x: s, z: 0, vx: v, vz: 0 });
    } else {
      const theta = s / CIRCLE_RADIUS_9C;
      const x = CIRCLE_RADIUS_9C * Math.cos(theta);
      const z = CIRCLE_RADIUS_9C * Math.sin(theta);
      const vx = -v * Math.sin(theta);
      const vz = v * Math.cos(theta);
      points.push({ index: i, t, s, vExact: v, x, z, vx, vz });
    }
  }

  const totalTime = 8 * tauS;
  const totalDist = points[8].s - points[0].s;
  const vMean = totalTime > 1e-6 ? totalDist / totalTime : v0;
  const vInst2 = (points[3].s - points[1].s) / (2 * tauS);
  const vInst4 = (points[5].s - points[3].s) / (2 * tauS);
  const omega0 = v0 / CIRCLE_RADIUS_9C;
  const periodS = (2 * Math.PI * CIRCLE_RADIUS_9C) / Math.max(v0, 0.1);

  const nature: 'uniform' | 'accelerated' | 'decelerated' =
    Math.abs(accel) < 0.05 ? 'uniform' : accel > 0 ? 'accelerated' : 'decelerated';

  return {
    mode,
    v0,
    accel,
    tauMs,
    tauS,
    points,
    vMean,
    vInst2,
    vInst4,
    totalDist,
    totalTime,
    omega0,
    periodS,
    nature,
  };
}

// ----------------------------------------------------------------------------
// 3. DC Current, Free Electrons & Analog Ammeter Helper
// ----------------------------------------------------------------------------
export interface DcCurrentResult {
  current: number;
  duration: number;
  calibreIdx: number;
  calibreA: number;
  chargeC: number;
  nElectrons: number;
  nElectrons19: number; // in units of 10^19
  isOverload: boolean;
  nDivisions: number;
  optimalCalibreA: number;
  optimalCalibreIdx: number;
  isOptimalCalibre: boolean;
  deltaI: number;
  relPrecisionPct: number;
  mAhEquivalent: number;
}

export function computeDcCurrentElectrons(
  params: Record<string, number>
): DcCurrentResult {
  const current = clampNum(params.current ?? 0.75, 0.05, 2.5);
  const duration = clampNum(params.duration ?? 20, 1, 60);
  const calibreIdx = Math.round(clampNum(params.calibre ?? 2, 0, 3));
  const calibreA = AMMETER_CALIBRES_9C[calibreIdx];

  const chargeC = current * duration;
  const nElectrons = chargeC / E_CHARGE_9C;
  const nElectrons19 = nElectrons / 1e19;

  const isOverload = current > calibreA + 1e-6;
  const nDivisions = isOverload
    ? AMMETER_DIVISIONS_9C + 6
    : (current / calibreA) * AMMETER_DIVISIONS_9C;

  let optimalCalibreIdx = AMMETER_CALIBRES_9C.length - 1;
  for (let i = 0; i < AMMETER_CALIBRES_9C.length; i++) {
    if (AMMETER_CALIBRES_9C[i] >= current - 1e-6) {
      optimalCalibreIdx = i;
      break;
    }
  }
  const optimalCalibreA = AMMETER_CALIBRES_9C[optimalCalibreIdx];
  const isOptimalCalibre = calibreIdx === optimalCalibreIdx;

  // Class 1.5 laboratory analog ammeter: ΔI = (classe * C) / 100
  const deltaI = (1.5 * calibreA) / 100;
  const relPrecisionPct = (deltaI / Math.max(current, 0.01)) * 100;
  const mAhEquivalent = (chargeC / 3600) * 1000;

  return {
    current,
    duration,
    calibreIdx,
    calibreA,
    chargeC,
    nElectrons,
    nElectrons19,
    isOverload,
    nDivisions,
    optimalCalibreA,
    optimalCalibreIdx,
    isOptimalCalibre,
    deltaI,
    relPrecisionPct,
    mAhEquivalent,
  };
}

// ----------------------------------------------------------------------------
// 4. Voltage & CRT Oscilloscope Helper
// ----------------------------------------------------------------------------
export interface VoltageOscilloscopeResult {
  uMax: number;
  freq: number;
  sv: number;
  sh: number;
  periodS: number;
  periodMs: number;
  uEff: number;
  uPeakToPeak: number;
  yMaxDiv: number;
  xPeriodDiv: number;
  periodsOnScreen: number;
  isSaturated: boolean;
  isWellFramed: boolean;
}

export function computeVoltageOscilloscope(
  params: Record<string, number>
): VoltageOscilloscopeResult {
  const uMax = clampNum(params.uMax ?? 6.0, 2, 12);
  const freq = clampNum(params.freq ?? 50, 25, 200);
  const sv = clampNum(params.sv ?? 2.0, 1, 5);
  const sh = clampNum(params.sh ?? 5.0, 1, 10);

  const periodS = 1 / freq;
  const periodMs = 1000 / freq;
  const uEff = uMax / Math.SQRT2;
  const uPeakToPeak = 2 * uMax;
  const yMaxDiv = uMax / sv;
  const xPeriodDiv = periodMs / sh;
  const periodsOnScreen = 10 / Math.max(xPeriodDiv, 1e-4);
  const isSaturated = yMaxDiv > 4.0 + 1e-6;
  const isWellFramed = yMaxDiv >= 1.5 && yMaxDiv <= 3.8 && xPeriodDiv >= 2.0 && xPeriodDiv <= 6.0;

  return {
    uMax,
    freq,
    sv,
    sh,
    periodS,
    periodMs,
    uEff,
    uPeakToPeak,
    yMaxDiv,
    xPeriodDiv,
    periodsOnScreen,
    isSaturated,
    isWellFramed,
  };
}

// ----------------------------------------------------------------------------
// 5. Object Visibility & Field-of-View Cone Helper
// ----------------------------------------------------------------------------
export interface ObjectVisibilityResult {
  aperture: number; // cm
  eyeDist: number; // d1 in cm
  d2: number; // cm (40 cm)
  dTotal: number; // d1 + d2 in cm
  objOffset: number; // cm
  lampOn: boolean;
  lVis: number; // cm (Thales: a * D_tot / d1)
  yMax: number; // cm (L_vis / 2)
  fovDeg: number;
  yAtScreen: number; // cm
  inCone: boolean;
  isVisible: boolean;
}

export function computeObjectVisibility(
  params: Record<string, number>
): ObjectVisibilityResult {
  const aperture = clampNum(params.aperture ?? 4.0, 1, 10);
  const eyeDist = clampNum(params.eyeDist ?? 20, 10, 50);
  const objOffset = clampNum(params.objOffset ?? 3.0, -15, 15);
  const lampOn = clampNum(params.lampOn ?? 1, 0, 1) >= 0.5;

  const d2 = SCREEN_TO_OBJ_CM_9C;
  const dTotal = eyeDist + d2;
  const lVis = (aperture * dTotal) / eyeDist;
  const yMax = lVis / 2;
  const fovDeg = (2 * Math.atan(aperture / (2 * eyeDist)) * 180) / Math.PI;
  const yAtScreen = (objOffset * eyeDist) / dTotal;
  const inCone = Math.abs(objOffset) <= yMax + 1e-6;
  const isVisible = lampOn && inCone;

  return {
    aperture,
    eyeDist,
    d2,
    dTotal,
    objOffset,
    lampOn,
    lVis,
    yMax,
    fovDeg,
    yAtScreen,
    inCone,
    isVisible,
  };
}

// ============================================================================
// WAVE 9C — 5 OFFICIAL MOROCCAN CURRICULUM LABS (TC & 1BAC PHYSICS)
// ============================================================================

export const WAVE9_C_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. MECHANICAL-ACTIONS-TYPES (TC — S1 — Mécanique)
  // ==========================================================================
  {
    id: 'mechanical-actions-types',
    curriculumId: 'tc-phys-actions-mecaniques',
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
      fr: "Exemples d'actions mécaniques — Contact, Distance & Frottement",
      ar: 'أمثلة لتأثيرات ميكانيكية — التماس، عن بُعد والاحتكاك',
    },
    subtitle: {
      fr: 'Poids à distance, réaction répartie du support R = R_N + R_T et angle de frottement φ',
      ar: 'الوزن كتأثير عن بُعد، تأثير السطح الموزع R = R_N + R_T وزاوية الاحتكاك φ',
    },
    hypothesis: {
      fr: 'Comment la réaction d’un plan incliné se décompose-t-elle en composantes normale R_N et tangentielle R_T, et à quel angle limite α = φ le bloc commence-t-il à glisser ?',
      ar: 'كيف تتفكك مقاومة السطح المائل إلى مركبتين منظمية R_N ومماسية R_T، وعند أي زاوية حدية α = φ يبدأ الجسم في الانزلاق؟',
    },
    equations: [
      '\\vec{R} = \\vec{R}_N + \\vec{R}_T',
      'R = \\sqrt{R_N^2 + R_T^2}',
      '\\tan(\\varphi) = \\frac{R_T}{R_N} = \\mu',
      'P = m \\cdot g',
      'R_N = m \\cdot g \\cdot \\cos(\\alpha)',
    ],
    assumptions: {
      fr: 'Solide indéformable sur plan incliné rigide (g = 9,81 N/kg) ; frottement sec de Coulomb (μ_s ≈ μ_d = μ) ; résistance de l’air négligée.',
      ar: 'جسم صلب غير قابل للتشويه فوق مستوى مائل صلب (g = 9,81 N/kg)؛ احتكاك جاف وفق نموذج كولوم مع إهمال مقاومة الهواء.',
    },
    params: [
      {
        key: 'mass',
        label: { fr: 'Masse du bloc', ar: 'كتلة الجسم' },
        symbol: 'm',
        unit: 'kg',
        min: 0.5,
        max: 5.0,
        step: 0.1,
        defaultValue: 2.0,
      },
      {
        key: 'angle',
        label: { fr: "Angle d'inclinaison", ar: 'زاوية ميل المستوى' },
        symbol: 'α',
        unit: '°',
        min: 0,
        max: 40,
        step: 1,
        defaultValue: 20,
      },
      {
        key: 'mu',
        label: { fr: 'Coefficient de frottement', ar: 'معامل الاحتكاك' },
        symbol: 'μ',
        unit: '',
        min: 0.0,
        max: 0.8,
        step: 0.02,
        defaultValue: 0.36,
      },
    ],
    scenarios: [
      {
        id: 'rest-friction',
        label: { fr: 'Équilibre avec frottement (α < φ)', ar: 'توازن باحتكاك (α < φ)' },
        description: {
          fr: 'α = 15° inférieur à φ = 26,6° (μ = 0,50) : le bloc reste immobile.',
          ar: 'الزاوية α = 15° أصغر من φ = 26,6° (μ = 0,50): يبقى الجسم في سكون.',
        },
        params: { mass: 2.0, angle: 15, mu: 0.5 },
      },
      {
        id: 'limit-angle',
        label: { fr: 'Limite de glissement (α ≈ φ)', ar: 'حد الانزلاق (α ≈ φ)' },
        description: {
          fr: 'μ = 0,36 ⇒ φ = 19,8° : juste au seuil de glissement à α = 20°.',
          ar: 'μ = 0,36 ⇒ φ = 19,8°: الجسم عند عتبة الانزلاق عند α = 20°.',
        },
        params: { mass: 2.0, angle: 20, mu: 0.36 },
      },
      {
        id: 'smooth-slide',
        label: { fr: 'Plan lisse sans frottement (μ = 0)', ar: 'مستوى أملس بدون احتكاك (μ = 0)' },
        description: {
          fr: 'Sans frottement (R_T = 0), R est purement normale et le bloc accélère.',
          ar: 'بدون احتكاك (R_T = 0) تكون R عمودية تماماً وينزلق الجسم بتسارع.',
        },
        params: { mass: 1.5, angle: 25, mu: 0.0 },
      },
    ],
    compute: (params) => {
      const r = computeMechanicalActions(params);

      // Graph: P_t(α) vs R_T,max(α) and R_N(α) for α in [0, 40°]
      const ptSeries: { x: number; y: number }[] = [];
      const rtMaxSeries: { x: number; y: number }[] = [];
      const rnSeries: { x: number; y: number }[] = [];
      let yMax = r.weight * 1.1;

      for (let deg = 0; deg <= 40; deg += 1) {
        const rad = (deg * Math.PI) / 180;
        const rnVal = r.weight * Math.cos(rad);
        const ptVal = r.weight * Math.sin(rad);
        const rtMaxVal = r.mu * rnVal;
        rnSeries.push({ x: deg, y: Number(rnVal.toFixed(2)) });
        ptSeries.push({ x: deg, y: Number(ptVal.toFixed(2)) });
        rtMaxSeries.push({ x: deg, y: Number(rtMaxVal.toFixed(2)) });
        yMax = Math.max(yMax, rnVal, ptVal, rtMaxVal);
      }

      const graph: GraphData = {
        title: {
          fr: 'Composantes P_t(α), R_N(α) et seuil R_T,max(α)',
          ar: 'المركبات P_t(α) و R_N(α) وحد الاحتكاك R_T,max(α)',
        },
        xLabel: 'α (°)',
        yLabel: 'F (N)',
        xMin: 0,
        xMax: 40,
        yMin: 0,
        yMax: Number((yMax * 1.05).toFixed(1)),
        series: [
          { label: 'R_N = P cos(α)', color: '#38bdf8', data: rnSeries },
          { label: 'P_t = P sin(α)', color: '#fb7185', data: ptSeries },
          { label: 'R_T,max = μ R_N', color: '#fbbf24', data: rtMaxSeries, dashed: true },
        ],
        markers: [
          {
            x: r.angleDeg,
            label: `α=${r.angleDeg.toFixed(0)}°`,
            color: r.isSliding ? '#fb7185' : '#34d399',
          },
          ...(r.phiDeg <= 40
            ? [{ x: Number(r.phiDeg.toFixed(1)), label: `φ=${r.phiDeg.toFixed(1)}°`, color: '#fbbf24' }]
            : []),
        ],
      };

      return {
        outputs: [
          {
            label: { fr: 'Poids (à distance)', ar: 'الوزن (عن بُعد)' },
            symbol: 'P',
            value: r.weight.toFixed(2),
            unit: 'N',
            accent: 'rose',
          },
          {
            label: { fr: 'Réaction normale', ar: 'المركبة المنظمية' },
            symbol: 'R_N',
            value: r.rn.toFixed(2),
            unit: 'N',
            accent: 'sky',
          },
          {
            label: { fr: 'Force de frottement', ar: 'قوة الاحتكاك' },
            symbol: 'R_T',
            value: r.rt.toFixed(2),
            unit: 'N',
            accent: 'amber',
          },
          {
            label: { fr: 'Réaction totale', ar: 'تأثير السطح الكلي' },
            symbol: 'R',
            value: r.rTotal.toFixed(2),
            unit: 'N',
            accent: 'emerald',
          },
          {
            label: { fr: 'Angle de frottement', ar: 'زاوية الاحتكاك' },
            symbol: 'φ',
            value: r.phiDeg.toFixed(1),
            unit: '°',
            accent: 'amber',
          },
          {
            label: { fr: 'Accélération', ar: 'التسارع' },
            symbol: 'a',
            value: r.accel.toFixed(2),
            unit: 'm/s²',
            accent: r.isSliding ? 'rose' : 'emerald',
          },
        ],
        graph,
        statusNote: r.isSliding
          ? {
              fr: `Glissement en cours : α (${r.angleDeg.toFixed(0)}°) > φ (${r.phiDeg.toFixed(1)}°), tan(α) > μ ⇒ a = ${r.accel.toFixed(2)} m/s².`,
              ar: `انزلاق جارٍ: α (${r.angleDeg.toFixed(0)}°) > φ (${r.phiDeg.toFixed(1)}°)، أي tan(α) > μ ⇒ a = ${r.accel.toFixed(2)} m/s².`,
            }
          : {
              fr: `Équilibre statique : α (${r.angleDeg.toFixed(0)}°) ≤ φ (${r.phiDeg.toFixed(1)}°), R compense exactement P (R = ${r.rTotal.toFixed(2)} N).`,
              ar: `توازن سكوني: α (${r.angleDeg.toFixed(0)}°) ≤ φ (${r.phiDeg.toFixed(1)}°)، وتُوازن القوة R الوزن P تماماً (R = ${r.rTotal.toFixed(2)} N).`,
            },
      };
    },
  },

  // ==========================================================================
  // 2. MOTION-TRAJECTORIES-TC (TC — S1 — Mécanique)
  // ==========================================================================
  {
    id: 'motion-trajectories-tc',
    curriculumId: 'tc-phys-mouvement',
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
      fr: 'Le mouvement — Chronophotographie, Trajectoires & Vitesses',
      ar: 'الحركة — التصوير المتتالي، المسارات والسرعات',
    },
    subtitle: {
      fr: 'Table à coussin d’air : trajectoire rectiligne ou circulaire, vitesses v_m et v_i par encadrement',
      ar: 'منضدة ذات وسادة هوائية: مسار مستقيمي أو دائري، السرعة المتوسطة v_m واللحظية v_i بالتأطير',
    },
    hypothesis: {
      fr: 'Comment l’espacement des positions chronophotographiques M₀…M₈ à intervalle τ permet-il d’identifier la nature du mouvement et de calculer la vitesse instantanée v_i ?',
      ar: 'كيف يسمح تباعد المواضع المتتالية M₀…M₈ خلال نفس المدة τ بتحديد طبيعة الحركة وحساب السرعة اللحظية v_i؟',
    },
    equations: [
      'v_m = \\frac{d}{\\Delta t}',
      'v_i = \\frac{M_{i-1}M_{i+1}}{2\\tau}',
      'x(t) = \\frac{1}{2} a \\cdot t^2 + v_0 \\cdot t',
      'v(t) = a \\cdot t + v_0',
      '\\omega = \\frac{v}{R}',
    ],
    assumptions: {
      fr: 'Mobile autoporteur ponctuel sur table à coussin d’air ; référentiel terrestre ; rayon circulaire R = 0,80 m en mode circulaire.',
      ar: 'حامل ذاتي نقطي فوق منضدة ذات وسادة هوائية في مرجع أرضي؛ شعاع المسار الدائري R = 0,80 m في النمط الدائري.',
    },
    params: [
      {
        key: 'mode',
        label: { fr: 'Type de trajectoire', ar: 'نوع المسار' },
        symbol: 'Traj',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Rectiligne (axe Ox)', ar: 'مستقيمية (محور Ox)' } },
          { value: 1, label: { fr: 'Circulaire (R = 0,80 m)', ar: 'دائرية (R = 0,80 m)' } },
        ],
      },
      {
        key: 'v0',
        label: { fr: 'Vitesse initiale', ar: 'السرعة البدئية' },
        symbol: 'v₀',
        unit: 'm/s',
        min: 0.5,
        max: 5.0,
        step: 0.1,
        defaultValue: 2.0,
      },
      {
        key: 'accel',
        label: { fr: 'Accélération', ar: 'التسارع' },
        symbol: 'a',
        unit: 'm/s²',
        min: -1.5,
        max: 2.0,
        step: 0.1,
        defaultValue: 0.8,
      },
      {
        key: 'tauMs',
        label: { fr: 'Intervalle stroboscopique', ar: 'المدة الزمنية الفاصلة' },
        symbol: 'τ',
        unit: 'ms',
        min: 40,
        max: 120,
        step: 10,
        defaultValue: 80,
      },
    ],
    scenarios: [
      {
        id: 'mru',
        label: { fr: 'MRU — Mouvement Rectiligne Uniforme', ar: 'حركة مستقيمية منتظمة (MRU)' },
        description: {
          fr: 'a = 0 m/s² : points M₀…M₈ rigoureusement équidistants, v(t) = cte.',
          ar: 'a = 0 m/s²: المسافات بين المواضع المتتالية متساوية والسرعة ثابتة.',
        },
        params: { mode: 0, v0: 2.5, accel: 0.0, tauMs: 80 },
      },
      {
        id: 'accel-rect',
        label: { fr: 'Mouvement Rectiligne Accéléré', ar: 'حركة مستقيمية متسارعة' },
        description: {
          fr: 'a = +1,6 m/s² : l’écart entre flashes grandit et les flèches v_i s’allongent.',
          ar: 'a = +1,6 m/s²: تزداد المسافة بين النقط وتطول متجهات السرعة v_i.',
        },
        params: { mode: 0, v0: 1.2, accel: 1.6, tauMs: 80 },
      },
      {
        id: 'mcu',
        label: { fr: 'MCU — Mouvement Circulaire Uniforme', ar: 'حركة دائرية منتظمة (MCU)' },
        description: {
          fr: 'Norme v constante mais direction du vecteur vitesse tangentielle changeante.',
          ar: 'منظم السرعة ثابت بينما يتغير اتجاه متجهة السرعة المماسية باستمرار.',
        },
        params: { mode: 1, v0: 2.4, accel: 0.0, tauMs: 60 },
      },
      {
        id: 'decel-rect',
        label: { fr: 'Mouvement Rectiligne Retardé', ar: 'حركة مستقيمية متباطئة' },
        description: {
          fr: 'a = −1,2 m/s² : les points M_i se resserrent progressivement.',
          ar: 'a = −1,2 m/s²: تتقارب المواضع M_i تدريجياً مع تناقص السرعة.',
        },
        params: { mode: 0, v0: 3.0, accel: -1.2, tauMs: 80 },
      },
    ],
    compute: (params) => {
      const m = computeMotionTrajectories(params);

      const sSeries: { x: number; y: number }[] = [];
      const vSeries: { x: number; y: number }[] = [];
      let yMax = 1.0;

      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * m.totalTime;
        const { s, v } = evalArcMotion(m.v0, m.accel, t);
        sSeries.push({ x: Number(t.toFixed(3)), y: Number(s.toFixed(3)) });
        vSeries.push({ x: Number(t.toFixed(3)), y: Number(v.toFixed(3)) });
        yMax = Math.max(yMax, s, v);
      }

      const graph: GraphData = {
        title: {
          fr: 'Lois horaires : abscisse s(t) et vitesse v(t)',
          ar: 'المعادلات الزمنية: الأفصول s(t) والسرعة v(t)',
        },
        xLabel: 't (s)',
        yLabel: 's (m) / v (m/s)',
        xMin: 0,
        xMax: Number(m.totalTime.toFixed(2)),
        yMin: 0,
        yMax: Number((yMax * 1.12).toFixed(2)),
        series: [
          { label: 'v(t) (m/s)', color: '#38bdf8', data: vSeries },
          { label: 's(t) (m)', color: '#34d399', data: sSeries, dashed: true },
        ],
        markers: [
          { x: Number((2 * m.tauS).toFixed(3)), label: 'M₂', color: '#fbbf24' },
          { x: Number((4 * m.tauS).toFixed(3)), label: 'M₄', color: '#f472b6' },
        ],
      };

      const natureFr =
        m.nature === 'uniform'
          ? m.mode === 0
            ? 'Rectiligne Uniforme (MRU)'
            : 'Circulaire Uniforme (MCU)'
          : m.nature === 'accelerated'
          ? m.mode === 0
            ? 'Rectiligne Accéléré'
            : 'Circulaire Accéléré'
          : m.mode === 0
          ? 'Rectiligne Retardé'
          : 'Circulaire Retardé';

      const natureAr =
        m.nature === 'uniform'
          ? m.mode === 0
            ? 'مستقيمية منتظمة (MRU)'
            : 'دائرية منتظمة (MCU)'
          : m.nature === 'accelerated'
          ? m.mode === 0
            ? 'مستقيمية متسارعة'
            : 'دائرية متسارعة'
          : m.mode === 0
          ? 'مستقيمية متباطئة'
          : 'دائرية متباطئة';

      return {
        outputs: [
          {
            label: { fr: 'Vitesse moyenne', ar: 'السرعة المتوسطة' },
            symbol: 'v_m',
            value: m.vMean.toFixed(2),
            unit: 'm/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Vitesse instantanée M₂', ar: 'السرعة اللحظية M₂' },
            symbol: 'v₂',
            value: m.vInst2.toFixed(2),
            unit: 'm/s',
            accent: 'amber',
          },
          {
            label: { fr: 'Vitesse instantanée M₄', ar: 'السرعة اللحظية M₄' },
            symbol: 'v₄',
            value: m.vInst4.toFixed(2),
            unit: 'm/s',
            accent: 'rose',
          },
          {
            label: { fr: 'Distance parcourue (8τ)', ar: 'المسافة المقطوعة (8τ)' },
            symbol: 'd',
            value: m.totalDist.toFixed(2),
            unit: 'm',
            accent: 'emerald',
          },
          {
            label: { fr: m.mode === 1 ? 'Vitesse angulaire ω₀' : 'Durée totale 8τ', ar: m.mode === 1 ? 'السرعة الزاوية ω₀' : 'المدة الكلية 8τ' },
            symbol: m.mode === 1 ? 'ω₀' : 'Δt',
            value: m.mode === 1 ? m.omega0.toFixed(2) : m.totalTime.toFixed(2),
            unit: m.mode === 1 ? 'rad/s' : 's',
            accent: 'sky',
          },
        ],
        graph,
        statusNote: {
          fr: `Nature : ${natureFr} — v₂ = ${m.vInst2.toFixed(2)} m/s, v₄ = ${m.vInst4.toFixed(2)} m/s (τ = ${m.tauMs.toFixed(0)} ms).`,
          ar: `طبيعة الحركة: ${natureAr} — v₂ = ${m.vInst2.toFixed(2)} m/s و v₄ = ${m.vInst4.toFixed(2)} m/s (τ = ${m.tauMs.toFixed(0)} ms).`,
        },
      };
    },
  },

  // ==========================================================================
  // 3. DC-CURRENT-ELECTRONS-TC (TC — S2 — Électricité)
  // ==========================================================================
  {
    id: 'dc-current-electrons-tc',
    curriculumId: 'tc-phys-courant-continu',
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
      fr: 'Le courant électrique continu — Électrons, Charge Q & Ampèremètre',
      ar: 'التيار الكهربائي المستمر — الإلكترونات، الشحنة Q والأمبيرمتر',
    },
    subtitle: {
      fr: 'Double sens (électrons vs conventionnel), quantité d’électricité Q = I·Δt = N·e et lecture I = C·n/n₀',
      ar: 'منحى الإلكترونات عكس المنحى الاصطلاحي، كمية الكهرباء Q = I·Δt = N·e والقراءة I = C·n/n₀',
    },
    hypothesis: {
      fr: 'Quel est le lien entre l’intensité I mesurée à l’ampèremètre à aiguille, le nombre d’électrons libres N traversant le fil de cuivre et le choix du meilleur calibre C ?',
      ar: 'ما العلاقة بين شدة التيار I المقاسة بالأمبيرمتر ذي الإبرة وعدد الإلكترونات الحرة N العابرة للسلك واختيار العيار الأنسب C؟',
    },
    equations: [
      'Q = I \\cdot \\Delta t',
      'Q = N \\cdot e',
      'e = 1.6 \\times 10^{-19} \\text{ C}',
      'I = \\frac{C \\cdot n}{n_0}',
    ],
    assumptions: {
      fr: 'Courant continu permanent dans un conducteur métallique en cuivre ; ampèremètre analogique classe 1,5 à cadran n₀ = 100 divisions.',
      ar: 'تيار كهربائي مستمر ودائم في سلك نحاسي؛ أمبيرمتر تماثلي من الصنف 1,5 بميناء من n₀ = 100 تدريجة.',
    },
    params: [
      {
        key: 'current',
        label: { fr: 'Intensité du courant', ar: 'شدة التيار' },
        symbol: 'I',
        unit: 'A',
        min: 0.05,
        max: 2.5,
        step: 0.05,
        defaultValue: 0.75,
      },
      {
        key: 'duration',
        label: { fr: 'Durée de passage', ar: 'مدة المرور' },
        symbol: 'Δt',
        unit: 's',
        min: 1,
        max: 60,
        step: 1,
        defaultValue: 20,
      },
      {
        key: 'calibre',
        label: { fr: "Calibre de l'ampèremètre", ar: 'عيار الأمبيرمتر' },
        symbol: 'C',
        unit: 'A',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 2,
        type: 'select',
        options: [
          { value: 0, label: { fr: '0,1 A (100 mA)', ar: '0,1 A (100 mA)' } },
          { value: 1, label: { fr: '0,5 A (500 mA)', ar: '0,5 A (500 mA)' } },
          { value: 2, label: { fr: '1,0 A', ar: '1,0 A' } },
          { value: 3, label: { fr: '3,0 A', ar: '3,0 A' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'optimal-1a',
        label: { fr: 'Lecture optimale sur calibre 1 A', ar: 'قراءة مثلى على العيار 1 A' },
        description: {
          fr: 'I = 0,75 A sur C = 1 A ⇒ aiguille à n = 75/100 div (excellente précision).',
          ar: 'I = 0,75 A على العيار 1 A ⇒ الإبرة عند n = 75/100 تدريجة (دقة عالية).',
        },
        params: { current: 0.75, duration: 20, calibre: 2 },
      },
      {
        id: 'overload-alert',
        label: { fr: 'Dépassement de calibre (surcharge !)', ar: 'تجاوز العيار (خطر إتلاف!)' },
        description: {
          fr: 'I = 0,80 A > C = 0,5 A : l’aiguille bute en zone rouge !',
          ar: 'I = 0,80 A > C = 0,5 A: تنحرف الإبرة إلى المنطقة الحمراء!',
        },
        params: { current: 0.8, duration: 15, calibre: 1 },
      },
      {
        id: 'high-current',
        label: { fr: 'Fort courant (2,0 A pendant 60 s)', ar: 'تيار قوي (2,0 A لمدة 60 s)' },
        description: {
          fr: 'Q = 120 C ⇒ N = 7,50 × 10²⁰ électrons libres !',
          ar: 'Q = 120 C ⇒ N = 7,50 × 10²⁰ إلكترون حر!',
        },
        params: { current: 2.0, duration: 60, calibre: 3 },
      },
    ],
    compute: (params) => {
      const c = computeDcCurrentElectrons(params);

      const qCurrent: { x: number; y: number }[] = [];
      const qRefLow: { x: number; y: number }[] = [];
      const qRefHigh: { x: number; y: number }[] = [];
      const yMax = Math.max(150, c.current * 60 * 1.1);

      for (let t = 0; t <= 60; t += 2) {
        qCurrent.push({ x: t, y: Number((c.current * t).toFixed(2)) });
        qRefLow.push({ x: t, y: Number((0.5 * t).toFixed(2)) });
        qRefHigh.push({ x: t, y: Number((2.0 * t).toFixed(2)) });
      }

      const graph: GraphData = {
        title: {
          fr: "Quantité d'électricité Q(t) = I · t",
          ar: 'كمية الكهرباء Q(t) = I · t',
        },
        xLabel: 'Δt (s)',
        yLabel: 'Q (C)',
        xMin: 0,
        xMax: 60,
        yMin: 0,
        yMax: Number(yMax.toFixed(0)),
        series: [
          { label: `I = ${c.current.toFixed(2)} A`, color: '#38bdf8', data: qCurrent },
          { label: 'I = 2,0 A (réf)', color: '#fb7185', data: qRefHigh, dashed: true },
          { label: 'I = 0,5 A (réf)', color: '#34d399', data: qRefLow, dashed: true },
        ],
        markers: [
          {
            x: c.duration,
            label: `Q=${c.chargeC.toFixed(1)}C`,
            color: '#fbbf24',
          },
        ],
      };

      return {
        outputs: [
          {
            label: { fr: "Quantité d'électricité", ar: 'كمية الكهرباء' },
            symbol: 'Q',
            value: c.chargeC.toFixed(2),
            unit: 'C',
            accent: 'sky',
          },
          {
            label: { fr: "Nombre d'électrons (×10¹⁹)", ar: 'عدد الإلكترونات (×10¹⁹)' },
            symbol: 'N',
            value: c.nElectrons19.toFixed(2),
            unit: '×10¹⁹',
            accent: 'amber',
          },
          {
            label: { fr: 'Déviation aiguille (n₀=100)', ar: 'انحراف الإبرة (n₀=100)' },
            symbol: 'n',
            value: c.isOverload ? '>100' : c.nDivisions.toFixed(1),
            unit: 'div',
            accent: c.isOverload ? 'rose' : c.isOptimalCalibre ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Calibre choisi / Optimal', ar: 'العيار المختار / الأمثل' },
            symbol: 'C',
            value: `${c.calibreA.toFixed(1)} / ${c.optimalCalibreA.toFixed(1)}`,
            unit: 'A',
            accent: c.isOverload ? 'rose' : c.isOptimalCalibre ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Incertitude absolue', ar: 'الارتياب المطلق' },
            symbol: 'ΔI',
            value: c.deltaI.toFixed(3),
            unit: 'A',
            accent: 'sky',
          },
        ],
        graph,
        statusNote: c.isOverload
          ? {
              fr: `SURCHARGE ! I = ${c.current.toFixed(2)} A dépasse le calibre C = ${c.calibreA.toFixed(1)} A. Passe immédiatement au calibre ${c.optimalCalibreA.toFixed(1)} A !`,
              ar: `تجاوز العيار! الشدة I = ${c.current.toFixed(2)} A تفوق العيار C = ${c.calibreA.toFixed(1)} A. اختر فوراً العيار ${c.optimalCalibreA.toFixed(1)} A!`,
            }
          : c.isOptimalCalibre
          ? {
              fr: `Calibre optimal (${c.calibreA.toFixed(1)} A) : lecture précise à n = ${c.nDivisions.toFixed(1)}/100 div (ΔI/I = ${c.relPrecisionPct.toFixed(1)} %).`,
              ar: `العيار الأمثل (${c.calibreA.toFixed(1)} A): قراءة دقيقة عند n = ${c.nDivisions.toFixed(1)}/100 تدريجة (الدقة النسبية ${c.relPrecisionPct.toFixed(1)} %).`,
            }
          : {
              fr: `Mesure valide (n = ${c.nDivisions.toFixed(1)}/100 div), mais le calibre ${c.optimalCalibreA.toFixed(1)} A offrirait une meilleure précision.`,
              ar: `القياس سليم (n = ${c.nDivisions.toFixed(1)}/100 تدريجة)، لكن العيار ${c.optimalCalibreA.toFixed(1)} A يمنح دقة أفضل.`,
            },
      };
    },
  },

  // ==========================================================================
  // 4. VOLTAGE-OSCILLOSCOPE-TC (TC — S2 — Électricité)
  // ==========================================================================
  {
    id: 'voltage-oscilloscope-tc',
    curriculumId: 'tc-phys-tension-electrique',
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
      fr: 'La tension électrique — Oscilloscope, Période & Valeur efficace',
      ar: 'التوتر الكهربائي — راسم التذبذب، الدور والقيمة الفعالة',
    },
    subtitle: {
      fr: 'Mesure à l’oscilloscope : sensibilité verticale S_v, balayage S_h, fréquence f = 1/T et U_eff = U_m/√2',
      ar: 'القياس براسم التذبذب: الحساسية الرأسية S_v والكسح الأفقي S_h والتردد f = 1/T والتوتر الفعال U_eff',
    },
    hypothesis: {
      fr: 'Comment les réglages S_v (V/div) et S_h (ms/div) de l’oscilloscope permettent-ils de mesurer avec précision U_m, T, f et la tension efficace U_eff d’un signal sinusoïdal ?',
      ar: 'كيف يتيح ضبط الحساسية الرأسية S_v والكسح الأفقي S_h على راسم التذبذب قياس U_m و T و f والتوتر الفعال U_eff بدقة؟',
    },
    equations: [
      'U_{AB} = V_A - V_B = -U_{BA}',
      'U_m = S_v \\cdot Y_m',
      'T = S_h \\cdot X',
      'f = \\frac{1}{T}',
      'U_{eff} = \\frac{U_m}{\\sqrt{2}}',
    ],
    assumptions: {
      fr: 'Tension alternative sinusoïdale pure u(t) = U_m sin(2πft) ; écran oscilloscope standard 8 div verticales (±4 div) × 10 div horizontales.',
      ar: 'توتر متناوب جيبي خالص u(t) = U_m sin(2πft)؛ شاشة راسم التذبذب القياسية 8 تدريجات رأسية (±4) × 10 أفقية.',
    },
    params: [
      {
        key: 'uMax',
        label: { fr: 'Tension maximale', ar: 'التوتر القصوي' },
        symbol: 'Uₘ',
        unit: 'V',
        min: 2,
        max: 12,
        step: 0.5,
        defaultValue: 6.0,
      },
      {
        key: 'freq',
        label: { fr: 'Fréquence GBF', ar: 'تردد المولد GBF' },
        symbol: 'f',
        unit: 'Hz',
        min: 25,
        max: 200,
        step: 5,
        defaultValue: 50,
      },
      {
        key: 'sv',
        label: { fr: 'Sensibilité verticale', ar: 'الحساسية الرأسية' },
        symbol: 'Sᵥ',
        unit: 'V/div',
        min: 1,
        max: 5,
        step: 0.5,
        defaultValue: 2.0,
      },
      {
        key: 'sh',
        label: { fr: 'Balayage horizontal', ar: 'سرعة الكسح الأفقي' },
        symbol: 'Sₕ',
        unit: 'ms/div',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 5.0,
      },
    ],
    scenarios: [
      {
        id: 'standard-50hz',
        label: { fr: 'Signal 50 Hz bien cadré (ONEE)', ar: 'إشارة 50 Hz مؤطرة جيداً' },
        description: {
          fr: 'U_m = 6 V, f = 50 Hz, S_v = 2 V/div (Y_m = 3 div), S_h = 5 ms/div (X = 4 div).',
          ar: 'U_m = 6 V و f = 50 Hz و S_v = 2 V/div (Y_m = 3 div) و S_h = 5 ms/div (X = 4 div).',
        },
        params: { uMax: 6.0, freq: 50, sv: 2.0, sh: 5.0 },
      },
      {
        id: 'high-freq-125hz',
        label: { fr: 'Haute fréquence (125 Hz, T = 8 ms)', ar: 'تردد مرتفع (125 Hz، T = 8 ms)' },
        description: {
          fr: 'Réduire S_h à 2 ms/div pour étaler une période sur X = 4 divisions.',
          ar: 'تقليص S_h إلى 2 ms/div لعرض دور واحد على X = 4 تدريجات.',
        },
        params: { uMax: 8.0, freq: 125, sv: 2.5, sh: 2.0 },
      },
      {
        id: 'saturated-clip',
        label: { fr: 'Saturation verticale (S_v trop faible)', ar: 'تشبع رأسي (S_v صغير جداً)' },
        description: {
          fr: 'U_m = 10 V avec S_v = 1,5 V/div ⇒ Y_m = 6,7 div > 4 div (signal écrêté).',
          ar: 'U_m = 10 V مع S_v = 1,5 V/div ⇒ Y_m = 6,7 div > 4 div (خروج الإشارة من الشاشة).',
        },
        params: { uMax: 10.0, freq: 50, sv: 1.5, sh: 5.0 },
      },
    ],
    compute: (params) => {
      const o = computeVoltageOscilloscope(params);

      const tWindowMs = 10 * o.sh;
      const waveSeries: { x: number; y: number }[] = [];
      const uEffPos: { x: number; y: number }[] = [];
      const uEffNeg: { x: number; y: number }[] = [];
      const samples = 120;
      const yLimit = Math.max(4 * o.sv, o.uMax * 1.1);

      for (let i = 0; i <= samples; i++) {
        const tMs = (i / samples) * tWindowMs;
        const uVal = o.uMax * Math.sin(2 * Math.PI * o.freq * (tMs / 1000));
        waveSeries.push({ x: Number(tMs.toFixed(2)), y: Number(uVal.toFixed(3)) });
      }
      uEffPos.push({ x: 0, y: Number(o.uEff.toFixed(2)) }, { x: tWindowMs, y: Number(o.uEff.toFixed(2)) });
      uEffNeg.push({ x: 0, y: Number((-o.uEff).toFixed(2)) }, { x: tWindowMs, y: Number((-o.uEff).toFixed(2)) });

      const graph: GraphData = {
        title: {
          fr: `Oscillogramme u(t) sur 10 div (${tWindowMs.toFixed(0)} ms)`,
          ar: `الرسم التذبذبي u(t) على 10 تدريجات (${tWindowMs.toFixed(0)} ms)`,
        },
        xLabel: 't (ms)',
        yLabel: 'u (V)',
        xMin: 0,
        xMax: Number(tWindowMs.toFixed(1)),
        yMin: Number((-yLimit).toFixed(1)),
        yMax: Number(yLimit.toFixed(1)),
        series: [
          { label: 'u(t) (V)', color: '#4ade80', data: waveSeries },
          { label: '+U_eff', color: '#38bdf8', data: uEffPos, dashed: true },
          { label: '−U_eff', color: '#38bdf8', data: uEffNeg, dashed: true },
        ],
        markers:
          o.periodMs <= tWindowMs
            ? [{ x: Number(o.periodMs.toFixed(2)), label: `T=${o.periodMs.toFixed(1)}ms`, color: '#fbbf24' }]
            : [],
      };

      return {
        outputs: [
          {
            label: { fr: 'Tension efficace (Voltmètre)', ar: 'التوتر الفعال (الفولطمتر)' },
            symbol: 'U_eff',
            value: o.uEff.toFixed(2),
            unit: 'V',
            accent: 'sky',
          },
          {
            label: { fr: 'Période T = S_h · X', ar: 'الدور T = S_h · X' },
            symbol: 'T',
            value: o.periodMs.toFixed(1),
            unit: 'ms',
            accent: 'amber',
          },
          {
            label: { fr: 'Amplitude écran (±4 div max)', ar: 'الوسع على الشاشة (±4 div)' },
            symbol: 'Y_m',
            value: o.yMaxDiv.toFixed(2),
            unit: 'div',
            accent: o.isSaturated ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Divisions par période', ar: 'التدريجات لكل دور' },
            symbol: 'X',
            value: o.xPeriodDiv.toFixed(2),
            unit: 'div',
            accent: o.xPeriodDiv >= 2 && o.xPeriodDiv <= 6 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Tension crête-à-crête', ar: 'التوتر قمة إلى قمة' },
            symbol: 'U_pp',
            value: o.uPeakToPeak.toFixed(1),
            unit: 'V',
            accent: 'sky',
          },
        ],
        graph,
        statusNote: o.isSaturated
          ? {
              fr: `Écrêtage vertical ! Y_m = ${o.yMaxDiv.toFixed(1)} div dépasse ±4 div. Augmente S_v (V/div) !`,
              ar: `تشبع رأسي! الوسع Y_m = ${o.yMaxDiv.toFixed(1)} div يتجاوز ±4 تدريجات. قم بزيادة S_v!`,
            }
          : o.isWellFramed
          ? {
              fr: `Cadrage optimal : Y_m = ${o.yMaxDiv.toFixed(2)} div, X = ${o.xPeriodDiv.toFixed(2)} div ⇒ U_m = ${o.uMax.toFixed(1)} V, U_eff = ${o.uEff.toFixed(2)} V, T = ${o.periodMs.toFixed(1)} ms.`,
              ar: `تأطير مثالي: Y_m = ${o.yMaxDiv.toFixed(2)} div و X = ${o.xPeriodDiv.toFixed(2)} div ⇒ U_m = ${o.uMax.toFixed(1)} V و U_eff = ${o.uEff.toFixed(2)} V و T = ${o.periodMs.toFixed(1)} ms.`,
            }
          : {
              fr: `Signal visible (${o.periodsOnScreen.toFixed(1)} périodes). Ajuste S_v ou S_h pour lire Y_m ∈ [1,5 ; 3,8] et X ∈ [2 ; 6] div.`,
              ar: `الإشارة مرئية (${o.periodsOnScreen.toFixed(1)} دور). اضبط S_v أو S_h لجعل Y_m بين 1,5 و 3,8 و X بين 2 و 6 تدريجات.`,
            },
      };
    },
  },

  // ==========================================================================
  // 5. OBJECT-VISIBILITY-CONES (1BAC — S2 — Optique géométrique)
  // ==========================================================================
  {
    id: 'object-visibility-cones',
    curriculumId: '1bac-phys-visibilite-objet',
    batch: 2,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: "Visibilité d'un objet — Champ de vision & Cône lumineux",
      ar: 'قابلية رؤية شيء — مجال الرؤية والمخروط الضوئي',
    },
    subtitle: {
      fr: 'Conditions de visibilité, propagation rectiligne à travers un diaphragme et théorème de Thalès',
      ar: 'شروط رؤية شيء، الانتشار المستقيمي للضوء عبر حجاب ومبرهنة طاليس لحساب مجال الرؤية',
    },
    hypothesis: {
      fr: 'À quelles conditions un œil perçoit-il un point objet A à travers une fente de largeur a, et comment évolue la largeur du champ de vision L_vis lorsque l’œil se rapproche du diaphragme ?',
      ar: 'ما شروط رؤية نقطة مضيئة A عبر فتحة عرضها a، وكيف يتغير عرض مجال الرؤية L_vis عندما تقترب العين من الحجاب؟',
    },
    equations: [
      'L_{vis} = a \\cdot \\frac{D_{tot}}{d_1}',
      'D_{tot} = d_1 + d_2',
      '\\tan(\\frac{\\theta}{2}) = \\frac{a}{2 d_1}',
      '|y_A| \\le \\frac{L_{vis}}{2}',
    ],
    assumptions: {
      fr: 'Milieu transparent, homogène et isotrope (air) ; propagation rectiligne de la lumière ; distance diaphragme–plan objet fixée à d₂ = 40 cm.',
      ar: 'وسط شفاف ومتجانس ومتناحي المناحي (الهواء)؛ انتشار مستقيمي للضوء؛ المسافة بين الحجاب ومستوى الشيء ثابتة d₂ = 40 cm.',
    },
    params: [
      {
        key: 'aperture',
        label: { fr: 'Largeur de la fente', ar: 'عرض الفتحة (الحجاب)' },
        symbol: 'a',
        unit: 'cm',
        min: 1.0,
        max: 10.0,
        step: 0.5,
        defaultValue: 4.0,
      },
      {
        key: 'eyeDist',
        label: { fr: 'Distance œil–diaphragme', ar: 'المسافة عين–حجاب' },
        symbol: 'd₁',
        unit: 'cm',
        min: 10,
        max: 50,
        step: 2,
        defaultValue: 20,
      },
      {
        key: 'objOffset',
        label: { fr: "Position latérale de l'objet", ar: 'إزاحة الشيء الجانبية' },
        symbol: 'y',
        unit: 'cm',
        min: -15,
        max: 15,
        step: 0.5,
        defaultValue: 3.0,
      },
      {
        key: 'lampOn',
        label: { fr: "Éclairage de l'objet", ar: 'إضاءة الشيء' },
        symbol: 'Lampe',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Éteinte (Obscurité)', ar: 'مطفأة (ظلام تام)' } },
          { value: 1, label: { fr: 'Allumée (Diffusant)', ar: 'مضاءة (شيء مضاء)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'visible-inside',
        label: { fr: 'Objet visible dans le cône', ar: 'شيء مرئي داخل المخروط' },
        description: {
          fr: 'a = 4 cm, d₁ = 20 cm ⇒ L_vis = 12 cm (±6 cm) : y = 3 cm est bien visible.',
          ar: 'a = 4 cm و d₁ = 20 cm ⇒ L_vis = 12 cm (±6 cm): الشيء عند y = 3 cm مرئي بوضوح.',
        },
        params: { aperture: 4.0, eyeDist: 20, objOffset: 3.0, lampOn: 1 },
      },
      {
        id: 'blocked-screen',
        label: { fr: 'Hors champ (rayons arrêtés)', ar: 'خارج مجال الرؤية (أشعة محجوبة)' },
        description: {
          fr: 'y = 10 cm > L_vis/2 = 6 cm : l’écran opaque bloque les rayons vers l’œil.',
          ar: 'y = 10 cm > L_vis/2 = 6 cm: الشاشة المعتمة تحجب الأشعة المتجهة نحو العين.',
        },
        params: { aperture: 4.0, eyeDist: 20, objOffset: 10.0, lampOn: 1 },
      },
      {
        id: 'peephole-close',
        label: { fr: 'Œil collé au judas (d₁ = 10 cm)', ar: 'عين قريبة من الفتحة (d₁ = 10 cm)' },
        description: {
          fr: 'En rapprochant l’œil à d₁ = 10 cm, L_vis passe à 20 cm : grand angle !',
          ar: 'بتقريب العين إلى d₁ = 10 cm يتسع مجال الرؤية إلى 20 cm (زاوية واسعة)!',
        },
        params: { aperture: 4.0, eyeDist: 10, objOffset: 9.0, lampOn: 1 },
      },
      {
        id: 'dark-room',
        label: { fr: 'Obscurité totale (Lampe OFF)', ar: 'ظلام تام (المصباح مطفأ)' },
        description: {
          fr: 'Même dans le cône géométrique, sans lumière diffusée l’objet reste invisible.',
          ar: 'حتى داخل المخروط الهندسي، بدون ضوء مشتت يبقى الشيء غير مرئي.',
        },
        params: { aperture: 6.0, eyeDist: 20, objOffset: 0.0, lampOn: 0 },
      },
    ],
    compute: (params) => {
      const v = computeObjectVisibility(params);

      const lVisSeries: { x: number; y: number }[] = [];
      const reqSeries: { x: number; y: number }[] = [];
      const reqWidth = 2 * Math.abs(v.objOffset);
      let yMaxGraph = Math.max(20, reqWidth * 1.15);

      for (let d1 = 10; d1 <= 50; d1 += 1) {
        const lv = (v.aperture * (d1 + v.d2)) / d1;
        lVisSeries.push({ x: d1, y: Number(lv.toFixed(2)) });
        reqSeries.push({ x: d1, y: Number(reqWidth.toFixed(2)) });
        yMaxGraph = Math.max(yMaxGraph, lv);
      }

      const graph: GraphData = {
        title: {
          fr: 'Champ de vision L_vis(d₁) par théorème de Thalès',
          ar: 'عرض مجال الرؤية L_vis(d₁) حسب مبرهنة طاليس',
        },
        xLabel: 'd₁ (cm)',
        yLabel: 'L_vis (cm)',
        xMin: 10,
        xMax: 50,
        yMin: 0,
        yMax: Number((yMaxGraph * 1.08).toFixed(1)),
        series: [
          { label: 'L_vis = a(d₁+d₂)/d₁', color: '#34d399', data: lVisSeries },
          { label: 'Seuil 2|y_A|', color: '#fb7185', data: reqSeries, dashed: true },
        ],
        markers: [
          {
            x: v.eyeDist,
            label: `d₁=${v.eyeDist.toFixed(0)}cm`,
            color: v.isVisible ? '#34d399' : '#fb7185',
          },
        ],
      };

      return {
        outputs: [
          {
            label: { fr: 'Largeur du champ de vision', ar: 'عرض مجال الرؤية' },
            symbol: 'L_vis',
            value: v.lVis.toFixed(1),
            unit: 'cm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Demi-champ (seuil ±y)', ar: 'نصف المجال (±y)' },
            symbol: 'y_max',
            value: v.yMax.toFixed(1),
            unit: 'cm',
            accent: 'sky',
          },
          {
            label: { fr: "Angle d'ouverture", ar: 'زاوية فتح المخروط' },
            symbol: 'θ',
            value: v.fovDeg.toFixed(1),
            unit: '°',
            accent: 'amber',
          },
          {
            label: { fr: 'Distance totale œil–objet', ar: 'المسافة الكلية عين–شيء' },
            symbol: 'D_tot',
            value: v.dTotal.toFixed(0),
            unit: 'cm',
            accent: 'sky',
          },
          {
            label: { fr: 'Verdict visibilité', ar: 'حالة الرؤية' },
            symbol: 'Œil',
            value: v.isVisible ? 'VISIBLE' : 'INVISIBLE',
            unit: '',
            accent: v.isVisible ? 'emerald' : 'rose',
          },
        ],
        graph,
        statusNote: !v.lampOn
          ? {
              fr: 'Objet INVISIBLE (obscurité) : sans source de lumière, aucun rayon n’est diffusé vers l’œil.',
              ar: 'الشيء غير مرئي (ظلام): بدون مصدر ضوئي لا يُشتت أي شعاع نحو العين.',
            }
          : v.inCone
          ? {
              fr: `Objet VISIBLE : |y_A| = ${Math.abs(v.objOffset).toFixed(1)} cm ≤ y_max = ${v.yMax.toFixed(1)} cm et lampe allumée — les rayons traversent la fente jusqu’à l’œil.`,
              ar: `الشيء مرئي: |y_A| = ${Math.abs(v.objOffset).toFixed(1)} cm ≤ y_max = ${v.yMax.toFixed(1)} cm والمصباح مضاء — الأشعة تعبر الفتحة نحو العين.`,
            }
          : {
              fr: `Objet INVISIBLE (hors cône) : |y_A| = ${Math.abs(v.objOffset).toFixed(1)} cm > y_max = ${v.yMax.toFixed(1)} cm — les rayons sont bloqués par l’écran opaque.`,
              ar: `الشيء غير مرئي (خارج المخروط): |y_A| = ${Math.abs(v.objOffset).toFixed(1)} cm > y_max = ${v.yMax.toFixed(1)} cm — الشاشة المعتمة تحجب الأشعة.`,
            },
      };
    },
  },
];
