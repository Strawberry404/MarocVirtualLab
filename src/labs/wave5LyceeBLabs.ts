import { LabDefinition } from '../types/lab';

const E_CHARGE = 1.602e-19; // C
const M_ELECTRON = 9.109e-31; // kg
const L_PLATES = 0.08; // 8 cm capacitor plate length
const G_ACCEL = 9.81; // m/s²
const OSC_XM = 0.15; // 15 cm initial spring amplitude

/** Analytical damped/undamped harmonic oscillator state at time t */
function evalOscillator(k: number, m: number, h: number, t: number) {
  const w0 = Math.sqrt(k / m);
  const gamma = h / (2 * m);
  let x = 0;
  let v = 0;

  if (gamma < w0 - 1e-4) {
    const wp = Math.sqrt(w0 * w0 - gamma * gamma);
    const decay = Math.exp(-gamma * t);
    x = OSC_XM * decay * (Math.cos(wp * t) + (gamma / wp) * Math.sin(wp * t));
    v = -OSC_XM * ((w0 * w0) / wp) * decay * Math.sin(wp * t);
  } else if (Math.abs(gamma - w0) <= 1e-4) {
    const decay = Math.exp(-gamma * t);
    x = OSC_XM * (1 + gamma * t) * decay;
    v = -OSC_XM * gamma * gamma * t * decay;
  } else {
    const s = Math.sqrt(gamma * gamma - w0 * w0);
    const r1 = -gamma + s;
    const r2 = -gamma - s;
    const c1 = (OSC_XM * r2) / (r2 - r1);
    const c2 = (-OSC_XM * r1) / (r2 - r1);
    x = c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
    v = c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t);
  }

  const Ec = 0.5 * m * v * v;
  const Epe = 0.5 * k * x * x;
  const Em = Ec + Epe;
  return { x, v, Ec, Epe, Em };
}

