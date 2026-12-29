import { LabDefinition } from '../types/lab';

const EYE_TYPES: Record<
  number,
  { nameFr: string; nameAr: string; vergence: number }
> = {
  0: { nameFr: 'Œil normal (emmétrope)', nameAr: 'عين سليمة', vergence: 1000 / 17 }, // 58.8235 δ -> f = 17.0 mm
  1: { nameFr: 'Œil myope', nameAr: 'عين حسيرة (قصر البصر)', vergence: 1000 / 17 + 7.0 }, // 65.8235 δ -> f ≈ 15.19 mm
  2: { nameFr: 'Œil hypermétrope', nameAr: 'عين طمساء (طول البصر)', vergence: 1000 / 17 - 6.0 }, // 52.8235 δ -> f ≈ 18.93 mm
};

const EYE_CORRECTIONS: Record<
  number,
  { nameFr: string; nameAr: string; vergence: number }
> = {
  0: { nameFr: 'Sans lunettes', nameAr: 'بدون نظارات', vergence: 0 },
  1: { nameFr: 'Lentille divergente (−7 δ)', nameAr: 'عدسة مفرقة (−7 δ)', vergence: -7.0 },
  2: { nameFr: 'Lentille convergente (+6 δ)', nameAr: 'عدسة مجمعة (+6 δ)', vergence: 6.0 },
};

const ACID_METALS: Record<
  number,
  {
    nameFr: string;
    nameAr: string;
    symbol: string;
    rateFactor: number;
    maxVolBase: number;
    equation: string;
    ionColorFr: string;
    ionColorAr: string;
  }
> = {
  0: {
    nameFr: 'Fer (Fe)',
    nameAr: 'حديد (Fe)',
    symbol: 'Fe',
    rateFactor: 0.055,
    maxVolBase: 36,
    equation: 'Fe + 2H⁺ → Fe²⁺ + H₂↑',
    ionColorFr: 'Vert pâle (Fe²⁺)',
    ionColorAr: 'أخضر فاتح (Fe²⁺)',
  },
  1: {
    nameFr: 'Zinc (Zn)',
    nameAr: 'زنك (Zn)',
    symbol: 'Zn',
    rateFactor: 0.085,
    maxVolBase: 44,
    equation: 'Zn + 2H⁺ → Zn²⁺ + H₂↑',
    ionColorFr: 'Incolore (Zn²⁺)',
    ionColorAr: 'عديم اللون (Zn²⁺)',
  },
  2: {
    nameFr: 'Aluminium (Al)',
    nameAr: 'ألمنيوم (Al)',
    symbol: 'Al',
    rateFactor: 0.125,
    maxVolBase: 54,
    equation: '2Al + 6H⁺ → 2Al³⁺ + 3H₂↑',
    ionColorFr: 'Incolore (Al³⁺)',
    ionColorAr: 'عديم اللون (Al³⁺)',
  },
  3: {
    nameFr: 'Cuivre (Cu)',
    nameAr: 'نحاس (Cu)',
    symbol: 'Cu',
    rateFactor: 0,
    maxVolBase: 0,
    equation: 'Cu + H⁺ → Aucune réaction',
    ionColorFr: 'Inchangée (incolore)',
    ionColorAr: 'دون تغيير (عديم اللون)',
  },
};

