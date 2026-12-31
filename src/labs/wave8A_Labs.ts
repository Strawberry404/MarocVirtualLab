import { GraphSeries, LabDefinition } from '../types/lab';

export const G_ROTATION = 9.81; // m/s^2

// ============================================================================
// SHARED PHYSICS & CHEMISTRY COMPUTE HELPERS (exported for Pedagogy & 3D Scene)
// ============================================================================

/** 1. Solid rotation dynamics: pulley (r, J_Delta) driven by hanging mass m */
export function computeSolidRotation(
  massVal: number,
  radiusCmVal: number,
  inertiaJVal: number,
  simTime = 0
) {
  const m = Math.min(2.0, Math.max(0.1, Number.isFinite(massVal) ? massVal : 0.5));
  const rCm = Math.min(20, Math.max(5, Number.isFinite(radiusCmVal) ? radiusCmVal : 10));
  const r = rCm / 100; // meters
  const J = Math.min(0.05, Math.max(0.005, Number.isFinite(inertiaJVal) ? inertiaJVal : 0.015));

  const denom = J + m * r * r;
  const alpha = (m * G_ROTATION * r) / denom; // rad/s^2 (theta double dot)
  const a = r * alpha; // m/s^2
  const tension = m * (G_ROTATION - a); // N
  const weight = m * G_ROTATION; // N
  const torque = tension * r; // N*m

  const tWindow = 2.0; // s
  const safeTime = Number.isFinite(simTime) ? simTime : 0;
  const tCur = ((safeTime % tWindow) + tWindow) % tWindow;
  const omegaNow = alpha * tCur; // rad/s
  const thetaNow = 0.5 * alpha * tCur * tCur; // rad
  const vNow = a * tCur; // m/s

  return {
    m,
    rCm,
    r,
    J,
    alpha,
    a,
    tension,
    weight,
    torque,
    tWindow,
    tCur,
    omegaNow,
    thetaNow,
    vNow,
  };
}

export interface AcidBaseCoupleInfo {
  index: number;
  pKa: number;
  acid: string;
  base: string;
  coupleLabel: string;
  nameFr: string;
  nameAr: string;
  acidColorHex: number;
  midColorHex: number;
  baseColorHex: number;
}

export const ACID_BASE_COUPLES: AcidBaseCoupleInfo[] = [
  {
    index: 0,
    pKa: 4.8,
    acid: 'CH₃COOH',
    base: 'CH₃COO⁻',
    coupleLabel: 'CH₃COOH / CH₃COO⁻',
    nameFr: 'Acide éthanoïque / Ion éthanoate',
    nameAr: 'حمض الإيثانويك / أيون الإيثانوات',
    acidColorHex: 0xf59e0b, // warm amber
    midColorHex: 0x10b981, // emerald transition
    baseColorHex: 0x38bdf8, // sky blue
  },
  {
    index: 1,
    pKa: 9.2,
    acid: 'NH₄⁺',
    base: 'NH₃',
    coupleLabel: 'NH₄⁺ / NH₃',
    nameFr: 'Ion ammonium / Ammoniac',
    nameAr: 'أيون الأمونيوم / الأمونياك',
    acidColorHex: 0xf43f5e, // rose
    midColorHex: 0xa855f7, // violet transition
    baseColorHex: 0x06b6d4, // cyan
  },
  {
    index: 2,
    pKa: 7.0,
    acid: 'HIn (jaune)',
    base: 'In⁻ (bleu)',
    coupleLabel: 'BBT : HIn / In⁻',
    nameFr: 'Bleu de bromothymol (BBT)',
    nameAr: 'أزرق البروموتيمول (BBT)',
    acidColorHex: 0xfacc15, // yellow (pH < 6.0)
    midColorHex: 0x22c55e, // green (pH = 7.0)
    baseColorHex: 0x2563eb, // blue (pH > 7.6)
  },
];

/** 2. Acid-base pKa predominance & distribution fractions alpha(AH), alpha(A-) */
export function computePkaPredominance(coupleVal: number, phVal: number) {
  const idx = Math.round(Math.min(2, Math.max(0, Number.isFinite(coupleVal) ? coupleVal : 0)));
  const info = ACID_BASE_COUPLES[idx] ?? ACID_BASE_COUPLES[0];
  const pH = Math.min(13.0, Math.max(1.0, Number.isFinite(phVal) ? phVal : info.pKa));

  const delta = pH - info.pKa;
  const ratio = Math.pow(10, delta); // [A-] / [AH]
  const alphaAH = 1 / (1 + ratio);
  const alphaA = 1 - alphaAH;
  const pctAH = alphaAH * 100;
  const pctA = alphaA * 100;

  let predominantFr = info.acid;
  let predominantAr = info.acid;
  let zone: 'acid' | 'equal' | 'base' = 'acid';

  if (Math.abs(delta) <= 0.15) {
    zone = 'equal';
    predominantFr = 'Égalité (50 / 50)';
    predominantAr = 'تساوي النوعين';
  } else if (delta > 0) {
    zone = 'base';
    predominantFr = info.base;
    predominantAr = info.base;
  }

  let ratioFormatted: string;
  if (ratio >= 1000 || ratio < 0.001) {
    ratioFormatted = ratio.toExponential(1);
  } else if (ratio >= 10) {
    ratioFormatted = ratio.toFixed(1);
  } else if (ratio >= 0.1) {
    ratioFormatted = ratio.toFixed(2);
  } else {
    ratioFormatted = ratio.toFixed(3);
  }

  return {
    info,
    pH,
    pKa: info.pKa,
    delta,
    ratio,
    ratioFormatted,
    alphaAH,
    alphaA,
    pctAH,
    pctA,
    zone,
    predominantFr,
    predominantAr,
  };
}

