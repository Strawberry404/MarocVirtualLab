import { LabDefinition } from '../types/lab';

const R_GAS_EA_ESTER = 6200; // E_a / R (K) for Fischer esterification kinetics
const T_REF_ESTER = 95 + 273.15; // 368.15 K
const ETA_EQ_ESTER = 67; // % equilibrium yield for equimolar primary alcohol + carboxylic acid

const R_GAS_EA_IODINE = 5200; // E_a / R (K) for S2O8^2- + 2 I^- (~43 kJ/mol)
const T_REF_IODINE = 25 + 273.15; // 298.15 K
const I2_MAX_MMOL = 20.0; // mmol/L (limiting [S2O8^2-]0 = 0.020 mol/L)

export const KA_ACETIC = 1.8e-5; // CH3COOH (pKa = 4.74)
export const KA_FORMIC = 1.8e-4; // HCOOH (pKa = 3.74)

/** Helper: esterification kinetic parameters & yield at time tMin (0..60 min) */
export function computeEsterReflux(tempC: number, waterFlow: number, catalyst: number) {
  const theta = Math.min(120, Math.max(40, tempC));
  const waterOn = waterFlow >= 0.5;
  const catOn = catalyst >= 0.5;
  const tempK = theta + 273.15;

  const arrhenius = Math.exp(R_GAS_EA_ESTER * (1 / T_REF_ESTER - 1 / tempK));
  const kReact = (catOn ? 0.055 : 0.0085) * arrhenius; // min^-1
  const kLoss = waterOn ? 0.0004 : Math.max(0, (theta - 60) / 60) * 0.028; // min^-1

  const condEff = waterOn
    ? theta < 70
      ? 100
      : Math.max(92, 99 - (theta - 70) * 0.12)
    : theta <= 65
      ? 86
      : Math.max(8, 86 - (theta - 65) * 1.42);

  const yieldAt = (tMin: number) => {
    const retention = Math.exp(-kLoss * tMin);
    return ETA_EQ_ESTER * (1 - Math.exp(-kReact * tMin)) * retention;
  };

  const idealYieldAt = (tMin: number) => {
    const retentionIdeal = Math.exp(-0.0004 * tMin);
    return ETA_EQ_ESTER * (1 - Math.exp(-kReact * tMin)) * retentionIdeal;
  };

  const yield60 = yieldAt(60);
  const vaporLossPct = (1 - Math.exp(-kLoss * 60)) * 100;
  const tHalfMin = Math.LN2 / Math.max(kReact, 1e-6);

  return {
    theta,
    waterOn,
    catOn,
    kReact,
    kLoss,
    condEff,
    yield60,
    vaporLossPct,
    tHalfMin,
    yieldAt,
    idealYieldAt,
  };
}

/** Helper: slow redox kinetics (2 I^- + S2O8^2- -> I2 + 2 SO4^2-) */
export function computeKineticsState(tempC: number, concI: number, timeSec: number) {
  const theta = Math.min(65, Math.max(15, tempC));
  const cI = Math.min(0.4, Math.max(0.05, concI));
  const t = Math.min(120, Math.max(0, timeSec));

  const tempK = theta + 273.15;
  const arrhenius = Math.exp(R_GAS_EA_IODINE * (1 / T_REF_IODINE - 1 / tempK));
  const kEff = 0.0173287 * (cI / 0.2) * arrhenius; // s^-1 -> t1/2 = 40.0 s at 25°C, 0.20 mol/L
  const tHalf = Math.LN2 / Math.max(kEff, 1e-6);

  const i2MmolAt = (sec: number) => I2_MAX_MMOL * (1 - Math.exp(-kEff * Math.max(0, sec)));
  const agClMmolAt = (sec: number) => (sec <= 0 ? 0 : I2_MAX_MMOL * (1 - Math.exp(-sec / 0.03)));

  const i2Now = i2MmolAt(t);
  const slowPct = (i2Now / I2_MAX_MMOL) * 100;
  const fastPct = t > 0 ? 100 : 0;

  return {
    theta,
    cI,
    t,
    kEff,
    tHalf,
    i2Now,
    slowPct,
    fastPct,
    i2MmolAt,
    agClMmolAt,
  };
}

/** Helper: exact quadratic acid dissociation equilibrium ([H3O+]^2 + Ka*[H3O+] - Ka*C = 0) */
export function computeAcidEquilibrium(acidType: number, conc: number) {
  const type = Math.round(Math.min(2, Math.max(0, acidType)));
  const C = Math.min(0.2, Math.max(0.001, conc));

  let ka: number | null = null;
  let nameFr = 'Acide chlorhydrique (HCl)';
  let nameAr = 'حمض الكلوريدريك (HCl)';
  let formula = 'HCl';
  let pkaLabel = 'Fort';

  if (type === 1) {
    ka = KA_ACETIC;
    nameFr = 'Acide éthanoïque (CH₃COOH)';
    nameAr = 'حمض الإيثانويك (CH₃COOH)';
    formula = 'CH₃COOH';
    pkaLabel = '4,74';
  } else if (type === 2) {
    ka = KA_FORMIC;
    nameFr = 'Acide méthanoïque (HCOOH)';
    nameAr = 'حمض الميثانويك (HCOOH)';
    formula = 'HCOOH';
    pkaLabel = '3,74';
  }

  let h3o = C;
  if (ka !== null) {
    h3o = (-ka + Math.sqrt(ka * ka + 4 * ka * C)) / 2;
  }

  const tau = Math.min(1, Math.max(0, h3o / C));
  const pH = -Math.log10(Math.max(h3o, 1e-12));
  const isTotal = type === 0;

  return {
    type,
    C,
    ka,
    nameFr,
    nameAr,
    formula,
    pkaLabel,
    h3o,
    tau,
    tauPct: tau * 100,
    pH,
    isTotal,
  };
}

