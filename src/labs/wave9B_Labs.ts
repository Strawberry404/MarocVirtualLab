import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// PURE COMPUTE HELPERS & PHYSICAL CONSTANTS — WAVE 9B (COLLÈGE 2AC)
// ============================================================================

export const RHO_AIR_GL = 1.29; // g/L (masse de 1 L d'air dans les conditions normales 2AC)

export interface AirCompositionResult {
  airVol: number;
  o2Pct: number;
  burnTime: number;
  consumedFrac: number;
  vO2TotalMl: number;
  vO2ConsumedMl: number;
  vO2RemainingMl: number;
  vN2Ml: number;
  vOtherMl: number;
  vWaterRiseMl: number;
  risePct: number;
  massAirG: number;
  flameIntensity: number;
  flameAlive: boolean;
}

export function computeAirComposition(
  airVolRaw: number,
  o2PctRaw: number,
  burnTimeRaw: number
): AirCompositionResult {
  const airVol = Math.max(200, Math.min(1000, Number.isFinite(airVolRaw) ? airVolRaw : 500));
  const o2Pct = Math.max(10, Math.min(40, Number.isFinite(o2PctRaw) ? o2PctRaw : 21));
  const burnTime = Math.max(0, Math.min(30, Number.isFinite(burnTimeRaw) ? burnTimeRaw : 20));

  const norm = 1 - Math.exp(-22 / 5.2);
  const rawConsumed = burnTime <= 0 ? 0 : (1 - Math.exp(-burnTime / 5.2)) / norm;
  const consumedFrac = Math.max(0, Math.min(1, rawConsumed));

  const vO2TotalMl = airVol * (o2Pct / 100);
  const vO2ConsumedMl = vO2TotalMl * consumedFrac;
  const vO2RemainingMl = Math.max(0, vO2TotalMl - vO2ConsumedMl);
  const vOtherMl = airVol * 0.01;
  const vN2Ml = Math.max(0, airVol - vO2TotalMl - vOtherMl);
  const vWaterRiseMl = vO2ConsumedMl;
  const risePct = o2Pct * consumedFrac;
  const massAirG = RHO_AIR_GL * (airVol / 1000);
  const flameIntensity = Math.max(0, 1 - Math.pow(consumedFrac, 1.35));
  const flameAlive = consumedFrac < 0.96;

  return {
    airVol,
    o2Pct,
    burnTime,
    consumedFrac,
    vO2TotalMl,
    vO2ConsumedMl,
    vO2RemainingMl,
    vN2Ml,
    vOtherMl,
    vWaterRiseMl,
    risePct,
    massAirG,
    flameIntensity,
    flameAlive,
  };
}

export interface ChemicalReactionIntroResult {
  reactionType: 0 | 1 | 2;
  progress: number;
  mass: number;
  isChemical: boolean;
  reactantRemainingG: number;
  productFormedG: number;
  totalMassG: number;
  magnetAttractionPct: number;
  co2MassG: number;
  co2VolumeMl: number;
  limewaterCloudinessPct: number;
  newSpeciesCount: number;
}

export function computeChemicalReactionIntro(
  reactionTypeRaw: number,
  progressRaw: number,
  massRaw: number
): ChemicalReactionIntroResult {
  const rtNum = Math.max(0, Math.min(2, Math.round(Number.isFinite(reactionTypeRaw) ? reactionTypeRaw : 0)));
  const reactionType = rtNum as 0 | 1 | 2;
  const progress = Math.max(0, Math.min(100, Number.isFinite(progressRaw) ? progressRaw : 60));
  const mass = Math.max(2, Math.min(20, Number.isFinite(massRaw) ? massRaw : 10));

  const frac = progress / 100;
  const isChemical = reactionType !== 2;
  const reactantRemainingG = mass * (1 - frac);
  const productFormedG = mass * frac;
  const totalMassG = mass; // Loi de conservation de la masse (Lavoisier)

  // Mode 0: Fer + Soufre -> FeS (non magnétique)
  const magnetAttractionPct = reactionType === 0 ? Math.round(100 * (1 - frac)) : 0;

  // Mode 1: Bicarbonate + Vinaigre -> CO2 (25% NaHCO3 dans le mélange, 44/84 g CO2 par g NaHCO3)
  const co2MassG = reactionType === 1 ? mass * 0.25 * (44 / 84) * frac : 0;
  const co2VolumeMl = (co2MassG / 1.96) * 1000; // rho(CO2) ~ 1.96 g/L à 20°C
  const limewaterCloudinessPct = reactionType === 1 ? Math.round(progress) : 0;

  const newSpeciesCount = reactionType === 0 ? (progress > 5 ? 1 : 0) : reactionType === 1 ? (progress > 5 ? 3 : 0) : 0;

  return {
    reactionType,
    progress,
    mass,
    isChemical,
    reactantRemainingG,
    productFormedG,
    totalMassG,
    magnetAttractionPct,
    co2MassG,
    co2VolumeMl,
    limewaterCloudinessPct,
    newSpeciesCount,
  };
}

export interface PetroleumFractionInfo {
  index: number;
  nameFr: string;
  nameAr: string;
  rangeLabel: string;
  colorHex: string;
  colorNum: number;
  yieldPct: number;
  useFr: string;
  useAr: string;
  trayTempC: number;
}

export const PETROLEUM_FRACTIONS: readonly PetroleumFractionInfo[] = [
  {
    index: 0,
    nameFr: 'Gaz (GPL : butane / propane)',
    nameAr: 'غازات (البوتان / البروبان)',
    rangeLabel: '< 40 °C',
    colorHex: '#38bdf8',
    colorNum: 0x38bdf8,
    yieldPct: 12,
    useFr: 'Bouteilles de gaz domestique',
    useAr: 'قنينات الغاز المنزلي',
    trayTempC: 30,
  },
  {
    index: 1,
    nameFr: 'Essence',
    nameAr: 'البنزين',
    rangeLabel: '40–180 °C',
    colorHex: '#fbbf24',
    colorNum: 0xfbbf24,
    yieldPct: 28,
    useFr: 'Carburant automobile & pétrochimie',
    useAr: 'وقود السيارات والبتروكيمياء',
    trayTempC: 110,
  },
  {
    index: 2,
    nameFr: 'Kérosène',
    nameAr: 'الكيروسين',
    rangeLabel: '180–250 °C',
    colorHex: '#34d399',
    colorNum: 0x34d399,
    yieldPct: 18,
    useFr: 'Carburant aviation',
    useAr: 'وقود الطائرات',
    trayTempC: 215,
  },
  {
    index: 3,
    nameFr: 'Gasoil (Diesel)',
    nameAr: 'الغازوال (الديزل)',
    rangeLabel: '250–350 °C',
    colorHex: '#fb923c',
    colorNum: 0xfb923c,
    yieldPct: 24,
    useFr: 'Camions, navires, chauffage',
    useAr: 'الشاحنات والسفن والتدفئة',
    trayTempC: 300,
  },
  {
    index: 4,
    nameFr: 'Bitume (Résidu lourd)',
    nameAr: 'الزفت (القار الثقيل)',
    rangeLabel: '> 350 °C',
    colorHex: '#94a3b8',
    colorNum: 0x94a3b8,
    yieldPct: 18,
    useFr: 'Revêtement des routes (asphalte)',
    useAr: 'تعبيد الطرق (الإسفلت)',
    trayTempC: 380,
  },
] as const;

export interface NaturalSyntheticResult {
  furnaceTemp: number;
  feedRate: number;
  sample: 0 | 1 | 2;
  fraction: PetroleumFractionInfo;
  collectedLmin: number;
  vaporizedPct: number;
  originFr: string;
  originAr: string;
}

