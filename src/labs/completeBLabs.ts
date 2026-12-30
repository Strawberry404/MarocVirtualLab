import { GraphMarker, LabDefinition } from '../types/lab';

const CO2_MASS_RATIO = 0.44; // M(CO2)/M(CaCO3) = 44 / 100
const MEV_PER_U = 931.5;
const JOULES_PER_MEV = 1.60218e-13;

interface OrganicFamilyMeta {
  frName: string;
  arName: string;
  groupLabel: string;
  iupacFr: readonly string[];
  iupacAr: readonly string[];
}

const ORGANIC_FAMILIES: readonly OrganicFamilyMeta[] = [
  {
    frName: 'Alcane',
    arName: 'ألكان',
    groupLabel: 'C−C / C−H (saturé)',
    iupacFr: ['Méthane', 'Éthane', 'Propane', 'Butane', 'Pentane'],
    iupacAr: ['الميثان', 'الإيثان', 'البروبان', 'البوتان', 'البنتان'],
  },
  {
    frName: 'Alcool',
    arName: 'كحول',
    groupLabel: '−OH (hydroxyle)',
    iupacFr: ['Méthanol', 'Éthanol', 'Propan-1-ol', 'Butan-1-ol', 'Pentan-1-ol'],
    iupacAr: ['الميثانول', 'الإيثانول', 'البروبان-1-ول', 'البوتان-1-ول', 'البنتان-1-ول'],
  },
  {
    frName: 'Aldéhyde',
    arName: 'ألدهيد',
    groupLabel: '−CHO (carbonyle terminal)',
    iupacFr: ['Méthanal', 'Éthanal', 'Propanal', 'Butanal', 'Pentanal'],
    iupacAr: ['الميثانال', 'الإيثانال', 'البروبانال', 'البوتانال', 'البنتانال'],
  },
  {
    frName: 'Acide carboxylique',
    arName: 'حمض كربوكسيلي',
    groupLabel: '−COOH (carboxyle)',
    iupacFr: [
      'Acide méthanoïque',
      'Acide éthanoïque',
      'Acide propanoïque',
      'Acide butanoïque',
      'Acide pentanoïque',
    ],
    iupacAr: [
      'حمض الميثانويك',
      'حمض الإيثانويك',
      'حمض البروبانويك',
      'حمض البوتانويك',
      'حمض البنتانويك',
    ],
  },
];

function computeOrganicInfo(nC: number, family: number) {
  const n = Math.max(1, Math.min(5, Math.round(nC)));
  const fam = Math.max(0, Math.min(3, Math.round(family)));
  const meta = ORGANIC_FAMILIES[fam];

  let nH = 2 * n + 2;
  let nO = 0;
  if (fam === 1) {
    nH = 2 * n + 2;
    nO = 1;
  } else if (fam === 2) {
    nH = 2 * n;
    nO = 1;
  } else if (fam === 3) {
    nH = 2 * n;
    nO = 2;
  }

  const molarMass = 12 * n + 1 * nH + 16 * nO;
  const sub = (k: number) => (k === 1 ? '' : String(k));
  const formula = `C${sub(n)}H${sub(nH)}${nO > 0 ? `O${sub(nO)}` : ''}`;

  return {
    n,
    fam,
    nH,
    nO,
    molarMass,
    formula,
    nameFr: meta.iupacFr[n - 1],
    nameAr: meta.iupacAr[n - 1],
    familyFr: meta.frName,
    familyAr: meta.arName,
    groupLabel: meta.groupLabel,
  };
}

function solveWeakAcidEquilibrium(C: number, pKa: number) {
  const safeC = Math.max(1e-4, Number.isFinite(C) ? C : 0.1);
  const safePka = Math.max(1, Math.min(10, Number.isFinite(pKa) ? pKa : 4.8));
  const Ka = Math.pow(10, -safePka);
  // Exact root of h^2 + Ka*h - Ka*C = 0
  const disc = Math.sqrt(Ka * Ka + 4 * Ka * safeC);
  const h = Math.max(1e-14, (-Ka + disc) / 2);
  const pH = -Math.log10(h);
  const tauPct = Math.min(100, (h / safeC) * 100);
  const cHA = Math.max(0, safeC - h);
  const QrEq = cHA > 1e-15 ? (h * h) / cHA : Ka;
  return { Ka, h, pH, tauPct, cHA, QrEq };
}

interface NuclearReactionMeta {
  nameFr: string;
  nameAr: string;
  equation: string;
  energyMeV: number;
  deltaMu: number;
  elPerNucleon: number;
  astonA: number;
  astonY: number;
}

