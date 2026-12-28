import { LabDefinition } from '../types/lab';

const G_ACCEL = 9.81;

export const COMPLETE_D_LABS: LabDefinition[] = [
  // 1. FORCES & MACHINES SIMPLES (4AP)
  {
    id: 'forces-machines',
    curriculumId: '4ap-ev-forces-machines-simples',
    batch: 3,
    cycle: 'Primaire',
    levels: ['3AP', '4AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Forces et machines simples : poulie fixe et palan',
      ar: 'القوى والآلات البسيطة: البكرة الثابتة والملفاف',
    },
    subtitle: {
      fr: 'Poids P = m·g, force motrice F = P / N et avantage mécanique d’un palan',
      ar: 'الوزن P = m·g، القوة المحركة F = P / N والفائدة الميكانيكية للبكرات',
    },
    hypothesis: {
      fr: 'Une poulie fixe change seulement le sens de la force, tandis qu’un palan à N brins porteurs divise l’effort nécessaire par N tout en multipliant la longueur de corde à tirer par N.',
      ar: 'البكرة الثابتة تغير فقط منحى القوة، بينما الملفاف ذو N حبلاً حاملاً يقسم القوة اللازمة على N ويضرب طول الحبل المسحوب في N.',
    },
    equations: [
      'P = m · g   (g = 9,81 N/kg)',
      'F = P / N   (N = nombre de brins porteurs)',
      'A_m = P / F = N   (avantage mécanique)',
      'L_corde = N · h   (conservation du travail : F·L = P·h)',
    ],
    assumptions: {
      fr: 'Poulies idéales sans frottement sur leurs axes, corde inextensible de masse négligeable, levage à vitesse constante.',
      ar: 'بكرات مثالية بدون احتكاك على المحاور، حبل غير قابل للامتداد وذو كتلة مهملة، ورفع بسرعة ثابتة.',
    },
    params: [
      {
        key: 'm',
        label: { fr: 'Masse de la charge m', ar: 'كتلة الحمولة m' },
        symbol: 'm',
        unit: 'kg',
        min: 2,
        max: 20,
        step: 2,
        defaultValue: 10,
      },
      {
        key: 'pulleyType',
        label: { fr: 'Système de poulies', ar: 'نظام البكرات' },
        symbol: 'N',
        unit: 'brins',
        min: 1,
        max: 4,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 1, label: { fr: 'Poulie fixe (1 brin)', ar: 'بكرة ثابتة (حبل واحد)' } },
          { value: 2, label: { fr: 'Palan 2 brins', ar: 'ملفاف بحبلين (2)' } },
          { value: 4, label: { fr: 'Palan 4 brins', ar: 'ملفاف بـ 4 حبال (4)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'fixed-10kg',
        label: { fr: 'Poulie fixe (10 kg)', ar: 'بكرة ثابتة (10 kg)' },
        description: {
          fr: 'Force motrice égale au poids (F = P ≈ 98,1 N).',
          ar: 'القوة المحركة تساوي الوزن (F = P ≈ 98,1 N).',
        },
        params: { m: 10, pulleyType: 1 },
      },
      {
        id: 'palan-2',
        label: { fr: 'Palan 2 brins (12 kg)', ar: 'ملفاف بحبلين (12 kg)' },
        description: {
          fr: 'L’effort est divisé par 2 grâce à la poulie mobile.',
          ar: 'تنخفض القوة إلى النصف بفضل البكرة المتحركة.',
        },
        params: { m: 12, pulleyType: 2 },
      },
      {
        id: 'palan-4-heavy',
        label: { fr: 'Palan 4 brins (16 kg)', ar: 'ملفاف 4 حبال (16 kg)' },
        description: {
          fr: 'Soulever 16 kg avec moins de 40 N d’effort !',
          ar: 'رفع 16 kg بجهد يقل عن 40 N فقط!',
        },
        params: { m: 16, pulleyType: 4 },
      },
    ],
    compute: (params) => {
      const m = Math.max(2, params.m ?? 10);
      const pulleyType = params.pulleyType === 4 ? 4 : params.pulleyType === 2 ? 2 : 1;
      const P = m * G_ACCEL;
      const F = P / pulleyType;
      const ropeFor1m = pulleyType;

      const weightSeries = [];
      const forceSeries = [];
      for (let mass = 2; mass <= 20; mass += 2) {
        const pVal = mass * G_ACCEL;
        weightSeries.push({ x: mass, y: pVal });
        forceSeries.push({ x: mass, y: pVal / pulleyType });
      }

      return {
        outputs: [
          {
            label: { fr: 'Poids de la charge', ar: 'وزن الحمولة' },
            symbol: 'P',
            value: P.toFixed(1),
            unit: 'N',
            accent: 'rose',
          },
          {
            label: { fr: 'Force motrice requise', ar: 'القوة المحركة اللازمة' },
            symbol: 'F',
            value: F.toFixed(1),
            unit: 'N',
            accent: F <= 45 ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Avantage mécanique', ar: 'الفائدة الميكانيكية' },
            symbol: 'A_m',
            value: `×${pulleyType}`,
            unit: '',
            accent: 'amber',
          },
          {
            label: { fr: 'Corde tirée (pour h = 1 m)', ar: 'طول الحبل المسحوب (لـ 1 m)' },
            symbol: 'L',
            value: ropeFor1m.toFixed(0),
            unit: 'm',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Force motrice F(m) comparée au poids P(m)',
            ar: 'القوة المحركة F(m) مقارنة بالوزن P(m)',
          },
          xLabel: 'm (kg)',
          yLabel: 'Force (N)',
          xMin: 2,
          xMax: 20,
          yMin: 0,
          yMax: 210,
          series: [
            { label: 'Poids P = m·g', color: '#f43f5e', data: weightSeries, dashed: true },
            { label: `Force F = P / ${pulleyType}`, color: '#38bdf8', data: forceSeries },
          ],
          markers: [
            { x: m, label: `m = ${m} kg`, color: '#fbbf24' },
            { y: 45, label: 'Seuil 45 N', color: '#10b981' },
          ],
        },
        statusNote:
          pulleyType === 1
            ? {
                fr: 'Poulie fixe : F = P. Le sens de traction est plus commode, mais l’intensité de l’effort reste identique.',
                ar: 'بكرة ثابتة: F = P. يتغير منحى الجر فقط دون تخفيف شدة القوة.',
              }
            : {
                fr: `Palan à ${pulleyType} brins : l’effort est divisé par ${pulleyType}, mais il faut tirer ${pulleyType} m de corde pour monter la caisse de 1 m.`,
                ar: `ملفاف بـ ${pulleyType} حبال: تنقسم القوة على ${pulleyType} لكن يجب سحب ${pulleyType} m من الحبل لرفع الحمولة بـ 1 m.`,
              },
      };
    },
  },

  // 2. VITESSE MOYENNE & DISTANCE D'ARRÊT (3AC)
  {
    id: 'average-speed',
    curriculumId: '3ac-phys-vitesse-moyenne',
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
      fr: 'Vitesse moyenne et distance d’arrêt (sécurité routière)',
      ar: 'السرعة المتوسطة ومسافة التوقف (السلامة الطرقية)',
    },
    subtitle: {
      fr: 'Conversion km/h → m/s, distance de réaction d_R, freinage d_F et distance d’arrêt d_A',
      ar: 'التحويل km/h ← m/s، مسافة رد الفعل d_R، مسافة الفرملة d_F ومسافة التوقف d_A',
    },
    hypothesis: {
      fr: 'La distance de réaction croît linéairement avec la vitesse, tandis que la distance de freinage croît comme le carré de la vitesse et double sur route mouillée.',
      ar: 'تتناسب مسافة رد الفعل اطراداً مع السرعة، بينما تتناسب مسافة الفرملة مع مربع السرعة وتتضاعف على الطريق المبلل.',
    },
    equations: [
      'v (m/s) = v (km/h) / 3,6',
      'd_R = v · t_R   (distance de réaction)',
      'd_F = v² / (2 · μ · g)   (μ = 0,75 sec ; 0,35 mouillé)',
      'd_A = d_R + d_F   (distance d’arrêt totale)',
    ],
    assumptions: {
      fr: 'Freinage d’urgence à décélération constante a = −μ·g sur route plane horizontale, pneus en bon état, obstacle fixe situé à 50 m.',
      ar: 'فرملة استعجالية بتسارع ثابت a = −μ·g على طريق أفقي مستوٍ، عجلات سليمة، وحاجز ثابت على بُعد 50 m.',
    },
    params: [
      {
        key: 'vKmh',
        label: { fr: 'Vitesse du véhicule v', ar: 'سرعة السيارة v' },
        symbol: 'v',
        unit: 'km/h',
        min: 20,
        max: 120,
        step: 10,
        defaultValue: 60,
      },
      {
        key: 'tReact',
        label: { fr: 'Temps de réaction t_R', ar: 'مدة رد الفعل t_R' },
        symbol: 't_R',
        unit: 's',
        min: 0.5,
        max: 2.0,
        step: 0.5,
        defaultValue: 1.0,
      },
      {
        key: 'wet',
        label: { fr: 'État de la chaussée', ar: 'حالة الطريق' },
        symbol: 'μ',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Route sèche (μ = 0,75)', ar: 'طريق جاف (μ = 0,75)' } },
          { value: 1, label: { fr: 'Route mouillée (μ = 0,35)', ar: 'طريق مبلل (μ = 0,35)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'city-dry',
        label: { fr: 'Ville 60 km/h (sec)', ar: 'المدينة 60 km/h (جاف)' },
        description: {
          fr: 'Arrêt confortable avant l’obstacle de 50 m.',
          ar: 'توقف آمن قبل الحاجز الموضوع على 50 m.',
        },
        params: { vKmh: 60, tReact: 1.0, wet: 0 },
      },
      {
        id: 'rain-danger',
        label: { fr: 'Pluie 90 km/h (danger)', ar: 'مطر 90 km/h (خطر)' },
        description: {
          fr: 'Sur route mouillée, la distance d’arrêt dépasse 115 m !',
          ar: 'على الطريق المبلل تتجاوز مسافة التوقف 115 m!',
        },
        params: { vKmh: 90, tReact: 1.0, wet: 1 },
      },
      {
        id: 'fatigue-react',
        label: { fr: 'Fatigue t_R = 2 s (60 km/h)', ar: 'تعب t_R = 2 s (60 km/h)' },
        description: {
          fr: 'Un temps de réaction doublé ajoute 16,7 m avant même de freiner.',
          ar: 'تضاعف مدة رد الفعل يضيف 16,7 m قبل بدء الفرملة أصلاً.',
        },
        params: { vKmh: 60, tReact: 2.0, wet: 0 },
      },
    ],
    compute: (params) => {
      const vKmh = Math.max(20, params.vKmh ?? 60);
      const tReact = Math.max(0.5, params.tReact ?? 1.0);
      const wet = params.wet === 1 ? 1 : 0;
      const mu = wet === 1 ? 0.35 : 0.75;

      const vMs = vKmh / 3.6;
      const dR = vMs * tReact;
      const dF = (vMs * vMs) / (2 * mu * G_ACCEL);
      const dA = dR + dF;

      const daSeries = [];
      const drSeries = [];
      for (let vk = 20; vk <= 120; vk += 10) {
        const vm = vk / 3.6;
        const r = vm * tReact;
        const f = (vm * vm) / (2 * mu * G_ACCEL);
        drSeries.push({ x: vk, y: r });
        daSeries.push({ x: vk, y: r + f });
      }
      const maxY = Math.max(120, Math.ceil((daSeries[daSeries.length - 1]?.y ?? 120) / 20) * 20);

      return {
        outputs: [
          {
            label: { fr: 'Vitesse en m/s', ar: 'السرعة بـ m/s' },
            symbol: 'v',
            value: vMs.toFixed(2),
            unit: 'm/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Distance de réaction', ar: 'مسافة رد الفعل' },
            symbol: 'd_R',
            value: dR.toFixed(1),
            unit: 'm',
            accent: 'amber',
          },
          {
            label: { fr: 'Distance de freinage', ar: 'مسافة الفرملة' },
            symbol: 'd_F',
            value: dF.toFixed(1),
            unit: 'm',
            accent: 'rose',
          },
          {
            label: { fr: 'Distance d’arrêt totale', ar: 'مسافة التوقف الكلية' },
            symbol: 'd_A',
            value: dA.toFixed(1),
            unit: 'm',
            accent: dA <= 50 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Distance d’arrêt d_A(v) et de réaction d_R(v)',
            ar: 'مسافة التوقف d_A(v) ومسافة رد الفعل d_R(v)',
          },
          xLabel: 'v (km/h)',
          yLabel: 'Distance (m)',
          xMin: 20,
          xMax: 120,
          yMin: 0,
          yMax: maxY,
          series: [
            { label: 'd_A (totale)', color: '#f43f5e', data: daSeries },
            { label: 'd_R (réaction)', color: '#fbbf24', data: drSeries, dashed: true },
          ],
          markers: [
            { x: vKmh, label: `${vKmh} km/h`, color: '#38bdf8' },
            { y: 50, label: 'Obstacle 50 m', color: '#10b981' },
          ],
        },
        statusNote:
          dA <= 50
            ? {
                fr: `Arrêt sécurisé à ${dA.toFixed(1)} m (marge de ${(50 - dA).toFixed(1)} m avant l’obstacle).`,
                ar: `توقف آمن عند ${dA.toFixed(1)} m (هامش أمان ${(50 - dA).toFixed(1)} m قبل الحاجز).`,
              }
            : {
                fr: `Collision ! La distance d’arrêt (${dA.toFixed(1)} m) dépasse l’obstacle situé à 50 m.`,
                ar: `اصطدام! مسافة التوقف (${dA.toFixed(1)} m) تتجاوز موقع الحاجز عند 50 m.`,
              },
      };
    },
  },

  // 3. PRINCIPE D'INERTIE (TC)
  {
    id: 'inertia-principle',
    curriculumId: 'tc-phys-principe-inertie',
    batch: 3,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Principe d’inertie : table à coussin d’air et chronophotographie',
      ar: 'مبدأ القصور: المنضدة ذات الوسادة الهوائية والتصوير المتتالي',
    },
    subtitle: {
      fr: 'Palet pseudo-isolé (MRU) vs frottements solides (MRUD) et chronophotographie',
      ar: 'جسم شبه معزول (حركة مستقيمية منتظمة) مقابل احتكاك صلب (متباطئة)',
    },
    hypothesis: {
      fr: 'Dans un référentiel galiléen, si les forces exercées sur un solide se compensent (ΣF = 0), son centre d’inertie G décrit un mouvement rectiligne uniforme à vecteur vitesse constant.',
      ar: 'في معلم غاليلي، إذا كان مجموع القوى الخارجية المطبقة على جسم صلباً منعدماً (ΣF = 0)، فإن مركز قصوره G ينجز حركة مستقيمية منتظمة بمتجهة سرعة ثابتة.',
    },
    equations: [
      'Σ F_ext = 0  ⇔  v_G = cte  (Principe d’inertie)',
      'Sans frottement (MRU) : x(t) = v₀ · t  ;  v(t) = v₀',
      'Avec frottement (f > 0) : a = −1,5 m/s²  ;  v(t) = max(0, v₀ − 1,5·t)',
      'Espacement chrono (τ = 0,25 s) : Δx_k = x(t_{k+1}) − x(t_k)',
    ],
    assumptions: {
      fr: 'Table parfaitement horizontale, référentiel terrestre supposé galiléen, décélération constante a = −1,5 m/s² lorsque la soufflerie est coupée.',
      ar: 'منضدة أفقية تماماً، معلم أرضي يُعتبر غاليلياً، وتباطؤ ثابت a = −1,5 m/s² عند إيقاف الوسادة الهوائية.',
    },
    params: [
      {
        key: 'v0',
        label: { fr: 'Vitesse initiale de lancement v₀', ar: 'السرعة البدئية للدفع v₀' },
        symbol: 'v₀',
        unit: 'm/s',
        min: 1,
        max: 6,
        step: 0.5,
        defaultValue: 3,
      },
      {
        key: 'airCushion',
        label: { fr: 'Soufflerie (coussin d’air)', ar: 'الوسادة الهوائية (المضخة)' },
        symbol: 'Air',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 1, label: { fr: 'Coussin d’air actif (f = 0)', ar: 'وسادة هوائية نشطة (f = 0)' } },
          { value: 0, label: { fr: 'Sans coussin d’air (f > 0)', ar: 'بدون وسادة هوائية (f > 0)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'mru-3ms',
        label: { fr: 'MRU pseudo-isolé (3 m/s)', ar: 'حركة منتظمة (3 m/s)' },
        description: {
          fr: 'Les points chronophotographiques sont régulièrement espacés.',
          ar: 'المواضع المتتالية متساوية المسافة (حركة مستقيمية منتظمة).',
        },
        params: { v0: 3, airCushion: 1 },
      },
      {
        id: 'friction-stop',
        label: { fr: 'Sans coussin d’air (4 m/s)', ar: 'بدون وسادة هوائية (4 m/s)' },
        description: {
          fr: 'Le frottement ralentit puis immobilise le palet.',
          ar: 'الاحتكاك يبطئ الحامل الذاتي ثم يوقفه.',
        },
        params: { v0: 4, airCushion: 0 },
      },
      {
        id: 'mru-fast',
        label: { fr: 'MRU rapide (5,5 m/s)', ar: 'حركة منتظمة سريعة (5,5 m/s)' },
        description: {
          fr: 'Vitesse élevée constante : Δx constant et plus grand.',
          ar: 'سرعة عالية ثابتة: المسافة Δx ثابتة وأكبر.',
        },
        params: { v0: 5.5, airCushion: 1 },
      },
    ],
    compute: (params, simTime) => {
      const v0 = Math.max(1, params.v0 ?? 3);
      const airCushion = params.airCushion === 0 ? 0 : 1;
      const a = airCushion === 1 ? 0 : -1.5;
      const tStop = airCushion === 1 ? Infinity : v0 / 1.5;

      const tCycle = Number.isFinite(simTime) ? simTime % 4 : 0;
      const tEff = airCushion === 1 ? tCycle : Math.min(tCycle, tStop);
      const vNow = Math.max(0, v0 + a * tEff);
      const deltaX0 = v0 * 0.25;

      const vSeries = [];
      const refSeries = [];
      for (let i = 0; i <= 40; i++) {
        const t = i * 0.1;
        const vt = airCushion === 1 ? v0 : Math.max(0, v0 - 1.5 * t);
        vSeries.push({ x: t, y: vt });
        refSeries.push({ x: t, y: v0 });
      }

      return {
        outputs: [
          {
            label: { fr: 'Accélération', ar: 'التسارع' },
            symbol: 'a',
            value: a.toFixed(2),
            unit: 'm/s²',
            accent: airCushion === 1 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Vitesse instantanée', ar: 'السرعة اللحظية' },
            symbol: 'v(t)',
            value: vNow.toFixed(2),
            unit: 'm/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Pas chrono initial (τ = 0,25 s)', ar: 'الخطوة البدئية (τ = 0,25 s)' },
            symbol: 'Δx₀',
            value: deltaX0.toFixed(2),
            unit: 'm',
            accent: 'amber',
          },
          {
            label: { fr: 'Durée avant arrêt', ar: 'مدة التوقف' },
            symbol: 't_arrêt',
            value: airCushion === 1 ? '∞' : tStop.toFixed(2),
            unit: airCushion === 1 ? '' : 's',
            accent: airCushion === 1 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution de la vitesse v(t) du centre d’inertie G',
            ar: 'تطور سرعة مركز القصور v(t)',
          },
          xLabel: 't (s)',
          yLabel: 'v (m/s)',
          xMin: 0,
          xMax: 4,
          yMin: 0,
          yMax: 6.5,
          series: [
            {
              label: airCushion === 1 ? 'v(t) = v₀ (MRU)' : 'v(t) avec frottement',
              color: airCushion === 1 ? '#10b981' : '#f43f5e',
              data: vSeries,
            },
            ...(airCushion === 0
              ? [{ label: 'Référence MRU (v₀)', color: '#38bdf8', data: refSeries, dashed: true }]
              : []),
          ],
          markers:
            airCushion === 0 && tStop <= 4
              ? [{ x: tStop, label: `Arrêt ${tStop.toFixed(1)} s`, color: '#fbbf24' }]
              : [{ y: v0, label: `v₀ = ${v0.toFixed(1)} m/s`, color: '#38bdf8' }],
        },
        statusNote:
          airCushion === 1
            ? {
                fr: 'Coussin d’air actif : P + R = 0. Le palet est pseudo-isolé et conserve une vitesse constante (MRU).',
                ar: 'الوسادة الهوائية نشطة: P + R = 0. الجسم شبه معزول ويحافظ على سرعة ثابتة (حركة مستقيمية منتظمة).',
              }
            : {
                fr: `Frottements actifs (a = −1,5 m/s²) : les forces ne se compensent plus, le palet s’arrête en ${tStop.toFixed(2)} s.`,
                ar: `الاحتكاك موجود (a = −1,5 m/s²): القوى غير متوازنة فيتباطأ الحامل الذاتي ويتوقف بعد ${tStop.toFixed(2)} s.`,
              },
      };
    },
  },

  // 4. ÉQUILIBRE D'UN SOLIDE EN ROTATION AUTOUR D'UN AXE FIXE (TC)
  {
    id: 'torque-equilibrium',
    curriculumId: 'tc-phys-equilibre-axe-fixe',
    batch: 3,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Équilibre d’un solide en rotation autour d’un axe fixe (Théorème des moments)',
      ar: 'توازن جسم صلب قابل للدوران حول محور ثابت (مبرهنة العزوم)',
    },
    subtitle: {
      fr: 'Moments algébriques M₁ = +F₁·r₁, M₂ = −F₂·r₂ et condition d’équilibre ΣM_Δ = 0',
      ar: 'العزوم الجبرية M₁ = +F₁·r₁ و M₂ = −F₂·r₂ وشرط التوازن ΣM_Δ = 0',
    },
    hypothesis: {
      fr: 'Un solide mobile autour d’un axe fixe Δ est en équilibre lorsque la somme algébrique des moments de toutes les forces extérieures par rapport à Δ est nulle.',
      ar: 'يكون جسم صلب قابل للدوران حول محور ثابت Δ في حالة توازن عندما يكون المجموع الجبري لعزوم جميع القوى الخارجية المطبقة عليه بالنسبة للمحور Δ منعدماً.',
    },
    equations: [
      'M_Δ(F₁) = +F₁ · r₁   (sens positif trigonométrique)',
      'M_Δ(F₂) = −F₂ · r₂   (sens négatif horaire)',
      'Σ M_Δ = M₁ + M₂ = F₁·r₁ − F₂·r₂',
      'Équilibre ⇔ |Σ M_Δ| ≤ 0,15 N·m',
    ],
    assumptions: {
      fr: 'Disque homogène centré sur l’axe horizontal Δ sans frottement, fils verticaux tangents aux cercles de rayons r₁ et r₂.',
      ar: 'قرص متجانس متمركز حول محور أفقي ثابت Δ بدون احتكاك، وخيطان رأسيان مماسان للدائرتين ذواتي الشعاعين r₁ و r₂.',
    },
    params: [
      {
        key: 'F1',
        label: { fr: 'Force gauche F₁', ar: 'القوة اليسرى F₁' },
        symbol: 'F₁',
        unit: 'N',
        min: 2,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
      {
        key: 'r1',
        label: { fr: 'Bras de levier gauche r₁', ar: 'ذراع القوة الأيسر r₁' },
        symbol: 'r₁',
        unit: 'm',
        min: 0.1,
        max: 0.5,
        step: 0.05,
        defaultValue: 0.3,
      },
      {
        key: 'F2',
        label: { fr: 'Force droite F₂', ar: 'القوة اليمنى F₂' },
        symbol: 'F₂',
        unit: 'N',
        min: 2,
        max: 20,
        step: 1,
        defaultValue: 6,
      },
      {
        key: 'r2',
        label: { fr: 'Bras de levier droit r₂', ar: 'ذراع القوة الأيمن r₂' },
        symbol: 'r₂',
        unit: 'm',
        min: 0.1,
        max: 0.5,
        step: 0.05,
        defaultValue: 0.4,
      },
    ],
    scenarios: [
      {
        id: 'eq-perfect',
        label: { fr: 'Équilibre parfait (10×0,3 = 6×0,5)', ar: 'توازن تام (10×0,3 = 6×0,5)' },
        description: {
          fr: 'Deux forces différentes s’équilibrent grâce à des bras de levier inverses.',
          ar: 'قوتان مختلفتان تتوازنان بفضل اختلاف ذراعي القوة.',
        },
        params: { F1: 10, r1: 0.3, F2: 6, r2: 0.5 },
      },
      {
        id: 'ccw-dominant',
        label: { fr: 'Déséquilibre sens positif (+)', ar: 'اختلال نحو المنحى الموجب (+)' },
        description: {
          fr: 'M₁ > |M₂| : le disque tourne dans le sens anti-horaire.',
          ar: 'M₁ > |M₂| : يدور القرص في المنحى الموجب (عكس عقارب الساعة).',
        },
        params: { F1: 14, r1: 0.35, F2: 6, r2: 0.25 },
      },
      {
        id: 'cw-dominant',
        label: { fr: 'Déséquilibre sens négatif (−)', ar: 'اختلال نحو المنحى السالب (−)' },
        description: {
          fr: '|M₂| > M₁ : le disque tourne dans le sens horaire.',
          ar: '|M₂| > M₁ : يدور القرص في المنحى السالب (منحى عقارب الساعة).',
        },
        params: { F1: 6, r1: 0.2, F2: 12, r2: 0.4 },
      },
    ],
    compute: (params) => {
      const F1 = Math.max(2, params.F1 ?? 10);
      const r1 = Math.max(0.1, params.r1 ?? 0.3);
      const F2 = Math.max(2, params.F2 ?? 6);
      const r2 = Math.max(0.1, params.r2 ?? 0.4);

      const M1 = F1 * r1;
      const M2 = -F2 * r2;
      const sumM = M1 + M2;
      const balanced = Math.abs(sumM) <= 0.15;

      const sumSeries = [];
      for (let i = 0; i <= 20; i++) {
        const rr = 0.1 + i * 0.02;
        sumSeries.push({ x: rr, y: F1 * r1 - F2 * rr });
      }
      const r2Eq = M1 / F2;

      return {
        outputs: [
          {
            label: { fr: 'Moment gauche M₁ (+)', ar: 'العزم الأيسر M₁ (+)' },
            symbol: 'M₁',
            value: `+${M1.toFixed(2)}`,
            unit: 'N·m',
            accent: 'sky',
          },
          {
            label: { fr: 'Moment droit M₂ (−)', ar: 'العزم الأيمن M₂ (−)' },
            symbol: 'M₂',
            value: M2.toFixed(2),
            unit: 'N·m',
            accent: 'amber',
          },
          {
            label: { fr: 'Somme des moments', ar: 'مجموع العزوم' },
            symbol: 'ΣM',
            value: `${sumM >= 0 ? '+' : ''}${sumM.toFixed(2)}`,
            unit: 'N·m',
            accent: balanced ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'État du disque', ar: 'حالة القرص' },
            symbol: 'État',
            value: balanced ? 'Équilibre' : sumM > 0 ? 'Sens (+)' : 'Sens (−)',
            unit: '',
            accent: balanced ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Somme des moments ΣM en fonction de r₂',
            ar: 'مجموع العزوم ΣM بدلالة الذراع r₂',
          },
          xLabel: 'r₂ (m)',
          yLabel: 'ΣM (N·m)',
          xMin: 0.1,
          xMax: 0.5,
          yMin: -8,
          yMax: 8,
          series: [{ label: 'ΣM(r₂) = F₁r₁ − F₂r₂', color: '#38bdf8', data: sumSeries }],
          markers: [
            { y: 0, label: 'Équilibre ΣM = 0', color: '#10b981' },
            { x: r2, label: `r₂ = ${r2.toFixed(2)} m`, color: '#fbbf24' },
            ...(r2Eq >= 0.1 && r2Eq <= 0.5
              ? [{ x: r2Eq, label: `r₂,éq = ${r2Eq.toFixed(2)} m`, color: '#10b981' }]
              : []),
          ],
        },
        statusNote: balanced
          ? {
              fr: `Équilibre atteint (|ΣM| = ${Math.abs(sumM).toFixed(2)} N·m ≤ 0,15 N·m) : le disque reste immobile.`,
              ar: `تم بلوغ التوازن (|ΣM| = ${Math.abs(sumM).toFixed(2)} N·m ≤ 0,15 N·m): القرص ساكن.`,
            }
          : {
              fr:
                sumM > 0
                  ? `Moment gauche dominant (ΣM = +${sumM.toFixed(2)} N·m) : rotation dans le sens positif (+).`
                  : `Moment droit dominant (ΣM = ${sumM.toFixed(2)} N·m) : rotation dans le sens négatif (−).`,
              ar:
                sumM > 0
                  ? `العزم الأيسر هو الغالب (ΣM = +${sumM.toFixed(2)} N·m): دوران في المنحى الموجب (+).`
                  : `العزم الأيمن هو الغالب (ΣM = ${sumM.toFixed(2)} N·m): دوران في المنحى السالب (−).`,
            },
      };
    },
  },

  // 5. MOUVEMENT DE ROTATION AUTOUR D'UN AXE FIXE (1BAC)
  {
    id: 'fixed-axis-rotation',
    curriculumId: '1bac-phys-rotation-axe-fixe',
    batch: 3,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Mouvement de rotation uniforme autour d’un axe fixe',
      ar: 'حركة دوران جسم صلب حول محور ثابت',
    },
    subtitle: {
      fr: 'Vitesse angulaire ω, vitesse linéaire v = R·ω, période T, fréquence f et tr/min N',
      ar: 'السرعة الزاوية ω، السرعة الخطية v = R·ω، الدور T، التردد f وعدد الدورات N',
    },
    hypothesis: {
      fr: 'Tous les points d’un solide en rotation uniforme possèdent la même vitesse angulaire ω, mais leur vitesse linéaire v = R·ω augmente proportionnellement à leur distance R à l’axe Δ.',
      ar: 'لجميع نقط جسم صلب في دوران منتظم نفس السرعة الزاوية ω، بينما تتناسب سرعتها الخطية v = R·ω اطراداً مع بعدها R عن محور الدوران Δ.',
    },
    equations: [
      'v = R · ω   (relation vitesse linéaire – angulaire)',
      'T = 2π / ω   (période en secondes)',
      'f = 1 / T = ω / (2π)   (fréquence en Hz)',
      'N = 60 · f   (vitesse de rotation en tr/min)',
    ],
    assumptions: {
      fr: 'Disque rigide indéformable animé d’un mouvement de rotation uniforme (ω = cte) autour de son axe central fixe Δ.',
      ar: 'قرص صلب غير قابل للتشويه في حركة دوران منتظم (ω = cte) حول محوره المركزي الثابت Δ.',
    },
    params: [
      {
        key: 'omega',
        label: { fr: 'Vitesse angulaire ω', ar: 'السرعة الزاوية ω' },
        symbol: 'ω',
        unit: 'rad/s',
        min: 1,
        max: 12,
        step: 0.5,
        defaultValue: 4,
      },
      {
        key: 'R',
        label: { fr: 'Distance à l’axe (rayon R)', ar: 'المسافة عن المحور (الشعاع R)' },
        symbol: 'R',
        unit: 'm',
        min: 0.1,
        max: 0.6,
        step: 0.05,
        defaultValue: 0.3,
      },
    ],
    scenarios: [
      {
        id: 'slow-inner',
        label: { fr: 'Point proche de l’axe (R = 0,15 m)', ar: 'نقطة قريبة من المحور (R = 0,15 m)' },
        description: {
          fr: 'Vitesse linéaire faible près du centre malgré ω = 4 rad/s.',
          ar: 'سرعة خطية صغيرة قرب المركز رغم أن ω = 4 rad/s.',
        },
        params: { omega: 4, R: 0.15 },
      },
      {
        id: 'turbine-target',
        label: { fr: 'Turbine nominale (ω = 6, R = 0,5 m)', ar: 'عنفة اسمية (ω = 6, R = 0,5 m)' },
        description: {
          fr: 'Vitesse périphérique exactement v = 3,00 m/s.',
          ar: 'سرعة خطية محيطية تساوي بالضبط v = 3,00 m/s.',
        },
        params: { omega: 6, R: 0.5 },
      },
      {
        id: 'high-speed',
        label: { fr: 'Rotation rapide (ω = 10 rad/s)', ar: 'دوران سريع (ω = 10 rad/s)' },
        description: {
          fr: 'Fréquence élevée (~95,5 tr/min) et grand vecteur vitesse tangente.',
          ar: 'تردد مرتفع (~95,5 tr/min) ومتجهة سرعة مماسية كبيرة.',
        },
        params: { omega: 10, R: 0.5 },
      },
    ],
    compute: (params) => {
      const omega = Math.max(1, params.omega ?? 4);
      const R = Math.max(0.1, params.R ?? 0.3);

      const v = R * omega;
      const T = (2 * Math.PI) / omega;
      const f = omega / (2 * Math.PI);
      const N = 60 * f;

      const vSeries = [];
      for (let i = 0; i <= 20; i++) {
        const rVal = 0.1 + i * 0.025;
        vSeries.push({ x: rVal, y: rVal * omega });
      }

      return {
        outputs: [
          {
            label: { fr: 'Vitesse linéaire v', ar: 'السرعة الخطية v' },
            symbol: 'v',
            value: v.toFixed(2),
            unit: 'm/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Période de rotation', ar: 'دور الدوران' },
            symbol: 'T',
            value: T.toFixed(2),
            unit: 's',
            accent: 'amber',
          },
          {
            label: { fr: 'Fréquence', ar: 'التردد' },
            symbol: 'f',
            value: f.toFixed(2),
            unit: 'Hz',
            accent: 'emerald',
          },
          {
            label: { fr: 'Régime de rotation', ar: 'تردد الدوران' },
            symbol: 'N',
            value: N.toFixed(1),
            unit: 'tr/min',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Vitesse linéaire v(R) = R · ω en fonction du rayon R',
            ar: 'السرعة الخطية v(R) = R · ω بدلالة الشعاع R',
          },
          xLabel: 'R (m)',
          yLabel: 'v (m/s)',
          xMin: 0.1,
          xMax: 0.6,
          yMin: 0,
          yMax: 7.5,
          series: [{ label: `v(R) pour ω = ${omega.toFixed(1)} rad/s`, color: '#38bdf8', data: vSeries }],
          markers: [
            { x: R, label: `R = ${R.toFixed(2)} m`, color: '#fbbf24' },
            { y: v, label: `v = ${v.toFixed(2)} m/s`, color: '#10b981' },
          ],
        },
        statusNote: {
          fr: `À R = ${R.toFixed(2)} m et ω = ${omega.toFixed(1)} rad/s : v = ${v.toFixed(2)} m/s, soit ${N.toFixed(1)} tours/min (T = ${T.toFixed(2)} s).`,
          ar: `عند R = ${R.toFixed(2)} m و ω = ${omega.toFixed(1)} rad/s: السرعة الخطية v = ${v.toFixed(2)} m/s أي ${N.toFixed(1)} دورة/دقيقة.`,
        },
      };
    },
  },

  // 6. ÉNERGIE MÉCANIQUE, CINÉTIQUE ET POTENTIELLE DE PESANTEUR (1BAC)
  {
    id: 'mechanical-energy',
    curriculumId: '1bac-phys-travail-energie-potentielle-pesanteur',
    batch: 3,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Énergie mécanique : échange Ec ↔ Epp sur une piste parabolique',
      ar: 'الطاقة الميكانيكية: التبادل بين Ec و Epp على مسار شلجمي',
    },
    subtitle: {
      fr: 'Conservation de Em = Ec + Epp sans frottement et dissipation thermique avec frottement',
      ar: 'انحفاظ الطاقة الميكانيكية Em = Ec + Epp بدون احتكاك وتبددها الحراري بوجود احتكاك',
    },
    hypothesis: {
      fr: 'En l’absence de frottement, l’énergie mécanique Em = Ec + Epp reste constante : toute diminution d’énergie potentielle de pesanteur se convertit intégralement en énergie cinétique.',
      ar: 'في غياب الاحتكاك، تنحفظ الطاقة الميكانيكية Em = Ec + Epp: كل نقصان في طاقة الوضع الثقالية يتحول كلياً إلى طاقة حركية.',
    },
    equations: [
      'E_pp(z) = m · g · z   (référence E_pp = 0 en z = 0)',
      'E_c = ½ · m · v²',
      'E_m = E_c + E_pp',
      'Sans frottement : v_max = √(2 · g · h₀)   (indépendant de m !)',
    ],
    assumptions: {
      fr: 'Bille assimilée à un point matériel lâchée sans vitesse initiale à l’altitude h₀ (origine des altitudes z = 0 au point le plus bas de la piste en U).',
      ar: 'كرية نُعتبرها نقطة مادية تُحرر بدون سرعة بدئية من الارتفاع h₀ (أصل الأنسوب z = 0 في أخفض نقطة من المسار).',
    },
    params: [
      {
        key: 'm',
        label: { fr: 'Masse de la bille m', ar: 'كتلة الكرية m' },
        symbol: 'm',
        unit: 'kg',
        min: 0.5,
        max: 5,
        step: 0.5,
        defaultValue: 2,
      },
      {
        key: 'h0',
        label: { fr: 'Hauteur initiale h₀', ar: 'الارتفاع البدئي h₀' },
        symbol: 'h₀',
        unit: 'm',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 6,
      },
      {
        key: 'friction',
        label: { fr: 'Frottements sur la piste', ar: 'الاحتكاك على المسار' },
        symbol: 'f',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Sans frottement (Em = cte)', ar: 'بدون احتكاك (Em ثابتة)' } },
          { value: 1, label: { fr: 'Avec frottement (dissipation)', ar: 'بوجود احتكاك (تبدد حراري)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'conservative-6m',
        label: { fr: 'Conservation idéale (h₀ = 6 m)', ar: 'انحفاظ مثالي (h₀ = 6 m)' },
        description: {
          fr: 'Échange périodique parfait entre Epp et Ec, Em constante.',
          ar: 'تبادل دوري مثالي بين Epp و Ec مع انحفاظ Em.',
        },
        params: { m: 2, h0: 6, friction: 0 },
      },
      {
        id: 'damped-6m',
        label: { fr: 'Piste avec frottements', ar: 'مسار بوجود احتكاك' },
        description: {
          fr: 'L’énergie mécanique décroît par effet thermique et la bille s’amortit.',
          ar: 'تتناقص الطاقة الميكانيكية بفعل الحرارة وتتخامد حركة الكرية.',
        },
        params: { m: 2, h0: 6, friction: 1 },
      },
      {
        id: 'coaster-8m',
        label: { fr: 'Roller-coaster (h₀ = 8 m, sans f)', ar: 'أفعوانية (h₀ = 8 m بدون احتكاك)' },
        description: {
          fr: 'Vitesse maximale v_max ≈ 12,5 m/s en bas de la piste !',
          ar: 'السرعة القصوى v_max ≈ 12,5 m/s في أخفض نقطة!',
        },
        params: { m: 2, h0: 8, friction: 0 },
      },
    ],
    compute: (params) => {
      const m = Math.max(0.5, params.m ?? 2);
      const h0 = Math.max(1, params.h0 ?? 6);
      const friction = params.friction === 1 ? 1 : 0;

      const Epp0 = m * G_ACCEL * h0;
      const effFactor = friction === 0 ? 1.0 : 0.72;
      const vMax = Math.sqrt(2 * G_ACCEL * h0 * effFactor);
      const EcMax = 0.5 * m * vMax * vMax;
      const lossBottom = Epp0 - EcMax;

      const eppSeries = [];
      const ecSeries = [];
      const emSeries = [];
      for (let i = 0; i <= 20; i++) {
        const z = (i / 20) * h0;
        const epp = m * G_ACCEL * z;
        // On descent from h0 to z: fractional energy loss proportional to (h0 - z)/h0 when friction=1
        const fracDescent = (h0 - z) / Math.max(h0, 1e-6);
        const emAtZ = friction === 0 ? Epp0 : Epp0 * (1 - 0.28 * fracDescent);
        const ec = Math.max(0, emAtZ - epp);
        eppSeries.push({ x: z, y: epp });
        ecSeries.push({ x: z, y: ec });
        emSeries.push({ x: z, y: emAtZ });
      }

      return {
        outputs: [
          {
            label: { fr: 'Énergie potentielle initiale', ar: 'طاقة الوضع البدئية' },
            symbol: 'E_pp0',
            value: Epp0.toFixed(1),
            unit: 'J',
            accent: 'amber',
          },
          {
            label: { fr: 'Énergie cinétique max (z = 0)', ar: 'الطاقة الحركية القصوى (z = 0)' },
            symbol: 'E_c,max',
            value: EcMax.toFixed(1),
            unit: 'J',
            accent: 'sky',
          },
          {
            label: { fr: 'Vitesse maximale en bas', ar: 'السرعة القصوى في الأسفل' },
            symbol: 'v_max',
            value: vMax.toFixed(2),
            unit: 'm/s',
            accent: 'emerald',
          },
          {
            label: { fr: 'Perte thermique (descente)', ar: 'الضياع الحراري (النزول)' },
            symbol: '|ΔE_m|',
            value: lossBottom.toFixed(1),
            unit: 'J',
            accent: friction === 0 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Profils énergétiques E_pp(z), E_c(z) et E_m(z)',
            ar: 'منحنيات الطاقة E_pp(z) و E_c(z) و E_m(z)',
          },
          xLabel: 'Altitude z (m)',
          yLabel: 'Énergie (J)',
          xMin: 0,
          xMax: h0,
          yMin: 0,
          yMax: Math.ceil((Epp0 * 1.12) / 10) * 10,
          series: [
            { label: 'E_pp(z) = m·g·z', color: '#fbbf24', data: eppSeries },
            { label: 'E_c(z)', color: '#38bdf8', data: ecSeries },
            { label: 'E_m(z)', color: '#10b981', data: emSeries, dashed: true },
          ],
          markers: [{ x: h0 / 2, label: `z = ${(h0 / 2).toFixed(1)} m`, color: '#94a3b8' }],
        },
        statusNote:
          friction === 0
            ? {
                fr: `Conservation stricte de l’énergie mécanique : Em = ${Epp0.toFixed(1)} J reste constante et v_max = ${vMax.toFixed(2)} m/s.`,
                ar: `انحفاظ تام للطاقة الميكانيكية: تبقى Em = ${Epp0.toFixed(1)} J ثابتة وتبلغ السرعة القصوى v_max = ${vMax.toFixed(2)} m/s.`,
              }
            : {
                fr: `Frottements présents : ${lossBottom.toFixed(1)} J dissipés en chaleur dès la première descente, l’oscillation s’amortit.`,
                ar: `بوجود الاحتكاك: يتبدد ${lossBottom.toFixed(1)} J على شكل حرارة خلال النزول الأول وتتخامد التذبذبات.`,
              },
      };
    },
  },
];
