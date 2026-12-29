import { GraphMarker, GraphPoint, LabDefinition } from '../types/lab';

const U_GRID_MA = 220; // Tension efficace du réseau domestique marocain ONEE (V)
const ONEE_TARIFF_DH = 1.1; // Tarif indicatif ONEE (DH / kWh)

export const COMPLETE_C_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. LOI DES NŒUDS — 1AC (S2, Électricité)
  // ==========================================================================
  {
    id: 'kirchhoff-nodes',
    curriculumId: '1ac-phys-loi-noeuds',
    batch: 1,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Loi des nœuds dans un circuit en dérivation',
      ar: 'قانون العقد في دارة كهربائية مركبة على التوازي',
    },
    subtitle: {
      fr: 'Partage du courant en deux branches dérivées : I = I₁ + I₂',
      ar: 'توزع شدة التيار في فرعين على التوازي: I = I₁ + I₂',
    },
    hypothesis: {
      fr: 'Dans un circuit en dérivation, le courant principal se divise au niveau d’un nœud : la somme des intensités des courants qui arrivent à un nœud est égale à la somme des intensités des courants qui en repartent (I = I₁ + I₂).',
      ar: 'في دارة على التوازي يتفرع التيار الرئيسي عند عقدة: مجموع شدات التيارات الداخلة إلى عقدة يساوي مجموع شدات التيارات الخارجة منها (I = I₁ + I₂).',
    },
    equations: [
      'I₁ = U / R₁   et   I₂ = U / R₂',
      'I = I₁ + I₂   (Loi des nœuds / Kirchhoff)',
      '1 / R_éq = 1 / R₁ + 1 / R₂',
      'P₁ = U · I₁   et   P₂ = U · I₂',
    ],
    assumptions: {
      fr: 'Générateur de tension continue idéale U, fils de connexion et ampèremètres de résistance négligeable, deux dipôles ohmiques R₁ et R₂ montés en dérivation entre les nœuds A et B.',
      ar: 'مولد توتر مستمر مثالي U، أسلاك توصيل وأمبيرمترات ذات مقاومة مهملة، وموصلان أوميان R₁ و R₂ مركبان على التوازي بين العقدتين A و B.',
    },
    params: [
      {
        key: 'U',
        label: { fr: 'Tension du générateur U', ar: 'توتر المولد U' },
        symbol: 'U',
        unit: 'V',
        min: 3,
        max: 12,
        step: 1,
        defaultValue: 6,
      },
      {
        key: 'R1',
        label: { fr: 'Résistance branche 1 (R₁)', ar: 'مقاومة الفرع الأول (R₁)' },
        symbol: 'R₁',
        unit: 'Ω',
        min: 20,
        max: 200,
        step: 10,
        defaultValue: 60,
      },
      {
        key: 'R2',
        label: { fr: 'Résistance branche 2 (R₂)', ar: 'مقاومة الفرع الثاني (R₂)' },
        symbol: 'R₂',
        unit: 'Ω',
        min: 20,
        max: 200,
        step: 10,
        defaultValue: 120,
      },
    ],
    scenarios: [
      {
        id: 'asymmetric',
        label: { fr: 'Branches dissymétriques', ar: 'فرعان غير متماثلين' },
        description: {
          fr: 'U = 6 V, R₁ = 60 Ω, R₂ = 120 Ω : la branche la moins résistante reçoit deux fois plus de courant.',
          ar: 'U = 6 V و R₁ = 60 Ω و R₂ = 120 Ω: يمر في الفرع الأقل مقاومة ضعف شدة التيار.',
        },
        params: { U: 6, R1: 60, R2: 120 },
      },
      {
        id: 'balanced',
        label: { fr: 'Équilibre parfait (I₁ = I₂)', ar: 'توازن تام (I₁ = I₂)' },
        description: {
          fr: 'U = 6 V, R₁ = R₂ = 60 Ω : partage symétrique I₁ = I₂ = 100 mA et I = 200 mA.',
          ar: 'U = 6 V و R₁ = R₂ = 60 Ω: تقاسم متماثل للتيار I₁ = I₂ = 100 mA و I = 200 mA.',
        },
        params: { U: 6, R1: 60, R2: 60 },
      },
      {
        id: 'high-current',
        label: { fr: 'Fort courant dérivé', ar: 'تيار متفرع قوي' },
        description: {
          fr: 'U = 12 V, R₁ = 40 Ω, R₂ = 80 Ω : I₁ = 300 mA, I₂ = 150 mA et I = 450 mA.',
          ar: 'U = 12 V و R₁ = 40 Ω و R₂ = 80 Ω: شدات مرتفعة I₁ = 300 mA و I₂ = 150 mA و I = 450 mA.',
        },
        params: { U: 12, R1: 40, R2: 80 },
      },
    ],
    compute: (params) => {
      const U = Math.max(0, Number.isFinite(params.U) ? params.U : 6);
      const R1 = Math.max(1, Number.isFinite(params.R1) ? params.R1 : 60);
      const R2 = Math.max(1, Number.isFinite(params.R2) ? params.R2 : 120);

      const I1 = U / R1;
      const I2 = U / R2;
      const I = I1 + I2;
      const I1mA = I1 * 1000;
      const I2mA = I2 * 1000;
      const ImA = I * 1000;
      const Req = (R1 * R2) / (R1 + R2);
      const P1 = U * I1;
      const P2 = U * I2;

      const ptsI: GraphPoint[] = [];
      const ptsI1: GraphPoint[] = [];
      const ptsI2: GraphPoint[] = [];
      for (let u = 0; u <= 12; u += 0.5) {
        const i1 = (u / R1) * 1000;
        const i2 = (u / R2) * 1000;
        ptsI1.push({ x: u, y: i1 });
        ptsI2.push({ x: u, y: i2 });
        ptsI.push({ x: u, y: i1 + i2 });
      }
      const maxY = Math.max(100, Math.ceil(((12 / R1 + 12 / R2) * 1000) / 50) * 50);

      const markers: GraphMarker[] = [
        { x: U, label: `U = ${U.toFixed(0)} V`, color: '#facc15' },
      ];

      const isBalanced = Math.abs(I1mA - I2mA) < 0.5;
      const statusNote = isBalanced
        ? {
            fr: `Branches équilibrées : I₁ = I₂ = ${I1mA.toFixed(1)} mA ⇒ I = ${ImA.toFixed(1)} mA.`,
            ar: `فرعان متوازنان: I₁ = I₂ = ${I1mA.toFixed(1)} mA ⇐ I = ${ImA.toFixed(1)} mA.`,
          }
        : {
            fr: `Vérification au nœud A : I₁ + I₂ = ${I1mA.toFixed(1)} + ${I2mA.toFixed(1)} = ${ImA.toFixed(1)} mA = I.`,
            ar: `التحقق عند العقدة A: I₁ + I₂ = ${I1mA.toFixed(1)} + ${I2mA.toFixed(1)} = ${ImA.toFixed(1)} mA = I.`,
          };

      return {
        outputs: [
          {
            label: { fr: 'Courant principal', ar: 'شدة التيار الرئيسي' },
            symbol: 'I',
            value: ImA.toFixed(1),
            unit: 'mA',
            accent: 'amber',
          },
          {
            label: { fr: 'Courant branche 1', ar: 'تيار الفرع 1' },
            symbol: 'I₁',
            value: I1mA.toFixed(1),
            unit: 'mA',
            accent: 'sky',
          },
          {
            label: { fr: 'Courant branche 2', ar: 'تيار الفرع 2' },
            symbol: 'I₂',
            value: I2mA.toFixed(1),
            unit: 'mA',
            accent: 'emerald',
          },
          {
            label: { fr: 'Résistance équivalente', ar: 'المقاومة المكافئة' },
            symbol: 'R_éq',
            value: Req.toFixed(1),
            unit: 'Ω',
            accent: 'sky',
          },
          {
            label: { fr: 'Puissances P₁ / P₂', ar: 'القدرتان P₁ / P₂' },
            symbol: 'P₁/P₂',
            value: `${P1.toFixed(2)} / ${P2.toFixed(2)}`,
            unit: 'W',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Intensités I, I₁ et I₂ en fonction de la tension U',
            ar: 'الشدات I و I₁ و I₂ بدلالة التوتر U',
          },
          xLabel: 'U (V)',
          yLabel: 'I (mA)',
          xMin: 0,
          xMax: 12,
          yMin: 0,
          yMax: maxY,
          series: [
            { label: 'I = I₁ + I₂', color: '#facc15', data: ptsI },
            { label: 'I₁ = U/R₁', color: '#38bdf8', data: ptsI1, dashed: true },
            { label: 'I₂ = U/R₂', color: '#34d399', data: ptsI2, dashed: true },
          ],
          markers,
        },
        statusNote,
      };
    },
  },

  // ==========================================================================
  // 2. COURANT ALTERNATIF SINUSOÏDAL — 2AC (S2, Électricité)
  // ==========================================================================
  {
    id: 'ac-sinusoidal',
    curriculumId: '2ac-phys-courant-alternatif-sinusoidal',
    batch: 1,
    cycle: 'Collège',
    levels: ['2AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Tension alternative sinusoïdale et oscilloscope',
      ar: 'التوتر الكهربائي المتناوب الجيبي وراسم التذبذب',
    },
    subtitle: {
      fr: 'Amplitude U_max, tension efficace U_eff = U_max/√2, période T et fréquence f',
      ar: 'الوسع U_max، التوتر الفعال U_eff = U_max/√2، الدور T والتردد f',
    },
    hypothesis: {
      fr: 'Une tension alternative sinusoïdale u(t) = U_max·sin(2π·f·t) change périodiquement de signe au cours du temps ; sa période T = 1/f se lit à l’oscilloscope et sa valeur efficace U_eff = U_max/√2 se mesure au voltmètre en mode AC.',
      ar: 'يتغير التوتر المتناوب الجيبي u(t) = U_max·sin(2π·f·t) دورياً مع الزمن ويأخذ قيماً موجبة وسالبة؛ يُقاس دوره T = 1/f براسم التذبذب وقيمته الفعالة U_eff = U_max/√2 بالفولطمتر في الوضع المتناوب.',
    },
    equations: [
      'u(t) = U_max · sin(2π · f · t)',
      'T = 1 / f   (période en s ou ms)',
      'U_eff = U_max / √2   ≈ 0,707 · U_max',
      'U_cc = 2 · U_max   (tension crête-à-crête)',
    ],
    assumptions: {
      fr: 'Signal sinusoïdal pur délivré par un GBF (Générateur Basse Fréquence) sans composante continue, visualisé sur un oscilloscope numérique idéal et mesuré par un voltmètre RMS.',
      ar: 'إشارة جيبية خالصة يولدها مولد الترددات المنخفضة (GBF) بدون مركبة مستمرة، معاينة على راسم تذبذب مثالي ومقاسة بفولطمتر فعال (RMS).',
    },
    params: [
      {
        key: 'Umax',
        label: { fr: 'Tension maximale (amplitude) U_max', ar: 'التوتر القصوي (الوسع) U_max' },
        symbol: 'U_max',
        unit: 'V',
        min: 2,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
      {
        key: 'f',
        label: { fr: 'Fréquence du signal f', ar: 'تردد الإشارة f' },
        symbol: 'f',
        unit: 'Hz',
        min: 10,
        max: 100,
        step: 5,
        defaultValue: 50,
      },
    ],
    scenarios: [
      {
        id: 'onee-50hz',
        label: { fr: 'Standard réseau ONEE (50 Hz)', ar: 'معيار الشبكة المغربية ONEE (50 Hz)' },
        description: {
          fr: 'f = 50 Hz (T = 20 ms) et U_max = 17 V ⇒ U_eff ≈ 12,0 V (sortie transformateur 12 V AC).',
          ar: 'f = 50 Hz (T = 20 ms) و U_max = 17 V ⇐ التوتر الفعال U_eff ≈ 12,0 V.',
        },
        params: { Umax: 17, f: 50 },
      },
      {
        id: 'low-freq',
        label: { fr: 'Basse fréquence (20 Hz)', ar: 'تردد منخفض (20 Hz)' },
        description: {
          fr: 'Période longue T = 50 ms : on observe clairement une seule oscillation complète sur 50 ms.',
          ar: 'دور طويل T = 50 ms: نلاحظ بوضوح ذبذبة كاملة واحدة خلال 50 ms.',
        },
        params: { Umax: 10, f: 20 },
      },
      {
        id: 'high-freq',
        label: { fr: 'Haute fréquence (100 Hz)', ar: 'تردد مرتفع (100 Hz)' },
        description: {
          fr: 'Période courte T = 10 ms et forte amplitude U_max = 18 V : oscillations serrées.',
          ar: 'دور قصير T = 10 ms ووسع كبير U_max = 18 V: تذبذبات متقاربة على الشاشة.',
        },
        params: { Umax: 18, f: 100 },
      },
    ],
    compute: (params) => {
      const Umax = Math.max(0.5, Number.isFinite(params.Umax) ? params.Umax : 10);
      const f = Math.max(1, Number.isFinite(params.f) ? params.f : 50);

      const Tms = 1000 / f;
      const Ueff = Umax / Math.SQRT2;
      const Ucc = 2 * Umax;

      const tMaxMs = 60;
      const steps = 180;
      const wavePts: GraphPoint[] = [];
      const effPosPts: GraphPoint[] = [
        { x: 0, y: Ueff },
        { x: tMaxMs, y: Ueff },
      ];
      for (let i = 0; i <= steps; i++) {
        const tMs = (i / steps) * tMaxMs;
        const u = Umax * Math.sin(2 * Math.PI * f * (tMs / 1000));
        wavePts.push({ x: tMs, y: u });
      }

      const markers: GraphMarker[] = [];
      if (Tms <= tMaxMs) {
        markers.push({ x: Tms, label: `T = ${Tms.toFixed(1)} ms`, color: '#facc15' });
      }
      markers.push({ y: Umax, label: `U_max = ${Umax.toFixed(0)} V`, color: '#38bdf8' });

      const isGridFreq = Math.abs(f - 50) < 0.5;
      const statusNote = isGridFreq
        ? {
            fr: `Fréquence synchronisée à 50 Hz (T = 20,0 ms) comme le réseau ONEE ; U_eff = ${Ueff.toFixed(2)} V.`,
            ar: `التردد مضبوط على 50 Hz (الدور T = 20,0 ms) مثل شبكة المكتب الوطني ONEE؛ التوتر الفعال U_eff = ${Ueff.toFixed(2)} V.`,
          }
        : {
            fr: `Signal sinusoïdal de période T = ${Tms.toFixed(1)} ms et de valeur efficace U_eff = ${Ueff.toFixed(2)} V.`,
            ar: `إشارة جيبية دورها T = ${Tms.toFixed(1)} ms وقيمتها الفعالة U_eff = ${Ueff.toFixed(2)} V.`,
          };

      return {
        outputs: [
          {
            label: { fr: 'Tension efficace', ar: 'التوتر الفعال' },
            symbol: 'U_eff',
            value: Ueff.toFixed(2),
            unit: 'V',
            accent: 'emerald',
          },
          {
            label: { fr: 'Période', ar: 'الدور' },
            symbol: 'T',
            value: Tms.toFixed(1),
            unit: 'ms',
            accent: 'amber',
          },
          {
            label: { fr: 'Amplitude maximale', ar: 'التوتر القصوي' },
            symbol: 'U_max',
            value: Umax.toFixed(1),
            unit: 'V',
            accent: 'sky',
          },
          {
            label: { fr: 'Tension crête-à-crête', ar: 'التوتر من القمة إلى القمة' },
            symbol: 'U_cc',
            value: Ucc.toFixed(1),
            unit: 'V',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Oscillogramme de la tension sinusoïdale u(t)',
            ar: 'الرسم التذبذبي للتوتر المتناوب الجيبي u(t)',
          },
          xLabel: 't (ms)',
          yLabel: 'u (V)',
          xMin: 0,
          xMax: tMaxMs,
          yMin: -22,
          yMax: 22,
          series: [
            { label: 'u(t)', color: '#38bdf8', data: wavePts },
            { label: 'U_eff', color: '#34d399', data: effPosPts, dashed: true },
          ],
          markers,
        },
        statusNote,
      };
    },
  },

  // ==========================================================================
  // 3. PUISSANCE ET ÉNERGIE ÉLECTRIQUE — 3AC (S2, Électricité)
  // ==========================================================================
  {
    id: 'electric-power-energy',
    curriculumId: '3ac-phys-puissance-electrique',
    batch: 1,
    cycle: 'Collège',
    levels: ['3AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Puissance électrique, énergie (kWh) et protection par disjoncteur',
      ar: 'القدرة الكهربائية والطاقة (kWh) والحماية بقاطع التيار',
    },
    subtitle: {
      fr: 'Installation domestique 220 V ONEE : P = U·I, E = P·t et seuil de disjonction I_max',
      ar: 'التركيب المنزلي 220 V (ONEE): P = U·I و E = P·t وعتبة فصل القاطع I_max',
    },
    hypothesis: {
      fr: 'Sur le réseau domestique marocain (U = 220 V), l’intensité appelée I = P / U augmente avec la puissance totale des appareils : si I dépasse le calibre I_max du disjoncteur, celui-ci coupe le circuit pour éviter tout échauffement dangereux.',
      ar: 'في الشبكة المنزلية المغربية (U = 220 V)، تزداد شدة التيار I = P / U بازدياد القدرة الإجمالية للأجهزة: إذا تجاوزت I عيار القاطع I_max، يفصل القاطع الدارة لحماية التركيب من فرط السخونة.',
    },
    equations: [
      'P = U · I   ⇒   I = P / 220   (réseau 220 V)',
      'P_max = U · I_max   (puissance limite du disjoncteur)',
      'E (kWh) = (P / 1000) · t (h)',
      'Coût ≈ E (kWh) × 1,10 DH   (tarif indicatif ONEE)',
    ],
    assumptions: {
      fr: 'Tension efficace constante U = 220 V (50 Hz), appareils purement résistifs (facteur de puissance cos φ = 1), tarif domestique moyen indicatif de 1,10 DH/kWh.',
      ar: 'توتر فعال ثابت U = 220 V (50 Hz)، أجهزة تسخين مقاومة صرفة (cos φ = 1)، وتعريفة منزلية تقريبية قدرها 1,10 درهم لكل كيلواط-ساعة.',
    },
    params: [
      {
        key: 'P',
        label: { fr: 'Puissance totale des appareils P', ar: 'القدرة الإجمالية للأجهزة P' },
        symbol: 'P',
        unit: 'W',
        min: 100,
        max: 4000,
        step: 100,
        defaultValue: 1200,
      },
      {
        key: 'hours',
        label: { fr: 'Durée de fonctionnement t', ar: 'مدة الاشتغال t' },
        symbol: 't',
        unit: 'h',
        min: 0.5,
        max: 10,
        step: 0.5,
        defaultValue: 2,
      },
      {
        key: 'Imax',
        label: { fr: 'Calibre du disjoncteur I_max', ar: 'عيار قاطع التيار I_max' },
        symbol: 'I_max',
        unit: 'A',
        min: 10,
        max: 20,
        step: 1,
        defaultValue: 16,
        type: 'select',
        options: [
          {
            value: 10,
            label: { fr: 'Disjoncteur 10 A (2200 W max)', ar: 'قاطع التيار 10 A (أقصى قدرة 2200 W)' },
          },
          {
            value: 16,
            label: { fr: 'Disjoncteur 16 A (3520 W max)', ar: 'قاطع التيار 16 A (أقصى قدرة 3520 W)' },
          },
          {
            value: 20,
            label: { fr: 'Disjoncteur 20 A (4400 W max)', ar: 'قاطع التيار 20 A (أقصى قدرة 4400 W)' },
          },
        ],
      },
    ],
    scenarios: [
      {
        id: 'normal-home',
        label: { fr: 'Usage domestique normal', ar: 'استعمال منزلي عادي' },
        description: {
          fr: 'P = 1200 W pendant 2 h sur disjoncteur 16 A : I = 5,45 A, fonctionnement sûr.',
          ar: 'P = 1200 W لمدة ساعتين على قاطع 16 A: شدة آمنة I = 5,45 A.',
        },
        params: { P: 1200, hours: 2, Imax: 16 },
      },
      {
        id: 'overload-trip',
        label: { fr: 'Surcharge & disjonction (10 A)', ar: 'فرط الحمولة وفصل القاطع (10 A)' },
        description: {
          fr: 'Four + bouilloire = 3200 W sur disjoncteur 10 A : I = 14,55 A > 10 A ⇒ coupure immédiate !',
          ar: 'فرن + غلاية = 3200 W على قاطع 10 A: الشدة 14,55 A تتجاوز 10 A فيفصل القاطع فوراً!',
        },
        params: { P: 3200, hours: 2, Imax: 10 },
      },
      {
        id: 'heavy-safe',
        label: { fr: 'Forte charge sécurisée (20 A)', ar: 'حمولة قوية آمنة (20 A)' },
        description: {
          fr: 'P = 3600 W pendant 3 h sur disjoncteur 20 A : I = 16,36 A ≤ 20 A, énergie 10,80 kWh.',
          ar: 'P = 3600 W لمدة 3 ساعات على قاطع 20 A: اشتغال آمن وطاقة 10,80 kWh.',
        },
        params: { P: 3600, hours: 3, Imax: 20 },
      },
    ],
    compute: (params) => {
      const P = Math.max(0, Number.isFinite(params.P) ? params.P : 1200);
      const hours = Math.max(0, Number.isFinite(params.hours) ? params.hours : 2);
      const Imax = Math.max(1, Number.isFinite(params.Imax) ? params.Imax : 16);

      const I = P / U_GRID_MA;
      const Pmax = U_GRID_MA * Imax;
      const tripped = I > Imax;
      const energyKwh = (P / 1000) * hours;
      const costDh = energyKwh * ONEE_TARIFF_DH;

      const ptsEnergy: GraphPoint[] = [];
      const ptsMaxEnergy: GraphPoint[] = [];
      for (let t = 0; t <= 10; t += 0.5) {
        ptsEnergy.push({ x: t, y: (P / 1000) * t });
        ptsMaxEnergy.push({ x: t, y: (Pmax / 1000) * t });
      }
      const maxY = Math.max(10, Math.ceil(Math.max((P / 1000) * 10, (Pmax / 1000) * 10) / 5) * 5);

      const markers: GraphMarker[] = [
        { x: hours, label: `t = ${hours.toFixed(1)} h`, color: '#38bdf8' },
      ];

      const statusNote = tripped
        ? {
            fr: `DISJONCTION ! I = ${I.toFixed(2)} A dépasse le calibre I_max = ${Imax} A (P_max = ${Pmax} W). Augmentez le calibre ou réduisez P.`,
            ar: `فصل القاطع! الشدة I = ${I.toFixed(2)} A تتجاوز عيار القاطع I_max = ${Imax} A (القدرة القصوى ${Pmax} W). اختر عياراً أكبر أو خفّض P.`,
          }
        : {
            fr: `Installation sécurisée : I = ${I.toFixed(2)} A ≤ ${Imax} A (${((I / Imax) * 100).toFixed(0)} % de la capacité).`,
            ar: `التركيب آمن: I = ${I.toFixed(2)} A ≤ ${Imax} A (${((I / Imax) * 100).toFixed(0)}% من القدرة القصوى للقاطع).`,
          };

      return {
        outputs: [
          {
            label: { fr: 'Intensité appelée', ar: 'شدة التيار المستهلك' },
            symbol: 'I',
            value: I.toFixed(2),
            unit: 'A',
            accent: tripped ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Énergie consommée', ar: 'الطاقة الكهربائية' },
            symbol: 'E',
            value: energyKwh.toFixed(2),
            unit: 'kWh',
            accent: 'sky',
          },
          {
            label: { fr: 'Coût indicatif ONEE', ar: 'التكلفة التقريبية ONEE' },
            symbol: 'Coût',
            value: costDh.toFixed(2),
            unit: 'DH',
            accent: 'amber',
          },
          {
            label: { fr: 'Puissance limite', ar: 'القدرة القصوى للقاطع' },
            symbol: 'P_max',
            value: Pmax.toFixed(0),
            unit: 'W',
            accent: tripped ? 'rose' : 'sky',
          },
          {
            label: { fr: 'État du disjoncteur', ar: 'حالة قاطع التيار' },
            symbol: 'État',
            value: tripped ? 'DISJONCTÉ' : 'NORMAL',
            unit: `${Imax} A`,
            accent: tripped ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Énergie électrique E(t) consommée en fonction de la durée t',
            ar: 'الطاقة الكهربائية المستهلكة E(t) بدلالة مدة الاشتغال t',
          },
          xLabel: 't (h)',
          yLabel: 'E (kWh)',
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: maxY,
          series: [
            { label: `E (P = ${P} W)`, color: tripped ? '#fb7185' : '#38bdf8', data: ptsEnergy },
            { label: `Limite ${Imax} A (${Pmax} W)`, color: '#facc15', data: ptsMaxEnergy, dashed: true },
          ],
          markers,
        },
        statusNote,
      };
    },
  },
];