export function computeNaturalSynthetic(
  furnaceTempRaw: number,
  feedRateRaw: number,
  sampleRaw: number
): NaturalSyntheticResult {
  const furnaceTemp = Math.max(30, Math.min(400, Number.isFinite(furnaceTempRaw) ? furnaceTempRaw : 210));
  const feedRate = Math.max(10, Math.min(100, Number.isFinite(feedRateRaw) ? feedRateRaw : 50));
  const sampleNum = Math.max(0, Math.min(2, Math.round(Number.isFinite(sampleRaw) ? sampleRaw : 0)));
  const sample = sampleNum as 0 | 1 | 2;

  let fractionIdx = 4;
  if (furnaceTemp < 40) fractionIdx = 0;
  else if (furnaceTemp < 180) fractionIdx = 1;
  else if (furnaceTemp < 250) fractionIdx = 2;
  else if (furnaceTemp <= 350) fractionIdx = 3;
  else fractionIdx = 4;

  const fraction = PETROLEUM_FRACTIONS[fractionIdx];
  const collectedLmin = feedRate * (fraction.yieldPct / 100);
  const vaporizedPct = Math.min(96, Math.max(10, ((furnaceTemp - 20) / 380) * 86 + 10));

  const originFr =
    sample === 0
      ? 'Pétrole brut naturel → Coupes raffinées'
      : sample === 1
      ? 'Molécule identique (C₈H₈O₃) : Naturelle vs Synthétique'
      : 'Polymère synthétique (PE / PVC / Nylon)';
  const originAr =
    sample === 0
      ? 'نفط خام طبيعي ← مشتقات مكرّرة'
      : sample === 1
      ? 'نفس الجزيئة (C₈H₈O₃): طبيعية مقابل صناعية'
      : 'بوليمير صناعي (PE / PVC / نايلون)';

  return {
    furnaceTemp,
    feedRate,
    sample,
    fraction,
    collectedLmin,
    vaporizedPct,
    originFr,
    originAr,
  };
}

export interface LightSourcesReceptorsResult {
  intensity: number;
  distance: number;
  receptor: 0 | 1 | 2;
  useSecondary: 0 | 1;
  albedo: number;
  illuminanceLux: number;
  ldrResistanceOhm: number;
  solarVoltageV: number;
  solarPowerMw: number;
  pupilDiameterMm: number;
}

export function computeLightSourcesReceptors(
  intensityRaw: number,
  distanceRaw: number,
  receptorRaw: number,
  useSecondaryRaw: number
): LightSourcesReceptorsResult {
  const intensity = Math.max(20, Math.min(200, Number.isFinite(intensityRaw) ? intensityRaw : 100));
  const distance = Math.max(0.5, Math.min(4.0, Number.isFinite(distanceRaw) ? distanceRaw : 1.5));
  const receptor = Math.max(0, Math.min(2, Math.round(Number.isFinite(receptorRaw) ? receptorRaw : 0))) as 0 | 1 | 2;
  const useSecondary = Math.round(Number.isFinite(useSecondaryRaw) ? useSecondaryRaw : 0) === 1 ? 1 : 0;

  const albedo = useSecondary === 1 ? 0.45 : 1.0;
  const illuminanceLux = (albedo * intensity) / (distance * distance);

  // LDR: high resistance in darkness (~48 kOhm), drops sharply under strong illumination (~1.5 kOhm)
  const ldrResistanceOhm = 200 + 48000 / (1 + Math.pow(illuminanceLux / 15, 0.85));

  // Solar cell: logarithmic open-circuit voltage saturating near 5.5 V, power proportional to E
  const solarVoltageV = Math.min(6.0, 5.4 * (Math.log(1 + illuminanceLux / 10) / Math.log(1 + 800 / 10)));
  const solarPowerMw = Math.min(850, illuminanceLux * 0.95);

  // Human eye pupil reflex: 7.2 mm in dim light down to 2.0 mm in bright light
  const pupilDiameterMm = Math.max(
    2.0,
    Math.min(7.2, 7.2 - 5.0 * (Math.log(1 + illuminanceLux / 8) / Math.log(1 + 800 / 8)))
  );

  return {
    intensity,
    distance,
    receptor,
    useSecondary,
    albedo,
    illuminanceLux,
    ldrResistanceOhm,
    solarVoltageV,
    solarPowerMw,
    pupilDiameterMm,
  };
}

export type Lens2ACCaseCode = 'reduced' | 'equal' | 'magnified-real' | 'focus' | 'loupe';

export interface ConvergingLens2ACResult {
  fPrime: number;
  dObj: number;
  hObj: number;
  vergenceDioptre: number;
  isAtFocus: boolean;
  isVirtual: boolean;
  oaPrimeCm: number; // finite even at focus (capped at 999)
  gamma: number;
  hImgCm: number;
  caseCode: Lens2ACCaseCode;
  natureFr: string;
  natureAr: string;
}

export function computeConvergingLens2AC(
  fPrimeRaw: number,
  dObjRaw: number,
  hObjRaw: number
): ConvergingLens2ACResult {
  const fPrime = Math.max(5, Math.min(20, Number.isFinite(fPrimeRaw) ? fPrimeRaw : 10));
  const dObj = Math.max(4, Math.min(45, Number.isFinite(dObjRaw) ? dObjRaw : 25));
  const hObj = Math.max(2, Math.min(8, Number.isFinite(hObjRaw) ? hObjRaw : 4));

  const vergenceDioptre = 100 / fPrime;
  const diff = dObj - fPrime;
  const isAtFocus = Math.abs(diff) < 0.25;

  if (isAtFocus) {
    return {
      fPrime,
      dObj,
      hObj,
      vergenceDioptre,
      isAtFocus: true,
      isVirtual: false,
      oaPrimeCm: 999,
      gamma: 0,
      hImgCm: 0,
      caseCode: 'focus',
      natureFr: 'Image à l’infini (rayons émergents parallèles)',
      natureAr: 'صورة في اللانهاية (أشعة منبثقة متوازية)',
    };
  }

  const oaPrimeCm = (dObj * fPrime) / diff; // >0 réel, <0 virtuel
  const gamma = -oaPrimeCm / dObj; // <0 renversée réelle, >0 droite virtuelle
  const hImgCm = gamma * hObj;
  const isVirtual = dObj < fPrime;

  let caseCode: Lens2ACCaseCode;
  let natureFr: string;
  let natureAr: string;

  if (isVirtual) {
    caseCode = 'loupe';
    natureFr = 'Virtuelle, droite, agrandie (Loupe)';
    natureAr = 'وهمية، معتدلة، مكبَّرة (مكبّرة)';
  } else if (Math.abs(dObj - 2 * fPrime) <= 0.5) {
    caseCode = 'equal';
    natureFr = 'Réelle, renversée, même taille (OA = 2f\')';
    natureAr = 'حقيقية، مقلوبة، نفس الطول (OA = 2f\')';
  } else if (dObj > 2 * fPrime) {
    caseCode = 'reduced';
    natureFr = 'Réelle, renversée, réduite (OA > 2f\')';
    natureAr = 'حقيقية، مقلوبة، مصغَّرة (OA > 2f\')';
  } else {
    caseCode = 'magnified-real';
    natureFr = 'Réelle, renversée, agrandie (f\' < OA < 2f\')';
    natureAr = 'حقيقية، مقلوبة، مكبَّرة (f\' < OA < 2f\')';
  }

  return {
    fPrime,
    dObj,
    hObj,
    vergenceDioptre,
    isAtFocus: false,
    isVirtual,
    oaPrimeCm,
    gamma,
    hImgCm,
    caseCode,
    natureFr,
    natureAr,
  };
}

