import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// PHYSICAL CONSTANTS & LOOKUP TABLES — WAVE 8C (PRIMAIRE 1AP & COLLÈGE 1AC/3AC)
// ============================================================================

const G_EARTH = 9.81;

const FALL_OBJECTS = [
  {
    nameFr: 'Pomme rouge',
    nameAr: 'تفاحة حمراء',
    vTerm: 32.0, // quasi-free fall in air
    massG: 160,
    dragFr: 'Négligeable',
    dragAr: 'مهملة',
  },
  {
    nameFr: 'Balle en bois',
    nameAr: 'كرة خشبية',
    vTerm: 26.0, // quasi-free fall in air
    massG: 210,
    dragFr: 'Très faible',
    dragAr: 'ضعيفة جداً',
  },
  {
    nameFr: 'Plume légère',
    nameAr: 'ريشة خفيفة',
    vTerm: 1.55, // strong aerodynamic drag
    massG: 2,
    dragFr: 'Forte (freinage par air)',
    dragAr: 'قوية (كبح الهواء)',
  },
] as const;

function acoshExp(x: number): number {
  if (x > 20) return x + Math.LN2;
  return Math.acosh(Math.max(1, Math.exp(x)));
}

function logCosh(u: number): number {
  const a = Math.abs(u);
  if (a > 20) return a - Math.LN2;
  return Math.log(Math.cosh(a));
}

function computeFallDuration(heightM: number, vTerm: number): number {
  const x = (G_EARTH * heightM) / (vTerm * vTerm);
  return (vTerm / G_EARTH) * acoshExp(x);
}

function computeFallHeightAt(heightM: number, vTerm: number, t: number): number {
  const drop = ((vTerm * vTerm) / G_EARTH) * logCosh((G_EARTH * t) / vTerm);
  return Math.max(0, heightM - drop);
}

function computeFallSpeedAt(vTerm: number, t: number): number {
  return vTerm * Math.tanh((G_EARTH * t) / vTerm);
}

const MATTER_STATES = [
  {
    nameFr: 'Solide compact & ordonné',
    nameAr: 'صلب متراص ومنتظم',
    compressible: false,
    orderPct: 95,
    agitationPct: 16,
    baseSpacingD0: 1.04,
    speedMs: 28,
  },
  {
    nameFr: 'Liquide compact & désordonné',
    nameAr: 'سائل متراص وغير منتظم',
    compressible: false,
    orderPct: 32,
    agitationPct: 54,
    baseSpacingD0: 1.24,
    speedMs: 185,
  },
  {
    nameFr: 'Gaz dispersé & agité',
    nameAr: 'غاز متباعد ومضطرب',
    compressible: true,
    orderPct: 5,
    agitationPct: 92,
    baseSpacingD0: 4.2,
    speedMs: 480,
  },
] as const;

const WASTE_MATERIALS = [
  {
    nameFr: 'Plastique PVC',
    nameAr: 'بلاستيك PVC',
    burnGasFr: 'HCl (Chlorure d’hydrogène)',
    burnGasAr: 'HCl (كلورور الهيدروجين)',
    burnGasShort: 'HCl',
    burnDanger: 94,
    recycleDanger: 6,
    burnEco: 6,
    recycleEco: 92,
  },
  {
    nameFr: 'Nylon / Polyamide',
    nameAr: 'نايلون / بولي أميد',
    burnGasFr: 'HCN (Cyanure d’hydrogène)',
    burnGasAr: 'HCN (سيانور الهيدروجين)',
    burnGasShort: 'HCN',
    burnDanger: 98,
    recycleDanger: 8,
    burnEco: 2,
    recycleEco: 90,
  },
  {
    nameFr: 'Polystyrène PS',
    nameAr: 'بوليستيرين PS',
    burnGasFr: 'CO (Monoxyde de carbone)',
    burnGasAr: 'CO (أحادي أكسيد الكربون)',
    burnGasShort: 'CO',
    burnDanger: 84,
    recycleDanger: 10,
    burnEco: 16,
    recycleEco: 88,
  },
  {
    nameFr: 'Verre / Aluminium recyclé',
    nameAr: 'زجاج / ألمنيوم قابل للتدوير',
    burnGasFr: 'Fumées / résidus (0 gaz toxique)',
    burnGasAr: 'دخان وبقايا (0 غاز سام)',
    burnGasShort: '0 (Inerte)',
    burnDanger: 24,
    recycleDanger: 2,
    burnEco: 42,
    recycleEco: 98,
  },
] as const;

const ONEE_TARIFF_DH_PER_KWH = 1.1;

