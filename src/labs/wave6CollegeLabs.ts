import { LabDefinition } from '../types/lab';

const RUST_ENVIRONMENTS: Record<
  number,
  {
    nameFr: string;
    nameAr: string;
    rateK: number;
    hasWater: boolean;
    hasO2: boolean;
    noteFr: string;
    noteAr: string;
  }
> = {
  0: {
    nameFr: 'Air sec (CaCl₂)',
    nameAr: 'هواء جاف (CaCl₂)',
    rateK: 0,
    hasWater: false,
    hasO2: true,
    noteFr: 'Présence de O₂ seul sans eau : aucune formation de rouille.',
    noteAr: 'وجود ثنائي الأوكسجين فقط بدون ماء: لا يتكون الصدأ.',
  },
  1: {
    nameFr: 'Eau bouillie + huile',
    nameAr: 'ماء مغلى + طبقة زيت',
    rateK: 0,
    hasWater: true,
    hasO2: false,
    noteFr: 'Présence d’eau privée de O₂ (isolée par l’huile) : le fer ne rouille pas.',
    noteAr: 'وجود الماء دون O₂ (معزول بالزيت): لا يصدأ الحديد.',
  },
  2: {
    nameFr: 'Air humide (eau + O₂)',
    nameAr: 'هواء رطب (ماء + O₂)',
    rateK: 0.055,
    hasWater: true,
    hasO2: true,
    noteFr: 'Présence simultanée d’eau et de dioxygène O₂ : oxydation lente en rouille Fe₂O₃.',
    noteAr: 'وجود الماء و O₂ معاً: تأكسد بطيء للحديد وتكوّن الصدأ Fe₂O₃.',
  },
  3: {
    nameFr: 'Eau salée + air',
    nameAr: 'ماء مالح + هواء',
    rateK: 0.135,
    hasWater: true,
    hasO2: true,
    noteFr: 'Le sel dissous (NaCl) accélère fortement la corrosion électrochimique du fer !',
    noteAr: 'الملح المذاب (NaCl) يسرّع بشكل كبير تآكل الحديد وتكوّن الصدأ!',
  },
};