export const WAVE4_COLLEGE_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. VOLUME BY WATER DISPLACEMENT (1AC)
  // ==========================================================================
  {
    id: 'volume-displacement',
    curriculumId: '1ac-phys-volume',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Volume d’un solide par déplacement d’eau',
      ar: 'قياس حجم جسم صلب بطريقة إزاحة الماء',
    },
    subtitle: {
      fr: 'Éprouvette graduée, lecture du ménisque et méthode V = V₂ − V₁',
      ar: 'المخبار المدرج، قراءة الهلالة وطريقة V = V₂ − V₁',
    },
    hypothesis: {
      fr: 'Lorsqu’on immerge totalement un solide insoluble dans une éprouvette graduée contenant un volume d’eau V₁, le niveau monte à V₂ et le volume du solide vaut exactement V = V₂ − V₁.',
      ar: 'عند غمر جسم صلب غير قابل للذوبان كلياً في مخبار مدرج يحتوي على حجم ماء V₁، يرتفع مستوى الماء إلى V₂ ويساوي حجم الجسم الصلب بالضبط V = V₂ − V₁.',
    },
    equations: [
      'V_solide = V₂ − V₁',
      'V₂ = V₁ + V_solide',
      '1 mL = 1 cm³ = 10⁻⁶ m³',
    ],
    assumptions: {
      fr: 'Le solide est totalement immergé, n’absorbe pas l’eau, ne réagit pas avec elle et aucune bulle d’air n’est piégée. La lecture s’effectue horizontalement au bas du ménisque.',
      ar: 'الجسم الصلب مغمور كلياً ولا يمتص الماء ولا يتفاعل معه دون فقاعات هواء عالقة، وتتم القراءة أفقياً عند أسفل الهلالة.',
    },
    params: [
      {
        key: 'v1',
        label: { fr: 'Volume initial d’eau (V₁)', ar: 'حجم الماء الابتدائي (V₁)' },
        symbol: 'V₁',
        unit: 'mL',
        min: 20,
        max: 60,
        step: 1,
        defaultValue: 40,
      },
      {
        key: 'solidVolume',
        label: { fr: 'Volume du solide (V_solide)', ar: 'حجم الجسم الصلب (V_solide)' },
        symbol: 'V_s',
        unit: 'mL',
        min: 5,
        max: 35,
        step: 1,
        defaultValue: 18,
      },
      {
        key: 'immersed',
        label: { fr: 'Position du solide', ar: 'وضعية الجسم الصلب' },
        symbol: 'État',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Hors de l’eau', ar: 'خارج الماء' } },
          { value: 1, label: { fr: 'Immergé', ar: 'مغمور في الماء' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'before-immersion',
        label: { fr: 'Avant immersion (V₁ = 40 mL)', ar: 'قبل الغمر (V₁ = 40 mL)' },
        description: {
          fr: 'Relever le niveau initial V₁ au bas du ménisque avant de descendre la pierre.',
          ar: 'قراءة المستوى الابتدائي V₁ عند أسفل الهلالة قبل إنزال الحجر.',
        },
        params: { v1: 40, solidVolume: 18, immersed: 0 },
      },
      {
        id: 'immersed-stone',
        label: { fr: 'Pierre immergée (V = 18 cm³)', ar: 'حجر مغمور (V = 18 cm³)' },
        description: {
          fr: 'V₁ = 40 mL et V₂ = 58 mL, donc V_solide = 58 − 40 = 18 cm³.',
          ar: 'V₁ = 40 mL و V₂ = 58 mL، إذن V_solide = 58 − 40 = 18 cm³.',
        },
        params: { v1: 40, solidVolume: 18, immersed: 1 },
      },
      {
        id: 'different-v1',
        label: { fr: 'Autre volume initial (V₁ = 55 mL)', ar: 'حجم ابتدائي آخر (V₁ = 55 mL)' },
        description: {
          fr: 'Changer V₁ change V₂ mais la différence V₂ − V₁ reste invariante (18 cm³).',
          ar: 'تغيير V₁ يغير V₂ لكن الفرق V₂ − V₁ يبقى ثابتاً (18 cm³).',
        },
        params: { v1: 55, solidVolume: 18, immersed: 1 },
      },
    ],
    compute: (params) => {
      const v1 = Math.max(20, Math.min(60, params.v1 ?? 40));
      const vSolid = Math.max(5, Math.min(35, params.solidVolume ?? 18));
      const immersed = Math.round(params.immersed ?? 1) === 1;

      const v2 = immersed ? v1 + vSolid : v1;
      const displaced = v2 - v1;

      const seriesData: { x: number; y: number }[] = [];
      for (let vs = 0; vs <= 35; vs += 1) {
        seriesData.push({ x: vs, y: v1 + vs });
      }
      const baseData = [
        { x: 0, y: v1 },
        { x: 35, y: v1 },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Volume final lu (ménisque)', ar: 'الحجم النهائي المقروء (الهلالة)' },
            symbol: 'V₂',
            value: v2.toFixed(1),
            unit: 'mL',
            accent: 'sky',
          },
          {
            label: { fr: 'Volume déplacé (V₂ − V₁)', ar: 'الحجم المزاح (V₂ − V₁)' },
            symbol: 'ΔV',
            value: displaced.toFixed(1),
            unit: 'mL (cm³)',
            accent: immersed ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Volume en unité SI', ar: 'الحجم بالوحدة العالمية' },
            symbol: 'V_SI',
            value: (displaced * 1e-6).toExponential(2),
            unit: 'm³',
            accent: 'amber',
          },
          {
            label: { fr: 'Lecture du ménisque', ar: 'قراءة الهلالة' },
            symbol: 'Œil',
            value: immersed ? `Bas à ${v2.toFixed(0)} mL` : `Bas à ${v1.toFixed(0)} mL`,
            unit: 'Horizontal',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Niveau final V₂ en fonction du volume du solide V_s',
            ar: 'المستوى النهائي V₂ بدلالة حجم الجسم الصلب V_s',
          },
          xLabel: 'V_solide (mL)',
          yLabel: 'V₂ (mL)',
          xMin: 0,
          xMax: 35,
          yMin: 0,
          yMax: 100,
          series: [
            { label: 'V₂ = V₁ + V_s', color: '#38bdf8', data: seriesData },
            { label: `V₁ = ${v1.toFixed(0)} mL`, color: '#94a3b8', data: baseData, dashed: true },
          ],
          markers: [
            {
              x: immersed ? vSolid : 0,
              y: v2,
              label: immersed ? `V₂ = ${v2.toFixed(0)} mL` : `V₁ = ${v1.toFixed(0)} mL`,
              color: immersed ? '#34d399' : '#fbbf24',
            },
          ],
        },
        statusNote: immersed
          ? {
              fr: `Solide immergé : le niveau passe de ${v1} mL à ${v2} mL ⇒ V_solide = ${displaced} cm³.`,
              ar: `الجسم مغمور: يرتفع المستوى من ${v1} mL إلى ${v2} mL إذن V_solide = ${displaced} cm³.`,
            }
          : {
              fr: `Solide hors de l’eau : le niveau reste à V₁ = ${v1} mL. Immerge le solide pour mesurer son volume.`,
              ar: `الجسم خارج الماء: يبقى المستوى عند V₁ = ${v1} mL. اغمر الجسم لقياس حجمه.`,
            },
      };
    },
  },

  // ==========================================================================
  // 2. DC AMMETER & CURRENT DIRECTION (1AC)
  // ==========================================================================
  {
    id: 'dc-ammeter-current',
    curriculumId: '1ac-phys-courant-electrique-continu',
    batch: 1,
    cycle: 'Collège',
    levels: ['1AC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Courant électrique continu et ampèremètre',
      ar: 'التيار الكهربائي المستمر والأمبيرمتر',
    },
    subtitle: {
      fr: 'Sens conventionnel (+ → −), sens des électrons (− → +) et mesure de I',
      ar: 'المنحى الاصطلاحي (+ ← −)، منحى الإلكترونات (− ← +) وقياس الشدة I',
    },
    hypothesis: {
      fr: 'Dans un circuit fermé en courant continu, le courant conventionnel circule de la borne (+) vers la borne (−) à l’extérieur du générateur, en sens opposé aux électrons, et son intensité vaut I = U / R.',
      ar: 'في دارة كهربائية مغلقة للتيار المستمر، يمر التيار الاصطلاحي من القطب (+) نحو القطب (−) خارج المولد، عكس منحى الإلكترونات، وتساوي شدته I = U / R.',
    },
    equations: [
      'I = U / R   (en Ampères, A)',
      '1 A = 1000 mA',
      'I = (C · n) / N   (ampèremètre à aiguille)',
    ],
    assumptions: {
      fr: 'Résistance interne du générateur et résistance des fils de connexion négligées ; ampèremètre idéal branché en série.',
      ar: 'إهمال المقاومة الداخلية للمولد ومقاومة أسلاك التوصيل؛ الأمبيرمتر مركب على التوالي.',
    },
    params: [
      {
        key: 'voltage',
        label: { fr: 'Tension du générateur (U)', ar: 'توتر المولد (U)' },
        symbol: 'U',
        unit: 'V',
        min: 1.5,
        max: 12,
        step: 0.5,
        defaultValue: 6,
      },
      {
        key: 'resistance',
        label: { fr: 'Résistance du circuit (R)', ar: 'مقاومة الدارة (R)' },
        symbol: 'R',
        unit: 'Ω',
        min: 10,
        max: 200,
        step: 5,
        defaultValue: 50,
      },
      {
        key: 'polarity',
        label: { fr: 'Polarité du générateur', ar: 'قطبية المولد' },
        symbol: 'Pol',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Direct (+ à gauche)', ar: 'مباشر (+ يساراً)' } },
          { value: 1, label: { fr: 'Inversé (+ à droite)', ar: 'معكوس (+ يميناً)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'nominal-6v',
        label: { fr: 'Circuit nominal (6 V, 50 Ω)', ar: 'دارة قياسية (6 V و 50 Ω)' },
        description: {
          fr: 'I = 6 / 50 = 0,12 A (120 mA), sens conventionnel horaire.',
          ar: 'I = 6 / 50 = 0,12 A (120 mA) في المنحى المباشر.',
        },
        params: { voltage: 6, resistance: 50, polarity: 0 },
      },
      {
        id: 'reversed-polarity',
        label: { fr: 'Polarité inversée', ar: 'عكس قطبية المولد' },
        description: {
          fr: 'Inverser les bornes inverse simultanément le sens de I et celui des électrons e⁻.',
          ar: 'عكس مربطي المولد يعكس منحى التيار I ومنحى الإلكترونات e⁻.',
        },
        params: { voltage: 6, resistance: 50, polarity: 1 },
      },
      {
        id: 'high-current',
        label: { fr: 'Forte intensité (12 V, 20 Ω)', ar: 'شدة تيار قوية (12 V و 20 Ω)' },
        description: {
          fr: 'I = 0,60 A (600 mA) : déviation importante de l’aiguille et lampe très brillante.',
          ar: 'I = 0,60 A (600 mA): انحراف كبير للإبرة وإضاءة قوية للمصباح.',
        },
        params: { voltage: 12, resistance: 20, polarity: 0 },
      },
    ],
    compute: (params) => {
      const U = Math.max(1.5, Math.min(12, params.voltage ?? 6));
      const R = Math.max(10, Math.min(200, params.resistance ?? 50));
      const reversed = Math.round(params.polarity ?? 0) === 1;

      const I_A = U / R;
      const I_mA = I_A * 1000;
      const calibreA = I_A <= 0.2 ? 0.2 : I_A <= 0.5 ? 0.5 : 1.5;
      const divisions = Math.min(100, (I_A / calibreA) * 100);

      const yMax = Math.max(0.25, Number(((12 / R) * 1.15).toFixed(2)));
      const seriesData: { x: number; y: number }[] = [];
      for (let u = 0; u <= 12; u += 0.5) {
        seriesData.push({ x: u, y: u / R });
      }

      return {
        outputs: [
          {
            label: { fr: 'Intensité du courant', ar: 'شدة التيار الكهربائي' },
            symbol: 'I',
            value: I_A.toFixed(3),
            unit: 'A',
            accent: 'sky',
          },
          {
            label: { fr: 'Intensité en milliampères', ar: 'الشدة بالميلي أمبير' },
            symbol: 'I',
            value: I_mA.toFixed(1),
            unit: 'mA',
            accent: 'emerald',
          },
          {
            label: { fr: 'Déviation aiguille (N = 100)', ar: 'انحراف الإبرة (N = 100)' },
            symbol: 'n',
            value: `${divisions.toFixed(1)} div`,
            unit: `(Cal. ${calibreA} A)`,
            accent: 'amber',
          },
          {
            label: { fr: 'Sens I vs Électrons e⁻', ar: 'منحى I مقابل الإلكترونات e⁻' },
            symbol: 'Sens',
            value: reversed ? 'I : Antihoraire | e⁻ : Horaire' : 'I : Horaire | e⁻ : Antihoraire',
            unit: reversed ? 'Inversé' : 'Direct',
            accent: reversed ? 'rose' : 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Intensité I en fonction de la tension U (à R constante)',
            ar: 'شدة التيار I بدلالة التوتر U (عند مقاومة R ثابتة)',
          },
          xLabel: 'U (V)',
          yLabel: 'I (A)',
          xMin: 0,
          xMax: 12,
          yMin: 0,
          yMax,
          series: [{ label: `I(U) = U / ${R} Ω`, color: '#38bdf8', data: seriesData }],
          markers: [
            {
              x: U,
              y: I_A,
              label: `(${U.toFixed(1)} V ; ${I_mA.toFixed(0)} mA)`,
              color: '#34d399',
            },
          ],
        },
        statusNote: reversed
          ? {
              fr: `Polarité inversée : le sens conventionnel I (+ → −) et le flux d’électrons e⁻ (− → +) s’inversent.`,
              ar: `القطبية معكوسة: ينعكس المنحى الاصطلاحي I (+ ← −) ومنحى الإلكترونات e⁻ (− ← +).`,
            }
          : {
              fr: `Polarité directe : I = ${I_mA.toFixed(1)} mA circule de + vers −, tandis que les électrons circulent de − vers +.`,
              ar: `القطبية مباشرة: يمر التيار I = ${I_mA.toFixed(1)} mA من + نحو − بينما تتحرك الإلكترونات من − نحو +.`,
            },
      };
    },
  },

  // ==========================================================================
  // 3. EYE OPTICS & CORRECTION (2AC)
  // ==========================================================================
  {
    id: 'eye-optics-loupe',
    curriculumId: '2ac-phys-instruments-optiques',
    batch: 2,
    cycle: 'Collège',
    levels: ['2AC'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Optique de l’œil et verres correcteurs',
      ar: 'بصريات العين وتصحيح عيوب الإبصار',
    },
    subtitle: {
      fr: 'Modèle de l’œil réduit (rétine à 17 mm), myopie et hypermétropie',
      ar: 'نموذج العين المختزلة (الشبكية عند 17 mm)، قصر البصر وطول البصر',
    },
    hypothesis: {
      fr: 'Pour voir net un objet lointain, les rayons lumineux doivent converger exactement sur la rétine (à 17 mm du cristallin). Une lentille divergente corrige la myopie et une lentille convergente corrige l’hypermétropie.',
      ar: 'لرؤية جسم بعيد بوضوح، يجب أن تتجمع الأشعة الضوئية بدقة على الشبكية (على مسافة 17 mm من البلورية). تصحح العدسة المفرقة قصر البصر وتصحح العدسة المجمعة طول البصر.',
    },
    equations: [
      'C_tot = C_œil + C_verre   (en dioptries, δ)',
      "f'_tot = 1 / C_tot",
      "Vision nette ⇔ f'_tot = d_rétine = 17,0 mm",
    ],
    assumptions: {
      fr: 'Œil réduit au repos observant un objet à l’infini (rayons incidents parallèles à l’axe optique) dans les conditions de Gauss.',
      ar: 'العين المختزلة في حالة راحة تنظر إلى جسم في اللانهاية (أشعة واردة متوازية مع المحور البصري) في شروط غوص.',
    },
    params: [
      {
        key: 'eyeType',
        label: { fr: 'Type d’œil', ar: 'نوع العين' },
        symbol: 'Œil',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Œil normal', ar: 'عين سليمة' } },
          { value: 1, label: { fr: 'Myope', ar: 'عين حسيرة (قصر البصر)' } },
          { value: 2, label: { fr: 'Hypermétrope', ar: 'عين طمساء (طول البصر)' } },
        ],
      },
      {
        key: 'correction',
        label: { fr: 'Verre correcteur', ar: 'العدسة المصححة' },
        symbol: 'Verre',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Sans lunettes', ar: 'بدون نظارات' } },
          { value: 1, label: { fr: 'Lentille divergente', ar: 'عدسة مفرقة' } },
          { value: 2, label: { fr: 'Lentille convergente', ar: 'عدسة مجمعة' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'normal-eye',
        label: { fr: 'Œil normal sans lunettes', ar: 'عين سليمة بدون نظارات' },
        description: {
          fr: 'Les rayons convergent exactement sur la rétine à 17,0 mm (netteté 100 %).',
          ar: 'تتجمع الأشعة بدقة على الشبكية عند 17,0 mm (وضوح 100%).',
        },
        params: { eyeType: 0, correction: 0 },
      },
      {
        id: 'myope-uncorrected',
        label: { fr: 'Myopie non corrigée', ar: 'قصر البصر بدون تصحيح' },
        description: {
          fr: 'Œil trop convergent : l’image se forme devant la rétine (≈ 15,2 mm).',
          ar: 'عين مجمعة أكثر من اللازم: تتكون الصورة أمام الشبكية (≈ 15,2 mm).',
        },
        params: { eyeType: 1, correction: 0 },
      },
      {
        id: 'myope-corrected',
        label: { fr: 'Myopie corrigée (divergente)', ar: 'تصحيح قصر البصر (عدسة مفرقة)' },
        description: {
          fr: 'La lentille divergente recule le foyer exactement sur la rétine à 17,0 mm.',
          ar: 'تُرجع العدسة المفرقة البؤرة بالضبط فوق الشبكية عند 17,0 mm.',
        },
        params: { eyeType: 1, correction: 1 },
      },
      {
        id: 'hypermetrope-corrected',
        label: { fr: 'Hypermétropie corrigée (convergente)', ar: 'تصحيح طول البصر (عدسة مجمعة)' },
        description: {
          fr: 'La lentille convergente ramène le foyer de 18,9 mm à 17,0 mm sur la rétine.',
          ar: 'تُقرب العدسة المجمعة البؤرة من 18,9 mm إلى 17,0 mm على الشبكية.',
        },
        params: { eyeType: 2, correction: 2 },
      },
    ],
    compute: (params) => {
      const eyeIdx = Math.round(params.eyeType ?? 0);
      const corrIdx = Math.round(params.correction ?? 0);
      const eye = EYE_TYPES[eyeIdx] ?? EYE_TYPES[0];
      const corr = EYE_CORRECTIONS[corrIdx] ?? EYE_CORRECTIONS[0];

      const retinaMm = 17.0;
      const cTot = eye.vergence + corr.vergence;
      const fConvMm = 1000 / cTot;
      const deltaMm = fConvMm - retinaMm;
      const sharpness = Math.round(100 * Math.exp(-(deltaMm * deltaMm) / 2.2));

      const posLabelFr =
        Math.abs(deltaMm) < 0.25
          ? 'Sur la rétine (net)'
          : deltaMm < 0
            ? 'Devant la rétine (flou)'
            : 'Derrière la rétine (flou)';
      const posLabelAr =
        Math.abs(deltaMm) < 0.25
          ? 'على الشبكية (واضحة)'
          : deltaMm < 0
            ? 'أمام الشبكية (ضبابية)'
            : 'خلف الشبكية (ضبابية)';

      // Ray convergence graph along optical axis x in [0, 22] mm
      const upperRay: { x: number; y: number }[] = [];
      const lowerRay: { x: number; y: number }[] = [];
      const y0 = 4.0;
      for (let x = 0; x <= 22; x += 1) {
        const y = y0 * (1 - x / fConvMm);
        upperRay.push({ x, y: Math.max(-5, Math.min(5, y)) });
        lowerRay.push({ x, y: Math.max(-5, Math.min(5, -y)) });
      }
      const retinaLine = [
        { x: retinaMm, y: -4.8 },
        { x: retinaMm, y: 4.8 },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Point de convergence F’', ar: 'نقطة التجمع F’' },
            symbol: "f'",
            value: fConvMm.toFixed(2),
            unit: 'mm',
            accent: Math.abs(deltaMm) < 0.25 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Position de la rétine', ar: 'موضع الشبكية' },
            symbol: 'd_R',
            value: retinaMm.toFixed(1),
            unit: 'mm',
            accent: 'sky',
          },
          {
            label: { fr: 'Score de netteté', ar: 'درجة الوضوح' },
            symbol: 'Netteté',
            value: `${sharpness}`,
            unit: '%',
            accent: sharpness >= 95 ? 'emerald' : sharpness >= 40 ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Diagnostic optique', ar: 'التشخيص البصري' },
            symbol: 'Image',
            value: posLabelFr,
            unit: `${cTot.toFixed(1)} δ`,
            accent: Math.abs(deltaMm) < 0.25 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Convergence des rayons le long de l’axe optique',
            ar: 'تجمع الأشعة الضوئية على طول المحور البصري',
          },
          xLabel: 'Axe optique x (mm)',
          yLabel: 'Hauteur y (mm)',
          xMin: 0,
          xMax: 22,
          yMin: -5,
          yMax: 5,
          series: [
            { label: 'Rayon supérieur', color: '#fbbf24', data: upperRay },
            { label: 'Rayon inférieur', color: '#f59e0b', data: lowerRay },
            { label: 'Rétine (17 mm)', color: '#34d399', data: retinaLine, dashed: true },
          ],
          markers: [
            {
              x: Math.min(22, Math.max(0, fConvMm)),
              y: 0,
              label: `F’ = ${fConvMm.toFixed(1)} mm`,
              color: Math.abs(deltaMm) < 0.25 ? '#34d399' : '#f43f5e',
            },
          ],
        },
        statusNote: {
          fr: `${eye.nameFr} + ${corr.nameFr} → ${posLabelFr} (netteté ${sharpness} %).`,
          ar: `${eye.nameAr} + ${corr.nameAr} ← ${posLabelAr} (وضوح ${sharpness}%).`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. HOME ELECTRICAL PANEL & SAFETY (2AC)
  // ==========================================================================
  {
    id: 'home-electrical-panel',
    curriculumId: '2ac-phys-installation-electrique-domestique',
    batch: 1,
    cycle: 'Collège',
    levels: ['2AC'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Installation électrique domestique (220 V)',
      ar: 'التركيب الكهربائي المنزلي (220 V)',
    },
    subtitle: {
      fr: 'Fils Phase/Neutre/Terre, surcharge P = U·I et disjoncteur différentiel',
      ar: 'أسلاك الطور والمحايد والأرضي، زيادة الحمولة P = U·I والفاصل التفاضلي',
    },
    hypothesis: {
      fr: 'Dans une installation domestique marocaine (U = 220 V, 50 Hz), l’intensité totale vaut I = P / U. Le disjoncteur coupe automatiquement le courant en cas de surcharge (I > I_max) ou de fuite à la terre.',
      ar: 'في التركيب الكهربائي المنزلي المغربي (U = 220 V, 50 Hz)، تساوي الشدة الكلية I = P / U. يقطع الفاصل التيار تلقائياً عند زيادة الحمولة (I > I_max) أو عند حدوث تسرب نحو الأرض.',
    },
    equations: [
      'P = U · I   ⇒   I = P / 220',
      'U_eff = 220 V  (f = 50 Hz)',
      'Coupure sécurité si  I > I_max  ou  défaut de terre',
    ],
    assumptions: {
      fr: 'Appareils domestiques branchés en dérivation sous tension efficace constante U = 220 V (facteur de puissance unitaire).',
      ar: 'الأجهزة المنزلية مركبة على التوازي تحت توتر فعال ثابت U = 220 V.',
    },
    params: [
      {
        key: 'powerLoad',
        label: { fr: 'Puissance totale appelée (P)', ar: 'القدرة الكهربائية المستهلكة (P)' },
        symbol: 'P',
        unit: 'W',
        min: 500,
        max: 5500,
        step: 100,
        defaultValue: 2200,
      },
      {
        key: 'breakerMax',
        label: { fr: 'Calibre du disjoncteur (I_max)', ar: 'عيار الفاصل الكهربائي (I_max)' },
        symbol: 'I_max',
        unit: 'A',
        min: 10,
        max: 25,
        step: 1,
        defaultValue: 16,
      },
      {
        key: 'earthFault',
        label: { fr: 'Défaut d’isolement (Terre)', ar: 'عطل العزل (السلك الأرضي)' },
        symbol: 'Terre',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Normal (aucune fuite)', ar: 'عادي (بدون تسرب)' } },
          { value: 1, label: { fr: 'Fuite à la terre', ar: 'تسرب نحو الأرض' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'normal-load',
        label: { fr: 'Charge normale (2200 W / 16 A)', ar: 'حمولة عادية (2200 W / 16 A)' },
        description: {
          fr: 'I = 10,0 A ≤ 16 A : le disjoncteur reste armé (ON).',
          ar: 'I = 10,0 A ≤ 16 A: يبقى الفاصل شغالاً (ON).',
        },
        params: { powerLoad: 2200, breakerMax: 16, earthFault: 0 },
      },
      {
        id: 'overload-trip',
        label: { fr: 'Surcharge (4400 W / 16 A)', ar: 'زيادة الحمولة (4400 W / 16 A)' },
        description: {
          fr: 'I = 20,0 A > 16 A : déclenchement thermique immédiat du disjoncteur.',
          ar: 'I = 20,0 A > 16 A: انقطاع فوري للفاصل حماية للأسلاك.',
        },
        params: { powerLoad: 4400, breakerMax: 16, earthFault: 0 },
      },
      {
        id: 'earth-leakage',
        label: { fr: 'Fuite à la terre (Différentiel)', ar: 'تسرب أرضي (الفاصل التفاضلي)' },
        description: {
          fr: 'Même à faible puissance, le fil de terre + différentiel coupent instantanément le secteur.',
          ar: 'حتى عند قدرة ضعيفة، يقطع الفاصل التفاضلي التيار فوراً لحماية الأشخاص.',
        },
        params: { powerLoad: 1500, breakerMax: 16, earthFault: 1 },
      },
    ],
    compute: (params) => {
      const P = Math.max(500, Math.min(5500, params.powerLoad ?? 2200));
      const Imax = Math.max(10, Math.min(25, params.breakerMax ?? 16));
      const earthFault = Math.round(params.earthFault ?? 0) === 1;

      const I = P / 220;
      const overload = I > Imax;
      const tripped = overload || earthFault;
      const loadPct = (I / Imax) * 100;
      const pMax = Imax * 220;

      const seriesData: { x: number; y: number }[] = [];
      for (let p = 0; p <= 5500; p += 250) {
        seriesData.push({ x: p, y: p / 220 });
      }
      const limitData = [
        { x: 0, y: Imax },
        { x: 5500, y: Imax },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Intensité totale (I = P / 220)', ar: 'الشدة الكلية (I = P / 220)' },
            symbol: 'I',
            value: I.toFixed(2),
            unit: 'A',
            accent: overload ? 'rose' : 'sky',
          },
          {
            label: { fr: 'État du disjoncteur', ar: 'حالة الفاصل الكهربائي' },
            symbol: 'État',
            value: tripped ? 'DISJONCTÉ (OFF)' : 'ARMÉ (ON)',
            unit: earthFault ? 'Défaut Terre' : overload ? 'Surcharge' : 'OK',
            accent: tripped ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Puissance maximale autorisée', ar: 'القدرة القصوى المسموح بها' },
            symbol: 'P_max',
            value: pMax.toFixed(0),
            unit: 'W',
            accent: 'amber',
          },
          {
            label: { fr: 'Taux de charge', ar: 'نسبة التحميل' },
            symbol: 'Charge',
            value: loadPct.toFixed(0),
            unit: '%',
            accent: loadPct > 100 ? 'rose' : loadPct > 85 ? 'amber' : 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Intensité I(P) et limite rouge du disjoncteur I_max',
            ar: 'شدة التيار I(P) والحد الأحمر للفاصل I_max',
          },
          xLabel: 'Puissance P (W)',
          yLabel: 'Intensité I (A)',
          xMin: 0,
          xMax: 5500,
          yMin: 0,
          yMax: 28,
          series: [
            { label: 'I = P / 220 V', color: '#38bdf8', data: seriesData },
            { label: `Limite I_max = ${Imax} A`, color: '#ef4444', data: limitData, dashed: true },
          ],
          markers: [
            {
              x: P,
              y: I,
              label: tripped ? `COUPURE (${I.toFixed(1)} A)` : `OK (${I.toFixed(1)} A)`,
              color: tripped ? '#ef4444' : '#34d399',
            },
          ],
        },
        statusNote: earthFault
          ? {
              fr: 'ALERTE : Fuite de courant vers la terre détectée ! Le disjoncteur différentiel protège contre l’électrocution.',
              ar: 'تنبيه: تم رصد تسرب للتيار نحو الأرض! يقطع الفاصل التفاضلي التيار للوقاية من الصعق الكهربائي.',
            }
          : overload
            ? {
                fr: `SURCHARGE : I = ${I.toFixed(2)} A dépasse le calibre I_max = ${Imax} A (P_max = ${pMax} W). Le disjoncteur coupe le circuit.`,
                ar: `زيادة الحمولة: الشدة I = ${I.toFixed(2)} A تتجاوز عيار الفاصل I_max = ${Imax} A فينقطع التيار.`,
              }
            : {
                fr: `Installation sécurisée : I = ${I.toFixed(2)} A ≤ ${Imax} A et aucune fuite à la terre.`,
                ar: `التركيب آمن: الشدة I = ${I.toFixed(2)} A ≤ ${Imax} A ولا يوجد أي تسرب أرضي.`,
              },
      };
    },
  },

  // ==========================================================================
  // 5. ACID-METAL REACTION (3AC)
  // ==========================================================================
  {
    id: 'acid-metal-reaction',
    curriculumId: '3ac-chim-reactions-materiaux-solutions',
    batch: 4,
    cycle: 'Collège',
    levels: ['3AC'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Action de l’acide chlorhydrique sur les métaux',
      ar: 'تأثير حمض الكلوريدريك على الفلزات',
    },
    subtitle: {
      fr: 'Réactivité de Fe, Zn, Al et Cu avec HCl, dégagement de H₂ et évolution du pH',
      ar: 'تفاعل Fe و Zn و Al و Cu مع HCl، تصاعد غاز H₂ وتطور الـ pH',
    },
    hypothesis: {
      fr: 'L’acide chlorhydrique (H⁺ + Cl⁻) attaque le fer, le zinc et l’aluminium en produisant du dihydrogène H₂ (détonation à la flamme) et une hausse du pH, mais ne réagit pas avec le cuivre.',
      ar: 'يتفاعل حمض الكلوريدريك (H⁺ + Cl⁻) مع الحديد والزنك والألمنيوم منتجاً غاز ثنائي الهيدروجين H₂ (فرقعة عند تقريب اللهب) مع ارتفاع pH، بينما لا يؤثر على النحاس.',
    },
    equations: [
      'Fe + 2H⁺ → Fe²⁺ + H₂↑   (solution vert pâle)',
      'Zn + 2H⁺ → Zn²⁺ + H₂↑   (solution incolore)',
      '2Al + 6H⁺ → 2Al³⁺ + 3H₂↑   (solution incolore)',
      'Cu + H⁺ → Aucune réaction',
    ],
    assumptions: {
      fr: 'Température ambiante 25 °C ; lame métallique décapée plongée dans 20 mL de solution aqueuse d’acide chlorhydrique.',
      ar: 'درجة حرارة الغرفة 25 °C؛ صفيحة فلزية منظفة مغمورة في 20 mL من محلول حمض الكلوريدريك.',
    },
    params: [
      {
        key: 'metal',
        label: { fr: 'Métal testé', ar: 'الفلز المختبر' },
        symbol: 'Métal',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Fer (Fe)', ar: 'حديد (Fe)' } },
          { value: 1, label: { fr: 'Zinc (Zn)', ar: 'زنك (Zn)' } },
          { value: 2, label: { fr: 'Aluminium (Al)', ar: 'ألمنيوم (Al)' } },
          { value: 3, label: { fr: 'Cuivre (Cu)', ar: 'نحاس (Cu)' } },
        ],
      },
      {
        key: 'acidConc',
        label: { fr: 'Concentration de HCl', ar: 'تركيز حمض HCl' },
        symbol: 'C',
        unit: 'mol/L',
        min: 0.5,
        max: 3.0,
        step: 0.1,
        defaultValue: 1.5,
      },
    ],
    scenarios: [
      {
        id: 'iron-hcl',
        label: { fr: 'Fer + HCl (solution verte Fe²⁺)', ar: 'حديد + HCl (محلول أخضر Fe²⁺)' },
        description: {
          fr: 'Effervescence modérée de H₂ et coloration vert pâle due aux ions Fe²⁺.',
          ar: 'فوران معتدل لغاز H₂ وتلون المحلول بالأخضر الفاتح بسبب أيونات Fe²⁺.',
        },
        params: { metal: 0, acidConc: 1.5 },
      },
      {
        id: 'aluminium-hcl',
        label: { fr: 'Aluminium + HCl concentré', ar: 'ألمنيوم + HCl مركز' },
        description: {
          fr: 'Réaction très vive produisant un fort débit de dihydrogène H₂.',
          ar: 'تفاعل سريع وقوي جداً ينتج تدفقاً كبيراً لغاز H₂.',
        },
        params: { metal: 2, acidConc: 2.5 },
      },
      {
        id: 'copper-no-reaction',
        label: { fr: 'Cuivre + HCl (aucune réaction)', ar: 'نحاس + HCl (لا يوجد تفاعل)' },
        description: {
          fr: 'Aucune bulle de H₂ et pH constant : le cuivre résiste à l’acide chlorhydrique.',
          ar: 'لا تتصاعد أي فقاعات ويبقى الـ pH ثابتاً: النحاس لا يتفاعل مع HCl.',
        },
        params: { metal: 3, acidConc: 2.0 },
      },
    ],
    compute: (params, simTime) => {
      const mIdx = Math.round(params.metal ?? 0);
      const C = Math.max(0.5, Math.min(3.0, params.acidConc ?? 1.5));
      const meta = ACID_METALS[mIdx] ?? ACID_METALS[0];

      const k = meta.rateFactor * Math.pow(C / 1.5, 0.85);
      const vMax = meta.maxVolBase * (C / 1.5);
      const initRate = k * vMax; // mL/s initial rate
      const pHInit = Math.max(0.1, -Math.log10(C) + 0.6); // pedagogical scale around 0.1..0.9
      const pHFinal = meta.rateFactor > 0 ? Math.min(5.8, pHInit + 1.4 + 0.35 * (meta.maxVolBase / 40)) : pHInit;

      const tNow = simTime % 60;
      const vNow = meta.rateFactor > 0 ? vMax * (1 - Math.exp(-k * tNow)) : 0;

      const seriesData: { x: number; y: number }[] = [];
      for (let t = 0; t <= 60; t += 2) {
        const vt = meta.rateFactor > 0 ? vMax * (1 - Math.exp(-k * t)) : 0;
        seriesData.push({ x: t, y: vt });
      }

      return {
        outputs: [
          {
            label: { fr: 'Débit initial de H₂', ar: 'التدفق الابتدائي لغاز H₂' },
            symbol: 'dV/dt',
            value: initRate.toFixed(2),
            unit: 'mL/s',
            accent: initRate > 0 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Évolution du pH', ar: 'تطور قيمة pH' },
            symbol: 'pH',
            value: `${pHInit.toFixed(1)} → ${pHFinal.toFixed(1)}`,
            unit: meta.rateFactor > 0 ? '↑ Hausse' : 'Constant',
            accent: meta.rateFactor > 0 ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Équation-bilan', ar: 'المعادلة الحصيلة' },
            symbol: 'Réac.',
            value: meta.equation,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Couleur finale & test H₂', ar: 'اللون النهائي ورائز H₂' },
            symbol: 'Test',
            value: meta.rateFactor > 0 ? `${meta.ionColorFr} · Pop !` : meta.ionColorFr,
            unit: meta.rateFactor > 0 ? 'H₂ (+)' : 'H₂ (−)',
            accent: meta.rateFactor > 0 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: `Volume de dihydrogène V(H₂) dégagé en fonction du temps (${meta.symbol})`,
            ar: `حجم غاز ثنائي الهيدروجين V(H₂) المتصاعد بدلالة الزمن (${meta.symbol})`,
          },
          xLabel: 'Temps t (s)',
          yLabel: 'V(H₂) (mL)',
          xMin: 0,
          xMax: 60,
          yMin: 0,
          yMax: Math.max(40, Math.ceil((vMax * 1.15) / 10) * 10),
          series: [
            {
              label: `V(H₂)(t) — ${meta.symbol}`,
              color: mIdx === 0 ? '#34d399' : mIdx === 3 ? '#f97316' : '#38bdf8',
              data: seriesData,
            },
          ],
          markers: [
            {
              x: tNow,
              y: vNow,
              label: `t=${tNow.toFixed(0)}s : ${vNow.toFixed(1)} mL`,
              color: '#fbbf24',
            },
          ],
        },
        statusNote:
          meta.rateFactor === 0
            ? {
                fr: 'Le cuivre (Cu) ne réagit pas avec l’acide chlorhydrique : aucune bulle de H₂ et pH inchangé.',
                ar: 'النحاس (Cu) لا يتفاعل مع حمض الكلوريدريك: لا تتصاعد أي فقاعات ويبقى الـ pH ثابتاً.',
              }
            : {
                fr: `${meta.nameFr} + HCl (${C.toFixed(1)} mol/L) : dégagement de H₂ (${initRate.toFixed(2)} mL/s) et consommation des ions H⁺ (pH ↑).`,
                ar: `${meta.nameAr} + HCl (${C.toFixed(1)} mol/L): تصاعد غاز H₂ (${initRate.toFixed(2)} mL/s) واستهلاك أيونات H⁺ (ارتفاع pH).`,
              },
      };
    },
  },
];