const NUCLEAR_REACTIONS: readonly NuclearReactionMeta[] = [
  {
    nameFr: 'Fission de l’uranium 235',
    nameAr: 'انشطار اليورانيوم 235',
    equation: '²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3 ¹n',
    energyMeV: 200.0,
    deltaMu: 200.0 / MEV_PER_U,
    elPerNucleon: 7.59,
    astonA: 235,
    astonY: 7.59,
  },
  {
    nameFr: 'Fusion Deutérium–Tritium (D–T)',
    nameAr: 'اندماج الدوتيريوم–التريتيوم (D–T)',
    equation: '²H + ³H → ⁴He + ¹n',
    energyMeV: 17.6,
    deltaMu: 17.6 / MEV_PER_U,
    elPerNucleon: 3.52,
    astonA: 5,
    astonY: 2.5,
  },
  {
    nameFr: 'Énergie de liaison de l’hélium 4',
    nameAr: 'طاقة الربط لنواة الهيليوم 4',
    equation: '2 p + 2 n → ⁴He',
    energyMeV: 28.3,
    deltaMu: 28.3 / MEV_PER_U,
    elPerNucleon: 7.07,
    astonA: 4,
    astonY: 7.07,
  },
];

// Simplified Aston curve points (A, El/A in MeV/nucleon)
const ASTON_CURVE: { x: number; y: number }[] = [
  { x: 2, y: 1.11 },
  { x: 3, y: 2.83 },
  { x: 4, y: 7.07 },
  { x: 7, y: 5.6 },
  { x: 12, y: 7.68 },
  { x: 16, y: 7.98 },
  { x: 28, y: 8.45 },
  { x: 40, y: 8.55 },
  { x: 56, y: 8.79 },
  { x: 92, y: 8.59 },
  { x: 120, y: 8.5 },
  { x: 141, y: 8.33 },
  { x: 180, y: 8.03 },
  { x: 208, y: 7.87 },
  { x: 235, y: 7.59 },
  { x: 238, y: 7.57 },
];