// ============================================================================
// WAVE 9B LAB DEFINITIONS — 5 OFFICIAL MOROCCAN 2AC LABS
// ============================================================================

export const WAVE9_B_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. AIR-COMPOSITION-VOLUME — 2AC S1 : Propriétés de l'air et ses constituants
  // ==========================================================================
  {
    id: 'air-composition-volume',
    curriculumId: '2ac-chim-proprietes-air',
    batch: 4,
    cycle: 'Collège',
    levels: ['2AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Quelques propriétés de l’air et ses constituants',
      ar: 'بعض خصائص الهواء ومكوناته',
    },
    subtitle: {
      fr: 'Expérience de la bougie sous éprouvette graduée (78 % N₂, 21 % O₂, 1 % autres gaz) et masse de 1 L d’air',
      ar: 'تجربة الشمعة تحت مخبار مدرّج (78% ثنائي الأزوت، 21% ثنائي الأكسجين، 1% غازات أخرى) وكتلة لتر واحد من الهواء',
    },
    hypothesis: {
      fr: 'L’air est un mélange homogène de gaz possédant une masse (≈ 1,29 g/L). Lorsqu’une bougie brûle sous une éprouvette retournée sur l’eau colorée, l’eau monte d’environ 1/5 du volume : c’est le volume de dioxygène (21 %) consommé.',
      ar: 'الهواء خليط متجانس من الغازات له كتلة (حوالي 1,29 g/L). عندما تحترق شمعة تحت مخبار منكّس على ماء ملوّن، يصعد الماء بحوالي خمس الحجم (1/5)، وهو حجم ثنائي الأكسجين المستهلك (21%).',
    },
    equations: [
      'V(\\text{O}_2) \\approx \\frac{1}{5}\\,V_{\\text{air}} \\approx 21\\%\\,V_{\\text{air}}',
      'V(\\text{N}_2) \\approx \\frac{4}{5}\\,V_{\\text{air}} \\approx 78\\%\\,V_{\\text{air}}',
      'm_{\\text{air}} = \\rho_{\\text{air}} \\cdot V_{\\text{air}} \\quad (\\rho_{\\text{air}} \\approx 1.29\\,\\text{g/L})',
    ],
    assumptions: {
      fr: 'Air sec à pression atmosphérique normale (1013 hPa). La masse volumique retenue au programme 2AC est 1,29 g/L. Le CO₂ produit se dissout en partie dans l’eau colorée et l’eau remplace le volume de O₂ consommé.',
      ar: 'هواء جاف تحت الضغط الجوي العادي (1013 hPa). الكتلة الحجمية المعتمدة في برنامج الثانية إعدادي هي 1,29 g/L، ويعوّض الماء الصاعد حجم ثنائي الأكسجين المستهلك.',
    },
    params: [
      {
        key: 'airVol',
        label: { fr: 'Volume d’air dans l’éprouvette', ar: 'حجم الهواء في المخبار' },
        symbol: 'V',
        unit: 'mL',
        min: 200,
        max: 1000,
        step: 50,
        defaultValue: 500,
      },
      {
        key: 'o2Pct',
        label: { fr: 'Pourcentage initial de O₂', ar: 'النسبة البدئية لثنائي الأكسجين O₂' },
        symbol: '%O₂',
        unit: '%',
        min: 10,
        max: 40,
        step: 1,
        defaultValue: 21,
      },
      {
        key: 'burnTime',
        label: { fr: 'Durée de combustion', ar: 'مدة الاحتراق' },
        symbol: 't',
        unit: 's',
        min: 0,
        max: 30,
        step: 1,
        defaultValue: 20,
      },
    ],
    scenarios: [
      {
        id: 'air-normal-500',
        label: { fr: 'Air normal (500 mL, fin de combustion)', ar: 'هواء عادي (500 mL، نهاية الاحتراق)' },
        description: {
          fr: 'Dans 500 mL d’air à 21 % de O₂, l’eau monte de 105 mL (≈ 1/5) et la bougie s’éteint.',
          ar: 'في 500 mL من الهواء بنسبة 21% من O₂ يصعد الماء بـ 105 mL (حوالي 1/5) وتنطفئ الشمعة.',
        },
        params: { airVol: 500, o2Pct: 21, burnTime: 26 },
      },
      {
        id: 'air-1litre',
        label: { fr: 'Masse de 1 L d’air (1000 mL)', ar: 'كتلة لتر واحد من الهواء (1000 mL)' },
        description: {
          fr: '1 L d’air pèse environ 1,29 g et contient 210 mL de O₂ et 780 mL de N₂.',
          ar: 'يزن 1 L من الهواء حوالي 1,29 g ويحتوي على 210 mL من O₂ و 780 mL من N₂.',
        },
        params: { airVol: 1000, o2Pct: 21, burnTime: 28 },
      },
      {
        id: 'air-enriched',
        label: { fr: 'Air enrichi en O₂ (35 %)', ar: 'هواء غني بالأكسجين (35%)' },
        description: {
          fr: 'En enrichissant l’air à 35 % de O₂, l’eau monte bien plus haut (35 % du volume) !',
          ar: 'عند إغناء الهواء إلى 35% من O₂ يصعد الماء إلى مستوى أعلى بكثير (35% من الحجم).',
        },
        params: { airVol: 600, o2Pct: 35, burnTime: 26 },
      },
    ],
    compute: (params) => {
      const r = computeAirComposition(params.airVol ?? 500, params.o2Pct ?? 21, params.burnTime ?? 20);

      const waterSeries: { x: number; y: number }[] = [];
      const o2RemSeries: { x: number; y: number }[] = [];
      for (let t = 0; t <= 30; t += 1) {
        const st = computeAirComposition(r.airVol, r.o2Pct, t);
        waterSeries.push({ x: t, y: Number(st.vWaterRiseMl.toFixed(2)) });
        o2RemSeries.push({ x: t, y: Number(st.vO2RemainingMl.toFixed(2)) });
      }

      const yMax = Math.max(50, Math.ceil(r.vO2TotalMl * 1.25));
      const markers: GraphMarker[] = [
        { x: r.burnTime, label: `t = ${r.burnTime.toFixed(0)} s`, color: '#fbbf24' },
        { y: Number(r.vO2TotalMl.toFixed(1)), label: `V(O₂) = ${r.vO2TotalMl.toFixed(0)} mL`, color: '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Montée d’eau (O₂ consommé)', ar: 'صعود الماء (O₂ المستهلك)' },
            symbol: 'V_eau',
            value: `${r.vWaterRiseMl.toFixed(0)} (${r.risePct.toFixed(1)}%)`,
            unit: 'mL',
            accent: 'sky',
          },
          {
            label: { fr: 'Volume de diazote N₂', ar: 'حجم ثنائي الأزوت N₂' },
            symbol: 'V(N₂)',
            value: r.vN2Ml.toFixed(0),
            unit: 'mL',
            accent: 'emerald',
          },
          {
            label: { fr: 'Masse de l’air (1,29 g/L)', ar: 'كتلة الهواء (1,29 g/L)' },
            symbol: 'm_air',
            value: r.massAirG.toFixed(2),
            unit: 'g',
            accent: 'amber',
          },
          {
            label: { fr: 'État de la bougie', ar: 'حالة الشمعة' },
            symbol: 'O₂',
            value: r.flameAlive
              ? `${r.vO2RemainingMl.toFixed(0)} mL restant`
              : 'Éteinte (0 mL O₂)',
            unit: '',
            accent: r.flameAlive ? 'amber' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Montée d’eau V_eau(t) et dioxygène restant O₂(t)',
            ar: 'صعود الماء V_eau(t) وثنائي الأكسجين المتبقي O₂(t)',
          },
          xLabel: 'Temps t (s)',
          yLabel: 'Volume (mL)',
          xMin: 0,
          xMax: 30,
          yMin: 0,
          yMax,
          series: [
            { label: 'Eau montée (mL)', color: '#38bdf8', data: waterSeries },
            { label: 'O₂ restant (mL)', color: '#f43f5e', data: o2RemSeries, dashed: true },
          ],
          markers,
        },
        statusNote: r.flameAlive
          ? {
              fr: `La bougie consomme le dioxygène : l’eau a déjà monté de ${r.risePct.toFixed(1)} % du volume (${r.vWaterRiseMl.toFixed(0)} mL).`,
              ar: `تستهلك الشمعة ثنائي الأكسجين: صعد الماء حتى الآن بنسبة ${r.risePct.toFixed(1)}% من الحجم (${r.vWaterRiseMl.toFixed(0)} mL).`,
            }
          : {
              fr: `Tout le O₂ est consommé ! La bougie s’éteint et l’eau s’arrête à ${r.risePct.toFixed(1)} % (≈ 1/5 pour l’air normal). Il reste surtout du diazote N₂.`,
              ar: `استُهلك كل ثنائي الأكسجين! تنطفئ الشمعة ويتوقف الماء عند ${r.risePct.toFixed(1)}% (حوالي 1/5 في الهواء العادي)، ويبقى أساساً غاز ثنائي الأزوت N₂.`,
            },
      };
    },
  },

  // ==========================================================================
  // 2. CHEMICAL-REACTION-INTRO — 2AC S1 : Notion de réaction chimique
  // ==========================================================================
  {
    id: 'chemical-reaction-intro',
    curriculumId: '2ac-chim-notion-reaction-chimique',
    batch: 4,
    cycle: 'Collège',
    levels: ['2AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P2',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Notion de réaction chimique',
      ar: 'مفهوم التفاعل الكيميائي',
    },
    subtitle: {
      fr: 'Distinguer transformation chimique (Fer+Soufre → FeS, Bicarbonate+Vinaigre → CO₂) et transformation physique (fusion de la glace)',
      ar: 'التمييز بين التفاعل الكيميائي (حديد+كبريت ← FeS، بيكربونات+خل ← CO₂) والتحول الفيزيائي (انصهار الجليد)',
    },
    hypothesis: {
      fr: 'Lors d’une réaction chimique, des réactifs disparaissent et de nouvelles espèces chimiques (produits) apparaissent, alors que la masse totale reste conservée. Lors d’une transformation physique, la substance reste la même.',
      ar: 'أثناء التفاعل الكيميائي تختفي المتفاعلات وتظهر نواتج جديدة مع انحفاظ الكتلة الكلية، بينما في التحول الفيزيائي تبقى نفس المادة الكيميائية دون تغيّر.',
    },
    equations: [
      '\\text{Fer} + \\text{Soufre} \\longrightarrow \\text{Sulfure de fer } (\\text{FeS})',
      '\\text{Bicarbonate} + \\text{Vinaigre} \\longrightarrow \\text{CO}_2 + \\text{Eau} + \\text{Acétate}',
      'm_{\\text{totale}} = m_{\\text{réactifs}} + m_{\\text{produits}} = \\text{constante}',
    ],
    assumptions: {
      fr: 'Expériences menées sur balance de précision (conservation de la masse en enceinte fermée). Le sulfure de fer FeS formé n’est plus attiré par l’aimant et le CO₂ trouble l’eau de chaux.',
      ar: 'تجارب مُنجزة فوق ميزان دقيق (انحفاظ الكتلة في نظام مغلق). كبريتور الحديد FeS لا ينجذب للمغناطيس، وغاز CO₂ يعكّر ماء الجير.',
    },
    params: [
      {
        key: 'reactionType',
        label: { fr: 'Expérience choisie', ar: 'التجربة المختارة' },
        symbol: 'Exp',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Fer + Soufre → FeS (Chimique)', ar: 'حديد + كبريت ← FeS (كيميائي)' } },
          { value: 1, label: { fr: 'Bicarbonate + Vinaigre → CO₂ (Chimique)', ar: 'بيكربونات + خل ← CO₂ (كيميائي)' } },
          { value: 2, label: { fr: 'Fusion de la glace (Physique)', ar: 'انصهار الجليد (فيزيائي)' } },
        ],
      },
      {
        key: 'progress',
        label: { fr: 'Avancement (chauffage / mélange)', ar: 'تقدّم التحول (تسخين / خلط)' },
        symbol: 'p',
        unit: '%',
        min: 0,
        max: 100,
        step: 5,
        defaultValue: 60,
      },
      {
        key: 'mass',
        label: { fr: 'Masse initiale des réactifs', ar: 'الكتلة البدئية للمتفاعلات' },
        symbol: 'm',
        unit: 'g',
        min: 2,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
    ],
    scenarios: [
      {
        id: 'iron-sulfur-complete',
        label: { fr: 'Fer + Soufre (formation de FeS)', ar: 'حديد + كبريت (تكوّن FeS)' },
        description: {
          fr: 'Après chauffage complet (100 %), le fer et le soufre ont disparu pour former du FeS non magnétique.',
          ar: 'بعد التسخين التام (100%) يختفي الحديد والكبريت ويتكون كبريتور الحديد FeS غير المغناطيسي.',
        },
        params: { reactionType: 0, progress: 100, mass: 12 },
      },
      {
        id: 'bicarb-vinegar-co2',
        label: { fr: 'Bicarbonate + Vinaigre (eau de chaux)', ar: 'بيكربونات + خل (ماء الجير)' },
        description: {
          fr: 'Effervescence vive : le CO₂ dégagé trouble fortement l’eau de chaux en blanc laiteux.',
          ar: 'فوران قوي: يعكّر غاز CO₂ المتصاعد ماء الجير فيصبح أبيض حليبياً.',
        },
        params: { reactionType: 1, progress: 90, mass: 10 },
      },
      {
        id: 'ice-melting-physical',
        label: { fr: 'Fusion de la glace (Physique)', ar: 'انصهار الجليد (فيزيائي)' },
        description: {
          fr: 'La glace fond en eau liquide : ce sont toujours des molécules H₂O, aucune espèce nouvelle !',
          ar: 'ينصهر الجليد إلى ماء سائل: تبقى نفس جزيئات H₂O دون ظهور أي مادة جديدة.',
        },
        params: { reactionType: 2, progress: 80, mass: 10 },
      },
    ],
    compute: (params) => {
      const r = computeChemicalReactionIntro(
        params.reactionType ?? 0,
        params.progress ?? 60,
        params.mass ?? 10
      );

      const reactPts: { x: number; y: number }[] = [];
      const prodPts: { x: number; y: number }[] = [];
      const totPts: { x: number; y: number }[] = [];
      for (let p = 0; p <= 100; p += 5) {
        reactPts.push({ x: p, y: Number((r.mass * (1 - p / 100)).toFixed(2)) });
        prodPts.push({ x: p, y: Number((r.mass * (p / 100)).toFixed(2)) });
        totPts.push({ x: p, y: Number(r.mass.toFixed(2)) });
      }

      const testOutput =
        r.reactionType === 0
          ? {
              label: { fr: 'Test à l’aimant (Fer)', ar: 'اختبار المغناطيس (الحديد)' },
              symbol: 'Mag',
              value: r.magnetAttractionPct > 15 ? `Attiré (${r.magnetAttractionPct}%)` : 'Non attiré (FeS)',
              unit: '',
              accent: (r.magnetAttractionPct > 15 ? 'amber' : 'emerald') as 'amber' | 'emerald',
            }
          : r.reactionType === 1
          ? {
              label: { fr: 'Test eau de chaux (CO₂)', ar: 'اختبار ماء الجير (CO₂)' },
              symbol: 'CO₂',
              value: `${r.co2VolumeMl.toFixed(0)} mL (trouble ${r.limewaterCloudinessPct}%)`,
              unit: '',
              accent: 'sky' as const,
            }
          : {
              label: { fr: 'Nouvelles espèces formées', ar: 'مواد كيميائية جديدة' },
              symbol: 'Esp',
              value: '0 (H₂O inchangée)',
              unit: '',
              accent: 'amber' as const,
            };

      return {
        outputs: [
          {
            label: { fr: 'Type de transformation', ar: 'نوع التحول' },
            symbol: 'Type',
            value: r.isChemical ? 'Réaction chimique' : 'Transf. physique',
            unit: '',
            accent: r.isChemical ? 'emerald' : 'amber',
          },
          {
            label: { fr: r.isChemical ? 'Masse de produits formés' : 'Masse d’eau liquide', ar: r.isChemical ? 'كتلة النواتج المتكونة' : 'كتلة الماء السائل' },
            symbol: 'm_p',
            value: r.productFormedG.toFixed(1),
            unit: 'g',
            accent: 'sky',
          },
          {
            label: { fr: 'Masse totale (Balance)', ar: 'الكتلة الكلية (الميزان)' },
            symbol: 'm_tot',
            value: r.totalMassG.toFixed(1),
            unit: 'g',
            accent: 'emerald',
          },
          testOutput,
        ],
        graph: {
          title: {
            fr: 'Évolution des masses et conservation de Lavoisier',
            ar: 'تطور الكتل وانحفاظ الكتلة (قانون لافوازييه)',
          },
          xLabel: 'Avancement (%)',
          yLabel: 'Masse (g)',
          xMin: 0,
          xMax: 100,
          yMin: 0,
          yMax: Math.ceil(r.mass * 1.2),
          series: [
            { label: r.isChemical ? 'Réactifs (g)' : 'Glace H₂O(s) (g)', color: '#f43f5e', data: reactPts },
            { label: r.isChemical ? 'Produits (g)' : 'Eau H₂O(l) (g)', color: '#10b981', data: prodPts },
            { label: 'Masse totale (g)', color: '#38bdf8', data: totPts, dashed: true },
          ],
          markers: [
            { x: r.progress, label: `${r.progress.toFixed(0)} %`, color: '#fbbf24' },
          ],
        },
        statusNote: r.isChemical
          ? r.reactionType === 0
            ? {
                fr: `Fer + Soufre → FeS (${r.progress.toFixed(0)} %) : le nouveau corps FeS perd son magnétisme, preuve d’une réaction chimique !`,
                ar: `حديد + كبريت ← FeS (${r.progress.toFixed(0)}%): يفقد الجسم الجديد FeS خاصية الجذب المغناطيسي، مما يثبت حدوث تفاعل كيميائي!`,
              }
            : {
                fr: `Bicarbonate + Vinaigre (${r.progress.toFixed(0)} %) : dégagement de ${r.co2VolumeMl.toFixed(0)} mL de CO₂ qui trouble l’eau de chaux !`,
                ar: `بيكربونات + خل (${r.progress.toFixed(0)}%): تصاعد ${r.co2VolumeMl.toFixed(0)} mL من غاز CO₂ الذي يعكّر ماء الجير!`,
              }
          : {
              fr: `Fusion de la glace (${r.progress.toFixed(0)} %) : simple changement d’état réversible (H₂O solide → H₂O liquide), aucune réaction chimique.`,
              ar: `انصهار الجليد (${r.progress.toFixed(0)}%): مجرد تغير حالة فيزيائية عكوس (H₂O صلب ← سائل) وليس تفاعلاً كيميائياً.`,
            },
      };
    },
  },

  // ==========================================================================
  // 3. NATURAL-SYNTHETIC-MATERIALS — 2AC S1 : Substances naturelles & synthétiques
  // ==========================================================================
  {
    id: 'natural-synthetic-materials',
    curriculumId: '2ac-chim-substances-naturelles-synthetiques',
    batch: 4,
    cycle: 'Collège',
    levels: ['2AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P3',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Les substances naturelles et synthétiques',
      ar: 'المواد الطبيعية والمواد الصناعية',
    },
    subtitle: {
      fr: 'Distillation fractionnée du pétrole brut (gaz, essence, kérosène, gasoil, bitume) et comparaison moléculaire naturel vs synthétique',
      ar: 'التقطير المجزأ للنفط الخام (غازات، بنزين، كيروسين، غازوال، زفت) ومقارنة المواد الطبيعية والصناعية',
    },
    hypothesis: {
      fr: 'Les substances naturelles existent dans la nature (pétrole brut, bois, vanille) ; les substances synthétiques sont fabriquées par réaction chimique (plastiques PE/PVC, arômes synthétiques). Le raffinage sépare les coupes du pétrole selon leur température d’ébullition.',
      ar: 'توجد المواد الطبيعية في الطبيعة (النفط الخام، الخشب، الفانيليا)، بينما تُصنَّع المواد الصناعية بالتفاعل الكيميائي (البلاستيك، النكهات الصناعية). يفصل التقطير المجزأ مشتقات النفط حسب درجة غليانها.',
    },
    equations: [
      'T(\\text{Gaz}) < 40^\\circ\\text{C} < T(\\text{Essence}) < 180^\\circ\\text{C}',
      '180^\\circ\\text{C} < T(\\text{Kérosène}) < 250^\\circ\\text{C} < T(\\text{Gasoil}) < 350^\\circ\\text{C}',
      'Q_{\\text{coupe}} = Q_{\\text{brut}} \\cdot \\eta_{\\text{coupe}}',
    ],
    assumptions: {
      fr: 'Tour de distillation fractionnée atmosphérique à 5 plateaux thermiques. En haut de colonne la température est basse (< 40 °C, gaz légers) et en bas très élevée (> 350 °C, résidus lourds).',
      ar: 'برج تقطير مجزأ جوي بخمس طوابق حرارية: تكون الحرارة منخفضة في الأعلى (< 40 °C للغازات الخفيفة) ومرتفعة في الأسفل (> 350 °C للزفت الثقيل).',
    },
    params: [
      {
        key: 'furnaceTemp',
        label: { fr: 'Température du four / plateau', ar: 'درجة حرارة الفرن / الطابق' },
        symbol: 'T',
        unit: '°C',
        min: 30,
        max: 400,
        step: 10,
        defaultValue: 210,
      },
      {
        key: 'feedRate',
        label: { fr: 'Débit de pétrole brut', ar: 'صبيب النفط الخام' },
        symbol: 'Q',
        unit: 'L/min',
        min: 10,
        max: 100,
        step: 5,
        defaultValue: 50,
      },
      {
        key: 'sample',
        label: { fr: 'Échantillon étudié', ar: 'العينة المدروسة' },
        symbol: 'Éch',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Pétrole / Distillation fractionnée', ar: 'النفط / التقطير المجزأ' } },
          { value: 1, label: { fr: 'Arôme Naturel vs Synthétique', ar: 'نكهة طبيعية مقابل صناعية' } },
          { value: 2, label: { fr: 'Polymère Plastique (PE/Nylon)', ar: 'بوليمير بلاستيكي (PE/نايلون)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'petrol-essence',
        label: { fr: 'Extraction d’Essence (110 °C)', ar: 'استخلاص البنزين (110 °C)' },
        description: {
          fr: 'Entre 40 °C et 180 °C, on recueille l’essence (rendement 28 % du pétrole brut).',
          ar: 'بين 40 °C و 180 °C نحصل على البنزين (بمردود 28% من النفط الخام).',
        },
        params: { furnaceTemp: 110, feedRate: 60, sample: 0 },
      },
      {
        id: 'petrol-kerosene',
        label: { fr: 'Extraction de Kérosène (210 °C)', ar: 'استخلاص الكيروسين (210 °C)' },
        description: {
          fr: 'Entre 180 °C et 250 °C, le kérosène d’aviation se condense au plateau central.',
          ar: 'بين 180 °C و 250 °C يتكاثف الكيروسين المخصص للطائرات في الطابق الأوسط.',
        },
        params: { furnaceTemp: 210, feedRate: 75, sample: 0 },
      },
      {
        id: 'vanillin-compare',
        label: { fr: 'Vanilline Naturelle vs Synthétique', ar: 'الفانيلين الطبيعي مقابل الصناعي' },
        description: {
          fr: 'Comparer la molécule de vanilline extraite de la gousse et celle synthétisée au laboratoire.',
          ar: 'مقارنة جزيئة الفانيلين المستخلصة طبيعياً والمصنَّعة في المختبر: لهما نفس التركيب تماماً!',
        },
        params: { furnaceTemp: 160, feedRate: 40, sample: 1 },
      },
    ],
    compute: (params) => {
      const r = computeNaturalSynthetic(
        params.furnaceTemp ?? 210,
        params.feedRate ?? 50,
        params.sample ?? 0
      );

      // Column temperature profile across the 5 height levels (1 = bottom Bitume, 5 = top Gaz)
      const tempProfile = [
        { x: 1, y: 380 },
        { x: 2, y: 300 },
        { x: 3, y: 215 },
        { x: 4, y: 110 },
        { x: 5, y: 30 },
      ];
      const yieldProfile = PETROLEUM_FRACTIONS.map((f, idx) => ({
        x: 5 - idx,
        y: Number(((r.feedRate * f.yieldPct) / 100).toFixed(1)),
      })).reverse();

      const activeLevel = 5 - r.fraction.index;

      return {
        outputs: [
          {
            label: { fr: 'Coupe pétrolière active', ar: 'المشتق النفطي المستخلص' },
            symbol: 'Coupe',
            value: r.fraction.nameFr.split(' ')[0],
            unit: r.fraction.rangeLabel,
            accent: 'amber',
          },
          {
            label: { fr: 'Débit de coupe recueilli', ar: 'صبيب المشتق المحصل عليه' },
            symbol: 'Q_c',
            value: r.collectedLmin.toFixed(1),
            unit: 'L/min',
            accent: 'emerald',
          },
          {
            label: { fr: 'Fraction vaporisée', ar: 'نسبة التبخر' },
            symbol: 'Vap',
            value: r.vaporizedPct.toFixed(0),
            unit: '%',
            accent: 'sky',
          },
          {
            label: { fr: 'Nature / Origine', ar: 'الأصل / الطبيعة' },
            symbol: 'Orig',
            value: r.sample === 0 ? 'Raffinage brut' : r.sample === 1 ? 'C₈H₈O₃ identique' : 'Synthétique (PE)',
            unit: '',
            accent: r.sample === 2 ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Température T (°C) selon l’étage de la colonne (1=Bas → 5=Sommet)',
            ar: 'درجة الحرارة T (°C) حسب طابق برج التقطير (1=الأسفل ← 5=الأعلى)',
          },
          xLabel: 'Étage de la colonne (1: Bitume … 5: Gaz)',
          yLabel: 'Température (°C) / Débit (L/min)',
          xMin: 1,
          xMax: 5,
          yMin: 0,
          yMax: 420,
          series: [
            { label: 'Température plateau (°C)', color: '#fb923c', data: tempProfile },
            { label: 'Débit coupe (L/min)', color: '#38bdf8', data: yieldProfile, dashed: true },
          ],
          markers: [
            { x: activeLevel, label: r.fraction.nameFr.split(' ')[0], color: r.fraction.colorHex },
            { y: r.furnaceTemp, label: `T = ${r.furnaceTemp.toFixed(0)} °C`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr: `À ${r.furnaceTemp.toFixed(0)} °C (${r.fraction.rangeLabel}), on recueille : ${r.fraction.nameFr} (${r.collectedLmin.toFixed(1)} L/min) — ${r.fraction.useFr}.`,
          ar: `عند ${r.furnaceTemp.toFixed(0)} °C (${r.fraction.rangeLabel}) نستخلص: ${r.fraction.nameAr} (${r.collectedLmin.toFixed(1)} L/min) — ${r.fraction.useAr}.`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. LIGHT-SOURCES-RECEPTORS — 2AC S2 : La lumière autour de nous
  // ==========================================================================
  {
    id: 'light-sources-receptors',
    curriculumId: '2ac-phys-lumiere-autour-nous',
    batch: 2,
    cycle: 'Collège',
    levels: ['2AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P2',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'La lumière autour de nous',
      ar: 'الضوء من حولنا',
    },
    subtitle: {
      fr: 'Sources primaires vs sources secondaires (objets diffusants), récepteurs de lumière (LDR, panneau solaire, œil) et éclairement E = I₀ / d²',
      ar: 'المنابع الضوئية الأولية والثانوية (الأجسام المشتتة)، ومستقبلات الضوء (LDR، اللوح الشمسي، العين) والاستضاءة E = I₀ / d²',
    },
    hypothesis: {
      fr: 'Une source primaire produit sa propre lumière (lampe, Soleil), tandis qu’une source secondaire diffuse la lumière qu’elle reçoit (écran blanc, Lune). L’éclairement reçu par un récepteur décroît comme l’inverse du carré de la distance : E = I₀ / d².',
      ar: 'ينتج المنبع الأولي ضوءه الخاص (المصباح، الشمس)، بينما يشتت المنبع الثانوي الضوء الذي يستقبله (شاشة بيضاء، القمر). وتتناقص الاستضاءة المستقبَلة عكسياً مع مربع المسافة: E = I₀ / d².',
    },
    equations: [
      'E = \\frac{I_0}{d^2} \\quad (\\text{éclairement en lux})',
      'E_{\\text{diff}} = \\alpha \\cdot \\frac{I_0}{d^2} \\quad (\\alpha = 0.45)',
      '\\text{Source primaire} \\longrightarrow \\text{Objet diffusant} \\longrightarrow \\text{Récepteur}',
    ],
    assumptions: {
      fr: 'Source lumineuse quasi-ponctuelle d’intensité I₀ (20 à 200 cd) dans l’air transparent. L’objet diffusant blanc renvoie un facteur d’albédo α = 0,45 vers le récepteur.',
      ar: 'منبع ضوئي شبه نقطي شدته I₀ (من 20 إلى 200 cd) في هواء شفاف. يعكس الجسم المشتت الأبيض نسبة α = 0,45 نحو المستقبل.',
    },
    params: [
      {
        key: 'intensity',
        label: { fr: 'Intensité de la source', ar: 'شدة إضاءة المنبع' },
        symbol: 'I₀',
        unit: 'cd',
        min: 20,
        max: 200,
        step: 10,
        defaultValue: 100,
      },
      {
        key: 'distance',
        label: { fr: 'Distance source–récepteur', ar: 'المسافة بين المنبع والمستقبل' },
        symbol: 'd',
        unit: 'm',
        min: 0.5,
        max: 4.0,
        step: 0.1,
        defaultValue: 1.5,
      },
      {
        key: 'receptor',
        label: { fr: 'Récepteur de lumière', ar: 'مستقبل الضوء' },
        symbol: 'Réc',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Photorésistance (LDR)', ar: 'مقاومة ضوئية (LDR)' } },
          { value: 1, label: { fr: 'Panneau Solaire (Photopile)', ar: 'لوح شمسي (خلية كهرضوئية)' } },
          { value: 2, label: { fr: 'Œil Humain (Biologique)', ar: 'العين البشرية (بيولوجي)' } },
        ],
      },
      {
        key: 'useSecondary',
        label: { fr: 'Mode de source lumineuse', ar: 'نوع المنبع الضوئي' },
        symbol: 'Src',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Source primaire directe', ar: 'منبع أولي مباشر' } },
          { value: 1, label: { fr: 'Via objet diffusant (secondaire)', ar: 'عبر جسم مشتت (ثانوي)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'ldr-direct',
        label: { fr: 'LDR face à la lampe (d = 0,8 m)', ar: 'مقاومة LDR أمام المصباح (d = 0,8 m)' },
        description: {
          fr: 'Fort éclairement direct : la résistance de la LDR chute fortement.',
          ar: 'استضاءة مباشرة قوية: تنخفض قيمة مقاومة LDR بشكل واضح.',
        },
        params: { intensity: 140, distance: 0.8, receptor: 0, useSecondary: 0 },
      },
      {
        id: 'solar-panel-bright',
        label: { fr: 'Panneau solaire sous forte lumière', ar: 'لوح شمسي تحت إضاءة قوية' },
        description: {
          fr: 'La photopile convertit la lumière en tension électrique utile (> 4 V).',
          ar: 'تحوّل الخلية الشمسية الضوء إلى توتر كهربائي مفيد يفوق 4 V.',
        },
        params: { intensity: 180, distance: 0.9, receptor: 1, useSecondary: 0 },
      },
      {
        id: 'eye-secondary-screen',
        label: { fr: 'Œil observant un écran diffusant', ar: 'عين تلاحظ شاشة مشتتة' },
        description: {
          fr: 'L’écran diffuse 45 % de la lumière reçue ; la pupille de l’œil s’adapte à l’éclairement.',
          ar: 'تشتت الشاشة 45% من الضوء المستقبَل، ويتكيّف بؤبؤ العين تلقائياً مع شدة الإضاءة.',
        },
        params: { intensity: 120, distance: 1.5, receptor: 2, useSecondary: 1 },
      },
    ],
    compute: (params) => {
      const r = computeLightSourcesReceptors(
        params.intensity ?? 100,
        params.distance ?? 1.5,
        params.receptor ?? 0,
        params.useSecondary ?? 0
      );

      const directPts: { x: number; y: number }[] = [];
      const diffPts: { x: number; y: number }[] = [];
      for (let i = 5; i <= 40; i += 1) {
        const d = i / 10;
        directPts.push({ x: d, y: Number((r.intensity / (d * d)).toFixed(2)) });
        diffPts.push({ x: d, y: Number(((0.45 * r.intensity) / (d * d)).toFixed(2)) });
      }

      const maxLuxGraph = Math.min(850, Math.max(80, Math.ceil((r.intensity / 0.25) * 1.05)));

      const receptorOut =
        r.receptor === 0
          ? {
              label: { fr: 'Résistance LDR', ar: 'مقاومة LDR' },
              symbol: 'R',
              value: (r.ldrResistanceOhm / 1000).toFixed(2),
              unit: 'kΩ',
              accent: 'emerald' as const,
            }
          : r.receptor === 1
          ? {
              label: { fr: 'Tension panneau solaire', ar: 'توتر اللوح الشمسي' },
              symbol: 'U',
              value: r.solarVoltageV.toFixed(2),
              unit: 'V',
              accent: 'emerald' as const,
            }
          : {
              label: { fr: 'Diamètre pupille (Œil)', ar: 'قطر بؤبؤ العين' },
              symbol: 'Ø_p',
              value: r.pupilDiameterMm.toFixed(1),
              unit: 'mm',
              accent: 'emerald' as const,
            };

      return {
        outputs: [
          {
            label: { fr: 'Éclairement reçu', ar: 'الاستضاءة المستقبَلة' },
            symbol: 'E',
            value: r.illuminanceLux.toFixed(1),
            unit: 'lux',
            accent: 'amber',
          },
          receptorOut,
          {
            label: { fr: 'Type de source', ar: 'نوع المنبع' },
            symbol: 'Src',
            value: r.useSecondary === 0 ? 'Primaire directe' : 'Secondaire (diffusant)',
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Récepteur actif', ar: 'المستقبل النشط' },
            symbol: 'Réc',
            value: r.receptor === 0 ? 'Photoélectrique (LDR)' : r.receptor === 1 ? 'Photovoltaïque' : 'Biologique (Œil)',
            unit: '',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Loi en inverse du carré : éclairement E(d) en lux',
            ar: 'قانون عكس مربع المسافة: الاستضاءة E(d) باللوكس',
          },
          xLabel: 'Distance d (m)',
          yLabel: 'Éclairement E (lux)',
          xMin: 0.5,
          xMax: 4.0,
          yMin: 0,
          yMax: maxLuxGraph,
          series: [
            { label: 'Source primaire directe (lux)', color: '#fbbf24', data: directPts },
            { label: 'Via objet diffusant (lux)', color: '#38bdf8', data: diffPts, dashed: true },
          ],
          markers: [
            { x: r.distance, label: `d = ${r.distance.toFixed(1)} m`, color: '#10b981' },
            { y: Number(r.illuminanceLux.toFixed(1)), label: `E = ${r.illuminanceLux.toFixed(0)} lux`, color: '#fbbf24' },
          ],
        },
        statusNote: {
          fr:
            r.useSecondary === 0
              ? `Source primaire directe à ${r.distance.toFixed(1)} m : E = ${r.illuminanceLux.toFixed(1)} lux. Quand on double la distance, l’éclairement est divisé par 4 !`
              : `Via l’écran diffusant (source secondaire), l’éclairement reçu vaut E = ${r.illuminanceLux.toFixed(1)} lux (45 % de la lumière directe).`,
          ar:
            r.useSecondary === 0
              ? `منبع أولي مباشر على مسافة ${r.distance.toFixed(1)} m: الاستضاءة E = ${r.illuminanceLux.toFixed(1)} lux. عند مضاعفة المسافة تنقسم الاستضاءة على 4!`
              : `عبر الشاشة المشتتة (منبع ثانوي) تبلغ الاستضاءة المستقبَلة E = ${r.illuminanceLux.toFixed(1)} lux (45% من الإضاءة المباشرة).`,
        },
      };
    },
  },

  // ==========================================================================
  // 5. CONVERGING-LENS-IMAGE-2AC — 2AC S2 : Image formée par une lentille convergente
  // ==========================================================================
  {
    id: 'converging-lens-image-2ac',
    curriculumId: '2ac-phys-image-lentille-convergente',
    batch: 2,
    cycle: 'Collège',
    levels: ['2AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'L’image formée par une lentille convergente',
      ar: 'الصورة المحصل عليها بواسطة عدسة مجمعة',
    },
    subtitle: {
      fr: 'Banc optique 2AC : construction géométrique des 3 rayons particuliers et les 4 cas du programme (dont la loupe)',
      ar: 'منصة البصريات للسنة الثانية إعدادي: الإنشاء الهندسي للأشعة الخاصة الثلاثة وحالات تكوّن الصورة (بما فيها المكبّرة)',
    },
    hypothesis: {
      fr: 'En traçant les 3 rayons particuliers (parallèle → F\', par le centre optique O sans déviation, par F → parallèle), on détermine la position, le sens et la taille de l’image A\'B\' selon la distance OA par rapport à f\' et 2f\'.',
      ar: 'برسم الأشعة الخاصة الثلاثة (الموازي ← F\'، المار بـ O دون انحراف، المار بـ F ← موازٍ) نحدد موضع وطبيعة ومنحى وطول الصورة A\'B\' حسب موضع الشيء OA مقارنة بـ f\' و 2f\'.',
    },
    equations: [
      "\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'}",
      "\\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}",
      "C = \\frac{1}{f'} \\quad (\\text{en dioptries } \\delta)",
    ],
    assumptions: {
      fr: 'Lentille mince convergente dans les conditions de Gauss (rayons paraxiaux, objet AB perpendiculaire à l’axe optique avec A sur l’axe).',
      ar: 'عدسة رقيقة مجمعة في شروط غوص (أشعة قريبة من المحور البصري، شيء AB عمودي على المحور والنقطة A تنتمي إليه).',
    },
    params: [
      {
        key: 'fPrime',
        label: { fr: 'Distance focale f\'', ar: 'المسافة البؤرية f\'' },
        symbol: "f'",
        unit: 'cm',
        min: 5,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
      {
        key: 'dObj',
        label: { fr: 'Distance objet–lentille OA', ar: 'مسافة الشيء عن العدسة OA' },
        symbol: 'OA',
        unit: 'cm',
        min: 4,
        max: 45,
        step: 1,
        defaultValue: 25,
      },
      {
        key: 'hObj',
        label: { fr: 'Hauteur de l’objet AB', ar: 'طول الشيء AB' },
        symbol: 'AB',
        unit: 'cm',
        min: 2,
        max: 8,
        step: 0.5,
        defaultValue: 4,
      },
    ],
    scenarios: [
      {
        id: 'case-gt-2f',
        label: { fr: 'Cas 1 : OA > 2f\' (Réelle réduite)', ar: 'الحالة 1: OA > 2f\' (حقيقية مصغّرة)' },
        description: {
          fr: 'Pour f\' = 10 cm et OA = 30 cm, l’image réelle renversée se forme à 15 cm et mesure moitié moins.',
          ar: 'عند f\' = 10 cm و OA = 30 cm تتكوّن صورة حقيقية مقلوبة ومصغّرة على بُعد 15 cm.',
        },
        params: { fPrime: 10, dObj: 30, hObj: 4 },
      },
      {
        id: 'case-eq-2f',
        label: { fr: 'Cas 2 : OA = 2f\' (Même taille)', ar: 'الحالة 2: OA = 2f\' (نفس الطول)' },
        description: {
          fr: 'À OA = 20 cm = 2f\', l’image est réelle, renversée et de même hauteur que l’objet (γ = −1).',
          ar: 'عند OA = 20 cm = 2f\' تكون الصورة حقيقية ومقلوبة ولها نفس طول الشيء (γ = −1).',
        },
        params: { fPrime: 10, dObj: 20, hObj: 4 },
      },
      {
        id: 'case-between-f-2f',
        label: { fr: 'Cas 3 : f\' < OA < 2f\' (Projecteur)', ar: 'الحالة 3: f\' < OA < 2f\' (مكبّرة حقيقية)' },
        description: {
          fr: 'À OA = 15 cm, l’image réelle renversée est agrandie (×2) à OA\' = 30 cm.',
          ar: 'عند OA = 15 cm تتكوّن صورة حقيقية مقلوبة ومكبّرة مرتين على بُعد OA\' = 30 cm.',
        },
        params: { fPrime: 10, dObj: 15, hObj: 4 },
      },
      {
        id: 'case-loupe',
        label: { fr: 'Cas 4 : OA < f\' (Loupe virtuelle)', ar: 'الحالة 4: OA < f\' (مكبّرة وهمية)' },
        description: {
          fr: 'À OA = 6 cm < f\', les rayons divergent et leurs prolongements forment une image virtuelle droite agrandie !',
          ar: 'عند OA = 6 cm < f\' تتباعد الأشعة وتتكوّن صورة وهمية معتدلة ومكبّرة (مبدأ المكبّرة).',
        },
        params: { fPrime: 10, dObj: 6, hObj: 4 },
      },
    ],
    compute: (params) => {
      const r = computeConvergingLens2AC(
        params.fPrime ?? 10,
        params.dObj ?? 25,
        params.hObj ?? 4
      );

      // Build clean hyperbola branches (avoiding asymptote at OA = f')
      const virtualPts: { x: number; y: number }[] = [];
      const realPts: { x: number; y: number }[] = [];
      for (let d = 4; d <= 45; d += 0.5) {
        if (Math.abs(d - r.fPrime) < 1.2) continue;
        const val = (d * r.fPrime) / (d - r.fPrime);
        if (!Number.isFinite(val) || val < -60 || val > 80) continue;
        if (d < r.fPrime) {
          virtualPts.push({ x: d, y: Number(val.toFixed(2)) });
        } else {
          realPts.push({ x: d, y: Number(val.toFixed(2)) });
        }
      }

      const markers: GraphMarker[] = [
        { x: r.fPrime, label: `F (f'=${r.fPrime})`, color: '#f43f5e' },
        { x: Math.min(45, 2 * r.fPrime), label: `2F (${2 * r.fPrime})`, color: '#10b981' },
        { x: r.dObj, label: `OA = ${r.dObj} cm`, color: '#fbbf24' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Position image OA\'', ar: 'موضع الصورة OA\'' },
            symbol: "OA'",
            value: r.isAtFocus ? '∞ (infini)' : r.oaPrimeCm.toFixed(1),
            unit: r.isAtFocus ? '' : 'cm',
            accent: r.isVirtual ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Hauteur image A\'B\'', ar: 'طول الصورة A\'B\'' },
            symbol: "A'B'",
            value: r.isAtFocus ? '∞' : Math.abs(r.hImgCm).toFixed(1),
            unit: r.isAtFocus ? '' : 'cm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Grandissement γ', ar: 'التكبير γ' },
            symbol: 'γ',
            value: r.isAtFocus ? '∞' : `${r.gamma >= 0 ? '+' : ''}${r.gamma.toFixed(2)}`,
            unit: '',
            accent: r.isVirtual ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Vergence C = 1/f\'', ar: 'قوة العدسة C = 1/f\'' },
            symbol: 'C',
            value: `+${r.vergenceDioptre.toFixed(1)}`,
            unit: 'δ',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: `Position de l’image OA' en fonction de OA (f' = ${r.fPrime} cm)`,
            ar: `موضع الصورة OA' بدلالة OA (f' = ${r.fPrime} cm)`,
          },
          xLabel: 'Distance objet OA (cm)',
          yLabel: "Position image OA' (cm)",
          xMin: 4,
          xMax: 45,
          yMin: -60,
          yMax: 80,
          series: [
            { label: "Image réelle OA' > 0 (cm)", color: '#38bdf8', data: realPts },
            { label: "Image virtuelle OA' < 0 (cm)", color: '#a855f7', data: virtualPts, dashed: true },
          ],
          markers,
        },
        statusNote: {
          fr: `Cas observé : ${r.natureFr}.`,
          ar: `الحالة الملاحَظة: ${r.natureAr}.`,
        },
      };
    },
  },
];
