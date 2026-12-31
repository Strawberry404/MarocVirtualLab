import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// PHYSICAL CONSTANTS & LOOKUP TABLES — WAVE 7A (PRIMAIRE 2AP & COLLÈGE 1AC)
// ============================================================================

const BOILING_SAMPLES = [
  {
    nameFr: 'Eau pure distillée',
    nameAr: 'ماء خالص مقطر',
    isPure: true,
    boilStartC: 100.0,
    slopeAfter: 0.0,
  },
  {
    nameFr: 'Eau salée (mélange)',
    nameAr: 'ماء مالح (خليط)',
    isPure: false,
    boilStartC: 101.5,
    slopeAfter: 4.5 / 7.0, // rises from 101.5 °C at t = 5 min to 106.0 °C at t = 12 min
  },
] as const;

const SOUND_SOURCES = [
  {
    nameFr: 'Bibliothèque',
    nameAr: 'مكتبة هادئة',
    l0Db: 35,
  },
  {
    nameFr: 'Salle de classe',
    nameAr: 'قاعة الدرس',
    l0Db: 55,
  },
  {
    nameFr: 'Trafic urbain',
    nameAr: 'حركة المرور',
    l0Db: 78,
  },
  {
    nameFr: 'Marteau-piqueur',
    nameAr: 'مطرقة ثاقبة',
    l0Db: 105,
  },
] as const;

const R_LAMP_OHM = 12.0;
const R_INT_OHM = 0.6;
const R_SHORT_OHM = 0.2;
const FUSE_MELT_A = 2.5;

function computeBoilingTemp(sampleIdx: number, tMin: number): number {
  const sample = BOILING_SAMPLES[sampleIdx] ?? BOILING_SAMPLES[0];
  if (tMin <= 5.0) {
    const rate = (sample.boilStartC - 20.0) / 5.0;
    return 20.0 + rate * tMin;
  }
  return sample.boilStartC + sample.slopeAfter * (tMin - 5.0);
}