export const WAVE6_COLLEGE_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. BALANCE & MASS MEASUREMENT — DOUBLE PESÉE & TARE (1AC)
  // ==========================================================================
  {
    id: 'balance-mass-measurement',
    curriculumId: '1ac-phys-masse',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Mesure de la masse d’un liquide (Balance & Tare)',
      ar: 'قياس كتلة سائل باستعمال الميزان الإلكتروني (الطار)',
    },
    subtitle: {
      fr: 'Double pesée m = m₂ − m₁ et utilisation de la touche TARE sur balance électronique',
      ar: 'الوزن المزدوج m = m₂ − m₁ واستعمال زر TARE على الميزان الإلكتروني',
    },
    hypothesis: {
      fr: 'Pour déterminer la masse d’un liquide seul, on effectue une double pesée (m = m₂ − m₁) ou on appuie sur la touche TARE après avoir posé le bécher vide pour remettre l’affichage à 0,0 g.',
      ar: 'لتحديد كتلة سائل وحده، ننجز وزناً مزدوجاً (m = m₂ − m₁) أو نضغط على زر TARE بعد وضع الكأس الفارغ لإرجاع الشاشة إلى 0,0 g.',
    },
    equations: [
      'm_eau = m₂ − m₁',
      'm_eau = ρ_eau · V  (ρ_eau = 1,00 g/mL)',
      'Sans tare : m_aff = m₁ + m_eau  |  Avec tare : m_aff = m_eau',
    ],
    assumptions: {
      fr: 'On utilise de l’eau pure à 20 °C de masse volumique ρ = 1,00 g/mL (1 kg/L). La balance électronique est posée sur un plan horizontal et graduée à 0,1 g près.',
      ar: 'نستعمل ماءً خالصاً عند 20 °C كتلته الحجمية ρ = 1,00 g/mL (1 kg/L)، وميزاناً إلكترونياً موضوعاً أفقياً بدقة 0,1 g.',
    },
    params: [
      {
        key: 'tareOn',
        label: { fr: 'Touche TARE', ar: 'زر الطار (TARE)' },
        symbol: 'TARE',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Sans tare (double pesée)', ar: 'بدون طار (وزن مزدوج)' } },
          { value: 1, label: { fr: 'Tare activée (0,0 g à vide)', ar: 'تفعيل الطار (0,0 g فارغاً)' } },
        ],
      },
      {
        key: 'liquidVol',
        label: { fr: 'Volume d’eau versé (V)', ar: 'حجم الماء المصبوب (V)' },
        symbol: 'V',
        unit: 'mL',
        min: 0,
        max: 200,
        step: 5,
        defaultValue: 100,
      },
      {
        key: 'beakerMass',
        label: { fr: 'Masse du bécher vide (m₁)', ar: 'كتلة الكأس الفارغ (m₁)' },
        symbol: 'm₁',
        unit: 'g',
        min: 40,
        max: 100,
        step: 1,
        defaultValue: 65,
      },
    ],
    scenarios: [
      {
        id: 'empty-beaker',
        label: { fr: 'Bécher vide (m₁ = 65 g)', ar: 'كأس فارغ (m₁ = 65 g)' },
        description: {
          fr: 'Relever d’abord la masse m₁ du bécher vide avant de verser l’eau.',
          ar: 'قياس كتلة الكأس الفارغ m₁ أولاً قبل صب الماء.',
        },
        params: { tareOn: 0, liquidVol: 0, beakerMass: 65 },
      },
      {
        id: 'double-weighing',
        label: { fr: 'Double pesée (100 mL)', ar: 'وزن مزدوج (100 mL)' },
        description: {
          fr: 'Sans tare, la balance indique m₂ = 165 g ; on calcule m = m₂ − m₁ = 100 g.',
          ar: 'بدون طار، يشير الميزان إلى m₂ = 165 g؛ فنحسب m = m₂ − m₁ = 100 g.',
        },
        params: { tareOn: 0, liquidVol: 100, beakerMass: 65 },
      },
      {
        id: 'tare-direct',
        label: { fr: 'Lecture directe avec TARE', ar: 'قراءة مباشرة بزر TARE' },
        description: {
          fr: 'Avec la touche TARE activée, la balance annule m₁ et affiche directement 100,0 g.',
          ar: 'عند تفعيل زر TARE، يُلغي الميزان كتلة الكأس ويعرض مباشرة 100,0 g.',
        },
        params: { tareOn: 1, liquidVol: 100, beakerMass: 65 },
      },
    ],
    compute: (params) => {
      const tareOn = Math.round(params.tareOn ?? 0) === 1;
      const V = Math.max(0, Math.min(200, params.liquidVol ?? 100));
      const m1 = Math.max(40, Math.min(100, params.beakerMass ?? 65));

      const rho = 1.0; // g/mL for pure water
      const mWater = rho * V;
      const m2 = m1 + mWater;
      const displayed = tareOn ? mWater : m2;

      const waterCurve: { x: number; y: number }[] = [];
      const totalCurve: { x: number; y: number }[] = [];
      for (let v = 0; v <= 200; v += 10) {
        waterCurve.push({ x: v, y: rho * v });
        totalCurve.push({ x: v, y: m1 + rho * v });
      }

      return {
        outputs: [
          {
            label: { fr: 'Affichage de la balance', ar: 'قراءة شاشة الميزان' },
            symbol: 'm_aff',
            value: displayed.toFixed(1),
            unit: 'g',
            accent: tareOn ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Masse totale (bécher + eau)', ar: 'الكتلة الإجمالية (كأس + ماء)' },
            symbol: 'm₂',
            value: m2.toFixed(1),
            unit: 'g',
            accent: 'sky',
          },
          {
            label: { fr: 'Masse nette d’eau (m₂ − m₁)', ar: 'الكتلة الصافية للماء (m₂ − m₁)' },
            symbol: 'm_eau',
            value: mWater.toFixed(1),
            unit: 'g',
            accent: 'emerald',
          },
          {
            label: { fr: 'Masse nette en unité SI', ar: 'الكتلة بالوحدة العالمية' },
            symbol: 'm_SI',
            value: (mWater / 1000).toFixed(3),
            unit: 'kg',
            accent: 'amber',
          },
        ],
        graph: {
          title: { fr: 'Masse de l’eau m_eau en fonction du volume V', ar: 'كتلة الماء m_eau بدلالة الحجم V' },
          xLabel: 'V (mL)',
          yLabel: 'm (g)',
          xMin: 0,
          xMax: 200,
          yMin: 0,
          yMax: 300,
          series: [
            { label: 'm_eau(V) (TARE)', color: '#10b981', data: waterCurve },
            { label: 'm₂(V) = m₁ + m_eau', color: '#38bdf8', data: totalCurve, dashed: true },
          ],
          markers: [
            {
              x: V,
              y: displayed,
              label: `V=${V} mL → ${displayed.toFixed(0)} g`,
              color: tareOn ? '#10b981' : '#38bdf8',
            },
          ],
        },
        statusNote: {
          fr: tareOn
            ? `TARE active : m₁ = ${m1} g est soustraite automatiquement. Lecture directe : m_eau = ${mWater.toFixed(1)} g.`
            : `Double pesée : m_eau = m₂ − m₁ = ${m2.toFixed(1)} − ${m1.toFixed(1)} = ${mWater.toFixed(1)} g.`,
          ar: tareOn
            ? `زر TARE مفعّل: يتم طرح m₁ = ${m1} g تلقائياً، والقراءة المباشرة هي m_eau = ${mWater.toFixed(1)} g.`
            : `الوزن المزدوج: m_eau = m₂ − m₁ = ${m2.toFixed(1)} − ${m1.toFixed(1)} = ${mWater.toFixed(1)} g.`,
        },
      };
    },
  },

  // ==========================================================================
  // 2. ELECTRIC VOLTAGE & VOLTMETER IN PARALLEL (1AC)
  // ==========================================================================
  {
    id: 'voltage-voltmeter',
    curriculumId: '1ac-phys-tension-electrique',
    batch: 1,
    cycle: 'Collège',
    levels: ['1AC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Tension électrique et voltmètre en dérivation',
      ar: 'التوتر الكهربائي وتركيب الفولطمتر على التوازي',
    },
    subtitle: {
      fr: 'Branchement en dérivation, polarité V / COM et mesure aux bornes d’une lampe',
      ar: 'التركيب على التوازي، قطبية المربطين V و COM وقياس التوتر بين مربطي مصباح',
    },
    hypothesis: {
      fr: 'Un voltmètre se branche toujours en dérivation aux bornes du dipôle étudié. Lorsque l’interrupteur est fermé, U_lampe = U_pile ; si l’on inverse V et COM, la valeur affichée devient négative.',
      ar: 'يُركّب الفولطمتر دائماً على التوازي بين مربطي ثنائي القطب. عند غلق القاطع يكون U_lampe = U_pile، وعند عكس المربطين V و COM تظهر إشارة سالبة (−).',
    },
    equations: [
      'Interrupteur fermé : U_lampe = U_pile',
      'Interrupteur ouvert : U_lampe = 0 V',
      'Polarité inversée (COM → +) : U_affichée = −U_lampe',
    ],
    assumptions: {
      fr: 'Les fils de connexion et l’interrupteur fermé ont une résistance négligeable (U_fil ≈ 0 V). Le voltmètre possède une résistance interne très grande et ne perturbe pas le circuit.',
      ar: 'مقاومة الأسلاك والقاطع المغلق مهملة (U_fil ≈ 0 V)، وللفولطمتر مقاومة داخلية كبيرة جداً لا تؤثر على الدارة.',
    },
    params: [
      {
        key: 'batteryV',
        label: { fr: 'Tension de la pile (U_pile)', ar: 'توتر العمود (U_pile)' },
        symbol: 'U_pile',
        unit: 'V',
        min: 1.5,
        max: 12,
        step: 0.5,
        defaultValue: 4.5,
      },
      {
        key: 'switchClosed',
        label: { fr: 'État de l’interrupteur (K)', ar: 'حالة قاطع التيار (K)' },
        symbol: 'K',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Ouvert (circuit coupé)', ar: 'مفتوح (دارة مفتوحة)' } },
          { value: 1, label: { fr: 'Fermé (circuit alimenté)', ar: 'مغلق (دارة مغلقة)' } },
        ],
      },
      {
        key: 'polarity',
        label: { fr: 'Polarité du voltmètre', ar: 'قطبية الفولطمتر' },
        symbol: 'Pol',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Normal (V → +, COM → −)', ar: 'عادي (V → + و COM → −)' } },
          { value: 1, label: { fr: 'Inversé (COM → +, V → −)', ar: 'معكوس (COM → + و V → −)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'normal-45v',
        label: { fr: 'Pile plate 4,5 V (fermé)', ar: 'عمود مسطح 4,5 V (مغلق)' },
        description: {
          fr: 'Branchement correct V→+ : le voltmètre indique +4,50 V et la lampe s’allume.',
          ar: 'تركيب صحيح V→+: يشير الفولطمتر إلى +4,50 V ويضيء المصباح.',
        },
        params: { batteryV: 4.5, switchClosed: 1, polarity: 0 },
      },
      {
        id: 'open-switch',
        label: { fr: 'Interrupteur ouvert (0 V)', ar: 'قاطع مفتوح (0 V)' },
        description: {
          fr: 'Lorsque K est ouvert, aucun courant ne traverse la lampe et U_lampe = 0,00 V.',
          ar: 'عندما يكون القاطع مفتوحاً لا يمر تيار في المصباح ويكون U_lampe = 0,00 V.',
        },
        params: { batteryV: 6.0, switchClosed: 0, polarity: 0 },
      },
      {
        id: 'reversed-probes',
        label: { fr: 'Bornes inversées (−6,0 V)', ar: 'مربطان معكوسان (−6,0 V)' },
        description: {
          fr: 'En inversant V et COM, la valeur absolue reste 6,0 V mais le signe devient négatif.',
          ar: 'عند عكس V و COM تبقى القيمة المطلقة 6,0 V لكن تظهر الإشارة السالبة (−).',
        },
        params: { batteryV: 6.0, switchClosed: 1, polarity: 1 },
      },
    ],
    compute: (params) => {
      const Ubat = Math.max(1.5, Math.min(12, params.batteryV ?? 4.5));
      const closed = Math.round(params.switchClosed ?? 1) === 1;
      const reversed = Math.round(params.polarity ?? 0) === 1;

      const uLamp = closed ? Ubat : 0;
      const uSigned = closed ? (reversed ? -Ubat : Ubat) : 0;
      const glowPct = closed ? Math.min(100, Math.round((Ubat / 12) * 100)) : 0;

      const closedSeries: { x: number; y: number }[] = [];
      const openSeries: { x: number; y: number }[] = [];
      for (let u = 0; u <= 12; u += 1) {
        closedSeries.push({ x: u, y: reversed ? -u : u });
        openSeries.push({ x: u, y: 0 });
      }

      return {
        outputs: [
          {
            label: { fr: 'Lecture du voltmètre', ar: 'قراءة الفولطمتر' },
            symbol: 'U_V',
            value: uSigned > 0 ? `+${uSigned.toFixed(2)}` : uSigned.toFixed(2),
            unit: 'V',
            accent: !closed ? 'amber' : reversed ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Tension aux bornes de la lampe', ar: 'التوتر بين مربطي المصباح' },
            symbol: 'U_L',
            value: uLamp.toFixed(2),
            unit: 'V',
            accent: 'sky',
          },
          {
            label: { fr: 'Éclat de la lampe', ar: 'شدة إضاءة المصباح' },
            symbol: 'Éclat',
            value: `${glowPct}`,
            unit: '%',
            accent: closed ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Polarité du branchement', ar: 'قطبية التركيب' },
            symbol: 'V/COM',
            value: reversed ? 'Inversée (−)' : 'Correcte (+)',
            unit: '',
            accent: reversed ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: { fr: 'Tension mesurée U_lampe en fonction de U_pile', ar: 'التوتر المقاس U_lampe بدلالة U_pile' },
          xLabel: 'U_pile (V)',
          yLabel: 'U_mesurée (V)',
          xMin: 0,
          xMax: 12,
          yMin: -12,
          yMax: 12,
          series: [
            {
              label: reversed ? 'K fermé (inversé −U)' : 'K fermé (U = U_pile)',
              color: reversed ? '#f43f5e' : '#10b981',
              data: closedSeries,
            },
            { label: 'K ouvert (U = 0 V)', color: '#94a3b8', data: openSeries, dashed: true },
          ],
          markers: [
            {
              x: Ubat,
              y: uSigned,
              label: `U = ${uSigned.toFixed(1)} V`,
              color: !closed ? '#f59e0b' : reversed ? '#f43f5e' : '#10b981',
            },
          ],
        },
        statusNote: {
          fr: !closed
            ? 'Interrupteur ouvert : aucun courant ne circule, la tension aux bornes de la lampe est nulle (0,00 V).'
            : reversed
            ? `Attention : bornes V et COM inversées ! Le voltmètre affiche −${Ubat.toFixed(2)} V.`
            : `Branchement en dérivation correct : U_lampe = +${Ubat.toFixed(2)} V.`,
          ar: !closed
            ? 'القاطع مفتوح: لا يمر تيار في الدارة والتوتر بين مربطي المصباح منعدم (0,00 V).'
            : reversed
            ? `انتبه: المربطان V و COM معكوسان! يعرض الفولطمتر −${Ubat.toFixed(2)} V.`
            : `تركيب صحيح على التوازي: U_lampe = +${Ubat.toFixed(2)} V.`,
        },
      };
    },
  },

  // ==========================================================================
  // 3. PINHOLE CAMERA OBSCURA — CHAMBRE NOIRE (2AC)
  // ==========================================================================
  {
    id: 'pinhole-camera-obscura',
    curriculumId: '2ac-phys-applications-propagation',
    batch: 2,
    cycle: 'Collège',
    levels: ['2AC'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Chambre noire (sténopé) et propagation rectiligne',
      ar: 'العلبة المظلمة والانتشار المستقيمي للضوء',
    },
    subtitle: {
      fr: 'Formation d’une image renversée A’B’ et loi de Thalès A’B’ = AB · (d’ / d)',
      ar: 'تكون صورة مقلوبة A’B’ وتطبيق مبرهنة طاليس A’B’ = AB · (d’ / d)',
    },
    hypothesis: {
      fr: 'La lumière se propage en ligne droite à travers le sténopé O : les rayons issus des extrémités A et B se croisent en O et forment sur l’écran translucide une image A’B’ renversée de taille AB · (d’/d).',
      ar: 'ينتشر الضوء وفق خطوط مستقيمة عبر الحجاب O، فتتقاطع الأشعة الصادرة من A و B عند O لتكوّن على الشاشة صورة حقيقية مقلوبة A’B’ طولها AB · (d’/d).',
    },
    equations: [
      "A'B' / AB = d' / d  (Théorème de Thalès)",
      "A'B' = AB · (d' / d)",
      "γ = −d' / d  (image renversée)",
    ],
    assumptions: {
      fr: 'Milieu transparent et homogène (air), sténopé circulaire très fin assurant la netteté géométrique de l’image sans diffraction notable.',
      ar: 'وسط شفاف ومتجانس (الهواء) وحجاب دائري ضيق جداً يضمن وضوح الصورة هندسياً.',
    },
    params: [
      {
        key: 'objDist',
        label: { fr: 'Distance objet–sténopé (d = OA)', ar: 'المسافة جسم–حجاب (d = OA)' },
        symbol: 'd',
        unit: 'cm',
        min: 20,
        max: 100,
        step: 2,
        defaultValue: 50,
      },
      {
        key: 'boxDepth',
        label: { fr: 'Profondeur de la chambre noire (d’ = OA’)', ar: 'عمق العلبة المظلمة (d’ = OA’)' },
        symbol: "d'",
        unit: 'cm',
        min: 10,
        max: 40,
        step: 1,
        defaultValue: 20,
      },
      {
        key: 'objHeight',
        label: { fr: 'Hauteur de l’objet lumineux (AB)', ar: 'طول الشيء المضيء (AB)' },
        symbol: 'AB',
        unit: 'cm',
        min: 5,
        max: 20,
        step: 1,
        defaultValue: 12,
      },
    ],
    scenarios: [
      {
        id: 'standard-box',
        label: { fr: 'Réglage standard (d = 50 cm, d’ = 20 cm)', ar: 'ضبط قياسي (d = 50 cm و d’ = 20 cm)' },
        description: {
          fr: 'Image renversée et réduite : A’B’ = 12 × (20 / 50) = 4,8 cm.',
          ar: 'صورة مقلوبة ومصغرة: A’B’ = 12 × (20 / 50) = 4,8 cm.',
        },
        params: { objDist: 50, boxDepth: 20, objHeight: 12 },
      },
      {
        id: 'equal-size',
        label: { fr: 'Même taille (d = d’ = 30 cm)', ar: 'نفس الطول (d = d’ = 30 cm)' },
        description: {
          fr: 'Lorsque d = d’, le grandissement vaut γ = −1 et |A’B’| = AB = 12 cm.',
          ar: 'عندما يكون d = d’ فإن التكبير γ = −1 ويكون |A’B’| = AB = 12 cm.',
        },
        params: { objDist: 30, boxDepth: 30, objHeight: 12 },
      },
      {
        id: 'enlarged-image',
        label: { fr: 'Image agrandie (d = 24 cm, d’ = 36 cm)', ar: 'صورة مكبرة (d = 24 cm و d’ = 36 cm)' },
        description: {
          fr: 'En rapprochant l’objet (d < d’), l’image devient plus grande que l’objet (|γ| = 1,5).',
          ar: 'بتقريب الشيء (d < d’) تصبح الصورة أكبر من الشيء (|γ| = 1,5).',
        },
        params: { objDist: 24, boxDepth: 36, objHeight: 10 },
      },
    ],
    compute: (params) => {
      const d = Math.max(20, Math.min(100, params.objDist ?? 50));
      const dPrime = Math.max(10, Math.min(40, params.boxDepth ?? 20));
      const AB = Math.max(5, Math.min(20, params.objHeight ?? 12));

      const imgH = AB * (dPrime / d);
      const gamma = -dPrime / d;

      const curve: { x: number; y: number }[] = [];
      for (let dist = 20; dist <= 100; dist += 2) {
        curve.push({ x: dist, y: Number((AB * (dPrime / dist)).toFixed(2)) });
      }

      const maxGraphY = Math.max(20, Math.ceil(AB * (dPrime / 20) / 5) * 5);

      return {
        outputs: [
          {
            label: { fr: 'Taille de l’image renversée', ar: 'طول الصورة المقلوبة' },
            symbol: "|A'B'|",
            value: imgH.toFixed(2),
            unit: 'cm',
            accent: 'amber',
          },
          {
            label: { fr: 'Grandissement algébrique', ar: 'التكبير الجبري' },
            symbol: 'γ',
            value: gamma.toFixed(2),
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Sens de l’image', ar: 'منحى الصورة' },
            symbol: 'Sens',
            value: 'Renversée',
            unit: '',
            accent: 'rose',
          },
          {
            label: { fr: 'Comparaison à l’objet', ar: 'مقارنة مع الشيء' },
            symbol: 'Taille',
            value: Math.abs(imgH - AB) < 0.25 ? 'Égale' : imgH > AB ? 'Agrandie' : 'Réduite',
            unit: '',
            accent: 'emerald',
          },
        ],
        graph: {
          title: { fr: "Taille de l’image |A'B'| en fonction de la distance d", ar: "طول الصورة |A'B'| بدلالة المسافة d" },
          xLabel: 'd (cm)',
          yLabel: "|A'B'| (cm)",
          xMin: 20,
          xMax: 100,
          yMin: 0,
          yMax: maxGraphY,
          series: [{ label: "|A'B'|(d) = AB·d'/d", color: '#f59e0b', data: curve }],
          markers: [
            {
              x: d,
              y: imgH,
              label: `d=${d} cm → ${imgH.toFixed(1)} cm`,
              color: '#38bdf8',
            },
          ],
        },
        statusNote: {
          fr: `D’après Thalès : |A'B'| = ${AB} × (${dPrime} / ${d}) = ${imgH.toFixed(2)} cm (γ = ${gamma.toFixed(2)}).`,
          ar: `حسب مبرهنة طاليس: |A'B'| = ${AB} × (${dPrime} / ${d}) = ${imgH.toFixed(2)} cm (γ = ${gamma.toFixed(2)}).`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. IRON RUST & CORROSION FACTORS (3AC)
  // ==========================================================================
  {
    id: 'iron-rust-oxidation',
    curriculumId: '3ac-chim-reactions-materiaux-air',
    batch: 4,
    cycle: 'Collège',
    levels: ['3AC'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Oxydation du fer et formation de la rouille',
      ar: 'تأكسد الحديد وتكوّن الصدأ (Fe₂O₃)',
    },
    subtitle: {
      fr: 'Comparaison des 4 milieux (air sec, eau bouillie + huile, air humide, eau salée)',
      ar: 'مقارنة الأوساط الأربعة (هواء جاف، ماء مغلى + زيت، هواء رطب، ماء مالح)',
    },
    hypothesis: {
      fr: 'La formation de la rouille (Fe₂O₃) nécessite la présence simultanée d’eau et de dioxygène (O₂). L’absence d’un seul facteur empêche la corrosion, tandis que le sel l’accélère fortement.',
      ar: 'يتطلب تكوّن الصدأ (Fe₂O₃) وجود الماء وثنائي الأوكسجين (O₂) معاً؛ غياب أحدهما يمنع التأكسد بينما يسرّع الماء المالح هذه الظاهرة.',
    },
    equations: [
      '4 Fe + 3 O₂ → 2 Fe₂O₃  (rouille poreuse)',
      'm(Fe₂O₃) = m(Fe oxydé) × (M(Fe₂O₃) / (2 · M(Fe))) ≈ 1,43 · m(Fe)',
      'Facteurs indispensables : Eau (H₂O) + Dioxygène (O₂)',
    ],
    assumptions: {
      fr: 'Chaque tube contient un clou en fer identique de masse initiale m₀ = 5,00 g à 20 °C. La cinétique est modélisée sur 30 jours par une courbe exponentielle saturante.',
      ar: 'يحتوي كل أنبوب على مسمار حديدي مماثل كتلته الابتدائية m₀ = 5,00 g عند 20 °C، وتُنمذج حركية التآكل على مدى 30 يوماً.',
    },
    params: [
      {
        key: 'environment',
        label: { fr: 'Milieu du tube à essai', ar: 'وسط أنبوب الاختبار' },
        symbol: 'Milieu',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 2,
        type: 'select',
        options: [
          { value: 0, label: { fr: '1. Air sec (CaCl₂)', ar: '1. هواء جاف (CaCl₂)' } },
          { value: 1, label: { fr: '2. Eau bouillie + huile', ar: '2. ماء مغلى + زيت' } },
          { value: 2, label: { fr: '3. Air humide (eau + air)', ar: '3. هواء رطب (ماء + هواء)' } },
          { value: 3, label: { fr: '4. Eau salée + air', ar: '4. ماء مالح + هواء' } },
        ],
      },
      {
        key: 'days',
        label: { fr: 'Durée d’exposition (t)', ar: 'مدة التعرض (t)' },
        symbol: 't',
        unit: 'jours',
        min: 0,
        max: 30,
        step: 1,
        defaultValue: 10,
      },
    ],
    scenarios: [
      {
        id: 'dry-air-control',
        label: { fr: 'Tube 1 : Air sec (0 % rouille)', ar: 'الأنبوب 1: هواء جاف (0% صدأ)' },
        description: {
          fr: 'Le dessiccateur CaCl₂ absorbe l’humidité : même après 25 jours, le clou reste intact.',
          ar: 'يمتص CaCl₂ الرطوبة فيبقى المسمار لامعاً دون أي صدأ حتى بعد 25 يوماً.',
        },
        params: { environment: 0, days: 25 },
      },
      {
        id: 'humid-air',
        label: { fr: 'Tube 3 : Air humide (15 jours)', ar: 'الأنبوب 3: هواء رطب (15 يوماً)' },
        description: {
          fr: 'Eau + dioxygène : une couche poreuse rouge-brun de Fe₂O₃ recouvre progressivement le clou.',
          ar: 'ماء + أوكسجين: تتكون طبقة مسامية بنية محمرة من الصدأ Fe₂O₃ فوق المسمار.',
        },
        params: { environment: 2, days: 15 },
      },
      {
        id: 'saltwater-fast',
        label: { fr: 'Tube 4 : Eau salée (corrosion rapide)', ar: 'الأنبوب 4: ماء مالح (تآكل سريع)' },
        description: {
          fr: 'En milieu marin (eau salée), la corrosion est plus de deux fois plus rapide qu’en eau douce.',
          ar: 'في الوسط المالح يكون التآكل أسرع بأكثر من الضعف مقارنة بالماء العذب.',
        },
        params: { environment: 3, days: 15 },
      },
    ],
    compute: (params) => {
      const envIdx = Math.round(params.environment ?? 2);
      const days = Math.max(0, Math.min(30, params.days ?? 10));
      const env = RUST_ENVIRONMENTS[envIdx] ?? RUST_ENVIRONMENTS[2];

      const m0 = 5.0; // g iron nail
      const rustPct = env.rateK === 0 ? 0 : 100 * (1 - Math.exp(-env.rateK * days));
      const ironOxidized = m0 * (rustPct / 100);
      const rustMass = ironOxidized * (159.69 / (2 * 55.845)); // 4Fe + 3O2 -> 2Fe2O3

      const humidSeries: { x: number; y: number }[] = [];
      const saltSeries: { x: number; y: number }[] = [];
      const zeroSeries: { x: number; y: number }[] = [];
      for (let t = 0; t <= 30; t += 1) {
        humidSeries.push({ x: t, y: Number((100 * (1 - Math.exp(-0.055 * t))).toFixed(1)) });
        saltSeries.push({ x: t, y: Number((100 * (1 - Math.exp(-0.135 * t))).toFixed(1)) });
        zeroSeries.push({ x: t, y: 0 });
      }

      return {
        outputs: [
          {
            label: { fr: 'Taux de rouille du clou', ar: 'نسبة تصدؤ المسمار' },
            symbol: '% Rouille',
            value: rustPct.toFixed(1),
            unit: '%',
            accent: rustPct === 0 ? 'emerald' : rustPct > 60 ? 'rose' : 'amber',
          },
          {
            label: { fr: 'Masse de fer oxydé (Fe)', ar: 'كتلة الحديد المتأكسد (Fe)' },
            symbol: 'm_Fe',
            value: ironOxidized.toFixed(2),
            unit: 'g',
            accent: 'sky',
          },
          {
            label: { fr: 'Masse de rouille formée (Fe₂O₃)', ar: 'كتلة الصدأ المتكون (Fe₂O₃)' },
            symbol: 'm_Fe₂O₃',
            value: rustMass.toFixed(2),
            unit: 'g',
            accent: 'amber',
          },
          {
            label: { fr: 'Facteurs présents', ar: 'العوامل المتوفرة' },
            symbol: 'H₂O/O₂',
            value: env.hasWater && env.hasO2 ? 'H₂O + O₂' : env.hasWater ? 'H₂O seul' : 'O₂ seul',
            unit: '',
            accent: env.hasWater && env.hasO2 ? 'rose' : 'emerald',
          },
        ],
        graph: {
          title: { fr: 'Évolution du taux de rouille en fonction du temps', ar: 'تطور نسبة الصدأ بدلالة الزمن' },
          xLabel: 't (jours)',
          yLabel: 'Rouille (%)',
          xMin: 0,
          xMax: 30,
          yMin: 0,
          yMax: 100,
          series: [
            { label: 'Eau salée + air', color: '#f43f5e', data: saltSeries },
            { label: 'Air humide', color: '#f59e0b', data: humidSeries },
            { label: 'Air sec / Eau bouillie', color: '#10b981', data: zeroSeries, dashed: true },
          ],
          markers: [
            {
              x: days,
              y: rustPct,
              label: `t=${days} j → ${rustPct.toFixed(0)}%`,
              color: rustPct === 0 ? '#10b981' : '#f43f5e',
            },
          ],
        },
        statusNote: {
          fr: env.noteFr,
          ar: env.noteAr,
        },
      };
    },
  },

  // ==========================================================================
  // 5. MOTION & REST RELATIVITY — RÉFÉRENTIEL QUAI / TRAIN (3AC)
  // ==========================================================================
  {
    id: 'motion-relativity-frame',
    curriculumId: '3ac-phys-mouvement-repos',
    batch: 3,
    cycle: 'Collège',
    levels: ['3AC'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Relativité du mouvement et choix du référentiel',
      ar: 'نسبية الحركة واختيار الجسم المرجعي',
    },
    subtitle: {
      fr: 'Un même passager au repos dans le train mais en mouvement par rapport au quai',
      ar: 'نفس المسافر في حالة سكون بالنسبة للقطار وفي حالة حركة بالنسبة للرصيف',
    },
    hypothesis: {
      fr: 'L’état de mouvement ou de repos d’un corps dépend toujours du référentiel choisi : la vitesse du passager par rapport au quai vaut v_quai = v_train + v_marcheur, alors que par rapport au train elle vaut v_marcheur.',
      ar: 'حالة الحركة أو السكون لجسم ما نسبية وتعتمد دائماً على الجسم المرجعي المختار: سرعة المسافر بالنسبة للرصيف هي v_quai = v_train + v_marcheur، وبالنسبة للقطار هي v_marcheur.',
    },
    equations: [
      'x_quai(t) = (v_train + v_marcheur) · t',
      'x_train(t) = v_marcheur · t',
      'v_passager/quai = v_train + v_marcheur',
    ],
    assumptions: {
      fr: 'Mouvement rectiligne uniforme le long de la voie ferrée horizontale. Le marcheur se déplace dans le même sens que le train.',
      ar: 'حركة مستقيمية منتظمة على طول السكة الأفقية، ويتحرك المسافر داخل القطار في نفس منحى حركة القطار.',
    },
    params: [
      {
        key: 'trainSpeed',
        label: { fr: 'Vitesse du train (v_train)', ar: 'سرعة القطار (v_train)' },
        symbol: 'v_T',
        unit: 'm/s',
        min: 0,
        max: 30,
        step: 1,
        defaultValue: 15,
      },
      {
        key: 'frame',
        label: { fr: 'Référentiel d’observation', ar: 'الجسم المرجعي (المرجع)' },
        symbol: 'Réf',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Référentiel Quai (Terre)', ar: 'مرجع الرصيف (الأرض)' } },
          { value: 1, label: { fr: 'Référentiel Train (Wagon)', ar: 'مرجع القطار (العربة)' } },
        ],
      },
      {
        key: 'walkerSpeed',
        label: { fr: 'Vitesse du passager dans le train', ar: 'سرعة المسافر داخل القطار' },
        symbol: 'v_M',
        unit: 'm/s',
        min: 0,
        max: 3,
        step: 0.5,
        defaultValue: 0,
      },
    ],
    scenarios: [
      {
        id: 'seated-from-platform',
        label: { fr: 'Passager assis vu du Quai', ar: 'مسافر جالس من مرجع الرصيف' },
        description: {
          fr: 'Vu du quai, le passager assis se déplace à 15 m/s (54 km/h) : il est en mouvement.',
          ar: 'بالنسبة للرصيف، يتحرك المسافر الجالس بسرعة 15 m/s (54 km/h): هو في حالة حركة.',
        },
        params: { trainSpeed: 15, frame: 0, walkerSpeed: 0 },
      },
      {
        id: 'seated-from-train',
        label: { fr: 'Passager assis vu du Train', ar: 'مسافر جالس من مرجع القطار' },
        description: {
          fr: 'Dans le référentiel Train, sa vitesse est nulle (0 m/s) : il est au repos !',
          ar: 'في مرجع القطار تكون سرعته منعدمة (0 m/s): هو في حالة سكون!',
        },
        params: { trainSpeed: 15, frame: 1, walkerSpeed: 0 },
      },
      {
        id: 'walking-passenger',
        label: { fr: 'Passager qui marche (+2 m/s)', ar: 'مسافر يمشي داخل القطار (+2 m/s)' },
        description: {
          fr: 'Sa vitesse vaut 2 m/s dans le train mais 15 + 2 = 17 m/s par rapport au quai.',
          ar: 'سرعته 2 m/s بالنسبة للقطار لكنها 15 + 2 = 17 m/s بالنسبة للرصيف.',
        },
        params: { trainSpeed: 15, frame: 0, walkerSpeed: 2 },
      },
    ],
    compute: (params) => {
      const vTrain = Math.max(0, Math.min(30, params.trainSpeed ?? 15));
      const frameIdx = Math.round(params.frame ?? 0);
      const vWalker = Math.max(0, Math.min(3, params.walkerSpeed ?? 0));

      const vPassQuai = vTrain + vWalker;
      const vPassTrain = vWalker;
      const vPassSelected = frameIdx === 0 ? vPassQuai : vPassTrain;
      const vTrainSelected = frameIdx === 0 ? vTrain : 0;
      const isAtRest = Math.abs(vPassSelected) < 0.01;

      const quaiSeries: { x: number; y: number }[] = [];
      const trainSeries: { x: number; y: number }[] = [];
      for (let t = 0; t <= 10; t += 1) {
        quaiSeries.push({ x: t, y: Number((vPassQuai * t).toFixed(1)) });
        trainSeries.push({ x: t, y: Number((vPassTrain * t).toFixed(1)) });
      }

      const maxY = Math.max(40, Math.ceil((vPassQuai * 10) / 20) * 20);

      return {
        outputs: [
          {
            label: {
              fr: frameIdx === 0 ? 'Vitesse passager / Quai' : 'Vitesse passager / Train',
              ar: frameIdx === 0 ? 'سرعة المسافر / الرصيف' : 'سرعة المسافر / القطار',
            },
            symbol: 'v_P',
            value: vPassSelected.toFixed(1),
            unit: 'm/s',
            accent: isAtRest ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'État du passager', ar: 'حالة المسافر' },
            symbol: 'État',
            value: isAtRest ? 'Au repos' : 'En mouvement',
            unit: '',
            accent: isAtRest ? 'emerald' : 'amber',
          },
          {
            label: {
              fr: frameIdx === 0 ? 'Vitesse du train / Quai' : 'Vitesse du train / Train',
              ar: frameIdx === 0 ? 'سرعة القطار / الرصيف' : 'سرعة القطار / القطار',
            },
            symbol: 'v_T',
            value: vTrainSelected.toFixed(1),
            unit: 'm/s',
            accent: 'sky',
          },
          {
            label: { fr: 'Vitesse passager en km/h', ar: 'سرعة المسافر بـ km/h' },
            symbol: 'v_km/h',
            value: (vPassSelected * 3.6).toFixed(1),
            unit: 'km/h',
            accent: 'amber',
          },
        ],
        graph: {
          title: { fr: 'Position x(t) du passager dans les deux référentiels', ar: 'موضع المسافر x(t) في المرجعين' },
          xLabel: 't (s)',
          yLabel: 'x (m)',
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: maxY,
          series: [
            { label: 'x(t) / Quai', color: '#38bdf8', data: quaiSeries },
            { label: 'x(t) / Train', color: '#10b981', data: trainSeries, dashed: frameIdx === 0 },
          ],
          markers: [
            {
              x: 5,
              y: vPassSelected * 5,
              label: `t=5 s → ${(vPassSelected * 5).toFixed(0)} m`,
              color: frameIdx === 0 ? '#38bdf8' : '#10b981',
            },
          ],
        },
        statusNote: {
          fr:
            frameIdx === 0
              ? `Référentiel Quai : le passager avance à ${vPassQuai.toFixed(1)} m/s (${isAtRest ? 'au repos' : 'en mouvement rectiligne'}).`
              : `Référentiel Train : le quai recule à −${vTrain.toFixed(1)} m/s et le passager est ${isAtRest ? 'au repos (0 m/s)' : `en mouvement à ${vPassTrain.toFixed(1)} m/s`}.`,
          ar:
            frameIdx === 0
              ? `مرجع الرصيف: يتحرك المسافر بسرعة ${vPassQuai.toFixed(1)} m/s (${isAtRest ? 'في حالة سكون' : 'في حركة مستقيمية'}).`
              : `مرجع القطار: يتراجع الرصيف بسرعة −${vTrain.toFixed(1)} m/s والمسافر ${isAtRest ? 'في حالة سكون (0 m/s)' : `يتحرك بسرعة ${vPassTrain.toFixed(1)} m/s`}.`,
        },
      };
    },
  },
];