export const WAVE8_C_LABS: LabDefinition[] = [
  // ============================================================================
  // 1. OBJECT-FALL-DISCOVERY — 1AP : Chute des objets vers le sol
  // ============================================================================
  {
    id: 'object-fall-discovery',
    curriculumId: '1ap-ev-chute-objets',
    batch: 3,
    cycle: 'Primaire',
    levels: ['1AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Découverte de la chute des objets vers le sol',
      ar: 'اكتشاف سقوط الأجسام نحو الأرض',
    },
    subtitle: {
      fr: 'Observer qu’un objet lâché sans soutien tombe verticalement vers le bas et comparer pomme, balle en bois et plume',
      ar: 'ملاحظة سقوط الأجسام المحرّرة رأسياً نحو الأسفل ومقارنة التفاحة والكرة الخشبية والريشة',
    },
    hypothesis: {
      fr: 'Tout objet tenu en hauteur reste immobile grâce à la main ; dès qu’on le lâche, la Terre l’attire verticalement vers le bas. Dans l’air, une plume tombe plus lentement qu’une pomme ou une balle en bois.',
      ar: 'يبقى كل جسم ممسوك في العلو ساكناً بفضل اليد؛ وفور تحريره تجذبه الأرض رأسياً نحو الأسفل. وفي الهواء تسقط الريشة ببطء أكبر من التفاحة أو الكرة الخشبية.',
    },
    equations: [
      'h(t) = h_0 - \\frac{1}{2}\\,g\\,t^2 \\quad (\\text{chute libre sans air})',
      't_{\\text{chute}} = \\sqrt{\\frac{2\\,h_0}{g}}, \\quad v_{\\text{imp}} = g\\,t_{\\text{chute}}',
      'g = 9.81\\,\\text{m/s}^2 \\quad (\\text{direction verticale, vers le bas})',
    ],
    assumptions: {
      fr: 'Chute verticale dans l’air calme depuis une hauteur h (0,5 à 3,0 m) au-dessus d’un tapis d’amortissement. La pomme et la balle subissent une résistance de l’air très faible, contrairement à la plume.',
      ar: 'سقوط عمودي في هواء ساكن من ارتفاع h (بين 0,5 و 3,0 m) فوق بساط واقٍ. تخضع التفاحة والكرة لمقاومة هواء مهملة عكس الريشة الخفيفة.',
    },
    params: [
      {
        key: 'objectType',
        label: { fr: 'Objet choisi', ar: 'الجسم المختار' },
        symbol: 'Obj',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Pomme rouge', ar: 'تفاحة حمراء' } },
          { value: 1, label: { fr: 'Balle en bois', ar: 'كرة خشبية' } },
          { value: 2, label: { fr: 'Plume légère', ar: 'ريشة خفيفة' } },
        ],
      },
      {
        key: 'heightM',
        label: { fr: 'Hauteur de lâcher h', ar: 'ارتفاع السقوط h' },
        symbol: 'h',
        unit: 'm',
        min: 0.5,
        max: 3.0,
        step: 0.25,
        defaultValue: 2.0,
      },
      {
        key: 'released',
        label: { fr: 'Action de la main', ar: 'حالة اليد' },
        symbol: 'État',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Tenue en main', ar: 'ممسوكة باليد' } },
          { value: 1, label: { fr: 'Lâchée', ar: 'محرّرة (تسقط)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'ofd-held-hand',
        label: { fr: 'Pomme tenue en main (2,0 m)', ar: 'تفاحة ممسوكة باليد (2,0 m)' },
        description: {
          fr: 'Tant que la main soutient la pomme à 2,0 m, elle ne tombe pas : sa vitesse reste nulle.',
          ar: 'ما دامت اليد تمسك التفاحة على علو 2,0 m فإنها لا تسقط وتبقى سرعتها منعدمة.',
        },
        params: { objectType: 0, heightM: 2.0, released: 0 },
      },
      {
        id: 'ofd-apple-drop',
        label: { fr: 'Chute de la pomme (2,0 m)', ar: 'سقوط التفاحة (2,0 m)' },
        description: {
          fr: 'Lâchée de 2,0 m, la pomme tombe droit vers le bas en 0,64 s et atteint le sol à 6,2 m/s.',
          ar: 'عند تحريرها من 2,0 m تسقط التفاحة عمودياً نحو الأسفل خلال 0,64 s بسرعة 6,2 m/s.',
        },
        params: { objectType: 0, heightM: 2.0, released: 1 },
      },
      {
        id: 'ofd-feather-float',
        label: { fr: 'Chute lente de la plume (2,5 m)', ar: 'سقوط بطيء للريشة (2,5 m)' },
        description: {
          fr: 'Freinée par l’air, la plume met beaucoup plus de temps (1,72 s) et arrive doucement au sol.',
          ar: 'بسبب كبح الهواء تستغرق الريشة وقتاً أطول (1,72 s) وتصل ببطء إلى الأرض.',
        },
        params: { objectType: 2, heightM: 2.5, released: 1 },
      },
    ],
    compute: (params) => {
      const objIdx = Math.max(0, Math.min(2, Math.round(Number.isFinite(params.objectType) ? params.objectType : 0)));
      const heightM = Math.max(0.5, Math.min(3.0, Number.isFinite(params.heightM) ? params.heightM : 2.0));
      const released = Math.round(Number.isFinite(params.released) ? params.released : 1) === 1;
      const obj = FALL_OBJECTS[objIdx];

      const tFall = computeFallDuration(heightM, obj.vTerm);
      const vImpact = computeFallSpeedAt(obj.vTerm, tFall);
      const tVacuum = Math.sqrt((2 * heightM) / G_EARTH);
      const tMaxGraph = Math.max(1.2, Number((Math.max(tFall, tVacuum) * 1.15).toFixed(2)));

      const activePts: { x: number; y: number }[] = [];
      const idealPts: { x: number; y: number }[] = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * tMaxGraph;
        const hIdeal = Math.max(0, heightM - 0.5 * G_EARTH * t * t);
        idealPts.push({ x: Number(t.toFixed(3)), y: Number(hIdeal.toFixed(3)) });

        const hCur = released ? computeFallHeightAt(heightM, obj.vTerm, t) : heightM;
        activePts.push({ x: Number(t.toFixed(3)), y: Number(hCur.toFixed(3)) });
      }

      const markers: GraphMarker[] = released
        ? [{ x: Number(tFall.toFixed(2)), label: `Impact t = ${tFall.toFixed(2)} s`, color: '#f59e0b' }]
        : [{ y: heightM, label: `Maintenue à h = ${heightM.toFixed(2)} m`, color: '#38bdf8' }];

      return {
        outputs: [
          {
            label: { fr: 'Direction de chute', ar: 'منحى السقوط' },
            symbol: 'Sens',
            value: released ? 'Vers le bas ↓' : 'Immobile',
            unit: released ? '(vertical)' : '(en main)',
            accent: released ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Durée de chute', ar: 'مدة السقوط' },
            symbol: 't_c',
            value: released ? tFall.toFixed(2) : '0.00',
            unit: 's',
            accent: 'emerald',
          },
          {
            label: { fr: 'Vitesse à l’impact', ar: 'السرعة عند الوصول' },
            symbol: 'v',
            value: released ? vImpact.toFixed(2) : '0.00',
            unit: 'm/s',
            accent: released ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Freinage par l’air', ar: 'تأثير مقاومة الهواء' },
            symbol: 'Air',
            value: obj.dragFr,
            unit: '',
            accent: objIdx === 2 ? 'amber' : 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Hauteur h(t) de l’objet pendant la chute',
            ar: 'تطور الارتفاع h(t) للجسم أثناء السقوط',
          },
          xLabel: 'Temps t (s)',
          yLabel: 'Hauteur h (m)',
          xMin: 0,
          xMax: tMaxGraph,
          yMin: 0,
          yMax: 3.2,
          series: [
            {
              label: released ? `${obj.nameFr} h(t) (m)` : `${obj.nameFr} (tenue en main)`,
              color: objIdx === 0 ? '#fb7185' : objIdx === 1 ? '#f59e0b' : '#38bdf8',
              data: activePts,
            },
            {
              label: 'Chute libre sans air (réf.)',
              color: '#94a3b8',
              data: idealPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: released
            ? `${obj.nameFr} lâchée de ${heightM.toFixed(2)} m : chute verticale vers le bas en ${tFall.toFixed(2)} s (impact à ${vImpact.toFixed(2)} m/s).`
            : `${obj.nameFr} tenue en main à ${heightM.toFixed(2)} m : passe sur « Lâchée » pour observer la chute verticale vers le sol.`,
          ar: released
            ? `${obj.nameAr} محرّرة من ارتفاع ${heightM.toFixed(2)} m: سقوط عمودي نحو الأسفل خلال ${tFall.toFixed(2)} s (سرعة الوصول ${vImpact.toFixed(2)} m/s).`
            : `${obj.nameAr} ممسوكة باليد على ارتفاع ${heightM.toFixed(2)} m: اختر «محرّرة» لملاحظة السقوط نحو الأرض.`,
        },
      };
    },
  },

  // ============================================================================
  // 2. PARTICLE-MODEL-STATES — 1AC : Le modèle particulaire de la matière
  // ============================================================================
  {
    id: 'particle-model-states',
    curriculumId: '1ac-phys-modele-particulaire',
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
      fr: 'Modèle particulaire des trois états physiques',
      ar: 'النموذج الدقائقي للحالات الفيزيائية الثلاث للمادة',
    },
    subtitle: {
      fr: 'Organisation microscopique (ordre, agitation, espacement) et test de compressibilité au piston',
      ar: 'التنظيم المجهري للدقائق (الانتظام، الاضطراب، التباعد) واختبار قابلية الانضغاط بالمكبس',
    },
    hypothesis: {
      fr: 'Les particules d’un solide sont compactes et ordonnées, celles d’un liquide sont compactes et désordonnées (glissent les unes sur les autres), et celles d’un gaz sont dispersées et très agitées, ce qui rend seul le gaz compressible.',
      ar: 'دقائق الجسم الصلب متراصة ومنتظمة، ودقائق السائل متراصة وغير منتظمة تنزلق فوق بعضها، بينما تكون دقائق الغاز متباعدة ومضطربة جداً، مما يجعل الغاز وحده قابلاً للانضغاط.',
    },
    equations: [
      'N = 27\\;\\text{particules} = \\text{constante} \\quad (\\text{conservation de la masse})',
      'V_{\\text{gaz}} = V_0\\left(1 - \\frac{c}{100}\\right), \\quad P = \\frac{P_0}{1 - c/100}',
      'd_{\\text{moy}} = d_0\\left(\\frac{V}{V_0}\\right)^{1/3} \\quad (\\text{Solide / Liquide : } V = V_0)',
    ],
    assumptions: {
      fr: 'Modèle pédagogique à N = 27 particules sphériques identiques et indéformables enfermées dans une enceinte à piston à température ambiante (20 °C).',
      ar: 'نموذج بيداغوجي يضم N = 27 دقيقة كروية متماثلة وغير قابلة للتشويه داخل أسطوانة بمكبس عند درجة حرارة 20 °C.',
    },
    params: [
      {
        key: 'state',
        label: { fr: 'État physique de la matière', ar: 'الحالة الفيزيائية للمادة' },
        symbol: 'État',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Solide compact & ordonné', ar: 'صلب متراص ومنتظم' } },
          { value: 1, label: { fr: 'Liquide compact & désordonné', ar: 'سائل متراص وغير منتظم' } },
          { value: 2, label: { fr: 'Gaz dispersé & agité', ar: 'غاز متباعد ومضطرب' } },
        ],
      },
      {
        key: 'compression',
        label: { fr: 'Effort de compression du piston', ar: 'نسبة انضغاط المكبس' },
        symbol: 'c',
        unit: '%',
        min: 0,
        max: 60,
        step: 5,
        defaultValue: 0,
      },
    ],
    scenarios: [
      {
        id: 'pms-solid',
        label: { fr: 'Solide (compact & ordonné)', ar: 'حالة صلبة (متراصة ومنتظمة)' },
        description: {
          fr: 'Les particules vibrent sur place en réseau régulier : forme propre, volume propre et incompressibilité.',
          ar: 'تهتز الدقائق في مواضعها بانتظام: شكل خاص وحجم خاص وعدم قابلية للانضغاط.',
        },
        params: { state: 0, compression: 0 },
      },
      {
        id: 'pms-liquid',
        label: { fr: 'Liquide (compact & désordonné)', ar: 'حالة سائلة (متراصة وغير منتظمة)' },
        description: {
          fr: 'Les particules restent au contact mais glissent librement : le liquide coule tout en restant incompressible.',
          ar: 'تبقى الدقائق متقاربة لكنها تنزلق بحرية: السائل يجري ويبقى غير قابل للانضغاط.',
        },
        params: { state: 1, compression: 25 },
      },
      {
        id: 'pms-gas-compressed',
        label: { fr: 'Gaz comprimé à 50 %', ar: 'غاز مضغوط بنسبة 50%' },
        description: {
          fr: 'Grâce aux grands espaces vides entre ses particules, le gaz se comprime de moitié et sa pression double (2,0 bar).',
          ar: 'بفضل الفراغات الكبيرة بين دقائقه ينضغط الغاز إلى النصف فيتضاعف ضغطه إلى 2,0 bar.',
        },
        params: { state: 2, compression: 50 },
      },
    ],
    compute: (params) => {
      const stateIdx = Math.max(0, Math.min(2, Math.round(Number.isFinite(params.state) ? params.state : 0)));
      const compressionReq = Math.max(0, Math.min(60, Number.isFinite(params.compression) ? params.compression : 0));
      const st = MATTER_STATES[stateIdx];

      const effectiveComp = st.compressible ? compressionReq : 0;
      const volumeRatio = 1 - effectiveComp / 100;
      const spacingD0 = st.compressible
        ? st.baseSpacingD0 * Math.cbrt(volumeRatio)
        : st.baseSpacingD0;
      const pressureBar = st.compressible ? 1.0 / volumeRatio : 1.0;
      const agitationSpeed = st.speedMs * (st.compressible ? 1 + 0.25 * (effectiveComp / 60) : 1);

      const orderSeries = [
        { x: 1, y: MATTER_STATES[0].orderPct },
        { x: 2, y: MATTER_STATES[1].orderPct },
        { x: 3, y: MATTER_STATES[2].orderPct },
      ];
      const agitationSeries = [
        { x: 1, y: MATTER_STATES[0].agitationPct },
        { x: 2, y: MATTER_STATES[1].agitationPct },
        { x: 3, y: Math.min(100, MATTER_STATES[2].agitationPct + (stateIdx === 2 ? effectiveComp * 0.12 : 0)) },
      ];

      const stateShort = stateIdx === 0 ? 'Solide' : stateIdx === 1 ? 'Liquide' : 'Gaz';
      const markers: GraphMarker[] = [
        { x: stateIdx + 1, label: `État actif : ${stateShort}`, color: '#f59e0b' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Compressibilité', ar: 'قابلية الانضغاط' },
            symbol: 'Comp',
            value: st.compressible ? `Compressible (−${effectiveComp.toFixed(0)}%)` : 'Incompressible',
            unit: '',
            accent: st.compressible ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Espacement moyen', ar: 'التباعد المتوسط' },
            symbol: 'd',
            value: spacingD0.toFixed(2),
            unit: 'd₀',
            accent: 'sky',
          },
          {
            label: { fr: 'Vitesse d’agitation', ar: 'سرعة الاضطراب الحراري' },
            symbol: 'v_ag',
            value: agitationSpeed.toFixed(0),
            unit: 'm/s',
            accent: 'amber',
          },
          {
            label: { fr: 'Pression enceinte', ar: 'الضغط داخل الأسطوانة' },
            symbol: 'P',
            value: pressureBar.toFixed(2),
            unit: 'bar',
            accent: st.compressible && effectiveComp > 0 ? 'amber' : 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Ordre structural vs Agitation particulaire (1: Solide, 2: Liquide, 3: Gaz)',
            ar: 'الانتظام مقابل الاضطراب الدقائقي (1: صلب، 2: سائل، 3: غاز)',
          },
          xLabel: 'État physique (1 = Solide · 2 = Liquide · 3 = Gaz)',
          yLabel: 'Indice relatif (%)',
          xMin: 0.7,
          xMax: 3.3,
          yMin: 0,
          yMax: 105,
          series: [
            {
              label: 'Ordre des particules (%)',
              color: '#38bdf8',
              data: orderSeries,
            },
            {
              label: 'Agitation thermique (%)',
              color: '#fb7185',
              data: agitationSeries,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: st.compressible
            ? `Gaz dispersé (N = 27 particules) : le piston réduit le volume de ${effectiveComp.toFixed(0)} %, rapprochant les particules (d = ${spacingD0.toFixed(2)} d₀) et élevant la pression à ${pressureBar.toFixed(2)} bar.`
            : compressionReq > 0
              ? `${st.nameFr} : le piston reste bloqué malgré un effort de ${compressionReq.toFixed(0)} % car les particules sont déjà en contact (état incompressible) !`
              : `${st.nameFr} (N = 27 particules) : particules compactes (d = ${spacingD0.toFixed(2)} d₀), ordre ${st.orderPct} % et agitation ${st.agitationPct} %.`,
          ar: st.compressible
            ? `غاز متباعد (N = 27 دقيقة): يقلّص المكبس الحجم بنسبة ${effectiveComp.toFixed(0)}% فتتقارب الدقائق (d = ${spacingD0.toFixed(2)} d₀) ويرتفع الضغط إلى ${pressureBar.toFixed(2)} bar.`
            : compressionReq > 0
              ? `${st.nameAr}: يظل المكبس متوقفاً رغم الضغط (${compressionReq.toFixed(0)}%) لأن الدقائق متراصة أصلاً (حالة غير قابلة للانضغاط)!`
              : `${st.nameAr} (N = 27 دقيقة): دقائق متراصة (d = ${spacingD0.toFixed(2)} d₀)، الانتظام ${st.orderPct}% والاضطراب ${st.agitationPct}%.`,
        },
      };
    },
  },

  // ============================================================================
  // 3. CHEMICAL-DANGERS-RECYCLING — 3AC : Dangers des matériaux & Recyclage
  // ============================================================================
  {
    id: 'chemical-dangers-recycling',
    curriculumId: '3ac-chim-dangers-materiaux',
    batch: 4,
    cycle: 'Collège',
    levels: ['3AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Dangers de la combustion des déchets & Tri / Recyclage',
      ar: 'أخطار احتراق النفايات وأهمية الفرز وإعادة التدوير',
    },
    subtitle: {
      fr: 'Gaz toxiques dégagés par l’incinération des plastiques (HCl, HCN, CO) contre gestion écologique par recyclage',
      ar: 'الغازات السامة الناتجة عن حرق البلاستيك (HCl، HCN، CO) مقارنة بالفرز والتدوير الإيكولوجي',
    },
    hypothesis: {
      fr: 'L’incinération sauvage des matières plastiques libère des gaz hautement toxiques (HCl pour le PVC, HCN pour le Nylon, CO pour le Polystyrène), alors que le tri sélectif et le recyclage évitent toute émission toxique.',
      ar: 'يُطلق الحرق العشوائي للمواد البلاستيكية غازات شديدة السمية (HCl بالنسبة لـ PVC، وHCN للنايلون، وCO للبوليستيرين)، في حين يمنع الفرز وإعادة التدوير أي انبعاث سام.',
    },
    equations: [
      '\\text{PVC} + \\text{O}_2 \\longrightarrow \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{HCl}\\uparrow \\quad (\\text{gaz corrosif})',
      '\\text{Nylon} + \\text{O}_2 \\longrightarrow \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{HCN}\\uparrow \\quad (\\text{gaz mortel})',
      'S_{\\text{éco}} = 100 - I_{\\text{air}} \\quad (\\text{Recyclage : } 0\\,\\text{gaz toxique})',
    ],
    assumptions: {
      fr: 'Comparaison pédagogique entre incinération sauvage à l’air libre et filière contrôlée de tri et recyclage pour 4 déchets usuels étudiés en 3AC.',
      ar: 'مقارنة بيداغوجية بين الحرق العشوائي في الهواء الطلق ومسار الفرز وإعادة التدوير لأربع نفايات شائعة في برنامج 3AC.',
    },
    params: [
      {
        key: 'wasteType',
        label: { fr: 'Type de déchet', ar: 'نوع النفاية' },
        symbol: 'Mat',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Plastique PVC', ar: 'بلاستيك PVC' } },
          { value: 1, label: { fr: 'Nylon / Polyamide', ar: 'نايلون / بولي أميد' } },
          { value: 2, label: { fr: 'Polystyrène PS', ar: 'بوليستيرين PS' } },
          { value: 3, label: { fr: 'Verre / Aluminium recyclé', ar: 'زجاج / ألمنيوم' } },
        ],
      },
      {
        key: 'action',
        label: { fr: 'Mode de traitement', ar: 'طريقة المعالجة' },
        symbol: 'Act',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Incinération sauvage', ar: 'حرق عشوائي' } },
          { value: 1, label: { fr: 'Tri & Recyclage', ar: 'فرز وتدوير' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'cdr-pvc-burn',
        label: { fr: 'Incinération du PVC (gaz HCl)', ar: 'حرق PVC (غاز HCl)' },
        description: {
          fr: 'La combustion du PVC dégage du chlorure d’hydrogène (HCl), gaz acide suffocant et corrosif.',
          ar: 'ينتج عن حرق PVC غاز كلورور الهيدروجين (HCl) السام والحمضي الخانق.',
        },
        params: { wasteType: 0, action: 0 },
      },
      {
        id: 'cdr-nylon-burn',
        label: { fr: 'Incinération du Nylon (gaz HCN)', ar: 'حرق النايلون (غاز HCN)' },
        description: {
          fr: 'Le Nylon contient de l’azote : sa combustion libère du cyanure d’hydrogène (HCN), gaz extrêmement mortel.',
          ar: 'يحتوي النايلون على الآزوت، فيُطلق عند احتراقه غاز سيانور الهيدروجين (HCN) القاتل.',
        },
        params: { wasteType: 1, action: 0 },
      },
      {
        id: 'cdr-recycle-clean',
        label: { fr: 'Tri & Recyclage (0 gaz toxique)', ar: 'فرز وتدوير (0 غاز سام)' },
        description: {
          fr: 'Le tri sélectif supprime tout dégagement toxique et porte le score écologique au-dessus de 90/100.',
          ar: 'يزيل الفرز والتدوير كل الغازات السامة ويرفع النقطة الإيكولوجية فوق 90/100.',
        },
        params: { wasteType: 3, action: 1 },
      },
    ],
    compute: (params) => {
      const wasteIdx = Math.max(0, Math.min(3, Math.round(Number.isFinite(params.wasteType) ? params.wasteType : 0)));
      const isRecycled = Math.round(Number.isFinite(params.action) ? params.action : 0) === 1;
      const mat = WASTE_MATERIALS[wasteIdx];

      const gasLabel = isRecycled ? '0 (Aucun gaz)' : mat.burnGasShort;
      const airDanger = isRecycled ? mat.recycleDanger : mat.burnDanger;
      const ecoScore = isRecycled ? mat.recycleEco : mat.burnEco;

      const burnSeries = WASTE_MATERIALS.map((w, idx) => ({ x: idx + 1, y: w.burnDanger }));
      const recycleSeries = WASTE_MATERIALS.map((w, idx) => ({ x: idx + 1, y: w.recycleDanger }));

      const shortNames = ['PVC', 'Nylon', 'PS', 'Verre/Alu'];
      const markers: GraphMarker[] = [
        { x: wasteIdx + 1, label: `${shortNames[wasteIdx]} (${airDanger}%)`, color: isRecycled ? '#34d399' : '#fb7185' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Gaz toxique émis', ar: 'الغاز السام المنبعث' },
            symbol: 'Gaz',
            value: gasLabel,
            unit: '',
            accent: isRecycled || wasteIdx === 3 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Indice de danger air', ar: 'مؤشر تلوث الهواء' },
            symbol: 'I_air',
            value: airDanger.toFixed(0),
            unit: '%',
            accent: airDanger >= 70 ? 'rose' : airDanger >= 20 ? 'amber' : 'emerald',
          },
          {
            label: { fr: 'Score écologique', ar: 'النقطة الإيكولوجية' },
            symbol: 'S_éco',
            value: ecoScore.toFixed(0),
            unit: '/100',
            accent: ecoScore >= 80 ? 'emerald' : ecoScore >= 40 ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Statut sanitaire', ar: 'الحالة الصحية والبيئية' },
            symbol: 'État',
            value: isRecycled ? 'Air sain' : wasteIdx === 3 ? 'Gaspillage' : 'DANGER TOXIQUE',
            unit: '',
            accent: isRecycled ? 'emerald' : wasteIdx === 3 ? 'amber' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Indice de pollution atmosphérique : Incinération vs Recyclage (1: PVC, 2: Nylon, 3: PS, 4: Verre/Alu)',
            ar: 'مؤشر التلوث الهوائي: الحرق العشوائي مقابل التدوير (1: PVC، 2: نايلون، 3: PS، 4: زجاج/ألمنيوم)',
          },
          xLabel: 'Déchet (1 = PVC · 2 = Nylon · 3 = PS · 4 = Verre/Alu)',
          yLabel: 'Indice de pollution (%)',
          xMin: 0.7,
          xMax: 4.3,
          yMin: 0,
          yMax: 105,
          series: [
            {
              label: 'Incinération sauvage (%)',
              color: '#fb7185',
              data: burnSeries,
            },
            {
              label: 'Tri & Recyclage (%)',
              color: '#34d399',
              data: recycleSeries,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: isRecycled
            ? `${mat.nameFr} orienté vers le tri & recyclage : 0 gaz toxique dégagé, danger air réduit à ${airDanger} % et score écologique de ${ecoScore}/100 !`
            : `ALERTE — Incinération de ${mat.nameFr} : dégagement de ${mat.burnGasFr}, indice de danger de ${airDanger} % (score écologique ${ecoScore}/100).`,
          ar: isRecycled
            ? `تم توجيه ${mat.nameAr} إلى الفرز والتدوير: 0 غاز سام، مؤشر التلوث منخفض (${airDanger}%) والنقطة الإيكولوجية ${ecoScore}/100!`
            : `تحذير — حرق ${mat.nameAr}: انبعاث ${mat.burnGasAr}، مؤشر الخطر ${airDanger}% (النقطة الإيكولوجية ${ecoScore}/100).`,
        },
      };
    },
  },

  // ============================================================================
  // 4. ELECTRIC-ENERGY-BILLING — 3AC : L'énergie électrique & Compteur
  // ============================================================================
  {
    id: 'electric-energy-billing',
    curriculumId: '3ac-phys-energie-electrique',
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
      fr: 'Énergie électrique, compteur à disque et facture',
      ar: 'الطاقة الكهربائية، العداد ذو القرص وحساب الفاتورة',
    },
    subtitle: {
      fr: 'Calculer E = P · t en Joules et en Wh/kWh, et relier la consommation aux tours du disque n = E / C',
      ar: 'حساب الطاقة الكهربائية E = P · t بالجول والواط-ساعة، وربط الاستهلاك بعدد دورات القرص n = E / C',
    },
    hypothesis: {
      fr: 'L’énergie électrique consommée par un appareil augmente proportionnellement à sa puissance P et à la durée t (E = P · t). Le compteur mesure cette énergie en faisant tourner son disque : E = n · C.',
      ar: 'تتناسب الطاقة الكهربائية المستهلكة طردياً مع القدرة P ومدة الاشتغال t (E = P · t)، ويقيسها العداد الكهربائي بعدد دورات القرص وفق العلاقة E = n · C.',
    },
    equations: [
      'E = P \\cdot t \\quad (1\\,\\text{Wh} = 3600\\,\\text{J},\\; 1\\,\\text{kWh} = 1000\\,\\text{Wh})',
      'E_{\\text{Wh}} = n \\cdot C \\implies n = \\frac{E_{\\text{Wh}}}{C}',
      'f_{\\text{disque}} = \\frac{P}{3600 \\cdot C} \\quad (\\text{tours/s})',
    ],
    assumptions: {
      fr: 'Installation domestique monophasée 220 V alimentant un appareil résistif de puissance constante P pendant t minutes. Tarif indicatif de facturation : 1,10 DH/kWh.',
      ar: 'تركيب منزلي أحادي الطور 220 V يغذي جهازاً بقدرة ثابتة P خلال مدة t بالدقائق، مع تسعيرة إرشادية 1,10 درهم لكل kWh.',
    },
    params: [
      {
        key: 'powerW',
        label: { fr: 'Puissance de l’appareil P', ar: 'قدرة الجهاز الكهربائي P' },
        symbol: 'P',
        unit: 'W',
        min: 100,
        max: 2500,
        step: 50,
        defaultValue: 1000,
      },
      {
        key: 'durationMin',
        label: { fr: 'Durée de fonctionnement t', ar: 'مدة الاشتغال t' },
        symbol: 't',
        unit: 'min',
        min: 5,
        max: 120,
        step: 5,
        defaultValue: 30,
      },
      {
        key: 'meterC',
        label: { fr: 'Constante du compteur C', ar: 'ثابتة العداد C' },
        symbol: 'C',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'C = 2 Wh/tr', ar: 'C = 2 Wh/tr' } },
          { value: 1, label: { fr: 'C = 4 Wh/tr', ar: 'C = 4 Wh/tr' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'eeb-lamp-eco',
        label: { fr: 'Éclairage économique (150 W · 60 min)', ar: 'إضاءة اقتصادية (150 W · 60 min)' },
        description: {
          fr: 'Un éclairage de 150 W pendant 1 h consomme seulement 150 Wh (0,15 kWh), soit 75 tours de disque.',
          ar: 'تستهلك إضاءة بقدرة 150 W خلال ساعة واحدة 150 Wh فقط (0,15 kWh)، أي 75 دورة للقرص.',
        },
        params: { powerW: 150, durationMin: 60, meterC: 0 },
      },
      {
        id: 'eeb-iron-1kwh',
        label: { fr: 'Fer à repasser (2000 W · 30 min = 1 kWh)', ar: 'مكواة (2000 W · 30 min = 1 kWh)' },
        description: {
          fr: 'En 30 minutes (0,5 h), un fer de 2000 W consomme exactement 1000 Wh = 1 kWh = 3,6 MJ (500 tours pour C = 2 Wh/tr).',
          ar: 'خلال 30 دقيقة (0,5 h) تستهلك مكواة 2000 W بالضبط 1000 Wh = 1 kWh = 3,6 MJ (500 دورة لـ C = 2 Wh/tr).',
        },
        params: { powerW: 2000, durationMin: 30, meterC: 0 },
      },
      {
        id: 'eeb-heater-c4',
        label: { fr: 'Chauffe-eau (2500 W · 90 min, C = 4)', ar: 'سخان ماء (2500 W · 90 min، C = 4)' },
        description: {
          fr: 'Avec C = 4 Wh/tr, le disque tourne deux fois moins vite pour la même puissance : 937,5 tours pour 3,75 kWh.',
          ar: 'عند C = 4 Wh/tr يدور القرص بنصف السرعة لنفس القدرة: 937,5 دورة مقابل 3,75 kWh.',
        },
        params: { powerW: 2500, durationMin: 90, meterC: 1 },
      },
    ],
    compute: (params) => {
      const powerW = Math.max(100, Math.min(2500, Number.isFinite(params.powerW) ? params.powerW : 1000));
      const durationMin = Math.max(5, Math.min(120, Number.isFinite(params.durationMin) ? params.durationMin : 30));
      const cVal = Math.round(Number.isFinite(params.meterC) ? params.meterC : 0) === 1 ? 4 : 2;

      const tSec = durationMin * 60;
      const tHours = durationMin / 60;
      const eJoules = powerW * tSec;
      const eWh = powerW * tHours;
      const eKwh = eWh / 1000;
      const turns = eWh / cVal;
      const costMad = eKwh * ONEE_TARIFF_DH_PER_KWH;

      const energyPts: { x: number; y: number }[] = [];
      const turnsPts: { x: number; y: number }[] = [];
      for (let t = 0; t <= 120; t += 5) {
        const eAtT = (powerW * t) / 60;
        const nAtT = eAtT / cVal;
        energyPts.push({ x: t, y: Number(eAtT.toFixed(1)) });
        turnsPts.push({ x: t, y: Number(nAtT.toFixed(1)) });
      }

      const maxAt120 = Math.max((powerW * 120) / 60, (powerW * 120) / (60 * cVal));
      const yMax = Math.ceil(Math.max(200, maxAt120 * 1.1) / 100) * 100;

      const markers: GraphMarker[] = [
        { x: durationMin, label: `t = ${durationMin.toFixed(0)} min (${eWh.toFixed(0)} Wh)`, color: '#38bdf8' },
      ];

      const jouleDisplay =
        eJoules >= 1e6 ? `${(eJoules / 1e6).toFixed(2)} MJ` : `${(eJoules / 1e3).toFixed(0)} kJ`;

      return {
        outputs: [
          {
            label: { fr: 'Énergie en Joules', ar: 'الطاقة الكهربائية (J)' },
            symbol: 'E',
            value: jouleDisplay,
            unit: `(${Math.round(eJoules)} J)`,
            accent: 'amber',
          },
          {
            label: { fr: 'Énergie en Wh / kWh', ar: 'الطاقة بـ Wh / kWh' },
            symbol: 'E_Wh',
            value: `${eWh.toFixed(0)} Wh`,
            unit: `(${eKwh.toFixed(3)} kWh)`,
            accent: 'sky',
          },
          {
            label: { fr: 'Tours du disque', ar: 'عدد دورات القرص' },
            symbol: 'n',
            value: turns.toFixed(1),
            unit: `tr (C=${cVal})`,
            accent: 'emerald',
          },
          {
            label: { fr: 'Coût estimé (1,10 DH/kWh)', ar: 'التكلفة التقديرية' },
            symbol: 'Coût',
            value: costMad.toFixed(2),
            unit: 'DH',
            accent: costMad >= 2.0 ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Énergie E(t) en Wh et nombre de tours n(t) du compteur',
            ar: 'الطاقة E(t) بـ Wh وعدد دورات قرص العداد n(t)',
          },
          xLabel: 'Durée t (min)',
          yLabel: 'Énergie E (Wh) / Tours n (tr)',
          xMin: 0,
          xMax: 120,
          yMin: 0,
          yMax,
          series: [
            {
              label: 'Énergie E(t) (Wh)',
              color: '#38bdf8',
              data: energyPts,
            },
            {
              label: `Tours du disque n(t) (C = ${cVal} Wh/tr)`,
              color: '#f59e0b',
              data: turnsPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `Appareil de ${powerW.toFixed(0)} W pendant ${durationMin.toFixed(0)} min : E = ${eWh.toFixed(0)} Wh (${eKwh.toFixed(3)} kWh = ${jouleDisplay}), le disque effectue n = ${turns.toFixed(1)} tours (coût ≈ ${costMad.toFixed(2)} DH).`,
          ar: `جهاز بقدرة ${powerW.toFixed(0)} W لمدة ${durationMin.toFixed(0)} min: الطاقة E = ${eWh.toFixed(0)} Wh (${eKwh.toFixed(3)} kWh = ${jouleDisplay})، وينجز القرص n = ${turns.toFixed(1)} دورة (التكلفة ≈ ${costMad.toFixed(2)} DH).`,
        },
      };
    },
  },
];