export const WAVE7_A_LABS: LabDefinition[] = [
  // ============================================================================
  // 1. WATER-CYCLE-ENVIRONMENT — 1AC : L'eau dans notre environnement
  // ============================================================================
  {
    id: 'water-cycle-environment',
    curriculumId: '1ac-chim-eau-environnement',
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
      fr: 'Cycle naturel de l’eau dans l’environnement',
      ar: 'الدورة الطبيعية للماء في محيطنا',
    },
    subtitle: {
      fr: 'Évaporation solaire, condensation en nuages et précipitations (pluie ou neige selon l’altitude)',
      ar: 'التبخر الشمسي، التكاثف في السحب والتساقطات (مطر أو ثلج حسب حرارة العلو)',
    },
    hypothesis: {
      fr: 'Sous l’action du rayonnement solaire, l’eau des océans s’évapore, se condense en altitude sous forme de nuages puis retombe en pluie (T > 0 °C) ou en neige (T ≤ 0 °C) avant de ruisseler vers la mer.',
      ar: 'تحت تأثير أشعة الشمس يتبخر ماء المحيطات، ويتكاثف في العلو مكوناً السحب ثم يسقط على شكل مطر (T > 0 °C) أو ثلج (T ≤ 0 °C) ليعود عبر الأنهار إلى البحر.',
    },
    equations: [
      'E = 0.011 \\cdot P_{\\text{sol}} \\quad (\\text{mm/jour})',
      'C = \\min\\left(100,\\; 18 + 0.062\\,P_{\\text{sol}} + 1.1\\,(15 - T_{\\text{alt}})\\right)\\;(\\%)',
      'R = E \\cdot \\left(0.32 + 0.68\\,\\frac{C}{100}\\right) \\quad (\\text{Neige si } T_{\\text{alt}} \\le 0\\,^\\circ\\text{C})',
    ],
    assumptions: {
      fr: 'Modèle hydrométéorologique pédagogique couplant océan, atmosphère et relief montagneux (Haut Atlas). Les flux sont exprimés en millimètres par jour (mm/j) à pression atmosphérique normale.',
      ar: 'نموذج بيداغوجي للدورة المائية يربط بين المحيط والغلاف الجوي وسلسلة جبال الأطلس، مع قياس التدفقات بوحدة الميليمتر في اليوم (mm/j).',
    },
    params: [
      {
        key: 'solarPower',
        label: { fr: 'Puissance solaire reçue', ar: 'القدرة الشمسية المستقبلة' },
        symbol: 'P_sol',
        unit: 'W/m²',
        min: 200,
        max: 1000,
        step: 25,
        defaultValue: 650,
      },
      {
        key: 'altitudeTemp',
        label: { fr: 'Température en altitude', ar: 'درجة الحرارة في العلو' },
        symbol: 'T_alt',
        unit: '°C',
        min: -15,
        max: 15,
        step: 1,
        defaultValue: 2,
      },
    ],
    scenarios: [
      {
        id: 'wce-temperate-rain',
        label: { fr: 'Printemps tempéré (pluie)', ar: 'ربيع معتدل (أمطار)' },
        description: {
          fr: 'Soleil modéré (650 W/m²) et altitude à +4 °C : évaporation active et pluies régulières alimentant les rivières.',
          ar: 'إشعاع شمسي معتدل (650 W/m²) وحرارة +4 °C في العلو: تبخر نشيط وأمطار منتظمة تغذي الأنهار.',
        },
        params: { solarPower: 650, altitudeTemp: 4 },
      },
      {
        id: 'wce-atlas-snow',
        label: { fr: 'Neige sur le Haut Atlas', ar: 'ثلوج على جبال الأطلس الكبير' },
        description: {
          fr: 'En altitude négative (−8 °C), la vapeur condensée gèle et tombe en neige solide sur les sommets.',
          ar: 'عند درجة حرارة سالبة (−8 °C) يتجمد البخار المتكاثف ويسقط على شكل ثلوج تغطي القمم.',
        },
        params: { solarPower: 550, altitudeTemp: -8 },
      },
      {
        id: 'wce-summer-storm',
        label: { fr: 'Forte insolation estivale', ar: 'إشعاع شمسي قوي صيفاً' },
        description: {
          fr: 'Sous 950 W/m², l’évaporation dépasse 10 mm/j, charge les nuages et déclenche de fortes précipitations.',
          ar: 'تحت 950 W/m² يتجاوز التبخر 10 mm/j فتتشبع السحب وتهطل تساقطات غزيرة.',
        },
        params: { solarPower: 950, altitudeTemp: 2 },
      },
    ],
    compute: (params) => {
      const solarPower = Math.max(
        200,
        Math.min(1000, Number.isFinite(params.solarPower) ? params.solarPower : 650)
      );
      const altitudeTemp = Math.max(
        -15,
        Math.min(15, Number.isFinite(params.altitudeTemp) ? params.altitudeTemp : 2)
      );

      const evapRate = 0.011 * solarPower;
      const condensation = Math.min(
        100,
        Math.max(15, 18 + 0.062 * solarPower + (15 - altitudeTemp) * 1.1)
      );
      const precipRate = evapRate * (0.32 + 0.68 * (condensation / 100));
      const isSnow = altitudeTemp <= 0;

      const evapPts: { x: number; y: number }[] = [];
      const precipPts: { x: number; y: number }[] = [];
      for (let p = 200; p <= 1000; p += 50) {
        const e = 0.011 * p;
        const c = Math.min(100, Math.max(15, 18 + 0.062 * p + (15 - altitudeTemp) * 1.1));
        const r = e * (0.32 + 0.68 * (c / 100));
        evapPts.push({ x: p, y: Number(e.toFixed(2)) });
        precipPts.push({ x: p, y: Number(r.toFixed(2)) });
      }

      const markers: GraphMarker[] = [
        { x: solarPower, label: `P = ${solarPower.toFixed(0)} W/m²`, color: '#f59e0b' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Taux d’évaporation', ar: 'معدل التبخر' },
            symbol: 'E',
            value: evapRate.toFixed(2),
            unit: 'mm/j',
            accent: 'amber',
          },
          {
            label: { fr: 'Condensation nuageuse', ar: 'نسبة التكاثف السحابي' },
            symbol: 'C',
            value: condensation.toFixed(0),
            unit: '%',
            accent: 'sky',
          },
          {
            label: { fr: 'Débit de précipitations', ar: 'معدل التساقطات' },
            symbol: 'R',
            value: precipRate.toFixed(2),
            unit: 'mm/j',
            accent: 'emerald',
          },
          {
            label: { fr: 'Type de précipitation', ar: 'نوع التساقطات' },
            symbol: 'État',
            value: isSnow ? 'Neige' : 'Pluie',
            unit: isSnow ? '(solide)' : '(liquide)',
            accent: isSnow ? 'sky' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Évaporation et précipitations selon la puissance solaire',
            ar: 'التبخر والتساقطات بدلالة القدرة الشمسية',
          },
          xLabel: 'Puissance solaire P (W/m²)',
          yLabel: 'Débit hydrique (mm/j)',
          xMin: 200,
          xMax: 1000,
          yMin: 0,
          yMax: 12,
          series: [
            {
              label: 'Évaporation E (mm/j)',
              color: '#f59e0b',
              data: evapPts,
            },
            {
              label: isSnow ? 'Chute de neige R (mm/j)' : 'Pluie R (mm/j)',
              color: '#38bdf8',
              data: precipPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: isSnow
            ? `À T = ${altitudeTemp.toFixed(0)} °C (≤ 0 °C), la condensation (${condensation.toFixed(0)} %) produit de la neige solide (${precipRate.toFixed(1)} mm/j) sur les sommets.`
            : `À T = ${altitudeTemp.toFixed(0)} °C (> 0 °C), l’évaporation (${evapRate.toFixed(1)} mm/j) alimente les nuages (${condensation.toFixed(0)} %) puis la pluie (${precipRate.toFixed(1)} mm/j).`,
          ar: isSnow
            ? `عند ${altitudeTemp.toFixed(0)} °C (≤ 0 °C)، يؤدي التكاثف (${condensation.toFixed(0)}%) إلى تساقط الثلج الصلب (${precipRate.toFixed(1)} mm/j) على القمم.`
            : `عند ${altitudeTemp.toFixed(0)} °C (> 0 °C)، يغذي التبخر (${evapRate.toFixed(1)} mm/j) السحب (${condensation.toFixed(0)}%) ثم الأمطار (${precipRate.toFixed(1)} mm/j).`,
        },
      };
    },
  },

  // ============================================================================
  // 2. PURE-SUBSTANCE-BOILING — 1AC : Le corps pur et ses caractéristiques
  // ============================================================================
  {
    id: 'pure-substance-boiling',
    curriculumId: '1ac-chim-corps-pur',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Ébullition d’un corps pur vs mélange (Eau pure / Eau salée)',
      ar: 'غليان الجسم الخالص والخليط (ماء خالص / ماء مالح)',
    },
    subtitle: {
      fr: 'Palier de température constant à 100,0 °C pour l’eau pure contre courbe croissante pour l’eau salée',
      ar: 'ثبات درجة الحرارة عند 100,0 °C للماء الخالص مقابل ارتفاع مستمر للماء المالح',
    },
    hypothesis: {
      fr: 'Sous pression atmosphérique normale, un corps pur (eau distillée) bout à température constante (palier à 100,0 °C), tandis qu’un mélange (eau salée) voit sa température continuer d’augmenter pendant l’ébullition.',
      ar: 'تحت الضغط الجوي العادي يغلي الجسم الخالص (الماء المقطر) عند درجة حرارة ثابتة (عتبة 100,0 °C)، بينما تستمر حرارة الخليط (الماء المالح) في الارتفاع أثناء الغليان.',
    },
    equations: [
      'T_{\\text{pur}}(t) = 100.0\\,^\\circ\\text{C} \\quad (\\text{palier d’ébullition pour } t \\ge 5\\,\\text{min})',
      'T_{\\text{salé}}(t) = 101.5 + 0.64\\,(t - 5)\\,^\\circ\\text{C} \\quad (\\text{absence de palier})',
      '\\Delta T_{\\text{éb}} = T_{\\text{salé}} - T_{\\text{pur}} > 0',
    ],
    assumptions: {
      fr: 'Chauffage régulier sous pression atmosphérique normale (1013 hPa) d’un bécher de 150 mL contenant soit de l’eau distillée pure, soit de l’eau salée (NaCl dissous).',
      ar: 'تسخين منتظم تحت الضغط الجوي العادي (1013 hPa) لكأس يحتوي على 150 mL من الماء المقطر الخالص أو الماء المالح.',
    },
    params: [
      {
        key: 'sampleType',
        label: { fr: 'Nature de l’échantillon', ar: 'طبيعة العينة السائلة' },
        symbol: 'Éch',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          {
            value: 0,
            label: { fr: 'Eau pure distillée', ar: 'ماء خالص مقطر' },
          },
          {
            value: 1,
            label: { fr: 'Eau salée (mélange)', ar: 'ماء مالح (خليط)' },
          },
        ],
      },
      {
        key: 'heatTime',
        label: { fr: 'Durée de chauffage t', ar: 'مدة التسخين t' },
        symbol: 't',
        unit: 'min',
        min: 0,
        max: 12,
        step: 0.5,
        defaultValue: 6,
      },
    ],
    scenarios: [
      {
        id: 'psb-heating-phase',
        label: { fr: 'Montée en température (t = 3 min)', ar: 'مرحلة التسخين (t = 3 min)' },
        description: {
          fr: 'Avant 5 minutes, l’eau pure est encore à l’état liquide (68 °C) et se réchauffe régulièrement.',
          ar: 'قبل 5 دقائق يكون الماء الخالص لا يزال سائلاً (68 °C) وترتفع حرارته بانتظام.',
        },
        params: { sampleType: 0, heatTime: 3 },
      },
      {
        id: 'psb-pure-plateau',
        label: { fr: 'Palier corps pur (t = 9 min)', ar: 'عتبة الجسم الخالص (t = 9 min)' },
        description: {
          fr: 'L’eau pure bout vivement mais le thermomètre reste bloqué exactement à 100,0 °C : c’est un corps pur.',
          ar: 'يغلي الماء الخالص بقوة لكن المحرار يبقى ثابتاً تماماً عند 100,0 °C: إنه جسم خالص.',
        },
        params: { sampleType: 0, heatTime: 9 },
      },
      {
        id: 'psb-salt-slope',
        label: { fr: 'Ébullition eau salée (t = 11 min)', ar: 'غليان الماء المالح (t = 11 min)' },
        description: {
          fr: 'L’eau salée bout au-dessus de 100 °C et sa température grimpe jusqu’à 105,4 °C (pas de palier).',
          ar: 'يغلي الماء المالح فوق 100 °C وتواصل حرارته الصعود حتى 105,4 °C (غياب العتبة).',
        },
        params: { sampleType: 1, heatTime: 11 },
      },
    ],
    compute: (params) => {
      const sampleIdx = Math.round(Number.isFinite(params.sampleType) ? params.sampleType : 0) === 1 ? 1 : 0;
      const heatTime = Math.max(
        0,
        Math.min(12, Number.isFinite(params.heatTime) ? params.heatTime : 6)
      );

      const sample = BOILING_SAMPLES[sampleIdx];
      const tempC = computeBoilingTemp(sampleIdx, heatTime);
      const isBoiling = heatTime >= 5.0;
      const deltaPure = tempC - computeBoilingTemp(0, heatTime);

      const purePts: { x: number; y: number }[] = [];
      const saltPts: { x: number; y: number }[] = [];
      for (let t = 0; t <= 12; t += 0.5) {
        purePts.push({ x: t, y: Number(computeBoilingTemp(0, t).toFixed(2)) });
        saltPts.push({ x: t, y: Number(computeBoilingTemp(1, t).toFixed(2)) });
      }

      const markers: GraphMarker[] = [
        { y: 100, label: 'Palier 100 °C', color: '#38bdf8' },
        { x: heatTime, label: `t = ${heatTime.toFixed(1)} min`, color: '#f59e0b' },
      ];

      const statusText = !isBoiling
        ? 'Chauffage'
        : sample.isPure
          ? 'Palier fixe'
          : 'T croissante';

      return {
        outputs: [
          {
            label: { fr: 'Température mesurée', ar: 'درجة الحرارة المقاسة' },
            symbol: 'T(t)',
            value: tempC.toFixed(1),
            unit: '°C',
            accent: isBoiling ? (sample.isPure ? 'sky' : 'rose') : 'amber',
          },
          {
            label: { fr: 'État d’ébullition', ar: 'حالة الغليان' },
            symbol: 'État',
            value: statusText,
            unit: '',
            accent: sample.isPure && isBoiling ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Écart vs eau pure', ar: 'الفارق عن الماء الخالص' },
            symbol: 'ΔT',
            value: `${deltaPure >= 0 ? '+' : ''}${deltaPure.toFixed(1)}`,
            unit: '°C',
            accent: deltaPure > 0.5 ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Diagnostic chimique', ar: 'التشخيص الكيميائي' },
            symbol: 'Type',
            value: sample.isPure ? 'Corps pur' : 'Mélange',
            unit: '',
            accent: sample.isPure ? 'sky' : 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Courbes d’ébullition T(t) : Eau pure vs Eau salée',
            ar: 'منحنى الغليان T(t): ماء خالص مقابل ماء مالح',
          },
          xLabel: 'Temps de chauffage t (min)',
          yLabel: 'Température T (°C)',
          xMin: 0,
          xMax: 12,
          yMin: 15,
          yMax: 112,
          series: [
            {
              label: 'Eau pure (palier 100,0 °C)',
              color: '#38bdf8',
              data: purePts,
            },
            {
              label: 'Eau salée (101,5 → 106 °C)',
              color: '#f59e0b',
              data: saltPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: !isBoiling
            ? `${sample.nameFr} à t = ${heatTime.toFixed(1)} min : température ${tempC.toFixed(1)} °C, le liquide se réchauffe avant l’ébullition.`
            : sample.isPure
              ? `Eau pure à t = ${heatTime.toFixed(1)} min : palier parfaitement horizontal à 100,0 °C — preuve d’un corps pur !`
              : `Eau salée à t = ${heatTime.toFixed(1)} min : ébullition à ${tempC.toFixed(1)} °C sans palier fixe (la concentration en sel augmente).`,
          ar: !isBoiling
            ? `${sample.nameAr} عند t = ${heatTime.toFixed(1)} min: درجة الحرارة ${tempC.toFixed(1)} °C، السائل يسخن قبل الغليان.`
            : sample.isPure
              ? `ماء خالص عند t = ${heatTime.toFixed(1)} min: عتبة أفقية ثابتة عند 100,0 °C — دليل على أنه جسم خالص!`
              : `ماء مالح عند t = ${heatTime.toFixed(1)} min: غليان عند ${tempC.toFixed(1)} °C دون ثبات لأن تركيز الملح يرتفع.`,
        },
      };
    },
  },

  // ============================================================================
  // 3. SHORT-CIRCUIT-SAFETY — 1AC : Prévention des dangers du courant électrique
  // ============================================================================
  {
    id: 'short-circuit-safety',
    curriculumId: '1ac-phys-prevention-dangers-electricite',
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
      fr: 'Court-circuit et protection par fusible',
      ar: 'الدارة القصيرة والوقاية باستعمال الصهيرة',
    },
    subtitle: {
      fr: 'Pic d’intensité en court-circuit, risque d’échauffement/incendie et coupure de sécurité par fusible',
      ar: 'ارتفاع شدة التيار في الدارة القصيرة، خطر الحريق وقطع التيار بواسطة الصهيرة',
    },
    hypothesis: {
      fr: 'Un court-circuit offre au courant un chemin de très faible résistance, ce qui provoque une forte surintensité dangereuse ; un fusible placé en série fond dès que I dépasse son calibre (2,5 A) pour ouvrir le circuit.',
      ar: 'توفر الدارة القصيرة للتيار مساراً بمقاومة ضعيفة جداً فترتفع الشدة بشكل خطير؛ وتنصهر الصهيرة المركبة على التوالي فور تجاوز عيارها (2,5 A) لفتح الدارة وحمايتها.',
    },
    equations: [
      'I_{\\text{norm}} = \\frac{U}{R_L + r} \\quad (R_L = 12\\,\\Omega,\\; r = 0.6\\,\\Omega)',
      'I_{\\text{cc}} = \\frac{U}{r + R_{\\text{fil}}} \\gg I_{\\text{fus}} = 2.5\\,\\text{A}',
      '\\text{Si } I > I_{\\text{fus}} \\implies \\text{le fusible fond et } I \\to 0\\,\\text{A}',
    ],
    assumptions: {
      fr: 'Circuit basse tension (4,5–12 V) avec générateur (r = 0,6 Ω), lampe (R = 12 Ω), fil de court-circuit en cuivre (0,2 Ω) et fusible calibré à 2,5 A.',
      ar: 'دارة بتوتر منخفض (4,5–12 V) تتكون من مولد (r = 0,6 Ω)، ومصباح (R = 12 Ω)، وسلك نحاسي للدارة القصيرة (0,2 Ω) وصهيرة بعيار 2,5 A.',
    },
    params: [
      {
        key: 'circuitState',
        label: { fr: 'Configuration du circuit', ar: 'وضعية الدارة الكهربائية' },
        symbol: 'État',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Circuit normal', ar: 'دارة عادية' } },
          {
            value: 1,
            label: { fr: 'Court-circuit sans fusible', ar: 'دارة قصيرة بدون صهيرة' },
          },
          {
            value: 2,
            label: { fr: 'Court-circuit protégé par fusible', ar: 'دارة قصيرة محمية بصهيرة' },
          },
        ],
      },
      {
        key: 'voltage',
        label: { fr: 'Tension du générateur U', ar: 'توتر المولد U' },
        symbol: 'U',
        unit: 'V',
        min: 4.5,
        max: 12,
        step: 0.5,
        defaultValue: 6,
      },
    ],
    scenarios: [
      {
        id: 'scs-normal-6v',
        label: { fr: 'Circuit normal (6 V)', ar: 'دارة عادية (6 V)' },
        description: {
          fr: 'Le courant reste modéré (0,48 A), la lampe éclaire normalement et les fils restent froids.',
          ar: 'تبقى شدة التيار معتدلة (0,48 A)، ويضيء المصباح بشكل عادي دون سخونة الأسلاك.',
        },
        params: { circuitState: 0, voltage: 6 },
      },
      {
        id: 'scs-danger-nofuse',
        label: { fr: 'Court-circuit sans fusible (9 V)', ar: 'دارة قصيرة بدون صهيرة (9 V)' },
        description: {
          fr: 'Le courant bondit à 11,25 A ! La lampe s’éteint et le fil rougit dangereusement (risque d’incendie).',
          ar: 'تقفز الشدة إلى 11,25 A! ينطفئ المصباح ويحمر السلك بشدة (خطر اندلاع حريق).',
        },
        params: { circuitState: 1, voltage: 9 },
      },
      {
        id: 'scs-fuse-protected',
        label: { fr: 'Protection par fusible (9 V)', ar: 'الوقاية بالصهيرة (9 V)' },
        description: {
          fr: 'Dès que le pic dépasse 2,5 A, le filament du fusible fond instantanément : le courant retombe à 0 A !',
          ar: 'فور تجاوز التيار 2,5 A ينصهر سلك الصهيرة فوراً فينقطع التيار ويعود إلى 0 A!',
        },
        params: { circuitState: 2, voltage: 9 },
      },
    ],
    compute: (params) => {
      const state = Math.max(
        0,
        Math.min(2, Math.round(Number.isFinite(params.circuitState) ? params.circuitState : 0))
      );
      const voltage = Math.max(
        4.5,
        Math.min(12, Number.isFinite(params.voltage) ? params.voltage : 6)
      );

      const iNormal = voltage / (R_LAMP_OHM + R_INT_OHM);
      const iShort = voltage / (R_INT_OHM + R_SHORT_OHM);
      const liveCurrent = state === 0 ? iNormal : state === 1 ? iShort : 0;

      const lampStatus =
        state === 0 ? 'Allumée' : state === 1 ? 'Éteinte (shunt)' : 'Éteinte (coupée)';
      const safetyStatus =
        state === 0
          ? 'Sécurisé'
          : state === 1
            ? '🔥 Risque d’incendie !'
            : 'Fondu — Protégé !';

      // Build I(t) time curve over 0..2.0 s (fault occurs at t = 0.5 s)
      const timePts = [0, 0.25, 0.45, 0.5, 0.65, 0.72, 1.0, 1.4, 2.0];
      const activePts = timePts.map((t) => {
        if (state === 0) return { x: t, y: Number(iNormal.toFixed(2)) };
        if (state === 1) {
          const val = t < 0.5 ? iNormal : iShort;
          return { x: t, y: Number(val.toFixed(2)) };
        }
        // State 2: fuse blows at t = 0.65 s
        const val = t < 0.5 ? iNormal : t <= 0.65 ? iShort : 0;
        return { x: t, y: Number(val.toFixed(2)) };
      });
      const fuseThresholdPts = [
        { x: 0, y: FUSE_MELT_A },
        { x: 2.0, y: FUSE_MELT_A },
      ];

      const markers: GraphMarker[] = [
        { y: FUSE_MELT_A, label: `Seuil fusible ${FUSE_MELT_A} A`, color: '#f59e0b' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Intensité en régime établi', ar: 'شدة التيار الدائمة' },
            symbol: 'I',
            value: liveCurrent.toFixed(2),
            unit: 'A',
            accent: state === 1 ? 'rose' : state === 2 ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Pic de court-circuit', ar: 'ذروة الدارة القصيرة' },
            symbol: 'I_pic',
            value: (state === 0 ? iNormal : iShort).toFixed(2),
            unit: 'A',
            accent: state === 0 ? 'sky' : 'amber',
          },
          {
            label: { fr: 'État de la lampe', ar: 'حالة المصباح' },
            symbol: 'Lampe',
            value: lampStatus,
            unit: '',
            accent: state === 0 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Sécurité / Fusible', ar: 'السلامة / الصهيرة' },
            symbol: 'Séc.',
            value: safetyStatus,
            unit: '',
            accent: state === 1 ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution du courant I(t) face au seuil de fusion du fusible',
            ar: 'تطور شدة التيار I(t) مقارنة بعتبة انصهار الصهيرة',
          },
          xLabel: 'Temps t (s)',
          yLabel: 'Intensité I (A)',
          xMin: 0,
          xMax: 2.0,
          yMin: 0,
          yMax: Math.max(10, Math.ceil(iShort + 1)),
          series: [
            {
              label:
                state === 0
                  ? 'Courant normal I(t)'
                  : state === 1
                    ? 'Court-circuit sans fusible'
                    : 'Court-circuit coupé par fusible',
              color: state === 1 ? '#fb7185' : state === 2 ? '#34d399' : '#38bdf8',
              data: activePts,
            },
            {
              label: `Calibre fusible (${FUSE_MELT_A} A)`,
              color: '#f59e0b',
              data: fuseThresholdPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr:
            state === 0
              ? `Circuit normal sous ${voltage.toFixed(1)} V : I = ${iNormal.toFixed(2)} A (< 2,5 A), fonctionnement sûr.`
              : state === 1
                ? `DANGER ! Court-circuit non protégé : I = ${iShort.toFixed(2)} A surchauffe le fil de cuivre (🔥 Risque d’incendie !).`
                : `Protection réussie ! Le pic de ${iShort.toFixed(2)} A a fait fondre le fusible (2,5 A) : circuit ouvert, I = 0,00 A.`,
          ar:
            state === 0
              ? `دارة عادية تحت ${voltage.toFixed(1)} V: الشدة I = ${iNormal.toFixed(2)} A (< 2,5 A)، اشتغال آمن.`
              : state === 1
                ? `خطر! دارة قصيرة بدون حماية: الشدة I = ${iShort.toFixed(2)} A تسخن السلك بشدة (🔥 خطر حريق!).`
                : `حماية ناجحة! ذروة ${iShort.toFixed(2)} A صهرت الصهيرة (2,5 A): فُتحت الدارة وأصبح I = 0,00 A.`,
        },
      };
    },
  },

  // ============================================================================
  // 4. SOUND-DECIBEL-NOISE — 2AP : Intensité du son et bruit gênant
  // ============================================================================
  {
    id: 'sound-decibel-noise',
    curriculumId: '2ap-ev-intensite-son-bruit',
    batch: 5,
    cycle: 'Primaire',
    levels: ['2AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Ondes',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Intensité du son, décibels et protection contre le bruit',
      ar: 'شدة الصوت، الديسيبل والوقاية من الضجيج',
    },
    subtitle: {
      fr: 'Atténuation du niveau sonore L(d) avec la distance et seuil de danger auditif à 85 dB',
      ar: 'تناقص مستوى شدة الصوت L(d) مع المسافة وعتبة خطر السمع عند 85 dB',
    },
    hypothesis: {
      fr: 'Un son devient plus faible lorsqu’on s’éloigne de sa source : le niveau sonore diminue d’environ 6 dB chaque fois que la distance double. Au-delà de 85 dB, le bruit devient dangereux pour l’oreille.',
      ar: 'يضعف الصوت كلما ابتعدنا عن مصدره، إذ ينقص مستواه بنحو 6 dB كلما تضاعفت المسافة، وفوق 85 dB يصبح الضجيج خطيراً على الأذن.',
    },
    equations: [
      'L(d) = \\max\\left(20,\\; L_0 - 20\\,\\log_{10}(d)\\right) \\quad (\\text{dB})',
      '\\Delta L = L_0 - L(d) = 20\\,\\log_{10}(d) \\quad (\\text{atténuation})',
      'L \\ge 85\\,\\text{dB} \\implies \\text{Danger auditif !}',
    ],
    assumptions: {
      fr: 'Atténuation géométrique en champ libre par rapport au niveau de référence L₀ mesuré à d₀ = 1 m, avec un bruit de fond minimal de 20 dB.',
      ar: 'تناقص هندسي في فضاء مفتوح انطلاقاً من المستوى المرجعي L₀ المقاس على بعد d₀ = 1 m، مع حد أدنى للضوضاء الخلفية قدره 20 dB.',
    },
    params: [
      {
        key: 'source',
        label: { fr: 'Source sonore', ar: 'المصدر الصوتي' },
        symbol: 'Src',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 2,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Bibliothèque (35 dB)', ar: 'مكتبة هادئة (35 dB)' } },
          { value: 1, label: { fr: 'Salle de classe (55 dB)', ar: 'قاعة الدرس (55 dB)' } },
          { value: 2, label: { fr: 'Trafic urbain (78 dB)', ar: 'حركة المرور (78 dB)' } },
          { value: 3, label: { fr: 'Marteau-piqueur (105 dB)', ar: 'مطرقة ثاقبة (105 dB)' } },
        ],
      },
      {
        key: 'distance',
        label: { fr: 'Distance à la source d', ar: 'المسافة عن المصدر d' },
        symbol: 'd',
        unit: 'm',
        min: 1,
        max: 20,
        step: 0.5,
        defaultValue: 2,
      },
    ],
    scenarios: [
      {
        id: 'sdn-library-calm',
        label: { fr: 'Silence en bibliothèque (2 m)', ar: 'هدوء في المكتبة (2 m)' },
        description: {
          fr: 'À 2 m dans une bibliothèque, le sonomètre mesure 29,0 dB : ambiance très calme et reposante.',
          ar: 'على بعد 2 m في المكتبة يسجل مقياس الصوت 29,0 dB: جو هادئ ومريح للأذن.',
        },
        params: { source: 0, distance: 2 },
      },
      {
        id: 'sdn-traffic-close',
        label: { fr: 'Trafic urbain à 2 m', ar: 'حركة المرور على بعد 2 m' },
        description: {
          fr: 'Le bruit de la rue atteint 72,0 dB à 2 m : niveau fatigant mais sous le seuil critique de 85 dB.',
          ar: 'يبلغ ضجيج الشارع 72,0 dB على بعد 2 m: مستوى متعب لكنه دون عتبة الخطر 85 dB.',
        },
        params: { source: 2, distance: 2 },
      },
      {
        id: 'sdn-jackhammer-danger',
        label: { fr: 'Marteau-piqueur proche (1,5 m)', ar: 'مطرقة ثاقبة قريبة (1,5 m)' },
        description: {
          fr: 'À 1,5 m, le marteau-piqueur dépasse 101 dB : danger auditif immédiat ! Il faut s’éloigner à ≥ 10 m.',
          ar: 'على بعد 1,5 m تتجاوز المطرقة الثاقبة 101 dB: خطر سمعي فوري! يجب الابتعاد إلى ≥ 10 m.',
        },
        params: { source: 3, distance: 1.5 },
      },
    ],
    compute: (params) => {
      const sourceIdx = Math.max(
        0,
        Math.min(3, Math.round(Number.isFinite(params.source) ? params.source : 2))
      );
      const distance = Math.max(
        1,
        Math.min(20, Number.isFinite(params.distance) ? params.distance : 2)
      );
      const src = SOUND_SOURCES[sourceIdx];
      const levelDb = Math.max(20, src.l0Db - 20 * Math.log10(distance));
      const attenuation = src.l0Db - levelDb;

      let zoneFr = 'Calme';
      let zoneAr = 'هادئ';
      let zoneAccent: 'emerald' | 'sky' | 'amber' | 'rose' = 'emerald';
      if (levelDb >= 85) {
        zoneFr = '⚠️ Danger auditif !';
        zoneAr = '⚠️ خطر على السمع!';
        zoneAccent = 'rose';
      } else if (levelDb >= 70) {
        zoneFr = 'Fatigant';
        zoneAr = 'متعب للأذن';
        zoneAccent = 'amber';
      } else if (levelDb >= 50) {
        zoneFr = 'Modéré';
        zoneAr = 'معتدل';
        zoneAccent = 'sky';
      }

      const curvePts: { x: number; y: number }[] = [];
      for (let d = 1; d <= 20; d += 0.5) {
        const l = Math.max(20, src.l0Db - 20 * Math.log10(d));
        curvePts.push({ x: d, y: Number(l.toFixed(1)) });
      }
      const dangerPts = [
        { x: 1, y: 85 },
        { x: 20, y: 85 },
      ];

      const markers: GraphMarker[] = [
        { y: 85, label: 'Danger 85 dB', color: '#fb7185' },
        { x: distance, label: `d = ${distance.toFixed(1)} m`, color: '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Niveau sonore reçu', ar: 'مستوى الصوت المستقبل' },
            symbol: 'L(d)',
            value: levelDb.toFixed(1),
            unit: 'dB',
            accent: zoneAccent,
          },
          {
            label: { fr: 'Confort / Risque auditif', ar: 'الراحة / خطر السمع' },
            symbol: 'Zone',
            value: zoneFr,
            unit: '',
            accent: zoneAccent,
          },
          {
            label: { fr: 'Niveau source à 1 m', ar: 'شدة المصدر عند 1 m' },
            symbol: 'L₀',
            value: src.l0Db.toFixed(0),
            unit: 'dB',
            accent: 'sky',
          },
          {
            label: { fr: 'Atténuation distance', ar: 'التناقص بسبب المسافة' },
            symbol: 'ΔL',
            value: `−${attenuation.toFixed(1)}`,
            unit: 'dB',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Décroissance du niveau sonore L(d) et seuil de danger (85 dB)',
            ar: 'تناقص مستوى الصوت L(d) وعتبة الخطر السمعي (85 dB)',
          },
          xLabel: 'Distance à la source d (m)',
          yLabel: 'Niveau sonore L (dB)',
          xMin: 1,
          xMax: 20,
          yMin: 15,
          yMax: 112,
          series: [
            {
              label: `${src.nameFr} L(d)`,
              color: levelDb >= 85 ? '#fb7185' : '#38bdf8',
              data: curvePts,
            },
            {
              label: 'Seuil danger auditif (85 dB)',
              color: '#ef4444',
              data: dangerPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `${src.nameFr} à d = ${distance.toFixed(1)} m : L = ${levelDb.toFixed(1)} dB (${zoneFr}). ${levelDb >= 85 ? 'Éloigne-toi ou porte un casque antibruit !' : 'Niveau acceptable pour l’oreille.'}`,
          ar: `${src.nameAr} على بعد ${distance.toFixed(1)} m: المستوى ${levelDb.toFixed(1)} dB (${zoneAr}). ${levelDb >= 85 ? 'ابتعد عن المصدر أو استعمل واقي الأذنين!' : 'مستوى مقبول لسلامة السمع.'}`,
        },
      };
    },
  },
];