export const COMPLETE_B_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. CHEMICAL-CONSERVATION — Loi de conservation de la masse (Lavoisier)
  // ==========================================================================
  {
    id: 'chemical-conservation',
    curriculumId: '2ac-chim-lois-reaction-chimique',
    batch: 4,
    cycle: 'Collège',
    levels: ['6AP', '2AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Conservation de la masse — Loi de Lavoisier',
      ar: 'انحفاظ الكتلة — قانون لافوازييه',
    },
    subtitle: {
      fr: 'Réaction craie (CaCO₃) + acide en système ouvert vs système fermé',
      ar: 'تفاعل الطباشير (CaCO₃) مع الحمض في نظام مفتوح مقابل نظام مغلق',
    },
    hypothesis: {
      fr: 'Au cours d’une réaction chimique, la masse totale des réactifs consommés est égale à la masse totale des produits formés : « Rien ne se perd, rien ne se crée, tout se transforme » (Lavoisier).',
      ar: 'خلال تفاعل كيميائي، يساوي مجموع كتل المتفاعلات المستهلكة مجموع كتل النواتج المتكونة: «لا شيء يضيع، لا شيء يُخلق، الكل يتحول» (لافوازييه).',
    },
    equations: [
      'CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)',
      'Système fermé : m_produits = m_réactifs = m₁ + m₂   (Δm = 0 g)',
      'Système ouvert : m_perdue(CO₂) ≈ 0,44 · m₁',
      'm_mesurée(ouvert) = m₁ + m₂ − m_perdue',
    ],
    assumptions: {
      fr: 'Craie pure en carbonate de calcium CaCO₃ (M = 100 g/mol), acide chlorhydrique en excès, ballon parfaitement étanche en système fermé.',
      ar: 'طباشير نقي من كربونات الكالسيوم CaCO₃، وحمض كلوريدريك بوفرة، وبالون محكم الإغلاق في النظام المغلق.',
    },
    params: [
      {
        key: 'mReact1',
        label: { fr: 'Masse de craie (CaCO₃) m₁', ar: 'كتلة الطباشير (CaCO₃) m₁' },
        symbol: 'm₁',
        unit: 'g',
        min: 5,
        max: 50,
        step: 5,
        defaultValue: 20,
      },
      {
        key: 'mReact2',
        label: { fr: 'Masse d’acide chlorhydrique m₂', ar: 'كتلة حمض الكلوريدريك m₂' },
        symbol: 'm₂',
        unit: 'g',
        min: 20,
        max: 100,
        step: 10,
        defaultValue: 50,
      },
      {
        key: 'sealed',
        label: { fr: 'Type de système', ar: 'نوع النظام' },
        symbol: 'Sys',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Ouvert (le gaz CO₂ s’échappe)', ar: 'مفتوح (يتصاعد غاز CO₂)' } },
          { value: 1, label: { fr: 'Fermé (ballon étanche)', ar: 'مغلق (بالون محكم)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'closed-lavoisier',
        label: { fr: 'Système fermé (Lavoisier)', ar: 'نظام مغلق (لافوازييه)' },
        description: {
          fr: 'Le ballon retient le CO₂ : la balance indique toujours exactement m₁ + m₂ = 70,0 g.',
          ar: 'يحبس البالون غاز CO₂ فيبقى الميزان ثابتاً على 70,0 g.',
        },
        params: { mReact1: 20, mReact2: 50, sealed: 1 },
      },
      {
        id: 'open-gas-loss',
        label: { fr: 'Système ouvert (perte CO₂)', ar: 'نظام مفتوح (فقدان CO₂)' },
        description: {
          fr: 'Sans ballon, 8,8 g de CO₂ s’échappent dans l’air : la balance descend à 61,2 g.',
          ar: 'بدون بالون، يتصاعد 8,8 g من غاز CO₂ في الهواء فتنخفض القراءة إلى 61,2 g.',
        },
        params: { mReact1: 20, mReact2: 50, sealed: 0 },
      },
      {
        id: 'heavy-closed-80g',
        label: { fr: 'Vérification 80 g (fermé)', ar: 'تحقق 80 g (مغلق)' },
        description: {
          fr: '30 g de craie + 50 g d’acide en flacon fermé : masse conservée à 80,0 g.',
          ar: '30 g طباشير + 50 g حمض في نظام مغلق: الكتلة محفوظة عند 80,0 g.',
        },
        params: { mReact1: 30, mReact2: 50, sealed: 1 },
      },
    ],
    compute: (params) => {
      const m1 = Math.max(5, Number.isFinite(params.mReact1) ? params.mReact1 : 20);
      const m2 = Math.max(20, Number.isFinite(params.mReact2) ? params.mReact2 : 50);
      const isSealed = Math.round(params.sealed ?? 1) === 1;

      const mInit = m1 + m2;
      const mCO2 = CO2_MASS_RATIO * m1;
      const mLost = isSealed ? 0 : mCO2;
      const mFinal = mInit - mLost;
      const deltaM = mFinal - mInit;

      const pointsMeasured: { x: number; y: number }[] = [];
      const pointsTheoretical: { x: number; y: number }[] = [];
      for (let i = 0; i <= 30; i++) {
        const t = i;
        const frac = 1 - Math.exp(-t / 6.5);
        pointsTheoretical.push({ x: t, y: mInit });
        pointsMeasured.push({ x: t, y: isSealed ? mInit : mInit - mCO2 * frac });
      }

      return {
        outputs: [
          {
            label: { fr: 'Masse initiale (réactifs)', ar: 'الكتلة البدئية (المتفاعلات)' },
            symbol: 'm_init',
            value: mInit.toFixed(1),
            unit: 'g',
            accent: 'sky',
          },
          {
            label: { fr: 'Masse finale (balance)', ar: 'الكتلة النهائية (الميزان)' },
            symbol: 'm_fin',
            value: mFinal.toFixed(1),
            unit: 'g',
            accent: isSealed ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Masse de CO₂ produit', ar: 'كتلة CO₂ المتكون' },
            symbol: 'm(CO₂)',
            value: mCO2.toFixed(1),
            unit: 'g',
            accent: 'sky',
          },
          {
            label: { fr: 'Variation Δm mesurée', ar: 'تغير الكتلة المقاس Δm' },
            symbol: 'Δm',
            value: `${deltaM >= 0 ? '' : ''}${deltaM.toFixed(1)}`,
            unit: 'g',
            accent: isSealed ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution de la masse mesurée m(t) sur la balance',
            ar: 'تطور الكتلة المقاسة m(t) على الميزان',
          },
          xLabel: 't (s)',
          yLabel: 'm (g)',
          xMin: 0,
          xMax: 30,
          yMin: Math.max(0, Math.floor((mInit - mCO2 - 10) / 10) * 10),
          yMax: Math.ceil((mInit + 10) / 10) * 10,
          series: [
            {
              label: 'm_Lavoisier = m₁ + m₂',
              color: '#38bdf8',
              data: pointsTheoretical,
              dashed: true,
            },
            {
              label: isSealed ? 'm(t) fermé' : 'm(t) ouvert',
              color: isSealed ? '#34d399' : '#fb7185',
              data: pointsMeasured,
            },
          ],
        },
        statusNote: isSealed
          ? {
              fr: `Système fermé : les ${mCO2.toFixed(1)} g de CO₂ restent dans le ballon. La masse totale est rigoureusement conservée (${mInit.toFixed(1)} g).`,
              ar: `نظام مغلق: تبقى ${mCO2.toFixed(1)} g من غاز CO₂ داخل البالون، فتكون الكتلة الكلية محفوظة تماماً (${mInit.toFixed(1)} g).`,
            }
          : {
              fr: `Système ouvert : ${mCO2.toFixed(1)} g de gaz CO₂ s’échappent dans l’atmosphère, d’où la baisse apparente de la balance.`,
              ar: `نظام مفتوح: تتصاعد ${mCO2.toFixed(1)} g من غاز CO₂ إلى الهواء، مما يفسر النقصان الظاهري على الميزان.`,
            },
      };
    },
  },

  // ==========================================================================
  // 2. ORGANIC-MOLECULES — Groupes caractéristiques & Nomenclature IUPAC
  // ==========================================================================
  {
    id: 'organic-molecules',
    curriculumId: '1bac-chim-groupes-caracteristiques-reactivite',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Molécules organiques et groupes caractéristiques',
      ar: 'الجزيئات العضوية والمجموعات المميزة',
    },
    subtitle: {
      fr: 'Modèle moléculaire 3D, nomenclature IUPAC, formule brute et masse molaire',
      ar: 'النموذج الجزيئي ثلاثي الأبعاد، التسمية النظامية IUPAC، الصيغة الإجمالية والكتلة المولية',
    },
    hypothesis: {
      fr: 'Les propriétés chimiques d’une molécule organique dépendent de son groupe caractéristique (−OH, −CHO, −COOH), tandis que sa masse molaire augmente de 14 g/mol par atome de carbone ajouté.',
      ar: 'تتحدد الخاصيات الكيميائية للجزيئة العضوية بمجموعتها المميزة (−OH، −CHO، −COOH)، بينما تزداد كتلتها المولية بـ 14 g/mol لكل ذرة كربون مضافة.',
    },
    equations: [
      'Alcane : CₙH₂ₙ₊₂   (M = 14n + 2 g/mol)',
      'Alcool : CₙH₂ₙ₊₂O   (groupe −OH, M = 14n + 18 g/mol)',
      'Aldéhyde : CₙH₂ₙO   (groupe −CHO, M = 14n + 16 g/mol)',
      'Acide carboxylique : CₙH₂ₙO₂   (groupe −COOH, M = 14n + 32 g/mol)',
    ],
    assumptions: {
      fr: 'Chaîne carbonée linéaire (non ramifiée), masses molaires atomiques M(C)=12, M(H)=1, M(O)=16 g/mol, géométrie tétraédrique (sp³) et plane (sp² pour C=O).',
      ar: 'سلسلة كربونية خطية غير متفرعة، الكتل المولية الذرية M(C)=12 و M(H)=1 و M(O)=16 g/mol، بهندسة رباعية الأوجه (sp³) ومستوية للرابطة المزدوجة (C=O).',
    },
    params: [
      {
        key: 'nC',
        label: { fr: 'Nombre d’atomes de carbone n', ar: 'عدد ذرات الكربون n' },
        symbol: 'n',
        unit: 'C',
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 2,
      },
      {
        key: 'family',
        label: { fr: 'Famille chimique (groupe)', ar: 'العائلة الكيميائية (المجموعة المميزة)' },
        symbol: 'Fam',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Alcane (C−C / C−H)', ar: 'ألكان (C−C / C−H)' } },
          { value: 1, label: { fr: 'Alcool (−OH)', ar: 'كحول (−OH)' } },
          { value: 2, label: { fr: 'Aldéhyde (−CHO)', ar: 'ألدهيد (−CHO)' } },
          { value: 3, label: { fr: 'Acide carboxylique (−COOH)', ar: 'حمض كربوكسيلي (−COOH)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'ethanol',
        label: { fr: 'Éthanol (C₂H₆O)', ar: 'الإيثانول (C₂H₆O)' },
        description: {
          fr: 'Alcool à 2 carbones utilisé comme solvant et antiseptique (M = 46 g/mol).',
          ar: 'كحول بذرتي كربون يُستعمل كمذيب ومطهر (M = 46 g/mol).',
        },
        params: { nC: 2, family: 1 },
      },
      {
        id: 'ethanoic-acid',
        label: { fr: 'Acide éthanoïque (Vinaigre)', ar: 'حمض الإيثانويك (الخل)' },
        description: {
          fr: 'Acide carboxylique C₂H₄O₂ responsable de l’acidité du vinaigre (M = 60 g/mol).',
          ar: 'حمض كربوكسيلي C₂H₄O₂ مسؤول عن حمضية الخل (M = 60 g/mol).',
        },
        params: { nC: 2, family: 3 },
      },
      {
        id: 'propanal',
        label: { fr: 'Propanal (Aldéhyde)', ar: 'البروبانال (ألدهيد)' },
        description: {
          fr: 'Aldéhyde à 3 carbones avec liaison double C=O terminale (M = 58 g/mol).',
          ar: 'ألدهيد بـ 3 ذرات كربون يحتوي على رابطة مزدوجة C=O طرفية (M = 58 g/mol).',
        },
        params: { nC: 3, family: 2 },
      },
    ],
    compute: (params) => {
      const info = computeOrganicInfo(params.nC ?? 2, params.family ?? 0);

      const familyOffsets = [2, 18, 16, 32];
      const familyColors = ['#94a3b8', '#38bdf8', '#f59e0b', '#fb7185'];
      const familyLabels = ['Alcane', 'Alcool (-OH)', 'Aldéhyde (-CHO)', 'Acide (-COOH)'];

      const series = familyOffsets.map((offset, idx) => ({
        label: familyLabels[idx],
        color: familyColors[idx],
        dashed: idx !== info.fam,
        data: [1, 2, 3, 4, 5].map((k) => ({ x: k, y: 14 * k + offset })),
      }));

      const markers: GraphMarker[] = [
        {
          x: info.n,
          y: info.molarMass,
          label: `${info.formula} (${info.molarMass} g/mol)`,
          color: '#34d399',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Nom IUPAC', ar: 'الاسم النظامي IUPAC' },
            symbol: 'Nom',
            value: info.nameFr,
            unit: '',
            accent: 'emerald',
          },
          {
            label: { fr: 'Formule brute', ar: 'الصيغة الإجمالية' },
            symbol: 'Form.',
            value: info.formula,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Masse molaire M', ar: 'الكتلة المولية M' },
            symbol: 'M',
            value: info.molarMass.toFixed(0),
            unit: 'g/mol',
            accent: 'amber',
          },
          {
            label: { fr: 'Groupe caractéristique', ar: 'المجموعة المميزة' },
            symbol: 'Grp',
            value: info.groupLabel.split(' ')[0],
            unit: '',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Masse molaire M(n) selon la famille organique',
            ar: 'الكتلة المولية M(n) حسب العائلة العضوية',
          },
          xLabel: 'n (atomes C)',
          yLabel: 'M (g/mol)',
          xMin: 1,
          xMax: 5,
          yMin: 0,
          yMax: 110,
          series,
          markers,
        },
        statusNote: {
          fr: `${info.nameFr} (${info.formula}) — Famille : ${info.familyFr} (${info.groupLabel}). Chaque motif −CH₂− ajoute +14 g/mol.`,
          ar: `${info.nameAr} (${info.formula}) — العائلة: ${info.familyAr} (${info.groupLabel}). كل مجموعة −CH₂− تضيف 14 g/mol.`,
        },
      };
    },
  },

  // ==========================================================================
  // 3. CHEMICAL-EQUILIBRIUM — État d'équilibre d'un système chimique (2BAC)
  // ==========================================================================
  {
    id: 'chemical-equilibrium',
    curriculumId: '2bac-chim-etat-equilibre-systeme',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'État d’équilibre d’un système chimique (Acide faible)',
      ar: 'حالة توازن مجموعة كيميائية (حمض ضعيف)',
    },
    subtitle: {
      fr: 'Résolution exacte de [H₃O⁺], pH, taux d’avancement final τ et quotient Qr,éq = Ka',
      ar: 'الحساب الدقيق لـ [H₃O⁺] و pH ونسبة التقدم النهائي τ وخارج التفاعل Qr,éq = Ka',
    },
    hypothesis: {
      fr: 'La réaction d’un acide faible HA avec l’eau est limitée (τ < 100 %) et conduit à un état d’équilibre dynamique où Qr,éq = Ka. La dilution augmente le taux d’avancement final τ (loi d’Ostwald).',
      ar: 'تفاعل حمض ضعيف HA مع الماء تفاعل محدود (τ < 100 %) يؤول إلى حالة توازن ديناميكي حيث Qr,éq = Ka، ويزداد τ بالتخفيف.',
    },
    equations: [
      'HA(aq) + H₂O(l) ⇌ A⁻(aq) + H₃O⁺(aq)',
      'h² + Ka·h − Ka·C = 0  ⇒  [H₃O⁺] = (−Ka + √(Ka² + 4·Ka·C)) / 2',
      'pH = −log₁₀([H₃O⁺])   ;   τ = ([H₃O⁺] / C) × 100 %',
      'Qr,éq = [A⁻]·[H₃O⁺] / [HA] = h² / (C − h) = Ka = 10^(−pKa)',
    ],
    assumptions: {
      fr: 'Solution aqueuse diluée à 25 °C, autoprotolyse de l’eau négligeable devant [H₃O⁺] issu de l’acide, activités assimilées aux concentrations molaires.',
      ar: 'محلول مائي مخفف عند 25 °C، التحلل البروتوني الذاتي للماء مهمل أمام [H₃O⁺] الناتج عن الحمض.',
    },
    params: [
      {
        key: 'C',
        label: { fr: 'Concentration apportée C', ar: 'التركيز المولي المذاب C' },
        symbol: 'C',
        unit: 'mol/L',
        min: 0.01,
        max: 0.2,
        step: 0.01,
        defaultValue: 0.1,
      },
      {
        key: 'pKa',
        label: { fr: 'pKa du couple HA/A⁻', ar: 'ثابتة الحمضية pKa للمزدوجة' },
        symbol: 'pKa',
        unit: '',
        min: 2.0,
        max: 6.0,
        step: 0.2,
        defaultValue: 4.8,
      },
    ],
    scenarios: [
      {
        id: 'ethanoic-01',
        label: { fr: 'Acide éthanoïque 0,10 mol/L', ar: 'حمض الإيثانويك 0,10 mol/L' },
        description: {
          fr: 'pKa = 4,8 et C = 0,10 mol/L : transformation très limitée (τ ≈ 1,25 %, pH = 2,90).',
          ar: 'pKa = 4,8 و C = 0,10 mol/L: تحول محدود جداً (τ ≈ 1,25 %، pH = 2,90).',
        },
        params: { C: 0.1, pKa: 4.8 },
      },
      {
        id: 'ethanoic-diluted',
        label: { fr: 'Dilution ×10 (C = 0,01 mol/L)', ar: 'تخفيف 10 مرات (C = 0,01 mol/L)' },
        description: {
          fr: 'En diluant 10 fois l’acide éthanoïque, τ triple presque (3,90 %) et le pH monte à 3,41.',
          ar: 'عند تخفيف حمض الإيثانويك 10 مرات يرتفع τ إلى 3,90 % ويصبح pH = 3,41.',
        },
        params: { C: 0.01, pKa: 4.8 },
      },
      {
        id: 'stronger-weak-acid',
        label: { fr: 'Acide plus fort (pKa = 2,4)', ar: 'حمض أقوى (pKa = 2,4)' },
        description: {
          fr: 'Un pKa faible (Ka élevé) déplace l’équilibre vers la dissociation (τ ≈ 18 %).',
          ar: 'قيمة pKa صغيرة (Ka كبيرة) تزيح التوازن نحو التفكك (τ ≈ 18 %).',
        },
        params: { C: 0.1, pKa: 2.4 },
      },
    ],
    compute: (params) => {
      const C = Math.max(0.01, Number.isFinite(params.C) ? params.C : 0.1);
      const pKa = Math.max(2.0, Math.min(6.0, Number.isFinite(params.pKa) ? params.pKa : 4.8));
      const eq = solveWeakAcidEquilibrium(C, pKa);

      const tauSeries: { x: number; y: number }[] = [];
      let maxTau = 10;
      for (let i = 1; i <= 40; i++) {
        const ci = 0.005 * i; // 0.005 .. 0.200 mol/L
        const res = solveWeakAcidEquilibrium(ci, pKa);
        tauSeries.push({ x: ci, y: res.tauPct });
        if (res.tauPct > maxTau) maxTau = res.tauPct;
      }

      const yMax = Math.min(100, Math.max(10, Math.ceil((maxTau * 1.15) / 5) * 5));

      return {
        outputs: [
          {
            label: { fr: 'pH à l’équilibre', ar: 'pH عند التوازن' },
            symbol: 'pH',
            value: eq.pH.toFixed(2),
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Taux d’avancement final', ar: 'نسبة التقدم النهائي' },
            symbol: 'τ',
            value: eq.tauPct.toFixed(2),
            unit: '%',
            accent: eq.tauPct >= 3.85 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Concentration [H₃O⁺]éq', ar: 'التركيز [H₃O⁺]éq' },
            symbol: '[H₃O⁺]',
            value: (eq.h * 1000).toFixed(2),
            unit: 'mmol/L',
            accent: 'rose',
          },
          {
            label: { fr: 'Quotient Qr,éq (= Ka)', ar: 'خارج التفاعل Qr,éq (= Ka)' },
            symbol: 'Qr,éq',
            value: eq.QrEq.toExponential(2),
            unit: '',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: `Loi de dilution d’Ostwald : τ(C) à pKa = ${pKa.toFixed(1)}`,
            ar: `قانون التخفيف لأوستوالد: τ(C) عند pKa = ${pKa.toFixed(1)}`,
          },
          xLabel: 'C (mol/L)',
          yLabel: 'τ (%)',
          xMin: 0,
          xMax: 0.2,
          yMin: 0,
          yMax,
          series: [
            {
              label: `τ(C) — pKa = ${pKa.toFixed(1)}`,
              color: '#34d399',
              data: tauSeries,
            },
          ],
          markers: [
            {
              x: C,
              y: eq.tauPct,
              label: `C=${C.toFixed(2)} → τ=${eq.tauPct.toFixed(2)}%`,
              color: '#38bdf8',
            },
          ],
        },
        statusNote: {
          fr: `À l’équilibre : [HA] = ${(eq.cHA * 1000).toFixed(1)} mmol/L, [A⁻] = [H₃O⁺] = ${(eq.h * 1000).toFixed(2)} mmol/L et Qr,éq = Ka = ${eq.Ka.toExponential(2)}.`,
          ar: `عند التوازن: [HA] = ${(eq.cHA * 1000).toFixed(1)} mmol/L و [A⁻] = [H₃O⁺] = ${(eq.h * 1000).toFixed(2)} mmol/L و Qr,éq = Ka = ${eq.Ka.toExponential(2)}.`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. NUCLEAR-MASS-ENERGY — Noyaux, masse et énergie (Einstein E = Δm·c²)
  // ==========================================================================
  {
    id: 'nuclear-mass-energy',
    curriculumId: '2bac-phys-noyaux-masse-energie',
    batch: 5,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S1',
    domain: 'Nucléaire',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Noyaux, masse et énergie — Relation d’Einstein',
      ar: 'النوى والكتلة والطاقة — علاقة أينشتاين',
    },
    subtitle: {
      fr: 'Défaut de masse Δm, énergie de liaison, fission U-235, fusion D–T et courbe d’Aston',
      ar: 'النقص الكتلي Δm، طاقة الربط، انشطار U-235، اندماج D–T ومنحنى أستون',
    },
    hypothesis: {
      fr: 'Toute variation de masse |Δm| lors d’une transformation nucléaire (fission, fusion ou formation d’un noyau) libère une énergie considérable donnée par la relation d’Einstein E = |Δm|·c².',
      ar: 'كل نقص كتلي |Δm| أثناء تحول نووي (انشطار أو اندماج أو تكون نواة) يحرر طاقة هائلة تُحسب بعلاقة أينشتاين E = |Δm|·c².',
    },
    equations: [
      'E = |Δm| · c²   avec   1 u = 931,5 MeV/c²',
      'Fission ²³⁵U : E₁ ≈ 200 MeV   (|Δm| ≈ 0,215 u)',
      'Fusion D–T : E₁ ≈ 17,6 MeV   (|Δm| ≈ 0,0189 u)',
      'Liaison ⁴He : Eℓ ≈ 28,3 MeV   ⇒   Eℓ / A = 7,07 MeV/nucléon',
    ],
    assumptions: {
      fr: 'Conversions exactes : 1 u = 931,5 MeV/c² et 1 MeV = 1,602 × 10⁻¹³ J. Énergie libérée convertie en énergie cinétique des produits et rayonnement γ.',
      ar: 'التحويلات الدقيقة: 1 u = 931,5 MeV/c² و 1 MeV = 1,602 × 10⁻¹³ J، وتتحرر الطاقة على شكل طاقة حركية وإشعاع γ.',
    },
    params: [
      {
        key: 'reaction',
        label: { fr: 'Transformation nucléaire', ar: 'التحول النووي' },
        symbol: 'Rx',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Fission ²³⁵U (~200 MeV)', ar: 'انشطار ²³⁵U (~200 MeV)' } },
          { value: 1, label: { fr: 'Fusion D–T (~17,6 MeV)', ar: 'اندماج D–T (~17,6 MeV)' } },
          { value: 2, label: { fr: 'Liaison ⁴He (~28,3 MeV)', ar: 'طاقة ربط ⁴He (~28,3 MeV)' } },
        ],
      },
      {
        key: 'nEvents',
        label: { fr: 'Nombre d’événements N', ar: 'عدد التفاعلات N' },
        symbol: 'N',
        unit: '×',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 1,
      },
    ],
    scenarios: [
      {
        id: 'fission-u235',
        label: { fr: 'Fission U-235 (1 noyau)', ar: 'انشطار U-235 (نواة واحدة)' },
        description: {
          fr: 'Un neutron lent scinde ²³⁵U en ¹⁴¹Ba + ⁹²Kr + 3 n en libérant 200 MeV.',
          ar: 'نيوترون بطيء يشطر نواة ²³⁵U محرراً 200 MeV و3 نيوترونات.',
        },
        params: { reaction: 0, nEvents: 1 },
      },
      {
        id: 'fusion-dt',
        label: { fr: 'Fusion D–T (Solaire / ITER)', ar: 'اندماج D–T (النجوم / ITER)' },
        description: {
          fr: 'Fusion d’un deutéron et d’un triton en ⁴He + n : 17,6 MeV (3,52 MeV/nucléon).',
          ar: 'اندماج الدوتيريوم والتريتيوم لتكوين ⁴He + n مع تحرير 17,6 MeV.',
        },
        params: { reaction: 1, nEvents: 1 },
      },
      {
        id: 'chain-fission-1000',
        label: { fr: 'Réaction en chaîne (5 fissions)', ar: 'تفاعل متسلسل (5 انشطارات)' },
        description: {
          fr: '5 fissions contrôlées de ²³⁵U libèrent exactement 1000 MeV.',
          ar: '5 انشطارات متحكم فيها لنوى ²³⁵U تحرر 1000 MeV بالضبط.',
        },
        params: { reaction: 0, nEvents: 5 },
      },
    ],
    compute: (params) => {
      const rxIdx = Math.max(0, Math.min(2, Math.round(params.reaction ?? 0)));
      const nEvents = Math.max(1, Math.min(10, Math.round(params.nEvents ?? 1)));
      const rx = NUCLEAR_REACTIONS[rxIdx];

      const totalMeV = rx.energyMeV * nEvents;
      const totalDeltaMu = rx.deltaMu * nEvents;
      const totalJoules = totalMeV * JOULES_PER_MEV;

      const markers: GraphMarker[] = [
        {
          x: 56,
          y: 8.79,
          label: '⁵⁶Fe (max stabilité)',
          color: '#34d399',
        },
        {
          x: rx.astonA,
          y: rx.astonY,
          label: rxIdx === 0 ? '²³⁵U (Fission)' : rxIdx === 1 ? 'D+T (Fusion)' : '⁴He (7,07)',
          color: '#f59e0b',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Énergie totale libérée', ar: 'الطاقة الكلية المحررة' },
            symbol: 'E_lib',
            value: totalMeV.toFixed(1),
            unit: 'MeV',
            accent: totalMeV >= 1000 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Défaut de masse |Δm|', ar: 'النقص الكتلي |Δm|' },
            symbol: '|Δm|',
            value: totalDeltaMu.toFixed(4),
            unit: 'u',
            accent: 'sky',
          },
          {
            label: { fr: 'Énergie en Joules', ar: 'الطاقة بالجول' },
            symbol: 'E (J)',
            value: totalJoules.toExponential(2),
            unit: 'J',
            accent: 'rose',
          },
          {
            label: {
              fr: rxIdx === 2 ? 'Liaison par nucléon Eℓ/A' : 'Énergie / événement',
              ar: rxIdx === 2 ? 'طاقة الربط لكل نوية Eℓ/A' : 'الطاقة لكل تفاعل',
            },
            symbol: rxIdx === 2 ? 'Eℓ/A' : 'E₁',
            value: rxIdx === 2 ? rx.elPerNucleon.toFixed(2) : rx.energyMeV.toFixed(1),
            unit: rxIdx === 2 ? 'MeV/nucl.' : 'MeV',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: 'Courbe d’Aston simplifiée : énergie de liaison par nucléon Eℓ/A(A)',
            ar: 'منحنى أستون المبسط: طاقة الربط لكل نوية Eℓ/A(A)',
          },
          xLabel: 'Nombre de masse A',
          yLabel: 'Eℓ / A (MeV/nucl.)',
          xMin: 0,
          xMax: 245,
          yMin: 0,
          yMax: 10,
          series: [
            {
              label: 'Eℓ / A (MeV/nucléon)',
              color: '#38bdf8',
              data: ASTON_CURVE,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `${rx.nameFr} (${rx.equation}) : ${nEvents} événement(s) ⇒ |Δm| = ${totalDeltaMu.toFixed(4)} u ⇒ E = ${totalMeV.toFixed(1)} MeV.`,
          ar: `${rx.nameAr} (${rx.equation}) : ${nEvents} تفاعل(ات) ⇐ |Δm| = ${totalDeltaMu.toFixed(4)} u ⇐ E = ${totalMeV.toFixed(1)} MeV.`,
        },
      };
    },
  },
];