export const WAVE5_LYCEE_B_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. UNIFORM ELECTRIC CAPACITOR (1BAC SM)
  // ==========================================================================
  {
    id: 'uniform-electric-capacitor',
    curriculumId: '1bac-phys-energie-potentielle-electrostatique',
    batch: 1,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['SM'],
    semester: 'S1',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Champ électrostatique uniforme & déflexion électronique',
      ar: 'المجال الكهرساكن المنتظم وانحراف حزمة إلكترونات',
    },
    subtitle: {
      fr: 'Condensateur plan (U, d) : champ uniforme E = U/d, force Fₑ et trajectoire parabolique y(x)',
      ar: 'مكثف مستوٍ (U, d): المجال المنتظم E = U/d، القوة الكهرساكنة Fₑ والمسار الشلجمي y(x)',
    },
    hypothesis: {
      fr: 'Entre deux armatures planes parallèles soumises à une tension U, un électron injecté avec une vitesse horizontale v₀ subit une force électrostatique verticale constante Fₑ = e·E et décrit une parabole déviée vers la plaque positive.',
      ar: 'بين صفيحتين مستويتين متوازيتين خاضعتين لتوتر U، يخضع إلكترون محقون بسرعة أفقية v₀ لقوة كهرساكنة رأسية ثابتة Fₑ = e·E ويرسم مساراً شلجمياً منحنياً نحو الصفيحة الموجبة.',
    },
    equations: [
      'E = U / d',
      'Fₑ = e · E   (e = 1,602 × 10⁻¹⁹ C)',
      'y(x) = (e · E) / (2 · m · v₀²) · x²',
      'y_S = (e · E · L²) / (2 · m · v₀²)   (L = 8 cm)',
    ],
    assumptions: {
      fr: 'Vide poussé entre les armatures, champ électrostatique parfaitement uniforme (effets de bord négligés), poids de l’électron négligeable devant Fₑ et régime non relativiste (v₀ ≪ c).',
      ar: 'فراغ تام بين الصفيحتين، مجال كهرساكن منتظم تماماً (إهمال تأثيرات الحواف)، إهمال وزن الإلكترون أمام Fₑ وحركة غير نسبية (v₀ ≪ c).',
    },
    params: [
      {
        key: 'voltage',
        label: { fr: 'Tension entre armatures (U)', ar: 'التوتر بين الصفيحتين (U)' },
        symbol: 'U',
        unit: 'V',
        min: 100,
        max: 1000,
        step: 20,
        defaultValue: 400,
      },
      {
        key: 'plateDist',
        label: { fr: 'Distance entre plaques (d)', ar: 'المسافة بين الصفيحتين (d)' },
        symbol: 'd',
        unit: 'cm',
        min: 2,
        max: 10,
        step: 0.5,
        defaultValue: 5,
      },
      {
        key: 'v0',
        label: { fr: 'Vitesse initiale (v₀)', ar: 'السرعة البدئية (v₀)' },
        symbol: 'v₀',
        unit: '×10⁷ m/s',
        min: 1,
        max: 5,
        step: 0.25,
        defaultValue: 2.5,
      },
    ],
    scenarios: [
      {
        id: 'nominal-deflection',
        label: { fr: 'Déflexion nominale', ar: 'انحراف عادي' },
        description: {
          fr: 'U = 400 V, d = 5 cm, v₀ = 2,5×10⁷ m/s : faisceau sortant proprement.',
          ar: 'U = 400 V، d = 5 cm، v₀ = 2,5×10⁷ m/s: خروج الحزمة بوضوح.',
        },
        params: { voltage: 400, plateDist: 5, v0: 2.5 },
      },
      {
        id: 'strong-field',
        label: { fr: 'Champ intense (U = 800 V)', ar: 'مجال قوي (U = 800 V)' },
        description: {
          fr: 'Doubler U double le champ E et la déflexion verticale y_S.',
          ar: 'مضاعفة التوتر U تضاعف شدة المجال E والانحراف الرأسي y_S.',
        },
        params: { voltage: 800, plateDist: 5, v0: 2.5 },
      },
      {
        id: 'plate-collision',
        label: { fr: 'Capture sur la plaque (+)', ar: 'اصطدام بالصفيحة (+)' },
        description: {
          fr: 'À faible vitesse v₀ = 1,25×10⁷ m/s et U = 900 V, l’électron percute l’armature positive.',
          ar: 'عند سرعة ضعيفة v₀ = 1,25×10⁷ m/s و U = 900 V يصطدم الإلكترون بالصفيحة الموجبة.',
        },
        params: { voltage: 900, plateDist: 4, v0: 1.25 },
      },
    ],
    compute: (params) => {
      const U = Math.max(100, params.voltage ?? 400);
      const dCm = Math.max(2, params.plateDist ?? 5);
      const v0Scale = Math.max(1, params.v0 ?? 2.5);

      const dSI = dCm / 100;
      const v0SI = v0Scale * 1e7;
      const E = U / dSI; // V/m
      const EkVm = E / 1000;
      const Fe = E_CHARGE * E; // N
      const Fe15 = Fe * 1e15; // ×10⁻¹⁵ N

      const coeff = (E_CHARGE * E) / (2 * M_ELECTRON * v0SI * v0SI); // m⁻¹
      const yS_m = coeff * L_PLATES * L_PLATES;
      const yS_cm = yS_m * 100;
      const halfD_cm = dCm / 2;
      const hitsPlate = yS_cm >= halfD_cm;

      const pts: { x: number; y: number }[] = [];
      const plateLine: { x: number; y: number }[] = [
        { x: 0, y: Number(halfD_cm.toFixed(2)) },
        { x: 8, y: Number(halfD_cm.toFixed(2)) },
      ];

      for (let i = 0; i <= 32; i++) {
        const xCm = (i / 32) * 8;
        const xM = xCm / 100;
        const yCm = coeff * xM * xM * 100;
        pts.push({
          x: Number(xCm.toFixed(2)),
          y: Number(Math.min(halfD_cm, yCm).toFixed(3)),
        });
      }

      const yMaxGraph = Number(Math.max(halfD_cm * 1.25, Math.min(yS_cm, halfD_cm) * 1.25, 1.5).toFixed(2));

      return {
        outputs: [
          {
            label: { fr: 'Champ uniforme E = U/d', ar: 'المجال المنتظم E = U/d' },
            symbol: 'E',
            value: EkVm.toFixed(2),
            unit: 'kV/m',
            accent: 'sky',
          },
          {
            label: { fr: 'Force électrostatique Fₑ', ar: 'القوة الكهرساكنة Fₑ' },
            symbol: 'Fₑ',
            value: Fe15.toFixed(2),
            unit: '×10⁻¹⁵ N',
            accent: 'rose',
          },
          {
            label: { fr: 'Déflexion en sortie y_S', ar: 'الانحراف عند المخرج y_S' },
            symbol: 'y_S',
            value: hitsPlate ? `≥ ${halfD_cm.toFixed(2)}` : yS_cm.toFixed(2),
            unit: 'cm',
            accent: hitsPlate ? 'amber' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Trajectoire parabolique y(x) dans le condensateur (L = 8 cm)',
            ar: 'المسار الشلجمي y(x) داخل المكثف (L = 8 cm)',
          },
          xLabel: 'x (cm)',
          yLabel: 'y (cm)',
          xMin: 0,
          xMax: 8,
          yMin: 0,
          yMax: yMaxGraph,
          series: [
            { label: 'y(x) électron', color: '#38bdf8', data: pts },
            { label: 'Plaque (+) d/2', color: '#f43f5e', data: plateLine, dashed: true },
          ],
          markers: [
            {
              x: 8,
              y: Math.min(halfD_cm, yS_cm),
              label: hitsPlate ? 'Impact plaque (+)' : `y_S = ${yS_cm.toFixed(2)} cm`,
              color: hitsPlate ? '#f59e0b' : '#34d399',
            },
          ],
        },
        statusNote: hitsPlate
          ? {
              fr: `L’électron heurte l’armature positive (+d/2 = ${halfD_cm.toFixed(2)} cm) avant la sortie ! Augmente v₀ ou d, ou réduis U.`,
              ar: `يصطدم الإلكترون بالصفيحة الموجبة (+d/2 = ${halfD_cm.toFixed(2)} cm) قبل المخرج! زد من v₀ أو d أو خفّض U.`,
            }
          : {
              fr: `Trajectoire parabolique libre : y_S = ${yS_cm.toFixed(2)} cm < d/2 (${halfD_cm.toFixed(2)} cm), puis mouvement rectiligne uniforme vers l’écran.`,
              ar: `مسار شلجمي حر: y_S = ${yS_cm.toFixed(2)} cm < d/2 (${halfD_cm.toFixed(2)} cm)، ثم حركة مستقيمية منتظمة نحو الشاشة.`,
            },
      };
    },
  },

  // ==========================================================================
  // 2. OSCILLATION ENERGY DIAGRAM (2BAC PC/SVT/SM)
  // ==========================================================================
  {
    id: 'oscillation-energy-diagram',
    curriculumId: '2bac-phys-aspects-energetiques-oscillations',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Aspects énergétiques des oscillations mécaniques',
      ar: 'المظاهر الطاقية للتذبذبات الميكانيكية',
    },
    subtitle: {
      fr: 'Échanges périodiques Ec(t) ↔ Epe(t) et dissipation de l’énergie mécanique Em(t)',
      ar: 'التبادلات الدورية بين Ec(t) و Epe(t) وتبدد الطاقة الميكانيكية Em(t)',
    },
    hypothesis: {
      fr: 'Pour un oscillateur élastique horizontal sans frottement (h = 0), l’énergie mécanique Em = Ec + Epe se conserve. En présence d’un frottement fluide (h > 0), Em décroît au profit de l’énergie thermique dissipée.',
      ar: 'بالنسبة لمذبذب مرن أفقي بدون احتكاك (h = 0) تنحفظ الطاقة الميكانيكية Em = Ec + Epe. وعند وجود احتكاك مائع (h > 0) تتناقص Em بسبب تبدد الطاقة الحرارية.',
    },
    equations: [
      'Ec(t) = ½ · m · v(t)²   ;   Epe(t) = ½ · k · x(t)²',
      'Em(t) = Ec(t) + Epe(t)   ;   Em₀ = ½ · k · Xm²',
      'dEm / dt = −h · v² ≤ 0   ;   T₀ = 2π√(m / k)',
    ],
    assumptions: {
      fr: 'Ressort idéal de masse négligeable à spires non jointives, amplitude initiale Xm = 15 cm, frottement fluide visqueux f = −h·v.',
      ar: 'نابض مثالي ذو كتلة مهملة ولفات غير متصلة، وسع بدئي Xm = 15 cm، واحتكاك مائع خطي f = −h·v.',
    },
    params: [
      {
        key: 'k',
        label: { fr: 'Raideur du ressort (k)', ar: 'صلابة النابض (k)' },
        symbol: 'k',
        unit: 'N/m',
        min: 10,
        max: 80,
        step: 5,
        defaultValue: 40,
      },
      {
        key: 'mass',
        label: { fr: 'Masse du mobile (m)', ar: 'كتلة الجسم الصلب (m)' },
        symbol: 'm',
        unit: 'kg',
        min: 0.1,
        max: 1.0,
        step: 0.05,
        defaultValue: 0.4,
      },
      {
        key: 'damping',
        label: { fr: 'Amortissement fluide (h)', ar: 'معامل الاحتكاك المائع (h)' },
        symbol: 'h',
        unit: 'N·s/m',
        min: 0,
        max: 0.8,
        step: 0.05,
        defaultValue: 0.15,
      },
    ],
    scenarios: [
      {
        id: 'conservative-ideal',
        label: { fr: 'Oscillateur conservatif (h = 0)', ar: 'مذبذب محافظ (h = 0)' },
        description: {
          fr: 'Sans frottement : Em reste strictement constante et Ec ↔ Epe s’échangent à la période T₀/2.',
          ar: 'بدون احتكاك: تبقى Em ثابتة تماماً وتتبادل Ec و Epe بدور T₀/2.',
        },
        params: { k: 40, mass: 0.4, damping: 0 },
      },
      {
        id: 'weak-damping',
        label: { fr: 'Régime pseudo-périodique', ar: 'نظام شبه دوري' },
        description: {
          fr: 'h = 0,15 N·s/m : décroissance progressive en escalier de Em(t).',
          ar: 'h = 0,15 N·s/m: تناقص تدريجي للطاقة الميكانيكية Em(t).',
        },
        params: { k: 40, mass: 0.4, damping: 0.15 },
      },
      {
        id: 'strong-damping',
        label: { fr: 'Fort amortissement (h = 0,7)', ar: 'خمود قوي (h = 0,7)' },
        description: {
          fr: 'Dissipation rapide de l’énergie mécanique sous forme thermique.',
          ar: 'تبدد سريع للطاقة الميكانيكية على شكل حرارة.',
        },
        params: { k: 30, mass: 0.3, damping: 0.7 },
      },
    ],
    compute: (params, simTime) => {
      const k = Math.max(10, params.k ?? 40);
      const m = Math.max(0.1, params.mass ?? 0.4);
      const h = Math.max(0, params.damping ?? 0.15);

      const Em0 = 0.5 * k * OSC_XM * OSC_XM;
      const T0 = 2 * Math.PI * Math.sqrt(m / k);
      const tCur = simTime % 3.0;
      const cur = evalOscillator(k, m, h, tCur);
      const dEm = Math.max(0, Em0 - cur.Em);

      const ecPts: { x: number; y: number }[] = [];
      const epePts: { x: number; y: number }[] = [];
      const emPts: { x: number; y: number }[] = [];

      const N = 90;
      const tMax = 3.0;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * tMax;
        const st = evalOscillator(k, m, h, t);
        ecPts.push({ x: Number(t.toFixed(3)), y: Number(st.Ec.toFixed(4)) });
        epePts.push({ x: Number(t.toFixed(3)), y: Number(st.Epe.toFixed(4)) });
        emPts.push({ x: Number(t.toFixed(3)), y: Number(st.Em.toFixed(4)) });
      }

      return {
        outputs: [
          {
            label: { fr: 'Énergie cinétique Ec(t)', ar: 'الطاقة الحركية Ec(t)' },
            symbol: 'Ec',
            value: cur.Ec.toFixed(3),
            unit: 'J',
            accent: 'sky',
          },
          {
            label: { fr: 'Énergie potentielle Epe(t)', ar: 'طاقة الوضع المرنة Epe(t)' },
            symbol: 'Epe',
            value: cur.Epe.toFixed(3),
            unit: 'J',
            accent: 'amber',
          },
          {
            label: { fr: 'Énergie mécanique Em(t)', ar: 'الطاقة الميكانيكية Em(t)' },
            symbol: 'Em',
            value: cur.Em.toFixed(3),
            unit: 'J',
            accent: 'emerald',
          },
          {
            label: { fr: 'Énergie dissipée ΔEm', ar: 'الطاقة المبددة ΔEm' },
            symbol: 'ΔEm',
            value: dEm.toFixed(3),
            unit: 'J',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Diagramme énergétique Ec(t), Epe(t) et Em(t)',
            ar: 'المخطط الطاقي Ec(t) و Epe(t) و Em(t)',
          },
          xLabel: 't (s)',
          yLabel: 'Énergie (J)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax: Number((Em0 * 1.18).toFixed(3)),
          series: [
            { label: 'Ec(t)', color: '#38bdf8', data: ecPts },
            { label: 'Epe(t)', color: '#f59e0b', data: epePts },
            { label: 'Em(t)', color: '#34d399', data: emPts },
          ],
          markers: [
            { x: tCur, label: `t = ${tCur.toFixed(2)} s`, color: '#e2e8f0' },
          ],
        },
        statusNote:
          h < 0.005
            ? {
                fr: `Conservation stricte : Em = Em₀ = ${Em0.toFixed(3)} J (période propre T₀ = ${T0.toFixed(2)} s, période énergétique Tₑ = ${(T0 / 2).toFixed(2)} s).`,
                ar: `انحفاظ تام للطاقة: Em = Em₀ = ${Em0.toFixed(3)} J (الدور الخاص T₀ = ${T0.toFixed(2)} s، دور الطاقة Tₑ = ${(T0 / 2).toFixed(2)} s).`,
              }
            : {
                fr: `Oscillateur amorti (Em₀ = ${Em0.toFixed(3)} J) : ${((dEm / Em0) * 100).toFixed(0)} % de l’énergie mécanique déjà dissipée par frottement.`,
                ar: `مذبذب مخمد (Em₀ = ${Em0.toFixed(3)} J): تم تبديد ${((dEm / Em0) * 100).toFixed(0)} % من الطاقة الميكانيكية بالاحتكاك.`,
              },
      };
    },
  },

  // ==========================================================================
  // 3. SPONTANEOUS EVOLUTION Qr vs K (2BAC PC/SVT/SM)
  // ==========================================================================
  {
    id: 'spontaneous-evolution-qr',
    curriculumId: '2bac-chim-evolution-spontanee',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Critère d’évolution spontanée (Qr,i vs K)',
      ar: 'معيار التطور التلقائي لمجموعة كيميائية (Qr,i و K)',
    },
    subtitle: {
      fr: 'Comparaison du quotient de réaction initial Qr,i à la constante d’équilibre K',
      ar: 'مقارنة خارج التفاعل البدئي Qr,i بثابتة التوازن K لتحديد منحى التطور',
    },
    hypothesis: {
      fr: 'Tout système chimique hors équilibre évolue spontanément de manière à ce que son quotient de réaction Qr(t) tende vers la constante d’équilibre K : sens direct si Qr,i < K, sens inverse si Qr,i > K.',
      ar: 'تتطور كل مجموعة كيميائية خارج التوازن تلقائياً بحيث يؤول خارج التفاعل Qr(t) نحو ثابتة التوازن K: المنحى المباشر إذا كان Qr,i < K والمنحى المعاكس إذا كان Qr,i > K.',
    },
    equations: [
      'aA + bB ⇌ cC + dD   ;   Qr = ([C]^c · [D]^d) / ([A]^a · [B]^b)',
      'Qr,i < K  ⇒  Sens direct (1)   ;   Qr,i > K  ⇒  Sens inverse (2)',
      'Qr,i = K  ⇒  Équilibre dynamique   ;   Qr(t) → K',
    ],
    assumptions: {
      fr: 'Température constante (K = cte), espèces en solution aqueuse diluée (activités assimilées aux concentrations molaires) et relaxation cinétique exponentielle vers l’équilibre.',
      ar: 'درجة حرارة ثابتة (K ثابتة)، أنواع كيميائية في محلول مائي مخفف وتقارب أسي لـ Qr(t) نحو حالة التوازن.',
    },
    params: [
      {
        key: 'qri',
        label: { fr: 'Quotient initial (Qr,i)', ar: 'خارج التفاعل البدئي (Qr,i)' },
        symbol: 'Qr,i',
        unit: '',
        min: 0.1,
        max: 10.0,
        step: 0.1,
        defaultValue: 0.4,
      },
      {
        key: 'kEq',
        label: { fr: 'Constante d’équilibre (K)', ar: 'ثابتة التوازن (K)' },
        symbol: 'K',
        unit: '',
        min: 0.5,
        max: 8.0,
        step: 0.1,
        defaultValue: 2.5,
      },
    ],
    scenarios: [
      {
        id: 'direct-evolution',
        label: { fr: 'Sens direct (Qr,i < K)', ar: 'المنحى المباشر (Qr,i < K)' },
        description: {
          fr: 'Qr,i = 0,4 < K = 2,5 : formation spontanée de produits.',
          ar: 'Qr,i = 0,4 < K = 2,5: تكون تلقائي للنواتج.',
        },
        params: { qri: 0.4, kEq: 2.5 },
      },
      {
        id: 'inverse-evolution',
        label: { fr: 'Sens inverse (Qr,i > K)', ar: 'المنحى المعاكس (Qr,i > K)' },
        description: {
          fr: 'Qr,i = 7,5 > K = 2,5 : régénération spontanée des réactifs.',
          ar: 'Qr,i = 7,5 > K = 2,5: تكون تلقائي للمتفاعلات.',
        },
        params: { qri: 7.5, kEq: 2.5 },
      },
      {
        id: 'dynamic-equilibrium',
        label: { fr: 'État d’équilibre (Qr,i = K)', ar: 'حالة التوازن (Qr,i = K)' },
        description: {
          fr: 'Qr,i = K = 4,0 : aucune évolution macroscopique, équilibre dynamique.',
          ar: 'Qr,i = K = 4,0: لا يوجد تطور ماكروسكوبي، توازن ديناميكي.',
        },
        params: { qri: 4.0, kEq: 4.0 },
      },
    ],
    compute: (params, simTime) => {
      const qri = Math.max(0.1, params.qri ?? 0.4);
      const kEq = Math.max(0.5, params.kEq ?? 2.5);
      const tau = 2.0;
      const tMax = 10.0;
      const tCur = simTime % tMax;

      const diff = qri - kEq;
      const isEq = Math.abs(diff) <= Math.max(0.08, 0.03 * kEq);
      const isDirect = !isEq && qri < kEq;

      const qrNow = kEq + (qri - kEq) * Math.exp(-tCur / tau);
      const ratio = qri / kEq;

      const qrPts: { x: number; y: number }[] = [];
      const kPts: { x: number; y: number }[] = [
        { x: 0, y: Number(kEq.toFixed(2)) },
        { x: tMax, y: Number(kEq.toFixed(2)) },
      ];

      for (let i = 0; i <= 50; i++) {
        const t = (i / 50) * tMax;
        const val = kEq + (qri - kEq) * Math.exp(-t / tau);
        qrPts.push({ x: Number(t.toFixed(2)), y: Number(val.toFixed(3)) });
      }

      const yMax = Number((Math.max(qri, kEq) * 1.2 + 0.5).toFixed(1));
      const curveColor = isEq ? '#34d399' : isDirect ? '#38bdf8' : '#f43f5e';

      return {
        outputs: [
          {
            label: { fr: 'Sens spontané', ar: 'منحى التطور التلقائي' },
            symbol: 'Sens',
            value: isEq ? 'Équilibre' : isDirect ? 'Direct (→)' : 'Inverse (←)',
            unit: '',
            accent: isEq ? 'emerald' : isDirect ? 'sky' : 'rose',
          },
          {
            label: { fr: 'Quotient instantané Qr(t)', ar: 'خارج التفاعل اللحظي Qr(t)' },
            symbol: 'Qr(t)',
            value: qrNow.toFixed(2),
            unit: '',
            accent: 'amber',
          },
          {
            label: { fr: 'Rapport Qr,i / K', ar: 'النسبة Qr,i / K' },
            symbol: 'Qr,i/K',
            value: ratio.toFixed(2),
            unit: '',
            accent: isEq ? 'emerald' : 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Relaxation exponentielle de Qr(t) vers K',
            ar: 'تطور خارج التفاعل Qr(t) نحو ثابتة التوازن K',
          },
          xLabel: 't (s)',
          yLabel: 'Qr(t)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax,
          series: [
            { label: 'Qr(t)', color: curveColor, data: qrPts },
            { label: `K = ${kEq.toFixed(1)}`, color: '#fbbf24', data: kPts, dashed: true },
          ],
          markers: [
            { x: tCur, y: qrNow, label: `Qr = ${qrNow.toFixed(2)}`, color: curveColor },
          ],
        },
        statusNote: isEq
          ? {
              fr: `Qr,i ≈ K (${kEq.toFixed(1)}) : le système est déjà à l’état d’équilibre dynamique (v_direct = v_inverse).`,
              ar: `Qr,i ≈ K (${kEq.toFixed(1)}): المجموعة في حالة توازن ديناميكي (سرعة التفاعل المباشر تساوي المعاكس).`,
            }
          : isDirect
          ? {
              fr: `Qr,i = ${qri.toFixed(1)} < K = ${kEq.toFixed(1)} : évolution spontanée dans le sens direct (1) avec formation de produits.`,
              ar: `Qr,i = ${qri.toFixed(1)} < K = ${kEq.toFixed(1)}: تطور تلقائي في المنحى المباشر (1) مع تكون النواتج.`,
            }
          : {
              fr: `Qr,i = ${qri.toFixed(1)} > K = ${kEq.toFixed(1)} : évolution spontanée dans le sens inverse (2) avec régénération des réactifs.`,
              ar: `Qr,i = ${qri.toFixed(1)} > K = ${kEq.toFixed(1)}: تطور تلقائي في المنحى المعاكس (2) مع تكون المتفاعلات.`,
            },
      };
    },
  },

  // ==========================================================================
  // 4. NEWTON'S SECOND LAW CART ON INCLINE (2BAC PC/SVT/SM)
  // ==========================================================================
  {
    id: 'newton-second-law-cart',
    curriculumId: '2bac-phys-lois-de-newton',
    batch: 3,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Deuxième loi de Newton sur plan incliné',
      ar: 'القانون الثاني لنيوتن على مستوى مائل',
    },
    subtitle: {
      fr: 'Banc à coussin d’air incliné : accélération a = g·sin α − f/m, réaction normale R_N et v(t)',
      ar: 'سكة مائلة: التسارع a = g·sin α − f/m، رد الفعل المنظمي R_N ومنحنى السرعة v(t)',
    },
    hypothesis: {
      fr: 'Dans un référentiel galiléen terrestre, la somme vectorielle des forces extérieures appliquées au chariot est égale au produit de sa masse par son vecteur accélération : P + R_N + f = m·a.',
      ar: 'في معلم غاليلي أرضي، يساوي المجموع المتجهي للقوى الخارجية المطبقة على الجسم جداء كتلته في متجهة تسارعه: P + R_N + f = m·a.',
    },
    equations: [
      '∑ F_ext = m · a   ⇒   P + R_N + f = m · a',
      'a = g · sin(α) − f / m   (si m·g·sin α > f)',
      'R_N = m · g · cos(α)',
      'v(t) = a · t   ;   x(t) = ½ · a · t²',
    ],
    assumptions: {
      fr: 'Référentiel terrestre supposé galiléen, chariot en translation rectiligne lâché sans vitesse initiale (v₀ = 0), force de frottement constante f opposée au mouvement.',
      ar: 'معلم أرضي يُعتبر غاليلياً، حركة إزاحة مستقيمية بدون سرعة بدئية (v₀ = 0)، وقوة احتكاك ثابتة f معاكسة لمنحى الحركة.',
    },
    params: [
      {
        key: 'angle',
        label: { fr: 'Angle d’inclinaison (α)', ar: 'زاوية ميل المستوى (α)' },
        symbol: 'α',
        unit: '°',
        min: 5,
        max: 40,
        step: 1,
        defaultValue: 20,
      },
      {
        key: 'mass',
        label: { fr: 'Masse du mobile (m)', ar: 'كتلة المتحرك (m)' },
        symbol: 'm',
        unit: 'kg',
        min: 0.2,
        max: 2.0,
        step: 0.1,
        defaultValue: 0.5,
      },
      {
        key: 'friction',
        label: { fr: 'Force de frottement (f)', ar: 'شدة قوة الاحتكاك (f)' },
        symbol: 'f',
        unit: 'N',
        min: 0,
        max: 2.0,
        step: 0.1,
        defaultValue: 0.3,
      },
    ],
    scenarios: [
      {
        id: 'air-track-frictionless',
        label: { fr: 'Sans frottement (f = 0)', ar: 'بدون احتكاك (f = 0)' },
        description: {
          fr: 'α = 20°, f = 0 N : a = g·sin(20°) = 3,36 m/s², indépendante de m.',
          ar: 'α = 20° و f = 0 N: التسارع a = g·sin(20°) = 3,36 m/s² مستقل عن الكتلة m.',
        },
        params: { angle: 20, mass: 0.5, friction: 0 },
      },
      {
        id: 'moderate-friction',
        label: { fr: 'Descente freinée (f = 0,8 N)', ar: 'نزول باحتكاك (f = 0,8 N)' },
        description: {
          fr: 'α = 25°, m = 0,6 kg, f = 0,8 N : pente de v(t) réduite par f/m.',
          ar: 'α = 25°، m = 0,6 kg، f = 0,8 N: ينقص ميل المنحنى v(t) بمقدار f/m.',
        },
        params: { angle: 25, mass: 0.6, friction: 0.8 },
      },
      {
        id: 'static-stuck',
        label: { fr: 'Immobilisation (f ≥ mg·sin α)', ar: 'سكون الجسم (f ≥ mg·sin α)' },
        description: {
          fr: 'À faible pente α = 10° et f = 1,5 N, le frottement bloque le mobile (a = 0).',
          ar: 'عند زاوية صغيرة α = 10° و f = 1,5 N يمنع الاحتكاك انزلاق الجسم (a = 0).',
        },
        params: { angle: 10, mass: 0.4, friction: 1.5 },
      },
    ],
    compute: (params, simTime) => {
      const alphaDeg = Math.max(5, params.angle ?? 20);
      const m = Math.max(0.2, params.mass ?? 0.5);
      const f = Math.max(0, params.friction ?? 0.3);

      const alphaRad = (alphaDeg * Math.PI) / 180;
      const Px = m * G_ACCEL * Math.sin(alphaRad);
      const Rn = m * G_ACCEL * Math.cos(alphaRad);
      const aIdeal = G_ACCEL * Math.sin(alphaRad);
      const aRaw = aIdeal - f / m;
      const isStuck = aRaw <= 0;
      const a = isStuck ? 0 : aRaw;

      const tMax = 2.5;
      const tCur = simTime % tMax;
      const vCur = a * tCur;
      const xCur = 0.5 * a * tCur * tCur;

      const vPts: { x: number; y: number }[] = [];
      const vIdealPts: { x: number; y: number }[] = [];
      for (let i = 0; i <= 25; i++) {
        const t = (i / 25) * tMax;
        vPts.push({ x: Number(t.toFixed(2)), y: Number((a * t).toFixed(3)) });
        vIdealPts.push({ x: Number(t.toFixed(2)), y: Number((aIdeal * t).toFixed(3)) });
      }

      const yMax = Number(Math.max(2, aIdeal * tMax * 1.15).toFixed(1));

      return {
        outputs: [
          {
            label: { fr: 'Accélération a', ar: 'التسارع a' },
            symbol: 'a',
            value: a.toFixed(2),
            unit: 'm/s²',
            accent: isStuck ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Vitesse instantanée v(t)', ar: 'السرعة اللحظية v(t)' },
            symbol: 'v(t)',
            value: vCur.toFixed(2),
            unit: 'm/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Distance parcourue x(t)', ar: 'المسافة المقطوعة x(t)' },
            symbol: 'x(t)',
            value: xCur.toFixed(2),
            unit: 'm',
            accent: 'amber',
          },
          {
            label: { fr: 'Réaction normale R_N', ar: 'رد الفعل المنظمي R_N' },
            symbol: 'R_N',
            value: Rn.toFixed(2),
            unit: 'N',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution linéaire de la vitesse v(t) = a·t',
            ar: 'تطور السرعة الخطي v(t) = a·t',
          },
          xLabel: 't (s)',
          yLabel: 'v (m/s)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax,
          series: [
            { label: 'v(t) réel', color: '#38bdf8', data: vPts },
            { label: 'v(t) sans frottement', color: '#94a3b8', data: vIdealPts, dashed: true },
          ],
          markers: [
            { x: tCur, y: vCur, label: `v = ${vCur.toFixed(2)} m/s`, color: '#34d399' },
          ],
        },
        statusNote: isStuck
          ? {
              fr: `Mobile immobile : f (${f.toFixed(1)} N) ≥ mg·sin α (${Px.toFixed(2)} N) ⇒ a = 0 m/s².`,
              ar: `الجسم ساكن: f (${f.toFixed(1)} N) ≥ mg·sin α (${Px.toFixed(2)} N) وبالتالي a = 0 m/s².`,
            }
          : {
              fr: `MRUA de pente a = ${a.toFixed(2)} m/s² (composante motrice P_x = ${Px.toFixed(2)} N, réaction normale R_N = ${Rn.toFixed(2)} N).`,
              ar: `حركة مستقيمية متغيرة بانتظام بتسارع a = ${a.toFixed(2)} m/s² (المركبة المحركة P_x = ${Px.toFixed(2)} N ورد الفعل المنظمي R_N = ${Rn.toFixed(2)} N).`,
            },
      };
    },
  },
];