export const WAVE7_C_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. REFLUX SYNTHESIS OF BANANA AROMA ESTER (TC — S1)
  // ==========================================================================
  {
    id: 'reflux-synthesis-ester',
    curriculumId: 'tc-chim-synthese-especes-chimiques',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P2',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Synthèse par chauffage à reflux (arôme de banane)',
      ar: 'التصنيع بالتسخين بالارتداد (نكهة الموز)',
    },
    subtitle: {
      fr: 'Synthèse de l’acétate d’isoamyle : rôle du réfrigérant à eau, de la température et du catalyseur H₂SO₄',
      ar: 'تصنيع إيثانوات الإيزوأميل: دور المبرد المائي، درجة الحرارة والحفاز H₂SO₄',
    },
    hypothesis: {
      fr: 'Le chauffage à reflux accélère la synthèse de l’ester grâce à la température tout en empêchant la perte de réactifs volatils par condensation continue dans le réfrigérant vertical.',
      ar: 'يسرّع التسخين بالارتداد تصنيع الإستر بفضل ارتفاع درجة الحرارة، مع منع ضياع المتفاعلات المتطايرة عبر تكاثف الأبخرة وعودتها إلى الحوجلة.',
    },
    equations: [
      'Acide éthanoïque + Alcool isoamylique ⇌ Acétate d’isoamyle + H₂O',
      'η = n_exp / n_max × 100',
      'η_éq ≈ 67 %   (mélange équimolaire)',
      'T ↑ et H₂SO₄ ⇒ vitesse ↑ sans perte si réfrigérant actif',
    ],
    assumptions: {
      fr: 'Mélange équimolaire (acide éthanoïque + alcool isoamylique) avec pierre ponce pour réguler l’ébullition ; durée de chauffage de référence : 60 min.',
      ar: 'خليط متساوي المولات (حمض الإيثانويك + كحول إيزوأميلي) مع حجر الخفاف لتنظيم الغليان؛ مدة التسخين المرجعية: 60 دقيقة.',
    },
    params: [
      {
        key: 'tempC',
        label: { fr: 'Température du chauffe-ballon (θ)', ar: 'درجة حرارة مسخن الحوجلة (θ)' },
        symbol: 'θ',
        unit: '°C',
        min: 40,
        max: 120,
        step: 5,
        defaultValue: 95,
      },
      {
        key: 'waterFlow',
        label: { fr: 'Circulation d’eau froide', ar: 'جريان الماء البارد في المبرد' },
        symbol: 'Eau',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Réfrigérant coupé', ar: 'المبرد مقطوع' } },
          { value: 1, label: { fr: 'Eau froide active', ar: 'ماء بارد نشط (أسفل ← أعلى)' } },
        ],
      },
      {
        key: 'catalyst',
        label: { fr: 'Catalyseur acide (H₂SO₄)', ar: 'الحفاز الحمضي (H₂SO₄)' },
        symbol: 'Cat.',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Sans H₂SO₄', ar: 'بدون H₂SO₄' } },
          { value: 1, label: { fr: 'Avec H₂SO₄', ar: 'بحفاز H₂SO₄' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'reflux-optimal',
        label: { fr: 'Reflux optimal (95 °C + H₂SO₄)', ar: 'ارتداد مثالي (95 °C + H₂SO₄)' },
        description: {
          fr: 'Eau froide active et catalyseur présent : reflux régulier et rendement proche de l’équilibre (≈ 63 %).',
          ar: 'الماء البارد نشط بوجود الحفاز: ارتداد منتظم ومردود قريب من التوازن (≈ 63%).',
        },
        params: { tempC: 95, waterFlow: 1, catalyst: 1 },
      },
      {
        id: 'no-cooling-hazard',
        label: { fr: 'Réfrigérant coupé (fuite vapeur)', ar: 'تبريد مقطوع (تسرب الأبخرة)' },
        description: {
          fr: 'Sans eau froide à 105 °C, les vapeurs s’échappent hors du montage et le rendement s’effondre.',
          ar: 'بدون ماء بارد عند 105 °C تتسرب الأبخرة خارج التركيب وينهار المردود.',
        },
        params: { tempC: 105, waterFlow: 0, catalyst: 1 },
      },
      {
        id: 'uncatalyzed-slow',
        label: { fr: 'Sans catalyseur H₂SO₄', ar: 'بدون حفاز H₂SO₄' },
        description: {
          fr: 'Même à 95 °C avec reflux, la synthèse reste lente sans acide sulfurique.',
          ar: 'حتى عند 95 °C مع الارتداد، يبقى التفاعل بطيئاً في غياب حمض الكبريتيك.',
        },
        params: { tempC: 95, waterFlow: 1, catalyst: 0 },
      },
    ],
    compute: (params) => {
      const r = computeEsterReflux(
        params.tempC ?? 95,
        params.waterFlow ?? 1,
        params.catalyst ?? 1
      );

      const curveActual = [];
      const curveIdeal = [];
      for (let t = 0; t <= 60; t += 2) {
        curveActual.push({ x: t, y: Number(r.yieldAt(t).toFixed(2)) });
        curveIdeal.push({ x: t, y: Number(r.idealYieldAt(t).toFixed(2)) });
      }

      const vaporAlert = !r.waterOn && r.theta > 65;

      const series = [
        {
          label: 'η(t) réel (%)',
          color: vaporAlert ? '#fb7185' : '#f59e0b',
          data: curveActual,
        },
        {
          label: 'η_éq = 67 %',
          color: '#34d399',
          dashed: true,
          data: [
            { x: 0, y: ETA_EQ_ESTER },
            { x: 60, y: ETA_EQ_ESTER },
          ],
        },
      ];
      if (!r.waterOn) {
        series.push({
          label: 'η(t) avec eau active',
          color: '#38bdf8',
          dashed: true,
          data: curveIdeal,
        });
      }

      return {
        outputs: [
          {
            label: { fr: 'Rendement ester (60 min)', ar: 'مردود الإستر (60 min)' },
            symbol: 'η',
            value: r.yield60.toFixed(1),
            unit: '%',
            accent: r.yield60 >= 55 ? 'emerald' : r.yield60 >= 30 ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Efficacité condensation', ar: 'كفاءة التكاثف' },
            symbol: 'ε',
            value: r.condEff.toFixed(0),
            unit: '%',
            accent: r.condEff >= 90 ? 'sky' : 'rose',
          },
          {
            label: { fr: 'Pertes de vapeur', ar: 'ضياع الأبخرة' },
            symbol: 'Pertes',
            value: r.vaporLossPct.toFixed(1),
            unit: '%',
            accent: vaporAlert ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Temps demi-synthèse', ar: 'زمن نصف التصنيع' },
            symbol: 't₁/₂',
            value: r.tHalfMin > 180 ? '>180' : r.tHalfMin.toFixed(1),
            unit: 'min',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution du rendement en acétate d’isoamyle η(t) sur 60 min',
            ar: 'تطور مردود إيثانوات الإيزوأميل η(t) خلال 60 دقيقة',
          },
          xLabel: 't (min)',
          yLabel: 'η (%)',
          xMin: 0,
          xMax: 60,
          yMin: 0,
          yMax: 75,
          series,
          markers: [
            {
              x: 60,
              label: `η(60)=${r.yield60.toFixed(1)}%`,
              color: vaporAlert ? '#fb7185' : '#34d399',
            },
          ],
        },
        statusNote: vaporAlert
          ? {
              fr: `ALERTE VAPEUR ! Réfrigérant coupé à ${r.theta} °C : ${r.vaporLossPct.toFixed(0)} % des réactifs s’évaporent hors du ballon. Active l’eau froide !`,
              ar: `تحذير تسرب الأبخرة! المبرد مقطوع عند ${r.theta} °C: يتطاير ${r.vaporLossPct.toFixed(0)}% من المتفاعلات خارج الحوجلة. شغّل الماء البارد!`,
            }
          : r.waterOn && r.catOn && r.theta >= 85
            ? {
                fr: `Reflux efficace à ${r.theta} °C avec H₂SO₄ : condensation ${r.condEff.toFixed(0)} %, arôme de banane synthétisé (η = ${r.yield60.toFixed(1)} %).`,
                ar: `ارتداد فعّال عند ${r.theta} °C بوجود H₂SO₄: التكاثف ${r.condEff.toFixed(0)}% وتصنيع نكهة الموز بمردود η = ${r.yield60.toFixed(1)}%.`,
              }
            : {
                fr: `Synthèse lente à ${r.theta} °C (${r.catOn ? 'avec H₂SO₄' : 'sans catalyseur'}) : augmente la température ou ajoute H₂SO₄.`,
                ar: `تصنيع بطيء عند ${r.theta} °C (${r.catOn ? 'مع H₂SO₄' : 'بدون حفاز'}): ارفع الحرارة أو أضف H₂SO₄.`,
              },
      };
    },
  },

  // ==========================================================================
  // 2. PROGRESSIVE MECHANICAL WAVE & TIME DELAY τ (2BAC — S1)
  // ==========================================================================
  {
    id: 'progressive-wave-delay',
    curriculumId: '2bac-phys-ondes-mecaniques-progressives',
    batch: 5,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S1',
    domain: 'Ondes',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Onde mécanique progressive & retard temporel τ',
      ar: 'الموجة الميكانيكية المتوالية والتأخر الزمني τ',
    },
    subtitle: {
      fr: 'Propagation d’un ébranlement le long d’une corde : célérité v, retard τ = SM / v et y_M(t) = y_S(t − τ)',
      ar: 'انتشار تشوه على طول حبل: سرعة الانتشار v، التأخر الزمني τ = SM / v و y_M(t) = y_S(t − τ)',
    },
    hypothesis: {
      fr: 'Dans un milieu homogène non amorti, tout point M reproduit exactement le mouvement de la source S avec un retard temporel τ = SM / v proportionnel à la distance et inversement proportionnel à la célérité v.',
      ar: 'في وسط متجانس غير مخمد، يعيد كل نقطة M نفس حركة المنبع S بالضبط مع تأخر زمني τ = SM / v يتناسب طردياً مع المسافة وعكسياً مع سرعة الانتشار v.',
    },
    equations: [
      'v = d / Δt = SM / τ',
      'τ = SM / v',
      'x_F = v · t   (position du front d’onde)',
      'y_M(t) = y_S(t − τ)',
    ],
    assumptions: {
      fr: 'Corde homogène, souple et non amortie de longueur 10 m avec extrémité absorbante (aucune réflexion) ; perturbation transversale gaussienne d’amplitude A = 10 cm.',
      ar: 'حبل متجانس ومرن وغير مخمد طوله 10 m ذو طرف ماص (دون انعكاس)؛ تشوه مستعرض غوسي وسعه A = 10 cm.',
    },
    params: [
      {
        key: 'speed',
        label: { fr: 'Célérité de l’onde (v)', ar: 'سرعة انتشار الموجة (v)' },
        symbol: 'v',
        unit: 'm/s',
        min: 2,
        max: 20,
        step: 0.5,
        defaultValue: 8,
      },
      {
        key: 'distSM',
        label: { fr: 'Distance source–point M (SM)', ar: 'المسافة بين المنبع والنقطة M (SM)' },
        symbol: 'SM',
        unit: 'm',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 4,
      },
      {
        key: 'pulseWidth',
        label: { fr: 'Largeur spatiale de l’ébranlement (L)', ar: 'طول التشوه (L)' },
        symbol: 'L',
        unit: 'm',
        min: 0.3,
        max: 1.2,
        step: 0.1,
        defaultValue: 0.6,
      },
    ],
    scenarios: [
      {
        id: 'nominal-delay',
        label: { fr: 'Référence Bac (SM = 4 m, v = 8 m/s)', ar: 'مرجع البكالوريا (SM = 4 m, v = 8 m/s)' },
        description: {
          fr: 'Le point M reproduit S avec un retard exact τ = 4 / 8 = 0,50 s.',
          ar: 'تعيد النقطة M حركة S بتأخر زمني مضبوط τ = 4 / 8 = 0,50 s.',
        },
        params: { speed: 8, distSM: 4, pulseWidth: 0.6 },
      },
      {
        id: 'slow-heavy-rope',
        label: { fr: 'Corde lourde (v = 3 m/s)', ar: 'حبل ثقيل (v = 3 m/s)' },
        description: {
          fr: 'Faible célérité : l’ébranlement progresse lentement et le retard τ dépasse 2 s pour SM = 6 m.',
          ar: 'سرعة انتشار ضعيفة: يتقدم التشوه ببطء ويتجاوز التأخر τ ثانيتين عند SM = 6 m.',
        },
        params: { speed: 3, distSM: 6, pulseWidth: 0.8 },
      },
      {
        id: 'high-tension-fast',
        label: { fr: 'Corde très tendue (v = 16 m/s)', ar: 'حبل شديد التوتر (v = 16 m/s)' },
        description: {
          fr: 'Grande célérité : le front atteint M = 8 m en seulement τ = 0,50 s.',
          ar: 'سرعة كبيرة: تبلغ مقدمة الموجة النقطة M = 8 m خلال τ = 0,50 s فقط.',
        },
        params: { speed: 16, distSM: 8, pulseWidth: 0.5 },
      },
    ],
    compute: (params, simTime) => {
      const v = Math.min(20, Math.max(2, params.speed ?? 8));
      const distSM = Math.min(10, Math.max(1, params.distSM ?? 4));
      const pulseL = Math.min(1.2, Math.max(0.3, params.pulseWidth ?? 0.6));

      const tau = distSM / v;
      const dtPulse = pulseL / v;
      const ampCm = 10.0;
      const sigma = Math.max(0.015, dtPulse / 3.2);
      const t0 = dtPulse * 0.65;

      const cycleT = Math.max(2.2, 11.2 / v + dtPulse + 0.35);
      const tLoc = ((simTime % cycleT) + cycleT) % cycleT;
      const xFront = Math.min(10, v * tLoc);

      const pulseShape = (tVal: number) => {
        if (tVal < 0) return 0;
        const u = (tVal - t0) / sigma;
        if (Math.abs(u) > 4.2) return 0;
        return ampCm * Math.exp(-0.5 * u * u);
      };

      const ySNow = pulseShape(tLoc);
      const yMNow = pulseShape(tLoc - tau);

      const tMax = Math.max(1.2, Number((tau + dtPulse * 1.8 + 0.25).toFixed(2)));
      const samples = 110;
      const dataS = [];
      const dataM = [];
      for (let i = 0; i <= samples; i++) {
        const t = (i / samples) * tMax;
        dataS.push({ x: Number(t.toFixed(3)), y: Number(pulseShape(t).toFixed(2)) });
        dataM.push({ x: Number(t.toFixed(3)), y: Number(pulseShape(t - tau).toFixed(2)) });
      }

      return {
        outputs: [
          {
            label: { fr: 'Retard temporel τ = SM / v', ar: 'التأخر الزمني τ = SM / v' },
            symbol: 'τ',
            value: tau.toFixed(3),
            unit: 's',
            accent: 'emerald',
          },
          {
            label: { fr: 'Position du front x_F = v·t', ar: 'موضع مقدمة الموجة x_F = v·t' },
            symbol: 'x_F',
            value: xFront.toFixed(2),
            unit: 'm',
            accent: 'sky',
          },
          {
            label: { fr: 'Élongation en M : y_M(t)', ar: 'الاستطالة عند M : y_M(t)' },
            symbol: 'y_M',
            value: yMNow.toFixed(1),
            unit: 'cm',
            accent: yMNow > 0.5 ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Durée du passage Δt₀ = L / v', ar: 'مدة التشوه Δt₀ = L / v' },
            symbol: 'Δt₀',
            value: dtPulse.toFixed(3),
            unit: 's',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Élongations y_S(t) et y_M(t) = y_S(t − τ) séparées par τ',
            ar: 'الاستطالتان y_S(t) و y_M(t) = y_S(t − τ) مفصولتان بالتأخر τ',
          },
          xLabel: 't (s)',
          yLabel: 'y (cm)',
          xMin: 0,
          xMax: tMax,
          yMin: -1,
          yMax: 12,
          series: [
            { label: 'y_S(t) [Source S]', color: '#38bdf8', data: dataS },
            { label: 'y_M(t) = y_S(t − τ) [Point M]', color: '#34d399', data: dataM },
          ],
          markers: [
            { x: Number(t0.toFixed(3)), label: 'Pic S', color: '#38bdf8' },
            {
              x: Number((t0 + tau).toFixed(3)),
              label: `Pic M (+${tau.toFixed(2)} s)`,
              color: '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `SM = ${distSM.toFixed(1)} m · v = ${v.toFixed(1)} m/s ⇒ τ = ${tau.toFixed(3)} s · y_S = ${ySNow.toFixed(1)} cm, y_M = ${yMNow.toFixed(1)} cm.`,
          ar: `SM = ${distSM.toFixed(1)} m · v = ${v.toFixed(1)} m/s ⇒ τ = ${tau.toFixed(3)} s · y_S = ${ySNow.toFixed(1)} cm و y_M = ${yMNow.toFixed(1)} cm.`,
        },
      };
    },
  },

  // ==========================================================================
  // 3. FAST VS SLOW CHEMICAL TRANSFORMATIONS & KINETIC FACTORS (2BAC — S1)
  // ==========================================================================
  {
    id: 'fast-slow-kinetics',
    curriculumId: '2bac-chim-transformations-rapides-lentes',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Transformations rapides et lentes & facteurs cinétiques',
      ar: 'التحولات السريعة والتحولات البطيئة والعوامل الحركية',
    },
    subtitle: {
      fr: 'Précipitation instantanée AgCl (< 0,1 s) vs oxydoréduction lente 2I⁻ + S₂O₈²⁻ → I₂ + 2SO₄²⁻',
      ar: 'الترسب الفوري لـ AgCl (< 0,1 s) مقابل الأكسدة والاختزال البطيء 2I⁻ + S₂O₈²⁻ → I₂ + 2SO₄²⁻',
    },
    hypothesis: {
      fr: 'Contrairement à une précipitation ionique quasi instantanée (< 0,1 s), une transformation lente évolue sur plusieurs dizaines de secondes et sa vitesse augmente fortement avec la température θ et la concentration [I⁻]₀.',
      ar: 'على عكس تفاعل الترسب الأيوني الفوري (< 0,1 s)، يتطور التحول البطيء خلال عشرات الثواني وتزداد سرعته بقوة كلما ارتفعت درجة الحرارة θ والتركيز البدئي [I⁻]₀.',
    },
    equations: [
      'Ag⁺ + Cl⁻ → AgCl(s)   (rapide, < 0,1 s)',
      '2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻   (lente)',
      '[I₂](t) = [I₂]_max · (1 − exp(−k·t))',
      't₁/₂ = ln(2) / k   (diminue si θ ↑ ou [I⁻]₀ ↑)',
    ],
    assumptions: {
      fr: 'Réactif limitant dans le bécher lent : [S₂O₈²⁻]₀ = 20,0 mmol/L (donc [I₂]_max = 20,0 mmol/L), avec ions iodure I⁻ en excès ; énergie d’activation typique E_a ≈ 43 kJ/mol.',
      ar: 'المتفاعل المحد في الكأس البطيء هو [S₂O₈²⁻]₀ = 20,0 mmol/L (أي [I₂]_max = 20,0 mmol/L) بوفرة من أيونات اليودور I⁻؛ طاقة التنشيط E_a ≈ 43 kJ/mol.',
    },
    params: [
      {
        key: 'tempC',
        label: { fr: 'Température du bain (θ)', ar: 'درجة حرارة الخليط (θ)' },
        symbol: 'θ',
        unit: '°C',
        min: 15,
        max: 65,
        step: 5,
        defaultValue: 25,
      },
      {
        key: 'concI',
        label: { fr: 'Concentration initiale [I⁻]₀', ar: 'التركيز البدئي [I⁻]₀' },
        symbol: '[I⁻]₀',
        unit: 'mol/L',
        min: 0.05,
        max: 0.4,
        step: 0.05,
        defaultValue: 0.2,
      },
      {
        key: 'timeSec',
        label: { fr: 'Instant d’observation (t)', ar: 'لحظة المعاينة (t)' },
        symbol: 't',
        unit: 's',
        min: 0,
        max: 120,
        step: 5,
        defaultValue: 30,
      },
    ],
    scenarios: [
      {
        id: 'room-reference',
        label: { fr: 'Témoin 25 °C (t = 30 s)', ar: 'شاهد 25 °C (t = 30 s)' },
        description: {
          fr: 'À 25 °C et [I⁻]₀ = 0,20 mol/L, t₁/₂ = 40 s : AgCl est déjà à 100 % tandis que I₂ jaunit progressivement.',
          ar: 'عند 25 °C و [I⁻]₀ = 0,20 mol/L يكون t₁/₂ = 40 s: يكتمل AgCl فوراً بينما يصفر محلول I₂ تدريجياً.',
        },
        params: { tempC: 25, concI: 0.2, timeSec: 30 },
      },
      {
        id: 'kinetic-quenching',
        label: { fr: 'Trempe cinétique (15 °C, dilué)', ar: 'الغطس الحركي (15 °C ومخفف)' },
        description: {
          fr: 'Refroidissement et dilution bloquent presque totalement la formation de diiode (t₁/₂ > 250 s).',
          ar: 'التبريد والتخفيف يبطئان تشكل ثنائي اليود بشكل شبه تام (t₁/₂ > 250 s).',
        },
        params: { tempC: 15, concI: 0.05, timeSec: 30 },
      },
      {
        id: 'hot-concentrated',
        label: { fr: 'Accélération forte (55 °C, 0,40 mol/L)', ar: 'تسريع قوي (55 °C و 0,40 mol/L)' },
        description: {
          fr: 'Chauffage + forte concentration réduisent t₁/₂ à ~4 s : la solution brunit très vite !',
          ar: 'التسخين والتركيز العالي يخفضان t₁/₂ إلى ~4 s فيسمرّ المحلول بسرعة كبيرة!',
        },
        params: { tempC: 55, concI: 0.4, timeSec: 30 },
      },
    ],
    compute: (params) => {
      const k = computeKineticsState(
        params.tempC ?? 25,
        params.concI ?? 0.2,
        params.timeSec ?? 30
      );

      const fastSeries = [
        { x: 0, y: 0 },
        { x: 0.2, y: I2_MAX_MMOL },
        { x: 120, y: I2_MAX_MMOL },
      ];
      const slowSeries = [];
      for (let s = 0; s <= 120; s += 2) {
        slowSeries.push({ x: s, y: Number(k.i2MmolAt(s).toFixed(2)) });
      }

      const markers = [
        {
          x: k.t,
          label: `t=${k.t}s ([I₂]=${k.i2Now.toFixed(1)})`,
          color: '#f59e0b',
        },
      ];
      if (k.tHalf <= 120) {
        markers.push({
          x: Number(k.tHalf.toFixed(1)),
          label: `t₁/₂=${k.tHalf.toFixed(1)}s`,
          color: '#34d399',
        });
      }

      return {
        outputs: [
          {
            label: { fr: 'Concentration [I₂](t)', ar: 'تركيز ثنائي اليود [I₂](t)' },
            symbol: '[I₂]',
            value: k.i2Now.toFixed(2),
            unit: 'mmol/L',
            accent: 'amber',
          },
          {
            label: { fr: 'Demi-réaction lente t₁/₂', ar: 'زمن نصف التفاعل البطيء t₁/₂' },
            symbol: 't₁/₂',
            value: k.tHalf > 240 ? '>240' : k.tHalf.toFixed(1),
            unit: 's',
            accent: k.tHalf <= 15 ? 'emerald' : k.tHalf <= 60 ? 'sky' : 'rose',
          },
          {
            label: { fr: 'Avancement lent (I₂)', ar: 'تقدم التفاعل البطيء (I₂)' },
            symbol: 'x/x_max',
            value: k.slowPct.toFixed(1),
            unit: '%',
            accent: 'amber',
          },
          {
            label: { fr: 'Précipitation AgCl (rapide)', ar: 'ترسب AgCl (سريع)' },
            symbol: 'AgCl',
            value: k.t > 0 ? '100 (<0,1 s)' : '0 (t=0)',
            unit: '%',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Comparaison cinétique : AgCl instantané vs formation lente de I₂ (mmol/L)',
            ar: 'مقارنة حركية: ترسب AgCl الفوري مقابل التشكل البطيء لـ I₂ (mmol/L)',
          },
          xLabel: 't (s)',
          yLabel: 'Produit (mmol/L)',
          xMin: 0,
          xMax: 120,
          yMin: 0,
          yMax: 22,
          series: [
            { label: 'AgCl (rapide < 0,1 s)', color: '#38bdf8', dashed: true, data: fastSeries },
            { label: '[I₂](t) (lente)', color: '#f59e0b', data: slowSeries },
          ],
          markers,
        },
        statusNote: {
          fr: `À t = ${k.t} s (${k.theta} °C, [I⁻]₀ = ${k.cI.toFixed(2)} mol/L) : AgCl est ${k.t > 0 ? 'totalement précipité' : 'non encore mélangé'}, tandis que [I₂] = ${k.i2Now.toFixed(1)} / 20 mmol/L (t₁/₂ = ${k.tHalf.toFixed(1)} s).`,
          ar: `عند t = ${k.t} s (${k.theta} °C و [I⁻]₀ = ${k.cI.toFixed(2)} mol/L): يكون AgCl ${k.t > 0 ? 'مترسباً كلياً' : 'قبل المزج'}، بينما [I₂] = ${k.i2Now.toFixed(1)} / 20 mmol/L (t₁/₂ = ${k.tHalf.toFixed(1)} s).`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. WEAK VS STRONG ACID & FINAL ADVANCEMENT RATE τ (2BAC — S1)
  // ==========================================================================
  {
    id: 'weak-strong-acid-tau',
    curriculumId: '2bac-chim-transformations-deux-sens',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Acide fort vs acide faible : taux d’avancement final τ',
      ar: 'حمض قوي مقابل حمض ضعيف: نسبة التقدم النهائي τ',
    },
    subtitle: {
      fr: 'Mesure du pH, équilibre quadratique [H₃O⁺]² + Ka·[H₃O⁺] − Ka·C = 0 et loi de dilution d’Ostwald τ(C)',
      ar: 'قياس pH، معادلة التوازن [H₃O⁺]² + Ka·[H₃O⁺] − Ka·C = 0 وقانون التخفيف لأوستوالد τ(C)',
    },
    hypothesis: {
      fr: 'À même concentration C, un acide fort (HCl) se dissocie totalement dans l’eau (τ = 100 %), alors qu’un acide faible (CH₃COOH ou HCOOH) conduit à une transformation limitée (τ < 100 %) dont le taux τ croît lorsqu’on dilue la solution.',
      ar: 'عند نفس التركيز C، يتفكك الحمض القوي (HCl) كلياً في الماء (τ = 100%)، بينما يؤدي الحمض الضعيف (CH₃COOH أو HCOOH) إلى تحول محدود (τ < 100%) تزداد نسبته τ عند تخفيف المحلول.',
    },
    equations: [
      'AH + H₂O ⇌ A⁻ + H₃O⁺',
      'pH = −log([H₃O⁺])   ⇒   [H₃O⁺] = 10^(−pH)',
      'τ = x_f / x_max = [H₃O⁺] / C',
      '[H₃O⁺]² + Ka · [H₃O⁺] − Ka · C = 0',
    ],
    assumptions: {
      fr: 'Solutions aqueuses diluées à 25 °C (autoprotolyse de l’eau négligeable devant [H₃O⁺]) ; Ka(CH₃COOH) = 1,8×10⁻⁵ et Ka(HCOOH) = 1,8×10⁻⁴.',
      ar: 'محاليل مائية مخففة عند 25 °C (التحلل البروتوني الذاتي للماء مهمل أمام [H₃O⁺])؛ Ka(CH₃COOH) = 1,8×10⁻⁵ و Ka(HCOOH) = 1,8×10⁻⁴.',
    },
    params: [
      {
        key: 'acidType',
        label: { fr: 'Nature de l’acide étudié', ar: 'طبيعة الحمض المدروس' },
        symbol: 'AH',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Acide fort HCl', ar: 'حمض قوي HCl' } },
          { value: 1, label: { fr: 'Acide éthanoïque CH₃COOH', ar: 'حمض الإيثانويك CH₃COOH' } },
          { value: 2, label: { fr: 'Acide méthanoïque HCOOH', ar: 'حمض الميثانويك HCOOH' } },
        ],
      },
      {
        key: 'conc',
        label: { fr: 'Concentration apportée (C)', ar: 'التركيز المولي المضاف (C)' },
        symbol: 'C',
        unit: 'mol/L',
        min: 0.001,
        max: 0.2,
        step: 0.001,
        defaultValue: 0.05,
      },
    ],
    scenarios: [
      {
        id: 'strong-hcl',
        label: { fr: 'Acide fort HCl (0,05 mol/L)', ar: 'حمض قوي HCl (0,05 mol/L)' },
        description: {
          fr: 'Dissociation totale : pH = 1,30 et τ = 100 %.',
          ar: 'تفكك كلي: pH = 1,30 و τ = 100%.',
        },
        params: { acidType: 0, conc: 0.05 },
      },
      {
        id: 'weak-acetic-std',
        label: { fr: 'CH₃COOH à 0,05 mol/L', ar: 'CH₃COOH عند 0,05 mol/L' },
        description: {
          fr: 'Transformation limitée : pH = 3,03 et seulement τ ≈ 1,9 % des molécules sont dissociées.',
          ar: 'تحول محدود: pH = 3,03 ونسبة التفكك τ ≈ 1,9% فقط.',
        },
        params: { acidType: 1, conc: 0.05 },
      },
      {
        id: 'ostwald-diluted',
        label: { fr: 'Dilution d’Ostwald (HCOOH 0,002 mol/L)', ar: 'تخفيف أوستوالد (HCOOH 0,002 mol/L)' },
        description: {
          fr: 'À faible concentration, le taux d’avancement final τ grimpe au-dessus de 25 % !',
          ar: 'عند التركيز الضعيف ترتفع نسبة التقدم النهائي τ لتتجاوز 25%!',
        },
        params: { acidType: 2, conc: 0.002 },
      },
    ],
    compute: (params) => {
      const eq = computeAcidEquilibrium(params.acidType ?? 1, params.conc ?? 0.05);

      const samples = 80;
      const tauHcl = [];
      const tauAcetic = [];
      const tauFormic = [];

      for (let i = 0; i <= samples; i++) {
        // Dense points near low C (0.001..0.02) to resolve Ostwald rise sharply
        const u = i / samples;
        const cVal = 0.001 + (0.2 - 0.001) * (u * u);
        tauHcl.push({ x: Number(cVal.toFixed(4)), y: 100 });
        tauAcetic.push({
          x: Number(cVal.toFixed(4)),
          y: Number(computeAcidEquilibrium(1, cVal).tauPct.toFixed(2)),
        });
        tauFormic.push({
          x: Number(cVal.toFixed(4)),
          y: Number(computeAcidEquilibrium(2, cVal).tauPct.toFixed(2)),
        });
      }

      return {
        outputs: [
          {
            label: { fr: 'pH de la solution', ar: 'pH المحلول المائي' },
            symbol: 'pH',
            value: eq.pH.toFixed(2),
            unit: '',
            accent: eq.pH < 2.2 ? 'rose' : eq.pH < 3.4 ? 'amber' : 'emerald',
          },
          {
            label: { fr: 'Taux d’avancement final τ', ar: 'نسبة التقدم النهائي τ' },
            symbol: 'τ',
            value: eq.tauPct.toFixed(1),
            unit: '%',
            accent: eq.isTotal ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Concentration [H₃O⁺]', ar: 'تركيز أيونات [H₃O⁺]' },
            symbol: '[H₃O⁺]',
            value: (eq.h3o * 1000).toFixed(2),
            unit: 'mmol/L',
            accent: 'sky',
          },
          {
            label: { fr: 'Statut de la réaction', ar: 'طبيعة التحول' },
            symbol: 'État',
            value: eq.isTotal ? 'Totale' : 'Limitée',
            unit: '',
            accent: eq.isTotal ? 'rose' : 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Loi de dilution d’Ostwald : taux d’avancement final τ(C)',
            ar: 'قانون التخفيف لأوستوالد: نسبة التقدم النهائي τ(C)',
          },
          xLabel: 'C (mol/L)',
          yLabel: 'τ (%)',
          xMin: 0,
          xMax: 0.2,
          yMin: 0,
          yMax: 105,
          series: [
            {
              label: 'HCl (acide fort, τ = 100 %)',
              color: '#fb7185',
              dashed: eq.type !== 0,
              data: tauHcl,
            },
            {
              label: 'HCOOH (Ka = 1,8×10⁻⁴)',
              color: '#38bdf8',
              dashed: eq.type !== 2,
              data: tauFormic,
            },
            {
              label: 'CH₃COOH (Ka = 1,8×10⁻⁵)',
              color: '#34d399',
              dashed: eq.type !== 1,
              data: tauAcetic,
            },
          ],
          markers: [
            {
              x: eq.C,
              label: `${eq.formula} : τ=${eq.tauPct.toFixed(1)}%`,
              color: eq.type === 0 ? '#fb7185' : eq.type === 2 ? '#38bdf8' : '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `${eq.nameFr} (C = ${eq.C.toFixed(3)} mol/L) : pH = ${eq.pH.toFixed(2)}, τ = ${eq.tauPct.toFixed(1)} % ⇒ transformation ${eq.isTotal ? 'TOTALE (τ = 1)' : 'LIMITÉE (τ < 1, deux sens)'}.`,
          ar: `${eq.nameAr} (C = ${eq.C.toFixed(3)} mol/L): pH = ${eq.pH.toFixed(2)}، τ = ${eq.tauPct.toFixed(1)}% ⇒ تحول ${eq.isTotal ? 'كلي (τ = 1)' : 'محدود (τ < 1، يحدث في المنحيين)'}.`,
        },
      };
    },
  },
];