export interface EsterPathwayInfo {
  index: number;
  nameFr: string;
  nameAr: string;
  shortFr: string;
  shortAr: string;
  etaMax: number; // %
  tHalfMin: number; // min
  isTotal: boolean;
  isFast: boolean;
  statusFr: string;
  statusAr: string;
}

export const ESTER_PATHWAYS: EsterPathwayInfo[] = [
  {
    index: 0,
    nameFr: 'Acide carboxylique + Alcool (estérification directe)',
    nameAr: 'حمض كربوكسيلي + كحول (أسترة مباشرة)',
    shortFr: 'Acide carboxylique',
    shortAr: 'حمض كربوكسيلي',
    etaMax: 67,
    tHalfMin: 14.0,
    isTotal: false,
    isFast: false,
    statusFr: 'Lente & limitée (67 %)',
    statusAr: 'بطيء ومحدود (67%)',
  },
  {
    index: 1,
    nameFr: 'Anhydride d’acide + Alcool (synthèse totale)',
    nameAr: 'أنهيدريد الحمض + كحول (تصنيع كلي)',
    shortFr: 'Anhydride d’acide',
    shortAr: 'أنهيدريد الحمض',
    etaMax: 100,
    tHalfMin: 2.5,
    isTotal: true,
    isFast: true,
    statusFr: 'Rapide & totale (100 %)',
    statusAr: 'سريع وكلي (100%)',
  },
  {
    index: 2,
    nameFr: 'Saponification (Ester + HO⁻ → RCOO⁻ + R’OH)',
    nameAr: 'التصبن (إستر + HO⁻ → أيون كربوكسيلات + كحول)',
    shortFr: 'Saponification',
    shortAr: 'التصبن',
    etaMax: 100,
    tHalfMin: 12.0,
    isTotal: true,
    isFast: false,
    statusFr: 'Lente & totale (100 %)',
    statusAr: 'بطيء وكلي (100%)',
  },
];

/** 3. Chemical evolution control: carboxylic acid (67%) vs acid anhydride (100%) vs saponification (100%) */
export function computeEsterControl(reagentVal: number, timeMinVal: number) {
  const idx = Math.round(Math.min(2, Math.max(0, Number.isFinite(reagentVal) ? reagentVal : 1)));
  const pathway = ESTER_PATHWAYS[idx] ?? ESTER_PATHWAYS[0];
  const tMin = Math.min(60, Math.max(0, Number.isFinite(timeMinVal) ? timeMinVal : 20));

  const yieldForPathway = (p: EsterPathwayInfo, t: number) => {
    const k = Math.LN2 / p.tHalfMin;
    return p.etaMax * (1 - Math.exp(-k * Math.max(0, t)));
  };

  const etaNow = yieldForPathway(pathway, tMin);
  const etaAcidAt = (t: number) => yieldForPathway(ESTER_PATHWAYS[0], t);
  const etaAnhydrideAt = (t: number) => yieldForPathway(ESTER_PATHWAYS[1], t);
  const etaSaponAt = (t: number) => yieldForPathway(ESTER_PATHWAYS[2], t);

  const etaAcidNow = etaAcidAt(tMin);
  const etaAnhydrideNow = etaAnhydrideAt(tMin);

  return {
    pathway,
    tMin,
    etaNow,
    etaAcidNow,
    etaAnhydrideNow,
    etaAcidAt,
    etaAnhydrideAt,
    etaSaponAt,
  };
}

/** 4. Vector superposition of two magnetic fields B1 and B2 separated by angle alpha */
export function computeMagneticSuperposition(
  b1Val: number,
  b2Val: number,
  angleDegVal: number
) {
  const b1 = Math.min(20, Math.max(1, Number.isFinite(b1Val) ? b1Val : 8));
  const b2 = Math.min(20, Math.max(1, Number.isFinite(b2Val) ? b2Val : 6));
  const alphaDeg = Math.min(180, Math.max(0, Number.isFinite(angleDegVal) ? angleDegVal : 90));
  const alphaRad = (alphaDeg * Math.PI) / 180;

  const bx = b1 + b2 * Math.cos(alphaRad);
  const by = b2 * Math.sin(alphaRad);
  const bRes = Math.sqrt(Math.max(0, b1 * b1 + b2 * b2 + 2 * b1 * b2 * Math.cos(alphaRad)));
  const thetaRad = Math.atan2(by, bx);
  const thetaDeg = (thetaRad * 180) / Math.PI;

  const bMax = b1 + b2;
  const bMin = Math.abs(b1 - b2);
  const bOrtho = Math.sqrt(b1 * b1 + b2 * b2);

  return {
    b1,
    b2,
    alphaDeg,
    alphaRad,
    bx,
    by,
    bRes,
    thetaRad,
    thetaDeg,
    bMax,
    bMin,
    bOrtho,
  };
}

// ============================================================================
// WAVE 8A OFFICIAL LAB DEFINITIONS (2BAC COMPLETION & 1BAC)
// ============================================================================

export const WAVE8_A_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. SOLID ROTATION DYNAMICS (2BAC PC & SM — S2)
  // ==========================================================================
  {
    id: 'solid-rotation-dynamics',
    curriculumId: '2bac-phys-rotation-solide',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P2',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Dynamique de rotation d’un solide (Poulie-Masse)',
      ar: 'ديناميك دوران جسم صلب حول محور ثابت (بكرة-كتلة)',
    },
    subtitle: {
      fr: 'Relation fondamentale de la dynamique en rotation : moment d’inertie J_Δ, accélération angulaire et tension du fil',
      ar: 'العلاقة الأساسية للديناميك في الدوران: عزم القصور J_Δ، التسارع الزاوي وتوتر الخيط',
    },
    hypothesis: {
      fr: 'Lorsqu’une masse m entraîne une poulie de moment d’inertie J_Δ, l’inertie de rotation s’oppose à l’accélération : plus J_Δ est grand, plus θ̈ et a diminuent et plus la tension T du fil se rapproche du poids m·g.',
      ar: 'عندما تجرّ كتلة m بكرة عزم قصورها J_Δ، يقاوم قصور الدوران التسارع: كلما كبر J_Δ نقص التسارع الزاوي θ̈ والخطي a واقترب توتر الخيط T من الوزن m·g.',
    },
    equations: [
      'T · r = J · θ̈',
      'm · g − T = m · a   (a = r · θ̈)',
      'θ̈ = (m · g · r) / (J + m · r²)',
      'T = m · (g − a)   ;   ω(t) = θ̈ · t',
    ],
    assumptions: {
      fr: 'Fil inextensible de masse négligeable ne glissant pas sur la gorge de la poulie ; frottements sur l’axe Δ négligés ; g = 9,81 m/s² ; lâcher sans vitesse initiale (ω₀ = 0).',
      ar: 'خيط غير قابل للامتداد ومهمل الكتلة لا ينزلق على مجرى البكرة؛ الاحتكاكات حول المحور Δ مهملة؛ g = 9,81 m/s²؛ انطلاق بدون سرعة بدئية (ω₀ = 0).',
    },
    params: [
      {
        key: 'mass',
        label: { fr: 'Masse suspendue (m)', ar: 'الكتلة المعلقة (m)' },
        symbol: 'm',
        unit: 'kg',
        min: 0.1,
        max: 2.0,
        step: 0.05,
        defaultValue: 0.5,
      },
      {
        key: 'radius',
        label: { fr: 'Rayon de la poulie (r)', ar: 'شعاع البكرة (r)' },
        symbol: 'r',
        unit: 'cm',
        min: 5,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
      {
        key: 'inertiaJ',
        label: { fr: 'Moment d’inertie (J_Δ)', ar: 'عزم القصور (J_Δ)' },
        symbol: 'J_Δ',
        unit: 'kg·m²',
        min: 0.005,
        max: 0.05,
        step: 0.001,
        defaultValue: 0.015,
      },
    ],
    scenarios: [
      {
        id: 'balanced-pulley',
        label: { fr: 'Poulie standard (0,5 kg · 10 cm)', ar: 'بكرة قياسية (0,5 kg · 10 cm)' },
        description: {
          fr: 'Configuration de référence : θ̈ = 24,5 rad/s², a = 2,45 m/s² et T = 3,68 N < P = 4,91 N.',
          ar: 'الإعداد المرجعي: θ̈ = 24,5 rad/s² و a = 2,45 m/s² و T = 3,68 N < P = 4,91 N.',
        },
        params: { mass: 0.5, radius: 10, inertiaJ: 0.015 },
      },
      {
        id: 'heavy-flywheel',
        label: { fr: 'Volant d’inertie lourd (J_Δ max)', ar: 'دولاب قصور ثقيل (J_Δ أقصى)' },
        description: {
          fr: 'Un fort moment d’inertie freine la rotation (θ̈ faible) et rapproche T du poids m·g.',
          ar: 'يُبطئ عزم القصور الكبير الدوران (θ̈ صغير) ويقرّب توتر الخيط T من الوزن m·g.',
        },
        params: { mass: 0.5, radius: 10, inertiaJ: 0.05 },
      },
      {
        id: 'light-pulley-fast',
        label: { fr: 'Poulie légère & grand rayon', ar: 'بكرة خفيفة وشعاع كبير' },
        description: {
          fr: 'Avec un petit J_Δ et une masse élevée, le couple moteur accélère fortement la poulie.',
          ar: 'بـ J_Δ صغير وكتلة كبيرة، يُسرّع العزم المحرك دوران البكرة بقوة.',
        },
        params: { mass: 1.2, radius: 15, inertiaJ: 0.006 },
      },
    ],
    compute: (params, simTime) => {
      const s = computeSolidRotation(
        params.mass ?? 0.5,
        params.radius ?? 10,
        params.inertiaJ ?? 0.015,
        simTime
      );

      // Reference curve at twice the inertia to visually highlight the slope role of J_Delta
      const sRef = computeSolidRotation(s.m, s.rCm, Math.min(0.05, s.J * 2), 0);

      const omegaPts = [];
      const refPts = [];
      for (let t = 0; t <= s.tWindow + 0.001; t += 0.1) {
        const tRound = Number(t.toFixed(2));
        omegaPts.push({ x: tRound, y: Number((s.alpha * tRound).toFixed(2)) });
        refPts.push({ x: tRound, y: Number((sRef.alpha * tRound).toFixed(2)) });
      }

      const maxOmega = Math.max(20, Math.ceil((s.alpha * s.tWindow) / 10) * 10);

      return {
        outputs: [
          {
            label: { fr: 'Accélération angulaire', ar: 'التسارع الزاوي' },
            symbol: 'θ̈',
            value: s.alpha.toFixed(2),
            unit: 'rad/s²',
            accent: 'sky',
          },
          {
            label: { fr: 'Accélération linéaire', ar: 'التسارع الخطي' },
            symbol: 'a',
            value: s.a.toFixed(2),
            unit: 'm/s²',
            accent: 'emerald',
          },
          {
            label: { fr: 'Tension du fil', ar: 'توتر الخيط' },
            symbol: 'T',
            value: s.tension.toFixed(2),
            unit: 'N',
            accent: 'amber',
          },
          {
            label: { fr: 'Vitesse angulaire ω(t)', ar: 'السرعة الزاوية ω(t)' },
            symbol: 'ω',
            value: s.omegaNow.toFixed(1),
            unit: 'rad/s',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution linéaire de la vitesse angulaire ω(t) = θ̈ · t',
            ar: 'التطور الخطي للسرعة الزاوية ω(t) = θ̈ · t',
          },
          xLabel: 't (s)',
          yLabel: 'ω (rad/s)',
          xMin: 0,
          xMax: s.tWindow,
          yMin: 0,
          yMax: maxOmega,
          series: [
            {
              label: `ω(t) — J_Δ = ${s.J.toFixed(3)} kg·m²`,
              color: '#38bdf8',
              data: omegaPts,
            },
            {
              label: `Réf. inertie accrue (${sRef.J.toFixed(3)} kg·m²)`,
              color: '#fbbf24',
              dashed: true,
              data: refPts,
            },
          ],
          markers: [
            {
              x: Number(s.tCur.toFixed(2)),
              label: `t = ${s.tCur.toFixed(2)} s`,
              color: '#fb7185',
            },
          ],
        },
        statusNote: {
          fr: `Poids P = ${s.weight.toFixed(2)} N > T = ${s.tension.toFixed(2)} N · Couple moteur M_Δ(T) = ${s.torque.toFixed(3)} N·m · Mouvement circulaire uniformément accéléré.`,
          ar: `الوزن P = ${s.weight.toFixed(2)} N > T = ${s.tension.toFixed(2)} N · العزم المحرك M_Δ(T) = ${s.torque.toFixed(3)} N·m · حركة دوران متسارعة بانتظام.`,
        },
      };
    },
  },

  // ==========================================================================
  // 2. ACID-BASE pKa & PREDOMINANCE DIAGRAM (2BAC PC, SVT, SM — S1)
  // ==========================================================================
  {
    id: 'acid-base-pka-predominance',
    curriculumId: '2bac-chim-reactions-acido-basiques',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P2',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Diagramme de prédominance & distribution pKa',
      ar: 'مخطط الهيمنة وتوزيع الأنواع الحمضية-القاعدية (pKa)',
    },
    subtitle: {
      fr: 'Relation d’Henderson-Hasselbalch, fractions α(AH) et α(A⁻), intersection à pH = pKa et zone de virage',
      ar: 'علاقة هندرسون-هاسلبالخ، نسبتا α(AH) و α(A⁻)، نقطة التقاطع pH = pKa ومجال انعطاف الكاشف',
    },
    hypothesis: {
      fr: 'Pour tout couple acide/base AH/A⁻, la forme acide AH prédomine pour pH < pKa, la forme basique A⁻ prédomine pour pH > pKa, et les deux espèces coexistent à parts égales (50 % / 50 %) exactement à pH = pKa.',
      ar: 'بالنسبة لأي مزدوجة حمض/قاعدة AH/A⁻، يهيمن النوع الحمضي AH عند pH < pKa والنوع القاعدي A⁻ عند pH > pKa، بينما يتساويان تماماً (50% / 50%) عند pH = pKa.',
    },
    equations: [
      'pH = pKa + log([A⁻] / [AH])',
      'α(AH) = 1 / (1 + 10^(pH − pKa))',
      'α(A⁻) = 1 − α(AH)',
      'pH = pKa   ⇔   [AH] = [A⁻]   (50 %)',
    ],
    assumptions: {
      fr: 'Solutions aqueuses diluées à 25 °C (pKe = 14) ; les pKa de référence sont 4,8 (CH₃COOH/CH₃COO⁻), 9,2 (NH₄⁺/NH₃) et 7,0 (BBT, zone de virage 6,0–7,6).',
      ar: 'محاليل مائية مخففة عند 25 °C (pKe = 14)؛ قيم pKa المرجعية هي 4,8 (CH₃COOH/CH₃COO⁻) و 9,2 (NH₄⁺/NH₃) و 7,0 (كاشف BBT بمجال انعطاف 6,0–7,6).',
    },
    params: [
      {
        key: 'couple',
        label: { fr: 'Couple acide / base', ar: 'المزدوجة حمض / قاعدة' },
        symbol: 'AH/A⁻',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          {
            value: 0,
            label: {
              fr: 'CH₃COOH / CH₃COO⁻ (pKa = 4,8)',
              ar: 'CH₃COOH / CH₃COO⁻ (pKa = 4,8)',
            },
          },
          {
            value: 1,
            label: {
              fr: 'NH₄⁺ / NH₃ (pKa = 9,2)',
              ar: 'NH₄⁺ / NH₃ (pKa = 9,2)',
            },
          },
          {
            value: 2,
            label: {
              fr: 'BBT : HIn / In⁻ (pKa = 7,0)',
              ar: 'كاشف BBT : HIn / In⁻ (pKa = 7,0)',
            },
          },
        ],
      },
      {
        key: 'ph',
        label: { fr: 'pH de la solution', ar: 'pH المحلول' },
        symbol: 'pH',
        unit: '',
        min: 1.0,
        max: 13.0,
        step: 0.1,
        defaultValue: 4.8,
      },
    ],
    scenarios: [
      {
        id: 'acetic-equivalence-pka',
        label: { fr: 'Point pH = pKa (CH₃COOH, 50/50)', ar: 'نقطة التقاطع pH = pKa (50/50)' },
        description: {
          fr: 'À pH = 4,8 = pKa, les deux courbes α(AH) et α(A⁻) se croisent exactement à 50 %.',
          ar: 'عند pH = 4,8 = pKa يتقاطع المنحنيان α(AH) و α(A⁻) بدقة عند 50%.',
        },
        params: { couple: 0, ph: 4.8 },
      },
      {
        id: 'bbt-transition-green',
        label: { fr: 'BBT teinte sensible (pH = 7,0)', ar: 'اللون الحساس لـ BBT (pH = 7,0)' },
        description: {
          fr: 'Mélange équimolaire de HIn (jaune) et In⁻ (bleu) donnant la teinte verte caractéristique.',
          ar: 'خليط متساوي المولات من HIn (أصفر) و In⁻ (أزرق) يعطي اللون الأخضر المميز.',
        },
        params: { couple: 2, ph: 7.0 },
      },
      {
        id: 'ammonia-basic',
        label: { fr: 'Prédominance NH₃ (pH = 10,5)', ar: 'هيمنة الأمونياك NH₃ (pH = 10,5)' },
        description: {
          fr: 'Pour pH > pKa + 1 = 10,2, la base NH₃ dépasse 95 % des espèces en solution.',
          ar: 'عند pH > pKa + 1 = 10,2 تتجاوز القاعدة NH₃ نسبة 95% من الأنواع في المحلول.',
        },
        params: { couple: 1, ph: 10.5 },
      },
    ],
    compute: (params) => {
      const d = computePkaPredominance(params.couple ?? 0, params.ph ?? 4.8);

      const ahPts = [];
      const aPts = [];
      for (let x = 1.0; x <= 13.001; x += 0.2) {
        const px = Number(x.toFixed(1));
        const r = Math.pow(10, px - d.pKa);
        const fAH = 100 / (1 + r);
        const fA = 100 - fAH;
        ahPts.push({ x: px, y: Number(fAH.toFixed(1)) });
        aPts.push({ x: px, y: Number(fA.toFixed(1)) });
      }

      return {
        outputs: [
          {
            label: { fr: `Fraction acide α(${d.info.acid})`, ar: `نسبة الحمض α(${d.info.acid})` },
            symbol: 'α(AH)',
            value: d.pctAH.toFixed(1),
            unit: '%',
            accent: 'amber',
          },
          {
            label: { fr: `Fraction basique α(${d.info.base})`, ar: `نسبة القاعدة α(${d.info.base})` },
            symbol: 'α(A⁻)',
            value: d.pctA.toFixed(1),
            unit: '%',
            accent: 'sky',
          },
          {
            label: { fr: 'Rapport [A⁻] / [AH]', ar: 'النسبة [A⁻] / [AH]' },
            symbol: '[A⁻]/[AH]',
            value: d.ratioFormatted,
            unit: '',
            accent: 'emerald',
          },
          {
            label: { fr: 'Espèce prédominante', ar: 'النوع المهيمن' },
            symbol: 'Dom.',
            value: d.predominantFr,
            unit: '',
            accent: d.zone === 'acid' ? 'amber' : d.zone === 'base' ? 'sky' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: `Diagramme de distribution — ${d.info.coupleLabel} (pKa = ${d.pKa.toFixed(1)})`,
            ar: `مخطط التوزيع — ${d.info.coupleLabel} (pKa = ${d.pKa.toFixed(1)})`,
          },
          xLabel: 'pH',
          yLabel: 'α (%)',
          xMin: 1,
          xMax: 13,
          yMin: 0,
          yMax: 100,
          series: [
            {
              label: `α(${d.info.acid}) (%)`,
              color: '#f59e0b',
              data: ahPts,
            },
            {
              label: `α(${d.info.base}) (%)`,
              color: '#38bdf8',
              data: aPts,
            },
          ],
          markers: [
            {
              x: d.pKa,
              label: `pKa = ${d.pKa.toFixed(1)}`,
              color: '#34d399',
            },
            {
              x: Number(d.pH.toFixed(1)),
              label: `pH = ${d.pH.toFixed(1)}`,
              color: '#fb7185',
            },
            {
              y: 50,
              label: '50 %',
              color: '#94a3b8',
            },
          ],
        },
        statusNote:
          d.zone === 'equal'
            ? {
                fr: `Intersection exacte pH ≈ pKa (${d.pKa.toFixed(1)}) : [${d.info.acid}] ≈ [${d.info.base}] (50 % / 50 %).`,
                ar: `نقطة التقاطع pH ≈ pKa (${d.pKa.toFixed(1)}): يتساوى تركيزا الحمض والقاعدة المرافقة (50% / 50%).`,
              }
            : d.zone === 'acid'
              ? {
                  fr: `Domaine acide (pH < ${d.pKa.toFixed(1)}) : ${d.info.acid} prédomine à ${d.pctAH.toFixed(1)} %.`,
                  ar: `مجال هيمنة الحمض (pH < ${d.pKa.toFixed(1)}): يهيمن ${d.info.acid} بنسبة ${d.pctAH.toFixed(1)}%.`,
                }
              : {
                  fr: `Domaine basique (pH > ${d.pKa.toFixed(1)}) : ${d.info.base} prédomine à ${d.pctA.toFixed(1)} %.`,
                  ar: `مجال هيمنة القاعدة (pH > ${d.pKa.toFixed(1)}): يهيمن ${d.info.base} بنسبة ${d.pctA.toFixed(1)}%.`,
                },
      };
    },
  },

  // ==========================================================================
  // 3. ANHYDRIDE ESTERIFICATION & SAPONIFICATION CONTROL (2BAC PC & SM — S2)
  // ==========================================================================
  {
    id: 'anhydride-esterification-control',
    curriculumId: '2bac-chim-controle-evolution-systemes',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P2',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Contrôle d’évolution : Anhydride d’acide & Saponification',
      ar: 'التحكم في تطور المجموعات: أنهيدريد الحمض والتصبن',
    },
    subtitle: {
      fr: 'Comparaison cinétique et rendement : estérification limitée (67 %), synthèse par anhydride (rapide et totale 100 %) et saponification',
      ar: 'مقارنة الحركية والمردود: الأسترة المحدودة (67%)، التصنيع بأنهيدريد الحمض (سريع وكلي 100%) والتصبن (كلي)',
    },
    hypothesis: {
      fr: 'En remplaçant l’acide carboxylique par un anhydride d’acide, il ne se forme pas d’eau susceptible d’hydrolyser l’ester : la réaction devient rapide et totale (η → 100 %). De même, l’hydrolyse basique (saponification) est totale.',
      ar: 'عند استبدال الحمض الكربوكسيلي بأنهيدريد الحمض لا يتكون الماء المسبب لحلمأة الإستر، فيصبح التفاعل سريعاً وكلياً (η → 100%). وبالمثل، تكون الحلمأة القاعدية (التصبن) تحولاً كلياً.',
    },
    equations: [
      'RCOOH + R’OH ⇌ RCOOR’ + H₂O   (limitée, 67 %)',
      '(RCO)₂O + R’OH → RCOOR’ + RCOOH   (rapide, 100 %)',
      'RCOOR’ + HO⁻ → RCOO⁻ + R’OH   (saponification, 100 %)',
      'η(t) = x(t) / x_max × 100',
    ],
    assumptions: {
      fr: 'Mélange équimolaire (n₀ = 0,20 mol) à reflux modéré ; alcool primaire de référence ; on néglige les pertes lors de l’extraction finale.',
      ar: 'خليط متساوي المولات (n₀ = 0,20 mol) تحت تسخين بالارتداد؛ كحول أولي مرجعي؛ تُهمل الضياعات أثناء الاستخلاص النهائي.',
    },
    params: [
      {
        key: 'reagent',
        label: { fr: 'Voie de synthèse / réaction', ar: 'مسار التفاعل الكيميائي' },
        symbol: 'Voie',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          {
            value: 0,
            label: {
              fr: 'Acide carboxylique — limitée (67 %)',
              ar: 'حمض كربوكسيلي — محدود (67%)',
            },
          },
          {
            value: 1,
            label: {
              fr: 'Anhydride d’acide — rapide & totale (100 %)',
              ar: 'أنهيدريد الحمض — سريع وكلي (100%)',
            },
          },
          {
            value: 2,
            label: {
              fr: 'Saponification ester + HO⁻ — totale (100 %)',
              ar: 'تصبن إستر + HO⁻ — كلي (100%)',
            },
          },
        ],
      },
      {
        key: 'timeMin',
        label: { fr: 'Durée de réaction (t)', ar: 'مدة التفاعل (t)' },
        symbol: 't',
        unit: 'min',
        min: 0,
        max: 60,
        step: 1,
        defaultValue: 20,
      },
    ],
    scenarios: [
      {
        id: 'anhydride-fast-total',
        label: { fr: 'Voie anhydride à t = 15 min', ar: 'مسار الأنهيدريد عند t = 15 min' },
        description: {
          fr: 'En seulement 15 min, le rendement dépasse 98 % grâce à une réaction rapide et totale.',
          ar: 'خلال 15 دقيقة فقط يتجاوز المردود 98% بفضل التفاعل السريع والكلي.',
        },
        params: { reagent: 1, timeMin: 15 },
      },
      {
        id: 'acid-limited-eq',
        label: { fr: 'Acide carboxylique à t = 60 min', ar: 'حمض كربوكسيلي عند t = 60 min' },
        description: {
          fr: 'Même après 60 min de reflux, l’équilibre acide + alcool reste bloqué sous 67 %.',
          ar: 'حتى بعد 60 دقيقة من التسخين بالارتداد، يظل التوازن محصوراً دون 67%.',
        },
        params: { reagent: 0, timeMin: 60 },
      },
      {
        id: 'saponification-soap',
        label: { fr: 'Saponification (fabrication savon)', ar: 'التصبن (صناعة الصابون)' },
        description: {
          fr: 'Hydrolyse basique lente mais totale (t₁/₂ = 12 min, η → 100 %) formant RCOO⁻.',
          ar: 'حلمأة قاعدية بطيئة لكنها كلية (t₁/₂ = 12 min، η → 100%) لإنتاج الصابون.',
        },
        params: { reagent: 2, timeMin: 45 },
      },
    ],
    compute: (params) => {
      const c = computeEsterControl(params.reagent ?? 1, params.timeMin ?? 20);

      const anhPts = [];
      const acidPts = [];
      const sapPts = [];
      for (let t = 0; t <= 60; t += 2) {
        anhPts.push({ x: t, y: Number(c.etaAnhydrideAt(t).toFixed(1)) });
        acidPts.push({ x: t, y: Number(c.etaAcidAt(t).toFixed(1)) });
        sapPts.push({ x: t, y: Number(c.etaSaponAt(t).toFixed(1)) });
      }

      const series: GraphSeries[] = [
        {
          label: 'Anhydride d’acide (rapide, 100 %)',
          color: '#34d399',
          dashed: c.pathway.index !== 1,
          data: anhPts,
        },
        {
          label: 'Acide carboxylique (limitée, 67 %)',
          color: '#f59e0b',
          dashed: c.pathway.index !== 0,
          data: acidPts,
        },
      ];
      if (c.pathway.index === 2) {
        series.push({
          label: 'Saponification ester + HO⁻ (totale, 100 %)',
          color: '#38bdf8',
          data: sapPts,
        });
      }

      return {
        outputs: [
          {
            label: { fr: 'Rendement η(t)', ar: 'المردود η(t)' },
            symbol: 'η(t)',
            value: c.etaNow.toFixed(1),
            unit: '%',
            accent: c.pathway.isTotal ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Temps de demi-réaction', ar: 'زمن نصف التفاعل' },
            symbol: 't₁/₂',
            value: c.pathway.tHalfMin.toFixed(1),
            unit: 'min',
            accent: 'sky',
          },
          {
            label: { fr: 'Limite théorique', ar: 'المردود النهائي' },
            symbol: 'η_max',
            value: c.pathway.etaMax.toFixed(0),
            unit: '%',
            accent: c.pathway.isTotal ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Nature de la réaction', ar: 'طبيعة التحول' },
            symbol: 'Bilan',
            value: c.pathway.isTotal ? 'Totale' : 'Limitée',
            unit: '',
            accent: c.pathway.isTotal ? 'emerald' : 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Comparaison des rendements η(t) : Anhydride vs Acide carboxylique',
            ar: 'مقارنة المردود η(t): أنهيدريد الحمض مقابل الحمض الكربوكسيلي',
          },
          xLabel: 't (min)',
          yLabel: 'η (%)',
          xMin: 0,
          xMax: 60,
          yMin: 0,
          yMax: 105,
          series,
          markers: [
            {
              x: c.tMin,
              label: `t = ${c.tMin} min`,
              color: '#fb7185',
            },
            {
              y: 67,
              label: 'Éq. acide 67 %',
              color: '#f59e0b',
            },
            {
              y: 100,
              label: 'Totale 100 %',
              color: '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `${c.pathway.nameFr} : ${c.pathway.statusFr} — À t = ${c.tMin} min, η = ${c.etaNow.toFixed(1)} % (contre ${c.etaAcidNow.toFixed(1)} % avec l’acide carboxylique).`,
          ar: `${c.pathway.nameAr}: ${c.pathway.statusAr} — عند t = ${c.tMin} min يبلغ المردود ${c.etaNow.toFixed(1)}% (مقابل ${c.etaAcidNow.toFixed(1)}% بالحمض الكربوكسيلي).`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. MAGNETIC FIELD VECTOR SUPERPOSITION (1BAC Sc. Ex & SM — S2)
  // ==========================================================================
  {
    id: 'magnetic-field-superposition',
    curriculumId: '1bac-phys-champ-magnetique',
    batch: 5,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Superposition de deux champs magnétiques B₁ + B₂',
      ar: 'تراكب مجالين مغناطيسيين B₁ + B₂',
    },
    subtitle: {
      fr: 'Principe de superposition vectorielle, règle du parallélogramme et déviation d’une aiguille aimantée',
      ar: 'مبدأ التراكب المتجهي، قاعدة متوازي الأضلاع وانحراف الإبرة الممغنطة',
    },
    hypothesis: {
      fr: 'En un point M soumis simultanément à deux champs magnétiques B₁ et B₂ faisant un angle α, le champ résultant est la somme vectorielle B = B₁ + B₂ et l’aiguille aimantée s’aligne exactement suivant B.',
      ar: 'في نقطة M خاضعة لمجالين مغناطيسيين B₁ و B₂ يصنعان زاوية α، يكون المجال المحصل هو المجموع المتجهي B = B₁ + B₂ وتصطف الإبرة الممغنطة وفق اتجاه ومنحى B.',
    },
    equations: [
      'B⃗ = B⃗₁ + B⃗₂',
      'B = √(B₁² + B₂² + 2 · B₁ · B₂ · cos(α))',
      'tan(θ) = (B₂ · sin(α)) / (B₁ + B₂ · cos(α))',
      'Si α = 90°   ⇒   B = √(B₁² + B₂²)   et   tan(θ) = B₂ / B₁',
    ],
    assumptions: {
      fr: 'Plan horizontal muni d’une aiguille aimantée libre de pivoter sans frottement autour d’un axe vertical ; le champ magnétique terrestre (~0,02 mT) est négligeable devant B₁ et B₂ (1 à 20 mT).',
      ar: 'مستوى أفقي يحتوي على إبرة ممغنطة حرة الدوران دون احتكاك حول محور رأسي؛ المجال المغناطيسي الأرضي (~0,02 mT) مهمل أمام B₁ و B₂ (من 1 إلى 20 mT).',
    },
    params: [
      {
        key: 'b1',
        label: { fr: 'Intensité du champ B₁', ar: 'شدة المجال المغناطيسي B₁' },
        symbol: 'B₁',
        unit: 'mT',
        min: 1,
        max: 20,
        step: 0.5,
        defaultValue: 8,
      },
      {
        key: 'b2',
        label: { fr: 'Intensité du champ B₂', ar: 'شدة المجال المغناطيسي B₂' },
        symbol: 'B₂',
        unit: 'mT',
        min: 1,
        max: 20,
        step: 0.5,
        defaultValue: 6,
      },
      {
        key: 'angleDeg',
        label: { fr: 'Angle α entre B₁ et B₂', ar: 'الزاوية α بين B₁ و B₂' },
        symbol: 'α',
        unit: '°',
        min: 0,
        max: 180,
        step: 5,
        defaultValue: 90,
      },
    ],
    scenarios: [
      {
        id: 'orthogonal-345',
        label: { fr: 'Champs orthogonaux (8 mT & 6 mT)', ar: 'مجالان متعامدان (8 mT و 6 mT)' },
        description: {
          fr: 'À α = 90°, Pythagore donne B = √(8² + 6²) = 10,0 mT et θ = 36,9°.',
          ar: 'عند α = 90° تعطي مبرهنة فيتاغورس B = √(8² + 6²) = 10,0 mT و θ = 36,9°.',
        },
        params: { b1: 8, b2: 6, angleDeg: 90 },
      },
      {
        id: 'parallel-reinforce',
        label: { fr: 'Même sens (α = 0°, B = B₁ + B₂)', ar: 'نفس المنحى (α = 0°، B = B₁ + B₂)' },
        description: {
          fr: 'Les deux vecteurs s’additionnent directement : intensité maximale B = 14,0 mT.',
          ar: 'تتجمع الشدتان مباشرة فتبلغ شدة المجال المحصل قيمتها القصوى B = 14,0 mT.',
        },
        params: { b1: 8, b2: 6, angleDeg: 0 },
      },
      {
        id: 'antiparallel-cancel',
        label: { fr: 'Sens opposés (α = 180°, annulation)', ar: 'منحيان متعاكسان (α = 180°، انعدام)' },
        description: {
          fr: 'Deux champs égaux et opposés (10 mT et 10 mT à 180°) s’annulent mutuellement : B = 0 mT.',
          ar: 'مجالان متساويان ومتعاكسان (10 mT عند 180°) يلغي أحدهما الآخر: B = 0 mT.',
        },
        params: { b1: 10, b2: 10, angleDeg: 180 },
      },
    ],
    compute: (params) => {
      const m = computeMagneticSuperposition(
        params.b1 ?? 8,
        params.b2 ?? 6,
        params.angleDeg ?? 90
      );

      const curvePts = [];
      for (let ang = 0; ang <= 180; ang += 5) {
        const rad = (ang * Math.PI) / 180;
        const val = Math.sqrt(
          Math.max(0, m.b1 * m.b1 + m.b2 * m.b2 + 2 * m.b1 * m.b2 * Math.cos(rad))
        );
        curvePts.push({ x: ang, y: Number(val.toFixed(2)) });
      }

      const yMax = Math.max(20, Math.ceil((m.bMax + 2) / 5) * 5);

      return {
        outputs: [
          {
            label: { fr: 'Norme résultante B', ar: 'شدة المجال المحصل B' },
            symbol: 'B',
            value: m.bRes.toFixed(2),
            unit: 'mT',
            accent: 'sky',
          },
          {
            label: { fr: 'Déviation de l’aiguille', ar: 'زاوية انحراف الإبرة' },
            symbol: 'θ',
            value: m.thetaDeg.toFixed(1),
            unit: '°',
            accent: 'emerald',
          },
          {
            label: { fr: 'Composante Bx', ar: 'المركبة Bx' },
            symbol: 'Bx',
            value: m.bx.toFixed(2),
            unit: 'mT',
            accent: 'amber',
          },
          {
            label: { fr: 'Composante By', ar: 'المركبة By' },
            symbol: 'By',
            value: m.by.toFixed(2),
            unit: 'mT',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Variation de la norme résultante B(α) de 0° à 180°',
            ar: 'تغير شدة المجال المحصل B(α) بين 0° و 180°',
          },
          xLabel: 'α (°)',
          yLabel: 'B (mT)',
          xMin: 0,
          xMax: 180,
          yMin: 0,
          yMax,
          series: [
            {
              label: `B(α) pour B₁ = ${m.b1.toFixed(1)} mT, B₂ = ${m.b2.toFixed(1)} mT`,
              color: '#38bdf8',
              data: curvePts,
            },
            {
              label: `Orthogonal √(B₁² + B₂²) = ${m.bOrtho.toFixed(1)} mT`,
              color: '#fbbf24',
              dashed: true,
              data: [
                { x: 0, y: Number(m.bOrtho.toFixed(2)) },
                { x: 180, y: Number(m.bOrtho.toFixed(2)) },
              ],
            },
          ],
          markers: [
            {
              x: m.alphaDeg,
              label: `α = ${m.alphaDeg}°`,
              color: '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `Superposition : B_min = |B₁ − B₂| = ${m.bMin.toFixed(1)} mT (180°) · B_max = B₁ + B₂ = ${m.bMax.toFixed(1)} mT (0°) · Aiguille orientée à θ = ${m.thetaDeg.toFixed(1)}°.`,
          ar: `التراكب المتجهي: B_min = |B₁ − B₂| = ${m.bMin.toFixed(1)} mT (180°) · B_max = B₁ + B₂ = ${m.bMax.toFixed(1)} mT (0°) · الإبرة موجهة عند θ = ${m.thetaDeg.toFixed(1)}°.`,
        },
      };
    },
  },
];
